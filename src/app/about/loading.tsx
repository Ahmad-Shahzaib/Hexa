import {
  Skeleton,
  HeroSkeleton,
  ButtonSkeleton,
  ImageSkeleton,
} from '@/components/ui/skeleton';

export default function AboutLoading() {
  return (
    <div className="w-full space-y-12 pb-16">
      {/* Hero Skeleton */}
      <HeroSkeleton />

      {/* Main Story & Values Shimmer */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Story copy (6 Cols) */}
            <div className="lg:col-span-6 space-y-5">
              <Skeleton className="w-40 h-4 rounded" />
              <Skeleton className="w-4/5 h-8 sm:h-10 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="w-full h-4 rounded" />
                <Skeleton className="w-full h-4 rounded" />
                <Skeleton className="w-3/4 h-4 rounded" />
              </div>
              <div className="space-y-2">
                <Skeleton className="w-full h-4 rounded" />
                <Skeleton className="w-4/5 h-4 rounded" />
              </div>
              <div className="flex gap-4 pt-2">
                <ButtonSkeleton size="lg" rounded="rounded-full" className="w-40" />
                <ButtonSkeleton size="lg" rounded="rounded-full" className="w-40" />
              </div>
            </div>

            {/* Image Frame Mockup (6 Cols) */}
            <div className="lg:col-span-6">
              <ImageSkeleton aspectRatio="aspect-[4/3]" className="shadow-lg p-3" />
            </div>
          </div>

          {/* 4 Pillars Grid Shimmer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="p-5 rounded-xl bg-surface-container-low border border-surface-container-high space-y-3"
              >
                <Skeleton className="w-12 h-12 rounded-lg" />
                <Skeleton className="w-3/4 h-5 rounded" />
                <Skeleton className="w-full h-10 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
