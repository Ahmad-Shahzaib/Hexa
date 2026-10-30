'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import T from '@/components/T';
import CfmCalculatorEngine from '@/components/CfmCalculatorEngine';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchCfmSections,
  fetchCfmHero,
  fetchCfmEngine,
  fetchCfmSteps,
  fetchCfmFaq,
  fetchCfmCta,
  setCfmSections,
} from '@/redux/pages/cfmCalculator';

export default function CfmCalculatorContent({ initialSections }: { initialSections?: Record<string, any> }) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.cfmCalculator.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const heroSec = useAppSelector((state) => state.cfmHero.data) || reduxSections['calculator_hero'] || initialSections?.['calculator_hero'];
  const stepsSec = useAppSelector((state) => state.cfmSteps.data) || reduxSections['calculator_steps'] || initialSections?.['calculator_steps'];
  const faqSec = useAppSelector((state) => state.cfmFaq.data) || reduxSections['calculator_faq'] || initialSections?.['calculator_faq'];
  const ctaSec = useAppSelector((state) => state.cfmCta.data) || reduxSections['calculator_cta'] || initialSections?.['calculator_cta'];

  useEffect(() => {
    if (initialSections && Object.keys(initialSections).length > 0) {
      dispatch(setCfmSections(initialSections));
    }
    dispatch(fetchCfmSections());
    dispatch(fetchCfmHero());
    dispatch(fetchCfmEngine());
    dispatch(fetchCfmSteps());
    dispatch(fetchCfmFaq());
    dispatch(fetchCfmCta());
  }, [dispatch, initialSections]);

  // Fallback defaults
  const defaultHeroMetrics = [
    {
      title: 'CFM Accuracy',
      sub: 'ASHRAE 62.1/62.2',
      icon: 'speed',
      color: 'text-secondary',
    },
    {
      title: 'Saudi Code',
      sub: 'SBC 501 Mechanical',
      icon: 'verified',
      color: 'text-primary',
    },
    {
      title: 'Acoustic Sizing',
      sub: '< 26 dB Silence Option',
      icon: 'volume_down',
      color: 'text-secondary',
    },
    {
      title: 'HEX Match',
      sub: 'Direct Model Selection',
      icon: 'inventory_2',
      color: 'text-primary',
    },
  ];

  const heroMetrics = (heroSec?.meta?.metrics as any[]) || defaultHeroMetrics;

  const defaultSteps = [
    {
      num: '1',
      icon: 'straighten',
      title_ar: '1. حساب الحجم الكلي (Volume)',
      title_en: '1. Total Volume (m³)',
      desc_ar: 'يتم ضرب الطول × العرض × الارتفاع للحصول على الحجم الكلي بالمتر المكعب، ثم تحويله إلى أقدام مكعبة (1 م³ = 35.315 قدم³).',
      desc_en: 'Length × Width × Height gives net room volume in cubic meters, converted to cubic feet (1 m³ = 35.315 cu ft).',
    },
    {
      num: '2',
      icon: 'sync',
      title_ar: '2. معدل التجديد بالساعة (ACH)',
      title_en: '2. Air Changes Per Hour (ACH)',
      desc_ar: 'يحدد كود SBC 501 عدد مرات تبديل هواء الغرفة بالكامل في الساعة حسب النشاط (المطابخ 15-25 دورة، دورات المياه 10-15 دورة).',
      desc_en: 'SBC 501 prescribes how many times room air must be refreshed hourly based on occupancy (Kitchens 15–25 ACH, Bathrooms 10–15 ACH).',
    },
    {
      num: '3',
      icon: 'cyclone',
      title_ar: '3. حساب قدرة السحب (CFM)',
      title_en: '3. Required Airflow (CFM)',
      desc_ar: 'تُحسب بالصيغة الهندسية المعتمدة: CFM = L × W × H × (ACH/60) × 35.3147. وتحدد قدرة السحب المطلوبة وترشح الموديل الهندسي المطابق فورياً.',
      desc_en: 'Calculated using standard formula: CFM = L × W × H × (ACH/60) × 35.3147, determining required airflow and instant equipment matching.',
    },
  ];

  const stepsList = (stepsSec?.meta?.steps as any[]) || defaultSteps;

  const defaultFaqs = [
    {
      q_ar: 'ما هو CFM وكيف يؤثر على اختيار المروحة؟',
      q_en: 'What is CFM and how does it determine fan selection?',
      a_ar: 'CFM (قدم مكعب في الدقيقة) هو معيار قياس حجم الهواء المسحوب. كلما زادت مساحة الغرفة ومعدل تجديد الهواء ACH، زادت الحاجة إلى سعة CFM أعلى.',
      a_en: 'CFM measures volumetric airflow rate. Larger space volumes and higher air changes per hour (ACH) mandate higher CFM blower ratings.',
    },
    {
      q_ar: 'ما الفرق بين تدفق الهواء والضغط الاستاتيكي (Pa)؟',
      q_en: 'What is the difference between CFM and Static Pressure (Pa)?',
      a_ar: 'الضغط الاستاتيكي يقيس قدرة المروحة على دفع الهواء عبر مجاري ومواسير طويلة دون فقدان سعة السحب. مراوح مجاري HEX مصممة لمقاومة ضغط حتى 350 باسكال.',
      a_en: 'Static pressure measures a fan\'s resistance overcoming friction in long ductworks without capacity drop. HEX blowers withstand up to 350 Pa.',
    },
    {
      q_ar: 'كيف أختار بين شفاط سقف عادي ومروحة مجاري مخفية؟',
      q_en: 'How to choose between ceiling fan and inline ducted fan?',
      a_ar: 'مراوح المجاري المخفية (Inline Duct) توفر هدوءاً فائقاً لأن المحرك يكون معزولاً داخل الجبس أو السقف المستعار بعيداً عن منطقة الاستخدام.',
      a_en: 'Inline ducted fans place the motor remotely above false ceilings, dramatically cutting perceived acoustic noise down to whisper levels (<24 dB).',
    },
  ];

  const faqsList = (faqSec?.meta?.faqs as any[]) || defaultFaqs;

  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-12 md:py-16 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || '/assets/about-lab.webp'}
            alt="HEX Engineering Testing and CFM Calibration Laboratory"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-24 left-1/4 w-[380px] h-[380px] bg-secondary/10 rounded-full blur-[140px]" />
          <div className="absolute -bottom-24 right-1/4 w-[320px] h-[320px] bg-primary/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumbs & Dynamic Pill Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 font-label-technical text-xs text-tertiary">
              <Link href="/" className="hover:text-primary transition-colors">
                <T ar="الرئيسية" en="Home" />
              </Link>
              <span>/</span>
              <span className="text-secondary font-bold">
                <T ar="حاسبة CFM" en="CFM Calculator" />
              </span>
            </div>
            <span className="text-surface-container-highest">•</span>
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {heroSec?.meta?.tag || 'SBC 501 & ASHRAE STANDARDS'}
              </span>
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
              {isArabic
                ? heroSec?.title_ar || heroSec?.title || 'حاسبة تدفق الهواء الموصى بها (CFM Calculator)'
                : heroSec?.title_en || heroSec?.title || 'Recommended Airflow Calculator (CFM Calculator)'}
            </h1>
            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {isArabic
                ? heroSec?.subtitle_ar || heroSec?.subtitle || heroSec?.content_ar || 'أداة هندسية تفاعلية لحساب سعة السحب والتهوية الميكانيكية بالقدم المكعب في الدقيقة (CFM) وتحديد المعدات المناسبة تلقائياً لمشاريعك في المملكة العربية السعودية.'
                : heroSec?.subtitle_en || heroSec?.subtitle || heroSec?.content_en || 'An interactive engineering tool to calculate ventilation extraction capacity in Cubic Feet per Minute (CFM) and match the certified HEX equipment for your project.'}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3.5 pt-2">
            {heroMetrics.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 sm:p-3 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/70 shadow-sm flex items-center gap-2.5 min-w-0"
              >
                <span
                  className={`material-symbols-outlined text-2xl shrink-0 ${
                    item.color || (idx % 2 === 0 ? 'text-secondary' : 'text-primary')
                  }`}
                >
                  {item.icon || 'verified'}
                </span>
                <div className="min-w-0">
                  <span className="font-label-technical text-xs font-bold text-on-surface block truncate">
                    {item.title}
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block truncate">
                    {item.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Engine Section */}
      <section className="w-full bg-surface py-10 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Calculator */}
          <CfmCalculatorEngine initialSections={initialSections} />

          {/* Engineering Guide / FAQ */}
          <div className="pt-8 border-t border-surface-container-high/80 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="font-label-technical text-xs text-primary uppercase font-bold tracking-wider">
                {isArabic
                  ? stepsSec?.subtitle_ar || stepsSec?.subtitle || 'دليل المعايير الهندسية'
                  : stepsSec?.subtitle_en || stepsSec?.subtitle || 'Engineering Reference Guide'}
              </span>
              <h3 className="font-headline-lg text-xl sm:text-2xl font-bold text-on-surface">
                {isArabic
                  ? stepsSec?.title_ar || stepsSec?.title || 'كيف يتم حساب معدل تدفق الهواء وتجديده؟'
                  : stepsSec?.title_en || stepsSec?.title || 'How is CFM and Airflow Exchange Calculated?'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stepsList.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2.5"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      idx === 1
                        ? 'bg-primary-container/15 text-primary'
                        : 'bg-secondary/15 text-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined">{step.icon || 'straighten'}</span>
                  </div>
                  <h4 className="font-headline-sm text-base font-bold text-on-surface">
                    {isArabic ? step.title_ar || step.title : step.title_en || step.title}
                  </h4>
                  <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                    {isArabic ? step.desc_ar || step.desc : step.desc_en || step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering FAQs */}
          <div className="pt-8 border-t border-surface-container-high/80 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="font-label-technical text-xs text-primary uppercase font-bold tracking-wider">
                {isArabic
                  ? faqSec?.subtitle_ar || faqSec?.subtitle || 'إرشادات عملية للمهندسين والمقاولين'
                  : faqSec?.subtitle_en || faqSec?.subtitle || 'Practical Guidelines for MEP Consultants & Contractors'}
              </span>
              <h3 className="font-headline-lg text-xl sm:text-2xl font-bold text-on-surface">
                {isArabic
                  ? faqSec?.title_ar || faqSec?.title || 'الأسئلة الشائعة حول حسابات تدفق الهواء CFM'
                  : faqSec?.title_en || faqSec?.title || 'Airflow Sizing & CFM Engineering FAQ'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {faqsList.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-xl">help_outline</span>
                  </div>
                  <h4 className="font-headline-sm text-base font-bold text-on-surface">
                    {isArabic ? faq.q_ar : faq.q_en}
                  </h4>
                  <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                    {isArabic ? faq.a_ar : faq.a_en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick CTA banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-start">
              <h4 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                {isArabic
                  ? ctaSec?.title_ar || ctaSec?.title || 'هل ترغب في تصفح جميع المنتجات والأنظمة؟'
                  : ctaSec?.title_en || ctaSec?.title || 'Want to explore all certified equipment?'}
              </h4>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary">
                {isArabic
                  ? ctaSec?.subtitle_ar || ctaSec?.subtitle || 'تصفح كتالوج HEX الكامل لشفاطات المطابخ، مراوح الأسطح، وأنظمة المياه المعتمدة.'
                  : ctaSec?.subtitle_en || ctaSec?.subtitle || 'Browse HEX full certified catalog for kitchen hoods, roof exhaust fans, and water systems.'}
              </p>
            </div>
            <Link
              href={ctaSec?.meta?.button_link || '/products'}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all shrink-0"
            >
              <span>
                {isArabic
                  ? ctaSec?.meta?.button_text_ar || 'تصفح المنتجات'
                  : ctaSec?.meta?.button_text_en || 'Browse Products'}
              </span>
              <span className="material-symbols-outlined text-base">
                {isArabic ? 'arrow_backward' : 'arrow_forward'}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
