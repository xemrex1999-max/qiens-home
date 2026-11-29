"use client";

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Activity,
  BarChart3,
  Server,
  Calculator,
  Wallet,
  Clock,
  Lock,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Smartphone,
  Monitor,
  Box,
  MessageCircle,
  Users,
  Eye,
  Plus,
  Trash2,
  ShieldCheck,
  Cloud,
  Database,
  Globe,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SiteMetric {
  site: string;
  views24h: number;
  views7d: number;
  views30d: number;
  unique30d: number;
  opens3d: number;
  whatsappClicks: number;
  mobilePct: number;
}

interface HealthItem {
  id: string;
  label: string;
  url: string;
  stack: string;
  ok: boolean;
  status: number;
  latencyMs: number;
  sslOk: boolean;
  error: string | null;
}

interface RecentEvent {
  site: string;
  event: string;
  path: string;
  device: string;
  createdAt: string;
}

interface SummaryPayload {
  dbConnected: boolean;
  checkedAt: string;
  totals: {
    views24h: number;
    views7d: number;
    views30d: number;
    unique30d: number;
    opens3d: number;
    whatsappClicks: number;
  };
  sites: SiteMetric[];
  health: HealthItem[];
  recentEvents: RecentEvent[];
}

interface LedgerEntry {
  id: string;
  type: 'gelir' | 'gider';
  title: string;
  amountTry: number;
  date: string;
}

const SITE_LABELS: Record<string, string> = {
  'limoonhome.com': 'Limoon Home & Living',
  'evserenmobilya.com': 'Evseren Mobilya',
  'qiens-home': 'Qiens Home 3D (Ana Mağaza)',
  vitrin: 'Müşteri Sunum Vitrini (/vitrin)',
  'demo-konseptler': '5 Özgün Konsept Site (/demo/*)',
};

const QUICK_PLATFORMS = [
  { name: 'Vercel Dashboard', desc: 'Next.js hosting, build & loglar', url: 'https://vercel.com/dashboard', tag: 'Hosting' },
  { name: 'Cloudflare Panel', desc: 'Ücretsiz SSL, DNS, Pages & R2 (10 GB)', url: 'https://dash.cloudflare.com', tag: 'SSL & R2' },
  { name: 'Google Analytics 4', desc: 'Ücretsiz detaylı ziyaretçi & reklam takibi', url: 'https://analytics.google.com', tag: 'Analitik' },
  { name: 'GitHub Depolarım', desc: 'qiens-home & evseren-mobilya kodları', url: 'https://github.com/xemrex1999-max', tag: 'Kod' },
  { name: 'Hetzner Cloud', desc: 'Avrupa VPS (~€6/ay • 20 TB trafik)', url: 'https://console.hetzner.cloud', tag: 'VPS' },
  { name: 'GoDaddy Alan Adları', desc: 'Domain ve Nameserver yönetimi', url: 'https://dcc.godaddy.com', tag: 'Domain' },
  { name: 'Tripo3D Studio', desc: 'Fotoğraftan 3D .glb model üretimi', url: 'https://www.tripo3d.ai', tag: '3D AI' },
  { name: 'Canlı Sunum Vitrinim', desc: 'Müşterilere gönderilen katalog sayfası', url: '/vitrin', tag: 'Vitrin' },
];

const CHANGELOG_TIMELINE = [
  { date: '30 Kas 2026', site: 'Tüm Siteler', title: 'Emre Komuta Merkezi (/komuta) + Gerçek Canlı Ziyaretçi Sayacı', detail: 'Limoon Home, Evseren Mobilya, Qiens Home ve 5 konsept siteye MongoDB destekli gerçek ziyaretçi, 3D açılma ve WhatsApp tıklama sayacı kuruldu.' },
  { date: '30 Kas 2026', site: 'Limoon + Qiens + Evseren', title: 'Modüler Konfigüratör, Kapı Ölçü Kontrolü & AI Stilist', detail: 'Canlı parça/fiyat konfigüratörü, kapı/asansör geçiş testi, gelişmiş filtreleme ve AI oda analizi tüm sitelere canlıya alındı + 2 ayrı A-Z PDF rapor üretildi.' },
  { date: '29 Kas 2026', site: 'Sunum Vitrini (/vitrin)', title: 'Sade Modern Açık Tema + Emre Balcı Biyografisi', detail: 'Koyu tema kaldırılıp modern taş/beyaz mimari tasarıma geçildi; 3 canlı referans, 5 konsept, dürüst karşılaştırma tablosu ve şeffaf avantaj/sınırlar eklendi.' },
  { date: '29 Kas 2026', site: 'Limoon Home', title: 'Cloudflare Ücretsiz SSL Kurulumu Başlatıldı', detail: 'GoDaddy eski SSL hatası tespit edildi; limoonhome.com Cloudflare ücretsiz plana eklendi ve NS yönlendirmesi yapıldı.' },
  { date: '28 Kas 2026', site: 'Limoon Home', title: '3D Oda Stüdyosu + 1:1 iPhone/Android WebAR + AI Chatbot + Mağaza Müziği', detail: '4 satırlık güvenli WordPress yükleyici (limoon-studio.js) ile mevcut mağazayı bozmadan çoklu parça 3D oda, 1:1 AR (iPhone onaylı), canlı AI asistan ve kesintisiz YouTube mağaza müziği yayına alındı.' },
];

const DEFAULT_PIN = process.env.NEXT_PUBLIC_KOMUTA_PIN || '1999';

export default function CommandCenterClient() {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [activeTab, setActiveTab] = useState<'analytics' | 'servers' | 'costs' | 'finance' | 'log'>('analytics');
  const [summary, setSummary] = useState<SummaryPayload | null>(null);
  const [loading, setLoading] = useState(false);

  // Hosting & Agency Cost Simulator
  const [clientCount, setClientCount] = useState(25);
  const [storageGb, setStorageGb] = useState(40);
  const [avgSetupPriceTry, setAvgSetupPriceTry] = useState(20000);
  const [monthlyMaintenanceTry, setMonthlyMaintenanceTry] = useState(1500);
  const [usdTryRate, setUsdTryRate] = useState(36);

  // Personal Finance Ledger (persisted in localStorage)
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [newEntryType, setNewEntryType] = useState<'gelir' | 'gider'>('gelir');
  const [newEntryTitle, setNewEntryTitle] = useState('');
  const [newEntryAmount, setNewEntryAmount] = useState('');

  useEffect(() => {
    try {
      if (sessionStorage.getItem('emre_komuta_ok') === '1') {
        setUnlocked(true);
      }
      const saved = localStorage.getItem('emre_komuta_ledger');
      if (saved) {
        setLedger(JSON.parse(saved));
      } else {
        setLedger([
          { id: 'init-1', type: 'gider', title: 'Yıllık Alan Adı (Domain) Örnek Gideri', amountTry: 450, date: '2026-11-29' },
        ]);
      }
    } catch {}
  }, []);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/telemetry/summary', { cache: 'no-store' });
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error('Summary fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (unlocked) {
      fetchSummary();
    }
  }, [unlocked, fetchSummary]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === DEFAULT_PIN) {
      setUnlocked(true);
      setPinError(false);
      try {
        sessionStorage.setItem('emre_komuta_ok', '1');
      } catch {}
    } else {
      setPinError(true);
    }
  };

  const addLedgerItem = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(newEntryAmount);
    if (!newEntryTitle.trim() || !amt || amt <= 0) return;
    const next: LedgerEntry[] = [
      {
        id: 'l_' + Date.now(),
        type: newEntryType,
        title: newEntryTitle.trim(),
        amountTry: amt,
        date: new Date().toISOString().slice(0, 10),
      },
      ...ledger,
    ];
    setLedger(next);
    setNewEntryTitle('');
    setNewEntryAmount('');
    try {
      localStorage.setItem('emre_komuta_ledger', JSON.stringify(next));
    } catch {}
  };

  const removeLedgerItem = (id: string) => {
    const next = ledger.filter((x) => x.id !== id);
    setLedger(next);
    try {
      localStorage.setItem('emre_komuta_ledger', JSON.stringify(next));
    } catch {}
  };

  // Cost comparisons
  const costModels = useMemo(() => {
    const r2ExtraGb = Math.max(0, storageGb - 10);
    const r2Usd = +(r2ExtraGb * 0.015).toFixed(2);
    const dbUsd = clientCount > 15 ? 25 : 0;

    // Model 1: Vercel Pro + Cloudflare R2
    const vercelUsd = 20 + (clientCount > 120 ? Math.ceil((clientCount - 120) / 80) * 20 : 0) + r2Usd + dbUsd;
    // Model 2: Cloudflare Pages Paid + R2 (Unlimited traffic!)
    const cfPagesUsd = (clientCount > 10 ? 5 : 0) + r2Usd + dbUsd;
    // Model 3: Hetzner CX23/CX33 VPS + Coolify + Cloudflare R2
    const hetznerServers = Math.max(1, Math.ceil(clientCount / 60));
    const hetznerUsd = hetznerServers * 7 + r2Usd; // ~€6 (~$6.5-$7) per 4GB/20TB node, self-hosted DB included!
    // Model 4: Classic Hosting (Avenhost 145 TL/site/month)
    const classicTry = clientCount * 145;

    const monthlyMaintenanceIncomeTry = clientCount * monthlyMaintenanceTry;
    const totalSetupPotentialTry = clientCount * avgSetupPriceTry;

    return {
      r2Usd,
      vercelUsd,
      vercelTry: Math.round(vercelUsd * usdTryRate),
      cfPagesUsd,
      cfPagesTry: Math.round(cfPagesUsd * usdTryRate),
      hetznerUsd,
      hetznerTry: Math.round(hetznerUsd * usdTryRate),
      hetznerServers,
      classicTry,
      monthlyMaintenanceIncomeTry,
      totalSetupPotentialTry,
    };
  }, [clientCount, storageGb, avgSetupPriceTry, monthlyMaintenanceTry, usdTryRate]);

  const ledgerTotals = useMemo(() => {
    const gelir = ledger.filter((x) => x.type === 'gelir').reduce((a, b) => a + b.amountTry, 0);
    const gider = ledger.filter((x) => x.type === 'gider').reduce((a, b) => a + b.amountTry, 0);
    return { gelir, gider, net: gelir - gider };
  }, [ledger]);

  const formatTry = (v: number) => `₺${Math.round(v).toLocaleString('tr-TR')}`;

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] text-stone-900 flex items-center justify-center p-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-sm bg-white border border-stone-200 rounded-[28px] p-8 shadow-xl space-y-5 text-center"
        >
          <div className="w-14 h-14 rounded-2xl bg-stone-900 text-amber-400 flex items-center justify-center mx-auto shadow-md">
            <Lock size={24} />
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-amber-700">
              EMRE ART STÜDYO
            </div>
            <h1 className="text-2xl font-serif font-black">Komuta Merkezi</h1>
            <p className="text-xs text-stone-500">
              Yalnızca yönetici erişimi. Tüm sitelerin canlı verileri, sunucu ve gider takibi.
            </p>
          </div>
          <input
            type="password"
            inputMode="numeric"
            placeholder="Yönetici PIN Kodu"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              setPinError(false);
            }}
            className="w-full px-4 py-3.5 rounded-xl border border-stone-300 text-center text-lg font-bold tracking-[0.35em] outline-none focus:border-stone-900"
            autoFocus
          />
          {pinError && <div className="text-xs font-bold text-rose-600">Hatalı PIN kodu, tekrar deneyin.</div>}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-extrabold uppercase tracking-widest cursor-pointer transition-colors"
          >
            Panele Giriş Yap
          </button>
          <Link href="/vitrin" className="block text-[11px] text-stone-500 hover:text-stone-900">
            ← Müşteri Sunum Vitrinine Dön
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-stone-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#F7F5F0]/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center font-serif font-black text-base">
              EB
            </div>
            <div>
              <div className="text-sm font-serif font-black tracking-tight">EMRE KOMUTA MERKEZİ</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-500">
                Tüm Siteler • Canlı Analitik • Sunucu &amp; Maliyet
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={fetchSummary}
              disabled={loading}
              className="px-3.5 py-2 rounded-full bg-white border border-stone-300 hover:border-stone-900 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={13} className={cn(loading && 'animate-spin')} />
              {loading ? 'Yenileniyor...' : 'Canlı Yenile'}
            </button>
            <Link
              href="/vitrin"
              className="px-3.5 py-2 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
            >
              Vitrin →
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-3 flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'analytics' as const, label: 'Canlı Ziyaretçiler', icon: <BarChart3 size={14} /> },
            { id: 'servers' as const, label: 'Sunucu, SSL & Paneller', icon: <Server size={14} /> },
            { id: 'costs' as const, label: 'Vercel / Cloudflare / Hetzner', icon: <Calculator size={14} /> },
            { id: 'finance' as const, label: 'Gelir & Gider Defteri', icon: <Wallet size={14} /> },
            { id: 'log' as const, label: 'Son Yapılanlar', icon: <Clock size={14} /> },
          ].map((tab) => {
            const act = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer border',
                  act
                    ? 'bg-stone-900 text-white border-stone-900 shadow-sm'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                )}
              >
                {tab.icon} {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Status Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-stone-200 rounded-2xl px-4 py-3 text-xs">
          <div className="flex items-center gap-2">
            <span className={cn('w-2.5 h-2.5 rounded-full', summary?.dbConnected ? 'bg-emerald-500' : 'bg-amber-500')} />
            <span className="font-bold">
              {summary?.dbConnected
                ? 'MongoDB Canlı Kayıt Aktif — Tüm sitelerden gelen gerçek ziyaretler kalıcı kaydediliyor.'
                : 'Canlı Takip Motoru Hazır — Veritabanı bağlantısı kontrol ediliyor (geçici bellek yedekli).'}
            </span>
          </div>
          {summary?.checkedAt && (
            <span className="text-stone-500">
              Son Kontrol: {new Date(summary.checkedAt).toLocaleTimeString('tr-TR')}
            </span>
          )}
        </div>

        {/* ============================================================= */}
        {/* TAB 1: LIVE MULTI-SITE ANALYTICS                              */}
        {/* ============================================================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: 'Son 24 Saat Görüntüleme', value: summary?.totals.views24h ?? 0, icon: <Eye size={16} />, color: 'text-amber-700' },
                { label: 'Son 7 Gün Görüntüleme', value: summary?.totals.views7d ?? 0, icon: <Activity size={16} />, color: 'text-stone-900' },
                { label: 'Son 30 Gün Tekil Kişi', value: summary?.totals.unique30d ?? 0, icon: <Users size={16} />, color: 'text-sky-700' },
                { label: '3D & 1:1 AR Açılma', value: summary?.totals.opens3d ?? 0, icon: <Box size={16} />, color: 'text-purple-700' },
                { label: 'WhatsApp Tıklama', value: summary?.totals.whatsappClicks ?? 0, icon: <MessageCircle size={16} />, color: 'text-emerald-700' },
              ].map((kpi) => (
                <div key={kpi.label} className="bg-white border border-stone-200 rounded-2xl p-5 space-y-2 shadow-sm">
                  <div className={cn('flex items-center justify-between', kpi.color)}>
                    <span className="text-[11px] font-bold text-stone-500">{kpi.label}</span>
                    {kpi.icon}
                  </div>
                  <div className="text-3xl font-serif font-black">{kpi.value.toLocaleString('tr-TR')}</div>
                </div>
              ))}
            </div>

            {/* Per-Site Table */}
            <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
              <div className="p-5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-serif font-black">Site Bazlı Canlı Trafik &amp; Dönüşüm Tablosu</h2>
                  <p className="text-xs text-stone-500">
                    Sıfır sahte veri — sayaç bugün devreye alındı, siteler ziyaret edildikçe gerçek rakamlar anında artar.
                  </p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse min-w-[660px]">
                  <thead>
                    <tr className="bg-[#F7F5F0] border-b border-stone-200 text-stone-500 uppercase text-[10px] tracking-wider">
                      <th className="py-3.5 px-5">Site</th>
                      <th className="py-3.5 px-4">Bugün (24s)</th>
                      <th className="py-3.5 px-4">Son 7 Gün</th>
                      <th className="py-3.5 px-4">Son 30 Gün</th>
                      <th className="py-3.5 px-4">Tekil Ziyaretçi</th>
                      <th className="py-3.5 px-4">3D / AR</th>
                      <th className="py-3.5 px-4">WhatsApp</th>
                      <th className="py-3.5 px-4">Mobil %</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {(summary?.sites || []).map((st) => (
                      <tr key={st.site} className="hover:bg-stone-50">
                        <td className="py-3.5 px-5 font-bold text-stone-900">
                          {SITE_LABELS[st.site] || st.site}
                          <div className="text-[10px] font-normal text-stone-400">{st.site}</div>
                        </td>
                        <td className="py-3.5 px-4 font-black text-amber-800">{st.views24h}</td>
                        <td className="py-3.5 px-4 font-semibold">{st.views7d}</td>
                        <td className="py-3.5 px-4 font-semibold">{st.views30d}</td>
                        <td className="py-3.5 px-4 font-semibold text-sky-700">{st.unique30d}</td>
                        <td className="py-3.5 px-4 font-bold text-purple-700">{st.opens3d}</td>
                        <td className="py-3.5 px-4 font-bold text-emerald-700">{st.whatsappClicks}</td>
                        <td className="py-3.5 px-4 text-stone-600">%{st.mobilePct}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Activity Feed */}
            <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-3 shadow-sm">
              <h3 className="text-base font-serif font-black">Canlı Son Hareketler (Son 20 Olay)</h3>
              {summary?.recentEvents && summary.recentEvents.length > 0 ? (
                <div className="divide-y divide-stone-100 text-xs">
                  {summary.recentEvents.map((ev, idx) => (
                    <div key={idx} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {ev.device === 'mobile' ? <Smartphone size={14} className="text-stone-400" /> : <Monitor size={14} className="text-stone-400" />}
                        <span className="font-bold">{SITE_LABELS[ev.site] || ev.site}</span>
                        <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[10px] font-bold">
                          {ev.event === 'pageview' ? 'Sayfa Görüntüleme' : ev.event === 'whatsapp_click' ? 'WhatsApp Tıklama' : '3D / AR Açıldı'}
                        </span>
                        <span className="text-stone-400 text-[11px]">{ev.path}</span>
                      </div>
                      <span className="text-[11px] text-stone-400">
                        {new Date(ev.createdAt).toLocaleString('tr-TR')}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500">
                  Henüz olay kaydı düşmedi. `limoonhome.com`, `evserenmobilya.com` veya `/vitrin` açıldığı anda burada canlı akmaya başlar.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ============================================================= */}
        {/* TAB 2: SERVERS, SSL & QUICK ACCESS PANELS                     */}
        {/* ============================================================= */}
        {activeTab === 'servers' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(summary?.health || []).map((h) => (
                <div key={h.id} className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-black">{h.label}</div>
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-amber-700 hover:underline inline-flex items-center gap-1"
                      >
                        {h.url} <ExternalLink size={11} />
                      </a>
                    </div>
                    {h.ok ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold inline-flex items-center gap-1">
                        <CheckCircle2 size={12} /> Çevrimiçi • {h.latencyMs} ms
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold inline-flex items-center gap-1">
                        {h.sslOk ? <XCircle size={12} /> : <AlertTriangle size={12} />} {h.error || 'Kontrol Gerekli'}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-stone-500 flex items-center justify-between pt-2 border-t border-stone-100">
                    <span>{h.stack}</span>
                    <span className={cn('font-bold', h.sslOk ? 'text-emerald-700' : 'text-amber-700')}>
                      SSL: {h.sslOk ? 'Geçerli' : 'Cloudflare Bekleniyor'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-serif font-black">A’dan Z’ye Bağlı Olduğumuz Tüm Sistemler &amp; Mimari Rehber</h2>
              <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse min-w-[680px]">
                    <thead>
                      <tr className="bg-[#F7F5F0] border-b border-stone-200 text-[10px] uppercase tracking-wider text-stone-500">
                        <th className="py-3 px-4">Sistem / Servis</th>
                        <th className="py-3 px-4">Ne İşe Yarar?</th>
                        <th className="py-3 px-4">Hangi Sitemizde Kullanılıyor?</th>
                        <th className="py-3 px-4">Durum</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {[
                        { name: 'GitHub', role: 'Tüm kodlarımızın güvenli deposu (kasa)', where: 'qiens-home & evseren-mobilya', status: 'Aktif' },
                        { name: 'GitHub Pages', role: 'Ücretsiz statik HTML/CSS/JS yayınlama', where: 'evserenmobilya.com', status: 'Aktif' },
                        { name: 'Vercel', role: 'Next.js bulut hosting + global CDN (limoon-studio.js kaynağı)', where: 'qiens-home.vercel.app, /vitrin, /komuta, 5 konsept', status: 'Aktif' },
                        { name: 'Cloudflare (DNS & SSL)', role: 'Ömür boyu ücretsiz SSL + güvenlik kalkanı + NS yönlendirme', where: 'limoonhome.com (mona.ns.cloudflare.com)', status: 'Aktif / SSL Bağlandı' },
                        { name: 'Cloudflare R2', role: '10 GB ücretsiz, sınırsız $0 trafikli 3D .glb model deposu', where: 'Tüm sitelerdeki büyüyen 3D arşivi için', status: 'Kuruluma Hazır' },
                        { name: 'GoDaddy (Domain)', role: 'Alan adı kayıt yeri ve Nameserver (NS) yönlendirici', where: 'limoonhome.com', status: 'Cloudflare NS Yönlü' },
                        { name: 'WordPress Code Snippets', role: '4 satırlık limonn new yükleyicisi (siteyi bozmadan 3D/AR/AI)', where: 'limoonhome.com', status: 'Canlı' },
                        { name: 'MongoDB + Emre Sayaç', role: 'Tüm sitelerden canlı ziyaretçi, 3D ve WhatsApp kayıtları', where: 'Limoon Home, Evseren, Qiens, Vitrin, 5 Konsept', status: 'Canlı' },
                        { name: 'Tripo3D', role: 'Fotoğraftan 3D .glb üretimi (geçici link -> R2 kalıcı kayıt)', where: '3D model üretim hattı', status: 'Aktif Kullanımda' },
                        { name: 'Hetzner Cloud', role: 'Avrupa VPS (~€6/ay • 20 TB trafik • tam kontrol alternatifi)', where: 'Büyük ölçekli kendi sunucun opsiyonu', status: 'Alternatif Hazır' },
                        { name: 'İyzico / PayTR', role: 'Resmi vergi levhalı sanal POS ve banka taksit onayı', where: 'Müşteri onayından sonra canlı ödeme', status: 'Entegrasyona Hazır' },
                      ].map((row) => (
                        <tr key={row.name} className="hover:bg-stone-50">
                          <td className="py-3 px-4 font-bold text-stone-900">{row.name}</td>
                          <td className="py-3 px-4 text-stone-600">{row.role}</td>
                          <td className="py-3 px-4 text-stone-700 font-medium">{row.where}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold whitespace-nowrap">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-serif font-black">Tek Tık Yönetim Panellerim</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {QUICK_PLATFORMS.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target={p.url.startsWith('http') ? '_blank' : undefined}
                    rel={p.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="bg-white border border-stone-200 hover:border-stone-900 rounded-2xl p-4 space-y-2 transition-all shadow-sm group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-bold">
                        {p.tag}
                      </span>
                      <ExternalLink size={13} className="text-stone-400 group-hover:text-stone-900" />
                    </div>
                    <div className="text-sm font-bold">{p.name}</div>
                    <div className="text-[11px] text-stone-500">{p.desc}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================= */}
        {/* TAB 3: HOSTING & SCALING COST SIMULATOR (VERCEL/CF/HETZNER)   */}
        {/* ============================================================= */}
        {activeTab === 'costs' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-3xl p-6 space-y-5 shadow-sm">
              <div>
                <h2 className="text-xl font-serif font-black">Ajans Ölçek &amp; Sunucu Maliyet Hesaplayıcısı</h2>
                <p className="text-xs text-stone-500">
                  Müşteri sayını ve 3D model arşivini kaydır — Vercel Pro, Cloudflare Pages, Hetzner VPS ve Klasik Hosting maliyetlerini anında karşılaştır.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
                <label className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <span>Müşteri Site Sayısı</span>
                    <span className="text-amber-700">{clientCount} Site</span>
                  </div>
                  <input type="range" min={1} max={300} value={clientCount} onChange={(e) => setClientCount(Number(e.target.value))} className="w-full accent-stone-900" />
                </label>

                <label className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <span>3D Model Arşivi (R2)</span>
                    <span className="text-amber-700">{storageGb} GB</span>
                  </div>
                  <input type="range" min={5} max={500} step={5} value={storageGb} onChange={(e) => setStorageGb(Number(e.target.value))} className="w-full accent-stone-900" />
                </label>

                <label className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <span>Aylık Bakım Geliri/Site</span>
                    <span className="text-emerald-700">{formatTry(monthlyMaintenanceTry)}</span>
                  </div>
                  <input type="range" min={0} max={5000} step={250} value={monthlyMaintenanceTry} onChange={(e) => setMonthlyMaintenanceTry(Number(e.target.value))} className="w-full accent-emerald-700" />
                </label>

                <label className="space-y-1.5">
                  <div className="flex justify-between font-bold">
                    <span>USD / TL Kuru</span>
                    <span>{usdTryRate} ₺</span>
                  </div>
                  <input type="range" min={32} max={50} value={usdTryRate} onChange={(e) => setUsdTryRate(Number(e.target.value))} className="w-full accent-stone-900" />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-emerald-500 rounded-3xl p-5 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-emerald-700">
                  <span className="text-[10px] font-black uppercase tracking-wider">EN EKONOMİK • ÖNERİLEN</span>
                  <Cloud size={16} />
                </div>
                <div className="text-base font-black">Cloudflare Pages + R2</div>
                <div className="text-2xl font-serif font-black text-emerald-700">
                  ${costModels.cfPagesUsd.toFixed(2)} <span className="text-xs font-sans font-normal text-stone-500">/ ay ({formatTry(costModels.cfPagesTry)})</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Sınırsız trafik + 0$ bant genişliği + ticari kullanım serbest. R2 3D depo: ${costModels.r2Usd}/ay.
                </p>
              </div>

              <div className="bg-white border-2 border-amber-400 rounded-3xl p-5 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-amber-700">
                  <span className="text-[10px] font-black uppercase tracking-wider">TAM KONTROL • 20 TB TRAFİK</span>
                  <Server size={16} />
                </div>
                <div className="text-base font-black">Hetzner VPS + Coolify + R2</div>
                <div className="text-2xl font-serif font-black text-amber-800">
                  ${costModels.hetznerUsd.toFixed(2)} <span className="text-xs font-sans font-normal text-stone-500">/ ay ({formatTry(costModels.hetznerTry)})</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  {costModels.hetznerServers}× Hetzner CX23 (4 GB RAM, 40 GB NVMe, 20 TB trafik). Next.js + MongoDB + WordPress hepsi kendi sunucunda!
                </p>
              </div>

              <div className="bg-white border border-stone-200 rounded-3xl p-5 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-stone-600">
                  <span className="text-[10px] font-black uppercase tracking-wider">EN KOLAY NEXT.JS</span>
                  <Globe size={16} />
                </div>
                <div className="text-base font-black">Vercel Pro + R2</div>
                <div className="text-2xl font-serif font-black">
                  ${costModels.vercelUsd.toFixed(2)} <span className="text-xs font-sans font-normal text-stone-500">/ ay ({formatTry(costModels.vercelTry)})</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Sıfır sunucu yönetimi, 1 TB/ay trafik dahil. 3D dosyaları R2’de tutulduğu sürece ekstra trafik sürprizi olmaz.
                </p>
              </div>

              <div className="bg-stone-100 border border-stone-300 rounded-3xl p-5 space-y-2">
                <div className="flex items-center justify-between text-rose-700">
                  <span className="text-[10px] font-black uppercase tracking-wider">KLASİK HOSTING (KIYAS)</span>
                  <Database size={16} />
                </div>
                <div className="text-base font-black">Avenhost vb. (145 ₺/site)</div>
                <div className="text-2xl font-serif font-black text-rose-700">
                  {formatTry(costModels.classicTry)} <span className="text-xs font-sans font-normal text-stone-500">/ ay</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Her müşteri için ayrı cPanel hosting alınırsa maliyet ölçeklendikçe katlanır.
                </p>
              </div>
            </div>

            <div className="bg-stone-900 text-white rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                  {clientCount} MÜŞTERİDE POTANSİYEL GELİR / GİDER ÖZETİ
                </div>
                <div className="text-lg sm:text-2xl font-serif font-black mt-1">
                  Kurulum Potansiyeli: {formatTry(costModels.totalSetupPotentialTry)} • Aylık Bakım: {formatTry(costModels.monthlyMaintenanceIncomeTry)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-stone-400">Hetzner / Cloudflare Aylık Sunucu Gideri</div>
                <div className="text-xl font-black text-emerald-400">
                  Sadece {formatTry(costModels.hetznerTry)} / ay
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================= */}
        {/* TAB 4: PERSONAL INCOME & EXPENSE LEDGER                       */}
        {/* ============================================================= */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-5">
                <div className="text-xs font-bold text-stone-500">Toplam Gelir</div>
                <div className="text-3xl font-serif font-black text-emerald-700 mt-1">{formatTry(ledgerTotals.gelir)}</div>
              </div>
              <div className="bg-white border border-rose-200 rounded-2xl p-5">
                <div className="text-xs font-bold text-stone-500">Toplam Gider</div>
                <div className="text-3xl font-serif font-black text-rose-700 mt-1">{formatTry(ledgerTotals.gider)}</div>
              </div>
              <div className="bg-stone-900 text-white rounded-2xl p-5">
                <div className="text-xs font-bold text-stone-400">Net Kâr</div>
                <div className="text-3xl font-serif font-black text-amber-400 mt-1">{formatTry(ledgerTotals.net)}</div>
              </div>
            </div>

            <form onSubmit={addLedgerItem} className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-wrap gap-3 items-center">
              <select
                value={newEntryType}
                onChange={(e) => setNewEntryType(e.target.value as 'gelir' | 'gider')}
                className="px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-bold bg-white"
              >
                <option value="gelir">+ Gelir (Müşteri Ödemesi)</option>
                <option value="gider">− Gider (Sunucu / Domain / API)</option>
              </select>
              <input
                type="text"
                placeholder="Açıklama (Örn: Limoon Home 3D Kurulum veya Hetzner VPS)"
                value={newEntryTitle}
                onChange={(e) => setNewEntryTitle(e.target.value)}
                className="flex-1 min-w-[220px] px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs outline-none"
              />
              <input
                type="number"
                placeholder="Tutar (TL)"
                value={newEntryAmount}
                onChange={(e) => setNewEntryAmount(e.target.value)}
                className="w-36 px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-bold outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={14} /> Kaydet
              </button>
            </form>

            <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
              {ledger.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-stone-900">{item.title}</div>
                    <div className="text-[11px] text-stone-400">{item.date}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={cn('text-sm font-black', item.type === 'gelir' ? 'text-emerald-700' : 'text-rose-700')}>
                      {item.type === 'gelir' ? '+' : '−'} {formatTry(item.amountTry)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeLedgerItem(item.id)}
                      className="text-stone-400 hover:text-rose-600 cursor-pointer"
                      title="Sil"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================= */}
        {/* TAB 5: CHANGELOG / WHAT WE BUILT                              */}
        {/* ============================================================= */}
        {activeTab === 'log' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
              <ShieldCheck size={15} /> PROJE GELİŞTİRME GÜNLÜĞÜ (A’DAN Z’YE)
            </div>
            <div className="space-y-4">
              {CHANGELOG_TIMELINE.map((log, i) => (
                <div key={i} className="border-l-2 border-amber-500 pl-4 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-extrabold text-amber-800">{log.date}</span>
                    <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-700 font-bold">{log.site}</span>
                  </div>
                  <div className="text-sm font-black text-stone-900">{log.title}</div>
                  <p className="text-xs text-stone-600 leading-relaxed">{log.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
