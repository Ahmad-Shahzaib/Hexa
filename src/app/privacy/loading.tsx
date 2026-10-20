import { Skeleton, HeroSkeleton } from '@/components/ui/skeleton';

export default function PrivacyLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Hero Skeleton */}
      <HeroSkeleton />

      {/* Main Content Skeleton */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-surface-container-high space-y-4">
            <Skeleton className="w-64 h-6 rounded" />
            <div className="space-y-2.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 3 ? 'w-2/3' : 'w-full'} rounded`} />
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-surface-container-high space-y-4">
            <Skeleton className="w-56 h-6 rounded" />
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 2 ? 'w-3/4' : 'w-full'} rounded`} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
