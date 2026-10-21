import React from 'react';
import Image from 'next/image';
import { HeroSkeleton, CatalogueSkeleton } from '@/components/ui/skeleton';

export default function ProductsLoading() {
  return (
    <div className="w-full space-y-8 pb-16">
      {/* Branded Loading Indicator Strip */}
      <div className="w-full bg-surface-container-lowest border-b border-surface-container-high py-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-surface-container-high border-t-primary border-r-amber-500 animate-spin" />
              <Image
                src="/assets/hex-logo.png"
                alt="HEX"
                width={20}
                height={8}
                className="h-2.5 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-label-technical text-xs font-bold text-on-surface">
                جاري تحميل كتالوج المنتجات الهندسية...
              </span>
              <span className="font-label-technical text-[10px] text-tertiary">
                Loading HEX Certified Systems Catalogue
              </span>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>SBC 501 / SASO APPROVED</span>
          </div>
        </div>
      </div>

      {/* Hero Header Skeleton */}
      <HeroSkeleton />

      {/* Catalogue Grid Skeleton with Shadcn Card Skeletons */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <CatalogueSkeleton count={6} />
        </div>
      </section>
    </div>
  );
}
