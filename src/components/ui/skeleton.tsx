import React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';

/**
 * Canonical Shadcn UI Skeleton Component
 * Reference: https://ui.shadcn.com/docs/components/base/skeleton
 */
function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-muted dark:bg-surface-container-high/60', className)}
      {...props}
    />
  );
}

/**
 * Official Shadcn Skeleton Demo Component (Avatar Circle + Text Lines)
 * Exactly as shown in the Shadcn UI documentation and user reference screenshot:
 * https://ui.shadcn.com/docs/components/base/skeleton
 */
export function SkeletonDemo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center space-x-4 rtl:space-x-reverse', className)}>
      <Skeleton className="h-12 w-12 rounded-full shrink-0" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-[250px] max-w-full" />
        <Skeleton className="h-4 w-[200px] max-w-[80%]" />
      </div>
    </div>
  );
}

/**
 * Official Shadcn SkeletonCard Component
 * Exactly as specified by user request:
 *
 * <Card className="w-full max-w-xs">
 *   <CardHeader>
 *     <Skeleton className="h-4 w-2/3" />
 *     <Skeleton className="h-4 w-1/2" />
 *   </CardHeader>
 *   <CardContent>
 *     <Skeleton className="aspect-video w-full" />
 *   </CardContent>
 * </Card>
 */
export function SkeletonCard({ className }: { className?: string }) {
  return (
    <Card className={cn('w-full max-w-xs', className)}>
      <CardHeader>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="aspect-video w-full rounded-md" />
      </CardContent>
    </Card>
  );
}

/**
 * Image Skeleton Component
 */
export function ImageSkeleton({
  className,
  aspectRatio = 'aspect-[16/11]',
  showIcon = true,
}: {
  className?: string;
  aspectRatio?: string;
  showIcon?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl bg-muted dark:bg-surface-container-high/60 flex items-center justify-center',
        aspectRatio,
        className
      )}
    >
      <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
      {showIcon && (
        <div className="relative z-10 text-tertiary/40">
          <svg
            className="w-8 h-8 sm:w-10 sm:h-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Button Skeleton Component
 */
export function ButtonSkeleton({
  className,
  size = 'default',
  rounded = 'rounded-full',
}: {
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'full';
  rounded?: string;
}) {
  const sizeMap = {
    default: 'h-10 w-28',
    sm: 'h-8 w-20',
    lg: 'h-12 w-36',
    icon: 'h-10 w-10',
    full: 'h-10 w-full',
  };

  return (
    <Skeleton
      className={cn(sizeMap[size], rounded, className)}
    />
  );
}

/**
 * Full Product Card Skeleton using Shadcn Card
 */
export function CardSkeleton({
  className,
  count = 1,
}: {
  className?: string;
  count?: number;
}) {
  if (count > 1) {
    return (
      <div className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <CardSkeletonItem key={i} />
        ))}
      </div>
    );
  }

  return <CardSkeletonItem className={className} />;
}

function CardSkeletonItem({ className }: { className?: string }) {
  return (
    <Card
      className={cn(
        'overflow-hidden border border-surface-container-high bg-card shadow-sm flex flex-col justify-between p-0',
        className
      )}
    >
      <div>
        {/* Top Image Skeleton */}
        <CardContent className="p-0">
          <div className="relative w-full aspect-[16/11] bg-muted overflow-hidden">
            <Skeleton className="w-full h-full rounded-none" />
            <div className="absolute top-3 start-3">
              <Skeleton className="h-5 w-20 rounded-md" />
            </div>
            <div className="absolute top-3 end-3">
              <Skeleton className="h-5 w-14 rounded-md" />
            </div>
          </div>
        </CardContent>

        {/* Card Body Skeleton */}
        <CardHeader className="p-5 space-y-3">
          {/* Category label */}
          <div className="flex items-center gap-2">
            <Skeleton className="w-2 h-2 rounded-full" />
            <Skeleton className="h-3.5 w-24 rounded" />
          </div>

          {/* Title lines */}
          <div className="space-y-1.5">
            <Skeleton className="h-5 w-4/5 rounded-md" />
            <Skeleton className="h-5 w-3/5 rounded-md" />
          </div>

          {/* Description lines */}
          <div className="space-y-1 pt-1">
            <Skeleton className="h-3 w-full rounded" />
            <Skeleton className="h-3 w-5/6 rounded" />
          </div>

          {/* Highlight feature chips */}
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
        </CardHeader>
      </div>

      {/* Button Skeleton */}
      <CardFooter className="p-5 pt-0">
        <ButtonSkeleton size="full" rounded="rounded-full" />
      </CardFooter>
    </Card>
  );
}

/**
 * Blog Card Skeleton using Shadcn Card
 */
export function BlogCardSkeleton({
  className,
  count = 1,
}: {
  className?: string;
  count?: number;
}) {
  if (count > 1) {
    return (
      <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-6', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <BlogCardSkeletonItem key={i} />
        ))}
      </div>
    );
  }
  return <BlogCardSkeletonItem className={className} />;
}

function BlogCardSkeletonItem({ className }: { className?: string }) {
  return (
    <Card
      className={cn(
        'overflow-hidden border border-surface-container-high bg-card shadow-sm flex flex-col justify-between p-0',
        className
      )}
    >
      <div>
        <CardContent className="p-0">
          <div className="relative w-full aspect-[16/10] bg-muted overflow-hidden">
            <Skeleton className="w-full h-full rounded-none" />
            <div className="absolute top-3 end-3">
              <Skeleton className="h-5 w-20 rounded-md" />
            </div>
          </div>
        </CardContent>
        <CardHeader className="p-5 space-y-3">
          <Skeleton className="h-6 w-5/6 rounded-md" />
          <div className="space-y-1.5 pt-1">
            <Skeleton className="h-3.5 w-full rounded" />
            <Skeleton className="h-3.5 w-4/5 rounded" />
          </div>
        </CardHeader>
      </div>
      <CardFooter className="p-5 pt-0">
        <Skeleton className="h-4 w-28 rounded" />
      </CardFooter>
    </Card>
  );
}

/**
 * Project Sector Card Skeleton using Shadcn Card
 */
export function ProjectCardSkeleton({
  className,
  count = 1,
}: {
  className?: string;
  count?: number;
}) {
  if (count > 1) {
    return (
      <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-6', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <ProjectCardSkeletonItem key={i} />
        ))}
      </div>
    );
  }
  return <ProjectCardSkeletonItem className={className} />;
}

function ProjectCardSkeletonItem({ className }: { className?: string }) {
  return (
    <Card
      className={cn(
        'p-6 border border-surface-container-high shadow-sm space-y-4 bg-card',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Skeleton className="w-12 h-12 rounded-lg" />
        <Skeleton className="w-24 h-5 rounded-full" />
      </div>
      <Skeleton className="w-3/5 h-6 rounded-md" />
      <div className="space-y-1.5">
        <Skeleton className="w-full h-3.5 rounded" />
        <Skeleton className="w-5/6 h-3.5 rounded" />
      </div>
      <Skeleton className="w-40 h-4 rounded pt-2" />
    </Card>
  );
}

/**
 * Hero Section Skeleton
 */
export function HeroSkeleton({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        'relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-12 md:py-16 border-b border-surface-container-high/80',
        className
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center gap-2">
          <Skeleton className="w-36 h-6 rounded-full" />
          <Skeleton className="w-28 h-6 rounded-full" />
        </div>

        <div className="space-y-3 max-w-3xl">
          <Skeleton className="w-4/5 h-10 sm:h-12 rounded-xl" />
          <div className="space-y-2 pt-2">
            <Skeleton className="w-full h-4 rounded" />
            <Skeleton className="w-3/4 h-4 rounded" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card
              key={i}
              className="p-3 border border-surface-container-high/60 flex items-center gap-3 bg-card"
            >
              <Skeleton className="w-9 h-9 rounded-lg shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="w-3/4 h-3 rounded" />
                <Skeleton className="w-1/2 h-2.5 rounded" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Catalogue Skeleton (Filter + Search + Grid)
 */
export function CatalogueSkeleton({
  count = 6,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={cn('space-y-8', className)}>
      <Card className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-3 border-surface-container-high bg-card">
        <div className="flex gap-2 overflow-x-auto py-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-28 h-9 rounded-xl shrink-0" />
          ))}
        </div>
        <Skeleton className="w-full lg:w-80 h-10 rounded-xl" />
      </Card>

      <div className="flex items-center justify-between px-1">
        <Skeleton className="w-44 h-4 rounded" />
      </div>

      <CardSkeleton count={count} />
    </div>
  );
}

/**
 * Calculator Skeleton
 */
export function CalculatorSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-12 gap-8 items-start', className)}>
      <Card className="lg:col-span-7 p-6 sm:p-8 border-surface-container-high space-y-6 bg-card">
        <div className="space-y-2">
          <Skeleton className="w-32 h-4 rounded" />
          <Skeleton className="w-3/5 h-7 rounded-md" />
          <Skeleton className="w-4/5 h-4 rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="w-20 h-3 rounded" />
              <Skeleton className="w-full h-10 rounded-xl" />
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <Skeleton className="w-40 h-3 rounded" />
          <Skeleton className="w-full h-11 rounded-xl" />
        </div>
        <ButtonSkeleton size="full" rounded="rounded-xl" className="h-11" />
      </Card>

      <Card className="lg:col-span-5 p-6 sm:p-8 border-surface-container-high space-y-6 bg-card">
        <div className="flex justify-between items-center">
          <Skeleton className="w-36 h-4 rounded" />
          <Skeleton className="w-16 h-5 rounded-full" />
        </div>
        <Skeleton className="h-36 rounded-2xl" />
        <Skeleton className="h-24 rounded-xl" />
        <ButtonSkeleton size="full" rounded="rounded-full" className="h-11" />
      </Card>
    </div>
  );
}

/**
 * Product Detail Skeleton
 */
export function DetailSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('w-full space-y-12', className)}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-6 p-3 border-surface-container-high bg-card">
          <ImageSkeleton aspectRatio="aspect-[4/3]" />
        </Card>

        <div className="lg:col-span-6 space-y-6">
          <Skeleton className="w-32 h-6 rounded-full" />
          <Skeleton className="w-4/5 h-8 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="w-full h-4 rounded" />
            <Skeleton className="w-5/6 h-4 rounded" />
            <Skeleton className="w-2/3 h-4 rounded" />
          </div>
          <Card className="p-5 border-surface-container-high space-y-3 bg-card">
            <Skeleton className="w-28 h-4 rounded" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="w-4 h-4 rounded-full" />
                <Skeleton className="w-3/4 h-3.5 rounded" />
              </div>
            ))}
          </Card>
          <div className="flex gap-3">
            <ButtonSkeleton size="lg" rounded="rounded-full" className="w-44" />
            <ButtonSkeleton size="lg" rounded="rounded-full" className="w-40" />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Skeleton };
export default Skeleton;
