'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import LazyImage from '@/components/LazyImage';
import { Loader2 } from 'lucide-react';
import { PageSectionItem } from '@/lib/api';
import { products } from '@/data/products';
import HeroBackgroundVideo from '@/components/HeroBackgroundVideo';
import HomeVideoSection from '@/components/HomeVideoSection';

const CfmCalculatorEngine = dynamic(() => import('@/components/CfmCalculatorEngine'), {
  loading: () => (
    <div className="w-full min-h-[360px] flex items-center justify-center p-8 bg-surface-container-low/40 rounded-2xl animate-pulse">
      <div className="w-9 h-9 border-3 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  ),
  ssr: true,
});

const EngineeringBulletinSection = dynamic(
  () => import('@/components/EngineeringBulletinSection').then((m) => m.EngineeringBulletinSection),
  {
    loading: () => (
      <div className="w-full min-h-[280px] bg-surface-container-low/30 rounded-2xl animate-pulse" />
    ),
    ssr: true,
  }
);
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useSiteContact } from '@/hooks/useSiteContact';
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import {
  fetchHomeSections,
  setHomeSections,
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

export default function ArabicHome({ initialSections, initialArticles }: { initialSections?: Record<string, PageSectionItem>; initialArticles?: any[] } = {}) {
  const dispatch = useAppDispatch();
  const contact = useSiteContact();
  const reduxSections = useAppSelector((state) => state.home.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const hero = useAppSelector((state) => state.homeHero.data) || reduxSections['home_hero'] || initialSections?.['home_hero'];
  const featuredProducts = useAppSelector((state) => state.homeFeaturedProducts.data) || reduxSections['home_featured_products'] || initialSections?.['home_featured_products'];
  const pillars = useAppSelector((state) => state.homePillars.data) || reduxSections['home_engineering_pillars'] || initialSections?.['home_engineering_pillars'];
  const water = useAppSelector((state) => state.homeWaterSystems.data) || reduxSections['home_water_systems'] || initialSections?.['home_water_systems'];
  const vent = useAppSelector((state) => state.homeInternalVentilation.data) || reduxSections['home_internal_ventilation'] || initialSections?.['home_internal_ventilation'];
  const hoods = useAppSelector((state) => state.homeKitchenHoods.data) || reduxSections['home_kitchen_hoods'] || initialSections?.['home_kitchen_hoods'];
  const roof = useAppSelector((state) => state.homeRoofFans.data) || reduxSections['home_roof_fans'] || initialSections?.['home_roof_fans'];
  const cfm = useAppSelector((state) => state.homeCfmTeaser.data) || reduxSections['home_cfm_calculator_teaser'] || initialSections?.['home_cfm_calculator_teaser'];
  const warranty = useAppSelector((state) => state.homeWarrantySeal.data) || reduxSections['home_warranty_seal'] || initialSections?.['home_warranty_seal'];
  const consult = useAppSelector((state) => state.homeConsultation.data) || reduxSections['home_consultation_form'] || initialSections?.['home_consultation_form'];
  const mediaVideo = reduxSections['home_media_video'] || initialSections?.['home_media_video'];

  useCmsPageSync({
    initialSections,
    setSections: setHomeSections,
    fetchSections: fetchHomeSections,
  });

  // CFM calculation from Redux for consultation quote submission
  const calculatedCFM = useAppSelector((state) => {
    const dims = state.cfmCalculator?.dimensions;
    if (!dims) return 400;
    return Math.round((dims.length * dims.width * dims.height * 35.3147 * (dims.ach || 18)) / 60);
  });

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
  const [email, setEmail] = useState('');
  const [projectCity, setProjectCity] = useState('');
  const [projectType, setProjectType] = useState('فيلا سكنية خاصة');
  const [notes, setNotes] = useState('');
  const [consultDoc, setConsultDoc] = useState<File | null>(null);

  return (
    <div className="ar-home w-full">
      {/* ================= SECTION 0: HERO ================= */} 
      <section id="hero-top" data-cms-section="home_hero" className="relative w-full overflow-hidden bg-surface-container-lowest pt-6 pb-16 sm:py-12 md:py-space-xl border-b border-surface-container-high/70">
        {/* Dynamic Background: Moving Video / Static Poster with Client Toggle HUD */}
        <HeroBackgroundVideo
          isArabic={true}
          bgMode={hero?.meta?.bg_mode || 'video'}
          videoSrc={hero?.meta?.video_url || (hero?.media_url?.match(/\.(mp4|webm|ogg|mov)$/i) ? hero.media_url : '/assets/videos/hex-facility-modern.mp4')}
          posterSrc={hero?.meta?.poster_url || (hero?.media_url && !hero.media_url.match(/\.(mp4|webm|ogg|mov)$/i) ? hero.media_url : undefined)}
          initialMode="video"
          autoplay={hero?.meta?.autoplay ?? true}
          loop={hero?.meta?.loop ?? true}
          muted={hero?.meta?.muted ?? true}
        />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10 pt-4 sm:pt-8 md:pt-12">
          {/* Main Hero Content: Text on Right (RTL) + Open Facility Background */}
          <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start gap-4 sm:gap-5 md:gap-6">
            {/* Top Eyebrow Technical Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {hero?.subtitle_ar || 'هندسة متناغمة // دقة متناهية وموثوقية لا تساوم'}
              </span>
            </div>

            {/* Main H1 Title with Brand Gold Highlight matching Reference */}
            <h1 className="font-display-hero text-[28px] sm:text-[38px] md:text-[48px] lg:text-[56px] font-extrabold text-on-surface leading-[1.2] sm:leading-[1.18] tracking-tight text-balance">
              {hero?.title_ar ? (
                (() => {
                  const title = hero.title_ar;
                  const highlightPart = 'المواد الإنشائية والتشطيبات';
                  if (title.includes(highlightPart)) {
                    const [before, after] = title.split(highlightPart);
                    return (
                      <>
                        <span>{before}</span>{' '}
                        <span className="text-[#ea580c] dark:text-[#f59e0b] block sm:inline">
                          {highlightPart}
                        </span>
                        {after && <span>{after}</span>}
                      </>
                    );
                  }
                  return <span>{title}</span>;
                })()
              ) : (
                <>
                  <span>علامة تجارية سعودية رائدة في</span>{' '}
                  <span className="text-[#ea580c] dark:text-[#f59e0b] block sm:inline">
                    المواد الإنشائية والتشطيبات
                  </span>
                </>
              )}
            </h1>

            {/* Supporting Lead Paragraph */}
            <p className="font-body-md text-xs sm:text-sm md:text-base text-tertiary leading-relaxed max-w-2xl font-medium">
              {hero?.content_ar || 'نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة للمشاريع السكنية والتجارية الكبرى.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
              <Link
                href={hero?.meta?.cta_primary?.url || '/products'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-primary-container text-on-primary-container font-body-sm text-sm sm:text-base font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <span className="material-symbols-outlined text-lg">smart_display</span>
                <span>{hero?.meta?.cta_primary?.label_ar || 'اكتشف المنتجات'}</span>
                <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">
                  arrow_back
                </span>
              </Link>
              <Link
                href={hero?.meta?.cta_secondary?.url || '/cfm-calculator'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-white/90 dark:bg-surface-container-high/90 border border-gray-200/80 dark:border-white/10 text-on-surface font-body-sm text-sm sm:text-base font-bold hover:bg-white active:scale-[0.98] transition-all shadow-sm backdrop-blur-sm"
              >
                <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                <span>{hero?.meta?.cta_secondary?.label_ar || 'حساب قدرة التهوية CFM'}</span>
              </Link>
            </div>
          </div>

          {/* Unified Horizontal Metrics Dock across Bottom */}
          <div className="mt-12 sm:mt-16 w-full p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#0f172a]/90 border border-gray-200/80 dark:border-white/10 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-center">
              
              {/* Metric 1: Airflow Efficiency */}
              <div className="flex flex-col gap-1.5 lg:pl-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">speed</span>
                    <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface">
                      كفاءة تدفق الهواء المتزامنة
                    </span>
                  </div>
                  <span className="font-label-technical text-xs sm:text-sm font-extrabold text-secondary">
                    {hero?.meta?.hud_metrics?.efficiency || '98.4%'}
                  </span>
                </div>
                <div className="w-full h-1.5 sm:h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden flex">
                  <div className="h-full bg-gradient-to-l from-primary-container via-secondary to-amber-300 rounded-full w-[88%]" />
                </div>
              </div>

              {/* Metric 2: SBC CODE */}
              <div className="flex items-center gap-3 lg:border-r lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pr-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">description</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[0]?.code || 'SBC CODE'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[0]?.label_ar || 'مطابق لكود البناء SBC 501'}
                  </span>
                </div>
              </div>

              {/* Metric 3: 5Y WARRANTY */}
              <div className="flex items-center gap-3 lg:border-r lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pr-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">verified_user</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[1]?.code || '5Y WARRANTY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[1]?.label_ar || 'شهادة ساسو SASO Certified'}
                  </span>
                </div>
              </div>

              {/* Metric 4: EFFICIENCY */}
              <div className="flex items-center gap-3 lg:border-r lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pr-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">military_tech</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[2]?.code || 'EFFICIENCY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[2]?.label_ar || 'ضمان استبدال مباشر 5 سنوات'}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TRUST & DEPTH ================= */}
      {(!pillars || pillars.is_active !== false) && (
      <section data-cms-section="home_engineering_pillars" className="w-full bg-surface-container/60 dark:bg-surface-container-low/70 py-12 md:py-space-xl border-b border-surface-container-high/70 relative">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span>{pillars?.subtitle_ar || (pillars?.subtitle as any)?.ar || pillars?.subtitle || 'ركائز الهندسة الدقيقة'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {pillars?.title_ar || (pillars?.title as any)?.ar || pillars?.title || 'ركائز التفوق الهندسي في أنظمة HEX'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {pillars?.content_ar || (pillars?.content as any)?.ar || pillars?.content || 'معايير هندسية كهروميكانيكية (MEP) صارمة تُطبق على كل وحدة ومكون لتجاوز معايير الأداء المعتمدة في بيئات دول الخليج.'}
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
            {(pillars?.meta?.badges && Array.isArray(pillars.meta.badges) && pillars.meta.badges.length > 0
              ? pillars.meta.badges
              : [
                  { icon: 'approval', title_ar: 'اعتماد استشاري', desc_ar: 'معتمد لدى كبرى المكاتب الاستشارية والهندسية السعودية.' },
                  { icon: 'verified_user', title_ar: 'مطابقة SASO', desc_ar: 'مطابق لكافة اللوائح الفنية لهيئة المواصفات السعودية.' },
                  { icon: 'inventory_2', title_ar: 'توريد مباشر', desc_ar: 'مستودعات مركزية في الرياض وجدة والدمام لتوريد فوري.' },
                  { icon: 'military_tech', title_ar: 'ستانلس ستيل 304', desc_ar: 'سبيكة مقاومة للأملاح والصدأ تدوم لعقود.' },
                ]
            ).map((badge: any, idx: number) => (
              <div
                key={idx}
                className="bg-surface-container-lowest p-3 sm:p-space-md rounded-xl shadow-sm hover:shadow-md border border-surface-container-high/80 hover:border-secondary/40 transition-all flex flex-col sm:flex-row items-start gap-2 sm:gap-space-sm"
              >
                <div
                  className={`w-9 h-9 sm:w-12 sm:h-12 rounded-lg ${
                    idx % 2 === 0 ? 'bg-secondary/10 text-secondary' : 'bg-primary-container/15 text-primary-container'
                  } flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-xl sm:text-2xl">{badge.icon || 'verified_user'}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold leading-tight">
                    {badge.title_ar || badge.title_en || badge.title}
                  </h3>
                  <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                    {badge.desc_ar || badge.desc_en || badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Core Component Showcase Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-space-sm pt-1 sm:pt-2">
            {(pillars?.meta?.components_strip && Array.isArray(pillars.meta.components_strip) && pillars.meta.components_strip.length > 0
              ? pillars.meta.components_strip
              : [
                  { icon: 'filter_alt', title_ar: 'فلاتر مياه ذكية', sub_ar: 'تنقية ميكرونية 5 مراحل' },
                  { icon: 'mode_fan', title_ar: 'مراوح سحب سقفية', sub_ar: 'محركات صامتة EC' },
                  { icon: 'volume_off', title_ar: 'مواسير عزل صوتي', sub_ar: 'ثلاثية الطبقات وكاتمة للصوت' },
                  { icon: 'grid_view', title_ar: 'صفايات أرضية فاخرة', sub_ar: 'صمام مغناطيسي مانع للروائح' },
                ]
            ).map((comp: any, idx: number) => (
              <div
                key={idx}
                className="bg-surface-container-lowest/80 p-2 sm:p-space-sm rounded-lg border border-surface-container-high/70 hover:border-primary/30 shadow-2xs transition-all flex items-center gap-2 sm:gap-3 min-w-0"
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded bg-surface-container flex items-center justify-center ${
                    idx % 2 === 0 ? 'text-primary-container' : 'text-secondary'
                  } shrink-0`}
                >
                  <span className="material-symbols-outlined text-lg sm:text-2xl">{comp.icon || 'grid_view'}</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-body-sm text-xs sm:text-body-sm text-on-surface font-bold truncate">
                    {comp.title_ar || comp.title_en || comp.title}
                  </span>
                  <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">
                    {comp.sub_ar || comp.sub_en || comp.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ================= DEDICATED MEDIA / VIDEO SECTION (CMS INTEGRATED) ================= */}
      {(!mediaVideo || mediaVideo.is_active !== false) && (
        <HomeVideoSection
          isArabic={true}
          section={mediaVideo}
          videoSrc={mediaVideo?.meta?.video_url || mediaVideo?.media_url || '/assets/videos/hex-engineering-showcase.mp4'}
          posterSrc={mediaVideo?.meta?.poster_url || '/assets/about-factory.webp'}
        />
      )}

      {/* ================= SECTION 2: LATEST PRODUCTS & SYSTEMS ================= */}
      <section data-cms-section="home_featured_products" className="w-full bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/70 relative" id="products-showcase">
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
                      aria-hidden="true"
                      tabIndex={-1}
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
                        aria-label={p.nameAr}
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
                      aria-label={`اكتشف مواصفات وموديلات ${p.name}`}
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

      {/* ================= SECTION: WATER SYSTEMS ================= */}
      {(!water || water.is_active !== false) && (
      <section data-cms-section="home_water_systems" className="w-full bg-surface-container/40 dark:bg-surface-container-low/60 py-12 md:py-space-xl border-b border-surface-container-high/70 relative">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 font-label-technical text-xs font-bold uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-sm">water_drop</span>
                <span>{water?.subtitle_ar || water?.subtitle || 'HYDRAULIC ENGINEERING // PRECISION SUS 304 DRAINAGE'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {water?.title_ar || water?.title || 'أنظمة تدفق المياه والضخ الذكي والصرف الهندسي'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1 max-w-3xl">
                {water?.content_ar || water?.content || 'مضخات تردد متغير VFD ذكية توفر ضغطاً ثابتاً ومحطات تنقية نانوية متطورة وصفايات ستانلس ستيل 304 غير قابلة للصدأ.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3.5 py-1.5 rounded-full bg-cyan-100/90 dark:bg-cyan-950/80 text-cyan-900 dark:text-cyan-200 font-bold border border-cyan-500/40">
                {water?.meta?.pump_technology || 'Smart Inverter VFD'}
              </span>
            </div>
          </div>

          {/* 4 Water Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-space-md">
            {(water?.meta?.products && Array.isArray(water.meta.products) && water.meta.products.length > 0
              ? water.meta.products
              : [
                  {
                    image: '/assets/drain.webp',
                    badge: 'SS 304 GRADE',
                    title_ar: 'صفايات أرضية فاخرة ستانلس ستيل 304',
                    desc_ar: 'مزوّدة بصمام مغناطيسي يمنع ارتداد الروائح والحشرات تماماً، مع تدفق تصريف عالٍ يصل إلى 60 لتر/دقيقة.',
                    link: '/products/hexdrainer-dual-face',
                  },
                  {
                    image: '/assets/filter.webp',
                    badge: '5-STAGE NANO',
                    title_ar: 'فلاتر تنقية ومعالجة مركزية متعددة المراحل',
                    desc_ar: 'تنقية ميكرونية شاملة من الشوائب والكلور والمعادن الثقيلة، تحمي تمديدات المبنى وأجهزته من الترسبات.',
                    link: '/products/hextank-water-filtration',
                  },
                  {
                    image: '/assets/pump.webp',
                    badge: 'INVERTER VFD',
                    title_ar: 'مضخات رفع وضغط ذكية فائقة الهدوء',
                    desc_ar: 'محرك بتردد متغير (VFD) يضبط ضغط الماء تلقائياً حسب الاستهلاك، بتوفير في الكهرباء يصل إلى 50%.',
                    link: '/products/hex-water-pumps',
                  },
                  {
                    image: '/assets/heater.webp',
                    badge: 'INSTANT 85°C',
                    title_ar: 'سخانات مياه ذكية وفورية عالية الكفاءة',
                    desc_ar: 'تسخين فوري بالطلب يقلل الهدر الحراري بنسبة 60% مع شاشة لمس للتحكم الدقيق بدرجة الحرارة.',
                    link: '/products/hex-instant-water-heaters',
                  },
                ]
            ).map((prod: any, idx: number) => {
              const navKey = prod.link ? prod.link.replace('/products/', '') : `water-${idx}`;
              return (
                <div
                  key={idx}
                  className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-surface-container-high/80 hover:border-cyan-500/40 flex flex-col justify-between group transition-all duration-300"
                >
                  <div>
                    <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                      <LazyImage
                        src={prod.image || '/assets/drain.webp'}
                        alt={prod.title_ar || prod.title || 'Water System Product'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {prod.badge && (
                        <span className="absolute top-2.5 right-2.5 font-label-metric text-[10px] px-2 py-0.5 rounded bg-cyan-50/95 dark:bg-cyan-950/90 text-cyan-950 dark:text-cyan-100 font-bold backdrop-blur-sm border border-cyan-500/30">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 space-y-1.5">
                      <h3 className="font-headline-sm text-sm sm:text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors line-clamp-1">
                        {prod.title_ar || prod.title_en || prod.title}
                      </h3>
                      <p className="font-body-sm text-xs text-tertiary line-clamp-2 leading-relaxed">
                        {prod.desc_ar || prod.desc_en || prod.desc}
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 pt-0">
                    <Link
                      href={prod.link || '/products'}
                      aria-label={`عرض التفاصيل الفنية لـ ${prod.title_ar || prod.title_en || prod.title}`}
                      onClick={() => setNavigatingSlug(navKey)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high/80 text-on-surface font-body-sm text-xs font-semibold transition-all group-hover:border-primary/30"
                    >
                      {navigatingSlug === navKey ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary shrink-0" />
                          <span>جاري التحميل...</span>
                        </>
                      ) : (
                        <>
                          <span>عرض التفاصيل الفنية</span>
                          <span className="material-symbols-outlined text-sm">arrow_back</span>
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
      )}

      {/* ================= SECTION 3: INTERNAL VENTILATION ================= */}
      <section data-cms-section="home_internal_ventilation" className="w-full bg-gradient-to-b from-surface-container-low via-surface-container/50 to-surface-container-low dark:from-surface-container-lowest dark:via-surface-container-low/80 dark:to-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/80 relative overflow-hidden">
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
                        <span className="block text-[11px] text-tertiary mt-1 truncate">
                          {m.spec_ar || m.spec_en}
                        </span>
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
      <section data-cms-section="home_kitchen_hoods" className="w-full bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high/70 relative">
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
                        <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-slate-900/90 text-white font-bold backdrop-blur-md border border-white/20">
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
                      aria-label={`عرض المواصفات الفنية لـ ${hood.title_ar || hood.title_en || hood.title}`}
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
      <section data-cms-section="home_roof_fans" className="w-full bg-surface-container/50 dark:bg-surface-container-low/70 py-12 md:py-space-xl border-b border-surface-container-high/80 relative">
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
                        aria-label={`عرض مواصفات ${fan.title_ar || fan.title_en || fan.title}`}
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
          <div className="space-y-space-sm pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider block">
                  {reduxSections['home_technical_table']?.subtitle_ar || 'SBC 501 / SASO VERIFIED SPECIFICATIONS'}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">
                  {reduxSections['home_technical_table']?.title_ar || 'جدول المقارنة الفنية لموديلات مراوح وشفاطات HEX'}
                </h3>
              </div>
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-surface-container text-tertiary font-semibold self-start sm:self-auto">
                {reduxSections['home_technical_table']?.content_ar ? 'بيانات هندسية معتمدة' : 'Official Benchmark Matrix'}
              </span>
            </div>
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
                      <td className="p-4 font-label-technical text-amber-900 dark:text-amber-300 font-bold">{row.airflow || row.cfm}</td>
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
        </div>
      </section>

      {/* ================= SECTION 6: CFM CALCULATOR ================= */}
      <section data-cms-section="home_cfm_calculator_teaser" className="w-full bg-surface-container-lowest py-14 sm:py-20 md:py-space-xl border-b border-surface-container-high/70 relative" id="cfm-calculator">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-8 sm:space-y-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-sm">tune</span>
              <span>{cfm?.subtitle_ar || cfm?.subtitle || 'المحاكي الهندسي التفاعلي // كود SBC 501'}</span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              {cfm?.title_ar || cfm?.title || 'حاسبة ومحاكاة تدفق الهواء CFM لمشروعك فورياً'}
            </h2>
            <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed">
              {cfm?.content_ar || cfm?.content || 'احسب حجم المساحة (م³)، واضبط معدل تجديد الهواء ACH للحصول على سعة السحب المطلوبة والموديل المطابق فورياً وفق كود البناء السعودي SBC 501.'}
            </p>
          </div>

          <CfmCalculatorEngine isHome={true} initialSections={initialSections} />
        </div>
      </section>

      {/* ================= SECTION 7: WARRANTY & CONSULTATION ================= */}
      <section data-cms-section="home_consultation" className="w-full bg-gradient-to-b from-surface-container-low/60 via-surface to-surface-container-lowest py-14 sm:py-20 md:py-space-xl relative" id="quote">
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
                href={`tel:${contact.phoneRaw || warranty?.meta?.hotline_number || '+966138000000'}`}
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
                      {contact.phone || warranty?.meta?.hotline_number || '+966 13 800 0000'}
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
                      {contact.workingHoursAr || 'الأحد - الخميس: 8:00 ص - 6:00 م'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form Box */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-space-md sm:p-space-lg rounded-2xl shadow-xl border border-surface-container-high/80">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setConsultSubmitting(true);
                  try {
                    await dispatch(
                      submitHomeConsultation({
                        full_name: fullName,
                        phone: phone,
                        email: email.trim() || undefined,
                        project_city: projectCity,
                        project_type: projectType,
                        notes: notes,
                        calculated_cfm: calculatedCFM,
                        document: consultDoc,
                      })
                    ).unwrap();
                  } catch (err) {
                    console.error('Failed to submit quote:', err);
                  } finally {
                    setFullName('');
                    setPhone('');
                    setEmail('');
                    setProjectCity('');
                    setProjectType('فيلا سكنية خاصة');
                    setNotes('');
                    setConsultDoc(null);
                    setConsultSubmitting(false);
                    setConsultSubmitted(true);
                  }
                }}
                translate="no"
                suppressHydrationWarning
                data-gramm="false"
                data-gramm_editor="false"
                data-enable-grammarly="false"
                autoComplete="off"
                className="space-y-space-sm notranslate"
              >
                {/* Success Notification Banner */}
                {consultSubmitted && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/30 flex items-start justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="material-symbols-outlined text-2xl text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">check_circle</span>
                      <div className="space-y-0.5">
                        <h5 className="font-headline-sm text-sm font-bold text-emerald-800 dark:text-emerald-200">
                          <span>تم استلام طلبكم بنجاح!</span>
                        </h5>
                        <p className="font-body-sm text-xs text-emerald-700/90 dark:text-emerald-300/80 leading-relaxed">
                          <span>
                            تم إرسال البيانات وتفريغ النموذج. سيتواصل معكم مهندس مختص من HEX خلال 24 ساعة لمراجعة المخططات وتقديم عروض الأسعار.
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setConsultSubmitted(false)}
                      className="p-1 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors shrink-0 cursor-pointer"
                      aria-label="إغلاق"
                    >
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>اسم المهندس أو المنشأة</span></label>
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
                    <label className="font-body-sm text-body-sm text-tertiary"><span>رقم الجوال</span></label>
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
                    <label className="font-body-sm text-body-sm text-tertiary"><span>البريد الإلكتروني (اختياري / لاستلام نسخة العرض)</span></label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>المدينة / موقع المشروع</span></label>
                    <input
                      required
                      type="text"
                      value={projectCity}
                      onChange={(e) => setProjectCity(e.target.value)}
                      placeholder="الرياض، جدة، نيوم..."
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="home-consult-project-type" className="font-body-sm text-body-sm text-tertiary"><span>نوع المشروع</span></label>
                  <select
                    id="home-consult-project-type"
                    aria-label="نوع المشروع"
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

                <div className="flex flex-col gap-1">
                  <label htmlFor="home-consult-notes" className="font-body-sm text-body-sm text-tertiary"><span>تفاصيل الاستفسار أو المخططات</span></label>
                  <textarea
                    id="home-consult-notes"
                    aria-label="تفاصيل الاستفسار أو المخططات"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="حدد الأنظمة المطلوبة: شفاطات، مراوح أسطح، فلاتر، صفايات..."
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                  ></textarea>
                </div>

                {/* Optional File / Image / Document Upload */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="home-consult-file" className="font-body-sm text-xs text-tertiary flex items-center justify-between">
                    <span className="flex items-center gap-1 font-semibold text-on-surface">
                      <span className="material-symbols-outlined text-sm text-primary">upload_file</span>
                      <span>إرفاق ملف، مخطط، صورة أو كراسة مواصفات (اختياري)</span>
                    </span>
                    <span className="text-[10.5px]">PDF, DOCX, JPG, PNG (حتى 25MB)</span>
                  </label>
                  {consultDoc ? (
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container border border-primary/30 text-xs">
                      <span className="font-mono text-on-surface truncate max-w-[220px]">{consultDoc.name}</span>
                      <button
                        type="button"
                        onClick={() => setConsultDoc(null)}
                        className="text-tertiary hover:text-red-500 text-xs cursor-pointer font-bold"
                      >
                        إزالة
                      </button>
                    </div>
                  ) : (
                    <input
                      id="home-consult-file"
                      aria-label="إرفاق ملف أو مخطط أو صورة كراسة مواصفات"
                      type="file"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.dwg,.jpg,.jpeg,.png,.webp"
                      onChange={(e) => setConsultDoc(e.target.files?.[0] || null)}
                      className="w-full text-xs text-tertiary file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                    />
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={consultSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 active:scale-95"
                  >
                    {consultSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                        <span>جاري إرسال طلب الاستشارة...</span>
                      </span>
                    ) : (
                      <span>إرسال طلب التسعيرة والاستشارة</span>
                    )}
                  </button>
                  <span className="font-label-metric text-label-metric text-tertiary">
                    استجابة هندسية سريعة
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div data-cms-section="engineering_bulletin">
        <EngineeringBulletinSection initialArticles={initialArticles} locale="ar" />
      </div>
    </div>
  );
}
