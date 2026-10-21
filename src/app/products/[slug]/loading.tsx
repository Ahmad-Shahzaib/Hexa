import React from 'react';
import Image from 'next/image';
import { Skeleton, CardSkeleton } from '@/components/ui/skeleton';

export default function ProductDetailLoading() {
  return (
    <div className="w-full space-y-8 pb-16">
      {/* 1. Engineering HUD Banner & Branded Loader */}
      <section className="relative w-full bg-surface-container-lowest pt-6 pb-8 border-b border-surface-container-high/80 overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Technical HUD Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 font-label-technical text-xs border-b border-surface-container-high/60 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
              <span className="text-primary font-bold tracking-wider">HEX TECHNICAL SYSTEM</span>
              <span className="text-tertiary">/</span>
              <span className="text-secondary font-medium">SPECIFICATION DISCOVERY</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>SBC 501 & SASO VERIFIED</span>
            </div>
          </div>

          {/* Central Professional Brand Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-surface-container-low border border-surface-container-high flex flex-col sm:flex-row items-center gap-5 sm:gap-6 shadow-sm">
            {/* High-tech rotating dual-ring loader */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-surface-container-highest border-t-primary border-r-amber-500 animate-spin" />
              <div className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center shadow-inner">
                <Image
                  src="/assets/hex-logo.png"
                  alt="HEX Industrial"
                  width={34}
                  height={13}
                  className="h-3.5 w-auto object-contain"
                  priority
                />
              </div>
            </div>

            {/* Status copy */}
            <div className="flex-1 text-center sm:text-start space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                  جاري تحميل المواصفات الهندسية للنظام...
                </h2>
                <span className="hidden sm:inline font-label-technical text-xs text-tertiary">
                  (Loading Specifications...)
                </span>
              </div>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary">
                مطابق لاشتراطات كود البناء السعودي والمواصفات الفنية المعتمدة لدى مشاريع المملكة.
              </p>
            </div>

            {/* Glowing animated mini indicator */}
            <div className="w-full sm:w-44 h-1.5 bg-surface-container rounded-full overflow-hidden shrink-0">
              <div className="h-full bg-gradient-to-r from-primary via-red-500 to-amber-500 animate-[pulse_1.5s_ease-in-out_infinite] w-full" />
            </div>
          </div>

          {/* Breadcrumb Skeleton */}
          <div className="flex items-center gap-2 pt-1 font-label-technical text-xs text-tertiary">
            <Skeleton className="w-14 h-4 rounded" />
            <span>/</span>
            <Skeleton className="w-20 h-4 rounded" />
            <span>/</span>
            <Skeleton className="w-28 h-4 rounded" />
          </div>
        </div>
      </section>

      {/* 2. Structured Technical Detail Layout Skeleton */}
      <section className="w-full bg-surface py-4 sm:py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Product Showcase Frame Skeleton */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden p-3 flex items-center justify-center">
                <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
                <div className="relative z-10 flex flex-col items-center gap-2 text-tertiary/60">
                  <span className="material-symbols-outlined text-4xl animate-pulse">precision_manufacturing</span>
                  <span className="font-label-technical text-xs uppercase tracking-wider">HEX // CAD RENDERING</span>
                </div>
              </div>
              {/* Thumbnail Strip Skeleton */}
              <div className="flex gap-2.5">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="w-20 h-16 rounded-xl shrink-0" />
                ))}
              </div>
            </div>

            {/* Right Column: Title, Models Selector, Technical Specs */}
            <div className="lg:col-span-6 space-y-6">
              {/* Category & Badge */}
              <div className="flex items-center gap-2">
                <Skeleton className="w-28 h-6 rounded-full" />
                <Skeleton className="w-24 h-6 rounded-full" />
              </div>

              {/* Title & Description Skeleton */}
              <div className="space-y-2.5">
                <Skeleton className="w-4/5 h-8 sm:h-10 rounded-xl" />
                <Skeleton className="w-full h-4 rounded" />
                <Skeleton className="w-3/4 h-4 rounded" />
              </div>

              {/* Models Selector Strip Skeleton */}
              <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high space-y-3">
                <div className="flex items-center justify-between">
                  <Skeleton className="w-32 h-4 rounded" />
                  <Skeleton className="w-16 h-4 rounded" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="w-24 h-9 rounded-lg" />
                  ))}
                </div>
              </div>

              {/* Technical Specifications Table Skeleton */}
              <div className="p-5 rounded-xl bg-surface-container-low border border-surface-container-high space-y-3">
                <Skeleton className="w-40 h-5 rounded" />
                <div className="space-y-2 pt-1">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between py-1.5 border-b border-surface-container-high/60 last:border-b-0">
                      <Skeleton className="w-28 h-3.5 rounded" />
                      <Skeleton className="w-36 h-3.5 rounded" />
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Skeleton className="w-44 h-12 rounded-full" />
                <Skeleton className="w-40 h-12 rounded-full" />
              </div>
            </div>
          </div>

          {/* 3. Related Systems Strip Skeleton */}
          <div className="pt-8 border-t border-surface-container-high space-y-6">
            <div className="flex items-center justify-between">
              <Skeleton className="w-56 h-6 rounded-lg" />
              <Skeleton className="w-24 h-4 rounded" />
            </div>
            <CardSkeleton count={3} />
          </div>
        </div>
      </section>
    </div>
  );
}
