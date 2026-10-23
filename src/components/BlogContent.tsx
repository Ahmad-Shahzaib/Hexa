'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { articles as localArticles } from '@/data/blog';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchBlogSections, fetchArticlesList } from '@/redux/pages/blog';

export default function BlogContent() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const sections = useAppSelector((state) => state.blog.sections);
  const apiArticles = useAppSelector((state) => state.blog.articles);
  const heroSec = sections['blog_hero'];

  useEffect(() => {
    dispatch(fetchBlogSections());
    dispatch(fetchArticlesList());
  }, [dispatch]);

  const articlesToRender = apiArticles && apiArticles.length > 0 ? apiArticles : localArticles;

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>{heroSec?.meta?.tag || 'ENGINEERING BULLETIN // KSA'}</span>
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
            {articlesToRender.map((a: any) => {
              const articleTitle = isArabic ? a.title_ar || a.title : a.title_en || a.title;
              const articleExcerpt = isArabic ? a.excerpt_ar || a.excerpt : a.excerpt_en || a.excerpt;
              const articleCategory = a.category;

              return (
                <article
                  key={a.slug || a.id}
                  className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg border border-surface-container-high flex flex-col justify-between group hover:shadow-2xl transition-all"
                >
                  <div>
                    <Link
                      href={`/blog/${a.slug}`}
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-surface-container-high"
                    >
                      <LazyImage
                        src={a.image || '/assets/blog-hero.webp'}
                        alt={articleTitle}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-secondary font-bold backdrop-blur-sm">
                        {articleCategory}
                      </span>
                    </Link>
                    <div className="p-space-md space-y-space-xs">
                      <Link href={`/blog/${a.slug}`}>
                        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors line-clamp-2">
                          {articleTitle}
                        </h2>
                      </Link>
                      <p className="font-body-sm text-body-sm text-tertiary line-clamp-3">
                        {articleExcerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-space-md pt-0">
                    <Link
                      href={`/blog/${a.slug}`}
                      className="inline-flex items-center gap-2 text-primary font-body-sm text-body-sm font-bold hover:underline"
                    >
                      <span><T ar="قراءة المقال بالكامل" en="Read full article" /></span>
                      <span className="material-symbols-outlined text-sm">
                        {isArabic ? 'arrow_backward' : 'arrow_forward'}
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
