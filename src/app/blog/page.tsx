import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import LazyImage from '@/components/LazyImage';
import { articles as localArticles } from '@/data/blog';
import T from '@/components/T';
import { getPageSections, getArticles } from '@/lib/api';

export const metadata: Metadata = {
  title: 'النشرة الهندسية والمقالات | Engineering Bulletin',
  description: 'مقالات وأبحاث هندسية متخصصة في تدفق الهواء، ضوابط المياه، وأنظمة التهوية للمهندسين والمقاولين.',
};

export default async function Blog() {
  const sections = await getPageSections('blog');
  const heroSec = sections['blog_hero'];
  const apiArticlesResponse = await getArticles();
  const apiArticles = Array.isArray(apiArticlesResponse?.data) && apiArticlesResponse.data.length > 0 
    ? apiArticlesResponse.data 
    : null;

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>{heroSec?.meta?.tag || "ENGINEERING BULLETIN // KSA"}</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            {heroSec ? (
              <T
                ar={heroSec.title_ar || heroSec.title || ''}
                en={heroSec.title_en || heroSec.title || ''}
              />
            ) : (
              <T
                ar="النشرة الهندسية المتخصصة في التهوية والمياه"
                en="Specialized Engineering Bulletin in HVAC & Water"
              />
            )}
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl leading-relaxed">
            {heroSec ? (
              <T
                ar={heroSec.subtitle_ar || heroSec.subtitle || heroSec.content_ar || ''}
                en={heroSec.subtitle_en || heroSec.subtitle || heroSec.content_en || ''}
              />
            ) : (
              <T
                ar="مقالات، دراسات CFD لتدفق الهواء، ودلائل فنية للمهندسين الاستشاريين والمقاولين في المملكة."
                en="Technical articles, CFD airflow case studies, and engineering design guidelines for MEP consultants and contractors."
              />
            )}
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {localArticles.map((a) => (
              <article
                key={a.slug}
                className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg border border-surface-container-high flex flex-col justify-between group hover:shadow-2xl transition-all"
              >
                <div>
                  <Link href={`/blog/${a.slug}`} className="relative block w-full aspect-[16/10] overflow-hidden bg-surface-container-high">
                    <LazyImage
                      src={a.image}
                      alt={a.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-secondary font-bold backdrop-blur-sm">
                      {a.category}
                    </span>
                  </Link>
                  <div className="p-space-md space-y-space-xs">
                    <Link href={`/blog/${a.slug}`}>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors line-clamp-2">
                        {a.title}
                      </h2>
                    </Link>
                    <p className="font-body-sm text-body-sm text-tertiary line-clamp-3">
                      {a.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-space-md pt-0">
                  <Link
                    href={`/blog/${a.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-body-sm text-body-sm font-bold hover:underline"
                  >
                    <span><T ar="قراءة المقال بالكامل" en="Read full article" /></span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
