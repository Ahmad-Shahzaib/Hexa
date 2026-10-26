'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product, ProductModel } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import LazyImage from '@/components/LazyImage';
import ProductCard from '@/components/ProductCard';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const { isArabic } = useLanguage();

  // All available gallery images: main image + gallery items (deduplicated)
  const allImages = Array.from(new Set([product.image, ...(product.gallery || [])])).filter(Boolean);

  const [activeImage, setActiveImage] = useState<string>(allImages[0] || product.image);
  const [selectedModelIndex, setSelectedModelIndex] = useState<number>(0);

  const models = product.models || [];
  const activeModel: ProductModel | undefined = models[selectedModelIndex];

  const title = isArabic ? product.nameAr || product.name : product.name;
  const desc = isArabic ? product.introAr || product.intro : product.intro;
  const fullDesc = isArabic
    ? product.descriptionAr || product.description || desc
    : product.description || desc;

  const mainCatName = isArabic ? product.mainCategoryNameAr : product.mainCategoryNameEn;
  const subCatName = isArabic ? product.subcategoryNameAr : product.subcategoryNameEn;

  // Features list
  const featuresList = isArabic
    ? product.featuresAr && product.featuresAr.length > 0
      ? product.featuresAr
      : product.features
    : product.features;

  // Specs: combine product specs or model specs
  const activeSpecs = activeModel?.specs && activeModel.specs.length > 0
    ? activeModel.specs
    : product.specs || [];

  // Quote link with prefilled product and active model
  const quoteUrl = `/contact?product=${encodeURIComponent(product.name)}${
    activeModel ? `&model=${encodeURIComponent(activeModel.modelCode)}` : ''
  }`;

  // WhatsApp link with inquiry message
  const whatsappText = encodeURIComponent(
    isArabic
      ? `السلام عليكم، أود الاستفسار عن منتج ${product.nameAr || product.name}${
          activeModel ? ` (موديل ${activeModel.modelCode})` : ''
        }`
      : `Hello, I would like to inquire about ${product.name}${
          activeModel ? ` (Model ${activeModel.modelCode})` : ''
        }`
  );
  const whatsappUrl = `https://wa.me/966555555555?text=${whatsappText}`;

  return (
    <div className="w-full">
      {/* 1. Engineering Header / Breadcrumbs */}
      <section className="relative w-full bg-surface-container-lowest py-6 sm:py-8 border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {/* Breadcrumb Hierarchy */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-label-technical text-xs text-tertiary"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              {isArabic ? 'الرئيسية' : 'Home'}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              {isArabic ? 'المنتجات' : 'Products'}
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${product.mainCategory}`}
              className="hover:text-primary transition-colors font-medium text-on-surface-variant"
            >
              {mainCatName}
            </Link>
            {subCatName && (
              <>
                <span>/</span>
                <Link
                  href={`/products?category=${product.mainCategory}&subcategory=${product.subcategory}`}
                  className="hover:text-primary transition-colors text-secondary font-medium"
                >
                  {subCatName}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-primary font-bold truncate max-w-[200px] sm:max-w-none">
              {product.tag}
            </span>
          </nav>

          {/* Title & Tagline */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-label-technical text-xs px-2.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold tracking-wider uppercase">
                  {product.tag}
                </span>
                <span className="font-label-metric text-xs px-2.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  <span>{isArabic ? 'معتمد SASO & SBC' : 'SASO & SBC Certified'}</span>
                </span>
                {models.length > 0 && (
                  <span className="font-label-metric text-xs px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">tune</span>
                    <span>
                      {models.length} {isArabic ? 'موديلات متوفرة' : 'Available Models'}
                    </span>
                  </span>
                )}
              </div>
              <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
                {title}
              </h1>
            </div>

            {/* Quick Consultation CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0">
              <Link
                href={quoteUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 min-h-[44px] rounded-full bg-primary-container text-white font-body-sm text-xs sm:text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.3)] hover:bg-inverse-primary active:scale-[0.98] transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">request_quote</span>
                <span>{isArabic ? 'طلب تسعيرة هندسية' : 'Request Quote'}</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 min-h-[44px] rounded-full bg-surface-container text-on-surface hover:text-primary font-body-sm text-xs sm:text-sm font-semibold border border-surface-container-high hover:border-primary/40 active:scale-[0.98] transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] text-[#25D366]">chat</span>
                <span>{isArabic ? 'استشارة واتساب' : 'WhatsApp Chat'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Product Showcase */}
      <section className="w-full bg-surface py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Active Image Card */}
              <div className="relative w-full aspect-[4/3] rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-lg p-2">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-surface-container-high">
                  <LazyImage
                    src={activeImage}
                    alt={title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-all duration-500"
                  />
                  {/* Floating Tag */}
                  <div className="absolute top-3 start-3 font-label-technical text-xs px-3 py-1 rounded bg-black/60 text-white backdrop-blur-md border border-white/20 font-semibold uppercase tracking-wider">
                    {activeModel ? activeModel.modelCode : product.tag}
                  </div>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
                  {allImages.map((imgUrl, idx) => {
                    const isCurrent = activeImage === imgUrl;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImage(imgUrl)}
                        aria-label={`View photo ${idx + 1}`}
                        className={`relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-surface-container-high ${
                          isCurrent
                            ? 'border-primary ring-2 ring-primary/40 scale-105 shadow-md'
                            : 'border-surface-container-high hover:border-tertiary opacity-70 hover:opacity-100'
                        }`}
                      >
                        <Image
                          src={imgUrl}
                          alt={`${title} thumbnail ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Verified Product Quality Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-primary text-xl mx-auto block mb-1">
                    verified_user
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    SASO Certified
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {isArabic ? 'مطابق للكود السعودي' : 'SBC Compliant'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-secondary text-xl mx-auto block mb-1">
                    workspace_premium
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    {isArabic ? 'ضمان 5 سنوات' : '5-Year Warranty'}
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {isArabic ? 'استبدال فوري' : 'Immediate Swap'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-primary text-xl mx-auto block mb-1">
                    local_shipping
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    {isArabic ? 'توريد لجميع المناطق' : 'KSA Delivery'}
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {isArabic ? 'جاهز للشحن' : 'Ready Stock'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Specs, Models & Details */}
            <div className="lg:col-span-6 space-y-6">
              {/* Product Intro & Full Description */}
              <div className="space-y-3">
                <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
                  {isArabic ? 'نظرة عامة على النظام الهندسي' : 'Engineering System Overview'}
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-tertiary leading-relaxed">
                  {fullDesc}
                </p>
              </div>

              {/* 3. LEVEL 4: Product Models / Variants Selector (If available) */}
              {models.length > 0 && (
                <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider block">
                        {isArabic ? 'المستوى 4 — اختر الموديل والقدرة' : 'Level 4 — Select Model & Capacity'}
                      </span>
                      <h3 className="font-headline-sm text-base font-bold text-on-surface mt-0.5">
                        {isArabic ? 'الموديلات والمقاسات المتوفرة' : 'Available Models & Sizes'}
                      </h3>
                    </div>
                    <span className="font-label-metric text-xs px-2.5 py-1 rounded-full bg-secondary/10 text-secondary font-bold">
                      {models.length} {isArabic ? 'خيارات' : 'Options'}
                    </span>
                  </div>

                  {/* Model Selector Tabs / Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {models.map((mod, idx) => {
                      const isSelected = selectedModelIndex === idx;
                      return (
                        <button
                          key={mod.id || idx}
                          type="button"
                          onClick={() => {
                            setSelectedModelIndex(idx);
                            if (mod.image) {
                              setActiveImage(mod.image);
                            }
                          }}
                          className={`p-3 rounded-xl text-start transition-all cursor-pointer border flex flex-col justify-between ${
                            isSelected
                              ? 'bg-primary-container text-white border-primary shadow-md ring-2 ring-primary/30 scale-[1.02]'
                              : 'bg-surface-container hover:bg-surface-container-high border-surface-container-highest/60 text-on-surface'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="font-label-technical text-xs font-bold uppercase tracking-wider">
                              {mod.modelCode}
                            </span>
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                            )}
                          </div>
                          {mod.capacity && (
                            <span
                              className={`font-label-metric text-[11px] font-semibold mt-1 ${
                                isSelected ? 'text-white/90' : 'text-primary'
                              }`}
                            >
                              {mod.capacity}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Selected Model Spotlight */}
                  {activeModel && (
                    <div className="p-3.5 rounded-xl bg-surface-container border border-surface-container-high space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-label-technical text-xs text-primary font-bold">
                          {isArabic ? 'الموديل المختار:' : 'Selected Model:'}
                        </span>
                        <span className="font-label-metric text-xs font-bold text-on-surface">
                          {activeModel.modelCode}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-on-surface-variant font-medium">
                        {isArabic ? activeModel.nameAr : activeModel.name}
                      </p>
                      <div className="flex items-center gap-1.5 pt-1 text-xs text-tertiary font-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[15px]">
                          location_on
                        </span>
                        <span>
                          <strong>{isArabic ? 'مناسب لـ:' : 'Ideal for:'}</strong>{' '}
                          {isArabic ? activeModel.idealForAr : activeModel.idealForEn}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features Bullet List */}
              {featuresList && featuresList.length > 0 && (
                <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      verified
                    </span>
                    <h3 className="font-headline-sm text-base font-bold text-on-surface">
                      {isArabic ? 'المميزات والمواصفات الهندسية الأساسية' : 'Key Engineering Advantages'}
                    </h3>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body-sm text-xs sm:text-sm text-tertiary">
                    {featuresList.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span className="text-on-surface-variant">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full">
                <Link
                  href={quoteUrl}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all text-center"
                >
                  <span className="material-symbols-outlined text-lg">request_quote</span>
                  <span>
                    {isArabic
                      ? `طلب تسعيرة ${activeModel ? `(موديل ${activeModel.modelCode})` : 'للمنتج'}`
                      : `Request Quote ${activeModel ? `(${activeModel.modelCode})` : ''}`}
                  </span>
                </Link>

                {product.mainCategory === 'indoor-ventilation' && (
                  <Link
                    href="/cfm-calculator"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface hover:text-primary font-body-sm text-sm font-semibold hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                    <span>{isArabic ? 'حاسبة CFM' : 'CFM Calculator'}</span>
                  </Link>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 font-body-sm text-sm font-bold border border-[#25D366]/30 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  <span>{isArabic ? 'استشارة فورية' : 'Instant Chat'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* 4. Full Technical Specifications Table */}
          {activeSpecs.length > 0 && (
            <div className="pt-8 space-y-6">
              <div className="border-b border-surface-container-high pb-4">
                <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
                  {isArabic ? 'جدول المواصفات الفنية التفصيلية' : 'Detailed Technical Specifications'}
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-1">
                  {isArabic
                    ? `مواصفات ${activeModel ? activeModel.modelCode : product.tag}`
                    : `Specifications for ${activeModel ? activeModel.modelCode : product.tag}`}
                </h3>
              </div>

              <div className="rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-start text-xs sm:text-sm font-body-sm">
                    <thead>
                      <tr className="bg-surface-container border-b border-surface-container-high text-on-surface font-label-technical text-xs">
                        <th className="py-3.5 px-4 sm:px-6 text-start font-bold uppercase tracking-wider w-1/3">
                          {isArabic ? 'المعيار / الخاصية الهندسية' : 'Engineering Parameter'}
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 text-start font-bold uppercase tracking-wider">
                          {isArabic ? 'القيمة والمواصفة المعتمدة' : 'Certified Specification Value'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-high/60">
                      {activeSpecs.map((sp, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? 'bg-transparent' : 'bg-surface-container/30'}
                        >
                          <td className="py-3 px-4 sm:px-6 font-semibold text-on-surface">
                            {isArabic ? sp.labelAr : sp.label}
                          </td>
                          <td className="py-3 px-4 sm:px-6 text-on-surface-variant font-mono">
                            {isArabic ? sp.valueAr : sp.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 5. Related Products in the same category */}
          {relatedProducts.length > 0 && (
            <div className="pt-10 border-t border-surface-container-high/80 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider">
                    {isArabic ? 'أنظمة مكملة وموصى بها' : 'Recommended & Complementary Systems'}
                  </span>
                  <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-1">
                    {isArabic ? 'منتجات ذات صلة من نفس الفئة' : 'Related Systems in Category'}
                  </h3>
                </div>
                <Link
                  href={`/products?category=${product.mainCategory}`}
                  className="text-primary hover:underline text-xs sm:text-sm font-bold flex items-center gap-1"
                >
                  <span>{isArabic ? 'عرض كل الفئة' : 'View All in Category'}</span>
                  <span className="material-symbols-outlined text-[16px]">
                    {isArabic ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.slug} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
