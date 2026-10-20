import { Skeleton, HeroSkeleton, CalculatorSkeleton } from '@/components/ui/skeleton';

export default function CfmCalculatorLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Hero Header Skeleton */}
      <HeroSkeleton />

      {/* Main Calculator Engine Skeleton */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <CalculatorSkeleton />

          {/* Guide FAQ 3-box Shimmer */}
          <div className="pt-8 border-t border-surface-container-high/80 space-y-6">
            <Skeleton className="w-64 h-8 rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-3">
                  <Skeleton className="w-10 h-10 rounded-xl" />
                  <Skeleton className="w-3/4 h-5 rounded" />
                  <Skeleton className="w-full h-12 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
