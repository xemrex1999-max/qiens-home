import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const MONITORED_SITES = [
  { id: 'limoonhome.com', label: 'Limoon Home & Living', url: 'https://limoonhome.com', stack: 'WordPress + Vercel CDN (limoon-studio.js) + Cloudflare' },
  { id: 'evserenmobilya.com', label: 'Evseren Mobilya', url: 'https://evserenmobilya.com', stack: 'Statik HTML/JS + GitHub Pages + 1:1 WebAR' },
  { id: 'qiens-home', label: 'Qiens Home 3D (Ana Platform)', url: 'https://qiens-home.vercel.app', stack: 'Next.js 16 + Vercel Edge + MongoDB' },
  { id: 'vitrin', label: 'Emre Web & 3D Sunum Vitrini', url: 'https://qiens-home.vercel.app/vitrin', stack: 'Next.js 16 + 5 Konsept + 3 Referans' },
];

async function pingSite(url: string) {
  const start = Date.now();
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);
    return {
      ok: res.status >= 200 && res.status < 400,
      status: res.status,
      latencyMs: Date.now() - start,
      sslOk: url.startsWith('https://'),
      error: null as string | null,
    };
  } catch (err: any) {
    const msg = String(err?.cause?.message || err?.message || 'Bağlantı hatası');
    const isCertErr = msg.toLowerCase().includes('cert') || msg.toLowerCase().includes('ssl') || msg.toLowerCase().includes('tls') || msg.toLowerCase().includes('expired');
    return {
      ok: false,
      status: 0,
      latencyMs: Date.now() - start,
      sslOk: !isCertErr,
      error: isCertErr ? 'SSL Sertifika Uyarısı (Cloudflare NS bekleniyor)' : 'Yanıt vermedi / Zaman aşımı',
    };
  }
}

export async function GET() {
  const now = new Date();
  const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  let events: Array<{
    site: string;
    event: string;
    path: string;
    visitorId: string;
    device: string;
    referrer: string | null;
    createdAt: Date;
  }> = [];
  let dbConnected = false;

  if (process.env.DATABASE_URL) {
    try {
      const dbRows = await prisma.siteEvent.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        orderBy: { createdAt: 'desc' },
        take: 10000,
      });
      events = dbRows.map((r: any) => ({
        site: r.site,
        event: r.event,
        path: r.path,
        visitorId: r.visitorId,
        device: r.device,
        referrer: r.referrer || null,
        createdAt: new Date(r.createdAt),
      }));
      dbConnected = true;
    } catch (err) {
      console.warn('Telemetry summary DB read fallback:', err);
    }
  }

  if (!dbConnected && globalThis.__emreTelemetryMemory) {
    events = globalThis.__emreTelemetryMemory.map((r) => ({
      ...r,
      createdAt: new Date(r.createdAt),
    }));
  }

  const siteStatsMap: Record<
    string,
    {
      site: string;
      views24h: number;
      views7d: number;
      views30d: number;
      unique30d: Set<string>;
      opens3d: number;
      whatsappClicks: number;
      mobileCount: number;
    }
  > = {};

  for (const s of ['limoonhome.com', 'evserenmobilya.com', 'qiens-home', 'vitrin', 'demo-konseptler']) {
    siteStatsMap[s] = {
      site: s,
      views24h: 0,
      views7d: 0,
      views30d: 0,
      unique30d: new Set(),
      opens3d: 0,
      whatsappClicks: 0,
      mobileCount: 0,
    };
  }

  for (const ev of events) {
    const bucketKey = ev.site.startsWith('demo-') ? 'demo-konseptler' : (siteStatsMap[ev.site] ? ev.site : 'qiens-home');
    const st = siteStatsMap[bucketKey];
    st.unique30d.add(ev.visitorId);
    if (ev.device === 'mobile') st.mobileCount++;
    if (ev.event === 'pageview') {
      st.views30d++;
      if (ev.createdAt >= sevenDaysAgo) st.views7d++;
      if (ev.createdAt >= oneDayAgo) st.views24h++;
    } else if (ev.event === 'open_3d' || ev.event === 'open_ar') {
      st.opens3d++;
    } else if (ev.event === 'whatsapp_click') {
      st.whatsappClicks++;
    }
  }

  const sites = Object.values(siteStatsMap).map((st) => ({
    site: st.site,
    views24h: st.views24h,
    views7d: st.views7d,
    views30d: st.views30d,
    unique30d: st.unique30d.size,
    opens3d: st.opens3d,
    whatsappClicks: st.whatsappClicks,
    mobilePct: st.views30d > 0 ? Math.round((st.mobileCount / Math.max(1, st.views30d + st.opens3d + st.whatsappClicks)) * 100) : 0,
  }));

  const totals = {
    views24h: sites.reduce((a, b) => a + b.views24h, 0),
    views7d: sites.reduce((a, b) => a + b.views7d, 0),
    views30d: sites.reduce((a, b) => a + b.views30d, 0),
    unique30d: new Set(events.map((e) => e.visitorId)).size,
    opens3d: sites.reduce((a, b) => a + b.opens3d, 0),
    whatsappClicks: sites.reduce((a, b) => a + b.whatsappClicks, 0),
  };

  const health = await Promise.all(
    MONITORED_SITES.map(async (item) => ({
      ...item,
      ...(await pingSite(item.url)),
    }))
  );

  const recentEvents = events.slice(0, 20).map((e) => ({
    site: e.site,
    event: e.event,
    path: e.path,
    device: e.device,
    createdAt: e.createdAt.toISOString(),
  }));

  return NextResponse.json({
    dbConnected,
    checkedAt: now.toISOString(),
    totals,
    sites,
    health,
    recentEvents,
  });
}
