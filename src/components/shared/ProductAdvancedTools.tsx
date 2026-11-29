"use client";

import React, { useState, useMemo, useEffect } from 'react';
import {
  Layers,
  DoorOpen,
  Plus,
  Minus,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MessageCircle,
  Ruler,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ProductDimensionItem {
  piece: string;
  size: string;
}

export interface ProductAdvancedToolsProps {
  productName: string;
  category: string;
  basePrice: number;
  dimensions: ProductDimensionItem[];
  brandName?: string;
  whatsappPhone?: string;
  isDark?: boolean;
  accentHex?: string;
  accentTextHex?: string;
  bgSurface?: string;
  borderClass?: string;
  formatMoney?: (val: number) => string;
  onConfigChange?: (configuredPrice: number, configSummary: string) => void;
}

const LEG_OPTIONS = [
  { id: 'gold', label: 'Gold Metal', delta: 0 },
  { id: 'siyah', label: 'Mat Siyah Metal', delta: 0 },
  { id: 'ceviz', label: 'Masif Ceviz', delta: 1800 },
  { id: 'mese', label: 'Doğal Meşe', delta: 1500 },
];

function parsePrimaryDimensions(dimensions: ProductDimensionItem[], category: string) {
  let maxWidth = 220;
  let maxDepth = 95;
  let maxHeight = 82;

  for (const d of dimensions || []) {
    const nums = d.size.match(/\d+/g)?.map(Number) || [];
    if (nums.length >= 2) {
      const sorted = [...nums].sort((a, b) => b - a);
      if (sorted[0] > maxWidth) maxWidth = sorted[0];
      if (nums[1] && nums[1] > 40 && nums[1] < 240) maxDepth = Math.max(maxDepth, Math.min(nums[1], 115));
      if (nums[2] && nums[2] > 40) maxHeight = Math.max(maxHeight, Math.min(nums[2], 220));
    }
  }

  const catLower = (category || '').toLowerCase();
  const isModularDemount = catLower.includes('yatak') || catLower.includes('yemek') || catLower.includes('dolap');
  return {
    width: maxWidth,
    depth: maxDepth,
    height: maxHeight,
    minPassWidth: isModularDemount ? 68 : Math.min(Math.max(maxDepth - 12, 74), 92),
    minElevatorDepth: isModularDemount ? 115 : Math.min(Math.max(maxWidth - 45, 130), 210),
    isModularDemount,
  };
}

export default function ProductAdvancedTools({
  productName,
  category,
  basePrice,
  dimensions,
  brandName = 'İnegöl Mobilya',
  whatsappPhone = '905077567887',
  isDark = false,
  accentHex = '#c5a059',
  accentTextHex = '#111111',
  bgSurface,
  borderClass,
  formatMoney,
  onConfigChange,
}: ProductAdvancedToolsProps) {
  const [activeTool, setActiveTool] = useState<'modules' | 'door'>('modules');

  const catLower = (category || '').toLowerCase();
  const mode: 'sofa' | 'dining' | 'bedroom' = catLower.includes('yemek')
    ? 'dining'
    : catLower.includes('yatak')
      ? 'bedroom'
      : 'sofa';

  // Module state — Sofa
  const [sofa3Count, setSofa3Count] = useState(2);
  const [sofa2Count, setSofa2Count] = useState(0);
  const [berjerCount, setBerjerCount] = useState(1);
  const [coffeeTable, setCoffeeTable] = useState(false);
  const [orientation, setOrientation] = useState<'Standart Takım' | 'Sağ Köşe' | 'Sol Köşe'>('Standart Takım');
  const [legOption, setLegOption] = useState(LEG_OPTIONS[0].id);

  // Module state — Dining
  const [tableType, setTableType] = useState<'sabit' | 'acilir'>('acilir');
  const [chairCount, setChairCount] = useState<4 | 6 | 8>(6);
  const [includeConsole, setIncludeConsole] = useState(true);
  const [includeTvUnit, setIncludeTvUnit] = useState(false);

  // Module state — Bedroom
  const [wardrobeType, setWardrobeType] = useState<'5-kapak' | '6-kapak' | 'surgulu'>('6-kapak');
  const [bedSize, setBedSize] = useState<'160x200' | '180x200'>('160x200');
  const [includeDresser, setIncludeDresser] = useState(true);

  // Door & Elevator state
  const [doorWidth, setDoorWidth] = useState(86);
  const [hallwayWidth, setHallwayWidth] = useState(115);
  const [elevatorDepth, setElevatorDepth] = useState(145);
  const [hasElevator, setHasElevator] = useState(true);

  const money = (v: number) =>
    formatMoney ? formatMoney(v) : `₺${Math.round(v).toLocaleString('tr-TR')}`;

  const configResult = useMemo(() => {
    const legDelta = LEG_OPTIONS.find((l) => l.id === legOption)?.delta || 0;
    const legLabel = LEG_OPTIONS.find((l) => l.id === legOption)?.label || 'Gold Metal';

    if (mode === 'sofa') {
      const unit3 = Math.round(basePrice * 0.36);
      const unit2 = Math.round(basePrice * 0.28);
      const unitBerjer = Math.round(basePrice * 0.16);
      const unitTable = 6900;
      const cornerDelta = orientation === 'Standart Takım' ? 0 : 4500;
      const rawPrice =
        sofa3Count * unit3 +
        sofa2Count * unit2 +
        berjerCount * unitBerjer +
        (coffeeTable ? unitTable : 0) +
        cornerDelta +
        legDelta;
      const finalPrice = Math.max(Math.round(basePrice * 0.45), rawPrice);
      const totalWidthCm =
        orientation !== 'Standart Takım'
          ? 310 + berjerCount * 85
          : sofa3Count * 225 + sofa2Count * 175 + berjerCount * 85;
      const parts: string[] = [];
      if (sofa3Count > 0) parts.push(`${sofa3Count}× 3'lü Koltuk`);
      if (sofa2Count > 0) parts.push(`${sofa2Count}× 2'li Koltuk`);
      if (berjerCount > 0) parts.push(`${berjerCount}× Berjer`);
      if (coffeeTable) parts.push('Orta Sehpa');
      return {
        price: finalPrice,
        widthCm: totalWidthCm,
        summary: `${parts.join(' + ')} • ${orientation} • ${legLabel}`,
      };
    }

    if (mode === 'dining') {
      const tableDelta = tableType === 'acilir' ? 0 : -4200;
      const chairDelta = (chairCount - 6) * 2850;
      const consoleDelta = includeConsole ? 0 : -14500;
      const tvDelta = includeTvUnit ? 13900 : 0;
      const finalPrice = Math.max(
        Math.round(basePrice * 0.5),
        basePrice + tableDelta + chairDelta + consoleDelta + tvDelta + legDelta
      );
      const widthCm = (tableType === 'acilir' ? 220 : 180) + (includeConsole ? 195 : 0);
      const summary = `${tableType === 'acilir' ? 'Açılır Masa (220 cm)' : 'Sabit Masa (180 cm)'} + ${chairCount} Sandalye${includeConsole ? ' + Konsol' : ''}${includeTvUnit ? ' + TV Ünitesi' : ''} • ${legLabel}`;
      return { price: finalPrice, widthCm, summary };
    }

    const wardrobeDelta = wardrobeType === '5-kapak' ? -5500 : wardrobeType === 'surgulu' ? 6800 : 0;
    const bedDelta = bedSize === '180x200' ? 4900 : 0;
    const dresserDelta = includeDresser ? 0 : -8200;
    const finalPrice = Math.max(
      Math.round(basePrice * 0.55),
      basePrice + wardrobeDelta + bedDelta + dresserDelta
    );
    const widthCm = wardrobeType === '5-kapak' ? 205 : wardrobeType === 'surgulu' ? 260 : 240;
    const summary = `${wardrobeType === '5-kapak' ? '5 Kapaklı (205 cm)' : wardrobeType === 'surgulu' ? 'Sürgülü (260 cm)' : '6 Kapaklı (240 cm)'} + ${bedSize} Karyola & Baza${includeDresser ? ' + Şifonyer & 2 Komodin' : ''}`;
    return { price: finalPrice, widthCm, summary };
  }, [
    mode,
    basePrice,
    sofa3Count,
    sofa2Count,
    berjerCount,
    coffeeTable,
    orientation,
    legOption,
    tableType,
    chairCount,
    includeConsole,
    includeTvUnit,
    wardrobeType,
    bedSize,
    includeDresser,
  ]);

  useEffect(() => {
    onConfigChange?.(configResult.price, configResult.summary);
  }, [configResult.price, configResult.summary, onConfigChange]);

  const parsedDims = useMemo(() => parsePrimaryDimensions(dimensions, category), [dimensions, category]);

  const passVerdict = useMemo(() => {
    const doorOk = doorWidth >= parsedDims.minPassWidth;
    const hallOk = hallwayWidth >= parsedDims.minPassWidth + 18;
    const elevOk = !hasElevator ? true : elevatorDepth >= parsedDims.minElevatorDepth;

    if (doorOk && hallOk && elevOk) {
      return {
        status: 'ok' as const,
        title: 'Sorunsuz Geçer — Evinize Uygun',
        detail: parsedDims.isModularDemount
          ? 'Modüler demonte paketleme ile kapı, koridor ve asansörden rahatlıkla taşınabilir.'
          : `Kapı genişliğiniz (${doorWidth} cm) ve geçiş ölçünüz (${hallwayWidth} cm) takımın ana gövdesi için uygundur.`,
      };
    }
    if (doorWidth >= parsedDims.minPassWidth - 8 && hallwayWidth >= parsedDims.minPassWidth + 4) {
      return {
        status: 'warn' as const,
        title: 'Dar Geçiş — Ayak/Kol Demonte Taşıma Önerilir',
        detail: !elevOk
          ? `Asansör derinliği (${elevatorDepth} cm) koltuk boyu için dar olabilir; merdiven boşluğundan veya demonte ayaklarla geçiş önerilir.`
          : 'Kapı veya koridor dönüşü sınırda. Sipariş notunda demonte ayak/kol seçeneğini belirtmeniz yeterlidir.',
      };
    }
    return {
      status: 'fail' as const,
      title: 'Standart Geçiş Dar — Özel Demonte Üretim Gerekir',
      detail: `Girdiğiniz ölçüler (${doorWidth} cm kapı / ${hallwayWidth} cm koridor) tek parça gövde için dar. Fabrikamızda demonte/iki parça iskelet opsiyonu hakkında WhatsApp'tan bilgi alabilirsiniz.`,
    };
  }, [doorWidth, hallwayWidth, elevatorDepth, hasElevator, parsedDims]);

  const sendDoorWhatsApp = () => {
    const msg = `Merhaba ${brandName},\n"${productName}" için ölçü geçiş kontrolü yaptım.\nKapı: ${doorWidth} cm • Koridor: ${hallwayWidth} cm • ${hasElevator ? `Asansör: ${elevatorDepth} cm` : 'Asansör Yok'}\nDemonte / modüler taşıma seçeneği hakkında bilgi alabilir miyim?`;
    window.open(`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const surfaceBg = bgSurface || (isDark ? 'rgba(255,255,255,0.04)' : '#F7F5F0');
  const borderCls = borderClass || (isDark ? 'border-white/10' : 'border-stone-200');
  const mutedCls = isDark ? 'text-neutral-400' : 'text-stone-500';

  return (
    <div className={cn('rounded-2xl border p-3.5 sm:p-4 space-y-3.5', borderCls)} style={{ backgroundColor: surfaceBg }}>
      {/* Tool Switcher Tabs */}
      <div className="grid grid-cols-2 gap-1.5">
        {[
          { id: 'modules' as const, label: 'Modül & Fiyat Hesapla', icon: <Layers size={13} /> },
          { id: 'door' as const, label: 'Kapıdan Geçer mi?', icon: <DoorOpen size={13} /> },
        ].map((tab) => {
          const active = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTool(tab.id)}
              className={cn(
                'py-2 px-3 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer',
                active ? 'border-transparent shadow-sm' : borderCls
              )}
              style={active ? { backgroundColor: accentHex, color: accentTextHex } : { opacity: 0.85 }}
            >
              {tab.icon}
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MODULAR CONFIGURATOR */}
      {activeTool === 'modules' && (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}>
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color: accentHex }}>
                Canlı Modül Konfigüratörü
              </div>
              <div className={cn('text-[11px]', mutedCls)}>Parça ekle/çıkar — fiyat ve genişlik anında güncellenir</div>
            </div>
            <div className="text-right">
              <div className="text-base font-black" style={{ color: isDark ? accentHex : undefined }}>
                {money(configResult.price)}
              </div>
              <div className={cn('text-[10px] font-semibold', mutedCls)}>
                Toplam Genişlik: ~{configResult.widthCm} cm
              </div>
            </div>
          </div>

          {mode === 'sofa' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "3'lü Koltuk", count: sofa3Count, set: setSofa3Count, min: 0, max: 3 },
                  { label: "2'li Koltuk", count: sofa2Count, set: setSofa2Count, min: 0, max: 2 },
                  { label: 'Tekli Berjer', count: berjerCount, set: setBerjerCount, min: 0, max: 4 },
                ].map((m) => (
                  <div key={m.label} className={cn('rounded-xl border p-2 text-center space-y-1.5', borderCls)}>
                    <div className="text-[11px] font-bold">{m.label}</div>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => m.set(Math.max(m.min, m.count - 1))}
                        className={cn('w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer', borderCls)}
                      >
                        <Minus size={11} />
                      </button>
                      <span className="font-black w-4 text-center">{m.count}</span>
                      <button
                        type="button"
                        onClick={() => m.set(Math.min(m.max, m.count + 1))}
                        className={cn('w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer', borderCls)}
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['Standart Takım', 'Sağ Köşe', 'Sol Köşe'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setOrientation(opt)}
                    className={cn('px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer', borderCls)}
                    style={orientation === opt ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                  >
                    {opt}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCoffeeTable(!coffeeTable)}
                  className={cn('px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer ml-auto', borderCls)}
                  style={coffeeTable ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                >
                  {coffeeTable ? '✓ Orta Sehpa Dahil' : '+ Orta Sehpa Ekle'}
                </button>
              </div>
            </div>
          )}

          {mode === 'dining' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'sabit' as const, label: 'Sabit Masa (180 cm)' },
                  { id: 'acilir' as const, label: 'Açılır Masa (220 cm)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTableType(opt.id)}
                    className={cn('py-2 px-2.5 rounded-xl border text-[11px] font-bold cursor-pointer', borderCls)}
                    style={tableType === opt.id ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={cn('text-[11px] font-semibold mr-1', mutedCls)}>Sandalye:</span>
                {([4, 6, 8] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setChairCount(cnt)}
                    className={cn('px-3 py-1 rounded-lg border text-[11px] font-bold cursor-pointer', borderCls)}
                    style={chairCount === cnt ? { backgroundColor: accentHex, color: accentTextHex, borderColor: accentHex } : undefined}
                  >
                    {cnt} Adet
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIncludeConsole(!includeConsole)}
                  className={cn('px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer', borderCls)}
                  style={includeConsole ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                >
                  {includeConsole ? '✓ Aynalı Konsol' : '+ Konsol'}
                </button>
                <button
                  type="button"
                  onClick={() => setIncludeTvUnit(!includeTvUnit)}
                  className={cn('px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer', borderCls)}
                  style={includeTvUnit ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                >
                  {includeTvUnit ? '✓ TV Ünitesi' : '+ TV Ünitesi'}
                </button>
              </div>
            </div>
          )}

          {mode === 'bedroom' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: '5-kapak' as const, label: '5 Kapaklı (205 cm)' },
                  { id: '6-kapak' as const, label: '6 Kapaklı (240 cm)' },
                  { id: 'surgulu' as const, label: 'Sürgülü (260 cm)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWardrobeType(opt.id)}
                    className={cn('py-2 px-2 rounded-xl border text-[10px] font-bold cursor-pointer', borderCls)}
                    style={wardrobeType === opt.id ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['160x200', '180x200'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setBedSize(sz)}
                    className={cn('px-3 py-1 rounded-lg border text-[11px] font-bold cursor-pointer', borderCls)}
                    style={bedSize === sz ? { backgroundColor: accentHex, color: accentTextHex, borderColor: accentHex } : undefined}
                  >
                    Yatak {sz} cm
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setIncludeDresser(!includeDresser)}
                  className={cn('px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer ml-auto', borderCls)}
                  style={includeDresser ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                >
                  {includeDresser ? '✓ Şifonyer & 2 Komodin' : '+ Şifonyer Ekle'}
                </button>
              </div>
            </div>
          )}

          {mode !== 'bedroom' && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className={cn('text-[10px] font-bold uppercase tracking-wider mr-1', mutedCls)}>Ayak:</span>
              {LEG_OPTIONS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLegOption(l.id)}
                  className={cn('px-2.5 py-1 rounded-lg border text-[10px] font-semibold cursor-pointer', borderCls)}
                  style={legOption === l.id ? { borderColor: accentHex, backgroundColor: `${accentHex}22` } : undefined}
                >
                  {l.label}
                </button>
              ))}
            </div>
          )}

          <div className={cn('rounded-xl p-2.5 text-[11px] border', borderCls)}>
            <span className={mutedCls}>Seçili Kombin: </span>
            <span className="font-semibold">{configResult.summary}</span>
          </div>
        </div>
      )}

      {/* TAB 2: DOOR & ELEVATOR DIMENSION CHECKER */}
      {activeTool === 'door' && (
        <div className="space-y-3 text-xs">
          <div className={cn('rounded-xl border p-3 flex flex-wrap items-center justify-between gap-3', borderCls)}>
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${accentHex}22`, color: accentHex }}
              >
                <Ruler size={16} />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color: accentHex }}>
                  Görsel Ölçü Özeti
                </div>
                <div className="text-xs font-bold">
                  Genişlik {parsedDims.width} cm × Derinlik {parsedDims.depth} cm × Yükseklik {parsedDims.height} cm
                </div>
              </div>
            </div>
            <span className={cn('text-[10px] font-semibold px-2.5 py-1 rounded-full border', borderCls)}>
              Min. Kapı Geçişi: {parsedDims.minPassWidth} cm
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Daire Kapı Genişliği</span>
                <span style={{ color: accentHex }}>{doorWidth} cm</span>
              </div>
              <input
                type="range"
                min={65}
                max={120}
                value={doorWidth}
                onChange={(e) => setDoorWidth(Number(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: accentHex }}
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold">
                <span>Koridor / Dönüş Genişliği</span>
                <span style={{ color: accentHex }}>{hallwayWidth} cm</span>
              </div>
              <input
                type="range"
                min={80}
                max={180}
                value={hallwayWidth}
                onChange={(e) => setHallwayWidth(Number(e.target.value))}
                className="w-full cursor-pointer"
                style={{ accentColor: accentHex }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-[11px] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={hasElevator}
                onChange={(e) => setHasElevator(e.target.checked)}
                style={{ accentColor: accentHex }}
              />
              Binada Asansör Var
            </label>
            {hasElevator && (
              <div className="flex items-center gap-2 flex-1 max-w-[240px]">
                <span className={cn('text-[10px] whitespace-nowrap', mutedCls)}>Derinlik:</span>
                <input
                  type="range"
                  min={90}
                  max={240}
                  value={elevatorDepth}
                  onChange={(e) => setElevatorDepth(Number(e.target.value))}
                  className="flex-1 cursor-pointer"
                  style={{ accentColor: accentHex }}
                />
                <span className="text-[11px] font-bold w-12 text-right" style={{ color: accentHex }}>
                  {elevatorDepth} cm
                </span>
              </div>
            )}
          </div>

          <div
            className={cn(
              'rounded-xl p-3 border flex items-start gap-2.5',
              passVerdict.status === 'ok'
                ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                : passVerdict.status === 'warn'
                  ? 'bg-amber-500/10 border-amber-500/35 text-amber-700 dark:text-amber-300'
                  : 'bg-rose-500/10 border-rose-500/35 text-rose-600 dark:text-rose-300'
            )}
          >
            {passVerdict.status === 'ok' && <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" />}
            {passVerdict.status === 'warn' && <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />}
            {passVerdict.status === 'fail' && <XCircle size={16} className="flex-shrink-0 mt-0.5" />}
            <div className="space-y-1 flex-1">
              <div className="font-bold text-xs">{passVerdict.title}</div>
              <p className="text-[11px] opacity-90 leading-relaxed">{passVerdict.detail}</p>
              {passVerdict.status !== 'ok' && (
                <button
                  type="button"
                  onClick={sendDoorWhatsApp}
                  className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold cursor-pointer"
                >
                  <MessageCircle size={11} /> Demonte Üretim İçin Sor
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
