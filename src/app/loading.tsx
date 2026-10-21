import React from 'react';
import Image from 'next/image';
import {
  Skeleton,
  CardSkeleton,
  ButtonSkeleton,
  ImageSkeleton,
} from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Branded Executive Top Bar */}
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
                جاري تحميل الأنظمة والمواصفات...
              </span>
              <span className="font-label-technical text-[10px] text-tertiary">
                HEX Industrial KSA • SASO & SBC 501 Verified
              </span>
            </div>
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[11px] font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span>CONNECTING</span>
          </div>
        </div>
      </div>

      {/* Hero Section Skeleton */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-8 pb-12 sm:py-12 md:py-16 border-b border-surface-container-high/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Centerpiece Mockup Shimmer (5 Cols) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ImageSkeleton aspectRatio="aspect-[4/4] sm:aspect-[4/4.8]" className="shadow-lg p-3" />
            </div>

            {/* Headline and CTAs Shimmer (7 Cols) */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <Skeleton className="w-36 h-6 rounded-full" />
              <div className="space-y-3">
                <Skeleton className="w-4/5 h-10 sm:h-14 rounded-xl" />
                <Skeleton className="w-3/5 h-10 sm:h-14 rounded-xl" />
              </div>
              <div className="space-y-2 pt-1 max-w-xl">
                <Skeleton className="w-full h-4 rounded" />
                <Skeleton className="w-5/6 h-4 rounded" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonSkeleton size="lg" className="w-40" rounded="rounded-full" />
                <ButtonSkeleton size="lg" className="w-44" rounded="rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar Shimmer */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-14 rounded-xl bg-surface-container-low border border-surface-container-high p-3 flex items-center gap-3"
            >
              <Skeleton className="w-8 h-8 rounded-lg shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="w-3/4 h-3 rounded" />
                <Skeleton className="w-1/2 h-2.5 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cards Section Shimmer */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <Skeleton className="w-28 h-4 rounded" />
            <Skeleton className="w-64 h-8 rounded-lg" />
          </div>
          <div className="hidden sm:flex gap-2">
            <ButtonSkeleton size="sm" rounded="rounded-full" className="w-24" />
            <ButtonSkeleton size="sm" rounded="rounded-full" className="w-24" />
          </div>
        </div>
        <CardSkeleton count={4} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" />
      </section>
    </div>
  );
}
