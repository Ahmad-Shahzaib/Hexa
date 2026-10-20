import { Skeleton, ImageSkeleton, ButtonSkeleton } from '@/components/ui/skeleton';

export default function ArticleLoading() {
  return (
    <div className="w-full space-y-8 pb-16">
      {/* Header Skeleton */}
      <section className="relative w-full bg-surface-container-lowest py-8 md:py-12 border-b border-surface-container-high/80">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-4">
          <Skeleton className="w-40 h-4 rounded" />
          <Skeleton className="w-24 h-5 rounded-full" />
          <Skeleton className="w-4/5 h-10 sm:h-12 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="w-full h-4 rounded" />
            <Skeleton className="w-3/4 h-4 rounded" />
          </div>
        </div>
      </section>

      {/* Article Content Skeleton */}
      <section className="w-full bg-surface py-6">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Featured Image Frame */}
          <ImageSkeleton aspectRatio="aspect-[16/9]" className="rounded-2xl border border-surface-container-high shadow-lg" />

          {/* Body Paragraphs */}
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-surface-container-high shadow space-y-6">
            <div className="space-y-2.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 3 ? 'w-2/3' : 'w-full'} rounded`} />
              ))}
            </div>
            <div className="space-y-2.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 4 ? 'w-1/2' : 'w-full'} rounded`} />
              ))}
            </div>
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className={`h-4 ${i === 2 ? 'w-3/4' : 'w-full'} rounded`} />
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between pt-4">
            <ButtonSkeleton size="default" rounded="rounded-full" className="w-32" />
            <ButtonSkeleton size="default" rounded="rounded-full" className="w-40" />
          </div>
        </div>
      </section>
    </div>
  );
}
