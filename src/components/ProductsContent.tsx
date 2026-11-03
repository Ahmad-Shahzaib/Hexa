'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { CatalogueSkeleton } from '@/components/ui/skeleton';
import Catalogue from '@/components/Catalogue';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchProductsSections,
  setProductsSections,
  fetchProductsHeader,
  fetchProductsCta,
  fetchCategories,
  fetchProductsList,
} from '@/redux/pages/products';

export default function ProductsContent({
  initialCategories = [],
  initialProducts = [],
  initialCategorySlug,
  categoryData,
  initialSections,
}: {
  initialCategories?: any[];
  initialProducts?: any[];
  initialCategorySlug?: string;
  categoryData?: any;
  initialSections?: Record<string, any>;
}) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.products.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const catHeader = useAppSelector((state) => state.productsHeader.data) || reduxSections['catalogue_header'] || initialSections?.['catalogue_header'];
  const catCta = useAppSelector((state) => state.productsCta.data) || reduxSections['catalogue_cta'] || initialSections?.['catalogue_cta'];

  useEffect(() => {
    if (initialSections && Object.keys(initialSections).length > 0) {
      dispatch(setProductsSections(initialSections));
    } else if (!reduxSections || Object.keys(reduxSections).length === 0) {
      dispatch(fetchProductsSections());
    }

    if (!initialCategories || initialCategories.length === 0) {
      dispatch(fetchCategories());
    }
    if (!initialProducts || initialProducts.length === 0) {
      dispatch(fetchProductsList());
    }
  }, [dispatch, initialSections, initialCategories, initialProducts]);

  // Default Trust Badges fallback
  const defaultTrustBadges = [
    {
      icon: 'verified_user',
      title: 'SASO Certified',
      sub: 'ISO 9001:2015',
    },
    {
      icon: 'architecture',
      title: 'SBC 501 / 601',
      sub: 'Saudi Building Code',
    },
    {
      icon: 'workspace_premium',
      title: '5-Year Warranty',
      sub: 'Immediate Replacement',
    },
    {
      icon: 'local_shipping',
      title: 'Immediate Dispatch',
      sub: 'All KSA Regions',
    },
  ];

  const trustBadges =
    catHeader?.meta?.trust_badges && Array.isArray(catHeader.meta.trust_badges) && catHeader.meta.trust_badges.length > 0
      ? catHeader.meta.trust_badges
      : defaultTrustBadges;

  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-12 md:py-16 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={catHeader?.media_url || '/assets/hero.webp'}
            alt="HEX Product Catalogue and Certified Equipment"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-24 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px]" />
          <div className="absolute -bottom-24 left-1/3 w-[320px] h-[320px] bg-secondary/10 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumb Trail for Category Route */}
          {categoryData && (
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-tertiary font-medium">
              <Link href="/" className="hover:text-primary transition-colors">
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
              <span>/</span>
              <Link href="/products" className="hover:text-primary transition-colors">
                {isArabic ? 'المنتجات' : 'Products'}
              </Link>
              <span>/</span>
              <span className="text-secondary font-bold">
                {isArabic ? (categoryData.name_ar || categoryData.name) : (categoryData.name_en || categoryData.name)}
              </span>
            </nav>
          )}

          {/* Top Dynamic Technical Pill / Breadcrumb Tag */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {categoryData
                  ? `HEX // ${(categoryData.name_en || categoryData.slug || categoryData.name || '').toUpperCase()}`
                  : (catHeader?.meta?.tag || 'HEX CATALOGUE // 2026 EDITION')}
              </span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container/80 border border-surface-container-high text-tertiary font-label-technical text-xs">
              <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
              <span>SASO &amp; SBC COMPLIANT</span>
            </div>
          </div>

          {/* Headline & Intro */}
          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
              {categoryData ? (
                isArabic ? (categoryData.name_ar || categoryData.name) : (categoryData.name_en || categoryData.name)
              ) : catHeader ? (
                isArabic ? (catHeader.title_ar || catHeader.title) : (catHeader.title_en || catHeader.title)
              ) : (
                <T
                  ar="كتالوج المنتجات والأنظمة الهندسية المعتمدة"
                  en="Certified Products and Engineering Systems"
                />
              )}
            </h1>
            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {categoryData ? (
                isArabic
                  ? (categoryData.description_ar || categoryData.description || `أنظمة ومعدات ${categoryData.name_ar || categoryData.name} المعتمدة وفق كود البناء السعودي SBC والمواصفات القياسية SASO.`)
                  : (categoryData.description_en || categoryData.description || `Certified ${categoryData.name_en || categoryData.name} systems and equipment compliant with Saudi Building Code SBC and SASO.`)
              ) : catHeader ? (
                isArabic
                  ? (catHeader.subtitle_ar || catHeader.subtitle || catHeader.content_ar)
                  : (catHeader.subtitle_en || catHeader.subtitle || catHeader.content_en)
              ) : (
                <T
                  ar="أنظمة المياه والصرف المتطورة، أنظمة التهوية الداخلية وشفاطات المطابخ، ومواد التشطيبات المتخصصة المعتمدة لكبرى المشاريع السكنية والتجارية بالمملكة."
                  en="Advanced water and drainage systems, indoor ventilation and kitchen hoods, and specialized finishing materials certified for major projects across KSA."
                />
              )}
            </p>
          </div>

          {/* Quick Engineering Trust Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3.5 pt-2">
            {trustBadges.map((badge: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/70 shadow-sm min-w-0"
              >
                <span
                  className={`material-symbols-outlined ${
                    idx % 2 === 0 ? 'text-primary' : 'text-secondary'
                  } text-xl sm:text-2xl shrink-0`}
                >
                  {badge.icon}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-technical text-xs font-bold text-on-surface truncate">{badge.title}</span>
                  <span className="font-label-metric text-[10px] text-tertiary truncate">{badge.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue Grid Section */}
      <section className="w-full bg-surface py-10 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<CatalogueSkeleton count={6} />}>
            <Catalogue
              initialCategories={initialCategories}
              initialProducts={initialProducts}
              initialCategorySlug={initialCategorySlug}
            />
          </Suspense>

          {/* Bottom Consultation Banner */}
          <div className="mt-12 sm:mt-16 p-6 sm:p-10 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/80 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="space-y-2 text-center lg:text-start relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/25 text-secondary font-label-technical text-xs">
                <span className="material-symbols-outlined text-sm">support_agent</span>
                <span>
                  {catCta
                    ? isArabic
                      ? catCta.subtitle_ar || catCta.subtitle || 'ENGINEERING MEP SUPPORT'
                      : catCta.subtitle_en || catCta.subtitle || 'ENGINEERING MEP SUPPORT'
                    : 'ENGINEERING MEP SUPPORT'}
                </span>
              </div>
              <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
                {catCta ? (
                  isArabic ? (catCta.title_ar || catCta.title) : (catCta.title_en || catCta.title)
                ) : (
                  <T
                    ar="هل تحتاج لمواصفات هندسية خاصة بمشروعك؟"
                    en="Need Custom Engineering Specs for Your Project?"
                  />
                )}
              </h3>
              <p className="font-body-md text-sm sm:text-base text-tertiary max-w-xl">
                {catCta ? (
                  isArabic
                    ? (catCta.content_ar || catCta.content || catCta.subtitle_ar)
                    : (catCta.content_en || catCta.content || catCta.subtitle_en)
                ) : (
                  <T
                    ar="يقدم فريق مهندسي HEX دراسات تدفق الهواء وحسابات الضغط الهيدروليكي وجداول الكميات للمشاريع الكبرى مجاناً."
                    en="The HEX engineering team provides complimentary airflow simulations, hydraulic pressure calculations, and BOQ schedules for major contractors and consultants."
                  />
                )}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full lg:w-auto shrink-0 relative z-10">
              <Link
                href={catCta?.meta?.cta_primary?.url || '/contact'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all"
              >
                <span className="material-symbols-outlined text-base">engineering</span>
                <span>
                  {catCta?.meta?.cta_primary ? (
                    isArabic
                      ? catCta.meta.cta_primary.label_ar || 'طلب استشارة هندسية'
                      : catCta.meta.cta_primary.label_en || 'Request Engineering Consultation'
                  ) : (
                    <T ar="طلب استشارة هندسية" en="Request Engineering Consultation" />
                  )}
                </span>
              </Link>
              <Link
                href={catCta?.meta?.cta_secondary?.url || '/cfm-calculator'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface font-body-sm text-sm font-semibold hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-base text-secondary">calculate</span>
                <span>
                  {catCta?.meta?.cta_secondary ? (
                    isArabic
                      ? catCta.meta.cta_secondary.label_ar || 'حاسبة CFM'
                      : catCta.meta.cta_secondary.label_en || 'CFM Calculator'
                  ) : (
                    <T ar="حاسبة CFM" en="CFM Calculator" />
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
