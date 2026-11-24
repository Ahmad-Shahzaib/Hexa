'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAppSelector } from '@/redux/hooks';
import { getArticles, resolveMediaUrl } from '@/lib/api';
import { articles as localArticles } from '@/data/blog';

interface EngineeringBulletinSectionProps {
  initialArticles?: any[];
  locale?: 'ar' | 'en';
}

const FALLBACK_ARTICLE_IMAGE = '/assets/about-engineering.webp';

function normalizeArticleCard(item: any, isArabic: boolean) {
  const title = isArabic
    ? item.title_ar || item.titleAr || item.title || item.title_en || ''
    : item.title_en || item.titleEn || item.title || item.title_ar || '';
  const excerpt = isArabic
    ? item.excerpt_ar || item.excerptAr || item.excerpt || item.excerpt_en || ''
    : item.excerpt_en || item.excerptEn || item.excerpt || item.excerpt_ar || '';
  const readTime = isArabic
    ? item.read_time_ar || item.readTimeAr || item.readTime || '5 دقائق قراءة'
    : item.read_time_en || item.readTimeEn || item.readTime || '5 min read';
  const rawDate = item.published_at || item.date || '';
  const formattedDate = rawDate
    ? String(rawDate).slice(0, 10)
    : '';
  const image = item.image
    ? resolveMediaUrl(item.image)
    : FALLBACK_ARTICLE_IMAGE;

  return {
    id: item.id || item.slug,
    slug: item.slug,
    category: item.category || (isArabic ? 'هندسة MEP' : 'MEP Engineering'),
    title,
    excerpt,
    readTime,
    date: formattedDate,
    image,
  };
}

export function EngineeringBulletinSection({ initialArticles = [], locale }: EngineeringBulletinSectionProps) {
  const { isArabic: ctxArabic } = useLanguage();
  const isArabic = locale ? locale === 'ar' : ctxArabic;
  const reduxArticles = useAppSelector((state) => state.blog.articles);
  const [liveArticles, setLiveArticles] = useState<any[]>(initialArticles);

  useEffect(() => {
    let active = true;

    const syncArticles = async () => {
      if ((window as any).__hexCmsPreviewDraftActive === true) return;
      const res = await getArticles();
      if (active && res?.success && Array.isArray(res.data)) {
        setLiveArticles(res.data);
      }
    };

    // Articles are already server-rendered: refresh them after the page has loaded instead of during it.
    let initTimer: ReturnType<typeof setTimeout> | undefined;
    const startSync = () => {
      initTimer = setTimeout(() => void syncArticles(), 3500);
    };
    if (initialArticles.length === 0) {
      void syncArticles();
    } else if (document.readyState === 'complete') {
      startSync();
    } else {
      window.addEventListener('load', startSync, { once: true });
    }

    const onDraftArticle = (e: Event) => {
      const custom = e as CustomEvent<any>;
      const draft = custom?.detail;
      if (!draft) return;
      setLiveArticles((prev) => {
        const filtered = prev.filter((item) => item.slug !== draft.slug);
        return [draft, ...filtered];
      });
    };
    window.addEventListener('hex-cms-preview-article', onDraftArticle);

    const handleRefresh = () => {
      if (document.visibilityState === 'hidden') return;
      void syncArticles();
    };

    window.addEventListener('focus', handleRefresh);
    document.addEventListener('visibilitychange', handleRefresh);

    return () => {
      active = false;
      if (initTimer) clearTimeout(initTimer);
      window.removeEventListener('load', startSync);
      window.removeEventListener('hex-cms-preview-article', onDraftArticle);
      window.removeEventListener('focus', handleRefresh);
      document.removeEventListener('visibilitychange', handleRefresh);
    };
  }, []);

  const displayArticles = useMemo(() => {
    const source =
      liveArticles.length > 0
        ? liveArticles
        : Array.isArray(reduxArticles) && reduxArticles.length > 0
          ? reduxArticles
          : initialArticles.length > 0
            ? initialArticles
            : localArticles;

    return source.slice(0, 3).map((item) => normalizeArticleCard(item, isArabic));
  }, [liveArticles, reduxArticles, initialArticles, isArabic]);

  if (displayArticles.length === 0) return null;

  return (
    <section
      id="engineering-bulletin"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="py-16 lg:py-24 bg-surface-container-low border-t border-outline-variant/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
              <span className="material-symbols-outlined text-[16px]">article</span>
              <span>{isArabic ? 'النشرة الهندسية الفنية' : 'HEX Engineering Bulletin'}</span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface tracking-tight">
              {isArabic
                ? 'أبحاث ودراسات التهوية ومعايير الكود السعودي'
                : 'Technical Briefings, CFD Studies & SBC 501 Guides'}
            </h2>
            <p className="mt-2.5 font-body-md text-body-md text-tertiary leading-relaxed">
              {isArabic
                ? 'مقالات وأوراق عمل هندسية محدثة من فريق البحث والتطوير في HEX لدعم المهندسين الاستشاريين والمقاولين.'
                : 'Peer-reviewed technical notes, acoustic attenuation data, and ASHRAE / SBC compliance guides published by HEX R&D.'}
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:opacity-95 transition-opacity shrink-0 shadow-sm"
          >
            <span>{isArabic ? 'عرض جميع النشرات الهندسية' : 'Explore All Bulletins'}</span>
            <span className="material-symbols-outlined text-[18px]">
              {isArabic ? 'arrow_back' : 'arrow_forward'}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/40 hover:border-primary/40 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-52 w-full overflow-hidden bg-surface-container">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackApplied) {
                      img.dataset.fallbackApplied = '1';
                      img.src = FALLBACK_ARTICLE_IMAGE;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 start-3.5 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-xs font-semibold border border-outline-variant/30">
                  {article.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 text-xs text-tertiary mb-2.5">
                    {article.date && (
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                        {article.date}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span>
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-headline-sm text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-2.5">
                    {article.title}
                  </h3>

                  <p className="text-sm text-tertiary line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/25 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>{isArabic ? 'قراءة الدراسة الهندسية' : 'Read Engineering Paper'}</span>
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                    {isArabic ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
