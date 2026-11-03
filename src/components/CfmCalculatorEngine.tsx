'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { setDimensions, calculateCfmAirflow } from '@/redux/pages/cfmCalculator';
import { fetchCfmEngine } from '@/redux/pages/cfmCalculator/thunks/cfmEngineThunk';
import { Loader2 } from 'lucide-react';
import { submitQuote } from '@/lib/api';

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
// Sizing Ranges:
// AHS90 (0–100), AHS120 (101–140), AHS160 (141–200), AHS242 (201–300), AHS360 (301–700), HEX TORNADO 1300 (701–1500)
export const CFM_PRODUCTS: CfmProductModel[] = [
  {
    name: 'AHS90',
    nameAr: 'مروحة سقف مخفية فائقة الهدوء HEX AHS 90',
    nameEn: 'HEX AHS 90 Ultra-Quiet Inline Ceiling Fan',
    min: 0,
    max: 100,
    capacityTextAr: 'قدرة سحب حتى 100 CFM',
    capacityTextEn: 'Extraction capacity up to 100 CFM',
    noiseAr: 'مستوى صوت منخفض فائق الهدوء',
    noiseEn: 'Ultra-silent quiet operation',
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
    noiseAr: 'عزل صوتي متطور • الأكثر طلباً',
    noiseEn: 'Acoustic attenuation • Best seller',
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
    noiseAr: 'سحب مستمر مع كتم صوتي متقدم',
    noiseEn: 'Continuous flow with acoustic damping',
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

  // Exact Mathematical Formula:
  // Formula: L × W × H × (ACH / 60) × 35.3147
  const volumeM3 = useMemo(() => Math.max(0.1, length * width * height), [length, width, height]);
  const volumeCuFt = useMemo(() => volumeM3 * 35.3147, [volumeM3]);
  const exactCFM = useMemo(() => length * width * height * (airChanges / 60) * 35.3147, [length, width, height, airChanges]);
  const roundedCFM = useMemo(() => Math.round(exactCFM * 10) / 10, [exactCFM]);
  const displayCFM = useMemo(() => Math.max(1, Math.round(exactCFM)), [exactCFM]);
  const displacementM3H = useMemo(() => Math.round(exactCFM * 1.699), [exactCFM]);

  // Active Products List: Derived dynamically from CMS (PageSection: calculator_engine_config -> meta.products)
  // with fallback to hardcoded CFM_PRODUCTS defaults.
  const activeProducts: CfmProductModel[] = useMemo(() => {
    const cmsProducts = engineSec?.meta?.products;
    if (Array.isArray(cmsProducts) && cmsProducts.length > 0) {
      return cmsProducts
        .map((p: any) => ({
          name: String(p.name || ''),
          nameAr: String(p.nameAr || p.name || ''),
          nameEn: String(p.nameEn || p.name || ''),
          min: Number(p.min ?? 0),
          max: Number(p.max ?? 100),
          capacityTextAr: String(p.capacityTextAr || `قدرة سحب حتى ${p.max} CFM`),
          capacityTextEn: String(p.capacityTextEn || `Extraction capacity up to ${p.max} CFM`),
          noiseAr: String(p.noiseAr || ''),
          noiseEn: String(p.noiseEn || ''),
          image: String(p.image || '/assets/ventilation.webp'),
          productSlug: String(p.productSlug || 'hexfan-ceiling-fans'),
          storeUrl: String(p.storeUrl || 'https://alhulafa.com/ar/qQVXDmV'),
          descriptionAr: String(p.descriptionAr || ''),
          descriptionEn: String(p.descriptionEn || ''),
        }))
        .sort((a: CfmProductModel, b: CfmProductModel) => a.max - b.max);
    }
    return CFM_PRODUCTS;
  }, [engineSec]);

  // Maximum single-unit supported CFM across all models (e.g. 1500 CFM for Tornado 1300)
  const maxSupportedCfm = useMemo(() => {
    return activeProducts.reduce((max, p) => Math.max(max, p.max), 1500);
  }, [activeProducts]);

  // Check if calculated CFM is strictly outside all standard single-unit model ranges (> maxSupportedCfm)
  const isOutsideAllRanges = useMemo(() => {
    return displayCFM > maxSupportedCfm;
  }, [displayCFM, maxSupportedCfm]);

  // Determine all appropriate product models whose range covers the calculated CFM
  const suitableProducts: CfmProductModel[] = useMemo(() => {
    return activeProducts.filter((p) => p.max >= displayCFM);
  }, [activeProducts, displayCFM]);

  // Primary recommended model (closest match, or largest model when outside all ranges)
  const primaryModel: CfmProductModel = useMemo(() => {
    if (suitableProducts.length > 0) {
      return suitableProducts[0];
    }
    return activeProducts[activeProducts.length - 1] || CFM_PRODUCTS[CFM_PRODUCTS.length - 1];
  }, [suitableProducts, activeProducts]);

  // If CFM exceeds the single maximum capacity of Tornado 1300 (1500 CFM)
  const multipleUnitsCount = useMemo(() => {
    return displayCFM > maxSupportedCfm ? Math.ceil(displayCFM / 1300) : 1;
  }, [displayCFM, maxSupportedCfm]);

  // Quotation Request Modal State & Form Fields
  const [mounted, setMounted] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedQuoteModel, setSelectedQuoteModel] = useState<CfmProductModel | null>(null);
  const [quoteName, setQuoteName] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteCity, setQuoteCity] = useState(isArabic ? 'الرياض' : 'Riyadh');
  const [quoteProjectType, setQuoteProjectType] = useState<string>('villa');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [quoteSubmissionSuccess, setQuoteSubmissionSuccess] = useState<{ id?: number; message?: string } | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  // Currently active model in quotation modal (defaults to closest match primaryModel)
  const activeQuoteModel: CfmProductModel = selectedQuoteModel || primaryModel;

  useEffect(() => {
    setMounted(true);
    if (!engineSec) {
      dispatch(fetchCfmEngine());
    }
  }, [engineSec, dispatch]);

  // Lock body scroll and handle Escape key when modal is open
  useEffect(() => {
    if (!isQuoteModalOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsQuoteModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isQuoteModalOpen]);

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

  const triggerLiveCalc = (newL: number, newW: number, newH: number, newU: number) => {
    dispatch(setDimensions({ length: newL, width: newW, height: newH, ach: newU }));
    dispatch(calculateCfmAirflow({ length: newL, width: newW, height: newH, ach: newU }));
    setIsCalculating(true);
    setTimeout(() => setIsCalculating(false), 200);
  };

  // PDF Export & Print Handler
  const handleExportPdf = () => {
    if (typeof window === 'undefined') return;
    const prevTitle = document.title;
    const cleanFileName = `HEX_CFM_Calculation_Report_${primaryModel.name}_${displayCFM}CFM`;
    document.title = cleanFileName;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 1000);
  };

  // Open Quotation Request Modal for a specific model (or default to primaryModel)
  const handleOpenQuoteModal = (model?: CfmProductModel) => {
    setSelectedQuoteModel(model || primaryModel);
    setQuoteError(null);
    setQuoteSubmissionSuccess(null);
    setIsQuoteModalOpen(true);
  };

  // Submit Official Quotation Request
  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteName.trim() || !quotePhone.trim()) {
      setQuoteError(isArabic ? 'يرجى إدخال الاسم ورقم الجوال أو الواتساب' : 'Please enter your name and phone number');
      return;
    }

    const targetModel = selectedQuoteModel || primaryModel;
    setIsSubmittingQuote(true);
    setQuoteError(null);

    try {
      const summaryMessage = [
        `[طلب عرض سعر معتمد عبر حاسبة تدفق الهواء CFM]`,
        `الموديل المختار: ${targetModel.name} (${targetModel.nameAr})`,
        `سعة السحب المحسوبة للمساحة: ${displayCFM} CFM (ما يعادل ${displacementM3H} م³/ساعة)`,
        `نطاق الموديل: من ${targetModel.min} إلى ${targetModel.max} CFM`,
        `أبعاد المساحة: الطول ${length}م × العرض ${width}م × الارتفاع ${height}م`,
        `الحجم الكلي: ${volumeM3.toFixed(2)} م³ (${Math.round(volumeCuFt)} قدم³)`,
        `معدل التجديد: ${airChanges} دورة في الساعة (ACH)`,
        `صيغة الحساب: L × W × H × (ACH/60) × 35.3147 = ${displayCFM} CFM`,
        multipleUnitsCount > 1
          ? `عدد الوحدات المقترحة: ${multipleUnitsCount} وحدات (${targetModel.name})`
          : '',
        isOutsideAllRanges
          ? `[تنبيه هندسي]: السعة المطلوبة (${displayCFM} CFM) تتجاوز نطاق الموديل الفردي القياسي وتتطلب دراسة لمخططات الدكت أو توزيع عدة وحدات`
          : '',
        quoteNotes ? `ملاحظات العميل: ${quoteNotes}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const res = await submitQuote({
        name: quoteName.trim(),
        phone: quotePhone.trim(),
        email: quoteEmail.trim() || undefined,
        city: quoteCity,
        project_type: quoteProjectType,
        suggested_model: targetModel.name,
        calculated_cfm: displayCFM,
        source: 'cfm_calculator',
        message: summaryMessage,
      });

      if (res && (res.success || res.data?.id)) {
        setQuoteSubmissionSuccess({
          id: res.data?.id || Math.floor(1000 + Math.random() * 9000),
          message:
            res.message ||
            (isArabic
              ? 'تم استلام طلب عرض السعر بنجاح. سيتواصل معك أحد مهندسي HEX لتقديم التسعيرة الرسمية والمخطط الفني.'
              : 'Quotation request received successfully. A HEX engineer will reach out with the official quotation.'),
        });
      } else {
        throw new Error(res?.message || 'Failed to submit quote');
      }
    } catch (err: any) {
      setQuoteError(
        err?.message ||
          (isArabic
            ? 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة ثانية أو التواصل عبر الواتساب.'
            : 'Error submitting quote request. Please try again or contact via WhatsApp.')
      );
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  // Hydration-safe states for PDF/print report
  const [currentDate, setCurrentDate] = useState<string>('');
  const [reportId, setReportId] = useState<string>('HEX-CFM-REPORT');

  useEffect(() => {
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
      {/* PRINT STYLESHEET (A4 ENGINEERING CERTIFICATE FOR PDF EXPORT / PRINTING)    */}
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
        <div style={{ borderBottom: '2.5px solid #BD1515', paddingBottom: '14px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '18pt', fontWeight: '900', color: '#BD1515', letterSpacing: '-0.5px', margin: 0 }}>
                HEX INDUSTRIAL VENTILATION
              </div>
              <p style={{ fontSize: '10pt', color: '#334155', fontWeight: 'bold', margin: '4px 0 0 0' }}>
                {isArabic
                  ? 'شهادة حساب وتوصيف سعة تدفق الهواء وفق كود البناء السعودي (SBC 501)'
                  : 'Certified Airflow & Mechanical Ventilation Sizing Report (Saudi Building Code SBC 501)'}
              </p>
            </div>
            <div style={{ textAlign: isArabic ? 'left' : 'right', fontSize: '9pt', color: '#64748b', lineHeight: '1.4' }}>
              <div><strong>{isArabic ? 'رقم التقرير:' : 'Ref ID:'}</strong> {reportId}</div>
              <div><strong>{isArabic ? 'تاريخ الحساب:' : 'Date:'}</strong> {currentDate}</div>
              <div><strong>{isArabic ? 'المعيار المعتمد:' : 'Standard:'}</strong> {isArabic ? 'كود البناء السعودي SBC 501 الميكانيكي' : 'Saudi Building Code SBC 501 Mechanical'}</div>
            </div>
          </div>
        </div>

        {/* Highlighted Result Hero Box */}
        <div
          style={{
            background: '#f8fafc',
            border: '1.5px solid #cbd5e1',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <span style={{ fontSize: '9.5pt', color: '#475569', fontWeight: 'bold' }}>
              {isArabic ? 'القدرة الهوائية المحسوبة المطلوبة للمساحة:' : 'REQUIRED EXTRACTION CAPACITY:'}
            </span>
            <div style={{ fontSize: '28pt', fontWeight: '900', color: '#BD1515', margin: '2px 0' }}>
              {displayCFM.toLocaleString()} <span style={{ fontSize: '15pt', color: '#0f172a' }}>CFM</span>
            </div>
            <span style={{ fontSize: '9.5pt', color: '#334155' }}>
              {isArabic
                ? `ما يعادل ${displacementM3H.toLocaleString()} متر مكعب في الساعة (m³/h)`
                : `Equivalent to ${displacementM3H.toLocaleString()} m³/h displacement`}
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
            <div style={{ fontSize: '8.5pt', color: '#64748b' }}>{isArabic ? 'الموديل المطابق الموصى به:' : 'MATCHED MODEL:'}</div>
            <div style={{ fontSize: '13pt', fontWeight: 'bold', color: '#0f172a' }}>
              {primaryModel.name} {multipleUnitsCount > 1 ? `(${multipleUnitsCount} وحدات)` : ''}
            </div>
            <div style={{ fontSize: '9pt', color: '#16a34a', fontWeight: 'bold' }}>
              {isArabic ? primaryModel.capacityTextAr : primaryModel.capacityTextEn}
            </div>
          </div>
        </div>

        {/* Engineering Formula Breakdown Box */}
        <div
          style={{
            background: '#f1f5f9',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            padding: '10px 14px',
            marginBottom: '16px',
            fontSize: '9pt',
            color: '#1e293b',
          }}
        >
          <div style={{ fontWeight: 'bold', color: '#BD1515', marginBottom: '3px' }}>
            {isArabic ? 'معادلة الحساب الهندسية المعتمدة:' : 'Approved Calculation Formula:'}
          </div>
          <div style={{ fontFamily: 'Consolas, monospace', fontSize: '9.5pt', direction: 'ltr', textAlign: isArabic ? 'right' : 'left' }}>
            CFM = L × W × H × (ACH / 60) × 35.3147
          </div>
          <div style={{ fontFamily: 'Consolas, monospace', fontSize: '9pt', color: '#475569', marginTop: '2px', direction: 'ltr', textAlign: isArabic ? 'right' : 'left' }}>
            = {length}m × {width}m × {height}m × ({airChanges} / 60) × 35.3147 = {displayCFM} CFM
          </div>
        </div>

        {/* Section 1: Dimensions & Input Parameters Table */}
        <h3 style={{ fontSize: '11pt', fontWeight: 'bold', margin: '0 0 6px 0', color: '#1e293b' }}>
          {isArabic ? '1. مدخلات المساحة الهندسية والحجم (Room Inputs & Volume)' : '1. Physical Space Sizing & Parameters'}
        </h3>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '16px',
            fontSize: '9pt',
          }}
        >
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'طول الغرفة (L)' : 'Length (L)'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'عرض الغرفة (W)' : 'Width (W)'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'ارتفاع الغرفة (H)' : 'Height (H)'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم الكلي (Volume m³)' : 'Volume (m³)'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الحجم بالقدم المكعب' : 'Volume (ft³)'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'معدل التجديد (ACH)' : 'ACH Rate'}</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '7px' }}>{length} m</td>
              <td style={{ padding: '7px' }}>{width} m</td>
              <td style={{ padding: '7px' }}>{height} m</td>
              <td style={{ padding: '7px', fontWeight: 'bold' }}>{volumeM3.toFixed(2)} m³</td>
              <td style={{ padding: '7px' }}>{Math.round(volumeCuFt).toLocaleString()} ft³</td>
              <td style={{ padding: '7px', fontWeight: 'bold', color: '#BD1515' }}>{airChanges} ACH</td>
            </tr>
          </tbody>
        </table>

        {/* Section 2: Code Standard & Matched Model Equipment */}
        <h3 style={{ fontSize: '11pt', fontWeight: 'bold', margin: '0 0 6px 0', color: '#1e293b' }}>
          {isArabic ? '2. الموديل الهندسي المطابق ومرجع المتجر الرسمي' : '2. Matched Equipment & Store References'}
        </h3>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginBottom: '16px',
            fontSize: '9pt',
          }}
        >
          <thead>
            <tr style={{ background: '#f1f5f9', borderBottom: '1.5px solid #cbd5e1' }}>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الموديل' : 'Model'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'نطاق التغطية' : 'Coverage Range'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'المواصفات ومستوى الصوت' : 'Acoustic / Specs'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'الضمان المعتمد' : 'Warranty'}</th>
              <th style={{ padding: '7px', textAlign: isArabic ? 'right' : 'left' }}>{isArabic ? 'مرجع المتجر (alhulafa.com)' : 'Store Reference Link'}</th>
            </tr>
          </thead>
          <tbody>
            {suitableProducts.length > 0 ? (
              suitableProducts.map((p, idx) => (
                <tr
                  key={idx}
                  style={{
                    borderBottom: '1px solid #e2e8f0',
                    background: idx === 0 ? '#f0fdf4' : 'transparent',
                  }}
                >
                  <td style={{ padding: '7px', fontWeight: 'bold', color: '#BD1515' }}>
                    {p.name} {idx === 0 ? (isArabic ? '★ (الأنسب هندسياً)' : '★ (Recommended Match)') : ''}
                  </td>
                  <td style={{ padding: '7px' }}>{p.min} - {p.max} CFM</td>
                  <td style={{ padding: '7px' }}>{isArabic ? p.noiseAr : p.noiseEn}</td>
                  <td style={{ padding: '7px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Showroom'}</td>
                  <td style={{ padding: '7px', color: '#2563eb', fontSize: '8pt' }}>{p.storeUrl}</td>
                </tr>
              ))
            ) : (
              <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '7px', fontWeight: 'bold', color: '#BD1515' }}>{primaryModel.name}</td>
                <td style={{ padding: '7px' }}>{primaryModel.min} - {primaryModel.max} CFM</td>
                <td style={{ padding: '7px' }}>{isArabic ? primaryModel.noiseAr : primaryModel.noiseEn}</td>
                <td style={{ padding: '7px' }}>5 {isArabic ? 'سنوات استبدال فوري' : 'Years Showroom'}</td>
                <td style={{ padding: '7px', color: '#2563eb', fontSize: '8pt' }}>{primaryModel.storeUrl}</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Section 3: Official RFQ Statement & Guarantee */}
        <div
          style={{
            marginTop: '16px',
            borderTop: '1px solid #cbd5e1',
            paddingTop: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '8.5pt',
            color: '#64748b',
          }}
        >
          <div>
            <div><strong>HEX Engineering Technologies KSA</strong> • Riyadh, Kingdom of Saudi Arabia</div>
            <div>Web: https://hexsa.com • Store Reference: https://alhulafa.com</div>
          </div>
          <div style={{ textAlign: isArabic ? 'left' : 'right' }}>
            <div>{isArabic ? 'هذه الشهادة صالحة لطلب عروض الأسعار الرسمية والاعتماد الهندسي' : 'Certified technical submittal for RFQ & engineering submittals'}</div>
            <div>{isArabic ? 'ضمان 5 سنوات استبدال فوري • كود البناء السعودي SBC 501' : '5-Year Direct Showroom Replacement • SBC 501 Compliant'}</div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SCREEN UI: BALANCED 50% / 50% SPLIT ON DESKTOP & BALANCED 50% ON MOBILE   */}
      {/* ========================================================================= */}
      <div className="w-full">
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
                  {isArabic ? 'أبعاد المساحة ومعدل تجديد الهواء' : 'Space Dimensions & Air Exchange Analysis'}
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
                    <span>{isArabic ? 'الطول (L)' : 'Length (L)'}</span>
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
                    <span>{isArabic ? 'العرض (W)' : 'Width (W)'}</span>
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
                    <span>{isArabic ? 'الارتفاع (H)' : 'Height (H)'}</span>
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
          </div>

          {/* ========================================================================= */}
          {/* RIGHT 50% COLUMN: RESULTS, MATCHED PRODUCTS, QUOTE TRIGGER & STORE LINKS   */}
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
                    <strong className="text-secondary">{displacementM3H.toLocaleString()} m³/h</strong>
                  </div>
                </div>
              </div>

              {/* IF CFM OUTSIDE ALL RANGES: SHOW DEDICATED PROMINENT "REQUEST A QUOTE" STATE */}
              {isOutsideAllRanges ? (
                <div className="space-y-3.5">
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 via-surface-container to-primary/5 border-2 border-amber-500/50 shadow-md space-y-3.5">
                    <div className="flex items-center gap-2 text-amber-500">
                      <span className="material-symbols-outlined text-2xl animate-pulse">warning</span>
                      <h4 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                        {isArabic
                          ? 'السعة المطلوبة تتجاوز الموديلات الفردية القياسية — اطلب عرض سعر واستشارة هندسية'
                          : 'Calculated CFM Exceeds Standard Single Units — Request a Quote'}
                      </h4>
                    </div>

                    <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                      {isArabic
                        ? `سعة تدفق الهواء المحسوبة (${displayCFM} CFM) تتجاوز أقصى نطاق تشغيل للمراوح الفردية القياسية (${maxSupportedCfm} CFM). تتطلب هذه المساحة دراسة هندسية خاصة لمجاري الهواء (Ductwork) أو منظومة مراوح أسطح متعددة.`
                        : `The required airflow (${displayCFM} CFM) exceeds standard single-unit fan capacity (${maxSupportedCfm} CFM). This commercial/industrial application requires custom MEP airflow engineering, ductwork layout, or multi-unit rooftop exhaust system.`}
                    </p>

                    <div className="p-3 rounded-xl bg-surface-container-low/90 border border-surface-container-high/80 flex flex-wrap items-center justify-between gap-2">
                      <div className="space-y-0.5">
                        <span className="block text-[10.5px] text-tertiary font-semibold">
                          {isArabic ? 'الحل الهندسي المقترح لتوزيع التدفق:' : 'Proposed Multi-Unit Configuration:'}
                        </span>
                        <span className="text-xs font-bold text-on-surface">
                          {isArabic
                            ? `${multipleUnitsCount} وحدات مروحة طرد رأسي ${primaryModel.name}`
                            : `${multipleUnitsCount} Units of ${primaryModel.name} Rooftop Fan`}
                        </span>
                      </div>
                      <span className="font-label-metric text-xs font-bold text-amber-500 bg-amber-500/15 px-2.5 py-1 rounded-lg border border-amber-500/25">
                        {isArabic ? `${multipleUnitsCount} وحدات مطلوبة` : `${multipleUnitsCount} Units Required`}
                      </span>
                    </div>

                    {/* Primary Big "Request a Quote" Button */}
                    <button
                      type="button"
                      onClick={() => handleOpenQuoteModal(primaryModel)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary hover:bg-inverse-primary text-white font-body-sm text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.35)] hover:shadow-[0_6px_22px_rgba(229,25,36,0.5)] transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-lg">request_quote</span>
                      <span>
                        {isArabic
                          ? `طلب عرض سعر ودراسة هندسية مخصصة (${displayCFM} CFM)`
                          : `Request Custom Engineering Quotation (${displayCFM} CFM)`}
                      </span>
                    </button>

                    {/* Store Reference Link for the High-Capacity Rooftop Unit */}
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-surface-container-high/60">
                      <a
                        href={primaryModel.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface border border-surface-container-high/90 font-body-sm text-xs font-semibold transition-all active:scale-95 text-center truncate group"
                        title={isArabic ? 'عرض مواصفات الموديل الصناعي الأكبر في متجر الحلفاء' : 'View largest industrial model on Al-Hulafa store'}
                      >
                        <span className="material-symbols-outlined text-sm text-secondary group-hover:scale-110 transition-transform">shopping_cart</span>
                        <span className="truncate">{isArabic ? 'متجر الحلفاء' : 'Al-Hulafa Store'}</span>
                        <span className="material-symbols-outlined text-xs text-tertiary">open_in_new</span>
                      </a>

                      <Link
                        href={`/products/${primaryModel.productSlug}`}
                        className="h-9 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-tertiary hover:text-on-surface border border-surface-container-high/90 font-body-sm text-xs font-medium transition-all active:scale-95 text-center truncate group"
                        title={isArabic ? 'المواصفات الفنية' : 'View Specifications'}
                      >
                        <span className="material-symbols-outlined text-sm group-hover:scale-110 transition-transform">visibility</span>
                        <span className="truncate">{isArabic ? 'المواصفات الفنية' : 'Specifications'}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                /* Matched Product Models List covering the calculated CFM requirement */
                <div className="space-y-3">
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-base sm:text-lg">verified</span>
                      <span>{isArabic ? 'الموديلات المعتمدة التي تغطي سعة السحب المطلوبة:' : 'Suitable Certified Models Covering Required CFM:'}</span>
                    </span>
                    <span className="font-label-metric text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25 shrink-0">
                      {suitableProducts.length} {isArabic ? 'موديلات مطابقة' : 'Suitable Models'}
                    </span>
                  </div>

                  {/* Vertical List of All Suitable Models */}
                  <div className="space-y-3 max-h-[580px] overflow-y-auto pe-1 custom-scrollbar">
                    {suitableProducts.map((p, idx) => {
                      const isClosest = idx === 0;
                      return (
                        <div
                          key={p.name}
                          className={`p-3.5 sm:p-4 rounded-2xl transition-all duration-200 relative ${
                            isClosest
                              ? 'bg-gradient-to-br from-surface-container via-surface-container to-emerald-500/[0.04] border-2 border-emerald-500/60 shadow-md ring-1 ring-emerald-500/20'
                              : 'bg-surface-container/70 border border-surface-container-high/90 hover:border-surface-container-highest hover:bg-surface-container shadow-2xs'
                          }`}
                        >
                          {/* Top Badges Row */}
                          <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                            <div className="flex items-center gap-1.5">
                              {isClosest ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-label-technical text-[10.5px] font-bold shadow-xs">
                                  <span className="material-symbols-outlined text-[13px]">star</span>
                                  <span>{isArabic ? 'الأنسب هندسياً (الخيار الموصى به)' : 'Recommended (Closest Match)'}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-label-technical text-[10.5px] font-semibold border border-secondary/25">
                                  <span className="material-symbols-outlined text-[12px]">tune</span>
                                  <span>{isArabic ? 'خيار بديل بسعة أعلى' : 'Alternative (Higher Capacity)'}</span>
                                </span>
                              )}
                              <span className="font-label-technical text-[10.5px] text-tertiary">
                                ({p.min} - {p.max} CFM)
                              </span>
                            </div>

                            <span className="font-label-metric text-[10.5px] font-bold text-on-surface-variant bg-surface-container-highest/60 px-2 py-0.5 rounded">
                              {isArabic ? p.capacityTextAr : p.capacityTextEn}
                            </span>
                          </div>

                          {/* Model Card Body (Thumbnail + Details) */}
                          <div className="flex gap-3 sm:gap-3.5 items-start">
                            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-surface-container-high shrink-0 border border-surface-container-highest">
                              <LazyImage src={p.image} alt={p.name} fill className="object-cover" />
                            </div>

                            <div className="space-y-1 flex-1 min-w-0">
                              <h4 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface truncate">
                                {isArabic ? p.nameAr : p.nameEn}
                              </h4>

                              <p className="font-body-sm text-[11px] sm:text-xs text-tertiary line-clamp-1">
                                {isArabic ? p.noiseAr : p.noiseEn}
                              </p>

                              <p className="font-body-sm text-[11px] text-tertiary/90 line-clamp-1">
                                {isArabic ? p.descriptionAr : p.descriptionEn}
                              </p>

                              {multipleUnitsCount > 1 && p.name.includes('TORNADO') && (
                                <div className="pt-0.5">
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-500 border border-amber-500/30 inline-flex items-center gap-1">
                                    <span className="material-symbols-outlined text-xs">info</span>
                                    <span>{isArabic ? `المساحة تتطلب ${multipleUnitsCount} وحدات` : `${multipleUnitsCount} units required`}</span>
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Individual Action Buttons: 2-Tier Balanced Layout */}
                          <div className="mt-3 pt-3 border-t border-surface-container-high/60 space-y-2">
                            {/* 1. Request Quotation Button for THIS product (Full width, Sleek, Single-line) */}
                            <button
                              type="button"
                              onClick={() => handleOpenQuoteModal(p)}
                              className={`w-full h-10 inline-flex items-center justify-center gap-2 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all active:scale-[0.98] cursor-pointer shadow-sm ${
                                isClosest
                                  ? 'bg-primary hover:bg-inverse-primary text-white shadow-[0_3px_12px_rgba(229,25,36,0.35)] hover:shadow-[0_4px_16px_rgba(229,25,36,0.5)]'
                                  : 'bg-primary/95 hover:bg-primary text-white'
                              }`}
                            >
                              <span className="material-symbols-outlined text-base">request_quote</span>
                              <span className="whitespace-nowrap font-semibold">
                                {isArabic
                                  ? `طلب عرض سعر رسمي (${p.name})`
                                  : `Request Quotation (${p.name})`}
                              </span>
                            </button>

                            {/* 2. Secondary Action Buttons: Symmetrical 50% / 50% Grid */}
                            <div className="grid grid-cols-2 gap-2 w-full">
                              {/* alhulafa.com direct store link */}
                              <a
                                href={p.storeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-9 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface border border-surface-container-high/90 font-body-sm text-xs font-semibold transition-all active:scale-95 text-center truncate group"
                                title={isArabic ? `عرض ${p.name} على متجر الحلفاء الرسمي (alhulafa.com)` : `View ${p.name} on Al-Hulafa official store (alhulafa.com)`}
                              >
                                <span className="material-symbols-outlined text-sm text-secondary group-hover:scale-110 transition-transform">shopping_cart</span>
                                <span className="truncate">{isArabic ? 'متجر الحلفاء' : 'Al-Hulafa Store'}</span>
                                <span className="material-symbols-outlined text-xs text-tertiary">open_in_new</span>
                              </a>

                              {/* Technical Specifications Link */}
                              <Link
                                href={`/products/${p.productSlug}`}
                                className="h-9 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-tertiary hover:text-on-surface border border-surface-container-high/90 font-body-sm text-xs font-medium transition-all active:scale-95 text-center truncate group"
                                title={isArabic ? 'المواصفات الفنية المعتمدة' : 'View Specifications'}
                              >
                                <span className="material-symbols-outlined text-sm group-hover:scale-110 transition-transform">visibility</span>
                                <span className="truncate">{isArabic ? 'المواصفات الفنية' : 'Specifications'}</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* ACTION TRIGGERS FOOTER: STORE FOOTNOTE & PDF/PRINT EXPORT */}
            <div className="space-y-2.5 pt-3 border-t border-surface-container-high/60">
              {/* Footnote Explaining Store Reference Link vs Quotation Request */}
              <p className="text-[10.5px] text-tertiary text-center leading-relaxed">
                {isArabic
                  ? 'روابط المتجر (alhulafa.com) كمرجع للمواصفات والأسعار التقديرية • يتم تقديم عروض الأسعار الرسمية والكميات المعتمدة للمشاريع عبر أزرار "طلب عرض سعر"'
                  : 'Store links (alhulafa.com) provide baseline reference • Formal project submittals and bulk discounts are provided via "Request Quotation" buttons'}
              </p>

              {/* PDF Export & Print Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-secondary/15 hover:bg-secondary/25 border border-secondary/35 text-secondary font-label-technical text-xs font-bold transition-all active:scale-95 cursor-pointer text-center truncate"
                  title={isArabic ? 'تصدير التقرير الهندسي الشامل لجميع الموديلات كملف PDF رسمي' : 'Export official PDF engineering report for all models'}
                >
                  <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                  <span className="truncate">{isArabic ? 'تصدير تقرير PDF شامل' : 'Export Full PDF Report'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-on-surface font-label-technical text-xs font-semibold transition-all active:scale-95 cursor-pointer text-center truncate"
                >
                  <span className="material-symbols-outlined text-[16px]">print</span>
                  <span className="truncate">{isArabic ? 'طباعة التقرير' : 'Print Report'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* INTERACTIVE QUOTATION REQUEST MODAL (PORTALED TO DOCUMENT.BODY)          */}
      {/* ========================================================================= */}
      {mounted && isQuoteModalOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsQuoteModalOpen(false);
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm animate-fade-in"
          dir={isArabic ? 'rtl' : 'ltr'}
        >
          <div className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl bg-surface-container-low border border-surface-container-high rounded-2xl md:rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)] p-4 sm:p-6 max-h-[92vh] overflow-y-auto">
            {/* Modal Close Button */}
            <button
              type="button"
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute top-3.5 end-3.5 w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high/60 flex items-center justify-center text-tertiary hover:text-on-surface transition-all cursor-pointer z-10"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>

            {/* Modal Header */}
            <div className="pe-8 pb-3 border-b border-surface-container-high/70 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/15 text-primary text-[11px] font-bold">
                  <span className="material-symbols-outlined text-sm">request_quote</span>
                  <span>{isArabic ? 'طلب عرض سعر رسمي معتمد' : 'Official Quotation Request'}</span>
                </span>
                <span className="text-xs font-semibold text-tertiary">
                  {isOutsideAllRanges
                    ? (isArabic ? 'دراسة هندسية خاصة لمشروع كبير:' : 'Custom Project Sizing:')
                    : (isArabic ? `الموديل المختار:` : `Selected Model:`)}{' '}
                  <span className="text-primary font-bold">
                    {isOutsideAllRanges ? `${displayCFM} CFM (${multipleUnitsCount} وحدات)` : activeQuoteModel.name}
                  </span>
                </span>
              </div>
              <h3 className="font-headline-lg text-base sm:text-lg font-bold text-on-surface">
                {isOutsideAllRanges
                  ? isArabic
                    ? `طلب عرض سعر وتصميم هندسي مخصص (${displayCFM} CFM)`
                    : `Custom Engineering Quotation & Design (${displayCFM} CFM)`
                  : isArabic
                  ? `عرض سعر هندسي معتمد لموديل (${activeQuoteModel.name})`
                  : `Certified Engineering Quotation (${activeQuoteModel.name})`}
              </h3>
              <p className="font-body-sm text-[11px] sm:text-xs text-tertiary leading-relaxed">
                {isArabic
                  ? 'سيتواصل معك مهندسو HEX لتقديم التسعيرة المعتمدة للمشروع ومطابقة المواصفات الفنية لـ SBC.'
                  : 'HEX MEP engineers will prepare your certified quotation and submittals according to SBC.'}
              </p>
            </div>

            {/* Model Switcher Pills (If multiple suitable models exist) */}
            {suitableProducts.length > 1 && (
              <div className="my-2.5 p-2 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-tertiary shrink-0">
                  {isArabic ? 'تغيير الموديل المطلوب في التسعيرة:' : 'Switch Model for Quote:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {suitableProducts.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setSelectedQuoteModel(m)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-label-technical font-bold transition-all cursor-pointer ${
                        activeQuoteModel.name === m.name
                          ? 'bg-primary text-white shadow-xs'
                          : 'bg-surface-container hover:bg-surface-container-high text-on-surface border border-surface-container-high'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Calculation Parameters Quick Bar */}
            <div className="my-3 px-3 py-2 rounded-xl bg-surface-container/70 border border-surface-container-high/60 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-tertiary text-[11px]">
                <span className="material-symbols-outlined text-sm text-secondary">tune</span>
                <span>{isArabic ? 'بيانات الحساب:' : 'Calculation Specs:'}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-label-metric text-[11px] sm:text-xs">
                <span className="inline-flex items-center gap-1">
                  <span className="text-tertiary">{isArabic ? 'السحب:' : 'Airflow:'}</span>
                  <strong className="text-primary font-bold">{displayCFM} CFM</strong>
                </span>
                <span className="text-surface-container-high">•</span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-tertiary">{isArabic ? 'الحجم:' : 'Volume:'}</span>
                  <strong className="text-on-surface">{volumeM3.toFixed(1)} m³</strong>
                </span>
                <span className="text-surface-container-high">•</span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-tertiary">{isArabic ? 'التجديد:' : 'ACH:'}</span>
                  <strong className="text-secondary">{airChanges} ACH</strong>
                </span>
                {multipleUnitsCount > 1 && (
                  <>
                    <span className="text-surface-container-high">•</span>
                    <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                      <span>{isArabic ? `${multipleUnitsCount} وحدات` : `${multipleUnitsCount} Units`}</span>
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Success Feedback Screen */}
            {quoteSubmissionSuccess ? (
              <div className="py-4 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <span className="material-symbols-outlined text-2xl">check_circle</span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                    {isArabic ? 'تم استلام طلبك بنجاح!' : 'Quotation Request Received!'}
                  </h4>
                  <p className="font-body-sm text-xs text-tertiary max-w-sm mx-auto">
                    {quoteSubmissionSuccess.message}
                  </p>
                  <div className="pt-1 font-label-technical text-xs text-primary font-bold">
                    {isArabic ? 'رقم المرجع: ' : 'Reference ID: '}#{quoteSubmissionSuccess.id}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-secondary/15 hover:bg-secondary/25 text-secondary text-xs font-bold border border-secondary/35 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
                    <span>{isArabic ? 'تصدير تقرير PDF للحساب' : 'Export Calculation PDF'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsQuoteModalOpen(false)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-bold border border-surface-container-high cursor-pointer"
                  >
                    <span>{isArabic ? 'إغلاق' : 'Close'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Quotation Input Form - 2 Columns Grid */
              <form onSubmit={handleSubmitQuote} className="space-y-3">
                {quoteError && (
                  <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-bold">
                    {quoteError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3.5 gap-y-2.5">
                  {/* Field 1: Name */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'الاسم الكامل أو اسم الجهة / الشركة *' : 'Client or Company Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder={isArabic ? 'مثال: م. فهد الشمري / شركة الإعمار' : 'e.g., Eng. Fahad / Al-Emaar Co.'}
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    />
                  </div>

                  {/* Field 2: Phone */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'رقم الجوال أو الواتساب *' : 'Phone or WhatsApp *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      placeholder={isArabic ? '05XXXXXXXX' : '+966 5X XXX XXXX'}
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-start"
                      dir="ltr"
                    />
                  </div>

                  {/* Field 3: Email */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all text-start"
                      dir="ltr"
                    />
                  </div>

                  {/* Field 4: City */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'المدينة' : 'City'}
                    </label>
                    <select
                      value={quoteCity}
                      onChange={(e) => setQuoteCity(e.target.value)}
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    >
                      <option value="الرياض">الرياض (Riyadh)</option>
                      <option value="جدة">جدة (Jeddah)</option>
                      <option value="الدمام">الدمام (Dammam)</option>
                      <option value="مكة المكرمة">مكة المكرمة (Mecca)</option>
                      <option value="المدينة المنورة">المدينة المنورة (Medina)</option>
                      <option value="الخبر">الخبر (Khobar)</option>
                      <option value="القصيم">القصيم (Qassim)</option>
                      <option value="أبها / عسير">أبها / عسير (Abha)</option>
                      <option value="مدينة أخرى">مدينة أخرى (Other)</option>
                    </select>
                  </div>

                  {/* Field 5: Project Sector */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'نوع المشروع' : 'Project Sector'}
                    </label>
                    <select
                      value={quoteProjectType}
                      onChange={(e) => setQuoteProjectType(e.target.value)}
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    >
                      <option value="villa">{isArabic ? 'فلل وسكن خاص (Residential)' : 'Residential Villa'}</option>
                      <option value="commercial">{isArabic ? 'تجاري ومكاتب (Commercial)' : 'Commercial & Office'}</option>
                      <option value="hospitality">{isArabic ? 'مطاعم وفنادق (Hospitality)' : 'Restaurant & Hospitality'}</option>
                      <option value="industrial">{isArabic ? 'صناعي ومستودعات (Industrial)' : 'Industrial & Warehouse'}</option>
                    </select>
                  </div>

                  {/* Field 6: Notes / Quantities */}
                  <div>
                    <label className="block text-[11px] font-semibold text-on-surface mb-1">
                      {isArabic ? 'ملاحظات أو الكميات المطلوبة (اختياري)' : 'Notes or Quantities (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={quoteNotes}
                      onChange={(e) => setQuoteNotes(e.target.value)}
                      placeholder={
                        isArabic
                          ? 'مثال: مطلوب 10 وحدات لمشروع فيلا خاصة'
                          : 'e.g., 10 units for private project'
                      }
                      className="w-full h-9 sm:h-10 px-3 rounded-xl bg-surface-container text-on-surface text-xs border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                {/* Submit Action Row */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
                  <button
                    type="submit"
                    disabled={isSubmittingQuote}
                    className="w-full sm:flex-1 h-10 sm:h-11 inline-flex items-center justify-center gap-2 px-5 rounded-xl bg-primary hover:bg-primary-dark text-white font-body-sm text-xs sm:text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.35)] transition-all cursor-pointer disabled:opacity-50 active:scale-[0.99]"
                  >
                    {isSubmittingQuote ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>{isArabic ? 'جاري إرسال الطلب...' : 'Submitting Request...'}</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-base sm:text-lg">send</span>
                        <span>{isArabic ? 'إرسال طلب التسعيرة الآن' : 'Submit Quotation Request'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsQuoteModalOpen(false)}
                    className="w-full sm:w-auto h-10 sm:h-11 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold border border-surface-container-high cursor-pointer transition-colors"
                  >
                    {isArabic ? 'إلغاء' : 'Cancel'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
