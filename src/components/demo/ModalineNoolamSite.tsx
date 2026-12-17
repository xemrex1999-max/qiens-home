"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Box, MessageCircle, Sparkles, ArrowUpRight, ChevronLeft, ChevronRight,
  CheckCircle2, Plus, Check, Layers, ShieldCheck, Truck, X, Menu, Phone
} from 'lucide-react';
import Gallery3DStudio from '@/components/demo/Gallery3DStudio';
import { ALL_DEMO_THEMES, SHARED_DEMO_PRODUCTS, DemoProduct } from '@/data/demoThemes';

const WA_PHONE = '905314602597';

const ARCH_MOODS = [
  {
    id: 'terracotta',
    mood: '01 · TOPRAK & KETEN',
    title: 'Sıcak Minimalizm',
    subtitle: 'Doğal meşe, ham keten ve gün ışığıyla sakin salonlar.',
    image: '/images/aliss/rio-corner.jpg',
    accent: '#9C3D24',
  },
  {
    id: 'burgundy',
    mood: '02 · BORDO & DOKU',
    title: 'İmza Kontrast',
    subtitle: 'Bordo deri detaylar ve yumuşak bukle kumaşın cesur dengesi.',
    image: '/images/aliss/oscar-col.jpg',
    accent: '#6B1D2A',
  },
  {
    id: 'walnut',
    mood: '03 · CEVİZ & SEHPA',
    title: 'Mimari İşlev',
    subtitle: 'Entegre masif ceviz sehpalı çağdaş oturma kurguları.',
    image: '/images/aliss/paris-sofa.jpg',
    accent: '#7A5438',
  },
  {
    id: 'marble',
    mood: '04 · MERMER & ZİYAFET',
    title: 'İtalyan Sofrası',
    subtitle: 'Calacatta mermer tabla ve kıvrımlı masif ayaklar.',
    image: '/images/yemek_odasi.png',
    accent: '#8B6D43',
  },
  {
    id: 'ivory',
    mood: '05 · FİLDİŞİ & HUZUR',
    title: 'Butik Yatak Odası',
    subtitle: 'Döşemeli başlık, mat lake ve ferah depolama mimarisi.',
    image: '/images/elite-bedroom-user.jpg',
    accent: '#6E5A49',
  },
  {
    id: 'boucle',
    mood: '06 · BUKLE & KONFOR',
    title: 'Dingin Köşeler',
    subtitle: 'Derin minderler ve özel ölçü modüler köşe sistemleri.',
    image: '/images/aliss/oscar-corner.jpg',
    accent: '#4A3F35',
  },
];

interface LookItem {
  id: string;
  slot: 'Koltuk' | 'Berjer' | 'Yemek / Konsol' | 'Tamamlayıcı';
  name: string;
  price: number;
  image: string;
  finish: string;
}

const LOOK_BUILDER_ITEMS: LookItem[] = [
  { id: 'lb-rio', slot: 'Koltuk', name: 'Rio Ceviz Raflı Köşe', price: 68500, image: '/images/aliss/rio-corner.jpg', finish: 'Krem Bukle + Ceviz' },
  { id: 'lb-paris', slot: 'Koltuk', name: 'Paris Sehpalı Koltuk', price: 54900, image: '/images/aliss/paris-sofa.jpg', finish: 'Oatmeal Keten + Masif' },
  { id: 'lb-berjer', slot: 'Berjer', name: 'ModaLine İmza Berjer', price: 14800, image: '/images/limoon-berjer.jpg', finish: 'Karamel Bukle' },
  { id: 'lb-yemek', slot: 'Yemek / Konsol', name: 'Ayça Mermer Yemek Takımı', price: 71400, image: '/images/yemek_odasi.png', finish: 'Calacatta Mermer' },
  { id: 'lb-tv', slot: 'Tamamlayıcı', name: 'Mimari Ceviz TV Ünitesi', price: 24500, image: '/images/tv_unitesi.png', finish: 'Doğal Ceviz & Lake' },
];

const DECK_CARDS = [
  { id: 'd1', name: 'Rio Corner', tag: 'KÖŞE SERİSİ', color: '#8C2D23', image: '/images/aliss/rio-corner.jpg', price: '68.500 ₺' },
  { id: 'd2', name: 'Oscar Koleksiyon', tag: 'İMZA SERİ', color: '#5A1B27', image: '/images/aliss/oscar-col.jpg', price: '74.200 ₺' },
  { id: 'd3', name: 'Paris Koltuk', tag: 'CEVİZ SEHPALI', color: '#8A6240', image: '/images/aliss/paris-sofa.jpg', price: '54.900 ₺' },
  { id: 'd4', name: 'Milano Yemek', tag: 'MERMER TABLA', color: '#2F3A36', image: '/images/yemek_odasi.png', price: '71.400 ₺' },
  { id: 'd5', name: 'Elit Yatak Odası', tag: 'BUTİK SERİ', color: '#4B3B31', image: '/images/elite-bedroom-user.jpg', price: '75.600 ₺' },
];

export default function ModalineNoolamSite() {
  const theme = ALL_DEMO_THEMES['modaline'];
  const [selectedLookIds, setSelectedLookIds] = useState<string[]>(['lb-rio', 'lb-berjer', 'lb-tv']);
  const [activeDeck, setActiveDeck] = useState<number>(2);
  const [railCat, setRailCat] = useState<string>('Tümü');
  const [liftedProd, setLiftedProd] = useState<DemoProduct | null>(null);
  const [show3D, setShow3D] = useState<boolean>(true);
  const [mvReady, setMvReady] = useState<boolean>(false);
  const [scrollAngle, setScrollAngle] = useState<number>(32);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [mobileMenu, setMobileMenu] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ((window as any).customElements?.get('model-viewer')) {
      setMvReady(true);
      return;
    }
    const existing = document.querySelector('script[data-mv-cinema="1"]');
    if (existing) {
      existing.addEventListener('load', () => setMvReady(true));
      return;
    }
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
    s.setAttribute('data-mv-cinema', '1');
    s.onload = () => setMvReady(true);
    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrollAngle(Math.round(32 + Math.min(200, y * 0.25)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const MV = 'model-viewer' as any;

  useEffect(() => {
    const t = setInterval(() => setActiveDeck((d) => (d + 1) % DECK_CARDS.length), 4500);
    return () => clearInterval(t);
  }, []);

  const toggleLookItem = (id: string) => {
    setSelectedLookIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const chosenLookItems = LOOK_BUILDER_ITEMS.filter((i) => selectedLookIds.includes(i.id));
  const lookTotal = chosenLookItems.reduce((acc, i) => acc + i.price, 0);
  const lookDiscount = chosenLookItems.length >= 3 ? Math.round(lookTotal * 0.08) : 0;
  const lookFinal = lookTotal - lookDiscount;

  const railProducts =
    railCat === 'Tümü'
      ? SHARED_DEMO_PRODUCTS
      : SHARED_DEMO_PRODUCTS.filter((p) => p.category === railCat);

  const openWA = (text: string) => {
    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241612] selection:bg-[#6B1D2A] selection:text-white">
      {/* TOP STUDIO PREVIEW BAR */}
      <div className="bg-[#231015] text-[#F5E9D6] text-[11px] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="truncate">
            <strong className="text-[#E5CFA2]">MODALINE · NOOLAM EDİTORYAL KONSEPT</strong> — Kemerli Lookbook, Kombini Kur, Eğimli Kart Destesi &amp; İnteraktif Ray Vitrini
          </span>
          <div className="flex items-center gap-2">
            <Link href="/vitrin" className="px-2.5 py-1 rounded-full border border-white/20 hover:bg-white/10 text-[10.5px] font-semibold">
              ← Vitrin
            </Link>
            <Link href="/demo/aura-luxe" className="px-2.5 py-1 rounded-full bg-[#C5A46D] text-[#1A0D10] text-[10.5px] font-extrabold">
              Aura Luxe 3D Sinema →
            </Link>
          </div>
        </div>
      </div>

      {/* EDITORIAL HERITAGE HEADER */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#E7DCCD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[74px] flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-t-full bg-[#6B1D2A] text-[#F5E4C3] flex items-center justify-center font-serif font-bold text-lg shadow-sm">
              M
            </span>
            <div>
              <div className="text-lg font-serif font-bold tracking-[0.22em] text-[#241612] leading-none">MODALINE</div>
              <div className="text-[9.5px] uppercase tracking-[0.26em] text-[#8B5E4B] mt-1">ATELIER &amp; SHOWROOM</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-[0.16em] text-[#5B453C]">
            <a href="#atmosfer" className="hover:text-[#6B1D2A] transition-colors">6 Atmosfer</a>
            <a href="#kombin" className="hover:text-[#6B1D2A] transition-colors">Odayı Kur</a>
            <a href="#deste" className="hover:text-[#6B1D2A] transition-colors">Kart Destesi</a>
            <a href="#ray" className="hover:text-[#6B1D2A] transition-colors">Ray Vitrini</a>
            <a href="#studio3d" className="text-[#6B1D2A] hover:underline">✨ 3D Stüdyo</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openWA('Merhaba Emre Bey, ModaLine Noolam editoryal showroom konsepti hakkında bilgi almak istiyorum.')}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6B1D2A] hover:bg-[#4F131E] text-[#FBF5EB] text-xs font-bold tracking-wider cursor-pointer transition-colors"
            >
              <MessageCircle size={14} /> Özel Teklif Al
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((m) => !m)}
              className="lg:hidden p-2 rounded-full border border-[#D9C9B6] text-[#241612]"
              aria-label="Menü"
            >
              {mobileMenu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="lg:hidden border-t border-[#E7DCCD] bg-[#FAF6F0] px-5 py-4 flex flex-col gap-2.5 text-xs font-bold uppercase tracking-wider">
            <a href="#atmosfer" onClick={() => setMobileMenu(false)} className="py-1.5">6 Atmosfer</a>
            <a href="#kombin" onClick={() => setMobileMenu(false)} className="py-1.5">Odayı Kur (Try the Look)</a>
            <a href="#deste" onClick={() => setMobileMenu(false)} className="py-1.5">Eğimli Kart Destesi</a>
            <a href="#ray" onClick={() => setMobileMenu(false)} className="py-1.5">İnteraktif Ray Vitrini</a>
            <a href="#studio3d" onClick={() => setMobileMenu(false)} className="py-1.5 text-[#6B1D2A]">✨ 3D Canlı Stüdyo</a>
          </div>
        )}
      </header>

      {/* 1. FULL-BLEED EDITORIAL HERITAGE HERO ("Woven for the Living Space") */}
      <section id="top" className="relative w-full min-h-[84vh] flex items-end overflow-hidden bg-[#1D0D11] text-[#FAF5EC]">
        <img
          src="/images/aliss/oscar-col.jpg"
          alt="ModaLine Editorial Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D0D11] via-[#1D0D11]/35 to-[#1D0D11]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D0D11]/85 via-[#1D0D11]/30 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-10 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A46D]/15 border border-[#C5A46D]/40 text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#E8CFA1]">
              <Sparkles size={12} /> 2027 ATELIER LOOKBOOK · EDİTORYAL SHOWROOM
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-serif font-light leading-[1.02] tracking-tight">
              Yaşam Alanı İçin{' '}
              <span className="italic text-[#E8CFA1] block sm:inline">Dokunmuş Zarafet.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#EAE0D5]/90 max-w-xl leading-relaxed">
              Sıradan e-ticaret ızgaralarının ötesinde: kemerli lookbook galerisi, tek tıkla oda kombinleyici,
              eğimli koleksiyon destesi ve ray üzerinde yükselen 3D ürünler.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#kombin"
                className="px-7 py-3.5 rounded-full bg-[#E8CFA1] hover:bg-white text-[#1D0D11] text-xs font-extrabold uppercase tracking-[0.18em] transition-colors shadow-xl"
              >
                Odanı Şimdi Kur →
              </a>
              <a
                href="#studio3d"
                className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-xs font-extrabold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors"
              >
                <Box size={15} /> 3D Galeri Stüdyosu
              </a>
            </div>
          </div>

          {/* Floating Heritage Arch Preview Card on Right — WITH LIVE 3D MODEL INSIDE! */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="w-[330px] rounded-t-full rounded-b-3xl overflow-hidden border-2 border-[#E8CFA1]/50 bg-gradient-to-b from-[#2E131B] to-[#16080B] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
              <div className="rounded-t-full rounded-b-2xl overflow-hidden h-[390px] relative bg-gradient-to-b from-[#3A1721]/60 to-[#14070A]">
                {mvReady ? (
                  <MV
                    src="/models/freya-kose-koltuk.glb"
                    alt="ModaLine 3D Köşe Koltuk"
                    camera-controls
                    auto-rotate
                    rotation-per-second="18deg"
                    camera-orbit={`${scrollAngle}deg 74deg 112%`}
                    shadow-intensity="1.3"
                    exposure="1.15"
                    environment-image="neutral"
                    style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
                  />
                ) : (
                  <img src="/images/aliss/rio-corner.jpg" alt="Rio Arch" className="w-full h-full object-cover" />
                )}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 text-center">
                  <div className="text-[9.5px] uppercase tracking-[0.26em] text-[#E8CFA1]">CANLI 3D KEMER VİTRİN</div>
                  <div className="text-lg font-serif text-white">Freya Modüler Köşe · 360°</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOOLAM SIGNATURE MAROON & TEMPLE GOLD KINETIC TICKER STRIP */}
      <div className="w-full bg-[#6B1D2A] text-[#E8CFA1] border-y border-[#E8CFA1]/30 py-3 overflow-hidden">
        <style>{`@keyframes noolamMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
        <div
          className="flex whitespace-nowrap gap-10 text-[11px] font-extrabold uppercase tracking-[0.28em]"
          style={{ animation: 'noolamMarquee 22s linear infinite', width: 'max-content' }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10">
              <span>TRY THE LOOK · ODAYI KUR</span>
              <span>✦</span>
              <span>360° CANLI 3D SHOWROOM</span>
              <span>✦</span>
              <span>PERA EXCLUSIVE BUKLE</span>
              <span>✦</span>
              <span>İNEGÖL ATELIER ÖZEL ÖLÇÜ</span>
              <span>✦</span>
              <span>1:1 WEBAR ODANDA GÖR</span>
              <span>✦</span>
              <span>KEMERLİ LOOKBOOK</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. SIX MOODS — ARCHED LOOKBOOK CARDS (NOOLAM SIGNATURE!) */}
      <section id="atmosfer" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#8B5E4B]">
            ALTI ATMOSFER · ZAMANSIZ ÇİZGİLER
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#241612]">
            Kemerli <span className="italic text-[#6B1D2A]">Lookbook</span> Galerisi
          </h2>
          <p className="text-xs sm:text-sm text-[#6B584E]">
            Her koleksiyon kendi ışık ve malzeme hikayesiyle kemerli mimari vitrinlerde sergilenir.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {ARCH_MOODS.map((m) => (
            <div
              key={m.id}
              className="group relative bg-white rounded-t-[180px] rounded-b-[28px] p-3 border border-[#E7DCCD] hover:border-[#6B1D2A]/50 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative rounded-t-[170px] rounded-b-[20px] overflow-hidden aspect-[4/5]">
                <img
                  src={m.image}
                  alt={m.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                  <div className="text-[9.5px] font-extrabold uppercase tracking-[0.25em] text-[#E8CFA1]">{m.mood}</div>
                  <h3 className="text-2xl font-serif font-light">{m.title}</h3>
                  <p className="text-[11.5px] text-white/80 leading-relaxed">{m.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TRY THE LOOK — INTERACTIVE ROOM COMBINATION BUILDER */}
      <section id="kombin" className="w-full bg-[#241116] text-[#FAF5EC] py-16 sm:py-24 border-y border-[#C5A46D]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#E8CFA1]">
                İNTERAKTİF KOMBİN STÜDYOSU · TRY THE LOOK
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-light">
                Salonunu <span className="italic text-[#E8CFA1]">Parça Parça</span> Birleştir
              </h2>
            </div>
            <div className="px-4 py-2 rounded-full bg-[#E8CFA1]/15 border border-[#E8CFA1]/30 text-xs font-bold text-[#E8CFA1]">
              3+ Parça Kombinde Anında %8 Paket İndirimi!
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Live Visual Moodboard of Chosen Pieces */}
            <div className="lg:col-span-7 bg-[#17090D] rounded-[30px] border border-white/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#E8CFA1]">SEÇİLİ SALON KOMBİNİNİZ</div>
                  <div className="text-xl font-serif mt-0.5">{chosenLookItems.length} Parça Seçildi</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                  Canlı Hesaplama
                </span>
              </div>

              {chosenLookItems.length === 0 ? (
                <div className="h-64 rounded-2xl border border-dashed border-white/20 flex items-center justify-center text-sm text-stone-400">
                  Sağdaki listeden en az 1 parça seçerek kombininizi oluşturun.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {chosenLookItems.map((item) => (
                    <div key={item.id} className="relative rounded-2xl overflow-hidden border border-[#E8CFA1]/30 bg-black/40">
                      <img src={item.image} alt={item.name} className="w-full h-36 object-cover" />
                      <div className="p-3 space-y-0.5">
                        <div className="text-[9px] uppercase tracking-wider text-[#E8CFA1]">{item.slot}</div>
                        <div className="text-xs font-bold text-white truncate">{item.name}</div>
                        <div className="text-[11px] text-stone-300">{item.price.toLocaleString('tr-TR')} ₺</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  {lookDiscount > 0 && (
                    <div className="text-xs text-emerald-400 font-semibold">
                      %8 Kombin Avantajı: -{lookDiscount.toLocaleString('tr-TR')} ₺
                    </div>
                  )}
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-[#E8CFA1]">
                    {lookFinal.toLocaleString('tr-TR')} ₺
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openWA(
                      `Merhaba, ModaLine "Odayı Kur" ekranından şu kombini seçtim:\n${chosenLookItems
                        .map((i) => `• ${i.name} (${i.finish})`)
                        .join('\n')}\nToplam: ${lookFinal.toLocaleString('tr-TR')} ₺`
                    )
                  }
                  className="px-6 py-3.5 rounded-full bg-[#E8CFA1] hover:bg-white text-[#1D0D11] text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <MessageCircle size={15} /> Komple Kombini İste
                </button>
              </div>
            </div>

            {/* Right: Interactive Sidebar Selector */}
            <div className="lg:col-span-5 space-y-3">
              {LOOK_BUILDER_ITEMS.map((item) => {
                const active = selectedLookIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleLookItem(item.id)}
                    className={`w-full p-3.5 rounded-2xl border flex items-center gap-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#351720] border-[#E8CFA1] shadow-lg'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-[9.5px] uppercase tracking-widest text-[#E8CFA1]">{item.slot}</div>
                      <div className="text-sm font-serif font-bold text-white truncate">{item.name}</div>
                      <div className="text-[11px] text-stone-300">{item.finish} · {item.price.toLocaleString('tr-TR')} ₺</div>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        active ? 'bg-[#E8CFA1] text-[#1D0D11]' : 'bg-white/10 text-white'
                      }`}
                    >
                      {active ? <Check size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PICK A SIGNATURE PIECE — TILTED COLORFUL CARD DECK */}
      <section id="deste" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-10 overflow-hidden">
        <div className="text-center space-y-2">
          <div className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#8B5E4B]">
            KOLEKSİYONDAN BİR KART SEÇ
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#241612]">
            Eğimli <span className="italic text-[#6B1D2A]">İmza Destesi</span>
          </h2>
        </div>

        <div className="relative h-[420px] sm:h-[470px] flex items-center justify-center">
          <button
            type="button"
            onClick={() => setActiveDeck((d) => (d - 1 + DECK_CARDS.length) % DECK_CARDS.length)}
            className="absolute left-2 sm:left-8 z-40 w-11 h-11 rounded-full bg-white border border-[#E7DCCD] shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
          >
            <ChevronLeft size={20} />
          </button>

          {DECK_CARDS.map((card, idx) => {
            let diff = idx - activeDeck;
            if (diff > 2) diff -= DECK_CARDS.length;
            if (diff < -2) diff += DECK_CARDS.length;
            const rotateDeg = diff * 9;
            const tx = diff * 54;
            const ty = Math.abs(diff) * 18;
            const scale = diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.88 : 0.76;
            const zIndex = 30 - Math.abs(diff) * 10;
            const isCenter = diff === 0;

            return (
              <div
                key={card.id}
                onClick={() => setActiveDeck(idx)}
                onMouseMove={(e) => {
                  if (!isCenter) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const rx = -((e.clientY - rect.top) / rect.height - 0.5) * 16;
                  const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
                  setTilt({ rx, ry });
                }}
                onMouseLeave={() => isCenter && setTilt({ rx: 0, ry: 0 })}
                className="absolute w-[235px] sm:w-[300px] h-[360px] sm:h-[430px] rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 ease-out border-2 border-[#E8CFA1]/70 shadow-2xl"
                style={{
                  transform: isCenter
                    ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`
                    : `translate3d(${tx}%, ${ty}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  zIndex,
                  backgroundColor: card.color,
                }}
              >
                {/* Giant Condensed Background Display Typography (Noolam Signature) */}
                <div className="pointer-events-none absolute inset-x-0 top-12 text-center text-6xl font-black uppercase tracking-tighter text-white/15 select-none">
                  {card.name.split(' ')[0]}
                </div>
                <img src={card.image} alt={card.name} className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[9.5px] font-extrabold uppercase tracking-[0.22em] text-[#E8CFA1]">
                    {card.tag}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-2xl font-serif">{card.name}</div>
                  <div className="text-xs text-[#E8CFA1] font-bold mt-0.5">{card.price}</div>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => setActiveDeck((d) => (d + 1) % DECK_CARDS.length)}
            className="absolute right-2 sm:right-8 z-40 w-11 h-11 rounded-full bg-white border border-[#E7DCCD] shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* 5. EVERY PIECE ON THE RAIL — INTERACTIVE LIFTING SHOWROOM RAIL */}
      <section id="ray" className="w-full bg-white border-y border-[#E7DCCD] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#8B5E4B]">
                HER PARÇA RAY ÜZERİNDE · LIFT-TO-INSPECT
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#241612] mt-1">
                İnteraktif <span className="italic text-[#6B1D2A]">Koleksiyon Rayı</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Tümü', 'Koltuk Takımı', 'Yemek Odası', 'Yatak Odası'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setRailCat(c)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    railCat === c
                      ? 'bg-[#6B1D2A] text-white border-[#6B1D2A]'
                      : 'bg-[#FAF6F0] text-[#5B453C] border-[#E7DCCD] hover:border-[#6B1D2A]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Metallic Architectural Rail Bar + Lifting Hanger Cards */}
          <div className="relative pt-8">
            <div className="hidden sm:block absolute top-3 left-0 right-0 h-1.5 rounded-full bg-gradient-to-r from-[#C5A46D]/40 via-[#C5A46D] to-[#C5A46D]/40" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {railProducts.map((prod) => (
                <article
                  key={prod.id}
                  onClick={() => setLiftedProd(prod)}
                  className="group relative bg-[#FAF6F0] rounded-2xl border border-[#E7DCCD] hover:border-[#6B1D2A] overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#6B1D2A] text-[#FBF5EB] text-[9px] font-extrabold uppercase tracking-wider">
                      {prod.category}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-serif font-bold text-[#241612]">{prod.name}</h3>
                    <div className="text-xs font-extrabold text-[#6B1D2A]">{prod.price.toLocaleString('tr-TR')} ₺</div>
                    <div className="pt-1 text-[11px] font-bold text-[#5B453C] inline-flex items-center gap-1 group-hover:text-[#6B1D2A]">
                      Raydan Kaldır &amp; İncele <ArrowUpRight size={13} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. EMBEDDED BEYAZ GALERİ 3D STUDIO */}
      <section id="studio3d" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[10.5px] font-extrabold uppercase tracking-[0.28em] text-[#8B5E4B]">
              360° BEYAZ GALERİ 3D &amp; 1:1 WEBAR
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#241612] mt-1">
              Canlı Kumaş &amp; Ahşap Stüdyosu
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShow3D((s) => !s)}
            className="px-5 py-2.5 rounded-full bg-[#6B1D2A] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
          >
            {show3D ? '3D Stüdyoyu Gizle' : '✨ 3D Stüdyoyu Şimdi Başlat'}
          </button>
        </div>
        {show3D ? (
          <Gallery3DStudio theme={theme} />
        ) : (
          <div className="rounded-[28px] bg-[#241116] text-white p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E8CFA1]">LIMOON HOME STANDARDINDA 3D MOTOR</div>
              <div className="text-2xl sm:text-3xl font-serif font-light">
                12 Gerçek Pera Kumaş, Mermer &amp; Doğal Meşe Seçeneklerini Canlı 3D Olarak Deneyin
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShow3D(true)}
              className="px-7 py-3.5 rounded-full bg-[#E8CFA1] hover:bg-white text-[#1D0D11] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer flex-shrink-0"
            >
              <Box size={15} /> 3D Stüdyoyu Aç
            </button>
          </div>
        )}
      </section>

      {/* LIFTED PRODUCT DETAIL MODAL */}
      {liftedProd && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLiftedProd(null)}>
          <div className="bg-[#FAF6F0] rounded-[28px] max-w-3xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl border border-[#E7DCCD]" onClick={(e) => e.stopPropagation()}>
            <img src={liftedProd.image} alt={liftedProd.name} className="w-full h-full min-h-[260px] object-cover" />
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#6B1D2A]">{liftedProd.category}</span>
                  <button type="button" onClick={() => setLiftedProd(null)} className="p-1.5 rounded-full hover:bg-stone-200 cursor-pointer"><X size={18} /></button>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#241612]">{liftedProd.name}</h3>
                <p className="text-xs sm:text-sm text-[#5B453C] leading-relaxed">{liftedProd.description}</p>
                <div className="text-xl font-serif font-bold text-[#6B1D2A]">{liftedProd.price.toLocaleString('tr-TR')} ₺</div>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => { setLiftedProd(null); setShow3D(true); document.getElementById('studio3d')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="w-full py-3 rounded-full bg-[#241116] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Box size={14} /> 3D Stüdyoda Dene
                </button>
                <button
                  type="button"
                  onClick={() => openWA(`Merhaba, ModaLine vitrinindeki "${liftedProd.name}" hakkında teklif almak istiyorum.`)}
                  className="w-full py-3 rounded-full bg-emerald-600 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle size={14} /> WhatsApp&apos;tan Teklif Al
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#1D0D11] text-[#D7C7B8] py-10 px-4 sm:px-8 border-t border-[#C5A46D]/20 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-serif tracking-[0.22em] text-white font-bold">MODALINE · ATELIER SHOWROOM</div>
          <div className="text-[#E8CFA1]">Noolam Editoryal Konsept · Tasarım &amp; 3D: EMRE WEB STUDIO</div>
        </div>
      </footer>
    </div>
  );
}
