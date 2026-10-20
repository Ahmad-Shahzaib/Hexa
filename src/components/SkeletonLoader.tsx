import React from 'react';
import Image from 'next/image';
import {
  Skeleton,
  CardSkeleton,
  BlogCardSkeleton,
  ProjectCardSkeleton,
  HeroSkeleton,
  CatalogueSkeleton,
  CalculatorSkeleton,
  DetailSkeleton,
  ImageSkeleton,
  ButtonSkeleton,
} from '@/components/ui/skeleton';

export type SkeletonVariant =
  | 'box'
  | 'text'
  | 'hero'
  | 'card'
  | 'product-card'
  | 'blog-card'
  | 'project-card'
  | 'catalogue'
  | 'calculator'
  | 'detail'
  | 'spinner'
  | 'page';

export interface SkeletonLoaderProps {
  variant?: SkeletonVariant;
  count?: number;
  className?: string;
  width?: string | number;
  height?: string | number;
  rounded?: string;
  lines?: number;
}

/**
 * Universal Skeleton & Loader Component
 * Built using official Shadcn UI primitives.
 * Reference: https://ui.shadcn.com/docs/components/base/skeleton
 */
export default function SkeletonLoader({
  variant = 'box',
  count = 1,
  className = '',
  width,
  height,
  rounded = 'rounded-xl',
  lines = 3,
}: SkeletonLoaderProps) {
  // 1. Brand Spinner / Page Loader
  if (variant === 'spinner') {
    return (
      <div className={`flex flex-col items-center justify-center p-8 sm:p-12 space-y-4 ${className}`}>
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-surface-container-high border-t-primary border-r-secondary animate-spin"></div>
          <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center shadow-lg hex-loader-pulse">
            <Image
              src="/assets/hex-logo.png"
              alt="HEX"
              width={36}
              height={14}
              className="h-4 w-auto object-contain opacity-90"
              priority
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="font-label-technical text-xs text-primary font-bold tracking-widest uppercase">
            HEX INDUSTRIAL
          </span>
          <span className="font-body-sm text-xs text-tertiary animate-pulse">
            Loading Engineering Systems…
          </span>
        </div>
      </div>
    );
  }

  // 2. Product Card Skeleton (Shadcn)
  if (variant === 'card' || variant === 'product-card') {
    return <CardSkeleton count={count} className={className} />;
  }

  // 3. Blog Article Card Skeleton (Shadcn)
  if (variant === 'blog-card') {
    return <BlogCardSkeleton count={count} className={className} />;
  }

  // 4. Project Sector Card Skeleton (Shadcn)
  if (variant === 'project-card') {
    return <ProjectCardSkeleton count={count} className={className} />;
  }

  // 5. Hero Section Skeleton (Shadcn)
  if (variant === 'hero') {
    return <HeroSkeleton className={className} />;
  }

  // 6. Full Catalogue Section Skeleton (Shadcn)
  if (variant === 'catalogue') {
    return <CatalogueSkeleton count={count > 1 ? count : 6} className={className} />;
  }

  // 7. CFM Calculator Skeleton (Shadcn)
  if (variant === 'calculator') {
    return <CalculatorSkeleton className={className} />;
  }

  // 8. Product Detail Skeleton (Shadcn)
  if (variant === 'detail') {
    return <DetailSkeleton className={className} />;
  }

  // 9. Full Page Skeleton (Shadcn)
  if (variant === 'page') {
    return (
      <div className={`w-full space-y-10 ${className}`}>
        <HeroSkeleton />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CardSkeleton count={6} />
        </div>
      </div>
    );
  }

  // 10. Text Lines Skeleton (Shadcn)
  if (variant === 'text') {
    return (
      <div className={`space-y-2.5 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={`h-4 ${rounded}`}
            style={{
              width: i === lines - 1 && lines > 1 ? '65%' : '100%',
            }}
          />
        ))}
      </div>
    );
  }

  // Default Box Skeleton (Shadcn)
  return (
    <Skeleton
      className={`${rounded} ${className}`}
      style={{
        width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
        height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
      }}
    />
  );
}

// Re-export all shadcn components for easy access
export * from '@/components/ui/skeleton';
export function ProductCardSkeleton({ count = 1 }: { count?: number }) {
  return <CardSkeleton count={count} />;
}
export function HexLoader() {
  return <SkeletonLoader variant="spinner" />;
}
