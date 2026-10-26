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
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-6 pb-16 sm:py-12 md:py-space-xl border-b border-surface-container-high/70">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-space-xl items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start gap-3 sm:gap-4 md:gap-space-md">
              {/* Top Eyebrow Technical Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                  {hero?.subtitle_ar || 'هندسة متناغمة // دقة متناهية وموثوقية لا تساوم'}
                </span>
              </div>

              {/* Main H1 Title */}
              <h1 className="font-display-hero text-[26px] sm:text-[34px] md:text-[44px] lg:text-[52px] font-extrabold text-on-surface leading-[1.22] sm:leading-[1.18] tracking-tight text-balance">
                {hero?.title_ar || 'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات'}
              </h1>

              {/* Supporting Lead Paragraph */}
              <p className="font-body-md text-xs sm:text-sm md:text-base text-tertiary leading-relaxed max-w-2xl">
                {hero?.content_ar || 'نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة، للمشاريع السكنية والتجارية الكبرى.'}
              </p>

              {/* Action Buttons: Primary first, Secondary second */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2 w-full sm:w-auto">
                <Link
                  href={hero?.meta?.cta_primary?.url || '/products'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-sm sm:text-base font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all group"
                >
                  <span>{hero?.meta?.cta_primary?.label_ar || 'اكتشف المنتجات'}</span>
                  <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                </Link>
                <Link
                  href={hero?.meta?.cta_secondary?.url || '/cfm-calculator'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface font-body-sm text-sm sm:text-base font-semibold hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
                >
                  <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                  <span>{hero?.meta?.cta_secondary?.label_ar || 'حساب قدرة التهوية CFM'}</span>
                </Link>
              </div>

              {/* Quick trust anchors in modern micro-cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 sm:pt-3 w-full max-w-xl">
                <div className="p-2 sm:p-2.5 rounded-xl bg-surface-container/60 border border-surface-container-high/70 flex flex-col justify-center">
                  <span className="font-label-metric text-[9px] sm:text-[10px] text-secondary font-bold uppercase tracking-wider truncate">
                    {hero?.meta?.trust_anchors?.[0]?.code || 'SBC CODE'}
                  </span>
                  <span className="font-body-sm text-[11px] sm:text-xs text-on-surface font-semibold leading-tight mt-0.5 line-clamp-2">
                    {hero?.meta?.trust_anchors?.[0]?.label_ar || 'مطابق لكود البناء'}
                  </span>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-surface-container/60 border border-surface-container-high/70 flex flex-col justify-center">
                  <span className="font-label-metric text-[9px] sm:text-[10px] text-primary-container font-bold uppercase tracking-wider truncate">
                    {hero?.meta?.trust_anchors?.[1]?.code || 'SASO CERT'}
                  </span>
                  <span className="font-body-sm text-[11px] sm:text-xs text-on-surface font-semibold leading-tight mt-0.5 line-clamp-2">
                    {hero?.meta?.trust_anchors?.[1]?.label_ar || 'شهادة ساسو SASO'}
                  </span>
                </div>
                <div className="p-2 sm:p-2.5 rounded-xl bg-surface-container/60 border border-surface-container-high/70 flex flex-col justify-center">
                  <span className="font-label-metric text-[9px] sm:text-[10px] text-secondary font-bold uppercase tracking-wider truncate">
                    {hero?.meta?.trust_anchors?.[2]?.code || '5Y WARRANTY'}
                  </span>
                  <span className="font-body-sm text-[11px] sm:text-xs text-on-surface font-semibold leading-tight mt-0.5 line-clamp-2">
                    {hero?.meta?.trust_anchors?.[2]?.label_ar || 'ضمان استبدال 5 سنوات'}
                  </span>
                </div>
              </div>
            </div>

            {/* Column: Visual Centerpiece 3D Mockup Frame (5 Cols) */}
            <div className="lg:col-span-5 relative pt-4 lg:pt-0">
              <div className="relative w-full rounded-2xl sm:rounded-3xl bg-surface-container-low shadow-[0_20px_50px_rgba(15,23,42,0.12)] p-2.5 sm:p-3.5 border border-surface-container-high/80 flex flex-col gap-2.5 sm:gap-3">
                {/* 3D Hardware Visual Frame */}
                <div className="relative w-full aspect-[4/3] sm:aspect-[4/3.2] rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container-lowest border border-surface-container-high/50 group">
                  <Image
                    src={hero?.media_url || '/assets/hero.webp'}
                    alt="تصميم هندسي عالي الكفاءة لمراوح وأنظمة التهوية الميكانيكية"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-surface-container-lowest/40 pointer-events-none" />

                  {/* Top Telemetry Overlay Pills */}
                  <div className="absolute top-2.5 sm:top-3 inset-x-2.5 sm:inset-x-3 flex items-center justify-between z-10 pointer-events-none">
                    <span className="font-label-technical text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-surface-container-lowest/90 text-secondary border border-secondary/25 backdrop-blur-md font-semibold tracking-wider shadow-sm flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      SYS.REV // 2026.1
                    </span>
                    <span className="font-label-metric text-[10px] sm:text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 backdrop-blur-md font-bold flex items-center gap-1.5 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      ONLINE ACTIVE
                    </span>
                  </div>
                </div>

                {/* Telemetry HUD Panel - Docked directly below image (Zero overlap) */}
                <div className="bg-surface-container-high/90 backdrop-blur-md p-3 sm:p-3.5 rounded-xl border border-surface-container-highest/60 shadow-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary text-base sm:text-lg">speed</span>
                      <span className="font-body-sm text-xs sm:text-sm text-on-surface font-bold">
                        كفاءة تدفق الهواء المتزامنة
                      </span>
                    </div>
                    <span className="font-label-technical text-xs sm:text-sm font-extrabold text-secondary tracking-tight">
                      {hero?.meta?.hud_metrics?.efficiency || '98.4%'}
                    </span>
                  </div>

                  {/* Precision Progress Bar */}
                  <div className="w-full h-1.5 sm:h-2 rounded-full bg-surface-container-lowest overflow-hidden flex p-0.5 border border-surface-container-highest/40">
                    <div className="h-full bg-primary-container rounded-full w-[72%] shadow-[0_0_8px_rgba(229,25,36,0.4)]"></div>
                    <div className="h-full bg-secondary rounded-full w-[20%] mr-1"></div>
                  </div>

                  {/* 3 Metric Pills */}
                  <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center">
                    <div className="bg-surface-container-lowest/70 rounded-lg py-1 px-1.5 border border-surface-container-highest/40">
                      <span className="block font-label-metric text-[8.5px] sm:text-[9.5px] text-tertiary uppercase tracking-wider">القدرة القصوى</span>
                      <span className="block font-label-metric text-[10px] sm:text-xs font-bold text-on-surface truncate">
                        {hero?.meta?.hud_metrics?.max_cfm || '1,300 CFM'}
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest/70 rounded-lg py-1 px-1.5 border border-surface-container-highest/40">
                      <span className="block font-label-metric text-[8.5px] sm:text-[9.5px] text-tertiary uppercase tracking-wider">مستوى الضجيج</span>
                      <span className="block font-label-metric text-[10px] sm:text-xs font-bold text-emerald-400 truncate">
                        {hero?.meta?.hud_metrics?.noise || '< 28 dB'}
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest/70 rounded-lg py-1 px-1.5 border border-surface-container-highest/40">
                      <span className="block font-label-metric text-[8.5px] sm:text-[9.5px] text-tertiary uppercase tracking-wider">المطابقة</span>
                      <span className="block font-label-metric text-[10px] sm:text-xs font-bold text-secondary truncate">
                        {hero?.meta?.hud_metrics?.cert || 'SASO SA-889'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Major Projects Accreditation Dock */}
                <div className="bg-gradient-to-l from-surface-container-highest/50 via-surface-container-high/50 to-surface-container-highest/50 p-2.5 rounded-xl border border-surface-container-highest/50 flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-primary-container/15 border border-primary-container/25 flex items-center justify-center text-primary-container shrink-0">
                      <span className="material-symbols-outlined text-lg sm:text-xl">verified</span>
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-body-sm text-xs sm:text-sm text-on-surface font-bold truncate">
                        معتمد للمشاريع الكبرى
                      </span>
                      <span className="font-label-metric text-[9px] sm:text-[10px] text-tertiary tracking-wider truncate">
                        نيوم • قطار الرياض • البحر الأحمر
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold bg-secondary/15 text-secondary border border-secondary/30 shrink-0 uppercase tracking-wider">
                    معتمد
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TRUST & DEPTH ================= */}
      <section className="w-full bg-surface-container/60 dark:bg-surface-container-low/70 py-12 md:py-space-xl border-b border-surface-container-high/70 relative">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span>النزاهة الهندسية // الاعتماد الصناعي ومطابقة المواصفات</span>
              </div>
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-space-md">
            <div className="bg-surface-container-lowest p-3 sm:p-space-md rounded-xl shadow-sm hover:shadow-md border border-surface-container-high/80 hover:border-secondary/40 transition-all flex flex-col sm:flex-row items-start gap-2 sm:gap-space-sm">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl sm:text-2xl">approval</span>
              </div>
              <div className="min-w-0">
                <h3 className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold leading-tight">اعتماد استشاري</h3>
                <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                  معتمد لدى كبرى المكاتب الاستشارية والهندسية السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-3 sm:p-space-md rounded-xl shadow-sm hover:shadow-md border border-surface-container-high/80 hover:border-secondary/40 transition-all flex flex-col sm:flex-row items-start gap-2 sm:gap-space-sm">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl sm:text-2xl">verified_user</span>
              </div>
              <div className="min-w-0">
                <h3 className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold leading-tight">مطابقة SASO</h3>
                <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                  مطابق لكافة اللوائح الفنية لهيئة المواصفات السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-3 sm:p-space-md rounded-xl shadow-sm hover:shadow-md border border-surface-container-high/80 hover:border-secondary/40 transition-all flex flex-col sm:flex-row items-start gap-2 sm:gap-space-sm">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl sm:text-2xl">inventory_2</span>
              </div>
              <div className="min-w-0">
                <h3 className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold leading-tight">توريد مباشر</h3>
                <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                  مستودعات مركزية في الرياض وجدة والدمام لتوريد فوري.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-3 sm:p-space-md rounded-xl shadow-sm hover:shadow-md border border-surface-container-high/80 hover:border-secondary/40 transition-all flex flex-col sm:flex-row items-start gap-2 sm:gap-space-sm">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl sm:text-2xl">military_tech</span>
              </div>
              <div className="min-w-0">
                <h3 className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold leading-tight">ستانلس ستيل 304</h3>
                <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                  سبيكة مقاومة للأملاح والصدأ تدوم لعقود.
                </p>
              </div>
            </div>
          </div>

          {/* Core Component Showcase Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-space-sm pt-1 sm:pt-2">
            <div className="bg-surface-container-lowest/80 p-2 sm:p-space-sm rounded-lg border border-surface-container-high/70 hover:border-primary/30 shadow-2xs transition-all flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-surface-container flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined text-lg sm:text-2xl">filter_alt</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-bold truncate">فلاتر مياه ذكية</span>
                <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">تنقية ميكرونية 5 مراحل</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest/80 p-2 sm:p-space-sm rounded-lg border border-surface-container-high/70 hover:border-primary/30 shadow-2xs transition-all flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-surface-container flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-lg sm:text-2xl">mode_fan</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-bold truncate">مراوح سحب سقفية</span>
                <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">محركات صامتة EC</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest/80 p-2 sm:p-space-sm rounded-lg border border-surface-container-high/70 hover:border-primary/30 shadow-2xs transition-all flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-surface-container flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined text-lg sm:text-2xl">volume_off</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-bold truncate">مواسير عزل صوتي</span>
                <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">ثلاثية الطبقات وكاتمة للصوت</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest/80 p-2 sm:p-space-sm rounded-lg border border-surface-container-high/70 hover:border-primary/30 shadow-2xs transition-all flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-10 h-10 rounded bg-surface-container flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-lg sm:text-2xl">grid_view</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-bold truncate">صفايات أرضية فاخرة</span>
                <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">صمام مغناطيسي مانع للروائح</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: LATEST PRODUCTS & SYSTEMS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/70 relative" id="products-showcase">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-technical text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span>{featuredProducts?.meta?.badge_ar || 'الكتالوج المعتمد // أحدث المنتجات'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {featuredProducts?.title_ar || featuredProducts?.title || 'أحدث منتجات HEX الهندسية والأنظمة المعتمدة'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary max-w-xl">
                {featuredProducts?.subtitle_ar || featuredProducts?.subtitle || 'استكشف أحدث منتجات وحلول HEX المعتمدة وفق كود البناء السعودي SBC 501 واشتراطات SASO عبر فئاتنا الرئيسية الثلاث.'}
              </p>
            </div>

            {/* Categories Pill Bar matching Navbar hierarchy with smooth momentum scroll */}
            <div className="flex max-w-full overflow-x-auto no-scrollbar overscroll-contain p-1 rounded-full bg-surface-container-high/80 border border-surface-container-highest/60 self-start md:self-auto gap-1 shadow-inner">
              {productTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategoryTab(tab.id)}
                  className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full font-body-sm text-xs sm:text-sm transition-all cursor-pointer active:scale-95 ${
                    activeCategoryTab === tab.id
                      ? 'bg-primary-container text-on-primary-container font-bold shadow-md ring-2 ring-primary/30'
                      : 'text-tertiary hover:text-on-surface hover:bg-surface-container-highest/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Product Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-space-md">
            {displayedProducts.map((p) => {
              const isLoadingProduct = navigatingSlug === p.slug;
              return (
                <div
                  key={p.slug}
                  className={`bg-surface-container-low rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border flex flex-col justify-between group transition-all duration-300 ${
                    isLoadingProduct
                      ? 'border-primary ring-2 ring-primary/40 shadow-[0_12px_36px_rgba(229,25,36,0.25)]'
                      : 'border-surface-container-high/80 hover:border-primary/50'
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
                          <span className="font-label-technical text-[10px] sm:text-[11px] font-bold text-on-surface bg-surface-container-high/90 px-2 sm:px-2.5 py-0.5 rounded-full shadow-md">
                            جاري التحميل...
                          </span>
                        </div>
                      )}

                      <div className="absolute top-1.5 sm:top-2.5 start-1.5 sm:start-2.5 end-1.5 sm:end-2.5 flex items-center justify-between pointer-events-none">
                        <span className="font-label-technical text-[8.5px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded bg-surface-container-lowest/90 text-secondary backdrop-blur-md border border-surface-container-high">
                          {p.tag || 'SASO'}
                        </span>
                        <span className="inline-flex items-center gap-0.5 sm:gap-1 font-label-technical text-[8.5px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                          <span className="material-symbols-outlined text-[11px] sm:text-[13px]">verified</span>
                          <span>معتمد</span>
                        </span>
                      </div>
                      <span className="absolute bottom-1.5 sm:bottom-2 start-1.5 sm:start-2.5 font-label-technical text-[8.5px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-sm truncate max-w-[85%]">
                        {p.subcategoryNameAr}
                      </span>
                    </Link>

                    <div className="p-2.5 sm:p-4 space-y-1 sm:space-y-2">
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => setNavigatingSlug(p.slug)}
                      >
                        <h3 className="font-headline-sm text-xs sm:text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                          {p.nameAr}
                        </h3>
                      </Link>
                      <p className="font-body-sm text-[10.5px] sm:text-xs text-tertiary line-clamp-2 leading-tight sm:leading-relaxed">
                        {p.introAr}
                      </p>

                      {p.models && p.models.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5 sm:pt-1">
                          {p.models.slice(0, 3).map((m) => (
                            <span
                              key={m.id}
                              className="font-label-technical text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded bg-surface-container border border-surface-container-high text-tertiary"
                            >
                              {m.modelCode}
                            </span>
                          ))}
                          {p.models.length > 3 && (
                            <span className="font-label-technical text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded bg-surface-container text-secondary font-bold">
                              +{p.models.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 pt-0">
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={() => setNavigatingSlug(p.slug)}
                      className={`w-full inline-flex items-center justify-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-full font-body-sm text-[11px] sm:text-xs font-bold transition-all shadow-sm ${
                        isLoadingProduct
                          ? 'bg-primary text-white shadow-[0_0_18px_rgba(229,25,36,0.5)] cursor-wait'
                          : 'bg-primary-container text-on-primary-container hover:bg-inverse-primary group-hover:shadow-[0_0_16px_rgba(229,25,36,0.3)]'
                      }`}
                    >
                      {isLoadingProduct ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
                          <span>جاري التحميل...</span>
                        </>
                      ) : (
                        <>
                          <span className="hidden sm:inline">اكتشف المواصفات والموديلات</span>
                          <span className="sm:hidden">عرض المواصفات</span>
                          <span className="material-symbols-outlined text-[13px] sm:text-[15px] group-hover:-translate-x-1 transition-transform shrink-0">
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
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container/50 to-surface-container-low dark:from-surface-container-lowest dark:via-surface-container-low/80 dark:to-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/80 relative overflow-hidden">
        {/* Ambient Laboratory Accents */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[380px] h-[380px] bg-secondary/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Detail copy (6 Cols) */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="inline-flex items-start sm:items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-label-technical text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">air</span>
                <span>{vent?.subtitle_ar || 'أنظمة هندسية معتمدة • ACOUSTIC ENGINEERING'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {vent?.title_ar || 'أنظمة التهوية الداخلية المتطورة'}
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                {vent?.content_ar || 'تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان داخل المباني التي تحتاج بطبيعتها إلى هواء نقي ومتجدد نظراً للظروف العصرية المحاطة بها جميع المباني بمختلف أنواعها واستخداماتها.'}
              </p>
              <p className="hidden sm:block font-body-md text-body-md text-tertiary leading-relaxed">
                {vent?.meta?.secondary_paragraph?.ar || 'ندرك مدى أهمية أن تكون هذه الأنظمة تعمل بأقصى كفاءة لتأمين أداء اقتصادي فعال مع الحفاظ على أقل مستوى صوتي ممكن.'}
              </p>

              {/* Spec Metric Cards */}
              <div className="grid grid-cols-2 gap-2 sm:gap-space-sm pt-2">
                {(vent?.meta?.spec_cards && Array.isArray(vent.meta.spec_cards) && vent.meta.spec_cards.length > 0
                  ? vent.meta.spec_cards
                  : [
                      { icon: 'speed', value_ar: 'EC MOTOR', desc_ar: 'محركات تيار مستمر موفرة للطاقة' },
                      { icon: 'volume_down', value_ar: '18-22 dB', desc_ar: 'أهدأ من الهمس مع عزل هيدروديناميكي' },
                    ]
                ).map((card: any, idx: number) => (
                  <div key={idx} className="p-2.5 sm:p-space-sm rounded-lg bg-surface-container-lowest border border-surface-container-high/80 hover:border-secondary/40 shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-3 min-w-0">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                      <span className="material-symbols-outlined text-lg sm:text-2xl">{card.icon || 'speed'}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold truncate block">{card.value_ar || card.value_en}</span>
                      <p className="font-body-sm text-[10.5px] sm:text-body-sm text-tertiary truncate sm:line-clamp-none">{card.desc_ar || card.desc_en}</p>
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
                  <span key={idx} className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-surface-container-high/70 shadow-2xs">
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
                        className="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high/50 border border-surface-container-high/80 hover:border-primary/40 shadow-2xs transition-all flex flex-col justify-between group"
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
              <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest p-2 shadow-2xl border border-surface-container-high/80">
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
                    <div key={idx} className="p-2 rounded bg-surface-container-low border border-surface-container-high/60">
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
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/70 relative">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-label-technical text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span>{hoods?.subtitle_ar || 'HEX HOOD SERIES'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-2">
                {hoods?.title_ar || 'شفاطات المطابخ الاحترافية (HEX HOOD)'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {hoods?.content_ar || 'قوة سحب عالية بتصميم عصري وألواح ستانلس ستيل مقاومة للدهون والشحوم.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3.5 py-1.5 rounded-full bg-surface-container-low border border-surface-container-high text-tertiary font-semibold shadow-2xs">
                {hoods?.meta?.category_tag?.ar || (typeof hoods?.meta?.category_tag === 'string' ? hoods.meta.category_tag : 'اعتماد تجاري وسكني فاخر')}
              </span>
            </div>
          </div>

          {/* Hood Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {((hoods?.meta?.hoods && Array.isArray(hoods.meta.hoods) && hoods.meta.hoods.length > 0)
              ? hoods.meta.hoods
              : [
                  {
                    image: '/assets/hood-compact.webp',
                    image_badge_ar: 'تصميم مدمج مخفي',
                    series_tag_ar: 'سلسلة سلم لاين',
                    model_code: 'KH6020S',
                    title_ar: 'سلسلة شفاطات HEX النحيفة باللمس',
                    desc_ar: 'تصميم مدمج داخل الخزائن مع تدفق هواء فائق الهدوء وفلتر ألومنيوم متعدد الطبقات وسرعتين للسحب.',
                    spec1_label_ar: 'قوة السحب:',
                    spec1_value_ar: '650 CFM',
                    spec2_label_ar: 'مستوى الصوت:',
                    spec2_value_ar: '< 42 ديسيبل',
                    spec3_label_ar: 'نوع التحكم:',
                    spec3_value_ar: 'لمس رقمي / تحكم عن بُعد',
                    link: '/products/hex-hood-kitchen-canopies',
                  },
                  {
                    image: '/assets/hood-tshape.webp',
                    image_badge_ar: 'تصميم جزيرة T-SHAPE',
                    series_tag_ar: 'جزيرة / جداري',
                    model_code: 'KH9074T',
                    title_ar: 'شفاط الجزيرة COMBO بهيكل ستيل كامل',
                    desc_ar: 'ستانلس ستيل مصقول مع فلاتر بافل معدنية قابلة للغسيل في غسالة الصحون وإضاءة LED ثنائية عالية الكثافة.',
                    spec1_label_ar: 'قوة السحب:',
                    spec1_value_ar: '1,000 CFM',
                    spec2_label_ar: 'نوع الفلتر:',
                    spec2_value_ar: 'فلاتر بافل ستانلس ستيل تجارية',
                    spec3_label_ar: 'الإضاءة:',
                    spec3_value_ar: 'شريط إضاءة LED مصفوفي مزدوج',
                    link: '/products/hex-hood-kitchen-canopies',
                  },
                  {
                    image: '/assets/hood-premium.webp',
                    image_badge_ar: 'ستانلس ستيل SUS 304',
                    series_tag_ar: 'الموديل الرائد الفاخر',
                    model_code: 'KH9035L',
                    title_ar: 'الموديل الرائد فائق الأداء KH9035L',
                    desc_ar: 'واجهة زجاجية سوداء فاخرة مع محرك توربيني مزدوج بتقنية استشعار حركة اليد بالأشعة تحت الحمراء دون لمس.',
                    spec1_label_ar: 'قوة السحب:',
                    spec1_value_ar: '1,200 CFM',
                    spec2_label_ar: 'مستوى الصوت:',
                    spec2_value_ar: '< 48 ديسيبل',
                    spec3_label_ar: 'واجهة التحكم:',
                    spec3_value_ar: 'استشعار إيماءات اليد الذكية',
                    link: '/products/hex-hood-kitchen-canopies',
                  },
                ]
            ).map((hood: any, idx: number) => {
              const navKey = hood.model_code ? `hex-hood-${hood.model_code.toLowerCase()}` : `hood-${idx}`;
              return (
                <div key={idx} className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm hover:shadow-2xl border border-surface-container-high/80 hover:border-primary/40 flex flex-col justify-between group transition-all duration-300">
                  <div>
                    <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                      <LazyImage
                        src={hood.image || '/assets/hood-compact.webp'}
                        alt={hood.title_ar || hood.title || hood.model_code || 'Kitchen Hood'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {(hood.image_badge_ar || hood.image_badge) && (
                        <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                          {hood.image_badge_ar || hood.image_badge}
                        </span>
                      )}
                    </div>
                    <div className="p-space-md space-y-space-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-label-metric text-label-metric text-primary-container font-bold">
                          {hood.series_tag_ar || hood.series_tag || 'سلسلة سلم لاين'}
                        </span>
                        {hood.model_code && (
                          <span className="font-label-metric text-label-metric text-tertiary">{hood.model_code}</span>
                        )}
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                        {hood.title_ar || hood.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-tertiary">
                        {hood.desc_ar || hood.desc || hood.description}
                      </p>
                      <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                        {(hood.spec1_label_ar || hood.spec1_value_ar) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec1_label_ar || 'قوة السحب:'}</span>
                            <span className="font-label-technical text-label-technical text-on-surface font-semibold">{hood.spec1_value_ar}</span>
                          </div>
                        )}
                        {(hood.spec2_label_ar || hood.spec2_value_ar) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec2_label_ar || 'مستوى الصوت:'}</span>
                            <span className="font-label-technical text-label-technical text-secondary font-semibold">{hood.spec2_value_ar}</span>
                          </div>
                        )}
                        {(hood.spec3_label_ar || hood.spec3_value_ar) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec3_label_ar || 'نوع التحكم:'}</span>
                            <span className="font-body-sm text-body-sm text-on-surface">{hood.spec3_value_ar}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-space-md pt-0">
                    <Link
                      href={hood.link || '/products/hex-hood-kitchen-canopies'}
                      onClick={() => setNavigatingSlug(navKey)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm font-semibold transition-all"
                    >
                      {navigatingSlug === navKey ? (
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
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ROOF FANS & TECHNICAL TABLE ================= */}
      <section className="w-full bg-surface-container/50 dark:bg-surface-container-low/70 py-12 md:py-space-xl border-b border-surface-container-high/80 relative">
        <div className="absolute -top-20 left-1/4 w-[360px] h-[360px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg relative z-10">
          <div className="space-y-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-bold uppercase tracking-wider">
                {roof?.meta?.badge1?.ar || (typeof roof?.meta?.badge1 === 'string' ? roof.meta.badge1 : 'أداء شاق')}
              </span>
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary font-bold uppercase tracking-wider">
                {roof?.meta?.badge2?.ar || (typeof roof?.meta?.badge2 === 'string' ? roof.meta.badge2 : 'تهوية صناعية')}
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
            {((roof?.meta?.fans && Array.isArray(roof.meta.fans) && roof.meta.fans.length > 0)
              ? roof.meta.fans
              : [
                  {
                    image: '/assets/fan-tornado.webp',
                    model_code: 'HEX TORNADO-1200',
                    tag1_ar: 'تفريغ رأسي',
                    tag2_ar: 'صناعي ثقيل',
                    title_ar: 'HEX TORNADO-1200',
                    desc_ar: 'مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.',
                    capacity_label_ar: 'سعة:',
                    capacity_value_ar: '2,800 CFM',
                    pressure_label_ar: 'ضغط:',
                    pressure_value_ar: '450 Pa',
                    button_text_ar: 'المواصفات',
                    link: '/products/hex-tornado-1300',
                  },
                  {
                    image: '/assets/fan-raptor.webp',
                    model_code: 'HEX RAPTOR 1300',
                    tag1_ar: 'طاردة مركزية',
                    tag2_ar: 'اعتماد تجاري',
                    title_ar: 'HEX RAPTOR 1300',
                    desc_ar: 'مروحة سحب طاردة مركزية للأماكن التجارية والمطابخ ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.',
                    capacity_label_ar: 'سعة:',
                    capacity_value_ar: '1,850 CFM',
                    pressure_label_ar: 'ضغط:',
                    pressure_value_ar: '380 Pa',
                    button_text_ar: 'المواصفات',
                    link: '/products/hex-raptor-1300',
                  },
                ]
            ).map((fan: any, idx: number) => {
              const navKey = fan.model_code ? `hex-${fan.model_code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : `fan-${idx}`;
              return (
                <div key={idx} className="bg-surface-container-lowest rounded-xl p-space-md shadow-md border border-surface-container-high/80 hover:border-secondary/40 flex flex-col sm:flex-row gap-space-md items-center group transition-all">
                  <div className="space-y-space-xs flex-1">
                    <div className="flex items-center gap-2">
                      {(fan.tag1_ar || fan.tag1) && (
                        <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                          {fan.tag1_ar || fan.tag1}
                        </span>
                      )}
                      {(fan.tag2_ar || fan.tag2) && (
                        <span className="font-label-metric text-label-metric text-primary-container font-bold">
                          {fan.tag2_ar || fan.tag2}
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {fan.title_ar || fan.title || fan.model_code}
                    </h3>
                    <p className="font-body-sm text-body-sm text-tertiary">
                      {fan.desc_ar || fan.desc || fan.description}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-tertiary">
                      {(fan.capacity_label_ar || fan.capacity_value_ar) && (
                        <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">
                          {fan.capacity_label_ar ? `${fan.capacity_label_ar} ` : 'سعة: '}{fan.capacity_value_ar}
                        </span>
                      )}
                      {(fan.pressure_label_ar || fan.pressure_value_ar) && (
                        <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">
                          {fan.pressure_label_ar ? `${fan.pressure_label_ar} ` : 'ضغط: '}{fan.pressure_value_ar}
                        </span>
                      )}
                      <Link
                        href={fan.link || '/products'}
                        onClick={() => setNavigatingSlug(navKey)}
                        className="ms-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs font-bold hover:bg-inverse-primary transition-all"
                      >
                        {navigatingSlug === navKey ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
                            <span>جاري التحميل...</span>
                          </>
                        ) : (
                          <>
                            <span>{fan.button_text_ar || fan.button_text || 'المواصفات'}</span>
                            <span className="material-symbols-outlined text-[14px]">arrow_back</span>
                          </>
                        )}
                      </Link>
                    </div>
                  </div>
                  <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                    <LazyImage
                      src={fan.image || '/assets/fan-tornado.webp'}
                      alt={fan.title_ar || fan.title || fan.model_code || 'Roof Fan'}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Technical Comparison Table */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-lg border border-surface-container-high/80">
            {/* Mobile swipe helper cue */}
            <div className="sm:hidden flex items-center justify-between px-3 py-2 bg-surface-container-high/60 border-b border-surface-container-high text-[11px] text-tertiary font-label-technical">
              <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                <span className="material-symbols-outlined text-sm text-secondary animate-pulse">swipe</span>
                اسحب الجدول أفقياً للاطلاع على المواصفات
              </span>
              <span className="text-secondary font-bold font-label-metric">SBC 501</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right font-body-sm text-body-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-surface-container-high/90 text-on-surface border-b border-surface-container-high font-label-technical text-label-technical">
                    <th className="p-4 font-bold">الموديل</th>
                    <th className="p-4 font-bold">نوع المحرك / القدرة</th>
                    <th className="p-4 font-bold">تدفق الهواء (CFM / m³/h)</th>
                    <th className="p-4 font-bold">الضغط الاستاتيكي (Pa)</th>
                    <th className="p-4 font-bold">مستوى الصوت (dB(A))</th>
                    <th className="p-4 font-bold">الضمان</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high/80">
                  {((roof?.meta?.specs_table && Array.isArray(roof.meta.specs_table) && roof.meta.specs_table.length > 0)
                    ? roof.meta.specs_table
                    : [
                        { model: 'HEX TORNADO-1200', motor_power: 'EC / 1.1 kW', airflow: '2,800 / 4,750', pressure: '450 Pa', noise: '58 dB', warranty_ar: '5 سنوات فوري' },
                        { model: 'HEX RAPTOR 1300', motor_power: 'AC Induction / 750W', airflow: '1,850 / 3,140', pressure: '380 Pa', noise: '52 dB', warranty_ar: '5 سنوات فوري' },
                        { model: 'HEX RAPTOR 900', motor_power: 'EC / 450W', airflow: '920 / 1,560', pressure: '310 Pa', noise: '46 dB', warranty_ar: '5 سنوات فوري' },
                      ]
                  ).map((row: any, idx: number) => (
                    <tr key={idx} className="hover:bg-surface-container-low/70 transition-colors">
                      <td className="p-4 font-bold text-on-surface">{row.model}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.motor_power || row.power}</td>
                      <td className="p-4 font-label-technical text-secondary font-bold">{row.airflow || row.cfm}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.pressure}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.noise}</td>
                      <td className="p-4 font-label-technical text-primary-container font-bold">{row.warranty_ar || row.warranty || '5 سنوات فوري'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: CFM CALCULATOR ================= */}
      <section className="w-full bg-surface-container-lowest py-14 sm:py-20 md:py-space-xl border-b border-surface-container-high/70 relative" id="cfm-calculator">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="relative bg-gradient-to-br from-surface-container-low via-surface-container/60 to-surface-container-low dark:from-surface-container-low/90 dark:via-surface-container/80 dark:to-surface-container-low/90 rounded-2xl p-space-md md:p-space-xl shadow-[0_16px_48px_rgba(229,25,36,0.08)] border border-primary/25 overflow-hidden">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-l from-transparent via-primary-container to-transparent"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              {/* Column: Form input side (7 Cols) */}
              <div className="lg:col-span-7 space-y-space-md">
                <div className="space-y-space-xs">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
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
                  <div className="grid grid-cols-3 gap-2 sm:gap-space-sm">
                    {/* Length */}
                    <div className="flex flex-col gap-1 min-w-0">
                      <label className="font-body-sm text-[11px] sm:text-body-sm text-tertiary truncate">الطول (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmLength}
                          onChange={(e) => setCfmLength(parseFloat(e.target.value) || 0)}
                          className="w-full px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-technical text-xs sm:text-label-technical border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                        />
                        <span className="absolute left-2 sm:left-3 top-2 sm:top-2.5 font-label-technical text-[10px] sm:text-label-technical text-tertiary pointer-events-none">م</span>
                      </div>
                    </div>

                    {/* Width */}
                    <div className="flex flex-col gap-1 min-w-0">
                      <label className="font-body-sm text-[11px] sm:text-body-sm text-tertiary truncate">العرض (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmWidth}
                          onChange={(e) => setCfmWidth(parseFloat(e.target.value) || 0)}
                          className="w-full px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-technical text-xs sm:text-label-technical border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                        />
                        <span className="absolute left-2 sm:left-3 top-2 sm:top-2.5 font-label-technical text-[10px] sm:text-label-technical text-tertiary pointer-events-none">م</span>
                      </div>
                    </div>

                    {/* Height */}
                    <div className="flex flex-col gap-1 min-w-0">
                      <label className="font-body-sm text-[11px] sm:text-body-sm text-tertiary truncate">الارتفاع (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="15"
                          value={cfmHeight}
                          onChange={(e) => setCfmHeight(parseFloat(e.target.value) || 0)}
                          className="w-full px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-technical text-xs sm:text-label-technical border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                        />
                        <span className="absolute left-2 sm:left-3 top-2 sm:top-2.5 font-label-technical text-[10px] sm:text-label-technical text-tertiary pointer-events-none">م</span>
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
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container-high focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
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
                <div className="bg-surface-container-lowest border border-secondary/30 p-space-md rounded-xl space-y-space-md shadow-md text-right">
                  <div className="flex items-center justify-between">
                    <span className="font-label-technical text-label-technical text-tertiary">CALCULATION OUTPUT</span>
                    <span className="w-3 h-3 rounded-full bg-secondary animate-pulse"></span>
                  </div>

                  <div className="bg-surface-container-low/70 border border-surface-container-high/80 p-space-md rounded-lg space-y-1">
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
                    <div className="p-space-sm rounded-lg bg-surface-container-high/80 border border-surface-container-highest/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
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
      <section className="w-full bg-gradient-to-b from-surface-container-low/60 via-surface to-surface-container-lowest py-14 sm:py-20 md:py-space-xl relative" id="quote">
        <div className="absolute -bottom-24 left-1/4 w-[420px] h-[420px] bg-secondary/8 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl relative z-10">
          {/* Prominent 5-Year Immediate Replacement Badge Container */}
          <div className="relative bg-gradient-to-l from-surface-container via-surface-container-low to-surface-container border border-secondary/35 p-space-md sm:p-space-lg md:p-space-xl rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-space-lg overflow-hidden">
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-space-lg text-center md:text-right">
              {/* Big Golden Seal */}
              <div className="w-24 h-24 rounded-2xl bg-secondary/20 border border-secondary/30 flex flex-col items-center justify-center text-secondary shadow-[0_0_30px_rgba(255,185,85,0.25)] shrink-0">
                <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                <span className="font-label-metric text-label-metric font-bold mt-1">5 YEARS</span>
              </div>
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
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
            <div className="lg:col-span-7 bg-surface-container-lowest p-space-md sm:p-space-lg rounded-2xl shadow-xl border border-surface-container-high/80">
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
                        className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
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
                        className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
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
                        className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">نوع المشروع</label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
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
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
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
