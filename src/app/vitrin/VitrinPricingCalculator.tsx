'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Calculator,
  Sparkles,
  Layers,
  Globe,
  ShieldCheck,
  Building2,
} from 'lucide-react';

const WA_PHONE = '905314602597';

type Mode = 'full' | 'only3d';

const BASE_PACKAGES = [
  {
    id: 'standart',
    name: 'Standart Paket',
    subtitle: 'Modern Mağaza & Tam Yönetim',
    price: 17500,
    includedSets: 0,
    tag: 'BAŞLANGIÇ',
  },
  {
    id: 'detayli',
    name: 'Özel Paket (Pro)',
    subtitle: '3 Takım 3D + B2B + E-Ticaret',
    price: 24900,
    includedSets: 3,
    tag: 'EN ÇOK TERCİH EDİLEN',
  },
  {
    id: 'vip',
    name: 'Kurumsal & İhracat VIP',
    subtitle: 'Global Showroom + 10 Takım 3D',
    price: 37500,
    includedSets: 10,
    tag: 'AVRUPA & BÜYÜK ÜRETİCİ',
  },
];

// Progressive (marginal) tiered calculator so total ALWAYS increases strictly as quantity increases
function calcProgressiveCost(count: number, brackets: { limit: number; rate: number }[]): number {
  let remaining = Math.max(0, count);
  let prevLimit = 0;
  let sum = 0;
  for (const b of brackets) {
    if (remaining <= 0) break;
    const span = b.limit === Infinity ? remaining : Math.min(remaining, b.limit - prevLimit);
    sum += span * b.rate;
    remaining -= span;
    prevLimit = b.limit;
  }
  return sum;
}

const SET_TIERS = [
  { limit: 2, rate: 2000 },
  { limit: 9, rate: 1800 },
  { limit: 24, rate: 1600 },
  { limit: Infinity, rate: 1500 },
];

const BASIC_TIERS = [
  { limit: 9, rate: 750 },
  { limit: 19, rate: 700 },
  { limit: 49, rate: 650 },
  { limit: Infinity, rate: 600 },
];

const DETAIL_TIERS = [
  { limit: 9, rate: 1000 },
  { limit: 24, rate: 850 },
  { limit: 49, rate: 750 },
  { limit: Infinity, rate: 650 },
];

export default function VitrinPricingCalculator() {
  const [mode, setMode] = useState<Mode>('full');
  const [pkgId, setPkgId] = useState<string>('detayli');
  const [extraSets, setExtraSets] = useState<number>(0);
  const [only3dSetup, setOnly3dSetup] = useState<boolean>(true);
  const [only3dCount, setOnly3dCount] = useState<number>(3);
  const [unitType, setUnitType] = useState<'set' | 'basic' | 'detail'>('detail');
  const [addB2B, setAddB2B] = useState<boolean>(false);
  const [addMultiLang, setAddMultiLang] = useState<boolean>(false);
  const [addWpLicense, setAddWpLicense] = useState<boolean>(false);

  const selectedPkg = BASE_PACKAGES.find((p) => p.id === pkgId) || BASE_PACKAGES[1];

  let total = 0;
  let summaryLines: string[] = [];

  if (mode === 'full') {
    total = selectedPkg.price;
    summaryLines.push(`${selectedPkg.name} (${selectedPkg.price.toLocaleString('tr-TR')} ₺)`);
    summaryLines.push('1 Yıl .com Domain + Hızlı Bulut Hosting & SSL (Dahil)');
    if (extraSets > 0) {
      const extCost = calcProgressiveCost(extraSets, SET_TIERS);
      const avgRate = Math.round(extCost / extraSets);
      total += extCost;
      summaryLines.push(
        `+${extraSets} Ek Tam Takım 3D (kademeli ort. ${avgRate.toLocaleString('tr-TR')} ₺/takım = ${extCost.toLocaleString('tr-TR')} ₺)`
      );
    }
    if (addB2B && pkgId === 'standart') {
      total += 3500;
      summaryLines.push('B2B Bayi Fiyat Modülü (+3.500 ₺)');
    }
    if (addMultiLang && pkgId !== 'vip') {
      total += 4500;
      summaryLines.push('Çok Dilli İhracat TR/EN/DE (+4.500 ₺)');
    }
    if (addWpLicense) {
      total += 3000;
      summaryLines.push('Resmi Lisanslı WoodMart Altyapı (+3.000 ₺)');
    }
  } else {
    if (only3dSetup) {
      total += 15000;
      summaryLines.push('Mevcut Siteye 3D & 1:1 AR Sistem Kurulumu + 3 Model Bizden Hediye (15.000 ₺)');
    }
    const chargeableCount = only3dSetup ? Math.max(0, only3dCount - 3) : only3dCount;
    if (chargeableCount > 0) {
      if (unitType === 'set') {
        const cost = calcProgressiveCost(chargeableCount, SET_TIERS);
        const avgRate = Math.round(cost / chargeableCount);
        total += cost;
        summaryLines.push(`+${chargeableCount} Ek Tam Takım 3D & AR (kademeli ort. ${avgRate.toLocaleString('tr-TR')} ₺/takım = ${cost.toLocaleString('tr-TR')} ₺)`);
      } else if (unitType === 'basic') {
        const cost = calcProgressiveCost(chargeableCount, BASIC_TIERS);
        const avgRate = Math.round(cost / chargeableCount);
        total += cost;
        summaryLines.push(`+${chargeableCount} Ek Basit/Orta Parça 3D (kademeli ort. ${avgRate.toLocaleString('tr-TR')} ₺/parça = ${cost.toLocaleString('tr-TR')} ₺)`);
      } else {
        const cost = calcProgressiveCost(chargeableCount, DETAIL_TIERS);
        const avgRate = Math.round(cost / chargeableCount);
        total += cost;
        summaryLines.push(`+${chargeableCount} Ek Detaylı Parça 3D (kademeli ort. ${avgRate.toLocaleString('tr-TR')} ₺/parça = ${cost.toLocaleString('tr-TR')} ₺)`);
      }
    }
  }

  const ikas3YearCost = 83983 * 3; // 251.949 ₺
  const savings = Math.max(0, ikas3YearCost - total);

  const waText = encodeURIComponent(
    `Merhaba Emre Bey, EMRE WEB STUDIO vitrininden paket hesapladım:\n• Seçim: ${summaryLines.join(
      ' + '
    )}\n• Tahmini Toplam: ${total.toLocaleString('tr-TR')} ₺\nMarkamız için detaylı görüşmek istiyorum.`
  );

  return (
    <div className="bg-white border border-stone-200/90 rounded-[28px] p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-amber-700 mb-1">
            <Calculator size={13} /> İNTERAKTİF PAKET &amp; FİYAT HESAPLAYICI
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
            İhtiyacına Göre Paketini Oluştur, Anında Net Bütçeni Gör
          </h3>
        </div>

        <div className="inline-flex p-1 rounded-full bg-[#F5F3EE] border border-stone-200">
          <button
            type="button"
            onClick={() => setMode('full')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'full' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Anahtar Teslim Site + 3D
          </button>
          <button
            type="button"
            onClick={() => setMode('only3d')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              mode === 'only3d' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Sadece Parça Başı 3D / AR
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 pt-6 items-start">
        <div className="lg:col-span-7 space-y-5">
          {mode === 'full' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {BASE_PACKAGES.map((p) => {
                  const active = pkgId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPkgId(p.id)}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        active
                          ? 'border-stone-900 bg-[#FAF8F4] ring-1 ring-stone-900'
                          : 'border-stone-200 bg-white hover:border-stone-400'
                      }`}
                    >
                      <span className="inline-block text-[9px] font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full mb-2">
                        {p.tag}
                      </span>
                      <div className="font-bold text-sm text-stone-900">{p.name}</div>
                      <div className="text-[11px] text-stone-500 mt-0.5">{p.subtitle}</div>
                      <div className="text-lg font-extrabold text-stone-900 mt-2.5">
                        {p.price.toLocaleString('tr-TR')} ₺
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAF9F7] border border-stone-200/80 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-800">
                    Pakete Ek Tam Takım 3D Modelleme (2.000 ₺ / Takım)
                  </span>
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-100/80 px-2.5 py-0.5 rounded-full">
                    {extraSets} Takım
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={extraSets}
                  onChange={(e) => setExtraSets(Number(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-stone-500">
                  <span>0 (Paketteki dahil)</span>
                  <span>Kademeli indirim: 3-9 takım 1.800 ₺ · 10+ takım 1.600 ₺</span>
                  <span>30 Takım</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {pkgId === 'standart' && (
                  <label className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer hover:border-stone-400 text-xs">
                    <input
                      type="checkbox"
                      checked={addB2B}
                      onChange={(e) => setAddB2B(e.target.checked)}
                      className="accent-stone-900"
                    />
                    <span className="font-semibold text-stone-800">B2B Bayi Fiyat Modülü (+3.500 ₺)</span>
                  </label>
                )}
                {pkgId !== 'vip' && (
                  <label className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer hover:border-stone-400 text-xs">
                    <input
                      type="checkbox"
                      checked={addMultiLang}
                      onChange={(e) => setAddMultiLang(e.target.checked)}
                      className="accent-stone-900"
                    />
                    <span className="font-semibold text-stone-800">TR / EN / DE İhracat Desteği (+4.500 ₺)</span>
                  </label>
                )}
                <label className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-200 bg-white cursor-pointer hover:border-stone-400 text-xs">
                  <input
                    type="checkbox"
                    checked={addWpLicense}
                    onChange={(e) => setAddWpLicense(e.target.checked)}
                    className="accent-stone-900"
                  />
                  <span className="font-semibold text-stone-800">Resmi Lisanslı WoodMart Altyapı (+3.000 ₺)</span>
                </label>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <label className="flex items-start gap-3 p-4 rounded-2xl border-2 border-[#C5A46D] bg-[#FAF8F4] cursor-pointer">
                <input
                  type="checkbox"
                  checked={only3dSetup}
                  onChange={(e) => setOnly3dSetup(e.target.checked)}
                  className="accent-stone-900 mt-1"
                />
                <div className="text-xs">
                  <div className="font-extrabold text-stone-900">
                    Mevcut Siteye 3D &amp; 1:1 WebAR Sistem Kurulumu — 15.000 ₺
                  </div>
                  <div className="text-[11px] text-stone-600 mt-0.5">
                    3D Stüdyo, canlı renk kartelası &amp; Odanda Gör kurulumu + <strong>ilk 3 adet 3D model bizden hediye!</strong> (Halihazırda 3D stüdyonuz kuruluysa tiki kaldırıp sadece ek parça hesaplayabilirsiniz.)
                  </div>
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setUnitType('basic')}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    unitType === 'basic'
                      ? 'border-stone-900 bg-[#FAF8F4] ring-1 ring-stone-900'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-stone-900">Basit / Orta Parça</div>
                  <div className="text-lg font-extrabold text-amber-800 mt-1">750 ₺ / parça</div>
                  <div className="text-[10.5px] text-stone-500 mt-1">Sehpa, masa, berjer, konsol</div>
                </button>
                <button
                  type="button"
                  onClick={() => setUnitType('detail')}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    unitType === 'detail'
                      ? 'border-stone-900 bg-[#FAF8F4] ring-1 ring-stone-900'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-stone-900">Detaylı / Kıvrımlı</div>
                  <div className="text-lg font-extrabold text-amber-800 mt-1">1.000 ₺ / parça</div>
                  <div className="text-[10.5px] text-stone-500 mt-1">Koltuk, köşe, gardırop</div>
                </button>
                <button
                  type="button"
                  onClick={() => setUnitType('set')}
                  className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                    unitType === 'set'
                      ? 'border-stone-900 bg-[#FAF8F4] ring-1 ring-stone-900'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-stone-900">Tam Oda Takımı</div>
                  <div className="text-lg font-extrabold text-amber-800 mt-1">2.000 ₺ / takım</div>
                  <div className="text-[10.5px] text-stone-500 mt-1">10 takımda 1.600 ₺/takım</div>
                </button>
              </div>

              <div className="bg-[#FAF9F7] border border-stone-200/80 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-800">
                    {unitType === 'set' ? 'Toplam Oda Takımı Sayısı' : 'Toplam Parça Sayısı'}
                  </span>
                  <span className="text-xs font-extrabold text-stone-900 bg-amber-100 px-3 py-0.5 rounded-full">
                    {only3dCount} {unitType === 'set' ? 'Takım' : 'Parça'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={60}
                  step={1}
                  value={only3dCount}
                  onChange={(e) => setOnly3dCount(Number(e.target.value))}
                  className="w-full accent-stone-900 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-stone-500">
                  <span>1</span>
                  <span>3+ • 10+ • 50+ Toplu Katalog İndirimi</span>
                  <span>60</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5 bg-[#161514] text-white rounded-[22px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5CFA2]">
              EMRE WEB STUDIO TEKLİF ÖZETİ
            </span>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300">
              Tek Seferlik
            </span>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-serif font-bold text-white">
              {total.toLocaleString('tr-TR')} ₺
            </div>
            <div className="text-[11px] text-stone-400 mt-1">
              Yıllık yazılım kirası yok · Satış komisyonu %0 · Kod mülkiyeti sizin
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-stone-300 border-t border-white/10 pt-3">
            {summaryLines.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#C5A46D] flex-shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#C5A46D] flex-shrink-0 mt-0.5" />
              <span>AR Dosya Barındırma (GLB + iOS Quick Look): 0 ₺ / Ay</span>
            </li>
          </ul>

          {mode === 'full' && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-[11px] text-stone-300">
              Hazır SaaS platformlarda (ikas Scale: 83.983 ₺/yıl) 3 yıllık kira maliyeti{' '}
              <strong className="text-white">251.949 ₺</strong> tutarken bu paketle 3 yılda yaklaşık{' '}
              <strong className="text-emerald-300">{savings.toLocaleString('tr-TR')} ₺</strong> cebinizde kalır.
            </div>
          )}

          <a
            href={`https://wa.me/${WA_PHONE}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-xl bg-[#C5A46D] hover:bg-[#d8b77e] text-[#161514] text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle size={15} /> Bu Paketi WhatsApp&apos;tan İste
          </a>
        </div>
      </div>
    </div>
  );
}
