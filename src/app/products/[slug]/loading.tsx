import { Skeleton, DetailSkeleton, CardSkeleton } from '@/components/ui/skeleton';

export default function ProductDetailLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Breadcrumb Header Skeleton */}
      <section className="relative w-full bg-surface-container-lowest py-8 md:py-12 border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center gap-2">
            <Skeleton className="w-16 h-4 rounded" />
            <span className="text-tertiary">/</span>
            <Skeleton className="w-20 h-4 rounded" />
            <span className="text-tertiary">/</span>
            <Skeleton className="w-24 h-4 rounded" />
          </div>
          <Skeleton className="w-3/5 h-10 sm:h-12 rounded-xl" />
        </div>
      </section>

      {/* Main Detail Content Skeleton with Image & Button Skeletons */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <DetailSkeleton />

          {/* Related Systems Grid Skeleton with Shadcn Card Skeletons */}
          <div className="pt-8 border-t border-surface-container-high/80 space-y-6">
            <Skeleton className="w-48 h-8 rounded-lg" />
            <CardSkeleton count={3} />
          </div>
        </div>
      </section>
    </div>
  );
}
