"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Box, MessageCircle, Phone, MapPin, Clock, Star, ArrowUpRight,
  ChevronLeft, ChevronRight, Sparkles, CheckCircle2, X, ShieldCheck,
  Truck, Layers, Menu, Instagram, Eye, Play, Film, ChevronDown,
  Headphones, Send
} from 'lucide-react';
import Gallery3DStudio from '@/components/demo/Gallery3DStudio';
import { DemoThemeConfig } from '@/data/demoThemes';

type AlissPage = 'home' | 'collection' | 'product' | 'studio3d' | 'showroom' | 'contact';

interface AlissProduct {
  id: string;
  name: string;
  series:
    | 'Köşe Koltuk'
    | 'Koltuk Takımı'
    | 'Yemek Odası'
    | 'Yatak Odası'
    | 'Çocuk & Genç Odası'
    | 'Berjer & TV Ünitesi';
  subtitle: string;
  description: string;
  image: string;
  dimensions: string;
  fabricNote: string;
  badge?: string;
}

const PRODUCT_CATEGORIES = [
  'Tümü',
  'Koltuk Takımı',
  'Köşe Koltuk',
  'Yemek Odası',
  'Yatak Odası',
  'Çocuk & Genç Odası',
  'Berjer & TV Ünitesi',
] as const;

const ALISS_WA = '905446834146';
const EMRE_WA = '905314602597';

const ALISS_THEME_FOR_3D: DemoThemeConfig = {
  slug: 'aliss-koltuk',
  brandName: "ALIS'S KOLTUK",
  tagline: 'Yaşam Alanlarının İmzası',
  taglineEn: 'The Signature of Living Spaces',
  taglineDe: 'Die Signatur moderner Wohnräume',
  styleLabel: 'İnegöl · @alisskoltuk',
  targetAudience: 'Koltuk ve köşe koleksiyonları',
  heroTitle: 'Yaşam Alanlarının İmzası',
  heroSubtitle: 'Koltuk ve köşe koleksiyonları',
  heroImage: '/images/aliss/rio-corner.jpg',
  whatsappPhone: ALISS_WA,
  botName: "Alis's Danışman",
  isDark: false,
  bgPage: '#FFFFFF',
  bgCard: '#FFFFFF',
  bgSurface: '#F6F5F2',
  textPrimary: '#0E0E0E',
  textMuted: '#66625C',
  accentHex: '#111111',
  accentTextHex: '#FFFFFF',
  borderClass: 'border-stone-200',
  heroLayout: 'split',
  fontStyle: 'serif',
  showroomPlacement: 'inline',
  logoImage: '/images/aliss/logo.jpg',
  city: 'İnegöl / Bursa',
  address: 'Mahmudiye, Ertuğrul Gazi Cd. Burcu Sk. No:123, 16400 İnegöl/Bursa',
  phoneDisplay: '0544 683 41 46',
};

const ALISS_PRODUCTS: AlissProduct[] = [
  {
    id: 'rio-corner',
    name: 'Rio Corner',
    series: 'Köşe Koltuk',
    subtitle: 'Kavisli Ceviz Raf & Okuma Lambalı Modüler Köşe',
    description:
      'Köşenin arkasında kavisli doğal ceviz raf ve entegre okuma lambası. Hem geniş oturum konforu hem de mimari işlevsellik bir arada.',
    image: '/images/aliss/rio-corner.jpg',
    dimensions: '320 × 265 × 82 cm (Özel ölçü üretilebilir)',
    fabricNote: 'Silinebilir İthal Bukle & Keten · 12+ Renk',
    badge: 'YENİ SEZON',
  },
  {
    id: 'paris-sofa',
    name: 'Paris Koltuk',
    series: 'Koltuk Takımı',
    subtitle: 'Entegre Ceviz Sehpalı Geniş Oturumlu Tasarım',
    description:
      'İki geniş oturumun arasında entegre doğal ceviz sehpa — kahvenizin yeri baştan belli. Masif ahşap ayaklar ve yüksek yoğunluklu konfor süngeri.',
    image: '/images/aliss/paris-sofa.jpg',
    dimensions: '255 × 100 × 80 cm',
    fabricNote: 'Krem Dokulu Keten · Ceviz Ahşap Detay',
    badge: 'EN ÇOK İNCELENEN',
  },
  {
    id: 'oscar-collection',
    name: 'Oscar Koleksiyonu',
    series: 'Koltuk Takımı',
    subtitle: 'Resmiyetten Uzak, Güçlü ve Zahmetsiz Zarafet',
    description:
      'Oscar’ın zarafetinde bir resmiyet yok. Koleksiyon güçlü bir izlenim bırakıyor; ama aklınızda kalan asıl şey sunduğu rahatlık hissi.',
    image: '/images/aliss/oscar-col.jpg',
    dimensions: '3’lü: 240×98 cm · Berjer: 85×88 cm',
    fabricNote: 'Bordo Deri Sırt + Dokulu Kumaş Kombinasyonu',
    badge: 'İMZA KOLEKSİYON',
  },
  {
    id: 'oscar-sofa',
    name: 'Oscar Koltuk',
    series: 'Koltuk Takımı',
    subtitle: 'Çağdaş Salonların En Güçlü İfadesi',
    description:
      'Açık taş tonlu dokulu oturum, kontrast bordo deri sırt kaplaması ve ince siyah metal ayaklarla modern salonların odak noktası.',
    image: '/images/aliss/oscar-sofa.jpg',
    dimensions: '238 × 98 × 83 cm',
    fabricNote: 'Oatmeal Dokuma + Bordo Deri Detay',
  },
  {
    id: 'rio-collection',
    name: 'Rio Koleksiyonu',
    series: 'Koltuk Takımı',
    subtitle: 'Kalabalık Buluşmalar ve Dingin Akşamlar İçin',
    description:
      'Kalabalık bir buluşmanın da baş başa bir akşamın da kendine yer bulduğu geniş salonlar için modüler oturum mimarisi.',
    image: '/images/aliss/rio-col.jpg',
    dimensions: 'Modüler — Salonunuza Özel Ölçü',
    fabricNote: '1. Sınıf Fırınlanmış Gürgen İskelet',
  },
  {
    id: 'rio-soft',
    name: 'Rio Corner — Dingin Seri',
    series: 'Köşe Koltuk',
    subtitle: 'Günün Yorgunluğunu Alan Yumuşak Formlar',
    description:
      'Gün sakinleştiğinde salonunuzun en davetkâr köşesi. Rio Corner’ın yumuşak hatları ve derin minderleriyle üst düzey dinlenme.',
    image: '/images/aliss/rio-soft.jpg',
    dimensions: '310 × 250 × 82 cm',
    fabricNote: 'Leke Tutmaz Yumuşak Dokuma',
  },
  {
    id: 'oscar-duo',
    name: 'Oscar Köşe & Berjer Seti',
    series: 'Köşe Koltuk',
    subtitle: 'İki Tavır, Tek Koleksiyon',
    description:
      'Oscar koleksiyonunda sakin özgüven ile cesur ruh bir araya geliyor. Bordo deri Oscar berjer ile tamamlanan modern köşe kurgusu.',
    image: '/images/aliss/oscar-duo.jpg',
    dimensions: 'Köşe: 300×245 cm · Berjer: 84×86 cm',
    fabricNote: 'Çift Renkli Özel Kombin Seçeneği',
  },
  {
    id: 'oscar-corner',
    name: 'Oscar Corner',
    series: 'Köşe Koltuk',
    subtitle: 'Birlikte Olurken Kendi Alanınıza da Yer Bırakır',
    description:
      'Oscar Corner’ın rahatlık anlayışında hem aile sohbetlerine hem de kişisel dinlenme alanınıza doğal bir dengeyle yer var.',
    image: '/images/aliss/oscar-corner.jpg',
    dimensions: '315 × 260 × 83 cm',
    fabricNote: 'Sınırsız Kumaş & Ayak Kartelası',
  },
  {
    id: 'aliss-yemek-odasi',
    name: 'Alis’s Milano Yemek Odası',
    series: 'Yemek Odası',
    subtitle: 'Mermer Tabla, Doğal Ceviz Gövde & 6 Adet Bukle Sandalye',
    description:
      'Koltuk koleksiyonlarımızla birebir renk ve doku uyumlu yemek masası, konsol, ayna ve 6 adet ergonomik yemek sandalyesi.',
    image: '/images/yemek_odasi.png',
    dimensions: 'Masa: 210×100 cm · Konsol: 215×48 cm',
    fabricNote: 'Calacatta / Nero Mermer & Masif Ahşap',
    badge: '3D DESTEKLİ',
  },
  {
    id: 'aliss-yatak-odasi-elit',
    name: 'Alis’s Elit Yatak Odası',
    series: 'Yatak Odası',
    subtitle: 'Döşemeli Karyola, 6 Kapaklı Gardırop & Şifonyer',
    description:
      'Yumuşak dokulu döşemeli yatak başlığı, geniş depolama hacimli gardırop ve sakin tonlarda çağdaş yatak odası mimarisi.',
    image: '/images/elite-bedroom-user.jpg',
    dimensions: 'Karyola: 160×200 / 180×200 cm · Gardırop: 260 cm',
    fabricNote: 'MDF Lake Gövde · İthal Bukle Başlık',
    badge: 'YENİ KOLEKSİYON',
  },
  {
    id: 'aliss-yatak-odasi-modern',
    name: 'Alis’s Modern Yatak Odası',
    series: 'Yatak Odası',
    subtitle: 'Frenli Sürgülü Dolap & LED Aydınlatmalı Başlık',
    description:
      'İnegöl işçiliğiyle üretilen, sessiz ray mekanizmalı gardırop ve minimal şifonyer kombinasyonu.',
    image: '/images/yatak_odasi.png',
    dimensions: 'Özel ölçü gardırop & baza seçeneği',
    fabricNote: '1. Sınıf MDF & Silinebilir Kumaş',
  },
  {
    id: 'aliss-cocuk-genc-odasi',
    name: 'Alis’s Çocuk & Genç Odası',
    series: 'Çocuk & Genç Odası',
    subtitle: 'Çalışma Masalı, Kitaplıklı & Güvenli Modüler Takım',
    description:
      'Çocuk ve gençler için yuvarlatılmış güvenli köşeler, ergonomik çalışma masası, kitaplık ve geniş gardıroplu tam takım.',
    image: '/images/dugun_paketi.png',
    dimensions: 'Karyola: 100×200 / 120×200 cm · 3 Kapaklı Dolap',
    fabricNote: 'E1 Sertifikalı Antibakteriyel Malzeme',
    badge: 'ÇOCUK & GENÇ',
  },
  {
    id: 'aliss-tv-unitesi',
    name: 'Alis’s Mimari TV Ünitesi',
    series: 'Berjer & TV Ünitesi',
    subtitle: 'Ceviz Kaplama & Minimal Duvar Modüllü Salon Ünitesi',
    description:
      'Rio ve Oscar koltuk takımlarınızla tam uyumlu modern TV konsolu ve gizli kablo kanallı üst duvar modülü.',
    image: '/images/tv_unitesi.png',
    dimensions: 'Genişlik: 220 cm · Derinlik: 45 cm',
    fabricNote: 'Doğal Ahşap Kaplama & Mat Lake',
  },
  {
    id: 'aliss-imza-berjer',
    name: 'Alis’s İmza Berjer',
    series: 'Berjer & TV Ünitesi',
    subtitle: 'Döner / Masif Ayak Seçenekli Tekli Konfor Berjeri',
    description:
      'Salonunuza veya okuma köşenize karakter katan, 12 farklı kumaş ve ahşap/metal ayak seçeneğiyle kişiselleştirilebilir berjer.',
    image: '/images/limoon-berjer.jpg',
    dimensions: '84 × 86 × 82 cm',
    fabricNote: 'Pera Exclusive 12 Kumaş Kartelası',
  },
];

const SHOWROOM_PHOTOS = [
  { src: '/images/aliss/exterior.jpg', label: 'ALIS’S 4 Katlı İnegöl Showroom — Ertuğrul Gazi Cd. No:123' },
  { src: '/images/aliss/interior-1.jpg', label: 'Showroom İç Görünüm — Modern Koltuk & Köşe Katı' },
  { src: '/images/aliss/interior-4.jpg', label: 'ALIS’S İmza Koleksiyon Sergi Alanı' },
  { src: '/images/aliss/interior-2.jpg', label: 'Kumaş & Kartela Seçim Bölümü' },
  { src: '/images/aliss/interior-3.jpg', label: 'Berjer & Oturma Grubu Katı' },
];

const HERO_SLIDES = [
  {
    id: 'showroom',
    eyebrow: 'ERTUĞRUL GAZİ CD. NO:123 · İNEGÖL',
    titleLine1: 'Yaşam Alanlarının',
    titleAccent: 'İmzası.',
    desc: 'Google 5.0 ★ puanlı 4 katlı ALIS’S İnegöl showroomumuzda Rio, Paris ve Oscar koltuk & köşe koleksiyonlarımızı yerinde veya 360° 3D Canlı Stüdyoda deneyimleyin.',
    image: '/images/aliss/exterior.jpg',
    label: '4 Katlı Showroom',
    productIndex: 0,
  },
  {
    id: 'rio',
    eyebrow: '2027 İMZA KOLEKSİYON · İNEGÖL',
    titleLine1: 'Rio Corner,',
    titleAccent: 'Mimari Konfor.',
    desc: 'Kavisli doğal ceviz raf, entegre okuma lambası ve 12 gerçek kumaş seçeneğiyle 360° 3D Canlı Stüdyoda deneyimleyin.',
    image: '/images/aliss/rio-corner.jpg',
    label: 'Rio Corner',
    productIndex: 0,
  },
  {
    id: 'oscar',
    eyebrow: 'OSCAR KOLEKSİYONU · İMZA SERİ',
    titleLine1: 'Resmiyetten Uzak,',
    titleAccent: 'Güçlü Zarafet.',
    desc: 'Bordo deri sırt detayları ve yumuşak dokuma kumaşıyla çağdaş salonların odak noktası.',
    image: '/images/aliss/oscar-col.jpg',
    label: 'Oscar Koleksiyonu',
    productIndex: 2,
  },
  {
    id: 'paris',
    eyebrow: 'PARİS SERİSİ · ÖZEL TASARIM',
    titleLine1: 'Ceviz Sehpalı',
    titleAccent: 'Çağdaş Konfor.',
    desc: 'Entegre masif ceviz sehpa ve geniş oturumlu mimarisiyle kahvenizin yeri baştan belli.',
    image: '/images/aliss/paris-sofa.jpg',
    label: 'Paris Koltuk',
    productIndex: 1,
  },
];

interface AlissReel {
  shortcode: string;
  title: string;
  subtitle: string;
  tag: string;
  poster: string;
  url: string;
}

const ALISS_REELS: AlissReel[] = [
  {
    shortcode: 'DgH1g6Aifub',
    title: 'Rio Corner Yakından',
    subtitle: 'Dokulu döşeme, ahşap detaylar, açılır yapı ve tamamlayıcı berjer.',
    tag: 'RIO CORNER',
    poster: '/images/aliss/reel-5.jpg',
    url: 'https://www.instagram.com/reel/DgH1g6Aifub/',
  },
  {
    shortcode: 'DgYJvpLBIO1',
    title: 'Oskar — Bir Aliss Filmi',
    subtitle: 'Sürünün ardından. Atlar geçerken Oskar’ın açık renk silüeti beliriyor.',
    tag: 'ALISS FILM',
    poster: '/images/aliss/reel-3.jpg',
    url: 'https://www.instagram.com/reel/DgYJvpLBIO1/',
  },
  {
    shortcode: 'DgQJgvwCVdm',
    title: 'Tokyo — Bir Aliss Filmi',
    subtitle: 'Minimalist çizgiler ve sinematik atmosferle ALIS’S imzası.',
    tag: 'TOKYO FILM',
    poster: '/images/aliss/reel-4.jpg',
    url: 'https://www.instagram.com/reel/DgQJgvwCVdm/',
  },
  {
    shortcode: 'Dgj7yv5hN9R',
    title: 'Bordo Deri & Köşe',
    subtitle: 'Dokulu gri kumaş, bordo deri detaylar, ayarlanabilir başlık ve yan sehpa.',
    tag: 'KÖŞE SERİSİ',
    poster: '/images/aliss/reel-2.jpg',
    url: 'https://www.instagram.com/reel/Dgj7yv5hN9R/',
  },
  {
    shortcode: 'Dg_4KixRB-5',
    title: 'Kalkması Zor Konfor',
    subtitle: 'Bazı yerlerden kalkmak zor. Onun için bile. @alisskoltuk',
    tag: 'REELS · YENİ',
    poster: '/images/aliss/reel-1.jpg',
    url: 'https://www.instagram.com/reel/Dg_4KixRB-5/',
  },
];

const LEGAL_DOCS: Record<string, { title: string; subtitle: string; sections: { heading: string; body: string }[] }> = {
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    subtitle: '6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında Bilgilendirme',
    sections: [
      {
        heading: '1. Veri Sorumlusu',
        body: "ALIS'S KOLTUK (Mahmudiye Mah. Ertuğrul Gazi Cd. Burcu Sk. No:123, 16400 İnegöl / Bursa) olarak müşterilerimizin kişisel verilerinin gizliliğine ve güvenliğine en üst düzeyde özen göstermekteyiz.",
      },
      {
        heading: '2. Kişisel Verilerin İşlenme Amaçları',
        body: 'Ad-soyad, telefon numarası, teslimat adresi ve sipariş/ölçü tercihleriniz; özel ölçü üretim süreçlerinin yürütülmesi, sevkiyat ve kurulum planlaması, satış sonrası garanti desteği ve yasal yükümlülüklerin yerine getirilmesi amacıyla işlenmektedir.',
      },
      {
        heading: '3. Verilerin Aktarılması ve Haklarınız',
        body: 'Kişisel verileriniz yalnızca sevkiyat/lojistik iş ortakları ve kanunen yetkili kamu kurumları ile mevzuata uygun şekilde paylaşılabilir. KVKK m.11 kapsamındaki bilgi talep etme, düzeltme ve silme haklarınız için 0544 683 41 46 numaralı hattımızdan bize ulaşabilirsiniz.',
      },
    ],
  },
  gizlilik: {
    title: 'Gizlilik ve Güvenlik Politikası',
    subtitle: "ALIS'S KOLTUK Dijital Showroom Veri Güvenliği Taahhüdü",
    sections: [
      {
        heading: 'Veri Gizliliği',
        body: "Web sitemiz ve WhatsApp iletişim hattımız üzerinden paylaştığınız proje ölçüleri, kumaş tercihleri ve iletişim bilgileri üçüncü şahıslarla ticari amaçla kesinlikle paylaşılmaz.",
      },
      {
        heading: 'SSL ve Güvenli İletişim',
        body: 'Tüm sayfa trafiğimiz 256-bit SSL şifreleme ile korunmaktadır. Ödeme ve sipariş onay süreçleri doğrudan yetkili showroom danışmanlarımız tarafından teyit edilerek yürütülür.',
      },
    ],
  },
  cerez: {
    title: 'Çerez (Cookie) Politikası',
    subtitle: 'Web Sitesi Performans ve 3D Stüdyo Deneyim Çerezleri',
    sections: [
      {
        heading: 'Zorunlu ve Performans Çerezleri',
        body: 'Sitemizde yalnızca sayfa geçişlerinin hızlı çalışması, 3D Galeri Stüdyosu kumaş/renk önizlemelerinin akıcı yüklenmesi ve mobil uyumluluk için teknik çerezler kullanılmaktadır.',
      },
      {
        heading: 'Çerez Tercihleri',
        body: 'Tarayıcı ayarlarınızdan çerezleri dilediğiniz zaman kısıtlayabilir veya silebilirsiniz.',
      },
    ],
  },
  mesafeli: {
    title: 'Mesafeli Satış ve Özel Sipariş Koşulları',
    subtitle: '6502 Sayılı Tüketicinin Korunması Hakkında Kanun Çerçevesinde',
    sections: [
      {
        heading: 'Sipariş ve Üretim Süreci',
        body: "ALIS'S KOLTUK ürünleri İnegöl tesislerimizde seçtiğiniz kumaş, renk ve ölçüye göre kişiye özel olarak üretilmektedir. Ortalama üretim süresi modele göre 15–25 iş günüdür.",
      },
      {
        heading: 'Teslimat ve Kontrol',
        body: 'Ürünler tüm Türkiye’ye korumalı özel ambalajlı mobilya lojistiği ile sigortalı olarak sevk edilir ve teslim anında hasar kontrolü yapılarak teslim alınır.',
      },
    ],
  },
  garanti: {
    title: 'Garanti, İptal ve İade Koşulları',
    subtitle: "ALIS'S KOLTUK İnegöl Üretim Güvencesi",
    sections: [
      {
        heading: '2 Yıl Üretim & İskelet Garantisi',
        body: '1. sınıf fırınlanmış gürgen iskelet, yüksek yoğunluklu HR sünger ve mekanizma aksamları üretim hatalarına karşı 2 yıl garantilidir.',
      },
      {
        heading: 'İptal ve İade Esasları',
        body: 'Standart stok ürünlerinde 14 gün içinde iade hakkı mevcuttur. Müşterinin özel ölçü ve özel kumaş seçimiyle üretime alınan siparişlerde üretim başlamadan önce ücretsiz değişiklik/iptal yapılabilir.',
      },
    ],
  },
  teslimat: {
    title: 'Teslimat & Kurulum Bilgileri',
    subtitle: '81 İle Sigortalı Mobilya Lojistiği ve Kurulum Desteği',
    sections: [
      {
        heading: 'Türkiye Geneli Sevkiyat',
        body: 'İnegöl showroom ve üretim merkezimizden İstanbul, Ankara, İzmir, Bursa başta olmak üzere Türkiye’nin 81 iline özel mobilya nakliye araçlarıyla kapıya teslimat yapılmaktadır.',
      },
      {
        heading: 'Showroom Teslim & Kurulum',
        body: 'İnegöl, Bursa ve çevre illerde uzman ekibimiz tarafından ev içi kurulum ve yerleştirme hizmeti sunulmaktadır.',
      },
    ],
  },
  sss: {
    title: 'Sıkça Sorulan Sorular (SSS)',
    subtitle: 'Sipariş, Özel Ölçü, Kumaş ve Showroom Hakkında Merak Edilenler',
    sections: [
      {
        heading: 'Koltuk ve köşe modellerinde özel ölçü yaptırabilir miyim?',
        body: 'Evet. Rio Corner, Oscar ve Paris dahil tüm köşe ve koltuk takımlarımız salonunuzun duvar ölçülerine göre santimetrik olarak özel üretilebilmektedir.',
      },
      {
        heading: 'Kumaş ve renk seçeneklerini nasıl seçebilirim?',
        body: 'Sitemizdeki 3D Canlı Stüdyo bölümünden 12 farklı bukle, keten ve dokuma tonunu anında deneyebilir; ayrıca 4 katlı İnegöl showroomumuzda yüzlerce leke tutmaz silinebilir kartelayı birebir inceleyebilirsiniz.',
      },
      {
        heading: 'Showroom hangi gün ve saatlerde açık?',
        body: 'Mahmudiye, Ertuğrul Gazi Cd. No:123 İnegöl showroomumuz Pazartesi–Cumartesi 08:00–19:30, Pazar günleri ise 11:00–18:30 saatleri arasında açıktır.',
      },
      {
        heading: 'Türkiye’nin her yerine gönderim yapıyor musunuz?',
        body: 'Evet, tüm Türkiye’ye sigortalı özel mobilya taşımacılığı ile güvenli sevkiyat yapıyoruz. Detaylı nakliye bilgisi için 0544 683 41 46 numaralı WhatsApp hattımızdan anında bilgi alabilirsiniz.',
      },
    ],
  },
};

export default function AlissKoltukSite() {
  const [page, setPage] = useState<AlissPage>('home');
  const [catFilter, setCatFilter] = useState<string>('Tümü');
  const [heroIdx, setHeroIdx] = useState<number>(0);
  const [coverIdx, setCoverIdx] = useState<number>(0);
  const [detailProd, setDetailProd] = useState<AlissProduct | null>(null);
  const [activeReelIdx, setActiveReelIdx] = useState<number | null>(null);
  const [legalModalKey, setLegalModalKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text: "Merhaba! ALIS'S KOLTUK İnegöl Showroom Canlı Destek hattına hoş geldiniz. Rio, Paris, Oscar koltuk & köşe koleksiyonlarımız, özel ölçü veya fiyatlar hakkında aşağıdaki hızlı butonlardan seçebilir ya da doğrudan yazabilirsiniz.",
    },
  ]);
  const reelStripRef = useRef<HTMLDivElement | null>(null);

  const handleChatQuick = (label: string, reply: string) => {
    setChatMessages((prev) => [...prev, { from: 'user', text: label }, { from: 'bot', text: reply }]);
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;
    const low = q.toLowerCase();
    let reply =
      "Mesajınızı aldık! İnegöl showroom satış danışmanımız size anında özel fiyat ve ölçü bilgisi iletebilir. Hızlı dönüş için aşağıdaki WhatsApp butonundan doğrudan bağlanabilirsiniz (0544 683 41 46).";
    if (low.includes('fiyat') || low.includes('kampanya') || low.includes('ücret')) {
      reply =
        'Tüm modellerimiz kumaş ve ölçü seçiminize göre özel fiyatlandırılmaktadır. Rio Corner, Paris ve Oscar serilerinde güncel İnegöl fabrika showroom kampanyası için WhatsApp hattımızdan (0544 683 41 46) anında teklif alabilirsiniz.';
    } else if (low.includes('ölçü') || low.includes('kumaş') || low.includes('renk')) {
      reply =
        'Tüm koltuk ve köşe takımlarımız salonunuzun ölçüsüne göre santimetrik özel üretilir. 12+ ithal silinebilir bukle ve keten seçeneğini şimdi 3D Canlı Stüdyomuzda deneyebilirsiniz.';
    } else if (low.includes('teslimat') || low.includes('kargo') || low.includes('süre')) {
      reply =
        'Özel üretim süremiz modele göre 15–25 iş günüdür. İnegöl tesislerimizden Türkiye’nin 81 iline sigortalı özel mobilya nakliyesi ile kapıya teslimat yapıyoruz.';
    } else if (low.includes('adres') || low.includes('konum') || low.includes('showroom') || low.includes('saat')) {
      reply =
        '4 katlı showroomumuz Mahmudiye, Ertuğrul Gazi Cd. Burcu Sk. No:123, İnegöl / Bursa adresindedir. Pzt–Cmt 08:00–19:30, Pazar 11:00–18:30 saatleri arasında açığız.';
    }
    setChatMessages((prev) => [...prev, { from: 'user', text: q }, { from: 'bot', text: reply }]);
    setChatInput('');
  };

  const scrollToTopImmediate = () => {
    if (typeof window === 'undefined') return;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
  };

  useEffect(() => {
    scrollToTopImmediate();
  }, [page, detailProd]);

  const openProduct = (prod: AlissProduct) => {
    setDetailProd(prod);
    setPage('product');
    setMobileOpen(false);
    scrollToTopImmediate();
  };

  useEffect(() => {
    const t = setInterval(() => setCoverIdx((i) => (i + 1) % 5), 4200);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const h = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 5800);
    return () => clearInterval(h);
  }, []);

  const scrollReels = (dir: number) => {
    if (!reelStripRef.current) return;
    reelStripRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const go = (p: AlissPage) => {
    setPage(p);
    setMobileOpen(false);
    scrollToTopImmediate();
  };

  const openWA = (text: string) => {
    window.open(`https://wa.me/${ALISS_WA}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const filtered = catFilter === 'Tümü' ? ALISS_PRODUCTS : ALISS_PRODUCTS.filter((p) => p.series === catFilter);

  return (
    <div className="min-h-screen bg-white text-[#111111] selection:bg-stone-900 selection:text-white">
      {/* 0. EMRE WEB STUDIO OWNER PREVIEW BAR */}
      <div className="w-full bg-[#0D0D0D] text-stone-200 text-[11px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/images/aliss/logo.jpg" alt="ALIS'S" className="w-6 h-6 rounded-full object-cover border border-white/25" />
            <span className="truncate">
              <strong className="text-white">ALIS&apos;S KOLTUK</strong> (Ertuğrul Gazi Cd. No:123 İnegöl) için{' '}
              <strong className="text-[#E5CFA2]">EMRE WEB STUDIO</strong> özel canlı web &amp; 3D önizlemesi
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Link href="/vitrin" className="px-2.5 py-1 rounded-full border border-white/20 text-stone-300 hover:text-white text-[10.5px] font-semibold">
              ← Vitrin
            </Link>
            <a
              href={`https://wa.me/${EMRE_WA}?text=${encodeURIComponent(
                "Merhaba Emre Bey, ALIS'S KOLTUK için hazırladığınız özel web sitesi ve 3D Showroom demosunu inceledim. Detayları görüşmek istiyorum."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full bg-[#C5A46D] hover:bg-[#d8b87f] text-[#111111] text-[10.5px] font-extrabold whitespace-nowrap transition-colors"
            >
              Bu Siteyi 24 Saatte Devral →
            </a>
          </div>
        </div>
      </div>

      {/* 1. CLEAN LIMOON-STYLE MONOCHROME STOREFRONT HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <button type="button" onClick={() => go('home')} className="flex items-center gap-3 cursor-pointer text-left">
            <img src="/images/aliss/logo.jpg" alt="ALIS'S KOLTUK" className="w-11 h-11 rounded-full object-cover border border-stone-200 bg-black" />
            <div>
              <div className="text-lg sm:text-xl font-serif font-bold tracking-[0.22em] text-[#111111] leading-none">
                ALIS&apos;S<span className="text-[10px] align-top ml-0.5">®</span>
              </div>
              <div className="text-[9.5px] uppercase tracking-[0.22em] text-stone-500 mt-1">
                İnegöl · Koltuk &amp; Köşe
              </div>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1.5">
            {[
              { id: 'home', label: 'Ana Sayfa' },
              { id: 'collection', label: `Ürünler (${ALISS_PRODUCTS.length})` },
              { id: 'studio3d', label: '✨ 3D Canlı Stüdyo' },
              { id: 'showroom', label: 'İnegöl Showroom' },
              { id: 'contact', label: 'İletişim & Konum' },
            ].map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id as AlissPage)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active ? 'bg-[#111111] text-white' : 'text-stone-600 hover:text-[#111111] hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openWA("Merhaba ALIS'S KOLTUK, koltuk ve köşe koleksiyonunuz hakkında bilgi ve fiyat teklifi almak istiyorum.")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111111] hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <MessageCircle size={14} /> 0544 683 41 46
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full border border-stone-300 text-stone-900 cursor-pointer hover:bg-stone-100 transition-colors"
              aria-label="Menü"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Hamburger Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white shadow-2xl px-4 py-5 space-y-5 max-h-[80vh] overflow-y-auto">
            <div className="space-y-1.5">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-stone-400 px-1">Sayfalar</div>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { id: 'home', label: 'Ana Sayfa' },
                  { id: 'collection', label: `Ürünler (${ALISS_PRODUCTS.length})` },
                  { id: 'studio3d', label: '✨ 3D Canlı Stüdyo' },
                  { id: 'showroom', label: '4 Katlı İnegöl Showroom' },
                  { id: 'contact', label: 'İletişim & Canlı Harita' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id as AlissPage)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      page === item.id ? 'bg-[#111111] text-white' : 'bg-stone-50 text-stone-800 hover:bg-stone-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-100 pt-4">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-stone-400 px-1">Ürün Kategorileri</div>
              <div className="flex flex-wrap gap-1.5">
                {PRODUCT_CATEGORIES.filter((c) => c !== 'Tümü').map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => { setCatFilter(cat); go('collection'); }}
                    className="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-[#111111] hover:text-white text-[11px] font-bold text-stone-800 transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
              <button
                type="button"
                onClick={() => { setMobileOpen(false); setLegalModalKey('sss'); }}
                className="px-3 py-1.5 rounded-full border border-stone-200 text-[11px] font-bold text-stone-700 cursor-pointer"
              >
                Sıkça Sorulan Sorular
              </button>
              <button
                type="button"
                onClick={() => { setMobileOpen(false); setLegalModalKey('kvkk'); }}
                className="px-3 py-1.5 rounded-full border border-stone-200 text-[11px] font-bold text-stone-700 cursor-pointer"
              >
                KVKK &amp; Yasal
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openWA("Merhaba ALIS'S KOLTUK, ürünleriniz hakkında bilgi ve fiyat teklifi almak istiyorum.");
              }}
              className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle size={14} /> WhatsApp: 0544 683 41 46
            </button>
          </div>
        )}

        {/* Mobile Quick Page Tabs */}
        <div className="lg:hidden border-t border-stone-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto bg-stone-50/80">
          {[
            { id: 'home', label: 'Ana Sayfa' },
            { id: 'collection', label: 'Ürünler' },
            { id: 'studio3d', label: '✨ 3D Stüdyo' },
            { id: 'showroom', label: 'Showroom' },
            { id: 'contact', label: 'Konum & İletişim' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id as AlissPage)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                page === item.id ? 'bg-[#111111] text-white' : 'bg-white border border-stone-200 text-stone-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* =================================================================== */}
      {/* PAGE 1: ANA SAYFA (Rich, Full, Zero Empty Space!)                   */}
      {/* =================================================================== */}
      {page === 'home' && (
        <main className="space-y-16 pb-16">
          {/* 1A. FULL-BLEED CINEMATIC ARCHITECTURAL HERO (100% Edge-to-Edge Viewport!) */}
          <section className="relative w-full h-[84vh] min-h-[580px] max-h-[860px] overflow-hidden bg-[#0A0A0A] text-white">
            {/* Crossfading Full-Bleed Background Visuals with Subtle Slow Zoom */}
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === heroIdx;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                    isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.label}
                    className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                      isCurrent ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  {/* Editorial Cinema Vignette (Bottom & Left Contrast, Bright Center Showcase) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/35" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
                </div>
              );
            })}

            {/* Top Floating Architectural Status Pill */}
            <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-stone-100">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {HERO_SLIDES[heroIdx].eyebrow}
              </div>
              <div className="hidden sm:flex items-center gap-4 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] text-stone-200">
                <span className="font-semibold text-[#E5CFA2]">★ 5.0 Google</span>
                <span className="opacity-30">|</span>
                <span>4 Katlı Showroom</span>
                <span className="opacity-30">|</span>
                <span>360° 3D Stüdyo</span>
              </div>
            </div>

            {/* Bottom Hero Content + Right-Aligned Buttons & 4-Scene Thumbnail Filmstrip */}
            <div className="absolute inset-x-0 bottom-0 z-20 max-w-7xl mx-auto px-4 sm:px-10 pb-6 sm:pb-11 flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
              <div className="max-w-xl space-y-2.5 sm:space-y-4">
                <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-serif font-light tracking-tight leading-[1.04] drop-shadow-xl">
                  {HERO_SLIDES[heroIdx].titleLine1}{' '}
                  <span className="italic font-normal text-[#E5CFA2] block sm:inline">
                    {HERO_SLIDES[heroIdx].titleAccent}
                  </span>
                </h1>
                <p className="text-xs sm:text-sm lg:text-base text-stone-200/95 leading-relaxed max-w-lg drop-shadow line-clamp-2 sm:line-clamp-none">
                  {HERO_SLIDES[heroIdx].desc}
                </p>
              </div>

              {/* Right Column: Compact Single-Row Action Buttons + 4-Scene Thumbnail Strip */}
              <div className="flex flex-col items-stretch lg:items-end gap-3 w-full lg:w-auto">
                {/* Action Buttons — Sleek 3-Column Row on Mobile, Single Right-Aligned Row on Desktop */}
                <div className="grid grid-cols-3 lg:flex lg:flex-nowrap items-center gap-1.5 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={() => go('collection')}
                    className="px-2.5 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white hover:bg-[#E5CFA2] text-[#111111] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider cursor-pointer transition-all shadow-xl whitespace-nowrap text-center"
                  >
                    <span className="sm:hidden">Koleksiyon</span>
                    <span className="hidden sm:inline">Koleksiyonu Keşfet →</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="px-2.5 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
                  >
                    <Box size={13} className="flex-shrink-0" />
                    <span className="sm:hidden">3D Deneyim</span>
                    <span className="hidden sm:inline">3D Canlı Deneyim</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReelIdx(0)}
                    className="px-2.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/25 text-[#E5CFA2] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all whitespace-nowrap"
                  >
                    <Play size={11} fill="currentColor" className="flex-shrink-0" /> Reels İzle
                  </button>
                </div>

                {/* Interactive Full-Bleed Scene Switcher Thumbnails */}
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                  {HERO_SLIDES.map((s, idx) => {
                    const active = idx === heroIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        className={`group relative flex-shrink-0 w-[84px] sm:w-28 h-14 sm:h-[68px] rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                          active
                            ? 'border-[#E5CFA2] scale-[1.03] shadow-[0_0_22px_rgba(229,207,162,0.4)]'
                            : 'border-white/25 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={s.image} alt={s.label} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <span className="absolute bottom-1 left-1.5 right-1.5 text-[8.5px] sm:text-[9.5px] font-bold text-white truncate">
                          0{idx + 1} · {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Subtle Bottom Center Scroll Cue */}
            <div className="hidden lg:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-20 items-center gap-1 text-[10px] uppercase tracking-[0.24em] text-white/60 animate-bounce pointer-events-none">
              <ChevronDown size={14} />
            </div>
          </section>

          {/* 1B. Full-Home 6 Visual Product Category Quick-Cards */}
          <section className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {[
                { title: 'Koltuk Takımı', sub: 'Paris & Oscar', img: '/images/aliss/paris-sofa.jpg', action: () => { setCatFilter('Koltuk Takımı'); go('collection'); } },
                { title: 'Köşe Koltuk', sub: 'Rio & Oscar', img: '/images/aliss/rio-corner.jpg', action: () => { setCatFilter('Köşe Koltuk'); go('collection'); } },
                { title: 'Yemek Odası', sub: 'Masa & Konsol', img: '/images/yemek_odasi.png', action: () => { setCatFilter('Yemek Odası'); go('collection'); } },
                { title: 'Yatak Odası', sub: 'Elit & Modern', img: '/images/elite-bedroom-user.jpg', action: () => { setCatFilter('Yatak Odası'); go('collection'); } },
                { title: 'Çocuk & Genç', sub: 'Modüler Takım', img: '/images/dugun_paketi.png', action: () => { setCatFilter('Çocuk & Genç Odası'); go('collection'); } },
                { title: '3D Canlı Stüdyo', sub: '12 Kumaş & AR', img: '/images/aliss/oscar-sofa.jpg', action: () => go('studio3d') },
              ].map((c) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={c.action}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] text-left border border-stone-200 cursor-pointer shadow-sm hover:shadow-xl transition-all"
                >
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[9.5px] uppercase tracking-wider text-[#E5CFA2]">{c.sub}</div>
                    <div className="text-xs sm:text-sm font-serif font-bold mt-0.5">{c.title} →</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 1C. 5-Card Overlapping Vertical Coverflow Showcase (REAL Alis's Models!) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="text-center space-y-1.5">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-stone-500">
                THE SIGNATURE OF LIVING SPACES
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#111111]">
                ALIS&apos;S İmza Koleksiyonları
              </h2>
            </div>

            <div className="relative h-[400px] sm:h-[465px] flex items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={() => setCoverIdx((i) => (i - 1 + 5) % 5)}
                className="absolute left-2 sm:left-5 z-40 w-10 h-10 rounded-full bg-white/95 border border-stone-200 shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
              >
                <ChevronLeft size={20} />
              </button>

              {ALISS_PRODUCTS.slice(0, 5).map((prod, idx) => {
                let diff = idx - coverIdx;
                if (diff > 2.5) diff -= 5;
                if (diff < -2.5) diff += 5;
                const absDiff = Math.abs(diff);
                const translatePct = diff === 0 ? 0 : diff === -1 ? -62 : diff === 1 ? 62 : diff < 0 ? -112 : 112;
                const scale = diff === 0 ? 1 : absDiff === 1 ? 0.86 : 0.73;
                const opacity = diff === 0 ? 1 : absDiff === 1 ? 0.88 : 0.54;
                const zIndex = diff === 0 ? 30 : absDiff === 1 ? 20 : 10;

                return (
                  <div
                    key={prod.id}
                    onClick={() => (diff !== 0 ? setCoverIdx(idx) : openProduct(prod))}
                    className="absolute w-[235px] sm:w-[295px] h-[360px] sm:h-[430px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-out"
                    style={{
                      transform: `translate3d(${translatePct}%, 0, 0) scale(${scale})`,
                      opacity,
                      zIndex,
                      boxShadow: diff === 0 ? '0 28px 60px rgba(0,0,0,0.32)' : '0 14px 28px rgba(0,0,0,0.14)',
                    }}
                  >
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/10 to-black/80" />
                    <div className="absolute top-6 left-5 right-5 text-white space-y-1.5">
                      <div className="text-[9.5px] font-bold uppercase tracking-[0.26em] text-white/75">{prod.series}</div>
                      <h3 className="text-2xl sm:text-3xl font-serif font-light tracking-[0.1em] uppercase">{prod.name}</h3>
                      <p className="text-[11px] text-white/85 line-clamp-2">{prod.subtitle}</p>
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                      <span className="text-[11px] font-serif tracking-[0.24em] text-white/90">ALIS&apos;S®</span>
                      {diff === 0 && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); go('studio3d'); }}
                          className="px-3 py-1.5 rounded-full bg-white text-[#111111] text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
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
                onClick={() => setCoverIdx((i) => (i + 1) % 5)}
                className="absolute right-2 sm:right-5 z-40 w-10 h-10 rounded-full bg-white/95 border border-stone-200 shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </section>

          {/* 1D. Full Limoon-Style Product Grid Right on Homepage (All 8 Real Models!) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-4">
              <div>
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-stone-500">
                  ALIS&apos;S KOLTUK · GERÇEK KOLEKSİYON
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#111111] mt-0.5">
                  Koltuk &amp; Köşe Modellerimiz
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCatFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      catFilter === cat ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((prod) => (
                <article
                  key={prod.id}
                  className="group bg-white rounded-2xl border border-stone-200/90 hover:border-[#111111] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 cursor-pointer" onClick={() => openProduct(prod)}>
                      <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      {prod.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#111111] text-white text-[9px] font-extrabold uppercase tracking-wider">
                          {prod.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); go('studio3d'); }}
                        className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[#111111] text-[10px] font-extrabold inline-flex items-center gap-1 shadow-sm cursor-pointer hover:bg-[#111111] hover:text-white transition-colors"
                      >
                        <Box size={11} /> 3D
                      </button>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">{prod.series}</div>
                      <h3 onClick={() => openProduct(prod)} className="text-base font-serif font-bold text-[#111111] cursor-pointer hover:underline">
                        {prod.name}
                      </h3>
                      <p className="text-[11.5px] text-stone-600 line-clamp-2 leading-relaxed">{prod.subtitle}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openProduct(prod)}
                      className="flex-1 py-2 rounded-full border border-stone-300 hover:border-[#111111] text-[11px] font-bold text-stone-800 cursor-pointer"
                    >
                      İncele
                    </button>
                    <button
                      type="button"
                      onClick={() => openWA(`Merhaba ALIS'S KOLTUK, "${prod.name}" modeli için ölçü ve fiyat bilgisi almak istiyorum.`)}
                      className="flex-1 py-2 rounded-full bg-[#111111] hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer transition-colors"
                    >
                      Teklif Al
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 1D-2. INSTAGRAM REELS HORIZONTAL VIDEO BANNER (@alisskoltuk Real Films!) */}
          <section className="w-full bg-[#0A0A0A] text-white py-14 sm:py-16 border-y border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-[#E5CFA2]">
                    <Film size={13} /> @ALISSKOLTUK · INSTAGRAM REELS FİLMLERİ
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-serif font-light tracking-tight">
                    Hareket Halinde <span className="italic text-[#E5CFA2]">ALIS&apos;S Koleksiyonu</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400">
                    Instagram&apos;dan gerçek ürün filmlerimiz — yana kaydırın, tıklayıp anında sitede izleyin.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollReels(-1)}
                    aria-label="Önceki Reels"
                    className="w-10 h-10 rounded-full border border-white/20 hover:bg-white hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReels(1)}
                    aria-label="Sonraki Reels"
                    className="w-10 h-10 rounded-full border border-white/20 hover:bg-white hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <a
                    href="https://www.instagram.com/alisskoltuk/reels/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors"
                  >
                    <Instagram size={14} /> Tüm Reels&apos;ler
                  </a>
                </div>
              </div>

              {/* Horizontal Swipeable 9:16 Cinema Video Strip */}
              <div
                ref={reelStripRef}
                className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
                style={{ scrollbarWidth: 'none' }}
              >
                {ALISS_REELS.map((reel, idx) => (
                  <button
                    key={reel.shortcode}
                    type="button"
                    onClick={() => setActiveReelIdx(idx)}
                    className="group relative flex-shrink-0 snap-start w-[240px] sm:w-[275px] aspect-[9/15] rounded-[24px] overflow-hidden border border-white/15 hover:border-[#E5CFA2] bg-stone-900 text-left cursor-pointer transition-all duration-500 hover:-translate-y-1.5 shadow-2xl"
                  >
                    <img
                      src={reel.poster}
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/90" />

                    {/* Top Tag + Reels Pill */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[9.5px] font-extrabold uppercase tracking-[0.2em] text-[#E5CFA2]">
                        {reel.tag}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                        <Instagram size={13} />
                      </span>
                    </div>

                    {/* Center Glassmorphic Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/20 group-hover:bg-[#E5CFA2] backdrop-blur-md border border-white/40 group-hover:border-[#E5CFA2] flex items-center justify-center text-white group-hover:text-[#111111] shadow-[0_0_35px_rgba(0,0,0,0.55)] group-hover:scale-110 transition-all duration-300">
                        <Play size={26} fill="currentColor" className="ml-1" />
                      </div>
                    </div>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-4 left-4 right-4 space-y-1">
                      <div className="text-lg font-serif font-medium text-white leading-snug">{reel.title}</div>
                      <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed">{reel.subtitle}</p>
                      <div className="pt-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5CFA2] inline-flex items-center gap-1">
                        Videoyu Oynat <ArrowUpRight size={12} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 1E. Real 4-Story İnegöl Showroom Spotlight (Exterior + Interior Photos!) */}
          <section className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="rounded-[28px] bg-[#111111] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-[#E5CFA2]">
                  İNEGÖL MAĞAZA &amp; SHOWROOM
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-light leading-tight">
                  4 Katlı Showroomumuzda Koleksiyonumuzu Yerinde Deneyimleyin
                </h2>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  Ertuğrul Gazi Caddesi üzerindeki 4 katlı modern showroomumuzda Rio, Paris ve Oscar serilerinin tüm
                  kumaş kartelalarını inceleyebilir, salonunuza özel ölçü siparişi verebilirsiniz.
                </p>
                <div className="space-y-2 text-xs text-stone-300 pt-1">
                  <div className="flex items-center gap-2"><MapPin size={14} className="text-[#E5CFA2]" /> Mahmudiye, Ertuğrul Gazi Cd. No:123, İnegöl/Bursa</div>
                  <div className="flex items-center gap-2"><Clock size={14} className="text-[#E5CFA2]" /> Pzt–Cmt: 08:00–19:30 · Pazar: 11:00–18:30</div>
                  <div className="flex items-center gap-2"><Phone size={14} className="text-[#E5CFA2]" /> 0544 683 41 46 · 0533 164 44 71</div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => go('showroom')}
                    className="px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                  >
                    Showroom Fotoğrafları →
                  </button>
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    ✨ 3D Stüdyoyu Aç
                  </button>
                </div>
              </div>
              <div className="lg:col-span-7 grid grid-cols-2 gap-3">
                <img src="/images/aliss/exterior.jpg" alt="ALIS'S Showroom Dış Görünüm" className="rounded-2xl w-full h-56 sm:h-64 object-cover border border-white/15" />
                <div className="grid grid-rows-2 gap-3">
                  <img src="/images/aliss/interior-1.jpg" alt="ALIS'S Showroom İç Görünüm 1" className="rounded-2xl w-full h-[106px] sm:h-[122px] object-cover border border-white/15" />
                  <img src="/images/aliss/interior-4.jpg" alt="ALIS'S Showroom İç Görünüm 2" className="rounded-2xl w-full h-[106px] sm:h-[122px] object-cover border border-white/15" />
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* =================================================================== */}
      {/* PAGE 2: KOLEKSİYON SAYFASI (Dedicated Full Catalog Page)            */}
      {/* =================================================================== */}
      {page === 'collection' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-stone-500">
                ALIS&apos;S KOLTUK · TÜM ÜRÜN KATEGORİLERİ
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#111111] mt-1">
                Ürünler &amp; Koleksiyonlar ({filtered.length})
              </h1>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border cursor-pointer ${
                    catFilter === cat ? 'bg-[#111111] text-white border-[#111111]' : 'bg-white text-stone-600 border-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((prod) => (
              <div key={prod.id} className="group rounded-[26px] border border-stone-200 overflow-hidden bg-white hover:shadow-2xl transition-all flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => openProduct(prod)}>
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111111] text-white text-[10px] font-extrabold uppercase tracking-wider">
                      {prod.series}
                    </span>
                  </div>
                  <div className="p-6 space-y-2.5">
                    <h2 className="text-2xl font-serif font-medium text-[#111111]">{prod.name}</h2>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{prod.description}</p>
                    <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-stone-600">
                      <span className="px-3 py-1 rounded-full bg-stone-100 font-semibold">📐 {prod.dimensions}</span>
                      <span className="px-3 py-1 rounded-full bg-stone-100 font-semibold">🧵 {prod.fabricNote}</span>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="flex-1 py-3 px-4 rounded-full bg-[#111111] hover:bg-stone-800 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Box size={14} /> 3D &amp; Kumaş Dene
                  </button>
                  <button
                    type="button"
                    onClick={() => openWA(`Merhaba ALIS'S KOLTUK, "${prod.name}" modeli için fiyat ve özel ölçü bilgisi alabilir miyim?`)}
                    className="flex-1 py-3 px-4 rounded-full border border-stone-300 hover:border-emerald-600 hover:text-emerald-700 text-stone-900 text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle size={14} /> WhatsApp Teklif Al
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* =================================================================== */}
      {/* PAGE 3: LIMOON-GRADE BEYAZ GALERİ 3D STÜDYO                         */}
      {/* =================================================================== */}
      {page === 'studio3d' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-stone-500">
                ALIS&apos;S KOLTUK · BEYAZ GALERİ 3D STÜDYO
              </div>
              <h1 className="text-2xl sm:text-4xl font-serif font-medium text-[#111111] mt-1">
                Canlı 3D Kumaş, Ahşap &amp; Mermer Konfigüratörü
              </h1>
            </div>
            <button
              type="button"
              onClick={() => go('collection')}
              className="px-4 py-2 rounded-full border border-stone-300 hover:border-[#111111] text-xs font-bold cursor-pointer"
            >
              ← Koleksiyona Dön
            </button>
          </div>
          <Gallery3DStudio theme={ALISS_THEME_FOR_3D} />
        </main>
      )}

      {/* =================================================================== */}
      {/* PAGE 4: İNEGÖL SHOWROOM (REAL EXTERIOR + 4 INTERIOR PHOTOS)         */}
      {/* =================================================================== */}
      {page === 'showroom' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-stone-500">
              MAHMUDİYE · ERTUĞRUL GAZİ CAD. NO:123
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#111111]">
              ALIS&apos;S 4 Katlı İnegöl Showroom
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              İnegöl’ün merkezinde, Ertuğrul Gazi Caddesi üzerindeki 4 katlı showroomumuzda tüm koltuk ve köşe
              koleksiyonlarımızı yakından inceleyebilir, kumaş ve ayak seçeneklerini birebir görebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SHOWROOM_PHOTOS.map((ph, idx) => (
              <div
                key={ph.src}
                className={`rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <img src={ph.src} alt={ph.label} className={`w-full object-cover ${idx === 0 ? 'h-80 sm:h-96' : 'h-64 sm:h-72'}`} />
                <div className="p-3.5 text-xs font-semibold text-stone-700">{ph.label}</div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* =================================================================== */}
      {/* PAGE 5: İLETİŞİM SAYFASI                                            */}
      {/* =================================================================== */}
      {page === 'contact' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-8 py-12 space-y-8">
          <div className="rounded-[28px] border border-stone-200 bg-stone-50 p-7 sm:p-10 space-y-6">
            <div className="flex items-center gap-4">
              <img src="/images/aliss/logo.jpg" alt="ALIS'S" className="w-16 h-16 rounded-full object-cover border border-stone-300 bg-black" />
              <div>
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-stone-500">İLETİŞİM &amp; SHOWROOM</div>
                <h1 className="text-3xl font-serif font-medium text-[#111111]">ALIS&apos;S KOLTUK</h1>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-1.5">
                <div className="text-[10.5px] font-extrabold uppercase tracking-widest text-stone-400">Showroom Adresi</div>
                <div className="text-sm font-bold text-[#111111]">Mahmudiye, Ertuğrul Gazi Cd. Burcu Sk. No:123</div>
                <div className="text-xs text-stone-600">16400 İnegöl / Bursa</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200 space-y-1.5">
                <div className="text-[10.5px] font-extrabold uppercase tracking-widest text-stone-400">Telefon &amp; WhatsApp</div>
                <div className="text-sm font-bold text-[#111111]">0544 683 41 46 · 0533 164 44 71</div>
                <div className="text-xs text-stone-600">Pzt–Cmt 08:00–19:30 | Pazar 11:00–18:30</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openWA("Merhaba ALIS'S KOLTUK, showroom ziyareti ve koleksiyon hakkında bilgi almak istiyorum.")}
                className="px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle size={15} /> WhatsApp&apos;tan Hemen Yazın
              </button>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Alis%27s+Modern+Koltuk+Ertugrul+Gazi+Cd+No+123+Inegol+Bursa"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-[#111111] hover:bg-stone-800 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <MapPin size={15} /> Google Haritalar&apos;da Yol Tarifi Al →
              </a>
              <a
                href="https://instagram.com/alisskoltuk"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-stone-300 hover:border-[#111111] text-[#111111] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <Instagram size={15} /> @alisskoltuk
              </a>
            </div>
          </div>

          {/* LIVE INTERACTIVE GOOGLE MAPS LOCATION */}
          <div className="rounded-[28px] overflow-hidden border border-stone-200 bg-white shadow-lg">
            <div className="px-6 py-4 bg-[#111111] text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <MapPin size={16} className="text-[#E5CFA2]" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em]">CANLI SHOWROOM KONUMU</div>
                  <div className="text-[11px] text-stone-300">Mahmudiye, Ertuğrul Gazi Cd. Burcu Sk. No:123, 16400 İnegöl / Bursa</div>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Alis%27s+Modern+Koltuk+Ertugrul+Gazi+Cd+No+123+Inegol+Bursa"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#E5CFA2] text-[#111111] text-[11px] font-extrabold inline-flex items-center gap-1"
              >
                Haritada Aç <ArrowUpRight size={13} />
              </a>
            </div>
            <iframe
              title="ALIS'S KOLTUK İnegöl Showroom Harita"
              src="https://maps.google.com/maps?q=Alis%27s%20Modern%20Koltuk%2C%20Ertu%C4%9Frul%20Gazi%20Cd.%20No%3A123%2C%20%C4%B0neg%C3%B6l%2C%20Bursa&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[380px] sm:h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </main>
      )}

      {/* =================================================================== */}
      {/* PAGE 6: DEDICATED FULL PRODUCT DETAIL PAGE + BENZER ÜRÜNLER         */}
      {/* =================================================================== */}
      {page === 'product' && detailProd && (() => {
        const sameSeries = ALISS_PRODUCTS.filter((p) => p.id !== detailProd.id && p.series === detailProd.series);
        const others = ALISS_PRODUCTS.filter((p) => p.id !== detailProd.id && p.series !== detailProd.series);
        const similarProducts = [...sameSeries, ...others].slice(0, 4);

        return (
          <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-14">
            {/* Breadcrumb & Back */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <button type="button" onClick={() => go('home')} className="hover:text-[#111111] cursor-pointer">
                  Ana Sayfa
                </button>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => { setCatFilter(detailProd.series); go('collection'); }}
                  className="hover:text-[#111111] cursor-pointer"
                >
                  {detailProd.series}
                </button>
                <span>/</span>
                <span className="font-bold text-[#111111]">{detailProd.name}</span>
              </div>
              <button
                type="button"
                onClick={() => go('collection')}
                className="px-4 py-1.5 rounded-full border border-stone-300 hover:border-[#111111] text-xs font-bold text-stone-800 cursor-pointer"
              >
                ← Tüm Ürünlere Dön
              </button>
            </div>

            {/* 2-Column Flagship Product Showcase */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left: High-Res Visual + Trust Badges */}
              <div className="lg:col-span-7 space-y-4">
                <div className="relative rounded-[28px] overflow-hidden border border-stone-200 bg-stone-100 aspect-[4/3] shadow-xl">
                  <img
                    src={detailProd.image}
                    alt={detailProd.name}
                    className="w-full h-full object-cover"
                  />
                  {detailProd.badge && (
                    <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#111111] text-[#E5CFA2] text-[10px] font-extrabold uppercase tracking-[0.2em]">
                      {detailProd.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="absolute bottom-4 right-4 px-4 py-2.5 rounded-full bg-white/95 hover:bg-[#111111] text-[#111111] hover:text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 shadow-lg cursor-pointer transition-colors"
                  >
                    <Box size={15} /> 360° 3D Canlı Stüdyoda Dene
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-center space-y-1">
                    <ShieldCheck size={18} className="mx-auto text-[#111111]" />
                    <div className="text-[11px] font-bold text-[#111111]">2 Yıl Garanti</div>
                    <div className="text-[10px] text-stone-500">1. Sınıf Gürgen İskelet</div>
                  </div>
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-center space-y-1">
                    <Layers size={18} className="mx-auto text-[#111111]" />
                    <div className="text-[11px] font-bold text-[#111111]">Özel Ölçü &amp; Renk</div>
                    <div className="text-[10px] text-stone-500">12+ İthal Kumaş</div>
                  </div>
                  <div className="rounded-2xl border border-stone-200 bg-stone-50 p-3.5 text-center space-y-1">
                    <Truck size={18} className="mx-auto text-[#111111]" />
                    <div className="text-[11px] font-bold text-[#111111]">81 İl Teslimat</div>
                    <div className="text-[10px] text-stone-500">Sigortalı Lojistik</div>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Info, Full Technical Specs & Actions */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-[10px] font-extrabold uppercase tracking-[0.22em] text-stone-600">
                    ALIS&apos;S KOLTUK · {detailProd.series}
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#111111] leading-tight">
                    {detailProd.name}
                  </h1>
                  <p className="text-sm font-medium text-stone-500">{detailProd.subtitle}</p>
                </div>

                <p className="text-sm text-stone-700 leading-relaxed">
                  {detailProd.description}
                </p>

                {/* Technical Specs Table */}
                <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
                  <div className="px-4 py-3 bg-stone-50 border-b border-stone-200 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                    Ürün Teknik Özellikleri
                  </div>
                  <div className="divide-y divide-stone-100 text-xs">
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-stone-500 font-medium">Ölçüler</span>
                      <span className="font-bold text-[#111111] text-right">{detailProd.dimensions}</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-stone-500 font-medium">Kumaş &amp; Malzeme</span>
                      <span className="font-bold text-[#111111] text-right">{detailProd.fabricNote}</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-stone-500 font-medium">İskelet Yapısı</span>
                      <span className="font-bold text-[#111111] text-right">Fırınlanmış 1. Sınıf Gürgen</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-stone-500 font-medium">Oturum Konforu</span>
                      <span className="font-bold text-[#111111] text-right">35 DNS HR Yüksek Yoğunluklu Sünger</span>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <span className="text-stone-500 font-medium">Üretim &amp; Teslimat</span>
                      <span className="font-bold text-emerald-700 text-right">İnegöl Özel Üretim · 15–25 İş Günü</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="w-full py-3.5 px-6 rounded-full bg-[#111111] hover:bg-stone-800 text-white text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-lg"
                  >
                    <Box size={15} /> 3D Galeri Stüdyosunda Kumaş &amp; Renk Dene
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openWA(
                        `Merhaba ALIS'S KOLTUK, "${detailProd.name}" (${detailProd.series}) modeli için güncel fiyat, ölçü ve kumaş seçenekleri hakkında bilgi almak istiyorum.`
                      )
                    }
                    className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-lg"
                  >
                    <MessageCircle size={15} /> WhatsApp&apos;tan Fiyat &amp; Özel Ölçü Teklifi Al
                  </button>
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="w-full py-3 px-6 rounded-full border border-stone-300 hover:border-[#111111] text-stone-800 text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <MapPin size={14} /> İnegöl Showroom&apos;da Yerinde Gör (Canlı Harita)
                  </button>
                </div>
              </div>
            </section>

            {/* BENZER ÜRÜNLER SECTION */}
            <section className="space-y-6 pt-8 border-t border-stone-200">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="text-[10.5px] font-extrabold uppercase tracking-[0.24em] text-stone-500">
                    BUNLARI DA BEĞENEBİLİRSİNİZ
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-medium text-[#111111] mt-0.5">
                    Benzer &amp; Tamamlayıcı Ürünler
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => { setCatFilter('Tümü'); go('collection'); }}
                  className="text-xs font-bold text-[#111111] hover:underline cursor-pointer"
                >
                  Tüm Koleksiyonu Gör →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {similarProducts.map((sim) => (
                  <article
                    key={sim.id}
                    onClick={() => openProduct(sim)}
                    className="group bg-white rounded-2xl border border-stone-200 hover:border-[#111111] overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                        <img
                          src={sim.image}
                          alt={sim.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        {sim.badge && (
                          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#111111] text-white text-[9px] font-extrabold uppercase tracking-wider">
                            {sim.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">{sim.series}</div>
                        <h3 className="text-base font-serif font-bold text-[#111111] group-hover:underline">{sim.name}</h3>
                        <p className="text-[11.5px] text-stone-600 line-clamp-2">{sim.subtitle}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#111111]">
                        Ürünü İncele <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </main>
        );
      })()}

      {/* INSTAGRAM REELS CINEMA VIDEO PLAYER MODAL */}
      {activeReelIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveReelIdx(null)}
        >
          <div
            className="relative bg-[#111111] border border-white/15 rounded-[26px] max-w-md w-full overflow-hidden shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img src="/images/aliss/logo.jpg" alt="ALIS'S" className="w-7 h-7 rounded-full object-cover border border-white/25" />
                <div className="truncate">
                  <div className="text-xs font-bold text-white truncate">{ALISS_REELS[activeReelIdx].title}</div>
                  <div className="text-[10px] text-[#E5CFA2]">@alisskoltuk · Instagram Reels</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveReelIdx((activeReelIdx - 1 + ALISS_REELS.length) % ALISS_REELS.length)}
                  className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                  aria-label="Önceki"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReelIdx((activeReelIdx + 1) % ALISS_REELS.length)}
                  className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                  aria-label="Sonraki"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveReelIdx(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                  aria-label="Kapat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="w-full h-[540px] sm:h-[600px] bg-black">
              <iframe
                key={ALISS_REELS[activeReelIdx].shortcode}
                src={`https://www.instagram.com/reel/${ALISS_REELS[activeReelIdx].shortcode}/embed/`}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title={ALISS_REELS[activeReelIdx].title}
              />
            </div>

            <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between gap-2 bg-[#0D0D0D]">
              <a
                href={ALISS_REELS[activeReelIdx].url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-full border border-white/20 hover:bg-white/10 text-[11px] font-bold inline-flex items-center gap-1.5"
              >
                <Instagram size={13} /> Instagram&apos;da Aç
              </a>
              <button
                type="button"
                onClick={() =>
                  openWA(
                    `Merhaba ALIS'S KOLTUK, Instagram Reels videonuzdaki "${ALISS_REELS[activeReelIdx].title}" modeli hakkında bilgi ve fiyat almak istiyorum.`
                  )
                }
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle size={13} /> Bu Model İçin Yaz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KVKK / YASAL METİNLER & SSS MODAL */}
      {legalModalKey && LEGAL_DOCS[legalModalKey] && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModalKey(null)}
        >
          <div
            className="bg-white rounded-[26px] max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#111111] text-white flex items-start justify-between gap-4">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E5CFA2]">
                  ALIS&apos;S KOLTUK · KURUMSAL &amp; YASAL
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-medium mt-0.5">
                  {LEGAL_DOCS[legalModalKey].title}
                </h2>
                <p className="text-[11.5px] text-stone-300 mt-1">{LEGAL_DOCS[legalModalKey].subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLegalModalKey(null)}
                className="p-2 rounded-full hover:bg-white/15 text-white cursor-pointer"
                aria-label="Kapat"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5">
              {LEGAL_DOCS[legalModalKey].sections.map((sec) => (
                <div key={sec.heading} className="space-y-1.5 border-b border-stone-100 pb-4 last:border-b-0 last:pb-0">
                  <h3 className="text-sm font-bold text-[#111111]">{sec.heading}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
            <div className="px-6 py-4 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-stone-500">ALIS&apos;S KOLTUK · İnegöl / Bursa</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openWA(`Merhaba ALIS'S KOLTUK, "${LEGAL_DOCS[legalModalKey].title}" hakkında bilgi almak istiyorum.`)}
                  className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                >
                  <MessageCircle size={13} /> Danışmana Sor
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModalKey(null)}
                  className="px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL 4-COLUMN CORPORATE FOOTER MENU (Products, Support/SSS, KVKK/Legal, Contact) */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] text-stone-400 pt-14 pb-8 px-4 sm:px-8 text-xs">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Brand & Showroom */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="/images/aliss/logo.jpg" alt="ALIS'S" className="w-11 h-11 rounded-full object-cover border border-white/25 bg-black" />
                <div>
                  <div className="text-base font-serif font-bold tracking-[0.22em] text-white">ALIS&apos;S®</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#E5CFA2]">Yaşam Alanlarının İmzası</div>
                </div>
              </div>
              <p className="text-xs text-stone-400 leading-relaxed">
                İnegöl Ertuğrul Gazi Caddesi üzerindeki 4 katlı showroomumuzda koltuk, köşe, yemek, yatak ve çocuk odası koleksiyonlarımızla hizmetinizdeyiz.
              </p>
              <div className="space-y-1.5 text-[11.5px] text-stone-300">
                <div className="flex items-start gap-2"><MapPin size={13} className="text-[#E5CFA2] mt-0.5 flex-shrink-0" /> Mahmudiye, Ertuğrul Gazi Cd. Burcu Sk. No:123, İnegöl / Bursa</div>
                <div className="flex items-center gap-2"><Phone size={13} className="text-[#E5CFA2] flex-shrink-0" /> 0544 683 41 46 · 0533 164 44 71</div>
                <div className="flex items-center gap-2"><Clock size={13} className="text-[#E5CFA2] flex-shrink-0" /> Pzt–Cmt: 08:00–19:30 · Paz: 11:00–18:30</div>
              </div>
            </div>

            {/* Column 2: Ürünler Menüsü */}
            <div className="space-y-3.5">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white border-b border-white/10 pb-2">
                Ürünler
              </h3>
              <ul className="space-y-2 text-xs">
                {[
                  { label: 'Koltuk Takımları', cat: 'Koltuk Takımı' },
                  { label: 'Köşe Koltuklar', cat: 'Köşe Koltuk' },
                  { label: 'Yemek Odası Takımları', cat: 'Yemek Odası' },
                  { label: 'Yatak Odası Takımları', cat: 'Yatak Odası' },
                  { label: 'Çocuk & Genç Odası', cat: 'Çocuk & Genç Odası' },
                  { label: 'Berjer & TV Ünitesi', cat: 'Berjer & TV Ünitesi' },
                ].map((item) => (
                  <li key={item.cat}>
                    <button
                      type="button"
                      onClick={() => { setCatFilter(item.cat); go('collection'); }}
                      className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => go('studio3d')}
                    className="text-[#E5CFA2] hover:underline font-semibold cursor-pointer text-left"
                  >
                    ✨ 3D Canlı Kumaş Stüdyosu
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Kurumsal & Soru-Cevap */}
            <div className="space-y-3.5">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white border-b border-white/10 pb-2">
                Kurumsal &amp; Destek
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => go('showroom')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer">
                    4 Katlı İnegöl Showroom
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('sss')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer">
                    Sıkça Sorulan Sorular (SSS)
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('teslimat')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer">
                    Teslimat &amp; Kurulum Bilgileri
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('garanti')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer">
                    Garanti &amp; İade Koşulları
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => go('contact')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer">
                    İletişim &amp; Canlı Harita
                  </button>
                </li>
                <li>
                  <a href="https://instagram.com/alisskoltuk" target="_blank" rel="noopener noreferrer" className="hover:text-[#E5CFA2] transition-colors inline-flex items-center gap-1.5">
                    <Instagram size={12} /> Instagram (@alisskoltuk)
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: KVKK & Yasal Metinler */}
            <div className="space-y-3.5">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white border-b border-white/10 pb-2">
                KVKK &amp; Yasal
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <button type="button" onClick={() => setLegalModalKey('kvkk')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left">
                    KVKK Aydınlatma Metni
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('gizlilik')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left">
                    Gizlilik ve Güvenlik Politikası
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('cerez')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left">
                    Çerez (Cookie) Politikası
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('mesafeli')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left">
                    Mesafeli Satış &amp; Sipariş Koşulları
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalModalKey('garanti')} className="hover:text-[#E5CFA2] transition-colors cursor-pointer text-left">
                    İptal ve İade Politikası
                  </button>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => openWA("Merhaba ALIS'S KOLTUK, ürünleriniz hakkında bilgi almak istiyorum.")}
                className="mt-2 w-full py-2.5 px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <MessageCircle size={13} /> WhatsApp Destek Hattı
              </button>
            </div>
          </div>

          {/* Bottom Legal & Agency Credit Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500">
            <div>© 2026 ALIS&apos;S KOLTUK — Tüm Hakları Saklıdır.</div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => setLegalModalKey('kvkk')} className="hover:text-white cursor-pointer">KVKK</button>
              <span>·</span>
              <button type="button" onClick={() => setLegalModalKey('gizlilik')} className="hover:text-white cursor-pointer">Gizlilik</button>
              <span>·</span>
              <button type="button" onClick={() => setLegalModalKey('sss')} className="hover:text-white cursor-pointer">SSS</button>
              <span>·</span>
              <span className="text-[#E5CFA2] font-semibold">Tasarım &amp; 3D: EMRE WEB STUDIO</span>
            </div>
          </div>
        </div>
      </footer>
      {/* FLOATING RIGHT-SIDE WHATSAPP & INTERACTIVE CANLI DESTEK DOCK */}
      <div className="fixed right-4 sm:right-6 bottom-5 z-40 flex flex-col items-end gap-2.5">
        {/* Interactive Canlı Destek Panel */}
        {chatOpen && (
          <div className="w-[330px] sm:w-[365px] max-w-[calc(100vw-2rem)] rounded-[24px] overflow-hidden bg-white border border-stone-200 shadow-[0_24px_65px_rgba(0,0,0,0.32)] flex flex-col">
            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-[#0D0D0D] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative flex-shrink-0">
                  <img src="/images/aliss/logo.jpg" alt="ALIS'S" className="w-9 h-9 rounded-full object-cover border border-white/25 bg-black" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0D0D0D]" />
                </div>
                <div className="truncate">
                  <div className="text-xs font-extrabold tracking-wider text-white truncate">ALIS&apos;S Canlı Destek</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">● Çevrimiçi · İnegöl Showroom</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/15 text-stone-300 hover:text-white cursor-pointer"
                aria-label="Canlı Desteği Kapat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-3.5 space-y-2.5 max-h-[250px] overflow-y-auto bg-stone-50">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[11.5px] leading-relaxed shadow-sm ${
                      msg.from === 'user'
                        ? 'bg-[#111111] text-white rounded-br-sm'
                        : 'bg-white text-stone-800 border border-stone-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Buttons Inside Canlı Destek */}
            <div className="px-3.5 py-2.5 bg-white border-t border-stone-100 space-y-2">
              <div className="text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-stone-400">Hızlı İşlemler</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    handleChatQuick(
                      '💰 Fiyat & Kampanya',
                      'Rio Corner, Paris ve Oscar serilerimizde güncel İnegöl showroom fiyat teklifi için beğendiğiniz modeli yazın veya tek tıkla WhatsApp danışmanımıza bağlanın (0544 683 41 46).'
                    )
                  }
                  className="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-[#111111] hover:text-white text-[10.5px] font-bold text-stone-800 text-left transition-colors cursor-pointer"
                >
                  💰 Fiyat &amp; Kampanya
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleChatQuick(
                      '📐 Özel Ölçü & Kumaş',
                      'Tüm köşe ve koltuk modellerimizi salonunuzun duvar ölçüsüne göre santimetrik özel üretiyoruz. 12+ silinebilir ithal bukle & keten kartelamız mevcuttur.'
                    )
                  }
                  className="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-[#111111] hover:text-white text-[10.5px] font-bold text-stone-800 text-left transition-colors cursor-pointer"
                >
                  📐 Özel Ölçü &amp; Kumaş
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChatOpen(false);
                    go('studio3d');
                  }}
                  className="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-[#111111] hover:text-white text-[10.5px] font-bold text-stone-800 text-left transition-colors cursor-pointer"
                >
                  ✨ 3D Canlı Stüdyo
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleChatQuick(
                      '🚚 Teslimat & Garanti',
                      'Türkiye’nin 81 iline sigortalı mobilya nakliyesi ile 15–25 iş gününde teslimat yapıyoruz. Tüm ürünlerimiz 2 yıl İnegöl üretim garantilidir.'
                    )
                  }
                  className="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-[#111111] hover:text-white text-[10.5px] font-bold text-stone-800 text-left transition-colors cursor-pointer"
                >
                  🚚 Teslimat &amp; Garanti
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChatOpen(false);
                    go('contact');
                  }}
                  className="px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-[#111111] hover:text-white text-[10.5px] font-bold text-stone-800 text-left transition-colors cursor-pointer"
                >
                  📍 Showroom Haritası
                </button>
                <button
                  type="button"
                  onClick={() => openWA("Merhaba ALIS'S KOLTUK, canlı destek üzerinden yazıyorum. Modelleriniz ve fiyatlar hakkında bilgi almak istiyorum.")}
                  className="px-2.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 text-[10.5px] font-extrabold text-left transition-colors cursor-pointer"
                >
                  💬 WhatsApp&apos;a Geç
                </button>
              </div>
            </div>

            {/* Live Message Input */}
            <form onSubmit={handleChatSend} className="p-2.5 bg-stone-50 border-t border-stone-200 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Sorunuzu yazın (fiyat, ölçü, kumaş)..."
                className="flex-1 px-3 py-2 rounded-full bg-white border border-stone-300 focus:border-[#111111] focus:outline-none text-xs text-stone-900"
              />
              <button
                type="submit"
                aria-label="Gönder"
                className="w-9 h-9 rounded-full bg-[#111111] hover:bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}

        {/* Stacked Floating Buttons: WhatsApp + Canlı Destek */}
        <div className="flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => openWA("Merhaba ALIS'S KOLTUK, web siteniz üzerinden ulaşıyorum. Bilgi ve fiyat teklifi almak istiyorum.")}
            className="group inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-[0_10px_28px_rgba(16,185,129,0.45)] cursor-pointer transition-all hover:scale-105"
            aria-label="WhatsApp İletişim"
          >
            <MessageCircle size={17} />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setChatOpen((o) => !o)}
            className="group relative inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#111111] hover:bg-stone-800 text-white border border-[#E5CFA2]/40 text-xs font-extrabold shadow-[0_12px_32px_rgba(0,0,0,0.42)] cursor-pointer transition-all hover:scale-105"
            aria-label="Canlı Destek"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Headphones size={16} className="text-[#E5CFA2]" />
            <span>Canlı Destek</span>
          </button>
        </div>
      </div>
    </div>
  );
}
