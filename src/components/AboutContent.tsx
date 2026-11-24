'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import T from '@/components/T';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import {
  fetchAboutSections,
  setAboutSections,
  fetchAboutHero,
  fetchAboutMission,
  fetchAboutValues,
  fetchAboutPillars,
  fetchAboutManufacturing,
  fetchAboutCta,
} from '@/redux/pages/about';

export default function AboutContent({ initialSections }: { initialSections?: Record<string, any> } = {}) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<'mep' | 'climate' | 'warranty'>('mep');

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.about.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const heroSec = useAppSelector((state) => state.aboutHero.data) || reduxSections['about_hero'] || initialSections?.['about_hero'];
  const missionSec = useAppSelector((state) => state.aboutMission.data) || reduxSections['about_mission_vision'] || initialSections?.['about_mission_vision'];
  const valuesSec = useAppSelector((state) => state.aboutValues.data) || reduxSections['about_values_standards'] || initialSections?.['about_values_standards'];
  const pillarsSec = useAppSelector((state) => state.aboutPillars.data) || reduxSections['about_pillars'] || initialSections?.['about_pillars'];
  const manufacturingSec = useAppSelector((state) => state.aboutManufacturing.data) || reduxSections['about_manufacturing'] || initialSections?.['about_manufacturing'];
  const ctaSec = useAppSelector((state) => state.aboutCta.data) || reduxSections['about_cta'] || initialSections?.['about_cta'];

  useCmsPageSync({
    initialSections,
    setSections: setAboutSections,
    fetchSections: fetchAboutSections,
  });

  // Default Stats fallback
  const defaultStats = [
    {
      value: '+20',
      labelAr: 'عاماً من الريادة الصناعية',
      labelEn: 'Years of Industrial Legacy',
      subAr: 'تأسست في المنطقة الشرقية بالمملكة',
      subEn: 'Founded in Eastern Province, KSA',
      icon: 'history_edu',
    },
    {
      value: '+500',
      labelAr: 'مشروع معتمد بالمملكة',
      labelEn: 'Landmark Projects in KSA',
      subAr: 'مشاريع سكنية، تجارية، وصحية',
      subEn: 'Healthcare, Commercial & Towers',
      icon: 'apartment',
    },
    {
      value: '100%',
      labelAr: 'مطابقة لكود البناء السعودي',
      labelEn: 'SBC 501 & SASO Compliance',
      subAr: 'معتمد ومختبر لدى الهيئة السعودية',
      subEn: 'SASO Certified & Tested',
      icon: 'verified',
    },
    {
      value: '3',
      labelAr: 'مراكز توزيع ومستودعات كبرى',
      labelEn: 'Regional Distribution Hubs',
      subAr: 'الرياض، جدة، والدمام',
      subEn: 'Riyadh, Jeddah & Dammam',
      icon: 'local_shipping',
    },
  ];

  const stats =
    heroSec?.meta?.stats && Array.isArray(heroSec.meta.stats) && heroSec.meta.stats.length > 0
      ? heroSec.meta.stats.map((s: any) => ({
          value: s.value,
          labelAr: s.label_ar || s.labelAr || '',
          labelEn: s.label_en || s.labelEn || '',
          subAr: s.sub_ar || s.subAr || '',
          subEn: s.sub_en || s.subEn || '',
          icon: s.icon || 'verified',
        }))
      : defaultStats;

  // Default Pillars fallback
  const defaultPillars = [
    {
      image: '/assets/about-factory.webp',
      badgeAr: 'التصنيع الآلي الدقيق',
      badgeEn: 'Automated Robotics & CNC',
      titleAr: 'خطوط إنتاج مؤتمتة وتقنيات توازن حركي فائقة',
      titleEn: 'Automated Production & Dynamic Balancing',
      descAr:
        'نعتمد أحدث تقنيات القص بالليزر، واللحام الآلي، والموازنة الديناميكية الدقيقة للزعانف والمحركات لضمان انعدام الاهتزاز وعمر افتراضي يتجاوز 100,000 ساعة تشغيل متواصلة.',
      descEn:
        'State-of-the-art robotic cutting, CNC SUS 304 stamping, and computerized impeller balancing eliminate mechanical vibration and ensure over 100,000 continuous operating hours.',
      tag: 'CNC PRECISION',
    },
    {
      image: '/assets/about-lab.webp',
      badgeAr: 'مختبر الأيروديناميكا والصوت',
      badgeEn: 'CFD & Acoustic Lab',
      titleAr: 'محاكاة تدفق الهواء ومستويات هدوء قياسية',
      titleEn: 'Aerodynamic Simulation & Whisper Quiet Operation',
      descAr:
        'مختبر مجهز بأنفاق هوائية ومجسات ليزرية لاختبار الضغط الاستاتيكي وحساب تدفق الهواء بدقة متناهية، مع عزل صوتي متقدم يضمن مستويات ضجيج أقل من 22 ديسيبل.',
      descEn:
        'Specialized wind-tunnel testing and laser sensors calibrate static pressure and acoustic performance, maintaining whisper-quiet operation under 22dB.',
      tag: 'NOISE < 22dB',
    },
    {
      image: '/assets/about-quality.webp',
      badgeAr: 'الجودة والاعتماد القياسي',
      badgeEn: 'SASO & ISO 9001 Standards',
      titleAr: 'اختبارات حرارية وهيدروليكية صارمة',
      titleEn: 'Rigorous Thermal & Hydrostatic Testing',
      descAr:
        'تخضع كافة الوحدات لاختبارات تحمل درجات الحرارة القاسية حتى 55° مئوية، واختبارات ضغط هيدروليكي تصل إلى 10 بار للمضخات وأنظمة معالجة وتدفق المياه.',
      descEn:
        'Every unit undergoes 55°C extreme heat endurance tests and 10-bar hydrostatic pressure verification, meeting stringent SASO and Gulf market standards.',
      tag: '10-BAR CERTIFIED',
    },
    {
      image: '/assets/about-warehouse.webp',
      badgeAr: 'سلسلة التوريد الوطنية',
      badgeEn: 'Strategic Supply Chain',
      titleAr: 'مستودعات مركزية تضمن التوريد الفوري للمشاريع',
      titleEn: 'Central Warehouses Delivering Within 48 Hours',
      descAr:
        'أكثر من 25,000 متر مربع من المساحات التخزينية في الرياض وجدة والدمام تضمن توفير مخزون استراتيجي دائم وتسليم الطلبيات الكبرى خلال 48 ساعة فقط.',
      descEn:
        'Over 25,000 m² of dedicated logistics hubs across Riyadh, Jeddah, and Dammam guarantee continuous buffer stock and fast 48-hour delivery to major project sites.',
      tag: '48H DISPATCH',
    },
  ];

  const pillars =
    pillarsSec?.meta?.bento_cards && Array.isArray(pillarsSec.meta.bento_cards) && pillarsSec.meta.bento_cards.length > 0
      ? pillarsSec.meta.bento_cards.map((card: any) => ({
          image: card.image,
          badgeAr: card.badge_ar || card.badgeAr || '',
          badgeEn: card.badge_en || card.badgeEn || '',
          titleAr: card.title_ar || card.titleAr || '',
          titleEn: card.title_en || card.titleEn || '',
          descAr: card.desc_ar || card.descAr || '',
          descEn: card.desc_en || card.descEn || '',
          tag: card.tag || '',
        }))
      : defaultPillars;

  // Default Timeline fallback
  const defaultTimeline = [
    {
      year: '2006',
      titleAr: 'التأسيس والانطلاقة الصناعية',
      titleEn: 'Foundation & First Production Line',
      descAr: 'تدشين أول مصنع متخصص في أنظمة التهوية الميكانيكية بالمدينة الصناعية الثانية بالدمام.',
      descEn: 'Inauguration of the first mechanical ventilation production facility in 2nd Industrial City, Dammam.',
      icon: 'factory',
    },
    {
      year: '2012',
      titleAr: 'توسيع أنظمة تدفق المياه والستانلس ستيل',
      titleEn: 'Plumbing & Stainless Steel 304 Systems',
      descAr: 'إطلاق خط صفايات ومجاري المياه المقاومة للملوحة من الستانلس ستيل 304 المعالج كيميائياً.',
      descEn: 'Launch of chemical-grade SUS 304 stainless steel floor drains and linear shower channels.',
      icon: 'water_drop',
    },
    {
      year: '2018',
      titleAr: 'الاعتماد في المشاريع الكبرى والمستشفيات',
      titleEn: 'Mega Projects & Healthcare Accreditations',
      descAr: 'اعتماد منتجات HEX رسمياً في مشروعات الأبراج السكنية ومجمعات الرعاية الصحية والمطارات.',
      descEn: 'Official specification and installation in landmark healthcare complexes, commercial towers, and airports.',
      icon: 'domain_add',
    },
    {
      year: '2023',
      titleAr: 'إطلاق أنظمة الضخ الذكية والتدفئة الفورية',
      titleEn: 'Smart Inverter Pumps & Digital Heating',
      descAr: 'تطوير مضخات الرفع الذكية العاكسة للتردد Inverter وسخانات المياه الرقمية متعددة النقاط.',
      descEn: 'Development of smart frequency inverter pressure pumps and digital multipoint instant water heaters.',
      icon: 'memory',
    },
    {
      year: '2026+',
      titleAr: 'الريادة الرقمية وحلول كود البناء السعودي',
      titleEn: 'Digital Engineering Suite & Vision 2030',
      descAr: 'إطلاق حاسبة تدفق الهواء الهندسية CFM وأنظمة البناء الذكية الداعمة لمستهدفات رؤية 2030.',
      descEn: 'Release of the SBC-compliant automated CFM calculation engine and sustainable smart HVAC solutions.',
      icon: 'auto_awesome',
    },
  ];

  const timeline =
    manufacturingSec?.meta?.timeline && Array.isArray(manufacturingSec.meta.timeline) && manufacturingSec.meta.timeline.length > 0
      ? manufacturingSec.meta.timeline.map((item: any) => ({
          year: item.year,
          titleAr: item.title_ar || item.titleAr || '',
          titleEn: item.title_en || item.titleEn || '',
          descAr: item.desc_ar || item.descAr || '',
          descEn: item.desc_en || item.descEn || '',
          icon: item.icon || 'verified',
        }))
      : defaultTimeline;

  // Default Certifications fallback
  const defaultCertifications = [
    {
      code: 'SASO CERTIFIED',
      titleAr: 'الهيئة السعودية للمواصفات والمقاييس',
      titleEn: 'Saudi Standards Organization (SASO)',
      descAr: 'مطابقة تامة لجميع اللوائح الفنية السعودية لسلامة الأجهزة والمواد الإنشائية.',
      descEn: 'Full compliance with Saudi technical regulations for mechanical and electrical equipment.',
      icon: 'verified_user',
    },
    {
      code: 'SBC 501 COMPLIANT',
      titleAr: 'كود البناء السعودي الميكانيكي',
      titleEn: 'Saudi Building Code Mechanical (SBC 501)',
      descAr: 'تصميم معدلات تدفق الهواء وسحب الدخان طبقاً للكود السعودي المعتمد.',
      descEn: 'Engineered CFM ventilation and smoke exhaust rates in exact compliance with SBC 501.',
      icon: 'rule',
    },
    {
      code: 'ISO 9001:2015',
      titleAr: 'شهادة الجودة العالمية',
      titleEn: 'Quality Management Certification',
      descAr: 'تطبيق معايير إدارة الجودة الشاملة من مرحلة توريد المواد حتى الفحص النهائي.',
      descEn: 'End-to-end quality assurance from raw material sourcing to final factory calibration.',
      icon: 'military_tech',
    },
    {
      code: 'CE CONFORMITY',
      titleAr: 'شهادة المطابقة الأوروبية',
      titleEn: 'European CE Safety Standard',
      descAr: 'توافق كامل مع متطلبات الأمان الكهربائي والتوافق الكهرومغناطيسي الأوروبية.',
      descEn: 'Full certification for electrical safety, insulation resistance, and low electromagnetic emission.',
      icon: 'electrical_services',
    },
  ];

  const certifications =
    valuesSec?.meta?.certifications && Array.isArray(valuesSec.meta.certifications) && valuesSec.meta.certifications.length > 0
      ? valuesSec.meta.certifications.map((item: any) => ({
          code: item.code,
          titleAr: item.title_ar || item.titleAr || '',
          titleEn: item.title_en || item.titleEn || '',
          descAr: item.desc_ar || item.descAr || '',
          descEn: item.desc_en || item.descEn || '',
          icon: item.icon || 'verified_user',
        }))
      : defaultCertifications;

  // Tab content helper
  const tabData = missionSec?.meta?.tabs?.[activeTab];

  return (
    <div className="w-full bg-surface-container-lowest text-on-surface">
      {/* ================= 1. HERO SECTION ================= */}
      <section data-cms-section="about_hero" className="relative w-full overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || '/assets/about-factory.webp'}
            alt="HEX Industrial Manufacturing Facility"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-25 dark:opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-32 right-1/4 w-[460px] h-[460px] bg-primary/12 rounded-full blur-[140px]" />
          <div className="absolute top-1/2 left-10 w-[380px] h-[380px] bg-secondary/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 sm:space-y-8">
          {/* Header Dynamic Technical Pill Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {heroSec?.meta?.tag || 'ABOUT HEX // INDUSTRIAL KSA'}
              </span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container/80 border border-surface-container-high text-tertiary font-label-technical text-xs">
              <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
              <span>{heroSec?.meta?.secondary_tag || '20+ YEARS OF SAUDI MANUFACTURING'}</span>
            </div>
          </div>

          {/* Headline and Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
            <div className="lg:col-span-8 space-y-3 sm:space-y-4">
              <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
                {heroSec ? (
                  isArabic ? (heroSec.title_ar || heroSec.title) : (heroSec.title_en || heroSec.title)
                ) : (
                  <T
                    ar="ريادة صناعية سعودية تصوغ معايير التهوية الميكانيكية وتدفق المياه"
                    en="Saudi Engineering Excellence in Mechanical Ventilation & Fluid Dynamics"
                  />
                )}
              </h1>
              <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed max-w-3xl">
                {heroSec ? (
                  isArabic ? (heroSec.subtitle_ar || heroSec.subtitle) : (heroSec.subtitle_en || heroSec.subtitle)
                ) : (
                  <T
                    ar="نبتكر في HEX حلولاً هندسية متكاملة مصممة خصيصاً لمناخ المملكة القاسي وفق كود البناء السعودي SBC 501 واشتراطات SASO، مدعومة بضمان استبدال مباشر وشبكة مستودعات استراتيجية."
                    en="At HEX, we engineer integrated HVAC ventilation and fluid management systems built for the challenging Saudi climate, compliant with SBC 501 and backed by an immediate showroom replacement warranty."
                  />
                )}
              </p>
            </div>

            {/* CTAs: Full-width stacked on mobile, inline on desktop */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2 w-full lg:w-auto lg:justify-end">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-primary-container text-white font-bold text-sm sm:text-base shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all"
              >
                <span>
                  <T ar="استكشف المنتجات المعتمدة" en="Explore Certified Products" />
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface font-semibold text-sm sm:text-base hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">support_agent</span>
                <span>
                  <T ar="استشارة هندسية" en="Consult an Engineer" />
                </span>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Cards - Mobile-optimized grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 pt-2 sm:pt-4">
            {stats.map((item, idx) => (
              <div
                key={idx}
                className="p-3 sm:p-4.5 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/70 shadow-sm hover:border-primary/40 transition-all group"
              >
                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                  <span className="font-display-hero text-xl sm:text-2xl lg:text-3xl font-extrabold text-primary tracking-tight group-hover:scale-105 transition-transform">
                    {item.value}
                  </span>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-surface-container text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px] sm:text-[20px]">{item.icon}</span>
                  </div>
                </div>
                <h2 className="font-headline-sm text-xs sm:text-sm font-bold text-on-surface line-clamp-1">
                  <T ar={item.labelAr} en={item.labelEn} />
                </h2>
                <p className="font-body-sm text-[11px] sm:text-xs text-tertiary mt-0.5 line-clamp-1">
                  <T ar={item.subAr} en={item.subEn} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 2. THE 4 PILLARS OF HEX: 4 CARDS IN ONE ROW ================= */}
      <section data-cms-section="about_pillars" className="w-full py-12 sm:py-16 md:py-20 bg-surface border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Section Heading */}
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 text-secondary font-label-technical text-xs font-bold">
              <span>
                {pillarsSec
                  ? isArabic
                    ? pillarsSec.subtitle_ar || pillarsSec.subtitle || 'MANUFACTURING PILLARS // ركائز الصناعة'
                    : pillarsSec.subtitle_en || pillarsSec.subtitle || 'MANUFACTURING PILLARS // ركائز الصناعة'
                  : 'MANUFACTURING PILLARS // ركائز الصناعة'}
              </span>
            </div>
            <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-extrabold tracking-tight">
              {pillarsSec ? (
                isArabic ? (pillarsSec.title_ar || pillarsSec.title) : (pillarsSec.title_en || pillarsSec.title)
              ) : (
                <T
                  ar="هندسة تصنيعية متقدمة تضمن أقصى درجات الاعتمادية"
                  en="Advanced Manufacturing Delivering Maximum Operational Reliability"
                />
              )}
            </h2>
            <p className="font-body-lg text-sm sm:text-base text-tertiary leading-relaxed">
              {pillarsSec ? (
                isArabic ? (pillarsSec.content_ar || pillarsSec.content) : (pillarsSec.content_en || pillarsSec.content)
              ) : (
                <T
                  ar="نجمع في منشآتنا بين أحدث روبوتات التشكيل المعدني، ومختبرات المحاكاة الديناميكية، وأعلى اختبارات الجودة لتقديم أنظمة ميكانيكية متوافقة مع متطلبات كود البناء السعودي."
                  en="Our facilities combine automated metalworking robotics, aerodynamic CFD chambers, and rigorous thermal testing to deliver systems built for SBC 501 compliance."
                />
              )}
            </p>
          </div>

          {/* 4 Cards in 1 Row Grid (Matching Homepage Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {pillars.map((card, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/80 shadow-md hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Visual Media Frame */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-high">
                    <LazyImage
                      src={card.image}
                      alt={isArabic ? card.titleAr : card.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none"></div>

                    {/* Corner Tech Tag */}
                    {card.tag && (
                      <div className="absolute top-2.5 end-2.5 z-10 px-2.5 py-1 rounded-md bg-surface-container-lowest/90 backdrop-blur-md border border-surface-container-high text-secondary font-label-technical text-[10px] font-bold shadow-sm uppercase tracking-wider">
                        {card.tag}
                      </div>
                    )}
                  </div>

                  {/* Content Details */}
                  <div className="p-4 sm:p-5 space-y-2.5">
                    <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-label-technical text-xs font-bold">
                      <T ar={card.badgeAr} en={card.badgeEn} />
                    </div>
                    <h3 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      <T ar={card.titleAr} en={card.titleEn} />
                    </h3>
                    <p className="font-body-sm text-xs sm:text-sm text-tertiary line-clamp-4 leading-relaxed">
                      <T ar={card.descAr} en={card.descEn} />
                    </p>
                  </div>
                </div>

                {/* Bottom Verification Accent Bar */}
                <div className="px-4 sm:px-5 pb-4 pt-2.5 flex items-center justify-between text-xs font-label-technical text-tertiary border-t border-surface-container-high/60">
                  <span className="flex items-center gap-1 text-secondary font-semibold text-[11px]">
                    <span className="material-symbols-outlined text-[14px]">verified</span>
                    <span>{isArabic ? 'معتمد' : 'VERIFIED'}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-mono text-tertiary">
                    HEX.ENG // 0{idx + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3. STRATEGIC ENGINEERING SERVICES & VISION ================= */}
      <section data-cms-section="about_mission_vision" className="w-full py-14 sm:py-20 bg-surface-container-lowest border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Overlapping Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-surface-container-high bg-surface-container">
                <LazyImage
                  src={missionSec?.media_url || '/assets/about-engineering.webp'}
                  alt="HEX Engineering Consultation & BIM Services"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                  <div className="space-y-1 text-white">
                    <span className="font-label-technical text-xs text-secondary font-bold tracking-widest uppercase">
                      ENGINEERING CONSULTING // استشارات هندسية
                    </span>
                    <h3 className="font-headline-sm text-lg sm:text-xl font-bold">
                      <T
                        ar="فريق هندسي متخصص في حسابات كود البناء SBC"
                        en="Dedicated MEP Engineers for SBC 501 Sizing"
                      />
                    </h3>
                  </div>
                </div>
              </div>

              {/* Offset Overlapping Badge Card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 rtl:-left-auto rtl:-right-6 w-64 p-4 rounded-xl bg-surface-container-low/95 backdrop-blur-xl border border-surface-container-high shadow-2xl items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">verified_user</span>
                </div>
                <div>
                  <div className="font-label-technical text-xs font-bold text-on-surface">
                    {isArabic
                      ? missionSec?.meta?.warranty_badge?.title_ar || '5-YEAR DIRECT WARRANTY'
                      : missionSec?.meta?.warranty_badge?.title_en || '5-YEAR DIRECT WARRANTY'}
                  </div>
                  <div className="font-body-sm text-[11px] text-tertiary">
                    {isArabic
                      ? missionSec?.meta?.warranty_badge?.desc_ar || 'ضمان استبدال مباشر بدون لجان فحص'
                      : missionSec?.meta?.warranty_badge?.desc_en || 'Immediate direct showroom replacement without delay'}
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Content Tabs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="font-label-technical text-xs text-secondary font-bold tracking-wider">
                  {missionSec
                    ? isArabic
                      ? missionSec.subtitle_ar || missionSec.subtitle || 'ENGINEERING ADVANTAGE // الميزة الهندسية'
                      : missionSec.subtitle_en || missionSec.subtitle || 'ENGINEERING ADVANTAGE // الميزة الهندسية'
                    : 'ENGINEERING ADVANTAGE // الميزة الهندسية'}
                </span>
                <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-extrabold">
                  {missionSec ? (
                    isArabic ? (missionSec.title_ar || missionSec.title) : (missionSec.title_en || missionSec.title)
                  ) : (
                    <T
                      ar="حلول متكاملة تُمكّن الاستشاريين والمقاولين في المملكة"
                      en="Comprehensive Support for Saudi MEP Consultants & Contractors"
                    />
                  )}
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-tertiary leading-relaxed">
                  {missionSec ? (
                    isArabic ? (missionSec.content_ar || missionSec.content) : (missionSec.content_en || missionSec.content)
                  ) : (
                    <T
                      ar="لا نكتفي بتوريد المعدات الميكانيكية، بل نوفر منظومة استشارية متكاملة تضمن دقة التصميم وتوافق المخططات وسرعة الاعتماد في كافة مراحل المشروع."
                      en="We go beyond equipment supply by providing technical sizing, BIM assets, and direct warranty commitments that streamline approvals across all project stages."
                    />
                  )}
                </p>
              </div>

              {/* Interactive Tabs Button Group */}
              <div className="flex p-1 rounded-xl bg-surface-container border border-surface-container-high text-xs font-semibold gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('mep')}
                  className={`flex-1 py-2 px-3 rounded-lg transition-all cursor-pointer text-center ${
                    activeTab === 'mep'
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  <T ar="حسابات CFM ومخططات CAD" en="CFM & CAD Sizing" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('climate')}
                  className={`flex-1 py-2 px-3 rounded-lg transition-all cursor-pointer text-center ${
                    activeTab === 'climate'
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  <T ar="مقاومة مناخ الخليج" en="GCC Climate Resilience" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('warranty')}
                  className={`flex-1 py-2 px-3 rounded-lg transition-all cursor-pointer text-center ${
                    activeTab === 'warranty'
                      ? 'bg-primary text-white font-bold shadow-sm'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  <T ar="الضمان الذهبي 5 سنوات" en="5-Year Golden Warranty" />
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="p-5 sm:p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 shadow-sm space-y-3">
                {activeTab === 'mep' && (
                  <>
                    <div className="flex items-center gap-2 text-primary font-bold text-base">
                      <span className="material-symbols-outlined">architecture</span>
                      <h4>
                        {tabData ? (
                          isArabic ? (tabData.title_ar || tabData.titleAr) : (tabData.title_en || tabData.titleEn)
                        ) : (
                          <T
                            ar="إعداد كراسات الاعتماد والمواصفات وحسابات تدفق الهواء"
                            en="Submittal Packs, Static Pressure & CFM Sizing"
                          />
                        )}
                      </h4>
                    </div>
                    <p className="font-body-md text-xs sm:text-sm text-tertiary leading-relaxed">
                      {tabData ? (
                        isArabic ? (tabData.desc_ar || tabData.descAr) : (tabData.desc_en || tabData.descEn)
                      ) : (
                        <T
                          ar="يقدم مهندسونا تقارير تفصيلية تتضمن حسابات CFM الدقيقة طبقاً لمعادلات كود البناء السعودي SBC 501، بالإضافة إلى ملفات Revit BIM ومخططات CAD جاهزة للإدراج الفوري في كراسات المواصفات."
                          en="Our MEP engineers provide certified CFM sizing schedules compliant with SBC 501, complete with Revit BIM families, CAD detail drawings, and ready-to-submit consultant submittal packages."
                        />
                      )}
                    </p>
                  </>
                )}

                {activeTab === 'climate' && (
                  <>
                    <div className="flex items-center gap-2 text-primary font-bold text-base">
                      <span className="material-symbols-outlined">thermostat</span>
                      <h4>
                        {tabData ? (
                          isArabic ? (tabData.title_ar || tabData.titleAr) : (tabData.title_en || tabData.titleEn)
                        ) : (
                          <T
                            ar="تصميم هندسي فائق التحمل لدرجات الحرارة والملوحة"
                            en="Extreme Heat & Saline Coastal Resilience"
                          />
                        )}
                      </h4>
                    </div>
                    <p className="font-body-md text-xs sm:text-sm text-tertiary leading-relaxed">
                      {tabData ? (
                        isArabic ? (tabData.desc_ar || tabData.descAr) : (tabData.desc_en || tabData.descEn)
                      ) : (
                        <T
                          ar="هياكل خارجية ومجاري مياه مصنوعة من ستانلس ستيل SUS 304 المقاوم لصدأ وتكلس مياه الخليج، مع محركات معزولة كهربائياً تعمل بكفاءة تامة تحت درجات حرارة محيطة تصل إلى 55° مئوية."
                          en="Vessels and cowls crafted from SUS 304 marine stainless steel withstand saline coastal air and intense sunlight, paired with copper-wound motors rated for 55°C ambient temperatures."
                        />
                      )}
                    </p>
                  </>
                )}

                {activeTab === 'warranty' && (
                  <>
                    <div className="flex items-center gap-2 text-primary font-bold text-base">
                      <span className="material-symbols-outlined">verified</span>
                      <h4>
                        {tabData ? (
                          isArabic ? (tabData.title_ar || tabData.titleAr) : (tabData.title_en || tabData.titleEn)
                        ) : (
                          <T
                            ar="استبدال مباشر وشامل في معارضنا المعتمدة"
                            en="Immediate Showroom Replacement Without Delays"
                          />
                        )}
                      </h4>
                    </div>
                    <p className="font-body-md text-xs sm:text-sm text-tertiary leading-relaxed">
                      {tabData ? (
                        isArabic ? (tabData.desc_ar || tabData.descAr) : (tabData.desc_en || tabData.descEn)
                      ) : (
                        <T
                          ar="نلتزم بضمان استبدال فوري يصل إلى 5 سنوات لجميع مراوح التهوية والمضخات ومعدات HEX المعتمدة، دون اشتراط فترات انتظار طويلة لتقارير الصيانة المعقدة."
                          en="We provide a direct 5-year replacement commitment across HEX ventilation and fluid systems, enabling immediate unit exchanges directly through our branch network without bureaucratic delays."
                        />
                      )}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. TIMELINE: 20 YEARS OF INDUSTRIAL EXCELLENCE ================= */}
      <section data-cms-section="about_manufacturing" className="w-full py-14 sm:py-20 bg-surface border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="font-label-technical text-xs text-secondary font-bold tracking-wider">
              {manufacturingSec
                ? isArabic
                  ? manufacturingSec.subtitle_ar || manufacturingSec.subtitle || 'OUR MILESTONES // محطات الإنجاز'
                  : manufacturingSec.subtitle_en || manufacturingSec.subtitle || 'OUR MILESTONES // محطات الإنجاز'
                : 'OUR MILESTONES // محطات الإنجاز'}
            </span>
            <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-extrabold">
              {manufacturingSec ? (
                isArabic ? (manufacturingSec.title_ar || manufacturingSec.title) : (manufacturingSec.title_en || manufacturingSec.title)
              ) : (
                <T
                  ar="عقدان من الابتكار المستمر والتطور الصناعي"
                  en="Two Decades of Continuous Engineering Milestones"
                />
              )}
            </h2>
            <p className="font-body-md text-sm sm:text-base text-tertiary">
              {manufacturingSec ? (
                isArabic ? (manufacturingSec.content_ar || manufacturingSec.content) : (manufacturingSec.content_en || manufacturingSec.content)
              ) : (
                <T
                  ar="رحلة متواصلة من التطوير والتوسع لتلبية احتياجات أضخم المشاريع الإنشائية في المملكة العربية السعودية."
                  en="A steady journey of expanding capacity and engineering prowess across the Kingdom of Saudi Arabia."
                />
              )}
            </p>
          </div>

          {/* Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-6 relative">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/80 shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary font-display-hero text-base font-extrabold">
                    {item.year}
                  </div>
                  <h3 className="font-headline-sm text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                    <T ar={item.titleAr} en={item.titleEn} />
                  </h3>
                  <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                    <T ar={item.descAr} en={item.descEn} />
                  </p>
                </div>
                <div className="pt-2 flex items-center text-secondary text-xs font-bold gap-1">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  <span>HEX KSA</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. ACCREDITATIONS & STANDARDS ================= */}
      <section data-cms-section="about_values_standards" className="w-full py-14 sm:py-20 bg-surface-container-lowest border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="font-label-technical text-xs text-secondary font-bold tracking-wider">
                {valuesSec
                  ? isArabic
                    ? valuesSec.subtitle_ar || valuesSec.subtitle || 'CERTIFICATIONS // الاعتمادات والتراخيص'
                    : valuesSec.subtitle_en || valuesSec.subtitle || 'CERTIFICATIONS // الاعتمادات والتراخيص'
                  : 'CERTIFICATIONS // الاعتمادات والتراخيص'}
              </span>
              <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-extrabold">
                {valuesSec ? (
                  isArabic ? (valuesSec.title_ar || valuesSec.title) : (valuesSec.title_en || valuesSec.title)
                ) : (
                  <T
                    ar="معايير معتمدة تلبي متطلبات كبرى الهيئات والمكاتب الاستشارية"
                    en="Accreditations Meeting the Strictest Consultant Requirements"
                  />
                )}
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-primary hover:underline text-sm font-bold shrink-0"
            >
              <span>
                <T ar="طلب ملف الاعتمادات الكامل (PDF)" en="Request Full Submittal Binder (PDF)" />
              </span>
              <span className="material-symbols-outlined text-[16px]">
                {isArabic ? 'arrow_back' : 'arrow_forward'}
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {certifications.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/80 shadow-sm hover:border-primary/40 transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <div className="font-label-technical text-[11px] text-secondary font-bold tracking-wider">
                  {item.code}
                </div>
                <h3 className="font-headline-sm text-base font-bold text-on-surface">
                  <T ar={item.titleAr} en={item.titleEn} />
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  <T ar={item.descAr} en={item.descEn} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. HIGH-IMPACT CALL TO ACTION ================= */}
      <section data-cms-section="about_cta" className="relative w-full py-16 sm:py-24 overflow-hidden bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-label-technical text-xs font-bold">
            <span>
              {ctaSec
                ? isArabic
                  ? ctaSec.subtitle_ar || ctaSec.subtitle || 'GET IN TOUCH // تواصل معنا اليوم'
                  : ctaSec.subtitle_en || ctaSec.subtitle || 'GET IN TOUCH // تواصل معنا اليوم'
                : 'GET IN TOUCH // تواصل معنا اليوم'}
            </span>
          </div>

          <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface max-w-3xl mx-auto leading-tight">
            {ctaSec ? (
              isArabic ? (ctaSec.title_ar || ctaSec.title) : (ctaSec.title_en || ctaSec.title)
            ) : (
              <T
                ar="جاهز لدمج منتجات HEX الهندسية في مشروعك القادم؟"
                en="Ready to Specify HEX Engineering Systems in Your Next Project?"
              />
            )}
          </h2>

          <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary max-w-2xl mx-auto leading-relaxed">
            {ctaSec ? (
              isArabic ? (ctaSec.content_ar || ctaSec.content) : (ctaSec.content_en || ctaSec.content)
            ) : (
              <T
                ar="فريقنا الهندسي جاهز لمراجعة كراسة المواصفات، وإجراء حسابات تدفق الهواء CFM، وتقديم عروض الأسعار المنافسة لمشروعك خلال 24 ساعة."
                en="Our MEP technical team is on standby to review your specifications, perform customized CFM airflow sizing, and submit competitive tender pricing within 24 hours."
              />
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto w-full">
            <Link
              href={ctaSec?.meta?.cta_primary?.url || '/contact'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary-container text-white font-bold text-base shadow-[0_4px_24px_rgba(229,25,36,0.4)] hover:bg-inverse-primary hover:shadow-[0_4px_32px_rgba(229,25,36,0.6)] active:scale-[0.98] transition-all"
            >
              <span>
                {ctaSec?.meta?.cta_primary ? (
                  isArabic
                    ? ctaSec.meta.cta_primary.label_ar || 'طلب استشارة هندسية وعرض سعر'
                    : ctaSec.meta.cta_primary.label_en || 'Request Consultation & Quote'
                ) : (
                  <T ar="طلب استشارة هندسية وعرض سعر" en="Request Consultation & Quote" />
                )}
              </span>
              <span className="material-symbols-outlined text-[18px]">
                {isArabic ? 'arrow_back' : 'arrow_forward'}
              </span>
            </Link>
            <Link
              href={ctaSec?.meta?.cta_secondary?.url || '/cfm-calculator'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface font-semibold text-base hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">calculate</span>
              <span>
                {ctaSec?.meta?.cta_secondary ? (
                  isArabic
                    ? ctaSec.meta.cta_secondary.label_ar || 'حاسبة تدفق الهواء CFM'
                    : ctaSec.meta.cta_secondary.label_en || 'CFM Airflow Calculator'
                ) : (
                  <T ar="حاسبة تدفق الهواء CFM" en="CFM Airflow Calculator" />
                )}
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
