'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getArticle, getArticles, resolveMediaUrl } from '@/lib/api';

interface ArticleDetailContentProps {
  slug: string;
  initialArticle: any;
  initialRelated?: any[];
}

const FALLBACK_ARTICLE_IMAGE = '/assets/about-engineering.webp';

function pickLocalized(item: any, key: string, isArabic: boolean, fallback = ''): string {
  if (!item) return fallback;
  const arVal = item[`${key}_ar`] || item[`${key}Ar`];
  const enVal = item[`${key}_en`] || item[`${key}En`];
  if (isArabic) {
    return arVal || item[key] || enVal || fallback;
  }
  return enVal || item[key] || arVal || fallback;
}

export default function ArticleDetailContent({
  slug,
  initialArticle,
  initialRelated = [],
}: ArticleDetailContentProps) {
  const { isArabic } = useLanguage();
  const [article, setArticle] = useState<any>(initialArticle);
  const [related, setRelated] = useState<any[]>(initialRelated);

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      if ((window as any).__hexCmsPreviewDraftActive === true) return;
      const [freshArticle, freshList] = await Promise.all([
        getArticle(slug),
        getArticles(),
      ]);
      if (!active) return;
      if (freshArticle) {
        setArticle(freshArticle);
      }
      if (freshList?.success && Array.isArray(freshList.data)) {
        setRelated(freshList.data.filter((a: any) => a.slug !== slug).slice(0, 3));
      }
    };

    refresh();

    const onDraftArticle = (e: Event) => {
      const custom = e as CustomEvent<any>;
      if (custom?.detail) {
        setArticle(custom.detail);
      }
    };
    window.addEventListener('hex-cms-preview-article', onDraftArticle);

    const onFocus = () => {
      if (document.visibilityState === 'hidden') return;
      void refresh();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);

    return () => {
      active = false;
      window.removeEventListener('hex-cms-preview-article', onDraftArticle);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [slug]);

  const title = pickLocalized(article, 'title', isArabic);
  const excerpt = pickLocalized(article, 'excerpt', isArabic);
  const category = article?.category || (isArabic ? 'هندسة MEP' : 'MEP Engineering');
  const readTime = pickLocalized(
    article,
    'read_time',
    isArabic,
    isArabic ? '5 دقائق قراءة' : '5 min read',
  );
  const dateStr = article?.published_at
    ? String(article.published_at).slice(0, 10)
    : article?.date || '';
  const coverUrl = article?.image
    ? resolveMediaUrl(article.image)
    : FALLBACK_ARTICLE_IMAGE;

  const htmlContent = isArabic
    ? article?.content_ar || article?.content || article?.content_en || ''
    : article?.content_en || article?.content || article?.content_ar || '';
  const bodyParagraphs: string[] = Array.isArray(article?.body) ? article.body : [];

  return (
    <article
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-screen bg-surface-container-lowest pt-28 pb-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-tertiary mb-6">
          <Link href="/" className="hover:text-primary transition-colors">
            {isArabic ? 'الرئيسية' : 'Home'}
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">
            {isArabic ? 'النشرة الهندسية' : 'Engineering Bulletin'}
          </Link>
          <span>/</span>
          <span className="text-on-surface font-medium line-clamp-1">{title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
              {category}
            </span>
            {dateStr && (
              <span className="inline-flex items-center gap-1.5 text-xs text-tertiary">
                <span className="material-symbols-outlined text-[15px]">calendar_today</span>
                {dateStr}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs text-tertiary">
              <span className="material-symbols-outlined text-[15px]">schedule</span>
              {readTime}
            </span>
          </div>

          <h1 className="font-display-md text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-on-surface leading-tight mb-4">
            {title}
          </h1>

          {excerpt && (
            <p className="text-base sm:text-lg text-tertiary leading-relaxed">
              {excerpt}
            </p>
          )}
        </header>

        {/* Cover */}
        <div className="rounded-2xl overflow-hidden border border-outline-variant/40 bg-surface-container mb-10 max-h-[460px]">
          <img
            src={coverUrl}
            alt={title}
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallbackApplied) {
                img.dataset.fallbackApplied = '1';
                img.src = FALLBACK_ARTICLE_IMAGE;
              }
            }}
            className="w-full h-full max-h-[460px] object-cover"
          />
        </div>

        {/* Body */}
        <div className="bg-surface-container-low/50 rounded-2xl border border-outline-variant/30 p-6 sm:p-10 mb-12">
          {htmlContent ? (
            <div
              className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-bold prose-headings:text-on-surface prose-p:text-on-surface/85 prose-p:leading-relaxed prose-li:text-on-surface/85 prose-a:text-primary"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          ) : (
            <div className="space-y-4">
              {bodyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-on-surface/85">
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl bg-primary/10 border border-primary/25 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14">
          <div>
            <h2 className="text-lg font-bold text-on-surface mb-1">
              {isArabic
                ? 'هل تحتاج إلى مواصفات فنية أو اختيار المروحة المناسبة لمشروعك؟'
                : 'Need MEP sizing support or CFM engineering calculations for your project?'}
            </h2>
            <p className="text-sm text-tertiary">
              {isArabic
                ? 'جرب حاسبة CFM المتوافقة مع الكود السعودي أو تواصل مع مهندسينا مباشرة.'
                : 'Use our SBC 501 compliant CFM Calculator or speak directly with HEX application engineers.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/cfm-calculator"
              className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              {isArabic ? 'حاسبة CFM' : 'CFM Calculator'}
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:border-primary/40 transition-colors"
            >
              {isArabic ? 'استشارة هندسية' : 'Consult Engineer'}
            </Link>
          </div>
        </div>

        {/* Related Bulletins */}
        {related.length > 0 && (
          <section className="border-t border-outline-variant/30 pt-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-on-surface">
                {isArabic ? 'مقالات ونشرات هندسية أخرى' : 'More Engineering Bulletins'}
              </h3>
              <Link
                href="/blog"
                className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>{isArabic ? 'كل المقالات' : 'All Articles'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.slice(0, 3).map((rel) => {
                const relTitle = pickLocalized(rel, 'title', isArabic);
                const relImg = rel?.image
                  ? resolveMediaUrl(rel.image)
                  : FALLBACK_ARTICLE_IMAGE;
                return (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/40 hover:border-primary/40 transition-all"
                  >
                    <div className="h-36 bg-surface-container overflow-hidden">
                      <img
                        src={relImg}
                        alt={relTitle}
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallbackApplied) {
                            img.dataset.fallbackApplied = '1';
                            img.src = FALLBACK_ARTICLE_IMAGE;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] font-semibold text-primary">
                        {rel.category}
                      </span>
                      <h4 className="mt-1 text-sm font-bold text-on-surface group-hover:text-primary line-clamp-2">
                        {relTitle}
                      </h4>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
