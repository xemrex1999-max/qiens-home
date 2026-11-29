import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { DEMO_THEME_LIST } from '@/data/demoThemes';
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Box,
  Globe,
  Bot,
  CreditCard,
  MessageCircle,
  Award,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Smartphone,
  Zap,
  Music,
  Phone,
  Scale,
  UserCheck,
  MapPin,
  Briefcase,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Emre Balcı | EMRE WEB & 3D — Mobilya Web Sitesi & 3D Showroom Sunum Vitrini',
  description:
    'Emre Balcı (3+ yıl tecrübe) tarafından geliştirilen Limoon Home, Evseren Mobilya, Qiens Home ve 5 özgün mobilya konsepti. 1:1 WebAR, 3D Oda Planlayıcı, AI Asistan ve şeffaf karşılaştırma.',
};

const THEME_TAGS: Record<string, { label: string; mode: 'inline' | 'modal' }> = {
  'aura-luxe': {
    label: 'Ultra Lüks Koyu VIP • Ana Sayfada Canlı 3D & 1:1 AR',
    mode: 'inline',
  },
  nordika: {
    label: 'Sade İskandinav Minimal • Limoon Tarzı Sade Ana Sayfa (3D/AR Modalda)',
    mode: 'modal',
  },
  'velvet-co': {
    label: 'Mimari Butik Zümrüt • Editoryal Sade Ana Sayfa (3D/AR Modalda)',
    mode: 'modal',
  },
  sarayli: {
    label: 'Gösterişli Klasik & Düğün Paketi • Ana Sayfada Canlı 3D & 1:1 AR',
    mode: 'inline',
  },
  modaline: {
    label: 'Modern Bohem • Ana Sayfada Canlı 3D & 1:1 AR • Sıcak Toprak Tonları',
    mode: 'inline',
  },
};

const COMPARISON_ROWS = [
  {
    feature: 'Açılış Hızı & Performans',
    ours: '0.4 – 1 sn (Next.js + Global Vercel CDN)',
    others: '2.5 – 5 sn (Ağır tema ve eklenti yükü)',
  },
  {
    feature: '1:1 Gerçek Ölçü WebAR (Odanda Gör)',
    ours: 'Yerleşik standart • iPhone & Android uygulamasız',
    others: 'Yok veya aylık $100–$300+ ekstra eklenti ücreti',
  },
  {
    feature: '3D Çoklu Oda Stüdyosu & Renk Değiştirme',
    ours: 'Koltuk, berjer, sehpa sürükle-bırak & anlık kumaş',
    others: 'Sadece statik 2D fotoğraf galerisi',
  },
  {
    feature: 'Yıllık Altyapı Kirası & Satış Komisyonu',
    ours: '%0 komisyon • Zorunlu yıllık yüksek paket kirası yok',
    others: 'Her yıl yenilenen paket ücreti + ek modül maliyetleri',
  },
  {
    feature: 'Tasarım & Marka Karakteri',
    ours: 'Markaya özel lüks, minimalist veya gösterişli özgün çizgi',
    others: 'Yüzlerce rakiple birebir aynı hazır kalıp şablonlar',
  },
  {
    feature: 'Canlı AI Asistan & Mağaza Müziği',
    ours: '7/24 eğitilmiş AI chatbot + kesintisiz butik müzik',
    others: 'Ücretli 3. parti uygulamalarla sonradan ekleme',
  },
  {
    feature: 'Mevcut Siteye Entegrasyon (Siteyi Yıkmadan)',
    ours: 'WordPress / mevcut sitenize 1 günde 3D, AR & AI eklenir',
    others: 'Komple altyapı taşıma ve sıfırdan kurulum zorunluluğu',
  },
];

const CAPABILITIES = [
  {
    icon: <Smartphone size={18} />,
    title: 'Uygulamasız 1:1 Gerçek Ölçü WebAR',
    desc: 'Müşteri telefonuna hiçbir uygulama indirmeden iPhone (Quick Look) ve Android (Scene Viewer) kamerasıyla koltuk veya yemek takımını kendi halısının üstünde gerçek boyutunda görür.',
  },
  {
    icon: <Layers size={18} />,
    title: 'Mevcut Sitenize 1 Günde 3D & AI Motoru',
    desc: 'Halihazırda WordPress, WooCommerce veya özel siteniz varsa sitenizi bozmadan (Limoon Home örneğindeki gibi) tek satır güvenli entegrasyonla 3D Showroom, AR, müzik ve AI asistan ekliyoruz.',
  },
  {
    icon: <Zap size={18} />,
    title: 'Sıfırdan Ultra Hızlı Özel Mağaza',
    desc: 'Sıfırdan site isteyen markalar için modern Next.js mimarisi ve global CDN ile yarım saniyede açılan, SEO uyumlu, tamamen markaya özel tasarımlar üretiyoruz.',
  },
  {
    icon: <Bot size={18} />,
    title: '7/24 Yapay Zeka Satış Asistanı',
    desc: 'Gece yarısı bile ölçü, kumaş, teslimat ve kampanya sorularını yanıtlayan; hazır müşteriyi ürün bilgisiyle birlikte tek tıkla WhatsApp hattınıza aktaran akıllı satış robotu.',
  },
  {
    icon: <Music size={18} />,
    title: 'Lüks Mağaza Atmosferi & Butik Müzik',
    desc: 'Ziyaretçi sayfalar arasında gezerken kesilmeden devam eden zarif mağaza müziği ve akıcı mikro-animasyonlarla sıradan katalog hissini modern showroom deneyimine çevirir.',
  },
  {
    icon: <Globe size={18} />,
    title: 'Avrupa İhracat & Sanal POS Hazırlığı',
    desc: 'TR / EN / DE çok dilli yapı, Avrupa kargo/ihracat yönlendirmesi, Google/Apple ile hızlı giriş ve firmanızın İyzico / PayTR sanal POS’u ile 15 dakikada 3D Secure taksitli ödeme bağlantısı.',
  },
];

const ADVANTAGES = [
  'İnegöl ve Türkiye mobilya pazarında hâlâ çok az markada bulunan uygulamasız 1:1 WebAR ve çoklu parça 3D oda deneyimi ile rakiplerden ilk 5 saniyede ayrışma.',
  'Hazır e-ticaret paketlerindeki gibi her yıl artan abonelik kirası, tema/eklenti faturası veya cirodan komisyon baskısı yok.',
  'Her marka tek tip şablona sokulmaz: Kimi markada 3D Showroom ana vitrinde gösterişli açılır, kimi markada (Limoon Home / Nordika gibi) ana sayfa tertemiz tutulup 3D/AR ürün içinden modalda açılır.',
  'Mevcut WordPress sitenizi sıfırdan yaptırmak zorunda kalmadan üstüne modern 3D + AR + AI katmanı eklenebilir; yeni sistemin güncellemeleri tek merkezden anında yayınlanır.',
  'Mobil odaklı kusursuz dokunmatik 3D kontrolü, hızlı WhatsApp teklif akışı ve yurt dışı müşteriler için çok dilli altyapı tek pakette sunulur.',
];

const HONEST_LIMITATIONS = [
  {
    title: '3D Model Hazırlığı Adım Adım İlerler',
    detail:
      '1:1 gerçek ölçülü AR için ürünlerin kaliteli 3D (.glb) dosyaları gerekir. 200 ürünlük bir kataloğun tamamını tek günde 3D yapmak yerine en çok satan 10–20 yıldız ürünle başlayıp kademeli büyütmek en verimli yöntemdir.',
  },
  {
    title: 'Hazır Pazaryeri / ERP Köprüleri',
    detail:
      'Trendyol, Hepsiburada, Logo veya Mikro gibi hazır tek tık entegrasyonları İkas/Ticimax gibi kutu sistemlerde hazır gelir. Bizim özel mimarimizde bunlar gerekiyorsa ayrıca entegre edilir; doğrudan web + WhatsApp + showroom satışı yapan firmalar için engel oluşturmaz.',
  },
  {
    title: 'Online Kart Çekimi İçin Resmi Sanal POS Şartı',
    detail:
      'Vitrinlerimizdeki ödeme ekranları şu an demo ve sipariş kayıt modundadır. Gerçek kredi kartı tahsilatı için firmanızın kendi vergi levhasıyla İyzico veya PayTR onayı alması gerekir; onay sonrası teknik bağlantıyı biz 15 dakikada devreye alırız.',
  },
  {
    title: 'Mevcut Eski Sunucuların Kendi Hız & SSL Sınırı',
    detail:
      'Mevcut bir WordPress sitesine dışarıdan 3D/AI entegre ettiğimizde bizim modülümüz global CDN’den ışık hızında çalışır; ancak sitenin kendi ana açılış hızı ve SSL sertifikası sizin hosting firmanıza bağlıdır (gerekirse ücretsiz Cloudflare SSL kurulumuyla destek veriyoruz).',
  },
];

export default function VitrinPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#18181B] selection:bg-amber-200 selection:text-stone-950">
      {/* Sticky Minimal Header */}
      <header className="sticky top-0 z-30 bg-[#F7F5F0]/85 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/ajans"
              className="px-3.5 py-1.5 rounded-full bg-white hover:bg-stone-900 hover:text-white text-stone-700 border border-stone-200 text-[11px] font-bold tracking-wide transition-all shadow-sm"
            >
              ← Ajans
            </Link>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-serif font-black tracking-tight text-stone-900">
                EMRE ART STÜDYO
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                EMRE BALCI • WEB &amp; 3D SHOWROOM
              </span>
            </div>
          </div>

          <a
            href="https://wa.me/905077567887?text=Merhaba%20Emre%20Bey%2C%20canl%C4%B1%20mobilya%20sunum%20vitrininizi%20inceledim.%20Markam%C4%B1z%20i%C3%A7in%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-wide transition-all shadow-sm"
          >
            <MessageCircle size={14} /> WhatsApp İletişim
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16 sm:space-y-20">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200/90 text-amber-800 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] shadow-sm">
            <Sparkles size={13} className="text-amber-600" /> 3 CANLI REFERANS + 5 ÖZGÜN MOBİLYA KONSEPTİ
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-serif font-black tracking-tight text-stone-900 leading-[1.12]">
            Mobilya Markaları İçin Sade, Hızlı ve{' '}
            <span className="text-amber-700">3D &amp; WebAR</span> Destekli Dijital Vitrin
          </h1>

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-3xl mx-auto">
            İnegöl ve Avrupa mobilya markaları için hem sıfırdan modern e-ticaret siteleri kuruyor hem de mevcut
            WordPress/özel sitenizi hiç bozmadan <strong className="text-stone-900">1:1 Odanda Gör (WebAR)</strong>,{' '}
            <strong className="text-stone-900">3D Oda Planlayıcı</strong> ve{' '}
            <strong className="text-stone-900">7/24 AI Satış Asistanı</strong> ile güçlendiriyoruz.
          </p>

          {/* Key Metric Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-3">
            {[
              { value: '3+ Yıl', label: 'Mobilya & Yeni Nesil Web Deneyimi' },
              { value: '3 Canlı', label: 'Aktif Referans (Limoon, Evseren, Qiens)' },
              { value: '5 Konsept', label: 'Lüks, Sade, Butik, Klasik & Bohem' },
              { value: '%0 Komisyon', label: 'Yıllık Hazır Paket Kirası Yok' },
            ].map((stat) => (
              <div
                key={stat.value}
                className="bg-white border border-stone-200/80 rounded-2xl p-4 sm:p-5 text-left space-y-1 shadow-sm"
              >
                <div className="text-xl sm:text-2xl font-serif font-black text-stone-900">{stat.value}</div>
                <div className="text-[11px] text-stone-500 leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FOUNDER BIO SECTION: EMRE BALCI */}
        <section className="bg-white border border-stone-200/90 rounded-[32px] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-start space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-stone-900 to-amber-800 text-white flex items-center justify-center font-serif text-2xl font-black shadow-md flex-shrink-0">
                  EB
                </div>
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-700">
                    KURUCU &amp; GELİŞTİRİCİ
                  </div>
                  <h2 className="text-2xl font-serif font-black text-stone-900">Emre Balcı</h2>
                  <div className="text-xs text-stone-500 font-medium">EMRE ART STÜDYO • EMRE WEB &amp; 3D</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 text-[11px] font-semibold">
                  <Briefcase size={12} className="text-amber-700" /> 3+ Yıl Sektör Tecrübesi
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 text-[11px] font-semibold">
                  <MapPin size={12} className="text-amber-700" /> İnegöl / Bursa
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                  <UserCheck size={12} className="text-emerald-700" /> Birebir Kurucu Desteği
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3.5 border-t lg:border-t-0 lg:border-l border-stone-200 pt-6 lg:pt-0 lg:pl-8">
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-stone-400">HAKKIMDA</div>
              <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                Merhaba, ben <strong className="text-stone-950">Emre Balcı</strong>. Yaklaşık{' '}
                <strong className="text-stone-950">3 yıldır</strong> mobilya firmaları için yeni nesil web siteleri,
                3D sanal showroom sistemleri, 1:1 artırılmış gerçeklik (WebAR) ve yapay zeka destekli müşteri asistanları
                geliştiriyorum.
              </p>
              <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
                Amacım; İnegöl’ün ve Türkiye’nin güçlü mobilya üreticilerini birbirinin kopyası olan yavaş, yüksek yıllık
                kiralı şablon sitelerden kurtarıp, müşterinin evinden koltuğu kendi halısının üstünde 1:1 görebildiği,
                sade, güven veren ve doğrudan satış getiren dijital showroom’lara kavuşturmak. Aracı ekip olmadan
                tasarımdan yayına kadar her projeyi bizzat yönetiyorum.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION A: 3 REAL LIVE REFERENCES (LIMOON HOME + EVSEREN + QIENS HOME) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
                <Award size={15} /> GERÇEK YAYINDAKİ REFERANS SİTELERİMİZ
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
                Tıklayıp Canlı Test Edebileceğiniz Aktif Projeler
              </h2>
            </div>
            <span className="text-xs text-stone-500">
              Telefonunuzdan açıp 1:1 Odanda Gör (AR) özelliğini bizzat deneyebilirsiniz.
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 1. LIMOON HOME & LIVING */}
            <div className="bg-white border-2 border-amber-300/80 rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-md shadow-amber-900/5">
              <div className="space-y-3.5">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase tracking-widest">
                  CANLI ENTEGRASYON • LIMOONHOME.COM
                </span>
                <h3 className="text-2xl font-serif font-black text-stone-900">LIMOON HOME</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Mevcut WordPress &amp; WooCommerce mağazasına siteyi hiç bozmadan dışarıdan entegre ettiğimiz özel
                  3D/AR motoru. Müşteriler koltuk, berjer ve sehpayı 3D odada düzenleyip tek dokunuşla kendi salonlarına
                  1:1 gerçek boyutta yerleştirebiliyor.
                </p>
                <div className="space-y-2 text-[11px] text-stone-700 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-amber-600 flex-shrink-0" />
                    <span>Çoklu Parça 3D Oda Stüdyosu + 6 Kumaş Rengi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-amber-600 flex-shrink-0" />
                    <span>iPhone Quick Look &amp; Android 1:1 WebAR (Test Edildi)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-amber-600 flex-shrink-0" />
                    <span>Canlı AI Satış Asistanı + Kesintisiz Butik Mağaza Müziği</span>
                  </div>
                </div>
              </div>
              <a
                href="https://limoonhome.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                limoonhome.com Sitesini Aç <ArrowUpRight size={15} />
              </a>
            </div>

            {/* 2. EVSEREN MOBİLYA */}
            <div className="bg-white border border-stone-200/90 hover:border-emerald-400 rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-sm transition-colors">
              <div className="space-y-3.5">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold uppercase tracking-widest">
                  CANLI E-TİCARET • EVSERENMOBİLYA.COM
                </span>
                <h3 className="text-2xl font-serif font-black text-stone-900">EVSEREN MOBİLYA</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Kendi domaininde aktif çalışan tam kapsamlı İnegöl mobilya mağazası. Ürün detaylarında siyah-altın 3D
                  &amp; 1:1 Odanda Gör (AR) penceresi, renk/kumaş kartelası, ölçü tablosu, WhatsApp hızlı sipariş ve AI
                  asistanı bir arada sunar.
                </p>
                <div className="space-y-2 text-[11px] text-stone-700 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                    <span>Ürün İçi Kategoriye Göre Otomatik 3D &amp; 1:1 AR Modalı</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                    <span>Telefondan Yönetilebilir Katalog &amp; Renk Kartelası</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                    <span>Canlı AI Müşteri Robotu + Kuponlu Sepet &amp; WhatsApp</span>
                  </div>
                </div>
              </div>
              <a
                href="https://evserenmobilya.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                evserenmobilya.com Sitesini Aç <ArrowUpRight size={15} />
              </a>
            </div>

            {/* 3. QIENS HOME 3D */}
            <div className="bg-white border border-stone-200/90 hover:border-sky-400 rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-sm transition-colors">
              <div className="space-y-3.5">
                <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[10px] font-extrabold uppercase tracking-widest">
                  AMİRAL 3D PLATFORM • NEXT.JS + CDN
                </span>
                <h3 className="text-2xl font-serif font-black text-stone-900">QIENS HOME 3D</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Sıfırdan yeni nesil Next.js mimarisiyle kurduğumuz amiral platformumuz. Yarım saniye açılış hızı,
                  360° çevrilebilen sürükle-bırak 3D oda planlayıcı, açılır gardırop kapak/baza animasyonları ve 1:1
                  WebAR altyapısını barındırır.
                </p>
                <div className="space-y-2 text-[11px] text-stone-700 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-sky-600 flex-shrink-0" />
                    <span>Sürükle-Bırak 3D Sanal Showroom + Kapak/Baza Animasyon</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-sky-600 flex-shrink-0" />
                    <span>Global CDN İle Rekor Hız + Sıfır Yıllık Paket Kirası</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-sky-600 flex-shrink-0" />
                    <span>TR / EN / DE Avrupa Çok Dilli Altyapı</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/"
                  className="py-3.5 px-4 rounded-full bg-stone-100 text-stone-900 hover:bg-stone-900 hover:text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  Ana Mağaza <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/showroom"
                  className="py-3.5 px-4 rounded-full bg-sky-700 text-white hover:bg-sky-800 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  3D Showroom <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION B: 5 COMPLETELY DIFFERENT CONCEPT WEBSITES */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
              <Sparkles size={15} /> HER MARKAYA AYRI KARAKTER • 5 ÖZGÜN KONSEPT SİTE
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
              İster Gösterişli Vitrin, İster Sade Minimal — Tasarımı Markanıza Göre Seçin
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-3xl">
              Kimisi ana sayfada doğrudan canlı 3D &amp; 1:1 AR showroom açar, kimisi ise Limoon Home gibi ana sayfayı
              tertemiz bırakıp 3D/AR deneyimini ürün içinden şık bir pencerede sunar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {DEMO_THEME_LIST.map((theme, index) => {
              const tag = THEME_TAGS[theme.slug];
              return (
                <div
                  key={theme.slug}
                  className="group bg-white border border-stone-200/90 hover:border-stone-400 rounded-[28px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={theme.heroImage}
                        alt={theme.brandName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md"
                          style={{ backgroundColor: theme.accentHex, color: theme.accentTextHex }}
                        >
                          KONSEPT #{index + 1}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/95 text-stone-900 text-[9px] font-extrabold uppercase tracking-wider shadow-sm">
                          {tag?.mode === 'modal' ? 'Sade Ana Sayfa • Modalda 3D' : 'Ana Sayfada Canlı 3D'}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
                            {theme.styleLabel}
                          </div>
                          <h3 className="text-xl font-serif font-black text-white">{theme.brandName}</h3>
                        </div>
                        <div
                          className="w-7 h-7 rounded-full border-2 border-white/80 flex-shrink-0 shadow"
                          style={{ backgroundColor: theme.accentHex }}
                        />
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="bg-[#F7F5F0] border border-stone-200/80 rounded-xl p-2.5 text-[11px] font-bold text-stone-800">
                        🎨 {tag?.label}
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{theme.targetAudience}</p>
                      <div className="space-y-1.5 text-[11px] text-stone-600">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-emerald-600 flex-shrink-0" />
                          <span>Limoon Seviyesi 1:1 WebAR + 360° 3D Oda Planlayıcı</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-emerald-600 flex-shrink-0" />
                          <span>{theme.botName} + WhatsApp Teklif + Sanal POS Hazır</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-emerald-600 flex-shrink-0" />
                          <span>TR / EN / DE Avrupa Çok Dilli Altyapı</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <Link
                      href={`/demo/${theme.slug}`}
                      className="w-full py-3.5 px-5 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
                    >
                      Canlı Siteyi Aç &amp; İncele <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION C: WHAT WE BUILD (VISION & CAPABILITIES) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
              <Box size={15} /> NELER YAPIYORUZ? • TEKNOLOJİ &amp; VİZYONUMUZ
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
              Sadece Web Sitesi Değil, 7/24 Çalışan Dijital Showroom Kuruyoruz
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="bg-white border border-stone-200/90 rounded-[24px] p-6 space-y-3 hover:border-amber-400/70 transition-all shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center">
                  {cap.icon}
                </div>
                <h3 className="text-base font-bold text-stone-900">{cap.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: COMPARISON TABLE (US vs STANDARD PLATFORMS) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
              <Scale size={15} /> DİĞER SİTELERLE FARKIMIZ
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
              Hazır E-Ticaret Paketleri (İkas / Ticimax / Klasik Şablon) vs. EMRE WEB &amp; 3D
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[24px] border border-stone-200/90 bg-white shadow-sm">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F7F5F0]">
                  <th className="py-4 px-5 text-[11px] font-extrabold uppercase tracking-widest text-stone-500">
                    Kriter
                  </th>
                  <th className="py-4 px-5 text-[11px] font-extrabold uppercase tracking-widest text-amber-800">
                    EMRE WEB &amp; 3D (Bizim Altyapı)
                  </th>
                  <th className="py-4 px-5 text-[11px] font-extrabold uppercase tracking-widest text-stone-500">
                    Standart Hazır Paketler &amp; Klasik Siteler
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/80 text-xs">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-stone-50/80 transition-colors">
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
        </section>

        {/* SECTION E: TRANSPARENT PROS & HONEST LIMITATIONS (AVANTAJLAR & DEZAVANTAJLAR) */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.22em] text-amber-700">
              <ShieldCheck size={15} /> %100 ŞEFFAF YAKLAŞIM
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900">
              Avantajlarımız &amp; Dürüstçe Bilmeniz Gerekenler (Sınırlarımız)
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-3xl">
              Sadece parlak vaatler değil; çalışmaya başlamadan önce sistemin güçlü yanlarını da gerçekçi sınırlarını da
              açıkça paylaşıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Avantajlarımız */}
            <div className="bg-white border border-emerald-200 rounded-[28px] p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase tracking-widest">
                <CheckCircle2 size={13} /> GÜÇLÜ AVANTAJLARIMIZ
              </div>
              <h3 className="text-xl font-serif font-black text-stone-900">Neden Markalar Bizi Tercih Ediyor?</h3>
              <ul className="space-y-3 text-xs text-stone-700 leading-relaxed">
                {ADVANTAGES.map((adv) => (
                  <li key={adv} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Şeffaf Notlar / Dezavantajlar */}
            <div className="bg-white border border-amber-200 rounded-[28px] p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold uppercase tracking-widest">
                <AlertTriangle size={13} /> DEZAVANTAJLAR &amp; GERÇEKÇİ SINIRLAR
              </div>
              <h3 className="text-xl font-serif font-black text-stone-900">
                Başlamadan Önce Açıkça Bilmeniz Gerekenler
              </h3>
              <div className="space-y-3">
                {HONEST_LIMITATIONS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#FAF8F4] border border-stone-200/80 rounded-2xl p-3.5 space-y-1"
                  >
                    <div className="text-xs font-bold text-amber-900">{item.title}</div>
                    <p className="text-[11px] text-stone-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Footer */}
        <section className="bg-white border border-stone-200 rounded-[32px] p-7 sm:p-11 text-center space-y-5 shadow-md">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-amber-700">
            EMRE BALCI • EMRE ART STÜDYO • İNEGÖL / BURSA
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-black text-stone-900 max-w-2xl mx-auto leading-tight">
            Kendi Markanız İçin Canlı 3D &amp; 1:1 WebAR Demosu Görmek İster misiniz?
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Mevcut sitenizi gönderin veya sıfırdan kurmak istediğiniz mobilya konseptini söyleyin; markanızın renkleri
            ve ürünleriyle size özel canlı önizlemeyi hazırlayalım.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/905077567887?text=Merhaba%20Emre%20Bey%2C%20mobilya%20markam%C4%B1z%20i%C3%A7in%203D%20Showroom%20ve%20Web%20Sitesi%20demosu%20g%C3%B6rmek%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-md"
            >
              <MessageCircle size={16} /> WhatsApp’tan Hemen Yazın
            </a>
            <a
              href="tel:+905077567887"
              className="px-7 py-4 rounded-full bg-[#F7F5F0] hover:bg-stone-900 hover:text-white text-stone-900 border border-stone-300 text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <Phone size={15} /> +90 507 756 78 87
            </a>
            <Link
              href="/ajans"
              className="px-7 py-4 rounded-full bg-stone-900 hover:bg-amber-700 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-all"
            >
              <CreditCard size={15} /> Ajans Paketlerini İncele
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
