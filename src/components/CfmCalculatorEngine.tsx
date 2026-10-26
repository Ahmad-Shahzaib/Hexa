'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setDimensions, calculateCfmAirflow } from '@/redux/pages/cfmCalculator';
import { Loader2 } from 'lucide-react';

export default function CfmCalculatorEngine() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Read section config from Redux
  const reduxSections = useAppSelector((state) => state.cfmCalculator.sections);
  const engineSec = useAppSelector((state) => state.cfmEngine.data) || reduxSections['calculator_engine_config'];

  const [length, setLength] = useState<number>(5.0);
  const [width, setWidth] = useState<number>(4.0);
  const [height, setHeight] = useState<number>(3.0);
  const [usage, setUsage] = useState<number>(18);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isRequestingQuote, setIsRequestingQuote] = useState(false);

  const volumeM3 = length * width * height;
  const volumeCuFt = volumeM3 * 35.3147;
  const calculatedCFM = Math.max(50, Math.round((volumeCuFt * usage) / 60));

  let suggestedModel = 'HEX FAN AHS 120';
  let suggestedModelAr = 'مروحة سقف مخفية HEX FAN AHS 120';
  let suggestedModelSub = 'Extraction capacity 101 - 140 CFM • Best Seller';
  let suggestedModelSubAr = 'قدرة سحب 101 - 140 CFM • الأكثر مبيعاً لدورات المياه';
  let modelImage = '/assets/ventilation.webp';
  let modelSlug = 'ventilation-inline-duct';
  let storeUrl = 'https://alhulafa.com/ar/qQVXDmV';

  if (calculatedCFM <= 100) {
    suggestedModel = 'HEX FAN AHS 90';
    suggestedModelAr = 'مروحة سقف مخفية فائقة الهدوء HEX FAN AHS 90';
    suggestedModelSub = 'Extraction capacity up to 100 CFM • Whisper quiet < 20 dB';
    suggestedModelSubAr = 'قدرة سحب حتى 100 CFM • مستوى صوت منخفض فائق الهدوء';
    modelImage = '/assets/ventilation.webp';
    modelSlug = 'ventilation-inline-duct';
    storeUrl = 'https://alhulafa.com/ar/qQVXDmV';
  } else if (calculatedCFM <= 140) {
    suggestedModel = 'HEX FAN AHS 120';
    suggestedModelAr = 'مروحة سقف مخفية HEX FAN AHS 120 (الأكثر مبيعاً)';
    suggestedModelSub = 'Extraction capacity 101 - 140 CFM • Standard bathrooms';
    suggestedModelSubAr = 'قدرة سحب 101 - 140 CFM • خيار أمثل لدورات المياه المتوسطة';
    modelImage = '/assets/ventilation.webp';
    modelSlug = 'ventilation-inline-duct';
    storeUrl = 'https://alhulafa.com/ar/qQVXDmV';
  } else if (calculatedCFM <= 200) {
    suggestedModel = 'HEX FAN AHS 160';
    suggestedModelAr = 'مروحة سقف مخفية عالية السحب HEX FAN AHS 160';
    suggestedModelSub = 'Extraction capacity 141 - 200 CFM • Large bathrooms & pantries';
    suggestedModelSubAr = 'قدرة سحب 141 - 200 CFM • لدورات المياه الكبيرة والمطابخ الصغيرة';
    modelImage = '/assets/ventilation.webp';
    modelSlug = 'ventilation-inline-duct';
    storeUrl = 'https://alhulafa.com/ar/qQVXDmV';
  } else if (calculatedCFM <= 300) {
    suggestedModel = 'HEX FAN AHS 242';
    suggestedModelAr = 'مروحة سقف كبيرة ثنائية السرعة HEX FAN AHS 242';
    suggestedModelSub = 'Extraction capacity 201 - 300 CFM • Dual speed heavy duty';
    suggestedModelSubAr = 'قدرة سحب 201 - 300 CFM • مروحة كبيرة ثنائية السرعة للمطابخ';
    modelImage = '/assets/ventilation.webp';
    modelSlug = 'ventilation-inline-duct';
    storeUrl = 'https://alhulafa.com/ar/qQVXDmV';
  } else if (calculatedCFM <= 700) {
    suggestedModel = 'HEX FAN AHS 360';
    suggestedModelAr = 'مروحة سقف فائقة السحب HEX FAN AHS 360';
    suggestedModelSub = 'Extraction capacity 301 - 700 CFM • Maximum ceiling airflow';
    suggestedModelSubAr = 'قدرة سحب 301 - 700 CFM • الأعلى سعة وقوة للمطابخ الواسعة';
    modelImage = '/assets/ventilation.webp';
    modelSlug = 'ventilation-inline-duct';
    storeUrl = 'https://alhulafa.com/ar/qQVXDmV';
  } else {
    suggestedModel = 'HEX TORNADO 1300';
    suggestedModelAr = 'مروحة طرد رأسي علوية للأسطح HEX TORNADO 1300';
    suggestedModelSub = 'High-velocity jet 701 - 1,500 CFM • Heavy industrial rating';
    suggestedModelSubAr = 'قدرة سحب فائقة 701 - 1,500 CFM • طرد رأسي للمطاعم والأسطح';
    modelImage = '/assets/fan-tornado.webp';
    modelSlug = 'hex-tornado-1300';
    storeUrl = 'https://alhulafa.com/ar/OyqbmGw';
  }

  const defaultUsageOptions = [
    {
      ach: 18,
      ar: 'مطبخ منزلي أو تجاري (18 دورة في الساعة - SBC 501)',
      en: 'Residential or Commercial Kitchen (18 ACH - SBC 501)',
    },
    {
      ach: 12,
      ar: 'دورات مياه رئيسية ومجمعات (12 دورة في الساعة)',
      en: 'Restrooms & Public Washrooms (12 ACH)',
    },
    {
      ach: 8,
      ar: 'مكاتب تجارية وصالات استقبال (8 دورات في الساعة)',
      en: 'Commercial Offices & Reception Halls (8 ACH)',
    },
    {
      ach: 10,
      ar: 'مستودعات وورش صناعية خفيفة (10 دورات في الساعة)',
      en: 'Light Warehouses & Workshops (10 ACH)',
    },
    {
      ach: 25,
      ar: 'مطابخ مطاعم مركزية وشواء مكثف (25 دورة في الساعة)',
      en: 'Heavy Restaurant Kitchens & Grills (25 ACH)',
    },
  ];

  const defaultPresets = [
    { label_ar: 'مطبخ منزلي (4×3×3م)', label_en: 'Home Kitchen (4×3×3m)', l: 4, w: 3, h: 3, u: 18 },
    { label_ar: 'مطبخ مطعم (6×5×3.5م)', label_en: 'Restaurant (6×5×3.5m)', l: 6, w: 5, h: 3.5, u: 25 },
    { label_ar: 'حمام رئيسي (3×2.5×2.8م)', label_en: 'Master Bath (3×2.5×2.8m)', l: 3, w: 2.5, h: 2.8, u: 12 },
    { label_ar: 'مكتب (8×6×3م)', label_en: 'Office Space (8×6×3m)', l: 8, w: 6, h: 3, u: 8 },
  ];

  const usageOptions = (engineSec?.meta?.ach_options as any[]) || defaultUsageOptions;
  const presets = (engineSec?.meta?.presets as any[]) || defaultPresets;
  const formulaLabel = (engineSec?.meta?.formula_label as string) || 'CFM = (Vol m³ × 35.315 × ACH) ÷ 60';
  const complianceLabel = (engineSec?.meta?.compliance_label as string) || 'SBC 501 APPROVED';

  const triggerLiveCalc = (newLength: number, newWidth: number, newHeight: number, newUsage: number) => {
    dispatch(setDimensions({ length: newLength, width: newWidth, height: newHeight, ach: newUsage }));
    dispatch(calculateCfmAirflow({ length: newLength, width: newWidth, height: newHeight, ach: newUsage }));
    setIsCalculating(true);
    setTimeout(() => setIsCalculating(false), 350);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Input Side (7 Cols) */}
      <div className="lg:col-span-7 bg-surface-container-low p-4 sm:p-8 rounded-2xl border border-surface-container-high shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-secondary font-label-technical text-xs uppercase tracking-wider">
            <span className="material-symbols-outlined text-base">functions</span>
            <span>
              {isArabic
                ? engineSec?.subtitle_ar || engineSec?.subtitle || 'محرك الحسابات الهندسية // الإصدار المعتمد'
                : engineSec?.subtitle_en || engineSec?.subtitle || 'Calculation Engine // SBC 501 Pro'}
            </span>
          </div>
          <h2 className="font-headline-lg text-xl sm:text-2xl font-bold text-on-surface">
            {isArabic
              ? engineSec?.title_ar || engineSec?.title || 'أبعاد المساحة ومعدل تجديد الهواء'
              : engineSec?.title_en || engineSec?.title || 'Room Dimensions & Air Exchange Rate'}
          </h2>
          <p className="font-body-sm text-xs sm:text-sm text-tertiary">
            {isArabic
              ? engineSec?.content_ar || engineSec?.content || 'أدخل قياسات المكان بالمتر وحدد طبيعة الاستخدام لحساب السعة المطلوبة بدقة.'
              : engineSec?.content_en || engineSec?.content || 'Enter physical room dimensions in meters and select the room type to calculate exact required CFM.'}
          </p>
        </div>

        {/* Dimension inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Length */}
            <div className="space-y-1.5">
              <label className="font-body-sm text-xs text-tertiary block font-medium">
                {isArabic ? 'الطول (متر)' : 'Length (meters)'}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="50"
                  value={length}
                  onChange={(e) => {
                    const val = Math.max(1, parseFloat(e.target.value) || 1);
                    setLength(val);
                    dispatch(setDimensions({ length: val }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
                <span className="absolute end-3 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary">
                  m
                </span>
              </div>
            </div>

            {/* Width */}
            <div className="space-y-1.5">
              <label className="font-body-sm text-xs text-tertiary block font-medium">
                {isArabic ? 'العرض (متر)' : 'Width (meters)'}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="50"
                  value={width}
                  onChange={(e) => {
                    const val = Math.max(1, parseFloat(e.target.value) || 1);
                    setWidth(val);
                    dispatch(setDimensions({ width: val }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
                <span className="absolute end-3 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary">
                  m
                </span>
              </div>
            </div>

            {/* Height */}
            <div className="space-y-1.5">
              <label className="font-body-sm text-xs text-tertiary block font-medium">
                {isArabic ? 'الارتفاع (متر)' : 'Height (meters)'}
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="15"
                  value={height}
                  onChange={(e) => {
                    const val = Math.max(1, parseFloat(e.target.value) || 1);
                    setHeight(val);
                    dispatch(setDimensions({ height: val }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
                <span className="absolute end-3 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary">
                  m
                </span>
              </div>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="space-y-1.5">
            <span className="font-label-technical text-[11px] text-tertiary uppercase">
              {isArabic ? 'نماذج أبعاد سريعة:' : 'Quick Dimension Presets:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {presets.map((p: any, idx: number) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setLength(p.l);
                    setWidth(p.w);
                    setHeight(p.h);
                    setUsage(p.u || p.ach || 18);
                    triggerLiveCalc(p.l, p.w, p.h, p.u || p.ach || 18);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-surface-container text-xs text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all cursor-pointer font-label-technical active:scale-95"
                >
                  {isArabic ? p.label_ar || p.labelAr : p.label_en || p.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Usage Type Select */}
          <div className="space-y-1.5 pt-2">
            <label className="font-body-sm text-xs text-tertiary block font-medium">
              {isArabic
                ? 'نوع الاستخدام ومعدل تبديل الهواء في الساعة (ACH)'
                : 'Space Application & Air Changes Per Hour (ACH)'}
            </label>
            <div className="relative">
              <select
                value={usage}
                onChange={(e) => {
                  const val = parseInt(e.target.value) || 18;
                  setUsage(val);
                  triggerLiveCalc(length, width, height, val);
                }}
                className="w-full px-3.5 py-3 rounded-xl bg-surface-container text-on-surface font-body-sm text-xs sm:text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary appearance-none cursor-pointer"
              >
                {usageOptions.map((opt: any) => (
                  <option key={opt.ach || opt.default} value={opt.ach || opt.default}>
                    {isArabic ? opt.ar || opt.type_ar : opt.en || opt.type_en} ({opt.ach || opt.default} ACH)
                  </option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute end-3 top-1/2 -translate-y-1/2 text-tertiary pointer-events-none text-lg">
                expand_more
              </span>
            </div>
          </div>

          {/* Recalculate Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => triggerLiveCalc(length, width, height, usage)}
              disabled={isCalculating}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface border border-surface-container-high text-xs font-bold transition-all cursor-pointer active:scale-95 disabled:opacity-70"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span>{isArabic ? 'جاري معايرة تدفق الهواء...' : 'Calculating Airflow CFM...'}</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-base text-primary">calculate</span>
                  <span>{isArabic ? 'إعادة معايرة التدفق الهوائي (Live Calc)' : 'Recalculate Airflow (Live Calc)'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Live Formula Info */}
        <div className="p-3.5 rounded-xl bg-surface-container/70 border border-surface-container-high/60 text-xs font-label-technical text-tertiary flex items-center justify-between">
          <span>{isArabic ? 'صيغة الحساب:' : 'Formula:'} {formulaLabel}</span>
          <span className="text-secondary font-bold">{complianceLabel}</span>
        </div>
      </div>

      {/* Output Results Box (5 Cols) */}
      <div className="lg:col-span-5 bg-surface-container-low p-4 sm:p-8 rounded-2xl border border-surface-container-high shadow-lg space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-label-technical text-xs text-tertiary uppercase tracking-wider font-semibold">
            {isArabic ? 'مخرجات الحساب الهندسية' : 'Engineering Calculation Output'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary font-label-metric text-[10px] font-bold">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span>LIVE CALC</span>
          </span>
        </div>

        {/* Large Result CFM Card */}
        <div className="bg-surface-container p-6 rounded-2xl space-y-2 border border-surface-container-high text-center">
          <span className="font-body-sm text-xs text-tertiary block">
            {isArabic ? 'القدرة الهوائية الموصى بها:' : 'Recommended Airflow Capacity:'}
          </span>
          <div className="flex items-baseline justify-center gap-2 min-h-[64px]">
            {isCalculating ? (
              <div className="flex items-center justify-center py-2 gap-2 text-secondary">
                <Loader2 className="w-8 h-8 animate-spin" />
                <span className="text-sm font-label-technical">{isArabic ? 'جاري التحديث...' : 'Updating...'}</span>
              </div>
            ) : (
              <>
                <span className="font-display-hero text-5xl sm:text-6xl text-secondary font-bold font-label-technical tracking-tight">
                  {calculatedCFM.toLocaleString()}
                </span>
                <span className="font-headline-sm text-2xl text-on-surface font-bold">CFM</span>
              </>
            )}
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-label-metric text-tertiary border-t border-surface-container-highest/60">
            <span>
              {isArabic ? 'الحجم الصافي:' : 'Net Volume:'}{' '}
              <strong className="text-on-surface">{volumeM3.toFixed(1)} m³</strong>
            </span>
            <span>
              <strong className="text-on-surface">{Math.round(volumeCuFt)} ft³</strong>
            </span>
            <span>
              {isArabic ? 'معدل التجديد:' : 'ACH:'}{' '}
              <strong className="text-secondary">{usage}/hr</strong>
            </span>
          </div>
        </div>

        {/* Suggested HEX Model Card */}
        <div className="space-y-3">
          <span className="font-body-sm text-xs font-bold text-on-surface flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-base">verified</span>
            <span>{isArabic ? 'الموديل الموصى به من HEX لهذه القدرة:' : 'Suggested HEX Certified Model:'}</span>
          </span>

          <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high flex gap-3.5 items-center">
            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-surface-container-high shrink-0">
              <LazyImage src={modelImage} alt={suggestedModel} fill className="object-cover" />
            </div>
            <div className="space-y-1 flex-1 min-w-0">
              <h4 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface truncate">
                {isArabic ? suggestedModelAr : suggestedModel}
              </h4>
              <p className="font-body-sm text-xs text-tertiary line-clamp-2">
                {isArabic ? suggestedModelSubAr : suggestedModelSub}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href={`/products/${modelSlug}`}
                  className="text-xs font-body-sm text-primary hover:underline font-bold inline-flex items-center gap-0.5"
                >
                  <span>{isArabic ? 'عرض المواصفات' : 'View Specs'}</span>
                  <span className="material-symbols-outlined text-[13px]">
                    {isArabic ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </Link>
                {storeUrl && (
                  <a
                    href={storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-body-sm text-secondary hover:underline font-bold inline-flex items-center gap-0.5"
                  >
                    <span>{isArabic ? 'عرض في المتجر الإلكتروني' : 'View on Store'}</span>
                    <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <Link
            href={`/contact?model=${encodeURIComponent(suggestedModel)}&cfm=${calculatedCFM}`}
            onClick={() => setIsRequestingQuote(true)}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-lg hover:bg-inverse-primary transition-all active:scale-95"
          >
            {isRequestingQuote ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white" />
                <span>{isArabic ? 'جاري تجهيز طلب التسعيرة...' : 'Preparing Quote Request...'}</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-base">request_quote</span>
                <span>
                  {isArabic
                    ? `طلب تسعيرة رسمية لموديل ${suggestedModel}`
                    : `Request Official Quote for ${suggestedModel}`}
                </span>
              </>
            )}
          </Link>
          <p className="font-label-metric text-[10px] text-center text-tertiary leading-relaxed">
            {isArabic
              ? '* النتائج تقريبية هندسياً وفق كود البناء السعودي (SBC 501) ومعايير ASHRAE. يمكنك طلب دراسة تفصيلية مجانية من مهندسينا.'
              : '* Calculations are based on SBC 501 and ASHRAE standards. Request a detailed engineering airflow simulation for large commercial installations.'}
          </p>
        </div>
      </div>
    </div>
  );
}
