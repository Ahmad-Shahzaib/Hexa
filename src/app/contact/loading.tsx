import { Skeleton, HeroSkeleton, ButtonSkeleton } from '@/components/ui/skeleton';

export default function ContactLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Hero Skeleton */}
      <HeroSkeleton />

      {/* Main Form & Contact Info Skeleton */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Shimmer (7 Cols) */}
            <div className="lg:col-span-7 bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-surface-container-high space-y-6">
              <Skeleton className="w-64 h-7 rounded-md" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Skeleton className="w-20 h-3 rounded" />
                  <Skeleton className="w-full h-11 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="w-24 h-3 rounded" />
                  <Skeleton className="w-full h-11 rounded-xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Skeleton className="w-28 h-3 rounded" />
                  <Skeleton className="w-full h-11 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="w-20 h-3 rounded" />
                  <Skeleton className="w-full h-11 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="w-20 h-3 rounded" />
                <Skeleton className="w-full h-28 rounded-xl" />
              </div>
              <ButtonSkeleton size="lg" rounded="rounded-full" className="w-44" />
            </div>

            {/* Direct Contact Cards Shimmer (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high flex items-center gap-4"
                >
                  <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="w-28 h-3.5 rounded" />
                    <Skeleton className="w-48 h-5 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
