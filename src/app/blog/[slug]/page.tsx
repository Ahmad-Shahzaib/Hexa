import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import LazyImage from '@/components/LazyImage';
import { articles, getArticle } from '@/data/blog';
import { notFound } from 'next/navigation';
import T from '@/components/T';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return {
    title: a?.title ?? 'Article not found',
    description: a?.excerpt,
  };
}

export default async function Article({ params }: Props) {
  const resolvedParams = await params;
  const a = getArticle(resolvedParams.slug);
  if (!a) notFound();

  return (
    <div className="w-full">
      {/* Header */}
      <section className="relative w-full bg-surface-container-lowest py-8 md:py-12 border-b border-surface-container-high">
        <div className="max-w-[960px] mx-auto px-margin space-y-space-xs">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-label-technical text-label-technical text-tertiary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span><T ar="العودة للنشرة الهندسية" en="Back to Engineering Bulletin" /></span>
          </Link>

          <div className="pt-2">
            <span className="font-label-metric text-label-metric px-2.5 py-0.5 rounded bg-secondary/15 text-secondary font-bold">
              {a.category}
            </span>
          </div>

          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-2">
            {a.title}
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
            {a.excerpt}
          </p>
        </div>
      </section>

      {/* Article Content */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[960px] mx-auto px-margin space-y-space-lg">
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-surface-container-high shadow-lg border border-surface-container-high">
            <LazyImage
              src={a.image}
              alt={a.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow border border-surface-container-high space-y-4">
            {a.body.map((par, i) => (
              <p
                key={i}
                className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-loose"
              >
                {par}
              </p>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-bright transition-all"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              <span><T ar="جميع المقالات" en="All Articles" /></span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
            >
              <span><T ar="استشارة هندسية" en="Engineering Consultation" /></span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
