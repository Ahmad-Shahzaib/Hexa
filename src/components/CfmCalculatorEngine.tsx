'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setDimensions, calculateCfmAirflow } from '@/redux/pages/cfmCalculator';
import { Loader2 } from 'lucide-react';

export interface CfmProductModel {
  name: string;
  nameAr: string;
  nameEn: string;
  min: number;
  max: number;
  capacityTextAr: string;
  capacityTextEn: string;
  noiseAr: string;
  noiseEn: string;
  image: string;
  productSlug: string;
  storeUrl: string;
  descriptionAr: string;
  descriptionEn: string;
}

// Product models based on official HEX engineering catalog and CFM Calculator Code
export const CFM_PRODUCTS: CfmProductModel[] = [
  {
    name: 'AHS90',
    nameAr: 'مروحة سقف مخفية فائقة الهدوء HEX AHS 90',
    nameEn: 'HEX AHS 90 Ultra-Quiet Inline Ceiling Fan',
    min: 0,
    max: 100,
    capacityTextAr: 'قدرة سحب حتى 100 CFM',
    capacityTextEn: 'Extraction capacity up to 100 CFM',
    noiseAr: 'مستوى صوت منخفض فائق الهدوء < 20 dB',
    noiseEn: 'Ultra-silent whisper operation < 20 dB',
    image: '/assets/ventilation.webp',
    productSlug: 'hexfan-ceiling-fans',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
    descriptionAr: 'خيار مثالي لدورات المياه الصغيرة والمتوسطة والغرف المغلقة.',
    descriptionEn: 'Ideal for powder rooms, compact bathrooms, and small enclosed spaces.',
  },
  {
    name: 'AHS120',
    nameAr: 'مروحة سقف مخفية HEX AHS 120 (الأكثر مبيعاً)',
    nameEn: 'HEX AHS 120 Inline Ceiling Fan (Best Seller)',
    min: 101,
    max: 140,
    capacityTextAr: 'قدرة سحب من 101 إلى 140 CFM',
    capacityTextEn: 'Extraction capacity 101 - 140 CFM',
    noiseAr: 'عزل صوتي متطور < 24 dB • الأكثر طلباً',
    noiseEn: 'Acoustic attenuation < 24 dB • Best seller',
    image: '/assets/ventilation.webp',
    productSlug: 'hexfan-ceiling-fans',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
    descriptionAr: 'الموديل الأكثر مبيعاً لدورات مياه الفلل والشقق السكنية بالمملكة.',
    descriptionEn: 'The top-selling model for residential villa and apartment bathrooms across KSA.',
  },
  {
    name: 'AHS160',
    nameAr: 'مروحة سقف مخفية عالية السحب HEX AHS 160',
    nameEn: 'HEX AHS 160 High-Flow Inline Ceiling Fan',
    min: 141,
    max: 200,
    capacityTextAr: 'قدرة سحب من 141 إلى 200 CFM',
    capacityTextEn: 'Extraction capacity 141 - 200 CFM',
    noiseAr: 'سحب مستمر مع كتم صوتي < 26 dB',
    noiseEn: 'Continuous flow with acoustic damping < 26 dB',
    image: '/assets/ventilation.webp',
    productSlug: 'hexfan-ceiling-fans',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
    descriptionAr: 'مثالية لدورات المياه الكبيرة، والمطابخ الصغيرة التحضيرية.',
    descriptionEn: 'Engineered for master bathrooms, laundry rooms, and kitchenettes.',
  },
  {
    name: 'AHS242',
    nameAr: 'مروحة سقف كبيرة ثنائية السرعة HEX AHS 242',
    nameEn: 'HEX AHS 242 Dual-Speed High Capacity Fan',
    min: 201,
    max: 300,
    capacityTextAr: 'قدرة سحب من 201 إلى 300 CFM',
    capacityTextEn: 'Extraction capacity 201 - 300 CFM',
    noiseAr: 'ثنائية السرعة • ضغط استاتيكي عالي للمجاري الطويلة',
    noiseEn: 'Dual speed • High static pressure for long duct runs',
    image: '/assets/ventilation.webp',
    productSlug: 'hexfan-ceiling-fans',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
    descriptionAr: 'ملائمة للمطابخ المنزلية، وصالات الطعام، والمساحات ذات مسارات الدكت الطويلة.',
    descriptionEn: 'Perfect for domestic kitchens, dining rooms, and extended ductwork layouts.',
  },
  {
    name: 'AHS360',
    nameAr: 'مروحة سقف فائقة السحب HEX AHS 360',
    nameEn: 'HEX AHS 360 Ultra High-Airflow Ceiling Fan',
    min: 301,
    max: 700,
    capacityTextAr: 'قدرة سحب فائقة من 301 إلى 700 CFM',
    capacityTextEn: 'High-volume airflow 301 - 700 CFM',
    noiseAr: 'أقصى تدفق هوائي للأسقف المستعارة مع محرك نحاسي متين',
    noiseEn: 'Max airflow for suspended ceilings with pure copper motor',
    image: '/assets/ventilation.webp',
    productSlug: 'hexfan-ceiling-fans',
    storeUrl: 'https://alhulafa.com/ar/qQVXDmV',
    descriptionAr: 'مناسبة للمطابخ الواسعة، والمشاغل، ومرافق الضيافة التي تتطلب سحباً قوياً وسريعاً.',
    descriptionEn: 'Designed for spacious open kitchens, hospitality pantries, and intense extraction.',
  },
  {
    name: 'HEX TORNADO 1300',
    nameAr: 'مروحة طرد رأسي علوية للأسطح HEX TORNADO 1300',
    nameEn: 'HEX TORNADO 1300 Rooftop Heavy-Duty Exhaust Fan',
    min: 701,
    max: 1500,
    capacityTextAr: 'قدرة سحب خارقة من 701 إلى 1,500 CFM',
    capacityTextEn: 'Extreme high-velocity 701 - 1,500 CFM',
    noiseAr: 'طرد رأسي صناعي للأسطح مقاوم للشحوم والحرارة العالية',
    noiseEn: 'Commercial rooftop vertical discharge, grease and heat rated',
    image: '/assets/fan-tornado.webp',
    productSlug: 'hex-roof-fans',
    storeUrl: 'https://alhulafa.com/ar/OyqbmGw',
    descriptionAr: 'حل معتمد لمطابخ المطاعم والمطابخ المركزية وشواء اللحوم وتفريغ الهواء على الأسطح.',
    descriptionEn: 'Certified for restaurant kitchens, central catering hoods, and commercial rooftop exhaust.',
  },
];

interface CfmCalculatorEngineProps {
  isHome?: boolean;
  initialSections?: Record<string, any>;
}

export default function CfmCalculatorEngine({ isHome = false, initialSections }: CfmCalculatorEngineProps) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Read section configuration from Redux with fallback to server initialSections
  const reduxSections = useAppSelector((state) => state.cfmCalculator.sections);
  const engineSec = useAppSelector((state) => state.cfmEngine.data) || reduxSections['calculator_engine_config'] || initialSections?.['calculator_engine_config'];

  // User input states (Room Dimensions & Air Exchange)
  const [length, setLength] = useState<number>(4.0);
  const [width, setWidth] = useState<number>(3.5);
  const [height, setHeight] = useState<number>(3.0);
  const [airChanges, setAirChanges] = useState<number>(18); // ACH
  const [isCalculating, setIsCalculating] = useState(false);
  const [isRequestingQuote, setIsRequestingQuote] = useState(false);

  // Exact Mathematical Analysis based on ASHRAE & CFM Calculator Code:
  // volume = length * width * height;
  // airChangesPerMinute = airChanges / 60;
  // m3_per_min = volume * airChangesPerMinute;
  // cfm = m3_per_min * 35.3147;
  const volumeM3 = useMemo(() => Math.max(0.1, length * width * height), [length, width, height]);
  const volumeCuFt = useMemo(() => volumeM3 * 35.3147, [volumeM3]);
  const airChangesPerMinute = useMemo(() => airChanges / 60, [airChanges]);
  const m3PerMin = useMemo(() => volumeM3 * airChangesPerMinute, [volumeM3, airChangesPerMinute]);
  const exactCFM = useMemo(() => m3PerMin * 35.3147, [m3PerMin]);
  const roundedCFM = useMemo(() => Math.round(exactCFM * 100) / 100, [exactCFM]);
  const displayCFM = useMemo(() => Math.round(exactCFM), [exactCFM]);

  // Determine appropriate product model based on calculation results
  const suitableProducts = useMemo(() => {
    return CFM_PRODUCTS.filter((p) => displayCFM >= p.min && displayCFM <= p.max);
  }, [displayCFM]);

  // Primary recommended model
  const primaryModel: CfmProductModel = useMemo(() => {
    if (suitableProducts.length > 0) {
      return suitableProducts[0];
    }
    if (displayCFM > 1500) {
      return CFM_PRODUCTS[CFM_PRODUCTS.length - 1]; // HEX TORNADO 1300
    }
    return CFM_PRODUCTS[0]; // AHS90
  }, [suitableProducts, displayCFM]);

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
    {
      ach: 15,
      ar: 'غرف تدخين وصالات مغلقة (15 دورة في الساعة)',
      en: 'Smoking Lounges & Enclosed Halls (15 ACH)',
    },
  ];

  const defaultPresets = [
    { label_ar: 'مطبخ فيلا (4×3.5×3م)', label_en: 'Villa Kitchen (4×3.5×3m)', l: 4, w: 3.5, h: 3, u: 18 },
    { label_ar: 'حمام رئيسي (3×2.5×2.8م)', label_en: 'Master Bath (3×2.5×2.8m)', l: 3, w: 2.5, h: 2.8, u: 12 },
    { label_ar: 'مطعم مركزي (7×5×3.5م)', label_en: 'Restaurant (7×5×3.5m)', l: 7, w: 5, h: 3.5, u: 25 },
    { label_ar: 'مكتب تجاري (8×6×3م)', label_en: 'Commercial Office (8×6×3m)', l: 8, w: 6, h: 3, u: 8 },
  ];

  const usageOptions = (engineSec?.meta?.ach_options as any[]) || defaultUsageOptions;
  const presets = (engineSec?.meta?.presets as any[]) || defaultPresets;

  const selectedUsageObj = usageOptions.find((o) => (o.ach || o.default) === airChanges) || usageOptions[0];
  const selectedUsageLabel = isArabic
    ? selectedUsageObj?.ar || selectedUsageObj?.type_ar || `${airChanges} دورة / ساعة`
    : selectedUsageObj?.en || selectedUsageObj?.type_en || `${airChanges} ACH`;

  const triggerLiveCalc = (newL: number, newW: number, newH: number, newU: number) => {
    dispatch(setDimensions({ length: newL, width: newW, height: newH, ach: newU }));
    dispatch(calculateCfmAirflow({ length: newL, width: newW, height: newH, ach: newU }));
    setIsCalculating(true);
    setTimeout(() => setIsCalculating(false), 200);
  };

  const handlePrint = () => {
    window.print();
  };

  // Hydration-safe states for PDF/print report (prevents Date.now / toLocaleDateString mismatch)
  const [currentDate, setCurrentDate] = useState<string>('');
  const [reportId, setReportId] = useState<string>('HEX-CFM-REPORT');

  React.useEffect(() => {
    setReportId(`HEX-CFM-${Math.floor(Date.now() / 1000)}`);
    try {
      setCurrentDate(
        new Date().toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      );
    } catch {
      setCurrentDate(new Date().toISOString().split('T')[0]);
    }
  }, [isArabic]);

  return (
    <>
      {/* ========================================================================= */}
      {/* PRINT STYLESHEET (A4 CERTIFICATE REPORT FOR EXPORTING PDF / PRINTING)     */}
      {/* ========================================================================= */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media print {
              body * {
                visibility: hidden !important;
              }
              #printable-cfm-report,
              #printable-cfm-report * {
                visibility: visible !important;
              }
              #printable-cfm-report {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                margin: 0 !important;
                padding: 12mm 16mm !important;
                background: #ffffff !important;
                color: #0f172a !important;
                display: block !important;
                font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif !important;
                box-sizing: border-box !important;
              }
              @page {
                size: A4 portrait;
                margin: 10mm;
              }
            }
          `,
        }}
      />

      {/* Hidden Printable Engineering Report Document */}
      <div id="printable-cfm-report" suppressHydrationWarning className="hidden" dir={isArabic ? 'rtl' : 'ltr'}>
        {/* Report Header */}
        <div style={{ borderBottom: '2px solid #BD1515', paddingBottom: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '20pt', fontWeight: 'bold', color: '#BD1515', margin: 0 }}>
                HEX INDUSTRIAL VENTILATION
              </h1>
              <p style={{ fontSize: '10pt', color: '#475569', margin: '4px 0 0 0' }}>
                {isArabic
                  ? 'شهادة حساب وتوصيف سعة تدفق الهواء وفق كود البناء السعودي (SBC 501)'
                  : 'Certified Airflow & Mechanical Ventilation Sizing Report (SBC 501 & ASHRAE)'}
              </p>
            </div>
            <div style={{ textAlign: isArabic ? 'left' : 'right', fontSize: '9pt', color: '#64748b' }}>
              <div><strong>{isArabic ? 'رقم التقرير:' : 'Ref ID:'}</strong> {reportId}</div>
              <div><strong>{isArabic ? 'تاريخ الحساب:' : 'Date:'}</strong> {currentDate}</div>
              <div><strong>{isArabic ? 'المعيار:' : 'Standard:'}</strong> SBC 501 / ASHRAE 62.2</div>
            </div>
          </div>
        </div>

        {/* Highlighted Result Hero Box */}
        <div
          style={{
            background: '#f8fafc',
            border: '1.5px solid #e2e8f0',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <span style={{ fontSize: '10pt', color: '#64748b', fontWeight: 'bold' }}>
              {isArabic ? 'القدرة الهوائية المحسوبة المطلوبة للمساحة:' : 'REQUIRED EXTRACTION CAPACITY:'}
            </span>
            <div style={{ fontSize: '28pt', fontWeight: 'bold', color: '#BD1515', margin: '4px 0' }}>
              {displayCFM.toLocaleString()} <span style={{ fontSize: '16pt', color: '#0f172a' }}>CFM</span>
            </div>
            <span style={{ fontSize: '9.5pt', color: '#475569' }}>
              {isArabic
                ? `ما يعادل ${(displayCFM * 1.699).toFixed(1)} متر مكعب في الساعة (m³/h)`
                : `Equivalent to ${(displayCFM * 1.699).toFixed(1)} m³/h displacement`}
            </span>
          </div>

          <div
            style={{
              textAlign: isArabic ? 'left' : 'right',
              padding: '10px 14px',
              background: '#ffffff',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
            }}
          >
            <div style={{ fontSize: '9pt', color: '#64748b' }}>{isArabic ? 'الموديل الموصى به:' : 'RECOMMENDED MODEL:'}</div>
            <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#0f172a' }}>{primaryModel.name}</div>
            <div style={{ fontSize: '9pt', color: '#16a34a', fontWeight: 'bold' }}>
              {isArabic ? primaryModel.capacityTextAr : primaryModel.capacityTextEn}
            </div>
          </div>
        </div>

        {/* Section 1: Dimensions & Input Parameters Table */}
        <h3 style={{ fontSize: '12pt', fontWeight: 'bold', margin: '0 0 8px 0', color: '#1e293b' }}>
          {isArabic ? '1. مدخلات المساحة الهندسية والحجم (Room Inputs & Volume)' : '1. Physical Space Sizing & Parameters'}
        </h3>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '18px',
            fontSize: '9.5pt',
          }}
        >
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'طول الغرفة (Length)' : 'Length'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'عرض الغرفة (Width)' : 'Width'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'ارتفاع الغرفة (Height)' : 'Height'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم الكلي (Volume m³)' : 'Volume (m³)'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم بالقدم المكعب' : 'Volume (ft³)'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'معدل التجديد (ACH)' : 'ACH Rate'}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '8px' }}>{length} m</td>
              <td style={{ padding: '8px' }}>{width} m</td>
              <td style={{ padding: '8px' }}>{height} m</td>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>{volumeM3.toFixed(2)} m³</td>
              <td style={{ padding: '8px' }}>{Math.round(volumeCuFt).toLocaleString()} ft³</td>
              <td style={{ padding: '8px', fontWeight: 'bold', color: '#BD1515' }}>{airChanges} ACH</td>
            </tr>
          </tbody>
        </table>

        {/* Section 2: Code Standard & Matched Model Equipment */}
        <h3 style={{ fontSize: '12pt', fontWeight: 'bold', margin: '0 0 8px 0', color: '#1e293b' }}>
          {isArabic ? '2. الموديلات الهندسية المتوافقة وروابط الشراء المباشرة' : '2. Matched Equipment & Store Links'}
        </h3>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '18px',
            fontSize: '9.5pt',
          }}
        >
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الموديل' : 'Model'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'نطاق التغطية' : 'Coverage Range'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'المواصفات ومستوى الصوت' : 'Acoustic / Specs'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الضمان' : 'Warranty'}</th>
              <th style={{ padding: '8px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'رابط المتجر' : 'Direct Link'}</th>
            </tr>
          </thead>
          <tbody>
            {suitableProducts.length > 0 ? (
              suitableProducts.map((p, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '8px', fontWeight: 'bold', color: '#BD1515' }}>{p.name}</td>
                  <td style={{ padding: '8px' }}>{p.min} - {p.max} CFM</td>
                  <td style={{ padding: '8px' }}>{isArabic ? p.noiseAr : p.noiseEn}</td>
                  <td style={{ padding: '8px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Warranty'}</td>
                  <td style={{ padding: '8px', color: '#2563eb' }}>{p.storeUrl}</td>
                </tr>
              ))
            ) : (
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '8px', fontWeight: 'bold', color: '#BD1515' }}>{primaryModel.name}</td>
                <td style={{ padding: '8px' }}>{primaryModel.min} - {primaryModel.max} CFM</td>
                <td style={{ padding: '8px' }}>{isArabic ? primaryModel.noiseAr : primaryModel.noiseEn}</td>
                <td style={{ padding: '8px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Warranty'}</td>
                <td style={{ padding: '8px', color: '#2563eb' }}>{primaryModel.storeUrl}</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Section 3: Official Guarantee & Legal Footnote */}
        <div
          style={{
            marginTop: '20px',
            borderTop: '1px solid #cbd5e1',
            paddingTop: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '8.5pt',
            color: '#64748b',
          }}
        >
          <div>
            <div><strong>HEX Engineering Technologies KSA</strong> • Riyadh, Kingdom of Saudi Arabia</div>
            <div>Web: https://hexsa.com • Online Store: https://alhulafa.com</div>
          </div>
          <div style={{ textAlign: isArabic ? 'left' : 'right' }}>
            <div>{isArabic ? 'ضمان 5 سنوات استبدال فوري بدون انتظار' : '5-Year Direct Showroom Replacement Warranty'}</div>
            <div>{isArabic ? 'معتمد وفق كود البناء السعودي SBC 501 ومطابق لهيئة المواصفات SASO' : 'SBC 501 & SASO Certified Compliance'}</div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SCREEN UI: BALANCED 50% / 50% SPLIT ON DESKTOP & BALANCED 50% ON MOBILE   */}
      {/* ========================================================================= */}
      <div
        className={`w-full ${
          isHome
            ? 'p-4 sm:p-6 md:p-8 bg-surface-container-low/95 backdrop-blur-md rounded-2xl border border-primary/25 shadow-xl'
            : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* ========================================================================= */}
          {/* LEFT 50% COLUMN: USER INPUT ANALYSIS & DIMENSION CONTROLS                 */}
          {/* ========================================================================= */}
          <div className="bg-surface-container-low p-4 sm:p-6 lg:p-7 rounded-2xl border border-surface-container-high/90 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Header Title */}
              <div className="space-y-1.5 border-b border-surface-container-high/60 pb-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">functions</span>
                  <span>
                    {isArabic
                      ? engineSec?.subtitle_ar || engineSec?.subtitle || 'محرك تحليل الأبعاد وسعة السحب // CFM 50/50'
                      : engineSec?.subtitle_en || engineSec?.subtitle || 'AIRFLOW CALCULATION ENGINE // CFM PRO'}
                  </span>
                </div>
                <h2 className="font-headline-lg text-lg sm:text-xl lg:text-2xl font-bold text-on-surface">
                  {isArabic
                    ? 'أبعاد المساحة ومعدل تجديد الهواء'
                    : 'Space Dimensions & Air Exchange Analysis'}
                </h2>
                <p className="font-body-sm text-xs sm:text-sm text-tertiary">
                  {isArabic
                    ? 'أدخل أبعاد الغرفة بالمتر وحدد معدل التبديل لتحليل قدرة السحب المطلوبة وترشيح الموديل المناسب.'
                    : 'Input physical room dimensions in meters and air change rate to calculate exact CFM and match suitable models.'}
                </p>
              </div>

              {/* 50% / 50% Balanced Input Controls Grid on Mobile & Desktop */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {/* Length (50% on mobile & desktop) */}
                <div className="space-y-1">
                  <label className="font-body-sm text-xs text-on-surface font-semibold flex items-center justify-between">
                    <span>{isArabic ? 'الطول' : 'Length'}</span>
                    <span className="text-[10px] text-tertiary">meters</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="50"
                      value={length}
                      onChange={(e) => {
                        const val = Math.max(0.1, parseFloat(e.target.value) || 0.1);
                        setLength(val);
                        triggerLiveCalc(val, width, height, airChanges);
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-center sm:text-start"
                    />
                    <span className="absolute end-2.5 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary pointer-events-none">
                      m
                    </span>
                  </div>
                </div>

                {/* Width (50% on mobile & desktop) */}
                <div className="space-y-1">
                  <label className="font-body-sm text-xs text-on-surface font-semibold flex items-center justify-between">
                    <span>{isArabic ? 'العرض' : 'Width'}</span>
                    <span className="text-[10px] text-tertiary">meters</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="50"
                      value={width}
                      onChange={(e) => {
                        const val = Math.max(0.1, parseFloat(e.target.value) || 0.1);
                        setWidth(val);
                        triggerLiveCalc(length, val, height, airChanges);
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-center sm:text-start"
                    />
                    <span className="absolute end-2.5 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary pointer-events-none">
                      m
                    </span>
                  </div>
                </div>

                {/* Height (50% on mobile & desktop) */}
                <div className="space-y-1">
                  <label className="font-body-sm text-xs text-on-surface font-semibold flex items-center justify-between">
                    <span>{isArabic ? 'الارتفاع' : 'Height'}</span>
                    <span className="text-[10px] text-tertiary">meters</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0.5"
                      max="15"
                      value={height}
                      onChange={(e) => {
                        const val = Math.max(0.1, parseFloat(e.target.value) || 0.1);
                        setHeight(val);
                        triggerLiveCalc(length, width, val, airChanges);
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-center sm:text-start"
                    />
                    <span className="absolute end-2.5 top-1/2 -translate-y-1/2 font-label-technical text-xs text-tertiary pointer-events-none">
                      m
                    </span>
                  </div>
                </div>

                {/* Air Changes Rate - ACH (50% on mobile & desktop) */}
                <div className="space-y-1">
                  <label className="font-body-sm text-xs text-on-surface font-semibold flex items-center justify-between">
                    <span>{isArabic ? 'معدل الدوران' : 'Air Changes'}</span>
                    <span className="text-[10px] text-secondary font-bold">ACH</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="1"
                      min="1"
                      max="60"
                      value={airChanges}
                      onChange={(e) => {
                        const val = Math.max(1, parseInt(e.target.value) || 1);
                        setAirChanges(val);
                        triggerLiveCalc(length, width, height, val);
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-label-technical text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-center sm:text-start font-bold"
                    />
                    <span className="absolute end-2.5 top-1/2 -translate-y-1/2 font-label-technical text-xs text-secondary font-bold pointer-events-none">
                      /hr
                    </span>
                  </div>
                </div>
              </div>

              {/* Space Application Dropdown */}
              <div className="space-y-1.5 pt-1">
                <label className="font-body-sm text-xs text-on-surface font-semibold block">
                  {isArabic
                    ? 'طبيعة النشاط ومعايير كود البناء السعودي (SBC 501)'
                    : 'Space Application & Saudi Building Code Standard'}
                </label>
                <div className="relative">
                  <select
                    value={airChanges}
                    onChange={(e) => {
                      const val = parseInt(e.target.value) || 18;
                      setAirChanges(val);
                      triggerLiveCalc(length, width, height, val);
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-xs sm:text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary appearance-none cursor-pointer"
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

              {/* Quick Dimension Presets in 50% Sub-grid */}
              <div className="space-y-1.5 pt-1">
                <span className="font-label-technical text-[10.5px] text-tertiary uppercase tracking-wider block">
                  {isArabic ? 'نماذج جاهزة سريعة (50% Presets):' : 'Quick Sizing Presets:'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {presets.map((p: any, idx: number) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setLength(p.l);
                        setWidth(p.w);
                        setHeight(p.h);
                        const achVal = p.u || p.ach || 18;
                        setAirChanges(achVal);
                        triggerLiveCalc(p.l, p.w, p.h, achVal);
                      }}
                      className="px-2.5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-xs text-on-surface-variant hover:text-on-surface transition-all cursor-pointer font-label-technical border border-surface-container-high/80 text-center truncate active:scale-95 shadow-2xs"
                      title={isArabic ? p.label_ar : p.label_en}
                    >
                      {isArabic ? p.label_ar || p.labelAr : p.label_en || p.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Formula Footer */}
            <div className="p-3 rounded-xl bg-surface-container/70 border border-surface-container-high/60 text-xs font-label-technical text-tertiary flex items-center justify-between">
              <span className="truncate">
                {isArabic ? 'صيغة الحساب:' : 'Formula:'} CFM = (Vol m³ × 35.315 × ACH) ÷ 60
              </span>
              <span className="text-secondary font-bold shrink-0 ms-2">SBC 501</span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT 50% COLUMN: RESULTS, MATCHED PRODUCTS, STORE LINKS & PDF EXPORT     */}
          {/* ========================================================================= */}
          <div className="bg-surface-container-low p-4 sm:p-6 lg:p-7 rounded-2xl border border-surface-container-high/90 shadow-md flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Output Header with Live Status */}
              <div className="flex items-center justify-between border-b border-surface-container-high/60 pb-3">
                <span className="font-label-technical text-xs text-tertiary uppercase tracking-wider font-semibold">
                  {isArabic ? 'مخرجات الحساب وترشيح المنتجات' : 'Calculation & Model Recommendations'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/20 text-secondary font-label-metric text-[10px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span>ANALYZED</span>
                </span>
              </div>

              {/* Primary CFM Big Display Card */}
              <div className="bg-surface-container p-5 rounded-2xl border border-surface-container-high text-center space-y-1.5 shadow-inner">
                <span className="font-body-sm text-xs text-tertiary block font-medium">
                  {isArabic ? 'قوة سحب المروحة المناسبة للمساحة:' : 'Recommended Airflow Capacity:'}
                </span>

                <div className="flex items-baseline justify-center gap-2 min-h-[56px]">
                  {isCalculating ? (
                    <div className="flex items-center justify-center py-2 gap-2 text-secondary">
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span className="text-xs font-label-technical">{isArabic ? 'جاري التحليل...' : 'Analyzing...'}</span>
                    </div>
                  ) : (
                    <>
                      <span className="font-display-hero text-4xl sm:text-5xl lg:text-6xl text-secondary font-extrabold font-label-technical tracking-tight">
                        {roundedCFM.toFixed(1)}
                      </span>
                      <span className="font-headline-sm text-2xl text-on-surface font-bold">CFM</span>
                    </>
                  )}
                </div>

                {/* 50% / 50% Output Metrics Sub-grid */}
                <div className="pt-2 grid grid-cols-2 gap-2 text-xs font-label-metric text-tertiary border-t border-surface-container-high/60">
                  <div className="p-1.5 rounded-lg bg-surface-container-low text-center">
                    <span className="block text-[10px] text-tertiary">{isArabic ? 'حجم المساحة' : 'Volume'}</span>
                    <strong className="text-on-surface">{volumeM3.toFixed(1)} m³</strong>
                  </div>
                  <div className="p-1.5 rounded-lg bg-surface-container-low text-center">
                    <span className="block text-[10px] text-tertiary">{isArabic ? 'التدفق بالساعة' : 'Displacement'}</span>
                    <strong className="text-secondary">{Math.round(exactCFM * 1.699)} m³/h</strong>
                  </div>
                </div>
              </div>

              {/* Matched Product Model Card based on calculation results */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-body-sm text-xs font-bold text-on-surface flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-base">verified</span>
                    <span>{isArabic ? 'المنتج المطابق لسعة الحساب:' : 'Matched Appropriate Product:'}</span>
                  </span>
                  <span className="font-label-metric text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {isArabic ? primaryModel.capacityTextAr : primaryModel.capacityTextEn}
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-surface-container border border-surface-container-high flex gap-3.5 items-center shadow-2xs">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-surface-container-high shrink-0 border border-surface-container-highest">
                    <LazyImage src={primaryModel.image} alt={primaryModel.name} fill className="object-cover" />
                  </div>
                  <div className="space-y-1 flex-1 min-w-0">
                    <h4 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface truncate">
                      {isArabic ? primaryModel.nameAr : primaryModel.nameEn}
                    </h4>
                    <p className="font-body-sm text-xs text-tertiary line-clamp-1">
                      {isArabic ? primaryModel.noiseAr : primaryModel.noiseEn}
                    </p>
                    <p className="font-label-metric text-[11px] text-secondary font-semibold">
                      {isArabic
                        ? `نطاق التغطية: من ${primaryModel.min} إلى ${primaryModel.max} CFM`
                        : `Operating range: ${primaryModel.min} - ${primaryModel.max} CFM`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Other Matching Products list if multiple are available */}
              {suitableProducts.length > 1 && (
                <div className="space-y-1.5 pt-1">
                  <span className="font-label-technical text-[10.5px] text-tertiary block font-semibold">
                    {isArabic ? 'خيارات إضافية مناسبة أيضاً لهذا المدى:' : 'Also suitable for this airflow range:'}
                  </span>
                  <div className="space-y-1">
                    {suitableProducts.slice(1).map((p, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-surface-container/60 border border-surface-container-high/60 flex items-center justify-between text-xs font-label-technical"
                      >
                        <span className="font-bold text-on-surface">{p.name} ({p.min}-{p.max} CFM)</span>
                        <a
                          href={p.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-secondary hover:underline font-bold inline-flex items-center gap-1"
                        >
                          <span>{isArabic ? 'المتجر' : 'Store'}</span>
                          <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Direct Links to Online Store & Actions (Balanced 50/50 Sub-grid) */}
            <div className="space-y-2.5 pt-2 border-t border-surface-container-high/60">
              {/* Direct Store Button + Specs Button */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* 1. Direct Online Store Link (from CFM Calculator Code) */}
                <a
                  href={primaryModel.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-body-sm text-xs font-bold transition-all shadow-sm active:scale-95 text-center truncate"
                >
                  <span className="material-symbols-outlined text-[17px]">shopping_cart</span>
                  <span className="truncate">{isArabic ? 'شراء من المتجر' : 'Buy on Store'}</span>
                </a>

                {/* 2. Direct Technical Specs Link on HEX */}
                <Link
                  href={`/products/${primaryModel.productSlug}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface border border-surface-container-high font-body-sm text-xs font-bold transition-all active:scale-95 text-center truncate"
                >
                  <span className="material-symbols-outlined text-[17px]">visibility</span>
                  <span className="truncate">{isArabic ? 'المواصفات الفنية' : 'View Specs'}</span>
                </Link>
              </div>

              {/* PDF Export & Print Button (Requirement 4) */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-secondary/15 hover:bg-secondary/25 border border-secondary/35 text-secondary font-label-technical text-xs font-bold transition-all active:scale-95 cursor-pointer text-center truncate"
                  title={isArabic ? 'تصدير التقرير كملف PDF رسمي' : 'Export official PDF engineering report'}
                >
                  <span className="material-symbols-outlined text-[17px]">picture_as_pdf</span>
                  <span className="truncate">{isArabic ? 'تصدير PDF' : 'Export PDF'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-on-surface font-label-technical text-xs font-semibold transition-all active:scale-95 cursor-pointer text-center truncate"
                >
                  <span className="material-symbols-outlined text-[17px]">print</span>
                  <span className="truncate">{isArabic ? 'طباعة التقرير' : 'Print Report'}</span>
                </button>
              </div>

              {/* Request Official Quote Button */}
              <Link
                href={`/contact?model=${encodeURIComponent(primaryModel.name)}&cfm=${displayCFM}&product=${encodeURIComponent(primaryModel.nameAr)}`}
                onClick={() => setIsRequestingQuote(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-white font-body-sm text-xs sm:text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.3)] hover:bg-inverse-primary transition-all active:scale-95"
              >
                {isRequestingQuote ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{isArabic ? 'جاري التحويل لطلب التسعيرة...' : 'Preparing RFQ...'}</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-base">request_quote</span>
                    <span>
                      {isArabic
                        ? `طلب عرض سعر واعتماد لموديل ${primaryModel.name}`
                        : `Request Official Quote for ${primaryModel.name}`}
                    </span>
                  </>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
