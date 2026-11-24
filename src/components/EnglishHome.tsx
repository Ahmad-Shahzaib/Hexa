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
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import { useSiteContact } from '@/hooks/useSiteContact';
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

export default function EnglishHome({ initialSections, initialArticles }: { initialSections?: Record<string, PageSectionItem>; initialArticles?: any[] } = {}) {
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
    { id: 'all', label: 'Latest Approved Products' },
    { id: 'water-systems', label: 'Water Systems' },
    { id: 'indoor-ventilation', label: 'Indoor Ventilation' },
    { id: 'specialized-finishing-materials', label: 'Specialized Finishing' },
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
  const [projectType, setProjectType] = useState('Private Residential Villa');
  const [notes, setNotes] = useState('');
  const [consultDoc, setConsultDoc] = useState<File | null>(null);

  return (
    <div className="en-home w-full" dir="ltr">
      {/* ================= SECTION 0: HERO ================= */}
      <section id="hero-top" data-cms-section="home_hero" className="relative w-full overflow-hidden bg-surface-container-lowest pt-6 pb-16 sm:py-12 md:py-space-xl border-b border-surface-container-high/70">
        {/* Dynamic Background: Moving Video / Static Poster with Client Toggle HUD */}
        <HeroBackgroundVideo
          isArabic={false}
          bgMode={hero?.meta?.bg_mode || 'video'}
          videoSrc={hero?.meta?.video_url || (hero?.media_url?.match(/\.(mp4|webm|ogg|mov)$/i) ? hero.media_url : '/assets/videos/hex-facility-modern.mp4')}
          posterSrc={hero?.meta?.poster_url || (hero?.media_url && !hero.media_url.match(/\.(mp4|webm|ogg|mov)$/i) ? hero.media_url : undefined)}
          initialMode="video"
          autoplay={hero?.meta?.autoplay ?? true}
          loop={hero?.meta?.loop ?? true}
          muted={hero?.meta?.muted ?? true}
        />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10 pt-4 sm:pt-8 md:pt-12">
          {/* Main Hero Content: Left-Aligned Text + Open Facility Background */}
          <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start gap-4 sm:gap-5 md:gap-6">
            {/* Top Eyebrow Technical Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {hero?.subtitle_en || hero?.subtitle || 'Harmonized Engineering Where Precision Meets Unyielding Reliability'}
              </span>
            </div>

            {/* Main H1 Title with Warm Gold Highlight matching Reference */}
            <h1 className="font-display-hero text-[28px] sm:text-[38px] md:text-[48px] lg:text-[56px] font-extrabold text-on-surface leading-[1.15] sm:leading-[1.12] tracking-tight text-balance">
              {hero?.title_en || hero?.title ? (
                (() => {
                  const title = hero.title_en || hero.title;
                  const highlightPart = 'Building Materials & Finishes';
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
                  <span>A Leading Saudi Brand in</span>{' '}
                  <span className="text-[#ea580c] dark:text-[#f59e0b] block sm:inline">
                    Building Materials &amp; Finishes
                  </span>
                </>
              )}
            </h1>

            {/* Supporting Lead Paragraph */}
            <p className="font-body-md text-xs sm:text-sm md:text-base text-tertiary leading-relaxed max-w-2xl font-medium">
              {hero?.content_en || hero?.content || 'Pioneering integrated mechanical ventilation and hydraulic water systems built to the highest Saudi and international building codes for residential and mega-commercial projects.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto">
              <Link
                href={hero?.meta?.cta_primary?.url || '/products'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-primary-container text-on-primary-container font-body-sm text-sm sm:text-base font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <span className="material-symbols-outlined text-lg">smart_display</span>
                <span>{hero?.meta?.cta_primary?.label_en || 'Explore Products'}</span>
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
              <Link
                href={hero?.meta?.cta_secondary?.url || '/cfm-calculator'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-full bg-white/90 dark:bg-surface-container-high/90 border border-gray-200/80 dark:border-white/10 text-on-surface font-body-sm text-sm sm:text-base font-bold hover:bg-white active:scale-[0.98] transition-all shadow-sm backdrop-blur-sm"
              >
                <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                <span>{hero?.meta?.cta_secondary?.label_en || 'Calculate CFM Airflow'}</span>
              </Link>
            </div>
          </div>

          {/* Unified Horizontal Metrics Dock across Bottom */}
          <div className="mt-12 sm:mt-16 w-full p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#0f172a]/90 border border-gray-200/80 dark:border-white/10 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-center">
              
              {/* Metric 1: Airflow Efficiency */}
              <div className="flex flex-col gap-1.5 lg:pr-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-lg">speed</span>
                    <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface">
                      Synchronized Airflow Efficiency
                    </span>
                  </div>
                  <span className="font-label-technical text-xs sm:text-sm font-extrabold text-secondary">
                    {hero?.meta?.hud_metrics?.efficiency || '98.4%'}
                  </span>
                </div>
                <div className="w-full h-1.5 sm:h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden flex">
                  <div className="h-full bg-gradient-to-r from-primary-container via-secondary to-amber-300 rounded-full w-[88%]" />
                </div>
              </div>

              {/* Metric 2: SBC CODE */}
              <div className="flex items-center gap-3 lg:border-l lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pl-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">description</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[0]?.code || 'SBC CODE'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[0]?.label_en || 'SBC 501 Compliant'}
                  </span>
                </div>
              </div>

              {/* Metric 3: 5Y WARRANTY */}
              <div className="flex items-center gap-3 lg:border-l lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pl-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">verified_user</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[1]?.code || '5Y WARRANTY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[1]?.label_en || 'SASO Certified'}
                  </span>
                </div>
              </div>

              {/* Metric 4: EFFICIENCY */}
              <div className="flex items-center gap-3 lg:border-l lg:border-gray-200/80 dark:lg:border-gray-700/80 lg:pl-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-xl">military_tech</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-metric text-[9.5px] font-bold text-secondary uppercase tracking-wider">
                    {hero?.meta?.trust_anchors?.[2]?.code || 'EFFICIENCY'}
                  </span>
                  <span className="font-body-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    {hero?.meta?.trust_anchors?.[2]?.label_en || '5-Year Direct Warranty'}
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
                <span>{pillars?.subtitle_en || (pillars?.subtitle as any)?.en || pillars?.subtitle || 'PRECISION ENGINEERING PILLARS'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {pillars?.title_en || (pillars?.title as any)?.en || pillars?.title || 'Engineering Pillars Behind HEX Reliability'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {pillars?.content_en || (pillars?.content as any)?.en || pillars?.content || 'Strict MEP engineering standards applied across every unit to exceed performance benchmarks in GCC environments.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold">
                {pillars?.meta?.units_badge_en || '50,000+ Units Installed Annually'}
              </span>
            </div>
          </div>

          {/* Trust Badges & Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-space-md">
            {(pillars?.meta?.badges && Array.isArray(pillars.meta.badges) && pillars.meta.badges.length > 0
              ? pillars.meta.badges
              : [
                  { icon: 'approval', title_en: 'Consultant Accreditation', desc_en: 'Approved by leading engineering consulting firms across the Kingdom.' },
                  { icon: 'verified_user', title_en: 'SASO Compliance', desc_en: 'Certified to Saudi SASO standards and international quality frameworks.' },
                  { icon: 'inventory_2', title_en: 'Direct Shipping', desc_en: 'Central distribution hubs in Riyadh, Jeddah and Dammam for immediate delivery.' },
                  { icon: 'military_tech', title_en: '304 Stainless Steel', desc_en: 'Corrosion and salt resistant alloy engineered for decades of endurance.' },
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
                    {badge.title_en || badge.title_ar || badge.title}
                  </h3>
                  <p className="font-body-sm text-[11px] sm:text-body-sm text-tertiary mt-0.5 sm:mt-1 leading-snug line-clamp-3 sm:line-clamp-none">
                    {badge.desc_en || badge.desc_ar || badge.desc}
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
                  { icon: 'filter_alt', title_en: 'Smart Water Filters', sub_en: '5-stage micron purification' },
                  { icon: 'mode_fan', title_en: 'Ceiling Exhaust Fans', sub_en: 'Whisper quiet EC motors' },
                  { icon: 'volume_off', title_en: 'Soundproof Pipes', sub_en: 'Triple-layer acoustic isolation' },
                  { icon: 'grid_view', title_en: 'Luxury Floor Drains', sub_en: 'Magnetic anti-odor core' },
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
                    {comp.title_en || comp.title_ar || comp.title}
                  </span>
                  <span className="font-label-metric text-[9px] sm:text-label-metric text-tertiary truncate">
                    {comp.sub_en || comp.sub_ar || comp.sub}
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
          isArabic={false}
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
                <span>{featuredProducts?.meta?.badge_en || 'OFFICIAL CATALOGUE // 2026 CERTIFIED SYSTEMS'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {featuredProducts?.title_en || featuredProducts?.title || 'Latest Approved HEX Engineering Systems & Products'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary max-w-xl">
                {featuredProducts?.subtitle_en || featuredProducts?.subtitle || 'Explore the latest HEX certified solutions compliant with Saudi Building Code SBC 501 and SASO technical standards.'}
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
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Active Loading Overlay */}
                      {isLoadingProduct && (
                        <div className="absolute inset-0 bg-surface-container-lowest/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-1.5 z-20">
                          <Loader2 className="w-7 h-7 animate-spin text-primary" />
                          <span className="font-label-technical text-[10px] sm:text-[11px] font-bold text-on-surface bg-surface-container-high/90 px-2 sm:px-2.5 py-0.5 rounded-full shadow-md">
                            Loading...
                          </span>
                        </div>
                      )}

                      <div className="absolute top-1.5 sm:top-2.5 start-1.5 sm:start-2.5 end-1.5 sm:end-2.5 flex items-center justify-between pointer-events-none">
                        <span className="font-label-technical text-[8.5px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded bg-surface-container-lowest/90 text-secondary backdrop-blur-md border border-surface-container-high">
                          {p.tag || 'SASO'}
                        </span>
                        <span className="inline-flex items-center gap-0.5 sm:gap-1 font-label-technical text-[8.5px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                          <span className="material-symbols-outlined text-[11px] sm:text-[13px]">verified</span>
                          <span>Approved</span>
                        </span>
                      </div>
                      <span className="absolute bottom-1.5 sm:bottom-2 start-1.5 sm:start-2.5 font-label-technical text-[8.5px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-sm truncate max-w-[85%]">
                        {p.subcategoryNameEn}
                      </span>
                    </Link>

                    <div className="p-2.5 sm:p-4 space-y-1 sm:space-y-2">
                      <Link
                        href={`/products/${p.slug}`}
                        aria-label={p.name}
                        onClick={() => setNavigatingSlug(p.slug)}
                      >
                        <h3 className="font-headline-sm text-xs sm:text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-1">
                          {p.name}
                        </h3>
                      </Link>
                      <p className="font-body-sm text-[10.5px] sm:text-xs text-tertiary line-clamp-2 leading-tight sm:leading-relaxed">
                        {p.intro}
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
                      aria-label={`View specifications and models for ${p.name}`}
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
                          <span>Loading...</span>
                        </>
                      ) : (
                        <>
                          <span className="hidden sm:inline">Explore Specifications & Models</span>
                          <span className="sm:hidden">Explore Specs</span>
                          <span className="material-symbols-outlined text-[13px] sm:text-[15px] group-hover:translate-x-1 transition-transform shrink-0">
                            arrow_forward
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
                  Looking for full systems and technical submittal data?
                </h4>
                <p className="font-body-sm text-xs text-tertiary">
                  Browse the comprehensive catalog organized across the 3 main engineering categories.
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
                  <span>Loading Catalog...</span>
                </>
              ) : (
                <>
                  <span>Explore Full Product Catalog</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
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
                <span>{water?.subtitle_en || water?.subtitle || 'HYDRAULIC ENGINEERING // PRECISION SUS 304 DRAINAGE'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {water?.title_en || water?.title || 'Smart Water Boosting & Architectural Drainage Systems'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1 max-w-3xl">
                {water?.content_en || water?.content || 'Variable frequency drive booster pumps delivering unyielding constant pressure, multi-stage nano filtration, and architectural floor drains.'}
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
                    title_en: 'Stainless Steel 304 Luxury Floor Drains',
                    desc_en: 'Equipped with magnetic anti-odor valve and high-flow drainage up to 60 L/min.',
                    link: '/products/hexdrainer-dual-face',
                  },
                  {
                    image: '/assets/filter.webp',
                    badge: '5-STAGE NANO',
                    title_en: 'Central Multi-Stage Water Filtration Systems',
                    desc_en: 'Comprehensive micron filtration removing sediments, chlorine, and heavy metals.',
                    link: '/products/hextank-water-filtration',
                  },
                  {
                    image: '/assets/pump.webp',
                    badge: 'INVERTER VFD',
                    title_en: 'Smart Ultra-Quiet Variable Booster Pumps',
                    desc_en: 'Dynamic VFD inverter matches motor speed to real demand, cutting energy by 50%.',
                    link: '/products/hex-water-pumps',
                  },
                  {
                    image: '/assets/heater.webp',
                    badge: 'INSTANT 85°C',
                    title_en: 'Smart Instant Electric Water Heaters',
                    desc_en: 'Instant demand heating cutting energy waste by 60% with digital touch temperature presets.',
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
                        alt={prod.title_en || prod.title || 'Water System Product'}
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
                        {prod.title_en || prod.title_ar || prod.title}
                      </h3>
                      <p className="font-body-sm text-xs text-tertiary line-clamp-2 leading-relaxed">
                        {prod.desc_en || prod.desc_ar || prod.desc}
                      </p>
                    </div>
                  </div>
                  <div className="p-3.5 pt-0">
                    <Link
                      href={prod.link || '/products'}
                      aria-label={`View Technical Specs for ${prod.title_en || prod.title}`}
                      onClick={() => setNavigatingSlug(navKey)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high/80 text-on-surface font-body-sm text-xs font-semibold transition-all group-hover:border-primary/30"
                    >
                      {navigatingSlug === navKey ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary shrink-0" />
                          <span>Loading Details...</span>
                        </>
                      ) : (
                        <>
                          <span>View Technical Specs</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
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
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[380px] h-[380px] bg-secondary/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Visual Cutaway Diagram (6 Cols) on Left in LTR */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-lowest p-2 shadow-2xl border border-surface-container-high/80">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <LazyImage src={vent?.media_url || '/assets/ventilation.webp'}
                    alt="Cutaway architectural 3D view of luxury villa ceiling with HEX ventilation inline ducts"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-on-surface font-bold backdrop-blur-sm">
                      Ventilation & Air Recovery Systems
                    </span>
                    <span className="font-label-metric text-label-metric px-2.5 py-0.5 rounded bg-secondary/80 text-on-secondary backdrop-blur-sm">
                      Enhanced Health & Comfort Protection
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 left-3 bg-surface-container-lowest/85 backdrop-blur-md p-2 rounded flex items-center justify-between text-on-surface">
                    <span className="font-body-sm text-body-sm font-semibold">
                      Concealed within false ceilings with minimal profile
                    </span>
                    <span className="font-label-technical text-label-technical text-primary font-bold">HEX INLINE</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  {(vent?.meta?.visual_stats && Array.isArray(vent.meta.visual_stats) && vent.meta.visual_stats.length > 0
                    ? vent.meta.visual_stats
                    : [
                        { label_en: 'Continuous Airflow', value: '99.2%', color: 'secondary' },
                        { label_en: 'Power Rating', value: '38W', color: 'on-surface' },
                        { label_en: 'Vibration Level', value: '0.02 mm/s', color: 'primary' },
                      ]
                  ).map((stat: any, idx: number) => (
                    <div key={idx} className="p-2 rounded bg-surface-container-low border border-surface-container-high/60">
                      <span className="font-label-metric text-label-metric text-tertiary block">{stat.label_en || stat.label_ar}</span>
                      <span className={`font-headline-sm text-headline-sm font-bold ${stat.color === 'secondary' ? 'text-secondary' : stat.color === 'primary' ? 'text-primary' : 'text-on-surface'}`}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column: Detail copy (6 Cols) on Right in LTR */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="inline-flex items-start sm:items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-label-technical text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-base">air</span>
                <span>{vent?.subtitle_en || vent?.subtitle || 'ENGINEERED ACOUSTIC PERFORMANCE // FALSE CEILING INTEGRATION'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                {vent?.title_en || vent?.title || 'Advanced internal ventilation systems'}
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                {vent?.content_en || vent?.content || 'HEX inline duct fans and recovery systems deliver superior performance with exceptional silence. Engineered for seamless integration into false ceilings with minimal energy consumption and maximum air displacement.'}
              </p>
              <p className="hidden sm:block font-body-md text-body-md text-tertiary leading-relaxed">
                {vent?.meta?.secondary_paragraph?.en || 'We realize how vital it is for these systems to operate at peak efficiency to secure cost-effective operation while maintaining the lowest possible sound levels.'}
              </p>

              {/* Spec Metric Cards */}
              <div className="grid grid-cols-2 gap-2 sm:gap-space-sm pt-2">
                {(vent?.meta?.spec_cards && Array.isArray(vent.meta.spec_cards) && vent.meta.spec_cards.length > 0
                  ? vent.meta.spec_cards
                  : [
                      { icon: 'speed', value_en: 'EC MOTOR', desc_en: 'Continuous variable speed' },
                      { icon: 'volume_down', value_en: '18-22 dB', desc_en: 'Super quiet operation' },
                    ]
                ).map((card: any, idx: number) => (
                  <div key={idx} className="p-2.5 sm:p-space-sm rounded-lg bg-surface-container-lowest border border-surface-container-high/80 hover:border-secondary/40 shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-3 min-w-0">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                      <span className="material-symbols-outlined text-lg sm:text-2xl">{card.icon || 'speed'}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="font-headline-sm text-xs sm:text-headline-sm text-on-surface font-bold truncate block">{card.value_en || card.value_ar}</span>
                      <p className="font-body-sm text-[10.5px] sm:text-body-sm text-tertiary truncate sm:line-clamp-none">{card.desc_en || card.desc_ar}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {(vent?.meta?.tag_pills && Array.isArray(vent.meta.tag_pills) && vent.meta.tag_pills.length > 0
                  ? vent.meta.tag_pills
                  : [
                      { label_en: 'LOW SOUND LEVEL' },
                      { label_en: 'HIGH STATIC PRESSURE' },
                      { label_en: 'ENERGY EFFICIENT MOTOR' },
                      { label_en: 'EASY MAINTENANCE' },
                    ]
                ).map((pill: any, idx: number) => (
                  <span key={idx} className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface border border-surface-container-high/70 shadow-2xs">
                    {pill.label_en || pill.label_ar}
                  </span>
                ))}
              </div>

              {/* Featured Ventilation Models from CMS */}
              {vent?.meta?.models && Array.isArray(vent.meta.models) && vent.meta.models.length > 0 && (
                <div className="pt-3 border-t border-surface-container-high/60 space-y-2">
                  <span className="font-label-metric text-label-metric text-tertiary uppercase tracking-wider block">
                    Featured Ventilation Models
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
                            {m.tag_en || m.tag_ar}
                          </span>
                        </div>
                        <span className="block text-[11px] text-tertiary mt-1 truncate">
                          {m.spec_en || m.spec_ar}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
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
                <span>{hoods?.subtitle_en || hoods?.subtitle || 'SMART VENTILATION // HIGH EXTRACTION'}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-2">
                {hoods?.title_en || hoods?.title || 'Professional kitchen extractor hoods (HEX HOOD)'}
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                {hoods?.content_en || hoods?.content || 'Engineered for high-heat and grease environments with smart touch controls, gesture sensors, and commercial-grade baffle filters.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3.5 py-1.5 rounded-full bg-surface-container-low border border-surface-container-high text-tertiary font-semibold shadow-2xs">
                {hoods?.meta?.category_tag?.en || (typeof hoods?.meta?.category_tag === 'string' ? hoods.meta.category_tag : 'Commercial & residential grade')}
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
                    image_badge_en: 'COMPACT BUILT-IN',
                    series_tag_en: 'SLIM LINE',
                    model_code: 'KH6020S',
                    title_en: 'HEX HOOD Slim Touch Line Series',
                    desc_en: 'Flush cabinet integration with whisper-quiet airflow, multi-layer aluminum mesh filter, and dual extraction speeds.',
                    spec1_label_en: 'Air extraction:',
                    spec1_value_en: '650 CFM',
                    spec2_label_en: 'Sound level:',
                    spec2_value_en: '< 42 dB',
                    spec3_label_en: 'Control type:',
                    spec3_value_en: 'Digital Touch / Remote',
                    link: '/products/hex-hood-kitchen-canopies',
                  },
                  {
                    image: '/assets/hood-tshape.webp',
                    image_badge_en: 'T-SHAPE DESIGN',
                    series_tag_en: 'ISLAND / WALL',
                    model_code: 'KH9074T',
                    title_en: 'Island COMBO Full Steel Design',
                    desc_en: 'Brushed titanium stainless steel with heavy-duty dishwasher-safe baffle filters and high-intensity dual LED lighting.',
                    spec1_label_en: 'Air extraction:',
                    spec1_value_en: '1,000 CFM',
                    spec2_label_en: 'Filter material:',
                    spec2_value_en: 'Commercial Stainless Steel Baffle',
                    spec3_label_en: 'Lighting:',
                    spec3_value_en: 'Dual LED Matrix Bar',
                    link: '/products/hex-hood-kitchen-canopies',
                  },
                  {
                    image: '/assets/hood-premium.webp',
                    image_badge_en: 'STAINLESS STEEL 304',
                    series_tag_en: 'FLAGSHIP MODEL',
                    model_code: 'KH9035L',
                    title_en: 'High-Performance KH9035L Model',
                    desc_en: 'Black tempered glass touch fascia with dual-turbine high-pressure blower and intelligent infrared gesture recognition.',
                    spec1_label_en: 'Air extraction:',
                    spec1_value_en: '1,200 CFM',
                    spec2_label_en: 'Sound level:',
                    spec2_value_en: '< 48 dB',
                    spec3_label_en: 'Control interface:',
                    spec3_value_en: 'Touchless Wave Gestures',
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
                        alt={hood.title_en || hood.title || hood.model_code || 'Kitchen Hood'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {(hood.image_badge_en || hood.image_badge) && (
                        <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-slate-900/90 text-white font-bold backdrop-blur-md border border-white/20">
                          {hood.image_badge_en || hood.image_badge}
                        </span>
                      )}
                    </div>
                    <div className="p-space-md space-y-space-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-label-metric text-label-metric text-primary-container font-bold">
                          {hood.series_tag_en || hood.series_tag || 'SLIM LINE'}
                        </span>
                        {hood.model_code && (
                          <span className="font-label-metric text-label-metric text-tertiary">{hood.model_code}</span>
                        )}
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                        {hood.title_en || hood.title}
                      </h3>
                      <p className="font-body-sm text-body-sm text-tertiary">
                        {hood.desc_en || hood.desc || hood.description}
                      </p>
                      <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                        {(hood.spec1_label_en || hood.spec1_value_en) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec1_label_en || 'Air extraction:'}</span>
                            <span className="font-label-technical text-label-technical text-on-surface font-semibold">{hood.spec1_value_en}</span>
                          </div>
                        )}
                        {(hood.spec2_label_en || hood.spec2_value_en) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec2_label_en || 'Sound level:'}</span>
                            <span className="font-label-technical text-label-technical text-secondary font-semibold">{hood.spec2_value_en}</span>
                          </div>
                        )}
                        {(hood.spec3_label_en || hood.spec3_value_en) && (
                          <div className="flex items-center justify-between">
                            <span>{hood.spec3_label_en || 'Control type:'}</span>
                            <span className="font-body-sm text-body-sm text-on-surface">{hood.spec3_value_en}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-space-md pt-0">
                    <Link
                      href={hood.link || '/products/hex-hood-kitchen-canopies'}
                      aria-label={`View technical specifications for ${hood.title_en || hood.title}`}
                      onClick={() => setNavigatingSlug(navKey)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm font-semibold transition-all"
                    >
                      {navigatingSlug === navKey ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
                          <span>Loading...</span>
                        </>
                      ) : (
                        <>
                          <span>View technical specifications</span>
                          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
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
        <div className="absolute -top-20 right-1/4 w-[360px] h-[360px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg relative z-10">
          <div className="space-y-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-bold uppercase tracking-wider">
                {roof?.meta?.badge1?.en || (typeof roof?.meta?.badge1 === 'string' ? roof.meta.badge1 : 'HEAVY DUTY')}
              </span>
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary font-bold uppercase tracking-wider">
                {roof?.meta?.badge2?.en || (typeof roof?.meta?.badge2 === 'string' ? roof.meta.badge2 : 'INDUSTRIAL VENTILATION')}
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
              {roof?.title_en || roof?.title || 'Industrial and commercial roof fans (ROOF FANS)'}
            </h2>
            <p className="font-body-md text-body-md text-tertiary max-w-3xl">
              {roof?.content_en || roof?.content || 'Engineered for heavy-duty commercial and industrial rooftop ventilation, resistant to extreme temperatures, sand and corrosion.'}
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
                    tag1_en: 'VERTICAL DISCHARGE',
                    tag2_en: 'HEAVY INDUSTRIAL',
                    title_en: 'HEX TORNADO-1200',
                    desc_en: 'High-velocity vertical discharge rooftop exhaust fan engineered to eject smoke, grease and high-heat air safely away from roofs.',
                    capacity_label_en: 'Capacity:',
                    capacity_value_en: '2,800 CFM',
                    pressure_label_en: 'Pressure:',
                    pressure_value_en: '450 Pa',
                    button_text_en: 'View Specs',
                    link: '/products/hex-tornado-1300',
                  },
                  {
                    image: '/assets/fan-raptor.webp',
                    model_code: 'HEX RAPTOR 1300',
                    tag1_en: 'CENTRIFUGAL ROOF COWL',
                    tag2_en: 'COMMERCIAL RATED',
                    title_en: 'HEX RAPTOR 1300',
                    desc_en: 'Aerodynamic spun aluminum centrifugal roof cowl fan for commercial kitchens, restaurants and facilities with high static loads.',
                    capacity_label_en: 'Capacity:',
                    capacity_value_en: '1,850 CFM',
                    pressure_label_en: 'Pressure:',
                    pressure_value_en: '380 Pa',
                    button_text_en: 'View Specs',
                    link: '/products/hex-raptor-1300',
                  },
                ]
            ).map((fan: any, idx: number) => {
              const navKey = fan.model_code ? `hex-${fan.model_code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : `fan-${idx}`;
              return (
                <div key={idx} className="bg-surface-container-lowest rounded-xl p-space-md shadow-md border border-surface-container-high/80 hover:border-secondary/40 flex flex-col sm:flex-row gap-space-md items-center group transition-all">
                  <div className="space-y-space-xs flex-1">
                    <div className="flex items-center gap-2">
                      {(fan.tag1_en || fan.tag1) && (
                        <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                          {fan.tag1_en || fan.tag1}
                        </span>
                      )}
                      {(fan.tag2_en || fan.tag2) && (
                        <span className="font-label-metric text-label-metric text-primary-container font-bold">
                          {fan.tag2_en || fan.tag2}
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {fan.title_en || fan.title || fan.model_code}
                    </h3>
                    <p className="font-body-sm text-body-sm text-tertiary">
                      {fan.desc_en || fan.desc || fan.description}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-tertiary">
                      {(fan.capacity_label_en || fan.capacity_value_en) && (
                        <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">
                          {fan.capacity_label_en ? `${fan.capacity_label_en} ` : 'Capacity: '}{fan.capacity_value_en}
                        </span>
                      )}
                      {(fan.pressure_label_en || fan.pressure_value_en) && (
                        <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">
                          {fan.pressure_label_en ? `${fan.pressure_label_en} ` : 'Pressure: '}{fan.pressure_value_en}
                        </span>
                      )}
                      <Link
                        href={fan.link || '/products'}
                        aria-label={`View specs for ${fan.title_en || fan.title}`}
                        onClick={() => setNavigatingSlug(navKey)}
                        className="ms-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs font-bold hover:bg-inverse-primary transition-all"
                      >
                        {navigatingSlug === navKey ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-white shrink-0" />
                            <span>Loading...</span>
                          </>
                        ) : (
                          <>
                            <span>{fan.button_text_en || fan.button_text || 'View Specs'}</span>
                            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                          </>
                        )}
                      </Link>
                    </div>
                  </div>
                  <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                    <LazyImage
                      src={fan.image || '/assets/fan-tornado.webp'}
                      alt={fan.title_en || fan.title || fan.model_code || 'Roof Fan'}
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
                  {reduxSections['home_technical_table']?.subtitle_en || 'SBC 501 / SASO VERIFIED SPECIFICATIONS'}
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface font-bold mt-1">
                  {reduxSections['home_technical_table']?.title_en || 'HEX Equipment Technical Specification Benchmarks'}
                </h3>
              </div>
              <span className="font-label-metric text-xs px-3 py-1 rounded-full bg-surface-container text-tertiary font-semibold self-start sm:self-auto">
                Official Benchmark Matrix
              </span>
            </div>
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-lg border border-surface-container-high/80">
            {/* Mobile swipe helper cue */}
            <div className="sm:hidden flex items-center justify-between px-3 py-2 bg-surface-container-high/60 border-b border-surface-container-high text-[11px] text-tertiary font-label-technical">
              <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                <span className="material-symbols-outlined text-sm text-secondary animate-pulse">swipe</span>
                Swipe table horizontally to compare specs
              </span>
              <span className="text-secondary font-bold font-label-metric">SBC 501</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-surface-container-high/90 text-on-surface border-b border-surface-container-high font-label-technical text-label-technical">
                    <th className="p-4 font-bold">Model</th>
                    <th className="p-4 font-bold">Motor Type / Power</th>
                    <th className="p-4 font-bold">Airflow (CFM / m³/h)</th>
                    <th className="p-4 font-bold">Static Pressure (Pa)</th>
                    <th className="p-4 font-bold">Sound Level (dB(A))</th>
                    <th className="p-4 font-bold">Warranty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high/80">
                  {((roof?.meta?.specs_table && Array.isArray(roof.meta.specs_table) && roof.meta.specs_table.length > 0)
                    ? roof.meta.specs_table
                    : [
                        { model: 'HEX TORNADO-1200', motor_power: 'EC / 1.1 kW', airflow: '2,800 / 4,750', pressure: '450 Pa', noise: '58 dB', warranty_en: '5 Years Immediate' },
                        { model: 'HEX RAPTOR 1300', motor_power: 'AC Induction / 750W', airflow: '1,850 / 3,140', pressure: '380 Pa', noise: '52 dB', warranty_en: '5 Years Immediate' },
                        { model: 'HEX RAPTOR 900', motor_power: 'EC / 450W', airflow: '920 / 1,560', pressure: '310 Pa', noise: '46 dB', warranty_en: '5 Years Immediate' },
                      ]
                  ).map((row: any, idx: number) => (
                    <tr key={idx} className="hover:bg-surface-container-low/70 transition-colors">
                      <td className="p-4 font-bold text-on-surface">{row.model}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.motor_power || row.power}</td>
                      <td className="p-4 font-label-technical text-amber-900 dark:text-amber-300 font-bold">{row.airflow || row.cfm}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.pressure}</td>
                      <td className="p-4 font-label-technical text-tertiary">{row.noise}</td>
                      <td className="p-4 font-label-technical text-primary-container font-bold">{row.warranty_en || row.warranty || '5 Years Immediate'}</td>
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
              <span>{cfm?.subtitle_en || cfm?.subtitle || 'INTERACTIVE ENGINEERING SIMULATOR // SBC 501'}</span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              {cfm?.title_en || cfm?.title || 'Instant Airflow CFM Sizing & Equipment Simulation'}
            </h2>
            <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed">
              {cfm?.content_en || cfm?.content || 'Calculate net room volume (m³) and air changes per hour (ACH) to determine exact CFM and matched HEX certified models.'}
            </p>
          </div>

          <CfmCalculatorEngine isHome={true} initialSections={initialSections} />
        </div>
      </section>

      {/* ================= SECTION 7: WARRANTY & CONSULTATION ================= */}
      <section data-cms-section="home_consultation" className="w-full bg-gradient-to-b from-surface-container-low/60 via-surface to-surface-container-lowest py-14 sm:py-20 md:py-space-xl relative" id="quote">
        <div className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] bg-secondary/8 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl relative z-10">
          {/* Prominent 5-Year Immediate Replacement Badge Container */}
          <div className="relative bg-gradient-to-r from-surface-container via-surface-container-low to-surface-container border border-secondary/35 p-space-md sm:p-space-lg md:p-space-xl rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-space-lg overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-space-lg text-center md:text-left">
              {/* Big Golden Seal */}
              <div className="w-24 h-24 rounded-2xl bg-secondary/20 border border-secondary/30 flex flex-col items-center justify-center text-secondary shadow-[0_0_30px_rgba(255,185,85,0.25)] shrink-0">
                <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                <span className="font-label-metric text-label-metric font-bold mt-1">5 YEARS</span>
              </div>
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
                  <span>HEX EXCLUSIVE GOLD GUARANTEE</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                  {warranty?.title_en || warranty?.title || 'Immediate replacement for 5 years without waiting for maintenance'}
                </h2>
                <p className="font-body-md text-body-md text-tertiary max-w-2xl leading-relaxed">
                  {warranty?.content_en || warranty?.content || 'At Hex, we believe in the manufacturing quality of HEX products, and provide immediate replacement from the showroom for defective ventilation systems without waiting for maintenance, based on the warranty terms.'}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={`tel:${contact.phoneRaw || warranty?.meta?.hotline_number || '+966138000000'}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary text-on-secondary font-body-md text-body-md font-bold shadow-lg hover:bg-secondary-fixed-dim transition-all"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>{warranty?.meta?.hotline_label_en || 'Engineer Hotline ↗'}</span>
              </a>
            </div>
          </div>

          {/* Engineer Consultation Booking Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-5 space-y-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                {consult?.title_en || consult?.title || 'Book an Engineering Consultation for your project'}
              </h3>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                {consult?.subtitle_en || consult?.subtitle || 'Contact our technical sales team for custom project calculations, submittals, CAD drawings, and volume pricing within 24 hours.'}
              </p>
              <div className="space-y-space-sm pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">Direct Toll-Free Line</span>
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
                    <span className="font-body-sm text-body-sm text-tertiary">Engineering Support Hours</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">
                      {contact.workingHoursEn || 'Sunday - Thursday: 8:00 AM - 6:00 PM'}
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
                    setProjectType('Private Luxury Villa');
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
                          <span>Request Received Successfully!</span>
                        </h5>
                        <p className="font-body-sm text-xs text-emerald-700/90 dark:text-emerald-300/80 leading-relaxed">
                          <span>
                            The form has been cleared. A qualified HEX project engineer will contact you within 24 hours with custom specifications and quotation.
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setConsultSubmitted(false)}
                      className="p-1 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors shrink-0 cursor-pointer"
                      aria-label="Dismiss"
                    >
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>Engineer / Company Name</span></label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>Phone Number</span></label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+966 5x xxx xxxx"
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>Email Address (Optional / To receive quotation copy)</span></label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary"><span>Project Location / City</span></label>
                    <input
                      required
                      type="text"
                      value={projectCity}
                      onChange={(e) => setProjectCity(e.target.value)}
                      placeholder="Riyadh, Jeddah, NEOM..."
                      className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="en-home-consult-project-type" className="font-body-sm text-body-sm text-tertiary"><span>Project Type</span></label>
                  <select
                    id="en-home-consult-project-type"
                    aria-label="Project Type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                  >
                    <option value="Private Luxury Villa">Private Luxury Villa</option>
                    <option value="Commercial Complex / Restaurant">Commercial Complex / Restaurant</option>
                    <option value="Hospitality / Mega Residential">Hospitality / Mega Residential</option>
                    <option value="Industrial Warehouse / Facility">Industrial Warehouse / Facility</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="en-home-consult-notes" className="font-body-sm text-body-sm text-tertiary"><span>Project Requirements & Specifications</span></label>
                  <textarea
                    id="en-home-consult-notes"
                    aria-label="Project Requirements & Specifications"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify required systems: Kitchen hoods, roof fans, water filters, floor drains..."
                    className="w-full px-3 py-2.5 rounded-lg bg-surface-container-low/70 border border-surface-container-high/80 text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container shadow-2xs"
                  ></textarea>
                </div>

                {/* Optional File / Image / Document Upload */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="en-home-consult-file" className="font-body-sm text-xs text-tertiary flex items-center justify-between">
                    <span className="flex items-center gap-1 font-semibold text-on-surface">
                      <span className="material-symbols-outlined text-sm text-primary">upload_file</span>
                      <span>Attach Project BOQ, Drawings, or Images (Optional)</span>
                    </span>
                    <span className="text-[10.5px]">PDF, DOCX, JPG, PNG (Up to 25MB)</span>
                  </label>
                  {consultDoc ? (
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface-container border border-primary/30 text-xs">
                      <span className="font-mono text-on-surface truncate max-w-[220px]">{consultDoc.name}</span>
                      <button
                        type="button"
                        onClick={() => setConsultDoc(null)}
                        className="text-tertiary hover:text-red-500 text-xs cursor-pointer font-bold"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <input
                      id="en-home-consult-file"
                      aria-label="Attach Project BOQ, Drawings, or Images"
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
                        <span>Sending Request...</span>
                      </span>
                    ) : (
                      <span>Send Request and Schedule Visit</span>
                    )}
                  </button>
                  <span className="font-label-metric text-label-metric text-tertiary">
                    Fast Engineering Turnaround
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <div data-cms-section="engineering_bulletin">
        <EngineeringBulletinSection initialArticles={initialArticles} locale="en" />
      </div>
    </div>
  );
}
