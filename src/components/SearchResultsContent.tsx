'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { isDirectImage } from '@/lib/imageHosts';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  SearchResultType,
  SiteSearchResponse,
  SiteSearchResultItem,
  searchSiteContent,
} from '@/lib/api';

interface SearchResultsContentProps {
  initialQuery: string;
  initialResults: SiteSearchResponse;
}

const TYPE_META: Record<
  SearchResultType,
  { icon: string; ar: string; en: string }
> = {
  product: { icon: 'inventory_2', ar: 'المنتجات', en: 'Products' },
  category: { icon: 'category', ar: 'التصنيفات', en: 'Categories' },
  article: { icon: 'article', ar: 'النشرة الهندسية', en: 'Engineering Bulletin' },
  project: { icon: 'apartment', ar: 'المشاريع', en: 'Projects' },
  page: { icon: 'web', ar: 'صفحات الموقع', en: 'Pages' },
};

export default function SearchResultsContent({
  initialQuery,
  initialResults,
}: SearchResultsContentProps) {
  const { isArabic } = useLanguage();
  const router = useRouter();

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [results, setResults] = useState<SiteSearchResponse>(initialResults);
  const [activeType, setActiveType] = useState<'all' | SearchResultType>('all');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setQueryInput(initialQuery);
    setResults(initialResults);
    setActiveType('all');
  }, [initialQuery, initialResults]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = queryInput.trim();
    router.push(clean ? `/search?q=${encodeURIComponent(clean)}` : '/search');
    if (!clean) {
      setResults({
        success: true,
        query: '',
        total: 0,
        counts: { products: 0, categories: 0, articles: 0, projects: 0, pages: 0 },
        groups: { products: [], categories: [], articles: [], projects: [], pages: [] },
        results: [],
      });
      return;
    }

    setIsSearching(true);
    try {
      const fresh = await searchSiteContent(clean, 50);
      setResults(fresh);
    } finally {
      setIsSearching(false);
    }
  };

  const visibleItems: SiteSearchResultItem[] =
    activeType === 'all'
      ? results.results
      : results.results.filter((item) => item.type === activeType);

  return (
    <div className="w-full py-10 sm:py-14">
      <div className="max-w-[1440px] mx-auto px-margin space-y-8">
        {/* Header + Search Input */}
        <div className="rounded-3xl bg-surface-container-low border border-surface-container-high p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
              <span className="material-symbols-outlined text-[15px]">search</span>
              <span>{isArabic ? 'البحث الشامل في الموقع' : 'INTERNAL SITE SEARCH'}</span>
            </span>
            <h1 className="font-display-hero text-2xl sm:text-4xl font-extrabold text-on-surface">
              {isArabic ? 'ابحث في المنتجات والمحتوى الهندسي' : 'Search Products & Technical Content'}
            </h1>
            <p className="text-sm text-on-surface-variant max-w-2xl">
              {isArabic
                ? 'ابحث باسم المنتج أو الموديل أو مقالات النشرة الهندسية أو المشاريع أو صفحات الموقع.'
                : 'Find HVAC & water systems, model codes, engineering bulletin articles, reference projects, or site pages.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-4 text-primary text-[20px]">
                search
              </span>
              <input
                type="search"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder={
                  isArabic
                    ? 'اكتب كلمة البحث (مثلاً: HEX FAN، شفاط، CFM، SBC 501)...'
                    : 'Enter keywords (e.g. HEX FAN, Hood, Filter, CFM, SBC 501)...'
                }
                className="w-full ps-11 pe-4 py-3.5 rounded-2xl bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm sm:text-base outline-none focus:border-primary transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-7 py-3.5 rounded-2xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors cursor-pointer shrink-0"
            >
              {isSearching
                ? isArabic
                  ? 'جاري البحث...'
                  : 'Searching...'
                : isArabic
                  ? 'بحث الآن'
                  : 'Search Now'}
            </button>
          </form>
        </div>

        {/* Category Tabs */}
        {results.query && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-container-high pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveType('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  activeType === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isArabic ? `جميع النتائج (${results.total})` : `All Results (${results.total})`}
              </button>
              {(Object.keys(TYPE_META) as SearchResultType[]).map((type) => {
                const count =
                  type === 'product'
                    ? results.counts.products
                    : type === 'category'
                      ? results.counts.categories
                      : type === 'article'
                        ? results.counts.articles
                        : type === 'project'
                          ? results.counts.projects
                          : results.counts.pages;
                if (!count) return null;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      activeType === type
                        ? 'bg-primary text-white'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]">
                      {TYPE_META[type].icon}
                    </span>
                    <span>
                      {isArabic ? TYPE_META[type].ar : TYPE_META[type].en} ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-on-surface-variant">
              {isArabic
                ? `نتائج البحث عن "${results.query}"`
                : `Showing results for "${results.query}"`}
            </span>
          </div>
        )}

        {/* Results Grid */}
        {!results.query ? (
          <div className="py-12 text-center rounded-3xl bg-surface-container-low/50 border border-surface-container-high space-y-3">
            <span className="material-symbols-outlined text-5xl text-primary/70">manage_search</span>
            <p className="text-base font-bold text-on-surface">
              {isArabic ? 'ابدأ بكتابة كلمة البحث أعلاه' : 'Type a keyword above to search the site'}
            </p>
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-surface-container-low/50 border border-surface-container-high space-y-3">
            <span className="material-symbols-outlined text-5xl text-tertiary">search_off</span>
            <h2 className="text-lg font-bold text-on-surface">
              {isArabic
                ? `لا توجد نتائج مطابقة لـ "${results.query}"`
                : `No matching results for "${results.query}"`}
            </h2>
            <p className="text-sm text-on-surface-variant">
              {isArabic
                ? 'حاول البحث بكلمات أقصر أو تصفح كتالوج المنتجات أو النشرة الهندسية مباشرة.'
                : 'Try broader keywords or browse our certified products and engineering bulletin directly.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/products"
                className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors"
              >
                {isArabic ? 'كتالوج المنتجات' : 'Browse Products'}
              </Link>
              <Link
                href="/blog"
                className="px-5 py-2.5 rounded-full bg-surface-container border border-surface-container-high text-on-surface text-xs font-bold hover:border-primary transition-colors"
              >
                {isArabic ? 'النشرة الهندسية' : 'Engineering Bulletin'}
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleItems.map((item) => {
              const meta = TYPE_META[item.type];
              const title = isArabic ? item.title_ar || item.title_en : item.title_en || item.title_ar;
              const subtitle = isArabic
                ? item.subtitle_ar || item.subtitle_en
                : item.subtitle_en || item.subtitle_ar;
              const badge = isArabic ? item.badge_ar || meta.ar : item.badge_en || meta.en;

              return (
                <Link
                  key={item.id}
                  href={item.url}
                  className="group rounded-2xl bg-surface-container-lowest border border-surface-container-high hover:border-primary/50 p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-surface-container border border-surface-container-high flex items-center justify-center overflow-hidden shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          unoptimized={isDirectImage(item.image)}
                          alt={title}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="material-symbols-outlined text-primary text-[26px]">
                          {meta.icon}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">
                        {badge}
                      </span>
                      <h2 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        {title}
                      </h2>
                    </div>
                  </div>

                  {subtitle && (
                    <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                      {subtitle}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-surface-container-high/60 text-xs font-bold text-primary">
                    <span className="font-mono text-[11px] text-tertiary truncate max-w-[70%]">
                      {item.url}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span>{isArabic ? 'عرض' : 'Open'}</span>
                      <span className="material-symbols-outlined text-[15px] rtl:rotate-180">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
