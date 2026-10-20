import { HeroSkeleton, CatalogueSkeleton } from '@/components/ui/skeleton';

export default function ProductsLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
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
