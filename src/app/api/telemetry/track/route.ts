import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// In-memory fallback ring buffer when DATABASE_URL is unavailable in preview environments
declare global {
  var __emreTelemetryMemory: Array<{
    site: string;
    event: string;
    path: string;
    visitorId: string;
    device: string;
    referrer: string | null;
    createdAt: string;
  }> | undefined;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const site = String(body.site || 'unknown').slice(0, 64).trim();
    const event = String(body.event || 'pageview').slice(0, 40).trim();
    const path = String(body.path || '/').slice(0, 200).trim();
    const visitorId = String(body.visitorId || 'anon').slice(0, 64).trim();
    const device = body.device === 'mobile' ? 'mobile' : 'desktop';
    const referrer = body.referrer ? String(body.referrer).slice(0, 200) : null;

    const record = {
      site,
      event,
      path,
      visitorId,
      device,
      referrer,
      createdAt: new Date().toISOString(),
    };

    if (!globalThis.__emreTelemetryMemory) {
      globalThis.__emreTelemetryMemory = [];
    }
    globalThis.__emreTelemetryMemory.unshift(record);
    if (globalThis.__emreTelemetryMemory.length > 500) {
      globalThis.__emreTelemetryMemory.length = 500;
    }

    let persisted = false;
    if (process.env.DATABASE_URL) {
      try {
        await prisma.siteEvent.create({
          data: {
            site,
            event,
            path,
            visitorId,
            device,
            referrer,
          },
        });
        persisted = true;
      } catch (dbErr) {
        console.warn('Telemetry DB write fallback:', dbErr);
      }
    }

    return NextResponse.json({ ok: true, persisted }, { headers: CORS_HEADERS });
  } catch (err) {
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400, headers: CORS_HEADERS });
  }
}
