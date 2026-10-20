import {
  Skeleton,
  HeroSkeleton,
  ProjectCardSkeleton,
  ButtonSkeleton,
} from '@/components/ui/skeleton';

export default function ProjectsLoading() {
  return (
    <div className="w-full space-y-10 pb-16">
      {/* Hero Skeleton */}
      <HeroSkeleton />

      {/* Sectors Grid Skeleton with Shadcn Project Card Skeletons */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ProjectCardSkeleton count={4} />

          {/* Consultation CTA banner Shimmer */}
          <div className="p-8 rounded-xl bg-surface-container-low border border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="w-64 h-6 rounded" />
              <Skeleton className="w-96 max-w-full h-4 rounded" />
            </div>
            <ButtonSkeleton size="lg" rounded="rounded-full" className="w-48 shrink-0" />
          </div>
        </div>
      </section>
    </div>
  );
}
