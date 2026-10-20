import { HeroSkeleton, BlogCardSkeleton } from '@/components/ui/skeleton';

export default function BlogLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Hero Skeleton */}
      <HeroSkeleton />

      {/* Articles Grid Skeleton with Shadcn Blog Card Skeletons */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <BlogCardSkeleton count={3} />
        </div>
      </section>
    </div>
  );
}
