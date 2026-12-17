import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { DEMO_THEME_LIST, CLIENT_PROSPECT_DEMOS } from '@/data/demoThemes';
import VitrinPricingCalculator from './VitrinPricingCalculator';
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Box,
  Globe,
  Bot,
  MessageCircle,
  Award,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Smartphone,
  Zap,
  Phone,
  Scale,
  UserCheck,
  MapPin,
  Briefcase,
  Sliders,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'EMRE WEB STUDIO | Mobilya Web Sitesi, 3D & 1:1 WebAR Sunum Vitrini ve 2027 Fiyat Paketleri',
  description:
    'Emre Balcı (EMRE WEB STUDIO) tarafından geliştirilen Limoon Home, PirLife Home, Evseren Mobilya ve 5 özgün mobilya konsepti. 1:1 WebAR, 3D Oda Stüdyosu, Tam Kontrol Yönetim Paneli ve 2027 şeffaf fiyat paketleri.',
};

const WA_PHONE = '905314602597';
const PHONE_DISPLAY = '+90 531 460 25 97';

const LIVE_PROJECTS = [
  {
    domain: 'limoonhome.com',
    tag: 'WOOCOMMERCE + 3D GALERİ & AR',
    screen: '/images/refs/screen-limoon.png',
    logo: '/images/refs/logo-limoon.png',
    logoRound: false,
    name: 'LIMOON HOME',
    url: 'https://limoonhome.com',
    demo3dUrl: 'https://limoonhome.com/urun/prada-yemek-odasi-takimi/',
    demo3dLabel: 'Prada 3D Canlı Test',
    cta: 'Siteyi Canlı Aç',
    desc: 'Wobilimoda No:85 mağazasının mevcut WordPress sitesine sıfırdan entegre edilen Beyaz Galeri 3D & 1:1 WebAR Stüdyosu. Gerçek Pera Exclusive kumaş kartelası, mermer/ceviz tabla ve bağımsız konsol kontrolü.',
    points: [
      'Ayrı Üst Tabla, Takım Ayağı, Sandalye Kumaşı & Konsol Gövde 3D',
      'iPhone Quick Look & Android 1:1 Gerçek Ölçü Odanda Gör (AR)',
      'Sadece Seçili Modül Çoklu Renk + AI Asistan + Yönetim Paneli',
    ],
  },
  {
    domain: 'pirlife-home.vercel.app',
    tag: 'ÖZEL ALTYAPI + 3D GALERİ + B2B',
    screen: '/images/refs/screen-pirlife.png',
    logo: '/images/refs/logo-pirlife.png',
    logoRound: true,
    name: 'PIRLIFE HOME',
    url: 'https://pirlife-home.vercel.app',
    demo3dUrl: 'https://pirlife-home.vercel.app',
    demo3dLabel: '3D Stüdyoyu İncele',
    cta: 'Siteyi Canlı Aç',
    desc: 'İnegöl üretici firması için sıfırdan tasarlanan saf galeri beyazı butik mağaza. Beyaz Galeri 3D & AR stüdyosu, fotoğraf yüklemeli tam Banner/Slider paneli, şifreli B2B bayi fiyatları ve paket satış.',
    points: [
      'Beyaz Galeri 3D Stüdyosu + Pera Exclusive Kumaş & 1:1 WebAR',
      'Tek Panelden Tüm Banner, Slider, Logo & B2B Bayi Fiyat Yönetimi',
      '0.5 sn Açılış Hızı + Teknik SEO (Schema & Sitemap)',
    ],
  },
  {
    domain: 'evserenmobilya.com',
    tag: 'FABRİKA SATIŞ + 3D SHOWROOM',
    screen: '/images/refs/screen-evseren.png',
    logo: '/images/refs/logo-evseren.jpeg',
    logoRound: false,
    name: 'EVSEREN MOBİLYA',
    url: 'https://evserenmobilya.com',
    demo3dUrl: null,
    demo3dLabel: null,
    cta: 'Siteyi Canlı Aç',
    desc: 'Kendi alan adında çalışan İnegöl fabrika satış mağazası. Ürün içi siyah-altın 3D & 1:1 AR penceresi, renk kartelası, kuponlu sepet ve sosyal giriş.',
    points: [
      'Kategoriye Özel Otomatik 3D & 1:1 Odanda Gör',
      'Telefondan Yönetilebilir Katalog & Sipariş Takibi',
      'Google ile Tek Tıkla Giriş + AI Satış Robotu',
    ],
  },
];

const PACKAGE_TIERS = [
  {
    tag: 'STANDART PAKET • 3D’SİZ SADE MAĞAZA',
    title: 'Modern Mağaza & Tam Yönetim',
    price: '17.500 ₺',
    note: 'Tek seferlik · Domain + Hosting + SSL Dahil · 3D Hariç',
    featured: false,
    items: [
      '1 Yıl .com Domain + Hızlı Bulut Hosting & 256-Bit SSL Dahil',
      'Markanıza özel sade, çok sayfalı ve mobil uyumlu tasarım',
      'Tam Kontrol Yönetim Paneli (Banner, Slider, Ürün, Fiyat, Logo)',
      'Çoklu fotoğraf galerisi & tek tıkla WhatsApp teklif akışı',
      'Google ile Hızlı Giriş & E-posta üyelik + 7/24 Akıllı Asistan',
      'Teknik SEO (robots.txt, sitemap.xml, Schema.org) — 3D sonradan eklenebilir',
    ],
  },
  {
    tag: 'ÖZEL PAKET • EN ÇOK TERCİH EDİLEN',
    title: '3D Showroom + B2B & E-Ticaret Pro',
    price: '24.900 ₺',
    note: 'Tek seferlik · Domain + Hosting + 3 Tam Takım 3D & AR Dahil',
    featured: true,
    items: [
      '1 Yıl .com Domain + Bulut Hosting & Kalıcı MongoDB Veritabanı Dahil',
      '3 Ana Takım 1:1 3D Modelleme & Odanda Gör (WebAR) Dahil',
      '360° 3D Oda Stüdyosu + anlık kumaş & ahşap renk değiştirme',
      'Sanal POS (PayTR / iyzico) + Havale/EFT + Kupon & Bundle Paket',
      'Şifreli B2B Toptan Bayi Modülü (otomatik bayi fiyat listesi)',
      'Pazaryeri XML Ürün Feed (Trendyol / Google) + Yıldızlı Yorumlar',
    ],
  },
  {
    tag: 'KURUMSAL & İHRACAT VIP',
    title: 'Global Showroom + 10 Takım 3D',
    price: '37.500 ₺',
    note: 'Tek seferlik · Domain + Hosting + 10 Tam Takım 3D & AR Dahil',
    featured: false,
    items: [
      '1 Yıl .com Domain + Bulut Hosting + 10 Tam Takım 3D & AR Koleksiyonu',
      'TR / EN / DE çok dilli yapı + otomatik Euro (€) / Dolar ($) fiyat',
      'Avrupa kapı teslim & toptan proforma / konteyner sipariş akışı',
      'Özel Kodlu Sistem veya Resmi Lisanslı WordPress/WoodMart (+3.000 ₺)',
      'Mevcut kurumsal sitenize sıfır kesintiyle entegrasyon desteği',
      'Öncelikli birebir kurucu desteği & aylık performans takibi',
    ],
  },
];

const PIECE_PRICING = [
  {
    name: 'Basit / Orta Parça 3D & 1:1 AR',
    detail: 'Sehpa, yemek masası, konsol, berjer, sandalye (GLB + iOS Quick Look)',
    market: '1.200 – 1.800 ₺',
    ours: '750 ₺ / parça',
  },
  {
    name: 'Detaylı / Kıvrımlı Parça 3D & 1:1 AR',
    detail: '3’lü koltuk, köşe koltuk, kapitone yatak başı, gardırop modülü',
    market: '1.800 – 3.000 ₺',
    ours: '1.000 ₺ / parça',
  },
  {
    name: '1 Tam Oda Takımı 3D & 1:1 AR',
    detail: '1 tam Koltuk, Yemek veya Yatak Odası Takımı + renk kartelası + site kurulumu',
    market: '6.000 – 12.000 ₺',
    ours: '2.000 ₺ / takım',
  },
  {
    name: '3’lü Yıldız Koleksiyon / Düğün 3D',
    detail: '3 Tam Takım + 3D Oda Planlayıcı Stüdyo + mevcut sitenize entegrasyon (Takımı 1.800 ₺)',
    market: '18.000 – 30.000 ₺',
    ours: '5.400 ₺',
  },
  {
    name: '10 Takım Fabrika Katalog 3D',
    detail: '10 ana takım komple 3D + sınırsız renk + 3D Sanal Showroom (%20 toplu — Takımı 1.600 ₺)',
    market: '60.000 ₺+',
    ours: '16.000 ₺',
  },
  {
    name: '50 Ürün Toplu Katalog 3D Paketi',
    detail: '50 tekli ürünün tamamı 3D + 1:1 Odanda Gör (AR) toplu katalog avantajı (Parçası 650 ₺)',
    market: '75.000 – 125.000 ₺',
    ours: '32.500 ₺',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Yıllık Altyapı Kirası (2027 Piyasa)',
    ours: '0 ₺ yıllık yazılım kirası · Tek seferlik kurulum',
    others: 'ikas Scale: 83.983 ₺/yıl · IdeaSoft Master: 129.900 ₺/yıl · Ticimax: 89.000 ₺+/yıl',
  },
  {
    feature: '1:1 Gerçek Ölçü WebAR (Odanda Gör)',
    ours: 'Yerleşik standart · AR barındırma 0 ₺/ay',
    others: 'Yok veya 3. parti AR platformları için +2.500 ₺/ay ek abonelik',
  },
  {
    feature: 'Özel Tasarım & Kod Mülkiyeti',
    ours: '%100 markaya özel tasarım & tam kod mülkiyeti',
    others: 'ikas’ta özel tema kodlaması aylık 40.000 ₺ Premium planda açılır',
  },
  {
    feature: 'Açılış Hızı & Mobil Deneyim',
    ours: '0.4 – 1 sn (Global CDN, sade modern mimari)',
    others: '2.5 – 5 sn (ağır tema ve eklenti yükü)',
  },
  {
    feature: 'Banner, Slider & Ürün Yönetimi',
    ours: 'Fotoğraf yüklemeli, tek ekrandan anlık yönetim',
    others: 'Karmaşık modül panelleri veya ücretli tema desteği',
  },
  {
    feature: 'Mevcut Siteyi Bozmadan 3D Ekleme',
    ours: 'WordPress / mevcut sitenize 1 günde 3D & AR entegrasyonu',
    others: 'Komple altyapı taşıma ve sıfırdan yıllık sözleşme şartı',
  },
];

const CAPABILITIES = [
  {
    icon: <Smartphone size={18} />,
    title: 'Uygulamasız 1:1 Odanda Canlı Gör (AR)',
    desc: 'Müşteri hiçbir uygulama indirmeden iPhone ve Android kamerasıyla koltuk veya yemek masasını kendi salonunda birebir ölçüsünde yerleştirir.',
    dark: true,
  },
  {
    icon: <Sliders size={18} />,
    title: 'Tam Kontrol Banner & Mağaza Paneli',
    desc: 'Kod bilmeden telefon veya bilgisayardan fotoğraf yükleyerek hero slider, vitrin bannerları, fiyatlar, kampanyalar ve B2B bayi iskontoları anında güncellenir.',
    dark: false,
  },
  {
    icon: <Layers size={18} />,
    title: 'Mevcut Sitenizi Bozmadan 3D Motoru',
    desc: 'Limoon Home örneğindeki gibi halihazırda WordPress veya özel siteniz varsa yıkmadan üzerine 3D Stüdyo, AR, AI asistan ve sosyal giriş katmanı ekliyoruz.',
    dark: false,
  },
  {
    icon: <Zap size={18} />,
    title: 'Sıfırdan Ultra Hızlı Butik Altyapı',
    desc: 'PirLife Home ve Qiens Home’daki gibi yarım saniyede açılan, yormayan galeri beyazı veya koyu lüks mimariyle doğrudan satış odaklı vitrinler.',
    dark: false,
  },
  {
    icon: <Bot size={18} />,
    title: '7/24 AI Asistan & B2B Bayi Sistemi',
    desc: 'Gece yarısı bile soruları yanıtlayıp müşteriyi WhatsApp’a aktaran satış robotu ve toptan bayileriniz için şifreli özel fiyat listesi.',
    dark: false,
  },
  {
    icon: <Globe size={18} />,
    title: 'Avrupa İhracat & Sanal POS Hazırlığı',
    desc: 'TR / EN / DE çok dilli yapı, Avrupa teslimat kurgusu ve firmanızın PayTR / iyzico sanal POS’u ile güvenli taksitli ödeme entegrasyonu.',
    dark: true,
  },
];

const HONEST_LIMITATIONS = [
  {
    title: 'Pazaryeri Çift Yönlü Otomatik Stok Senkronu',
    detail:
      'Trendyol, Hepsiburada, N11 gibi 15+ pazaryerinde anlık çift yönlü stok/fatura akışı arayan firmalarda ikas veya IdeaSoft daha hazırdır. Biz XML ürün çıktısı veriyoruz; pazaryeri zorunluysa Entegra veya WooCommerce köprüsü öneriyoruz.',
  },
  {
    title: '3D Modelleme Kademeli ve Seçili Ürünlerle Başlar',
    detail:
      '200 ürünü tek günde 3D yapmak yerine en çok satan 3–10 yıldız takımla başlayıp geri dönüş aldıkça kataloğu genişletmek hem bütçe hem hız açısından en verimli yoldur.',
  },
  {
    title: 'Sanal POS & Google Hızlı Giriş Anahtarları',
    detail:
      'Canlı kredi kartı tahsilatı için firmanızın kendi PayTR veya iyzico hesabı gerekir (onay sonrası teknik bağlantıyı biz kurarız). Google ile tek tıkla giriş tamamen ücretsizdir; firmanızın Gmail hesabıyla Google Cloud üzerinden 5 dakikada bağlarız.',
  },
  {
    title: 'Yüksek Trafikte Bulut Sunucu Büyümesi',
    detail:
      'Başlangıçta barındırma ve veritabanı ücretsiz bulut katmanında çalışır; yoğun trafik ve büyük kataloglarda aylık 15–20$ bandında profesyonel bulut sunucuya geçilir.',
  },
];

export default function VitrinPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#141413] selection:bg-amber-200 selection:text-stone-950">
      {/* Ultra-Sleek Floating Glass Header */}
      <header className="sticky top-0 z-40 bg-[#F8F7F4]/85 backdrop-blur-xl border-b border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#111111] text-white border border-stone-800 shadow-sm">
              <svg width="16" height="16" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path d="M5 5.5h13.5M5 14h10.5M5 22.5h11M5 5.5v17" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="square" />
                <path d="M16.8 14.5l7.4 3.2-3.1 1.3-1.3 3.1-3-7.6Z" fill="#FFFFFF" />
              </svg>
              <span className="text-[11px] font-extrabold tracking-[0.16em]">EMRE WEB STUDIO</span>
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white border border-stone-200/80 shadow-xs text-xs font-semibold text-stone-600">
            <a href="#hakkimizda" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Biz Kimiz?
            </a>
            <a href="#referanslar" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Canlı Projeler
            </a>
            <a href="#paketler" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Fiyat Paketleri
            </a>
            <a href="#sadece-3d" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Sadece 3D (15.000 ₺)
            </a>
            <a href="#hesaplayici" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Paket Hesapla
            </a>
            <a href="#karsilastirma" className="px-3.5 py-1.5 rounded-full hover:bg-stone-900 hover:text-white transition-all">
              Farkımız
            </a>
          </nav>

          <a
            href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
              'Merhaba Emre Bey, EMRE WEB STUDIO sunum vitrininizi inceledim. Markamız için bilgi almak istiyorum.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141413] hover:bg-[#C5A46D] hover:text-[#141413] text-white text-xs font-bold tracking-wide transition-all shadow-sm"
          >
            <MessageCircle size={14} /> WhatsApp
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-16 space-y-20">
        {/* 1. Modern Architectural Obsidian Hero Stage */}
        <section className="relative overflow-hidden rounded-[32px] bg-[#121110] text-white border border-stone-800 shadow-2xl">
          <div
            className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C5A46D 0%, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #E5CFA2 0%, transparent 70%)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-11 lg:p-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 text-[#E5CFA2] text-[10.5px] font-extrabold uppercase tracking-[0.22em]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                EMRE WEB STUDIO · İNEGÖL &amp; TÜRKİYE
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-serif font-bold tracking-tight leading-[1.08] text-white">
                Mobilya Markaları İçin{' '}
                <span className="bg-gradient-to-r from-[#E8D2A6] via-[#C5A46D] to-[#F3E2BE] bg-clip-text text-transparent">
                  Yeni Nesil Web &amp; 1:1 3D
                </span>{' '}
                Showroom.
              </h1>

              <p className="text-sm sm:text-[15.5px] text-stone-300 leading-relaxed max-w-xl">
                Yıllık 84.000 ₺ – 130.000 ₺ yazılım kirası ödemeden, kod mülkiyeti tamamen markanıza ait ultra hızlı
                mağazalar kuruyor; müşterilerinize koltuk ve yemek takımlarınızı{' '}
                <strong className="text-white">kendi evlerinde 1:1 canlı (WebAR)</strong> deneyimletiyoruz.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#paketler"
                  className="px-6 py-3.5 rounded-full bg-[#C5A46D] hover:bg-[#d8b87f] text-[#141413] text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-amber-900/20"
                >
                  2027 Fiyat Paketlerini Gör
                </a>
                <a
                  href="#referanslar"
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/18 text-white border border-white/15 text-xs font-extrabold uppercase tracking-wider transition-all backdrop-blur-md"
                >
                  Canlı Siteleri İncele ↓
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10">
                {[
                  { v: '4 Canlı', l: 'Aktif Proje' },
                  { v: '0 ₺ Kira', l: 'Tek Seferlik' },
                  { v: '0.5 sn', l: 'Global CDN Hızı' },
                  { v: '1:1 AR', l: 'Uygulamasız' },
                ].map((m) => (
                  <div key={m.v}>
                    <div className="text-lg sm:text-xl font-serif font-bold text-[#E5CFA2]">{m.v}</div>
                    <div className="text-[11px] text-stone-400">{m.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right-Side Sleek Visual Studio Showcase Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[24px] overflow-hidden border border-white/15 bg-white/5 p-2.5 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between px-3 py-2 text-[10.5px] text-stone-300">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] text-stone-400">pirlife-home · limoonhome</span>
                  <span className="text-emerald-300 font-bold">● CANLI</span>
                </div>
                <div className="relative rounded-[18px] overflow-hidden aspect-[16/10] bg-white">
                  <img
                    src="/images/refs/screen-pirlife.png"
                    alt="EMRE WEB STUDIO Canlı Mağaza Önizlemesi"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C5A46D] text-[#141413] text-[9px] font-extrabold uppercase tracking-widest mb-1">
                        GERÇEK CANLI MAĞAZA
                      </span>
                      <div className="text-sm font-bold text-white">Tam Kontrol Mağaza &amp; 3D Stüdyo</div>
                    </div>
                    <Link
                      href="/showroom"
                      className="px-3 py-1.5 rounded-full bg-white text-[#141413] hover:bg-[#C5A46D] text-[10.5px] font-extrabold whitespace-nowrap transition-colors"
                    >
                      3D Dene →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1B. IIFF 2027 Fuar Özel Hızlı Dönüşüm Bandı */}
        <section className="rounded-[24px] bg-white border border-[#C5A46D]/45 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
              <Sparkles size={13} /> 19–23 OCAK 2027 İSTANBUL MOBİLYA FUARI (IIFF) ÖZEL
            </div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-stone-900">
              Fuar Standınıza QR Kodlu 3D Katalog — Ziyaretçiler Kumaş &amp; Mermer Değiştirsin
            </h2>
            <p className="text-xs text-stone-600 max-w-2xl">
              Standınıza gelen yerli ve yabancı alıcılar masanızdaki QR kodu okutup ürünlerinizi 12 gerçek kumaş ve mermer seçeneğiyle canlı 3D &amp; 1:1 AR görsün. <strong>3 iş gününde teslim.</strong>
            </p>
          </div>
          <a
            href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
              'Merhaba Emre Bey, 19-23 Ocak İstanbul Mobilya Fuarı (IIFF) için standımıza QR kodlu 3D katalog ve demo hakkında görüşmek istiyorum.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-full bg-[#141413] hover:bg-[#C5A46D] hover:text-[#141413] text-white text-xs font-extrabold uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-2 transition-all shadow-sm"
          >
            Ücretsiz 1 Ürün 3D Demo İste <ArrowUpRight size={14} />
          </a>
        </section>

        {/* 2. Visual Live Reference Showcase */}
        <section id="referanslar" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
                <Award size={14} /> CANLI YAYINDAKİ REFERANS PROJELERİMİZ
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                Tıklayıp Anında Test Edebileceğiniz Gerçek Siteler
              </h2>
            </div>
            <Link
              href="/showroom"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-stone-200 hover:border-stone-900 text-xs font-bold text-stone-800 transition-all"
            >
              Qiens Home 3D Oda Planlayıcı <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {LIVE_PROJECTS.map((proj) => (
              <div
                key={proj.name}
                className="group bg-white border border-stone-200/90 hover:border-stone-900 rounded-[26px] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Real Live Browser-Frame Storefront Screenshot */}
                  <div className="bg-[#181716] px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-stone-800">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-300/85" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-stone-200 font-mono text-[10px] truncate">
                      {proj.domain}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[9.5px] font-extrabold text-emerald-300 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> CANLI
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-100 border-b border-stone-200/80">
                    <img
                      src={proj.screen}
                      alt={`${proj.name} Ana Sayfa Önizlemesi`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  {/* Brand Logo + Title Strip */}
                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-stone-100">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-11 px-2.5 rounded-xl bg-white border border-stone-200/90 shadow-xs flex items-center justify-center flex-shrink-0">
                          <img
                            src={proj.logo}
                            alt={`${proj.name} Logosu`}
                            className={
                              proj.logoRound
                                ? 'w-9 h-9 rounded-full object-cover'
                                : 'h-7 w-auto max-w-[96px] object-contain'
                            }
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg font-serif font-bold text-stone-900 leading-tight truncate">
                            {proj.name}
                          </h3>
                          <span className="inline-block text-[9px] font-extrabold uppercase tracking-widest text-[#A6844E]">
                            {proj.tag}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">{proj.desc}</p>
                    <div className="space-y-2 text-[11.5px] text-stone-700 pt-0.5">
                      {proj.points.map((pt) => (
                        <div key={pt} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-[#A6844E] flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex flex-col gap-2">
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-full bg-[#141413] hover:bg-[#C5A46D] hover:text-[#141413] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                  >
                    {proj.cta} <ArrowUpRight size={15} />
                  </a>
                  {proj.demo3dUrl && proj.demo3dLabel && (
                    <a
                      href={proj.demo3dUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-full bg-[#FAF6EE] hover:bg-[#C5A46D]/25 border border-[#C5A46D]/45 text-[#8E6F3A] text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Box size={13} /> {proj.demo3dLabel} →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 2026 Standard, Özel Pro & Kurumsal Packages */}
        <section id="paketler" className="space-y-7 scroll-mt-24">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
              <Sparkles size={14} /> 2027 ŞEFFAF FİYAT &amp; PAKET LİSTESİ
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Standart, Özel ve Kurumsal Anahtar Teslim Paketler
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-3xl">
              Yıllık yüksek kira baskısı olmadan, güncel 3D parça ve takım fiyatlarımızla birebir uyumlu şeffaf paketler:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGE_TIERS.map((pkg) => (
              <div
                key={pkg.title}
                className={`rounded-[26px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all ${
                  pkg.featured
                    ? 'bg-[#141413] text-white border-2 border-[#C5A46D] shadow-2xl lg:-translate-y-1.5'
                    : 'bg-white text-stone-900 border border-stone-200/90 shadow-sm hover:border-stone-400'
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[9.5px] font-extrabold uppercase tracking-widest ${
                      pkg.featured ? 'bg-[#C5A46D] text-[#141413]' : 'bg-[#F5F2EA] text-[#8E6F3A]'
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <div>
                    <h3 className="text-xl font-serif font-bold">{pkg.title}</h3>
                    <div className="text-3xl sm:text-4xl font-serif font-bold mt-2 text-[#C5A46D]">{pkg.price}</div>
                    <div className={`text-[11px] mt-1 ${pkg.featured ? 'text-stone-400' : 'text-stone-500'}`}>
                      {pkg.note}
                    </div>
                  </div>
                  <ul
                    className={`space-y-2.5 text-xs pt-3 border-t ${
                      pkg.featured ? 'border-white/10 text-stone-200' : 'border-stone-200 text-stone-700'
                    }`}
                  >
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className={`flex-shrink-0 mt-0.5 ${pkg.featured ? 'text-[#E5CFA2]' : 'text-emerald-600'}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                    `Merhaba Emre Bey, "${pkg.title} (${pkg.price})" paketi hakkında bilgi almak istiyorum.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-5 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    pkg.featured
                      ? 'bg-[#C5A46D] hover:bg-[#d8b77e] text-[#141413]'
                      : 'bg-stone-900 hover:bg-[#A6844E] text-white'
                  }`}
                >
                  Bu Paketi Seç <ArrowUpRight size={14} />
                </a>
              </div>
            ))}
          </div>

          {/* Mevcut Sitesi Olanlara Özel 15.000 ₺ 3D & AR Kurulum Modülü */}
          <div
            id="sadece-3d"
            className="scroll-mt-24 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#161514] via-[#1C1A17] to-[#121110] text-white border border-[#C5A46D]/45 p-6 sm:p-8 shadow-xl"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #C5A46D 0%, transparent 70%)' }}
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A46D]/15 border border-[#C5A46D]/40 text-[#E5CFA2] text-[10px] font-extrabold uppercase tracking-[0.2em]">
                  <Box size={13} /> MEVCUT SİTESİ OLAN MARKALARA ÖZEL MODÜL
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                  Sadece 3D &amp; 1:1 WebAR Stüdyo Kurulumu —{' '}
                  <span className="text-[#E5CFA2]">3 Model Bizden Hediye</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-2xl">
                  Halihazırda aktif bir web siteniz varsa (WordPress, WooCommerce, ikas, Shopify veya özel yazılım)
                  sitenizi hiç bozmadan <strong>3D Stüdyo + Canlı Renk Kartelası + Odanda Gör (WebAR)</strong>{' '}
                  sistemini kuruyor, başlangıçta <strong>3 adet ürününüzün 3D modelini ücretsiz hediye</strong>{' '}
                  ediyoruz.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-stone-200 border border-white/10">
                    ✓ Sistem Kurulumu + 3 Adet 3D Model Dahil
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-emerald-300 border border-emerald-400/20">
                    ✓ AR Sunucu Barındırma: 0 ₺ / Ay
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-amber-200 border border-amber-300/20">
                    Piyasa Blender/3D Freelance: 700–5.000 ₺/parça + Aylık AR Kira
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3 text-center lg:text-left">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5CFA2]">
                  ANAHTAR TESLİM 3D KURULUM
                </div>
                <div className="text-3xl sm:text-4xl font-serif font-bold text-white">15.000 ₺</div>
                <div className="text-[11px] text-stone-400">
                  Tek seferlik · Ek modeller aşağıda parça başı 750–1.000 ₺, takım başı 2.000 ₺
                </div>
                <a
                  href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                    'Merhaba Emre Bey, mevcut sitemiz için "15.000 ₺ Sadece 3D & AR Kurulumu (3 Model Hediye)" paketi hakkında bilgi almak istiyorum.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-[#C5A46D] hover:bg-[#d8b77e] text-[#141413] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all"
                >
                  Sadece 3D Kurulumu İste <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Per-Piece & Set 3D Modeling Price Table */}
          <div className="bg-white border border-stone-200/90 rounded-[26px] overflow-hidden shadow-sm">
            <div className="p-6 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
                  PARÇA BAŞI &amp; TAKIM BAZLI 3D MODELLEME + 1:1 WEBAR
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 mt-0.5">
                  Mevcut Web Siteniz Varsa Sadece 3D Modelleme &amp; AR Hizmeti
                </h3>
              </div>
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                AR Dosya Barındırma: 0 ₺ / Ay
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#FAF9F7] border-b border-stone-200 text-[10.5px] font-extrabold uppercase tracking-widest text-stone-500">
                    <th className="py-3.5 px-5">Hizmet / Model Tipi</th>
                    <th className="py-3.5 px-5">Kapsam</th>
                    <th className="py-3.5 px-5">2027 Piyasa Ortalaması</th>
                    <th className="py-3.5 px-5 text-[#8E6F3A]">EMRE WEB STUDIO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/70 text-xs">
                  {PIECE_PRICING.map((row) => (
                    <tr key={row.name} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-5 font-bold text-stone-900">{row.name}</td>
                      <td className="py-4 px-5 text-stone-600">{row.detail}</td>
                      <td className="py-4 px-5 text-stone-400 line-through">{row.market}</td>
                      <td className="py-4 px-5 font-extrabold text-stone-900 text-sm whitespace-nowrap">{row.ours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. Interactive Package & Price Calculator */}
        <section id="hesaplayici" className="scroll-mt-24">
          <VitrinPricingCalculator />
        </section>

        {/* 5. 5 Concept Designs */}
        <section id="konseptler" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
              <Box size={14} /> 5 FARKLI TASARIM DİLİ • CANLI DEMOLAR
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Markanızın Karakterine Uygun Tasarım Çizgisini Seçin
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_THEME_LIST.map((theme, index) => (
              <div
                key={theme.slug}
                className="group bg-white border border-stone-200/90 hover:border-stone-900 rounded-[24px] overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 shadow-sm hover:shadow-xl"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={theme.heroImage}
                      alt={theme.brandName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9.5px] font-extrabold uppercase tracking-widest"
                      style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}
                    >
                      KONSEPT #{index + 1}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
                        {theme.styleLabel}
                      </div>
                      <h3 className="text-lg font-serif font-bold text-white">{theme.brandName}</h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-2.5">
                    <p className="text-xs text-stone-600 leading-relaxed">{theme.targetAudience}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link
                    href={`/demo/${theme.slug}`}
                    className="w-full py-3 px-4 rounded-full bg-stone-900 hover:bg-[#C5A46D] hover:text-[#141413] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                  >
                    Canlı Demoyu Aç <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5B. 5 Şehirden Firmalara Özel Hazırlanan Canlı Demo Siteleri (Tek Tıkla WhatsApp Gönder) */}
        <section id="firma-demolari" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
                <MapPin size={14} /> 5 ŞEHİRDEN FİRMALARA ÖZEL HAZIRLANAN CANLI DEMOLAR
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                İzmir, İstanbul, Ankara, Kayseri ve İnegöl Özel Demo Siteleri
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 max-w-2xl">
                Her firmanın kendi adı, monogram logosu, gerçek adresi, telefonu ve 3D + 1:1 WebAR showroom&apos;u ile tek tıkla incelenmeye hazır tam siteler:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLIENT_PROSPECT_DEMOS.map((firm) => {
              const demoUrl = `https://qiens-home.vercel.app/demo/${firm.slug}`;
              const waPitch = `Merhaba, İnegöl'den Emre Balcı (EMRE WEB STUDIO). ${firm.brandName} için adresiniz, telefonunuz ve 3D / Odanda Gör (AR) stüdyosuyla birlikte örnek web sitenizi şimdiden hazırladım, ücretsiz inceleyebilirsiniz:\n\n${demoUrl}\n\nYıllık kira olmadan tek seferlik kurulumla 24 saatte kendi alan adınıza (.com) taşıyabiliriz. Tüm paketlerimiz: https://qiens-home.vercel.app/vitrin`;
              return (
                <div
                  key={firm.slug}
                  className="bg-white border border-stone-200/90 hover:border-stone-900 rounded-[24px] p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        {firm.logoImage ? (
                          <img
                            src={firm.logoImage}
                            alt={`${firm.brandName} Logosu`}
                            className="w-12 h-12 rounded-full object-cover border border-stone-200 shadow-xs flex-shrink-0 bg-white"
                          />
                        ) : (
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-serif font-extrabold flex-shrink-0 shadow-xs"
                            style={{ backgroundColor: firm.accentHex, color: firm.accentTextHex }}
                          >
                            {firm.monogram}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="text-base font-serif font-bold text-stone-900 truncate">{firm.brandName}</h3>
                          <div className="text-[11px] font-semibold text-[#A6844E]">
                            {firm.city}{firm.instagramHandle ? ` · ${firm.instagramHandle}` : ''}
                          </div>
                        </div>
                      </div>
                      {firm.googleRating && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[10.5px] font-extrabold whitespace-nowrap">
                          ★ {firm.googleRating} ({firm.googleReviews})
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 text-[11.5px] text-stone-600 bg-[#FAF9F7] border border-stone-200/70 rounded-xl p-3">
                      <div className="flex items-start gap-1.5">
                        <MapPin size={13} className="text-[#A6844E] flex-shrink-0 mt-0.5" />
                        <span>{firm.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-semibold text-stone-800">
                        <Phone size={12} className="text-[#A6844E] flex-shrink-0" />
                        <span>{firm.phoneDisplay}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link
                      href={`/demo/${firm.slug}`}
                      target="_blank"
                      className="w-full py-2.5 px-4 rounded-full bg-[#141413] hover:bg-[#C5A46D] hover:text-[#141413] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                    >
                      Canlı Siteyi Aç <ArrowUpRight size={14} />
                    </Link>
                    <a
                      href={`https://wa.me/${firm.whatsappPhone}?text=${encodeURIComponent(waPitch)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                    >
                      <MessageCircle size={13} /> Firmaya WhatsApp&apos;tan Gönder
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Modern Bento Capabilities */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
              <Layers size={14} /> TEKNOLOJİ &amp; YETENEKLER
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Sadece Web Sitesi Değil, 7/24 Satış Yapan Dijital Showroom
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className={`rounded-[24px] p-6 space-y-3 transition-all hover:-translate-y-0.5 ${
                  cap.dark
                    ? 'bg-[#141413] text-white border border-stone-800 shadow-lg'
                    : 'bg-white text-stone-900 border border-stone-200/90 shadow-sm'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    cap.dark
                      ? 'bg-[#C5A46D]/15 border border-[#C5A46D]/40 text-[#E5CFA2]'
                      : 'bg-[#FAF6EE] border border-[#E5DAC6] text-[#8E6F3A]'
                  }`}
                >
                  {cap.icon}
                </div>
                <h3 className="text-sm font-bold">{cap.title}</h3>
                <p className={`text-xs leading-relaxed ${cap.dark ? 'text-stone-300' : 'text-stone-600'}`}>
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Realist Market Comparison + Honest Boundaries */}
        <section id="karsilastirma" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#A6844E]">
              <Scale size={14} /> 2027 PİYASA KARŞILAŞTIRMASI &amp; %100 ŞEFFAFLIK
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              EMRE WEB STUDIO vs. Hazır E-Ticaret Paketleri (ikas / IdeaSoft / Ticimax)
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[24px] border border-stone-200/90 bg-white shadow-sm">
            <table className="w-full text-left border-collapse min-w-[660px]">
              <thead>
                <tr className="border-b border-stone-200 bg-[#FAF9F7] text-[10.5px] font-extrabold uppercase tracking-widest text-stone-500">
                  <th className="py-4 px-5">Kriter</th>
                  <th className="py-4 px-5 text-[#8E6F3A]">EMRE WEB STUDIO</th>
                  <th className="py-4 px-5">Hazır SaaS Paketler (2027 Piyasa)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/70 text-xs">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-stone-50/70">
                    <td className="py-4 px-5 font-bold text-stone-900">{row.feature}</td>
                    <td className="py-4 px-5 text-emerald-800 font-semibold">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 size={15} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{row.ours}</span>
                      </span>
                    </td>
                    <td className="py-4 px-5 text-stone-500">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-stone-200/90 rounded-[26px] p-6 sm:p-7 space-y-4 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[10px] font-extrabold uppercase tracking-widest">
              <AlertTriangle size={13} /> BAŞLAMADAN ÖNCE ŞEFFAFÇA BİLMENİZ GEREKENLER
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HONEST_LIMITATIONS.map((item) => (
                <div key={item.title} className="bg-[#FAF9F7] border border-stone-200/80 rounded-2xl p-4 space-y-1">
                  <div className="text-xs font-bold text-stone-900">{item.title}</div>
                  <p className="text-[11.5px] text-stone-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Biz Kimiz? — EMRE WEB STUDIO Kurumsal Kimlik & Kurucu */}
        <section
          id="hakkimizda"
          className="scroll-mt-24 relative overflow-hidden bg-[#121110] text-white rounded-[30px] p-7 sm:p-11 border border-[#C5A46D]/30 shadow-2xl space-y-8"
        >
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #C5A46D 0%, transparent 70%)' }}
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#E5CFA2]">
                <ShieldCheck size={14} /> BİZ KİMİZ? • EMRE WEB STUDIO • İNEGÖL / BURSA
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight">
                Mobilya Üreticileri İçin Aracısız, Şeffaf ve Yeni Nesil Dijital Stüdyo
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                <strong>EMRE WEB STUDIO</strong>, İnegöl mobilya sektörünün gerçek satış dinamiklerini bilen kurucu
                geliştirici <strong>Emre Balcı</strong> tarafından kurulan butik web tasarım ve 3D/AR stüdyosudur.
                Amacımız; mobilya üreticilerini her yıl on binlerce liralık hazır sistem kiralarına mahkûm etmeden,
                %100 kendi mülkiyetlerinde çalışan hızlı mağazalar ve satış kapatan 1:1 3D showroom sistemleri
                kurmaktır.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                  <div className="text-lg font-serif font-bold text-[#E5CFA2]">%100 Mülkiyet</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Kod, alan adı ve veritabanı markanıza aittir.</div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                  <div className="text-lg font-serif font-bold text-[#E5CFA2]">Domain + Hosting</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Tüm anahtar teslim web paketlerimizde dahil.</div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5">
                  <div className="text-lg font-serif font-bold text-[#E5CFA2]">Birebir Destek</div>
                  <div className="text-[11px] text-stone-400 mt-0.5">Aracı ajans yok, doğrudan kurucu ile iletişim.</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-stone-300">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                  <Briefcase size={12} className="text-[#E5CFA2]" /> Mobilya E-Ticaret &amp; 3D/AR Uzmanlığı
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                  <MapPin size={12} className="text-[#E5CFA2]" /> İnegöl / Bursa
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                  <UserCheck size={12} className="text-[#E5CFA2]" /> Doğrudan Kurucu İletişimi
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                  'Merhaba Emre Bey, mobilya markamız için 3D Showroom ve Web Sitesi paketleri hakkında görüşmek istiyorum.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-full bg-[#C5A46D] hover:bg-[#d8b77e] text-[#141413] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle size={16} /> WhatsApp&apos;tan Hemen Yazın
              </a>
              <a
                href={`tel:+${WA_PHONE}`}
                className="w-full py-4 px-6 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <Phone size={15} /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/80 py-6 pb-24 sm:pb-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
          <span>&copy; 2027 <strong>EMRE WEB STUDIO</strong> — İnegöl / Bursa · <a href="https://instagram.com/emre.web.studio" target="_blank" rel="noopener noreferrer" className="text-stone-800 font-bold hover:text-[#A6844E]">@emre.web.studio</a></span>
          <span>Referanslar: limoonhome.com · pirlife-home.vercel.app · evserenmobilya.com</span>
        </div>
      </footer>

      {/* Mobile Sticky Conversion Bar (1-Tap WhatsApp + Live 3D Test) */}
      <div className="fixed bottom-0 inset-x-0 z-50 sm:hidden bg-white/95 backdrop-blur-md border-t border-stone-200 px-3 py-2.5 flex items-center gap-2 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
        <a
          href="https://limoonhome.com/urun/prada-yemek-odasi-takimi/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-full bg-[#FAF6EE] border border-[#C5A46D]/60 text-[#8E6F3A] text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <Box size={14} /> 3D Canlı Dene
        </a>
        <a
          href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
            'Merhaba Emre Bey, EMRE WEB STUDIO vitrininizi inceledim. Markamız için bilgi ve ücretsiz 3D demo almak istiyorum.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-full bg-[#141413] text-white text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <MessageCircle size={14} /> WhatsApp Teklif
        </a>
      </div>
    </div>
  );
}
