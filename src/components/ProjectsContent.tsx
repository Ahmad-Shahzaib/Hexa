'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import T from '@/components/T';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import {
  fetchProjectsSections,
  setProjectsSections,
  fetchProjectsHero,
  fetchProjectsSectors,
  fetchProjectsLandmarks,
  fetchProjectsTrustMetrics,
  fetchProjectsCta,
  fetchProjectsList,
} from '@/redux/pages/projects';

export default function ProjectsContent({
  initialProjects = [],
  initialSections,
}: {
  initialProjects?: any[];
  initialSections?: Record<string, any>;
}) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.projects.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const heroSec = useAppSelector((state) => state.projectsHero.data) || reduxSections['projects_hero'] || initialSections?.['projects_hero'];
  const sectorsSec = useAppSelector((state) => state.projectsSectors.data) || reduxSections['projects_sectors_grid'] || initialSections?.['projects_sectors_grid'];
  const landmarksSec = useAppSelector((state) => state.projectsLandmarks.data) || reduxSections['projects_landmarks'] || initialSections?.['projects_landmarks'];
  const metricsSec = useAppSelector((state) => state.projectsTrustMetrics.data) || reduxSections['projects_trust_metrics'] || initialSections?.['projects_trust_metrics'];
  const ctaSec = useAppSelector((state) => state.projectsCta.data) || reduxSections['projects_cta'] || initialSections?.['projects_cta'];
  const reduxProjectsList = useAppSelector((state) => state.projectsList.items);

  useCmsPageSync({
    initialSections,
    setSections: setProjectsSections,
    fetchSections: fetchProjectsSections,
    extraRefreshers: [fetchProjectsList],
  });

  // Fallback Project Sectors
  const defaultProjectSectors = [
    {
      id: 'residential',
      titleAr: 'المشاريع السكنية الفاخرة والقصور',
      titleEn: 'Luxury Residential Compounds & Villas',
      tag: 'RESIDENTIAL',
      metric: 'WHISPER QUIET < 22 dB',
      descAr:
        'تطبيق أنظمة التهوية المخفية فائقة الهدوء (HEX Inline Duct) ومضخات ضغط المياه الذكية بتقنية VFD، وصفايات الستانلس ستيل 304 المقاومة للتآكل في الفلل والقصور والمجمعات السكنية الراقية.',
      descEn:
        'Concealed whisper-quiet inline duct ventilation (< 22 dB), smart VFD booster pumps, and 304 stainless steel linear drains engineered for luxury villas, towers, and private compounds.',
      image: '/assets/ventilation.webp',
      icon: 'villa',
      statsAr: 'أكثر من 750 فيلا ومجمع سكني',
      statsEn: '750+ Luxury Villas & Compounds',
      systems: [
        { ar: 'مراوح مجاري HEX INLINE PRO', en: 'HEX Inline Pro Ducted Fans' },
        { ar: 'مضخات VFD ذات التردد المتغير', en: 'Smart Inverter Water Pumps' },
        { ar: 'صفايات ستانلس 304 غير قابلة للصدأ', en: 'SUS 304 Architectural Drains' },
      ],
    },
    {
      id: 'commercial',
      titleAr: 'المجمعات التجارية وسلاسل المطاعم',
      titleEn: 'Commercial Plazas & Restaurant Chains',
      tag: 'COMMERCIAL',
      metric: 'UP TO 1,200 CFM',
      descAr:
        'شفاطات المطابخ الاحترافية HEX HOOD بحساسات الحركة والتحكم الذكي، ومراوح تفريغ الهواء عالية الكفاءة للمطابخ المركزية، الفنادق، ومطاعم المجمعات التجارية الكبرى.',
      descEn:
        'High-suction HEX HOOD extraction canopies with gesture sensors and dynamic air evacuation fans tailored for commercial kitchens, food plazas, and hospitality dining.',
      image: '/assets/hood-premium.webp',
      icon: 'storefront',
      statsAr: 'أكثر من 420 مطبخاً وتطبيقاً تجارياً',
      statsEn: '420+ Commercial Kitchens',
      systems: [
        { ar: 'شفاطات HEX HOOD KH9035L الذكية', en: 'HEX Hood KH9035L Smart Canopies' },
        { ar: 'أنظمة طرد الأبخرة والدهون المركزة', en: 'Grease & Vapor Extraction' },
        { ar: 'عوازل صوتية لبيئات العمل الهادئة', en: 'Acoustic Sound Attenuators' },
      ],
    },
    {
      id: 'industrial',
      titleAr: 'المنشآت الصناعية والمستودعات الكبرى',
      titleEn: 'Industrial Plants & Logistics Warehouses',
      tag: 'HEAVY INDUSTRIAL',
      metric: 'UP TO 1,850 CFM',
      descAr:
        'مراوح الأسطح الطاردة المركزية ومراوح التفريغ الرأسي HEX RAPTOR & TORNADO المصممة للأحمال التشغيلية الشاقة، المصانع الكيميائية ومستودعات مدن هيئة (مدن) الصناعية.',
      descEn:
        'Heavy-duty centrifugal roof cowls and high-capacity vertical discharge ventilators (HEX RAPTOR & TORNADO) engineered for continuous duty in factory environments and MODON industrial cities.',
      image: '/assets/fan-raptor.webp',
      icon: 'factory',
      statsAr: 'أكثر من 180 مصنعاً ومستودعاً لوجستياً',
      statsEn: '180+ Industrial Facilities',
      systems: [
        { ar: 'مراوح أسطح طاردة مركزية HEX RAPTOR', en: 'HEX Raptor Centrifugal Cowls' },
        { ar: 'مراوح التفريغ الرأسي TORNADO', en: 'Tornado Vertical Discharge Fans' },
        { ar: 'محركات معزولة ومقاومة للأحمال الحرارية', en: 'Thermal & Dust Proof Motors' },
      ],
    },
    {
      id: 'hospitality',
      titleAr: 'مشاريع البنية التحتية والفنادق العالمية',
      titleEn: 'Mega Infrastructure & Hospitality Towers',
      tag: 'HOSPITALITY',
      metric: 'SBC 501 / SASO',
      descAr:
        'محطات تنقية مياه مركزية متعددة المراحل وأنظمة إدارة مياه الصرف بأعلى موثوقية هيدروليكية معتمدة لكبرى الفنادق والأبراج السكنية ومشاريع رؤية 2030.',
      descEn:
        'Central multi-stage water filtration plants, pressure balance boosters, and high-flow drainage engineering approved for flagship hotels and Saudi Vision 2030 giga-projects.',
      image: '/assets/filter.webp',
      icon: 'apartment',
      statsAr: 'أكثر من 150 مشروع بنية تحتية وفندقي',
      statsEn: '150+ Hospitality & Infrastructure',
      systems: [
        { ar: 'فلاتر تنقية مركزية نانوية متطورة', en: 'Multi-Stage Nano Filtration' },
        { ar: 'أنظمة رفع هيدروليكي متعددة الأطوار', en: 'High-Pressure Pumping Arrays' },
        { ar: 'اعتمادات معهد ومختبرات SASO', en: 'SASO Certified Test Standards' },
      ],
    },
  ];

  const rawProjects = reduxProjectsList && reduxProjectsList.length > 0 ? reduxProjectsList : initialProjects;

  // Priority: the "Project Sectors" editor in the CMS -> project records -> built-in defaults
  const cmsSectors =
    sectorsSec?.meta?.sectors && Array.isArray(sectorsSec.meta.sectors) && sectorsSec.meta.sectors.length > 0
      ? sectorsSec.meta.sectors
      : null;

  const projectSectors =
    !cmsSectors && rawProjects && Array.isArray(rawProjects) && rawProjects.length > 0
      ? rawProjects.map((p: any, idx: number) => {
          const fallback = defaultProjectSectors[idx] || defaultProjectSectors[0];
          return {
            id: p.slug || fallback.id,
            titleAr: p.title_ar || p.title || fallback.titleAr,
            titleEn: p.title_en || p.title || fallback.titleEn,
            tag: p.sector_tag || fallback.tag,
            metric: fallback.metric,
            descAr: p.description_ar || p.description || fallback.descAr,
            descEn: p.description_en || p.description || fallback.descEn,
            image: p.image || fallback.image,
            icon: fallback.icon,
            statsAr: p.client_name ? `الاعتماد: ${p.client_name}` : fallback.statsAr,
            statsEn: p.client_name ? `Approved: ${p.client_name}` : fallback.statsEn,
            systems: fallback.systems,
          };
        })
      : cmsSectors
      ? cmsSectors.map((s: any) => ({
          id: s.id || s.key?.toLowerCase() || 'residential',
          titleAr: s.title_ar || s.titleAr || '',
          titleEn: s.title_en || s.titleEn || '',
          tag: s.tag || s.key || '',
          metric: s.metric || 'VERIFIED STANDARD',
          descAr: s.desc_ar || s.descAr || '',
          descEn: s.desc_en || s.descEn || '',
          image: s.image || '/assets/ventilation.webp',
          icon: s.icon || 'apartment',
          statsAr: s.stats_ar || s.statsAr || '',
          statsEn: s.stats_en || s.statsEn || '',
          systems: Array.isArray(s.systems)
            ? s.systems.map((sys: any) => ({
                ar: sys.ar || sys.name_ar || '',
                en: sys.en || sys.name_en || '',
              }))
            : [],
        }))
      : defaultProjectSectors;

  // Fallback Landmark Projects
  const defaultLandmarkProjects = [
    {
      nameAr: 'مجمعات نيوم السكنية المستقبلية',
      nameEn: 'NEOM Future Living Residential Complexes',
      locationAr: 'نيوم، المملكة العربية السعودية',
      locationEn: 'NEOM, Kingdom of Saudi Arabia',
      badge: 'GIGA PROJECT',
      icon: 'domain',
      systemsAr: 'أنظمة تهوية مجاري مخفية صامتة ومضخات رفع ذكية',
      systemsEn: 'Ultra-silent inline ventilation & smart inverter water pumps',
    },
    {
      nameAr: 'محطات ومرافق قطار الرياض',
      nameEn: 'Riyadh Metro Stations & Service Hubs',
      locationAr: 'الرياض، المملكة العربية السعودية',
      locationEn: 'Riyadh, Kingdom of Saudi Arabia',
      badge: 'INFRASTRUCTURE',
      icon: 'subway',
      systemsAr: 'مراوح طرد مركزي صناعية ثقيلة لمجاري ومرافق التفريغ',
      systemsEn: 'Heavy-duty centrifugal roof & exhaust air evacuators',
    },
    {
      nameAr: 'منتجعات وجهة البحر الأحمر الفاخرة',
      nameEn: 'Red Sea Global Luxury Resorts & Villas',
      locationAr: 'وجهة البحر الأحمر، المملكة العربية السعودية',
      locationEn: 'Red Sea Destination, KSA',
      badge: 'LUXURY HOSPITALITY',
      icon: 'hotel',
      systemsAr: 'محطات معالجة مياه متعددة المراحل وصفايات مقاومة للأملاح 304',
      systemsEn: 'Central water purification arrays & marine-grade 304 drains',
    },
    {
      nameAr: 'مجتمعات روشن وتطويرات الدرعية',
      nameEn: 'ROSHN Communities & Diriyah Development',
      locationAr: 'الرياض، المملكة العربية السعودية',
      locationEn: 'Riyadh, Kingdom of Saudi Arabia',
      badge: 'MASTER DEVELOPMENT',
      icon: 'location_city',
      systemsAr: 'حلول تهوية متوافقة مع كود البناء السعودي SBC 501',
      systemsEn: 'SBC 501 compliant ducted ventilation and kitchen extraction',
    },
  ];

  const landmarkProjects =
    landmarksSec?.meta?.landmarks && Array.isArray(landmarksSec.meta.landmarks) && landmarksSec.meta.landmarks.length > 0
      ? landmarksSec.meta.landmarks.map((l: any) => ({
          nameAr: l.name_ar || l.nameAr || '',
          nameEn: l.name_en || l.nameEn || '',
          locationAr: l.location_ar || l.locationAr || '',
          locationEn: l.location_en || l.locationEn || '',
          badge: l.badge || 'PROJECT',
          icon: l.icon || 'domain',
          systemsAr: l.systems_ar || l.systemsAr || '',
          systemsEn: l.systems_en || l.systemsEn || '',
        }))
      : defaultLandmarkProjects;

  // Fallback Trust Metrics
  const defaultTrustMetrics = [
    {
      value: '+1,500',
      labelAr: 'مشروع هندسي معتمد',
      labelEn: 'Accredited Projects in KSA',
      icon: 'verified',
    },
    {
      value: 'SBC 501',
      labelAr: 'مطابق لكود البناء السعودي',
      labelEn: 'Saudi Building Code Compliant',
      icon: 'fact_check',
    },
    {
      value: '5 YEARS',
      labelAr: 'استبدال فوري دون انتظار',
      labelEn: 'Direct Showroom Replacement',
      icon: 'workspace_premium',
    },
    {
      value: '24 HOURS',
      labelAr: 'دراسة هندسية وجداول BOQ',
      labelEn: 'Fast Turnaround BOQ Review',
      icon: 'bolt',
    },
  ];

  const rawMetrics =
    heroSec?.meta?.metrics && Array.isArray(heroSec.meta.metrics) && heroSec.meta.metrics.length > 0
      ? heroSec.meta.metrics
      : metricsSec?.meta?.metrics && Array.isArray(metricsSec.meta.metrics) && metricsSec.meta.metrics.length > 0
      ? metricsSec.meta.metrics
      : null;

  const trustMetrics = rawMetrics
    ? rawMetrics.map((m: any) => ({
        value: m.value,
        labelAr: m.label_ar || m.labelAr || '',
        labelEn: m.label_en || m.labelEn || '',
        icon: m.icon || 'verified',
      }))
    : defaultTrustMetrics;

  return (
    <div className="w-full">
      {/* ================= HERO SECTION ================= */}
      <section data-cms-section="projects_hero" data-cms-sections="projects_trust_metrics" className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-16 sm:py-16 md:py-24 border-b border-surface-container-high/60">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || '/assets/about-robotics.webp'}
            alt="HEX Engineering Robotics & Infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-36 right-1/4 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[150px]" />
          <div className="absolute top-1/2 left-10 w-[320px] h-[320px] bg-secondary/10 rounded-full blur-[130px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-label-technical text-xs text-tertiary">
            <Link href="/" className="hover:text-primary transition-colors">
              <T ar="الرئيسية" en="Home" />
            </Link>
            <span>/</span>
            <span className="text-secondary font-bold">
              {heroSec?.meta?.breadcrumb_label_ar && heroSec?.meta?.breadcrumb_label_en ? (
                <T ar={heroSec.meta.breadcrumb_label_ar} en={heroSec.meta.breadcrumb_label_en} />
              ) : (
                <T ar="المشاريع والاعتمادات" en="Projects & Accreditations" />
              )}
            </span>
          </div>

          {/* Badge & Title */}
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {heroSec?.meta?.tag || 'PROJECTS & ACCREDITATIONS // KSA VISION 2030'}
              </span>
            </div>

            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold leading-[1.2] sm:leading-[1.15] tracking-tight text-balance">
              {heroSec ? (
                isArabic ? (heroSec.title_ar || heroSec.title) : (heroSec.title_en || heroSec.title)
              ) : (
                <T
                  ar="حلول هندسية معتمدة لكبرى مشاريع المملكة"
                  en="Certified Engineering Solutions for Major KSA Projects"
                />
              )}
            </h1>

            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {heroSec ? (
                isArabic
                  ? (heroSec.subtitle_ar || heroSec.subtitle || heroSec.content_ar)
                  : (heroSec.subtitle_en || heroSec.subtitle || heroSec.content_en)
              ) : (
                <T
                  ar="أكثر من 1,500 منشأة ومجمع نوعي في الرياض، جدة، الدمام، ونيوم، مدعومة باعتمادات المكاتب الاستشارية الكبرى وكود البناء السعودي (SBC 501) مع ضمان الاستبدال الفوري لمدة 5 سنوات."
                  en="Over 1,500 prestigious installations across Riyadh, Jeddah, Dammam, and NEOM, backed by top engineering consultant approvals, SBC 501 compliance, and 5-year immediate replacement warranties."
                />
              )}
            </p>
          </div>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 pt-4 border-t border-surface-container-high/60">
            {trustMetrics.map((metric, i) => (
              <div
                key={i}
                className="p-3 sm:p-4 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/70 shadow-sm flex items-center gap-2.5 sm:gap-3.5 min-w-0"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-xl sm:text-2xl">{metric.icon}</span>
                </div>
                <div className="min-w-0">
                  <span className="block font-label-metric text-base sm:text-xl font-bold text-on-surface truncate">
                    {metric.value}
                  </span>
                  <span className="block font-body-sm text-[11px] sm:text-xs text-tertiary truncate">
                    <T ar={metric.labelAr} en={metric.labelEn} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTORS GRID WITH RICH IMAGERY ================= */}
      <section data-cms-sections="projects_sectors_grid projects_reference_clients projects_landmarks projects_cta" className="w-full bg-surface py-14 sm:py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-margin space-y-12 sm:space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-surface-container-high/60 pb-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider">
                {sectorsSec
                  ? isArabic
                    ? sectorsSec.subtitle_ar || sectorsSec.subtitle || 'SECTOR SPECIFIC SOLUTIONS'
                    : sectorsSec.subtitle_en || sectorsSec.subtitle || 'SECTOR SPECIFIC SOLUTIONS'
                  : 'SECTOR SPECIFIC SOLUTIONS'}
              </span>
              <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-headline-lg font-bold text-on-surface">
                {sectorsSec ? (
                  isArabic ? (sectorsSec.title_ar || sectorsSec.title) : (sectorsSec.title_en || sectorsSec.title)
                ) : (
                  <T
                    ar="القطاعات الهندسية المتخصصة لأنظمة HEX"
                    en="Specialized Engineering Sectors for HEX Systems"
                  />
                )}
              </h2>
            </div>
            <p className="font-body-sm text-xs sm:text-sm text-tertiary max-w-md">
              {sectorsSec ? (
                isArabic ? (sectorsSec.content_ar || sectorsSec.content) : (sectorsSec.content_en || sectorsSec.content)
              ) : (
                <T
                  ar="نصمم ونورد معدات متكاملة مصممة خصيصاً لمتطلبات كل قطاع من درجات الحرارة والأحمال الهيدروليكية."
                  en="We engineer and supply integrated equipment tailored to the unique thermal and hydraulic requirements of each sector."
                />
              )}
            </p>
          </div>

          {/* Architectural Sector Cards in 1 Row of 4 Cards (Matching Homepage Style) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {projectSectors.map((sec, idx) => (
              <article
                key={sec.id}
                className="group relative bg-surface-container-low/90 backdrop-blur-md rounded-2xl border border-surface-container-high/80 overflow-hidden shadow-md hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Frame with Floating Technical Badges */}
                  <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                    <LazyImage
                      src={sec.image}
                      alt={sec.titleEn}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient Overlay for Crisp Text Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none" />

                    {/* Top Start: Tag */}
                    <span className="absolute top-2.5 start-2.5 font-label-technical text-[10px] tracking-wider uppercase font-bold px-2.5 py-0.5 rounded-full bg-surface-container-lowest/90 text-on-surface backdrop-blur-md border border-white/10 shadow-sm">
                      {sec.tag}
                    </span>

                    {/* Top End: Metric Highlight */}
                    <span className="absolute top-2.5 end-2.5 font-label-metric text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 rounded-full bg-primary-container text-white shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span>{sec.metric}</span>
                    </span>

                    {/* Bottom Bar inside Image Frame */}
                    <div className="absolute bottom-2.5 start-2.5 end-2.5 flex items-center justify-between text-white text-[11px] font-label-metric">
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 max-w-full">
                        <span className="material-symbols-outlined text-[14px] text-secondary shrink-0">
                          {sec.icon}
                        </span>
                        <span className="truncate"><T ar={sec.statsAr} en={sec.statsEn} /></span>
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-2.5">
                    <h3 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      <T ar={sec.titleAr} en={sec.titleEn} />
                    </h3>

                    <p className="font-body-sm text-xs sm:text-sm text-tertiary line-clamp-3 leading-relaxed">
                      <T ar={sec.descAr} en={sec.descEn} />
                    </p>

                    {/* Deployed Systems Chips */}
                    <div className="space-y-1.5 pt-1">
                      <span className="font-label-technical text-[10.5px] text-secondary font-bold block uppercase tracking-wider">
                        <T ar="الأنظمة المعتمدة:" en="Approved Systems:" />
                      </span>
                      <div className="flex flex-col gap-1">
                        {sec.systems.slice(0, 2).map((sys: any, sIdx: number) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-surface-container text-on-surface text-[11px] font-body-sm border border-surface-container-high/80 truncate"
                          >
                            <span className="material-symbols-outlined text-secondary text-[13px] shrink-0">
                              check_circle
                            </span>
                            <span className="truncate"><T ar={sys.ar} en={sys.en} /></span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-4 sm:px-5 pb-4 pt-2.5 border-t border-surface-container-high/60 flex items-center justify-between">
                  <Link
                    href={`/contact?sector=${encodeURIComponent(sec.id)}&project=${encodeURIComponent(sec.titleEn)}`}
                    className="inline-flex items-center gap-1.5 text-primary hover:text-inverse-primary font-body-sm text-xs font-bold transition-all group/link"
                  >
                    <span>
                      <T
                        ar="طلب اعتماد وتوصيف"
                        en="Request Submittal & Specs"
                      />
                    </span>
                    <span className="material-symbols-outlined text-sm transition-transform group-hover/link:translate-x-1 rtl:group-hover/link:-translate-x-1">
                      arrow_forward
                    </span>
                  </Link>
                  <span className="text-[10px] uppercase font-mono text-tertiary">
                    SEC.0{idx + 1}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* ================= ICONIC MEGA PROJECTS SHOWCASE ================= */}
          <div className="pt-8 sm:pt-12 space-y-6">
            <div className="space-y-1 max-w-xl">
              <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider">
                {landmarksSec
                  ? isArabic
                    ? landmarksSec.subtitle_ar || landmarksSec.subtitle || 'FEATURED LANDMARKS'
                    : landmarksSec.subtitle_en || landmarksSec.subtitle || 'FEATURED LANDMARKS'
                  : 'FEATURED LANDMARKS'}
              </span>
              <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
                {landmarksSec ? (
                  isArabic ? (landmarksSec.title_ar || landmarksSec.title) : (landmarksSec.title_en || landmarksSec.title)
                ) : (
                  <T
                    ar="معالم ومشاريع عملاقة تعتمد أنظمة HEX"
                    en="Iconic Saudi Landmarks Powered by HEX"
                  />
                )}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {landmarkProjects.map((p, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high shadow-sm hover:border-secondary/50 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-label-metric text-[10px] font-bold px-2 py-0.5 rounded bg-secondary/15 text-secondary">
                        {p.badge}
                      </span>
                      <span className="material-symbols-outlined text-tertiary text-lg">
                        {p.icon}
                      </span>
                    </div>

                    <h4 className="font-headline-sm text-base font-bold text-on-surface line-clamp-2">
                      <T ar={p.nameAr} en={p.nameEn} />
                    </h4>

                    <p className="font-body-sm text-xs text-tertiary flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-primary">location_on</span>
                      <span><T ar={p.locationAr} en={p.locationEn} /></span>
                    </p>
                  </div>

                  <div className="pt-3 border-t border-surface-container-high/60 flex items-center justify-between gap-2">
                    <p className="text-[11px] font-label-metric text-on-surface-variant line-clamp-1 flex-1">
                      <T ar={p.systemsAr} en={p.systemsEn} />
                    </p>
                    <Link
                      href={`/contact?project=${encodeURIComponent(p.nameEn || p.nameAr)}`}
                      className="inline-flex items-center gap-1 text-[11px] font-label-technical font-bold text-primary hover:text-inverse-primary shrink-0 transition-colors group/quote"
                      title={isArabic ? 'طلب تسعيرة واعتماد' : 'Request Quote & Submittal'}
                    >
                      <span>
                        <T ar="طلب تسعيرة" en="Request Quote" />
                      </span>
                      <span className="material-symbols-outlined text-[13px] transition-transform group-hover/quote:translate-x-0.5 rtl:group-hover/quote:-translate-x-0.5">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= INTERACTIVE CONSULTATION CTA BANNER ================= */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-8 sm:p-12 border border-surface-container-high shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-start">
            <div className="absolute -top-16 -end-16 w-56 h-56 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -start-16 w-56 h-56 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 text-primary font-label-technical text-xs font-bold">
                <span className="material-symbols-outlined text-sm">engineering</span>
                <span>
                  {ctaSec
                    ? isArabic
                      ? ctaSec.subtitle_ar || ctaSec.subtitle || 'ENGINEERING SUBMITTALS // CAD & BIM'
                      : ctaSec.subtitle_en || ctaSec.subtitle || 'ENGINEERING SUBMITTALS // CAD & BIM'
                    : 'ENGINEERING SUBMITTALS // CAD & BIM'}
                </span>
              </div>

              <h3 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">
                {ctaSec ? (
                  isArabic ? (ctaSec.title_ar || ctaSec.title) : (ctaSec.title_en || ctaSec.title)
                ) : (
                  <T
                    ar="هل تعمل على إعداد كراسة مواصفات أو جدول كميات (BOQ) لمشروعك؟"
                    en="Preparing Project Specifications or BOQ Schedule?"
                  />
                )}
              </h3>

              <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed">
                {ctaSec ? (
                  isArabic
                    ? (ctaSec.content_ar || ctaSec.content || ctaSec.subtitle_ar)
                    : (ctaSec.content_en || ctaSec.content || ctaSec.subtitle_en)
                ) : (
                  <T
                    ar="يساعدك مهندسو المشاريع في HEX في حساب تدفق الهواء، ضغوط المضخات الاستاتيكية، وتوفير نماذج CAD و Revit BIM المعتمدة خلال 24 ساعة."
                    en="HEX project engineers assist MEP consultants with airflow sizing, static pressure loss calculations, and certified CAD/BIM Revit families within 24 hours."
                  />
                )}
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 w-full lg:w-auto shrink-0">
              <Link
                href="/contact?type=boq"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">calendar_month</span>
                <span>
                  {ctaSec?.meta?.cta_primary ? (
                    isArabic
                      ? ctaSec.meta.cta_primary.label_ar || 'احجز استشارة مشروع مجانية'
                      : ctaSec.meta.cta_primary.label_en || 'Book Free Project Consultation'
                  ) : (
                    <T ar="احجز استشارة مشروع مجانية" en="Book Free Project Consultation" />
                  )}
                </span>
              </Link>
              <Link
                href={ctaSec?.meta?.cta_secondary?.url || '/cfm-calculator'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface font-body-sm text-sm font-semibold hover:bg-surface-container-high transition-all active:scale-95 shadow-sm"
              >
                <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                <span>
                  {ctaSec?.meta?.cta_secondary ? (
                    isArabic
                      ? ctaSec.meta.cta_secondary.label_ar || 'حساب CFM للمشروع'
                      : ctaSec.meta.cta_secondary.label_en || 'Calculate Project CFM'
                  ) : (
                    <T ar="حساب CFM للمشروع" en="Calculate Project CFM" />
                  )}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
