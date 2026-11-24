'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { articles as localArticles } from '@/data/blog';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { useAppSelector } from '@/redux/hooks';
import { fetchBlogSections, setBlogSections, fetchArticlesList } from '@/redux/pages/blog';
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import { resolveMediaUrl } from '@/lib/api';

const FALLBACK_ARTICLE_IMAGE = '/assets/about-engineering.webp';

export default function BlogContent({
  initialSections,
  initialArticles = [],
}: {
  initialSections?: Record<string, any>;
  initialArticles?: any[];
} = {}) {
  const { isArabic } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const reduxSections = useAppSelector((state) => state.blog.sections);
  const sections =
    reduxSections && Object.keys(reduxSections).length > 0
      ? reduxSections
      : initialSections || {};
  const apiArticles = useAppSelector((state) => state.blog.articles);
  const heroSec = sections['blog_hero'];

  useCmsPageSync({
    initialSections,
    setSections: setBlogSections,
    fetchSections: fetchBlogSections,
    extraRefreshers: [fetchArticlesList],
  });

  const rawArticles =
    apiArticles && apiArticles.length > 0
      ? apiArticles
      : initialArticles.length > 0
        ? initialArticles
        : localArticles;

  const categories = useMemo(() => {
    const unique = new Set<string>();
    rawArticles.forEach((a: any) => {
      if (a.category) unique.add(String(a.category));
    });
    return ['ALL', ...Array.from(unique)];
  }, [rawArticles]);

  const articlesToRender = useMemo(() => {
    if (selectedCategory === 'ALL') return rawArticles;
    return rawArticles.filter((a: any) => a.category === selectedCategory);
  }, [rawArticles, selectedCategory]);

  return (
    <div className="w-full" dir={isArabic ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section data-cms-section="blog_hero" className="relative w-full overflow-hidden bg-surface-container-lowest py-10 sm:py-12 md:py-space-xl border-b border-surface-container-high/80">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
              {heroSec?.meta?.tag || 'ENGINEERING BULLETIN // KSA'}
            </span>
          </div>
          <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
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
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary max-w-2xl leading-relaxed">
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
          {/* Category Filter Tabs */}
          {categories.length > 2 && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                      active
                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                        : 'bg-surface-container-low text-tertiary border-outline-variant/40 hover:border-primary/40 hover:text-on-surface'
                    }`}
                  >
                    {cat === 'ALL' ? (isArabic ? 'جميع النشرات' : 'All Bulletins') : cat}
                  </button>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
            {articlesToRender.map((a: any) => {
              const articleTitle = isArabic
                ? a.title_ar || a.title || a.title_en
                : a.title_en || a.title || a.title_ar;
              const articleExcerpt = isArabic
                ? a.excerpt_ar || a.excerpt || a.excerpt_en
                : a.excerpt_en || a.excerpt || a.excerpt_ar;
              const articleCategory = a.category || (isArabic ? 'هندسة MEP' : 'MEP Engineering');
              const articleReadTime = isArabic
                ? a.read_time_ar || a.readTimeAr || '5 دقائق قراءة'
                : a.read_time_en || a.readTimeEn || '5 min read';
              const articleDate = a.published_at ? String(a.published_at).slice(0, 10) : '';
              const coverUrl = a.image
                ? resolveMediaUrl(a.image)
                : FALLBACK_ARTICLE_IMAGE;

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
                      <img
                        src={coverUrl}
                        alt={articleTitle}
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallbackApplied) {
                            img.dataset.fallbackApplied = '1';
                            img.src = FALLBACK_ARTICLE_IMAGE;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-secondary font-bold backdrop-blur-sm">
                        {articleCategory}
                      </span>
                    </Link>
                    <div className="p-space-md space-y-space-xs">
                      <div className="flex items-center gap-3 text-xs text-tertiary">
                        {articleDate && (
                          <span className="inline-flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                            {articleDate}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">schedule</span>
                          {articleReadTime}
                        </span>
                      </div>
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
                        {isArabic ? 'arrow_back' : 'arrow_forward'}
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
