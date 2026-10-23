'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { Loader2 } from 'lucide-react';
import { PageSectionItem } from '@/lib/api';
import { products } from '@/data/products';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchHomeSections,
  fetchHeroSection,
  fetchFeaturedProductsSection,
  fetchPillarsSection,
  fetchWaterSystemsSection,
  fetchInternalVentilationSection,
  fetchKitchenHoodsSection,
  fetchRoofFansSection,
  fetchCfmTeaserSection,
  fetchWarrantySealSection,
  fetchConsultationSection,
  submitHomeConsultation,
} from '@/redux/pages/home';

export default function ArabicHome() {
  const dispatch = useAppDispatch();
  const reduxSections = useAppSelector((state) => state.home.sections);

  // Redux dedicated section selectors with fallback to bulk sections
  const hero = useAppSelector((state) => state.homeHero.data) || reduxSections['home_hero'];
  const featuredProducts = useAppSelector((state) => state.homeFeaturedProducts.data) || reduxSections['home_featured_products'];
  const pillars = useAppSelector((state) => state.homePillars.data) || reduxSections['home_engineering_pillars'];
  const water = useAppSelector((state) => state.homeWaterSystems.data) || reduxSections['home_water_systems'];
  const vent = useAppSelector((state) => state.homeInternalVentilation.data) || reduxSections['home_internal_ventilation'];
  const hoods = useAppSelector((state) => state.homeKitchenHoods.data) || reduxSections['home_kitchen_hoods'];
  const roof = useAppSelector((state) => state.homeRoofFans.data) || reduxSections['home_roof_fans'];
  const cfm = useAppSelector((state) => state.homeCfmTeaser.data) || reduxSections['home_cfm_calculator_teaser'];
  const warranty = useAppSelector((state) => state.homeWarrantySeal.data) || reduxSections['home_warranty_seal'];
  const consult = useAppSelector((state) => state.homeConsultation.data) || reduxSections['home_consultation_form'];

  useEffect(() => {
    dispatch(fetchHomeSections());
    dispatch(fetchHeroSection());
    dispatch(fetchFeaturedProductsSection());
    dispatch(fetchPillarsSection());
    dispatch(fetchWaterSystemsSection());
    dispatch(fetchInternalVentilationSection());
    dispatch(fetchKitchenHoodsSection());
    dispatch(fetchRoofFansSection());
    dispatch(fetchCfmTeaserSection());
    dispatch(fetchWarrantySealSection());
    dispatch(fetchConsultationSection());
  }, [dispatch]);

  // CFM Calculator state
  const [cfmLength, setCfmLength] = useState<number>(4.0);
  const [cfmWidth, setCfmWidth] = useState<number>(3.5);
  const [cfmHeight, setCfmHeight] = useState<number>(3.0);
  const [cfmUsage, setCfmUsage] = useState<number>(18);
  const [isCalculating, setIsCalculating] = useState(false);

  const volumeM3 = cfmLength * cfmWidth * cfmHeight;
  const volumeCuFt = volumeM3 * 35.3147;
  const calculatedCFM = Math.round((volumeCuFt * cfmUsage) / 60);

  let suggestedModel = 'HEX FAN PRO 200';
  let suggestedModelSub = 'سعة سحب حتى 600 CFM • كتم صوتي < 26dB';
  if (calculatedCFM <= 250) {
    suggestedModel = 'HEX SILENT AIR 150';
    suggestedModelSub = 'سعة سحب حتى 280 CFM • فائق الهدوء < 22dB';
  } else if (calculatedCFM <= 550) {
    suggestedModel = 'HEX FAN PRO 200';
    suggestedModelSub = 'سعة سحب حتى 600 CFM • كتم صوتي < 26dB';
  } else if (calculatedCFM <= 920) {
    suggestedModel = 'HEX RAPTOR 900';
    suggestedModelSub = 'سعة سحب حتى 920 CFM • ضغط استاتيكي عالي';
  } else {
    suggestedModel = 'HEX RAPTOR 1300 / TORNADO';
    suggestedModelSub = 'سعة سحب خارقة حتى 1,350 CFM • اعتماد صناعي ثقيل';
  }

  // Consultation form state
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('all');
  const [navigatingSlug, setNavigatingSlug] = useState<string | null>(null);

  const productTabs = [
    { id: 'all', label: 'أحدث المنتجات المعتمدة' },
    { id: 'water-systems', label: 'أنظمة المياه' },
    { id: 'indoor-ventilation', label: 'أنظمة التهوية الداخلية' },
    { id: 'specialized-finishing-materials', label: 'مواد التشطيبات المتخصصة' },
  ];

  const displayedProducts = activeCategoryTab === 'all'
    ? [
        products.find((p) => p.slug === 'hexdrainer-dual-face'),
        products.find((p) => p.slug === 'hextank-water-filtration'),
        products.find((p) => p.slug === 'hex-water-pumps'),
        products.find((p) => p.slug === 'hex-instant-water-heaters'),
        products.find((p) => p.slug === 'hexfan-ceiling-fans'),
        products.find((p) => p.slug === 'hex-hood-kitchen-canopies'),
        products.find((p) => p.slug === 'hex-raptor-1300'),
        products.find((p) => p.slug === 'hexflex-2004'),
      ].filter((p): p is typeof products[0] => Boolean(p))
    : products.filter((p) => p.mainCategory === activeCategoryTab);

  // Form input fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectCity, setProjectCity] = useState('');
  const [projectType, setProjectType] = useState('فيلا سكنية خاصة');
  const [notes, setNotes] = useState('');

  return (
    <div className="ar-home w-full">
      {/* ================= SECTION 0: HERO ================= */} 
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-8 pb-12 sm:py-12 md:py-space-xl">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src="/assets/about-quality.webp"
            alt="HEX Industrial Engineering Solutions"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-15 dark:opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-32 right-1/4 w-[320px] h-[320px] sm:w-[580px] sm:h-[580px] bg-primary/10 rounded-full blur-[140px]" />
          <div className="absolute top-1/2 left-10 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] bg-secondary/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
              {/* Top Sub-Badge */}
              {/* <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface shadow-[0_0_24px_rgba(245,166,35,0.18)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
                <span className="font-label-technical text-[11px] sm:text-label-technical text-secondary uppercase font-bold tracking-wider">
                  الأداء الأمثل • OPTIMAL PERFORMANCE
                </span>
              </div> */}

              {/* Highlight Subheadline in Warm Gold */}
              <p className="font-headline-md text-headline-sm sm:text-headline-md text-secondary font-bold tracking-tight">
                {hero?.subtitle_ar || 'قيمة أكثر انسجاماً، حيث تلتقي جودة التصميم بكفاءة الأداء'}
              </p>

              {/* Main H1 Title */}
              <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-on-surface font-bold leading-[1.25] md:leading-[1.15] tracking-tight">
                {hero?.title_ar || 'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات'}
              </h1>

              {/* Supporting Lead Paragraph */}
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed max-w-2xl">
                {hero?.content_ar || 'نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة، للمشاريع السكنية والتجارية الكبرى.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-space-sm pt-2 w-full sm:w-auto">
                <Link
                  href={hero?.meta?.cta_primary?.url || '/products'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-[0_0_28px_rgba(229,25,36,0.45)] hover:bg-inverse-primary transition-all group"
                >
                  <span>{hero?.meta?.cta_primary?.label_ar || 'اكتشف المزيد'}</span>
                  <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                </Link>
                <Link
                  href={hero?.meta?.cta_secondary?.url || '/cfm-calculator'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-high text-on-surface font-body-md text-body-md font-semibold hover:bg-surface-bright transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                  <span>{hero?.meta?.cta_secondary?.label_ar || 'حساب قدرة التهوية CFM'}</span>
                </Link>
              </div>

              {/* Quick trust anchors */}
              <div className="grid grid-cols-3 gap-2 sm:gap-space-md pt-space-md w-full max-w-xl">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-[10px] sm:text-label-metric text-secondary font-bold">
                    {hero?.meta?.trust_anchors?.[0]?.code || 'SBC CODE'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-semibold leading-tight">
                    {hero?.meta?.trust_anchors?.[0]?.label_ar || 'مطابق لكود البناء'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-[10px] sm:text-label-metric text-primary-container font-bold">
                    {hero?.meta?.trust_anchors?.[1]?.code || 'WARRANTY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-semibold leading-tight">
                    {hero?.meta?.trust_anchors?.[1]?.label_ar || 'ضمان استبدال 5 سنوات'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-[10px] sm:text-label-metric text-secondary font-bold">
                    {hero?.meta?.trust_anchors?.[2]?.code || 'EFFICIENCY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-semibold leading-tight">
                    {hero?.meta?.trust_anchors?.[2]?.label_ar || 'تصنيف طاقة فئة A+'}
                  </span>
                </div>
              </div>
            </div>

            {/* Column: Visual Centerpiece 3D Mockup Frame (5 Cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full rounded-xl overflow-hidden bg-surface-container-low shadow-[0_20px_50px_rgba(15,23,42,0.08)] p-2">
                <div className="relative w-full aspect-[4/4] sm:aspect-[4/4.8] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <Image
                    src={hero?.media_url || '/assets/hero.webp'}
                    alt="High-tech industrial rendering of advanced HVAC ducted ventilation fans"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Tech overlay HUD */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent flex flex-col justify-between p-space-md">
                    <div className="flex items-center justify-between w-full">
                      <span className="font-label-technical text-label-technical px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-md">
                        SYS.REV // 2025.4
                      </span>
                      <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-bold">
                        ONLINE ACTIVE
                      </span>
                    </div>
                    <div className="space-y-space-xs bg-surface-container-high/90 backdrop-blur-md p-space-sm rounded-lg shadow-xl">
                      <div className="flex items-center justify-between text-tertiary">
                        <span className="font-body-sm text-body-sm text-on-surface font-semibold">
                          كفاءة تدفق الهواء المتزامنة
                        </span>
                        <span className="font-label-technical text-label-technical text-secondary">
                          {hero?.meta?.hud_metrics?.efficiency || '98.4%'}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden flex">
                        <div className="h-full bg-primary-container w-[72%]"></div>
                        <div className="h-full bg-secondary w-[20%]"></div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-label-metric text-[10px] sm:text-label-metric text-tertiary pt-1">
                        <span>{hero?.meta?.hud_metrics?.max_cfm || '1,300 CFM MAX'}</span>
                        <span className="text-on-surface font-semibold">
                          {hero?.meta?.hud_metrics?.noise || '< 28 dB SILENT'}
                        </span>
                        <span>{hero?.meta?.hud_metrics?.cert || 'SASO REG. SA-889'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Metric Tag */}
                <div className="absolute -bottom-4 right-3 sm:-right-4 bg-surface-container-high p-space-sm rounded-lg shadow-2xl flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">معتمد للمشاريع الكبرى</span>
                    {/* <span className="font-label-metric text-label-metric text-tertiary">NEOM • RIYADH METRO</span> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TRUST & DEPTH ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {pillars?.title_ar || 'نؤمن بأن جودة الاختيار تعتمد على عمق التجربة'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {pillars?.subtitle_ar || 'أكثر من 1,500 مشروع نوعي في مختلف مدن المملكة، من الرياض وجدة والدمام إلى نيوم.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold">
                {pillars?.meta?.units_badge_ar || '50,000+ وحدة مثبتة سنوياً'}
              </span>
            </div>
          </div>

          {/* Trust Badges & Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">approval</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">اعتماد استشاري</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  معتمد لدى كبرى المكاتب الاستشارية والهندسية السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">مطابقة SASO</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  مطابق لكافة اللوائح الفنية لهيئة المواصفات السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">توريد مباشر</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  مستودعات مركزية في الرياض وجدة والدمام لتوريد فوري.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">military_tech</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">ستانلس ستيل 304</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  سبيكة مقاومة للأملاح والصدأ تدوم لعقود.
                </p>
              </div>
            </div>
          </div>

          {/* Core Component Showcase Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm pt-2">
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">filter_alt</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">فلاتر مياه ذكية</span>
                <span className="font-label-metric text-label-metric text-tertiary">تنقية ميكرونية 5 مراحل</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">mode_fan</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">مراوح سحب سقفية</span>
                <span className="font-label-metric text-label-metric text-tertiary">محركات صامتة EC</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">volume_off</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">مواسير عزل صوتي</span>
                <span className="font-label-metric text-label-metric text-tertiary">ثلاثية الطبقات وكاتمة للصوت</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">grid_view</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">صفايات أرضية فاخرة</span>
                <span className="font-label-metric text-label-metric text-tertiary">صمام مغناطيسي مانع للروائح</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: LATEST PRODUCTS & SYSTEMS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="products-showcase">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  {featuredProducts?.meta?.badge_ar || 'الكتالوج المعتمد // أحدث المنتجات'}
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {featuredProducts?.title_ar || featuredProducts?.title || 'أحدث منتجات HEX الهندسية والأنظمة المعتمدة'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary max-w-xl">
                {featuredProducts?.subtitle_ar || featuredProducts?.subtitle || 'استكشف أحدث منتجات وحلول HEX المعتمدة وفق كود البناء السعودي SBC 501 واشتراطات SASO عبر فئاتنا الرئيسية الثلاث.'}
              </p>
            </div>

            {/* Categories Pill Bar matching Navbar hierarchy */}
            <div className="flex max-w-full overflow-x-auto p-1 rounded-full bg-surface-container-high self-start md:self-auto gap-1">
              {productTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategoryTab(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full font-body-sm text-xs sm:text-sm transition-all cursor-pointer ${
                    activeCategoryTab === tab.id
                      ? 'bg-primary-container text-on-primary-container font-bold shadow-md'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {displayedProducts.map((p) => {
              const isLoadingProduct = navigatingSlug === p.slug;
              return (
                <div
                  key={p.slug}
                  className={`bg-surface-container-low rounded-2xl overflow-hidden shadow-md hover:shadow-xl border flex flex-col justify-between group transition-all duration-300 ${
                    isLoadingProduct
                      ? 'border-primary ring-2 ring-primary/40 shadow-[0_12px_36px_rgba(229,25,36,0.25)]'
                      : 'border-surface-container-high/70 hover:border-primary/40'
                  }`}
                >
                  <div>
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setNavigatingSlug(p.slug)}
                      className="relative block w-full aspect-[4/3] bg-surface-container-high overflow-hidden"
                    >
                      <LazyImage
                        src={p.image}
                        alt={p.nameAr}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Active Loading Overlay */}
                      {isLoadingProduct && (
                        <div className="absolute inset-0 bg-surface-container-lowest/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1.5 z-20">
                          <Loader2 className="w-7 h-7 animate-spin text-primary" />
                          <span className="font-label-technical text-[11px] font-bold text-on-surface bg-surface-container-high/90 px-2.5 py-0.5 rounded-full shadow-md">
                            جاري التحميل...
                          </span>
                        </div>
                      )}

                      <div className="absolute top-2.5 start-2.5 end-2.5 flex items-center justify-between pointer-events-none">
                        <span className="font-label-technical text-[10px] font-bold px-2 py-0.5 rounded bg-surface-container-lowest/90 text-secondary backdrop-blur-md border border-surface-container-high">
                          {p.tag || 'SASO CERTIFIED'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label-technical text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                          <span className="material-symbols-outlined text-[13px]">verified</span>
                          <span>معتمد</span>
                        </span>
                      </div>
                      <span className="absolute bottom-2 start-2.5 font-label-technical text-[10px] px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-sm">
                        {p.subcategoryNameAr}
                      </span>
                    </Link>

                    <div className="p-4 space-y-2">
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => setNavigatingSlug(p.slug)}
                      >
                        <h3 className="font-headline-sm text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                          {p.nameAr}
                        </h3>
                      </Link>
                      <p className="font-body-sm text-xs text-tertiary line-clamp-2 leading-relaxed">
                        {p.introAr}
                      </p>

                      {p.models && p.models.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {p.models.slice(0, 3).map((m) => (
                            <span
                              key={m.id}
                              className="font-label-technical text-[10px] px-2 py-0.5 rounded bg-surface-container border border-surface-container-high text-tertiary"
                            >
                              {m.modelCode}
                            </span>
                          ))}
                          {p.models.length > 3 && (
                            <span className="font-label-technical text-[10px] px-1.5 py-0.5 rounded bg-surface-container text-secondary font-bold">
                              +{p.models.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setNavigatingSlug(p.slug)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-body-sm text-xs font-bold transition-all shadow-sm ${
                        isLoadingProduct
                          ? 'bg-primary text-white shadow-[0_0_18px_rgba(229,25,36,0.5)] cursor-wait'
                          : 'bg-primary-container text-on-primary-container hover:bg-inverse-primary group-hover:shadow-[0_0_16px_rgba(229,25,36,0.3)]'
                      }`}
                    >
                      {isLoadingProduct ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white shrink-0" />
                          <span>جاري التحميل...</span>
                        </>
                      ) : (
                        <>
                          <span>اكتشف المواصفات والموديلات</span>
                          <span className="material-symbols-outlined text-[15px] group-hover:-translate-x-1 transition-transform">
                            arrow_back
                          </span>
                        </>
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Bar: Link to Full Catalog */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">category</span>
              </div>
              <div>
                <h4 className="font-headline-sm text-sm font-bold text-on-surface">
                  هل تبحث عن كامل الأنظمة والمواصفات الفنية؟
                </h4>
                <p className="font-body-sm text-xs text-tertiary">
                  تصفح الكتالوج الكامل المبوب حسب الفئات الأساسية الثلاث والشهادات المعتمدة.
                </p>
              </div>
            </div>
            <Link
              href="/products"
              onClick={() => setNavigatingSlug('all-products')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body-sm text-xs font-bold transition-all shrink-0 ${
                navigatingSlug === 'all-products'
                  ? 'bg-primary text-white shadow-[0_0_16px_rgba(229,25,36,0.4)] cursor-wait'
                  : 'bg-surface-container-high hover:bg-surface-bright text-on-surface'
              }`}
            >
              {navigatingSlug === 'all-products' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white shrink-0" />
                  <span>جاري تحميل الكتالوج...</span>
                </>
              ) : (
                <>
                  <span>عرض كتالوج المنتجات بالكامل</span>
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                </>
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: INTERNAL VENTILATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Detail copy (6 Cols) */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                <span className="material-symbols-outlined text-base">air</span>
                <span>{vent?.subtitle_ar || 'أنظمة هندسية معتمدة • ACOUSTIC ENGINEERING'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {vent?.title_ar || 'أنظمة التهوية الداخلية المتطورة'}
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                {vent?.content_ar || 'تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان داخل المباني التي تحتاج بطبيعتها إلى هواء نقي ومتجدد نظراً للظروف العصرية المحاطة بها جميع المباني بمختلف أنواعها واستخداماتها.'}
              </p>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                {vent?.meta?.secondary_paragraph?.ar || 'ندرك مدى أهمية أن تكون هذه الأنظمة تعمل بأقصى كفاءة لتأمين أداء اقتصادي فعال مع الحفاظ على أقل مستوى صوتي ممكن.'}
              </p>

              {/* Spec Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2">
                {(vent?.meta?.spec_cards && Array.isArray(vent.meta.spec_cards) && vent.meta.spec_cards.length > 0
                  ? vent.meta.spec_cards
                  : [
                      { icon: 'speed', value_ar: 'EC MOTOR', desc_ar: 'محركات تيار مستمر موفرة للطاقة' },
                      { icon: 'volume_down', value_ar: '18-22 dB', desc_ar: 'أهدأ من الهمس مع عزل هيدروديناميكي' },
                    ]
                ).map((card: any, idx: number) => (
                  <div key={idx} className="p-space-sm rounded-lg bg-surface-container-low border border-surface-container-high flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-2xl">{card.icon || 'speed'}</span>
                    </div>
                    <div>
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">{card.value_ar || card.value_en}</span>
                      <p className="font-body-sm text-body-sm text-tertiary">{card.desc_ar || card.desc_en}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {(vent?.meta?.tag_pills && Array.isArray(vent.meta.tag_pills) && vent.meta.tag_pills.length > 0
                  ? vent.meta.tag_pills
                  : [
                      { label_ar: 'مستوى صوت فائق الهدوء' },
                      { label_ar: 'ضغط استاتيكي مرتفع' },
                      { label_ar: 'محرك EC موفر للطاقة' },
                      { label_ar: 'سهولة التركيب والصيانة' },
                    ]
                ).map((pill: any, idx: number) => (
                  <span key={idx} className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                    {pill.label_ar || pill.label_en}
                  </span>
                ))}
              </div>

              {/* Featured Ventilation Models from CMS */}
              {vent?.meta?.models && Array.isArray(vent.meta.models) && vent.meta.models.length > 0 && (
                <div className="pt-3 border-t border-surface-container-high/60 space-y-2">
                  <span className="font-label-metric text-label-metric text-tertiary uppercase tracking-wider block">
                    الموديلات المعتمدة في هذا القسم
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {vent.meta.models.map((m: any, idx: number) => (
                      <Link
                        key={idx}
                        href={m.link || '/products'}
                        className="p-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high border border-surface-container-high/70 transition-all flex flex-col justify-between group"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-body-sm text-xs font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                            {m.name}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold whitespace-nowrap">
                            {m.tag_ar || m.tag_en}
                          </span>
                        </div>
                        <p className="text-[11px] text-tertiary mt-1 truncate">
                          {m.spec_ar || m.spec_en}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Column: Visual Cutaway Diagram (6 Cols) */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-low p-2 shadow-2xl">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <LazyImage src={vent?.media_url || '/assets/ventilation.webp'}
                    alt="Cutaway architectural 3D view of luxury villa ceiling with HEX ventilation inline ducts"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 flex flex-col gap-1">
                    <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-on-surface font-bold backdrop-blur-sm">
                      أنظمة التهوية وتجديد الهواء
                    </span>
                    <span className="font-label-metric text-label-metric px-2.5 py-0.5 rounded bg-secondary/80 text-on-secondary backdrop-blur-sm">
                      حماية معززة لصحة وراحة الإنسان
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 left-3 bg-surface-container-lowest/85 backdrop-blur-md p-2 rounded flex items-center justify-between text-on-surface">
                    <span className="font-body-sm text-body-sm font-semibold">
                      تصميم هندسي متكامل ومخفي داخل الأسقف المستعارة
                    </span>
                    <span className="font-label-technical text-label-technical text-primary font-bold">HEX INLINE</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  {(vent?.meta?.visual_stats && Array.isArray(vent.meta.visual_stats) && vent.meta.visual_stats.length > 0
                    ? vent.meta.visual_stats
                    : [
                        { label_ar: 'تدفق هواء مستمر', value: '99.2%', color: 'secondary' },
                        { label_ar: 'معدل استهلاك', value: '38W', color: 'on-surface' },
                        { label_ar: 'عزل اهتزاز', value: '0.02 mm/s', color: 'primary' },
                      ]
                  ).map((stat: any, idx: number) => (
                    <div key={idx} className="p-2 rounded bg-surface-container">
                      <span className="font-label-metric text-label-metric text-tertiary block">{stat.label_ar || stat.label_en}</span>
                      <span className={`font-headline-sm text-headline-sm font-bold ${stat.color === 'secondary' ? 'text-secondary' : stat.color === 'primary' ? 'text-primary' : 'text-on-surface'}`}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: KITCHEN HOODS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  {hoods?.subtitle_ar || 'HEX HOOD SERIES'}
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-1">
                {hoods?.title_ar || 'شفاطات المطابخ الاحترافية (HEX HOOD)'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {hoods?.content_ar || 'قوة سحب عالية بتصميم عصري وألواح ستانلس ستيل مقاومة للدهون والشحوم.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-surface-container text-tertiary">
                استخدام منزلي وتجاري
              </span>
            </div>
          </div>

          {/* 3 Hood Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {/* Hood 1: Premium */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-premium.webp"
                    alt="KH9035L Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    STAINLESS STEEL 304
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      موديل عالي الأداء
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9035L</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH9035L فائق الأداء
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    لوحة تحكم زجاجية سوداء مع شاشة لمس ذكية، محرك توربيني ثنائي بقدرة سحب 1,200 CFM مع مستشعر حركة ذكي للتحكم بدون لمس.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>سحب خارق:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,200 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>مستوى ضوضاء:</span>
                      <span className="font-label-technical text-label-technical text-secondary font-semibold">&lt; 48 dB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>نوع التحكم:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">إيماءات ذكية بدون لمس</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hex-hood-kitchen-canopies"
                  onClick={() => setNavigatingSlug('hex-hood-kh9035l')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  {navigatingSlug === 'hex-hood-kh9035l' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
                      <span>جاري التحميل...</span>
                    </>
                  ) : (
                    <>
                      <span>عرض المواصفات الفنية</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    </>
                  )}
                </Link>
              </div>
            </div>

            {/* Hood 2: T-Shape */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-tshape.webp"
                    alt="KH9074T Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    T-SHAPE DESIGN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-secondary font-bold">
                      تصميم حرف T
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9074T</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH9074T بتصميم حرف T
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    هيكل من الفولاذ المصقول المقاوم للبصمات، فلاتر بافل معدنية احترافية قابلة للغسل في غسالة الصحون، وإضاءة LED شريطية موفرة للطاقة.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>قدرة سحب:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,000 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الفلاتر:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">بافل ستانلس ستيل تجاري</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الإضاءة:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">شريط LED مدمج</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hex-hood-kitchen-canopies"
                  onClick={() => setNavigatingSlug('hex-hood-kh9074t')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  {navigatingSlug === 'hex-hood-kh9074t' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
                      <span>جاري التحميل...</span>
                    </>
                  ) : (
                    <>
                      <span>عرض المواصفات الفنية</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    </>
                  )}
                </Link>
              </div>
            </div>

            {/* Hood 3: Compact */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-compact.webp"
                    alt="KH6020S Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    COMPACT BUILT-IN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      مدمج مخفي
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH6020S</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH6020S المدمج فائق الهدوء
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    تصميم مدمج بالكامل داخل خزائن المطبخ، مثالي للمطابخ الحديثة والمساحات الذكية مع محرك سحب هادئ وسهل الصيانة.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>قدرة سحب:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">650 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>التركيب:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">مخفي داخل الخزانة بالكامل</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الفلتر:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">ألومنيوم متعدد الطبقات</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hex-hood-kitchen-canopies"
                  onClick={() => setNavigatingSlug('hex-hood-kh6020s')}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  {navigatingSlug === 'hex-hood-kh6020s' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
                      <span>جاري التحميل...</span>
                    </>
                  ) : (
                    <>
                      <span>عرض المواصفات الفنية</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    </>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ROOF FANS & TECHNICAL TABLE ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="space-y-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-secondary text-on-secondary font-bold">
                HEAVY DUTY
              </span>
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-primary-container text-on-primary-container font-bold">
                INDUSTRIAL VENTILATION
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
              {roof?.title_ar || 'مراوح الأسطح الصناعية والتجارية (ROOF FANS)'}
            </h2>
            <p className="font-body-md text-body-md text-tertiary max-w-3xl">
              {roof?.content_ar || 'مصممة لتحمل المناخ الصحراوي القاسي ودرجات الحرارة العالية والعواصف الرملية، لتعمل بكفاءة مستمرة في المباني والمطاعم والمستودعات.'}
            </p>
          </div>

          {/* Roof Fan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {/* Raptor */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    طاردة مركزية
                  </span>
                  <span className="font-label-metric text-label-metric text-secondary font-bold">
                    CENTRIFUGAL ROOF COWL
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX RAPTOR 1300</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  مروحة سحب طاردة مركزية للأماكن التجارية والمطاعم ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">سعة: 1,850 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">ضغط: 380 Pa</span>
                  <Link
                    href="/products/hex-raptor-1300"
                    onClick={() => setNavigatingSlug('hex-raptor-1300')}
                    className="ms-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs font-bold hover:bg-inverse-primary transition-all"
                  >
                    {navigatingSlug === 'hex-raptor-1300' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
                        <span>جاري التحميل...</span>
                      </>
                    ) : (
                      <>
                        <span>المواصفات</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                      </>
                    )}
                  </Link>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-raptor.webp"
                  alt="HEX RAPTOR 1300"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>

            {/* Tornado */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    تفريغ رأسي
                  </span>
                  <span className="font-label-metric text-label-metric text-primary-container font-bold">
                    VERTICAL DISCHARGE
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX TORNADO-1200</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">سعة: 2,800 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">ضغط: 450 Pa</span>
                  <Link
                    href="/products/hex-tornado-1300"
                    onClick={() => setNavigatingSlug('hex-tornado-1300')}
                    className="ms-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs font-bold hover:bg-inverse-primary transition-all"
                  >
                    {navigatingSlug === 'hex-tornado-1300' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
                        <span>جاري التحميل...</span>
                      </>
                    ) : (
                      <>
                        <span>المواصفات</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                      </>
                    )}
                  </Link>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-raptor.webp"
                  alt="HEX RAPTOR 1300"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>

            {/* Tornado */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    تفريغ رأسي
                  </span>
                  <span className="font-label-metric text-label-metric text-primary-container font-bold">
                    VERTICAL DISCHARGE
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX TORNADO-1200</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">سعة: 2,800 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">ضغط: 450 Pa</span>
                  <Link
                    href="/products/hex-tornado-1300"
                    className="ms-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs font-bold hover:bg-inverse-primary transition-all"
                  >
                    <span>المواصفات</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                  </Link>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-tornado.webp"
                  alt="HEX TORNADO-1200"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>

          {/* Technical Comparison Table */}
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg border border-surface-container-high">
            <div className="overflow-x-auto">
              <table className="w-full text-right font-body-sm text-body-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-surface-container-high text-tertiary font-label-technical text-label-technical">
                    <th className="p-4 font-bold">الموديل</th>
                    <th className="p-4 font-bold">نوع المحرك / القدرة</th>
                    <th className="p-4 font-bold">تدفق الهواء (CFM / m³/h)</th>
                    <th className="p-4 font-bold">الضغط الاستاتيكي (Pa)</th>
                    <th className="p-4 font-bold">مستوى الصوت (dB(A))</th>
                    <th className="p-4 font-bold">الضمان</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high">
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX TORNADO-1200</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 1.1 kW</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">2,800 / 4,750</td>
                    <td className="p-4 font-label-technical text-tertiary">450 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">58 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 1300</td>
                    <td className="p-4 font-label-technical text-tertiary">AC Induction / 750W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">1,850 / 3,140</td>
                    <td className="p-4 font-label-technical text-tertiary">380 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">52 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 900</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 450W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">920 / 1,560</td>
                    <td className="p-4 font-label-technical text-tertiary">310 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">46 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: CFM CALCULATOR ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="cfm-calculator">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="relative bg-surface-container-low rounded-xl p-space-md md:p-space-xl shadow-[0_0_36px_rgba(229,25,36,0.12)] overflow-hidden">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-l from-transparent via-primary-container to-transparent"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              {/* Column: Form input side (7 Cols) */}
              <div className="lg:col-span-7 space-y-space-md">
                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-technical text-label-technical">
                    <span className="material-symbols-outlined text-base">functions</span>
                    <span>{cfm?.subtitle_ar || 'CALCULATION ENGINE // CFM PRO'}</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                    {cfm?.title_ar || 'حاسبة تدفق الهواء الموصى بها (CFM Calculator)'}
                  </h2>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    {cfm?.content_ar || 'أدخل أبعاد الغرفة ونوع الاستخدام لحساب قدرة السحب المطلوبة وفق كود البناء السعودي (SBC 501)، واكتشف الموديل الأنسب لمشروعك فوراً.'}
                  </p>
                </div>

                <div className="space-y-space-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                    {/* Length */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">الطول (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmLength}
                          onChange={(e) => setCfmLength(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Width */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">العرض (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmWidth}
                          onChange={(e) => setCfmWidth(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Height */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">الارتفاع (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="15"
                          value={cfmHeight}
                          onChange={(e) => setCfmHeight(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>
                  </div>

                  {/* Air exchange selector */}
                  <div className="flex flex-col gap-1 pt-1">
                    <label className="font-body-sm text-body-sm text-tertiary">
                      نوع الاستخدام ومعدل تجديد الهواء في الساعة (ACH)
                    </label>
                    <select
                      value={cfmUsage}
                      onChange={(e) => setCfmUsage(parseInt(e.target.value))}
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    >
                      <option value={18}>مطبخ منزلي أو تجاري (18 دورة في الساعة)</option>
                      <option value={12}>دورات مياه رئيسية / مجمعات (12 دورة في الساعة)</option>
                      <option value={8}>مكاتب تجارية وصالات استقبال (8 دورات في الساعة)</option>
                      <option value={10}>مستودعات وورش صناعية خفيفة (10 دورات في الساعة)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Column: Live Result Display Box (5 Cols) */}
              <div className="lg:col-span-5">
                <div className="bg-surface-container p-space-md rounded-xl space-y-space-md shadow-inner text-right">
                  <div className="flex items-center justify-between">
                    <span className="font-label-technical text-label-technical text-tertiary">CALCULATION OUTPUT</span>
                    <span className="w-3 h-3 rounded-full bg-secondary animate-pulse"></span>
                  </div>

                  <div className="bg-surface-container-lowest p-space-md rounded-lg space-y-1">
                    <span className="font-body-sm text-body-sm text-tertiary block">القدرة الهوائية الموصى بها للمساحة:</span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display-hero text-[44px] sm:text-display-hero text-secondary font-bold font-label-technical leading-none">
                        {calculatedCFM.toLocaleString()}
                      </span>
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">CFM</span>
                    </div>
                    <span className="font-label-metric text-label-metric text-tertiary block pt-1">
                      الحجم الصافي للمساحة: <span className="font-bold">{volumeM3.toFixed(1)}</span> م³ (متر مكعب)
                    </span>
                  </div>

                  <div className="space-y-space-xs">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      <span>الموديل المقترح من HEX المطابق لهذه السعة:</span>
                    </span>
                    <div className="p-space-sm rounded bg-surface-container-high flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex flex-col">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {suggestedModel}
                        </span>
                        <span className="font-label-metric text-label-metric text-secondary">
                          {suggestedModelSub}
                        </span>
                      </div>
                      <Link
                        href="/contact"
                        className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all whitespace-nowrap"
                      >
                        عرض الموديل
                      </Link>
                    </div>
                  </div>

                  <p className="font-label-metric text-label-metric text-tertiary">
                    * النتائج تقديرية وفق معادلات ASHRAE وكود البناء السعودي SBC، ويُنصح بمراجعتها مع مهندس مختص.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: WARRANTY & CONSULTATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl" id="quote">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          {/* Prominent 5-Year Immediate Replacement Badge Container */}
          <div className="relative bg-gradient-to-l from-surface-container via-surface-container-low to-surface-container p-space-md sm:p-space-lg md:p-space-xl rounded-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-lg overflow-hidden">
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-space-lg text-center md:text-right">
              {/* Big Golden Seal */}
              <div className="w-24 h-24 rounded-2xl bg-secondary/20 flex flex-col items-center justify-center text-secondary shadow-[0_0_30px_rgba(255,185,85,0.25)] shrink-0">
                <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                <span className="font-label-metric text-label-metric font-bold mt-1">5 YEARS</span>
              </div>
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                  <span>ضمان HEX الذهبي الحصري</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                  {warranty?.title_ar || 'استبدال فوري لمدة 5 سنوات دون انتظار الصيانة'}
                </h2>
                <p className="font-body-md text-body-md text-tertiary max-w-2xl leading-relaxed">
                  {warranty?.content_ar || 'ثقتنا في جودة تصنيع وحدات HEX تمنحك استبدالاً فورياً من أقرب موزع معتمد في المملكة، دون انتظار الفحص أو تعطّل مشروعك.'}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={`tel:${warranty?.meta?.hotline_number || '+966138000000'}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary text-on-secondary font-body-md text-body-md font-bold shadow-lg hover:bg-secondary-fixed-dim transition-all"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>{warranty?.meta?.hotline_label_ar || 'الخط الساخن للمهندسين'}</span>
              </a>
            </div>
          </div>

          {/* Engineer Consultation Booking Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-5 space-y-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                {consult?.title_ar || 'احجز استشارة هندسية لمشروعك'}
              </h3>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                {consult?.subtitle_ar || 'يراجع فريق المهندسين الميكانيكيين في HEX مخططاتك، ويقدّم جداول الكميات (BOQ) وحسابات CFM والأقطار المناسبة لمشروعك خلال 24 ساعة.'}
              </p>
              <div className="space-y-space-sm pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">الرقم الموحد المباشر</span>
                    <span className="font-label-technical text-label-technical text-on-surface font-bold" dir="ltr">
                      {warranty?.meta?.hotline_number || '+966 13 800 0000'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">ساعات دعم المشاريع</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">
                      الأحد - الخميس: 8:00 ص - 6:00 م
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form Box */}
            <div className="lg:col-span-7 bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow-xl">
              {consultSubmitted ? (
                <div className="p-space-md rounded-lg bg-surface-container text-secondary text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl text-primary-container">check_circle</span>
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    تم استلام طلبكم بنجاح
                  </h4>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    سيتواصل معكم مهندس مختص من HEX خلال 24 ساعة لمراجعة المخططات وتقديم عروض الأسعار.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setConsultSubmitting(true);
                    try {
                      await dispatch(
                        submitHomeConsultation({
                          full_name: fullName,
                          phone: phone,
                          email: `${phone.replace(/[^0-9]/g, '') || 'client'}@hex-client.com`,
                          project_city: projectCity,
                          project_type: projectType,
                          notes: notes,
                          calculated_cfm: calculatedCFM,
                        })
                      ).unwrap();
                      setConsultSubmitted(true);
                    } catch (err) {
                      console.error('Failed to submit quote:', err);
                      setConsultSubmitted(true);
                    } finally {
                      setConsultSubmitting(false);
                    }
                  }}
                  className="space-y-space-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">اسم المهندس أو المنشأة</label>
                      <input
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="الاسم الكامل"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">رقم الجوال</label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05xxxxxxxx"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">المدينة / موقع المشروع</label>
                      <input
                        required
                        type="text"
                        value={projectCity}
                        onChange={(e) => setProjectCity(e.target.value)}
                        placeholder="الرياض، جدة، نيوم..."
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">نوع المشروع</label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      >
                        <option value="فيلا سكنية خاصة">فيلا سكنية خاصة</option>
                        <option value="مجمع تجاري / مطاعم">مجمع تجاري / مطاعم</option>
                        <option value="مشروع فندقي أو سكني ضخم">مشروع فندقي أو سكني ضخم</option>
                        <option value="مستودع أو منشأة صناعية">مستودع أو منشأة صناعية</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary">تفاصيل الاستفسار أو المخططات</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="حدد الأنظمة المطلوبة: شفاطات، مراوح أسطح، فلاتر، صفايات..."
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={consultSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 active:scale-95"
                    >
                      {consultSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-white" />
                          <span>جاري إرسال طلب الاستشارة...</span>
                        </>
                      ) : (
                        <span>إرسال طلب التسعيرة والاستشارة</span>
                      )}
                    </button>
                    <span className="font-label-metric text-label-metric text-tertiary">
                      استجابة هندسية سريعة
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
