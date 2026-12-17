"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowUpRight, Box, Eye, Layers, Compass } from 'lucide-react';
import { DemoThemeConfig, DemoProduct } from '@/data/demoThemes';

interface Props {
  theme: DemoThemeConfig;
  products: DemoProduct[];
  onSelectCategory: (cat: string) => void;
  onOpenProduct: (prod: DemoProduct) => void;
  onJump3D: () => void;
}

const COVERFLOW_SLIDES = [
  {
    key: 'Koltuk Takımı',
    name: 'BOHEM',
    badge: 'KOLTUK KOLEKSİYONU',
    title: 'Doku, renk ve formun kusursuz dengesi, mekâna karakter kazandırır.',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
  },
  {
    key: 'Yatak Odası',
    name: 'AYÇA',
    badge: 'YATAK ODASI',
    title: 'Sade çizgiler, dingin renkler ve doğal meşenin huzurlu formu.',
    img: '/images/yatak_odasi.png',
  },
  {
    key: 'Yemek Odası',
    name: 'PRADA',
    badge: 'YEMEK ODASI',
    title: 'Mermer, sıcak ceviz ve el işçiliğinin zamansız buluşması.',
    img: '/images/yemek_odasi.png',
  },
  {
    key: 'Koltuk Takımı',
    name: 'İMPERATOR',
    badge: 'LÜKS OTURMA GRUBU',
    title: 'Zarif çizgileriyle lüks ve rahatlığın modern yorumunu sunar.',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    key: 'Tümü',
    name: 'BUĞLEM',
    badge: 'DÜĞÜN & PROJE PAKETİ',
    title: 'Her detayda ustalığın izlerini taşıyan komple yaşam alanları.',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
  },
];

export default function DemoMotionShowcase({
  theme,
  products,
  onSelectCategory,
  onOpenProduct,
  onJump3D,
}: Props) {
  const layoutKey = theme.layoutKey || theme.slug;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const stripScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COVERFLOW_SLIDES.length);
    }, 4200);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrollY(window.scrollY || 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const isDark = theme.isDark;
  const surfaceBg = isDark ? 'rgba(255,255,255,0.04)' : '#ffffff';
  const subtleBorder = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(20,20,19,0.10)';
  const slides = COVERFLOW_SLIDES.map((s, i) =>
    theme.customPhotos && theme.customPhotos.length > 0 && i < theme.customPhotos.length
      ? { ...s, img: theme.customPhotos[i] }
      : s
  );
  const prevSlide = () => setActiveIdx((i) => (i - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIdx((i) => (i + 1) % slides.length);

  /* =========================================================================
   * LAYOUT 1 (nordika / Velora): 5-CARD VERTICAL OVERLAPPING COVERFLOW
   * ========================================================================= */
  if (layoutKey === 'nordika') {
    return (
      <section
        className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.24em]" style={{ color: theme.accentHex }}>
            <Sparkles size={13} /> {theme.brandName} · DİKEY DÖNER VİTRİN
          </div>
        </div>

        <div className="relative h-[400px] sm:h-[470px] flex items-center justify-center overflow-hidden">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Önceki"
            className="absolute left-1 sm:left-4 z-40 w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-110 cursor-pointer bg-white/90 backdrop-blur-md"
            style={{ borderColor: subtleBorder, color: theme.textPrimary }}
          >
            <ChevronLeft size={20} />
          </button>

          {slides.map((slide, idx) => {
            const total = slides.length;
            let diff = idx - activeIdx;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;
            const absDiff = Math.abs(diff);

            const translatePct = diff === 0 ? 0 : diff === -1 ? -62 : diff === 1 ? 62 : diff < 0 ? -114 : 114;
            const scale = diff === 0 ? 1 : absDiff === 1 ? 0.86 : 0.73;
            const opacity = diff === 0 ? 1 : absDiff === 1 ? 0.88 : 0.56;
            const zIndex = diff === 0 ? 30 : absDiff === 1 ? 20 : 10;

            return (
              <div
                key={slide.name}
                onClick={() => (diff !== 0 ? setActiveIdx(idx) : onSelectCategory(slide.key))}
                className="absolute w-[235px] sm:w-[295px] h-[360px] sm:h-[435px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-out select-none"
                style={{
                  transform: `translate3d(${translatePct}%, 0, 0) scale(${scale})`,
                  opacity,
                  zIndex,
                  boxShadow: diff === 0 ? '0 28px 60px rgba(0,0,0,0.28)' : '0 14px 30px rgba(0,0,0,0.14)',
                }}
              >
                <img src={slide.img} alt={slide.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/75" />
                <div className="absolute top-6 left-5 right-5 text-white space-y-2">
                  <div className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-white/75">{slide.badge}</div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-light tracking-[0.14em] uppercase">{slide.name}</h3>
                  <p className="text-[11.5px] sm:text-xs text-white/85 leading-relaxed line-clamp-3">{slide.title}</p>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-serif font-bold tracking-[0.24em] uppercase text-white/90">{theme.brandName}</span>
                  {diff === 0 && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onJump3D(); }}
                      className="px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                      style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}
                    >
                      <Box size={11} /> 3D Gör
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Sonraki"
            className="absolute right-1 sm:right-4 z-40 w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-110 cursor-pointer bg-white/90 backdrop-blur-md"
            style={{ borderColor: subtleBorder, color: theme.textPrimary }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <p className="text-center text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed" style={{ color: theme.textMuted }}>
          Her yaşam alanına zarafet ve şıklık katacak {theme.brandName} tasarımlarını keşfedin. 12 gerçek kumaş kartelası ve 1:1 Odanda Gör (AR) deneyimiyle evinizi yenileyin.
        </p>
      </section>
    );
  }

  /* =========================================================================
   * LAYOUT 2 (aura-luxe / Bulut): WIDESCREEN HORIZONTAL CINEMATIC LOOKBOOK
   * ========================================================================= */
  if (layoutKey === 'aura-luxe') {
    const cur = slides[activeIdx];
    const parallaxOffset = Math.min(40, (scrollY % 800) * 0.05);
    return (
      <section
        className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="text-[10.5px] font-extrabold uppercase tracking-[0.26em]" style={{ color: theme.accentHex }}>
              SİNEMATİK YATAY LOOKBOOK · 2027
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-white">
              {theme.brandName} Özel Koleksiyon Sahnesi
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {COVERFLOW_SLIDES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setActiveIdx(i)}
                className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: i === activeIdx ? '34px' : '10px',
                  backgroundColor: i === activeIdx ? theme.accentHex : 'rgba(255,255,255,0.22)',
                }}
                aria-label={s.name}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-none border border-white/10 overflow-hidden bg-[#16161a]">
          <div className="lg:col-span-8 relative aspect-[16/9] overflow-hidden">
            <img
              src={cur.img}
              alt={cur.name}
              className="w-full h-full object-cover transition-transform duration-700"
              style={{ transform: `scale(1.06) translate3d(0, ${-parallaxOffset * 0.4}px, 0)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
            <span
              className="absolute top-5 left-5 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.25em]"
              style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}
            >
              {cur.badge}
            </span>
          </div>
          <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
            <div className="space-y-3">
              <div className="text-[11px] font-mono tracking-widest text-neutral-400">
                0{activeIdx + 1} / 0{COVERFLOW_SLIDES.length}
              </div>
              <h3 className="text-3xl font-serif text-white tracking-wide">{cur.name}</h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">{cur.title}</p>
            </div>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectCategory(cur.key)}
                className="w-full py-3 px-5 text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}
              >
                Koleksiyonu İncele <ArrowUpRight size={14} />
              </button>
              <button
                type="button"
                onClick={onJump3D}
                className="w-full py-3 px-5 border border-white/20 text-white hover:bg-white/10 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
              >
                <Box size={14} /> 3D &amp; 1:1 AR Aç
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================================
   * LAYOUT 3 (velvet-co / Aydos): ASYMMETRIC ARCHITECTURAL BENTO GRID
   * ========================================================================= */
  if (layoutKey === 'velvet-co') {
    const p0 = products[0];
    const p1 = products[1];
    const p2 = products[2];
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.26em]" style={{ color: theme.accentHex }}>
              <Compass size={13} /> MİMARİ ATÖLYE SEÇKİSİ
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic" style={{ color: theme.textPrimary }}>
              Özel Ölçü &amp; El İşçiliği Bento Vitrin
            </h2>
          </div>
          <button
            type="button"
            onClick={onJump3D}
            className="px-4 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            style={{ borderColor: `${theme.accentHex}66`, color: theme.accentHex }}
          >
            <Box size={13} /> 3D Ölçü Stüdyosu
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Tall Vertical Architectural Card */}
          {p0 && (
            <div
              onClick={() => onOpenProduct(p0)}
              className="lg:col-span-6 relative rounded-[28px] overflow-hidden min-h-[380px] sm:min-h-[460px] border cursor-pointer group"
              style={{ borderColor: subtleBorder }}
            >
              <img src={p0.image} alt={p0.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest" style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}>
                İMZA TASARIM · {p0.category}
              </span>
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif text-white">{p0.name}</h3>
                <p className="text-xs text-stone-300 line-clamp-2">{p0.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-base font-bold" style={{ color: theme.accentHex }}>{p0.price.toLocaleString('tr-TR')} ₺</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-bold inline-flex items-center gap-1">
                    <Eye size={12} /> Detay &amp; 3D
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Right Stacked Wide Horizontal Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {[p1, p2].filter(Boolean).map((prod) => (
              <div
                key={prod.id}
                onClick={() => onOpenProduct(prod)}
                className="relative rounded-[24px] overflow-hidden min-h-[215px] border cursor-pointer group flex items-end"
                style={{ borderColor: subtleBorder }}
              >
                <img src={prod.image} alt={prod.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                <div className="relative z-10 p-5 sm:p-6 max-w-md space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.22em]" style={{ color: theme.accentHex }}>
                    {prod.category}
                  </span>
                  <h4 className="text-xl font-serif text-white">{prod.name}</h4>
                  <div className="text-xs font-bold text-white/90 pt-1">{prod.price.toLocaleString('tr-TR')} ₺ · 3D Hazır →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================================
   * LAYOUT 4 (sarayli / Gülen): PANORAMIC HORIZONTAL FILMSTRIP ROOM SLIDER
   * ========================================================================= */
  if (layoutKey === 'sarayli') {
    const scrollStrip = (dir: number) => stripScrollRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.22em]" style={{ color: theme.accentHex }}>
              <Layers size={13} /> PANORAMİK ODA &amp; DÜĞÜN PAKETİ ŞERİDİ
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-medium mt-0.5" style={{ color: theme.textPrimary }}>
              Yana Kaydırmalı Tam Oda Vitrini
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => scrollStrip(-1)} className="w-9 h-9 rounded-full border bg-white flex items-center justify-center cursor-pointer" style={{ borderColor: subtleBorder, color: theme.textPrimary }}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" onClick={() => scrollStrip(1)} className="w-9 h-9 rounded-full border bg-white flex items-center justify-center cursor-pointer" style={{ borderColor: subtleBorder, color: theme.textPrimary }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div ref={stripScrollRef} className="flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth">
          {products.map((prod) => (
            <div
              key={prod.id}
              onClick={() => onOpenProduct(prod)}
              className="snap-start flex-shrink-0 w-[310px] sm:w-[440px] rounded-2xl overflow-hidden border bg-white cursor-pointer group hover:shadow-xl transition-all"
              style={{ borderColor: subtleBorder }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider" style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}>
                  {prod.category}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-serif font-semibold truncate" style={{ color: theme.textPrimary }}>{prod.name}</h4>
                  <div className="text-[11px] text-stone-500 mt-0.5">81 İl Kurulum · 3D &amp; AR</div>
                </div>
                <div className="text-sm font-extrabold whitespace-nowrap" style={{ color: theme.accentHex }}>
                  {prod.price.toLocaleString('tr-TR')} ₺
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* =========================================================================
   * LAYOUT 5 (modaline / Wow): DUAL-DIRECTION KINETIC SCROLL MARQUEE + MIXED CARDS
   * ========================================================================= */
  const shiftA = (scrollY * 0.24) % 520;
  const shiftB = (scrollY * 0.18) % 520;
  const scrollCatalog = (dir: number) => stripScrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <div className="space-y-10 py-8 overflow-hidden">
      {/* Dual Opposite-Direction Kinetic Scroll Ribbons */}
      <div className="space-y-2 select-none">
        <div className="py-3 border-y overflow-hidden" style={{ borderColor: subtleBorder, backgroundColor: theme.bgSurface }}>
          <div className="flex items-center gap-8 whitespace-nowrap will-change-transform" style={{ transform: `translate3d(${-shiftA}px, 0, 0)` }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="text-xs sm:text-sm font-extrabold tracking-[0.26em] uppercase" style={{ color: theme.textPrimary }}>{theme.brandName}</span>
                <span style={{ color: theme.accentHex }}>✦</span>
                <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: theme.accentHex }}>360° 3D SHOWROOM · CANLI KUMAŞ &amp; MERMER</span>
                <span style={{ color: theme.accentHex }}>✦</span>
              </div>
            ))}
          </div>
        </div>
        <div className="py-2.5 overflow-hidden">
          <div className="flex items-center gap-8 whitespace-nowrap will-change-transform" style={{ transform: `translate3d(${shiftB - 320}px, 0, 0)` }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: theme.textMuted }}>
                <span>YATAK ODASI</span><span>•</span><span>YEMEK ODASI</span><span>•</span><span>KOLTUK TAKIMI</span><span>•</span><span>{theme.city || 'İNEGÖL'} İHRACAT</span><span>•</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mixed Large + Compact Horizontal Catalog Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[10.5px] font-extrabold uppercase tracking-[0.22em]" style={{ color: theme.accentHex }}>
              DİNAMİK KATALOG KARTLARI
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mt-0.5" style={{ color: theme.textPrimary }}>
              Büyük &amp; Kompakt Kartlarla Hızlı Keşif
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => scrollCatalog(-1)} className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer" style={{ borderColor: subtleBorder, backgroundColor: surfaceBg, color: theme.textPrimary }}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" onClick={() => scrollCatalog(1)} className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer" style={{ borderColor: subtleBorder, backgroundColor: surfaceBg, color: theme.textPrimary }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div ref={stripScrollRef} className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth">
          {products.map((prod, idx) => {
            const isLarge = idx % 2 === 0;
            return (
              <div
                key={prod.id}
                onClick={() => onOpenProduct(prod)}
                className={`snap-start flex-shrink-0 rounded-[22px] border overflow-hidden cursor-pointer group hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between ${
                  isLarge ? 'w-[300px] sm:w-[360px]' : 'w-[220px] sm:w-[245px]'
                }`}
                style={{ borderColor: subtleBorder, backgroundColor: surfaceBg }}
              >
                <div className={`relative overflow-hidden ${isLarge ? 'h-56' : 'h-44'}`}>
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase" style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}>
                    {prod.category}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-bold truncate" style={{ color: theme.textPrimary }}>{prod.name}</h4>
                  <span className="text-xs font-extrabold whitespace-nowrap" style={{ color: theme.accentHex }}>
                    {prod.price.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
