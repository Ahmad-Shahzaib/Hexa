'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import LazyImage from '@/components/LazyImage';
import { CardSkeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';
import { asText } from '@/lib/text';
import CompareButton from '@/components/CompareButton';

export default function ProductCard({
  product,
  compact = false,
  isLoading = false,
}: {
  product?: Product;
  compact?: boolean;
  isLoading?: boolean;
}) {
  const { isArabic } = useLanguage();
  const [isNavigating, setIsNavigating] = useState(false);

  if (isLoading || !product) {
    return <CardSkeleton />;
  }

  const title = asText(isArabic ? (product.nameAr || product.name) : product.name);
  const desc = asText(isArabic ? (product.introAr || product.intro) : product.intro);
  const displayDesc = compact ? (desc.length > 85 ? desc.slice(0, 85) + '…' : desc) : desc;

  const mainCategoryLabel = isArabic
    ? product.mainCategoryNameAr || product.category || ''
    : product.mainCategoryNameEn || product.category || '';

  const subCategoryLabel = isArabic
    ? product.subcategoryNameAr || ''
    : product.subcategoryNameEn || '';

  const modelCount = product.models?.length || 0;

  // Media availability checks (dynamic)
  const hasVideo = Boolean(
    (product.videoUrl && product.videoUrl.trim() !== '') ||
    (product.videos && product.videos.length > 0) ||
    (product as any).video ||
    (product as any).media?.some((m: any) => m.type === 'video' || m.is_video)
  );

  const hasDatasheet = Boolean(
    (product.brochureUrl && product.brochureUrl.trim() !== '') ||
    (product.downloadableResources && product.downloadableResources.length > 0) ||
    (product as any).datasheetUrl ||
    (product as any).datasheet ||
    (product as any).pdfUrl ||
    ((product as any).resources && (product as any).resources.length > 0)
  );

  const featuresList = isArabic
    ? product.featuresAr && product.featuresAr.length > 0
      ? product.featuresAr
      : product.features
    : product.features;

  const handleStartNavigating = () => {
    setIsNavigating(true);
  };

  return (
    <article
      className={`group relative bg-surface-container-low rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
        isNavigating
          ? 'border-primary ring-2 ring-primary/40 shadow-[0_12px_36px_rgba(229,25,36,0.3)]'
          : 'border-surface-container-high hover:border-primary/50 shadow-sm hover:shadow-[0_12px_36px_rgba(229,25,36,0.18)]'
      }`}
    >
      <div>
        {/* Image Frame with Floating Badges */}
        <Link
          href={`/products/${product.slug}`}
          onClick={handleStartNavigating}
          className="relative block w-full aspect-[16/11] bg-surface-container-high overflow-hidden"
        >
          <LazyImage
            src={product.image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Active Navigation Overlay on Image */}
          {isNavigating && (
            <div className="absolute inset-0 bg-surface-container-lowest/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 z-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="font-label-technical text-xs font-bold text-on-surface bg-surface-container-high/90 px-2.5 py-1 rounded-full shadow-md">
                {isArabic ? 'جاري التحميل...' : 'Loading...'}
              </span>
            </div>
          )}

          {/* Gradient Overlay for Crisp Badge Contrast */}
          <div
            className={`absolute inset-0 bg-gradient-to-t via-transparent to-black/30 pointer-events-none ${
              hasVideo || hasDatasheet ? 'from-black/50' : 'from-black/20'
            }`}
          />

          {/* Technical Spec Tag (Top Start) */}
          <span className="absolute top-3 start-3 font-label-technical text-[10px] sm:text-[11px] tracking-wider uppercase font-semibold px-2.5 py-1 rounded bg-surface-container-lowest/90 text-on-surface backdrop-blur-md border border-white/10 shadow-sm">
            {product.tag}
          </span>

          {/* Bottom Floating Media Badges: Video & PDF Datasheet (ONLY when present) */}
          {(hasVideo || hasDatasheet) && (
            <div className="absolute bottom-2.5 start-2.5 flex items-center gap-1.5 z-10 pointer-events-none">
              {hasVideo && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 text-white backdrop-blur-md text-[10px] font-label-technical font-medium border border-white/10 shadow-sm">
                  <span className="material-symbols-outlined text-[13px] text-primary">smart_display</span>
                  <span className="hidden sm:inline">{isArabic ? 'فيديو' : 'Video'}</span>
                </span>
              )}
              {hasDatasheet && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 text-white backdrop-blur-md text-[10px] font-label-technical font-medium border border-white/10 shadow-sm">
                  <span className="material-symbols-outlined text-[13px] text-secondary">description</span>
                  <span className="hidden sm:inline">{isArabic ? 'كتالوج' : 'Datasheet'}</span>
                </span>
              )}
            </div>
          )}

          {/* Model Count Badge (Top End) */}
          {modelCount > 0 ? (
            <span className="absolute top-3 end-3 font-label-metric text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full bg-secondary/90 text-white backdrop-blur-md shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[13px]">tune</span>
              <span>
                {modelCount} {isArabic ? 'موديلات' : 'Models'}
              </span>
            </span>
          ) : (
            <span className="absolute top-3 end-3 font-label-metric text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 rounded bg-primary-container text-on-primary-container shadow-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span>SASO</span>
            </span>
          )}
        </Link>

        {/* Content Section */}
        <div className="p-4 sm:p-5 space-y-2.5">
          {/* Breadcrumb Hierarchy Tags: Main Category / Subcategory */}
          <div className="flex flex-wrap items-center gap-1.5 font-label-technical text-[11px]">
            <span className="text-primary font-bold uppercase tracking-wider">
              {mainCategoryLabel}
            </span>
            {subCategoryLabel && (
              <>
                <span className="text-tertiary">/</span>
                <span className="text-secondary font-medium truncate max-w-[180px]">
                  {subCategoryLabel}
                </span>
              </>
            )}
          </div>

          {/* Product Title */}
          <Link href={`/products/${product.slug}`} onClick={handleStartNavigating}>
            <h3 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">
              {title}
            </h3>
          </Link>

          {/* Intro description */}
          <p className="font-body-sm text-xs sm:text-sm text-tertiary line-clamp-2 leading-relaxed">
            {displayDesc}
          </p>

          {/* Key Specs or Highlights */}
          {Array.isArray(product.specs) && product.specs.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.specs.slice(0, 2).map((sp, idx) => (
                <span
                  key={idx}
                  className="font-label-metric text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-surface-container text-on-surface-variant flex items-center gap-1 border border-surface-container-highest/60 max-w-full"
                >
                  <span className="text-secondary font-bold">
                    {isArabic ? sp.labelAr : sp.label}:
                  </span>
                  <span className="truncate">{isArabic ? sp.valueAr : sp.value}</span>
                </span>
              ))}
            </div>
          ) : featuresList && featuresList.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {featuresList.slice(0, 2).map((feat: any, idx) => {
                const featText = typeof feat === 'string' ? feat : (feat?.item || feat?.text || feat?.name || String(feat));
                return (
                  <span
                    key={idx}
                    className="font-label-metric text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-surface-container text-on-surface-variant flex items-center gap-1 border border-surface-container-highest/60 max-w-full"
                  >
                    <span className="material-symbols-outlined text-[13px] text-secondary shrink-0">
                      check_circle
                    </span>
                    <span className="truncate">{featText}</span>
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-4 sm:p-5 pt-0 space-y-2">
        <CompareButton className="w-full" item={{ slug: product.slug, name: asText(product.name), nameAr: asText(product.nameAr) }} />
        <Link
          href={`/products/${product.slug}`}
          onClick={handleStartNavigating}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full font-body-sm text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            isNavigating
              ? 'bg-primary text-white shadow-[0_0_20px_rgba(229,25,36,0.5)] cursor-wait'
              : 'bg-primary-container text-on-primary-container shadow-[0_2px_10px_rgba(229,25,36,0.22)] group-hover:shadow-[0_4px_18px_rgba(229,25,36,0.4)] group-hover:bg-inverse-primary hover:text-white active:scale-[0.98]'
          }`}
        >
          {isNavigating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white shrink-0" />
              <span>{isArabic ? 'جاري التحميل...' : 'Loading...'}</span>
            </>
          ) : (
            <>
              <span>
                {modelCount > 0
                  ? isArabic
                    ? `استعراض الموديلات (${modelCount})`
                    : `View Models (${modelCount})`
                  : isArabic
                  ? 'اكتشف المزيد والمواصفات'
                  : 'Discover More & Specs'}
              </span>
              <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                {isArabic ? 'arrow_back' : 'arrow_forward'}
              </span>
            </>
          )}
        </Link>
      </div>
    </article>
  );
}
