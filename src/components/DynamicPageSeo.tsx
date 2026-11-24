'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { PageSeoItem } from '@/lib/api';

interface DynamicPageSeoProps {
  pageKey: string;
  initialSeo?: PageSeoItem | null;
  fallbackTitleAr?: string;
  fallbackTitleEn?: string;
  fallbackDescAr?: string;
  fallbackDescEn?: string;
  fallbackKeywordsAr?: string;
  fallbackKeywordsEn?: string;
}

export default function DynamicPageSeo({
  initialSeo,
  fallbackTitleAr,
  fallbackTitleEn,
  fallbackDescAr,
  fallbackDescEn,
  fallbackKeywordsAr,
  fallbackKeywordsEn,
}: DynamicPageSeoProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';

  useEffect(() => {
    const title = isEn
      ? (initialSeo?.title_en || fallbackTitleEn || initialSeo?.title)
      : (initialSeo?.title_ar || fallbackTitleAr || initialSeo?.title);

    const description = isEn
      ? (initialSeo?.description_en || fallbackDescEn || initialSeo?.description)
      : (initialSeo?.description_ar || fallbackDescAr || initialSeo?.description);

    const keywords = isEn
      ? (initialSeo?.keywords_en || fallbackKeywordsEn || initialSeo?.keywords)
      : (initialSeo?.keywords_ar || fallbackKeywordsAr || initialSeo?.keywords);

    if (title) {
      document.title = title;
    }

    if (description) {
      let descMeta = document.querySelector('meta[name="description"]');
      if (!descMeta) {
        descMeta = document.createElement('meta');
        descMeta.setAttribute('name', 'description');
        document.head.appendChild(descMeta);
      }
      descMeta.setAttribute('content', description);
    }

    if (keywords) {
      let kwMeta = document.querySelector('meta[name="keywords"]');
      if (!kwMeta) {
        kwMeta = document.createElement('meta');
        kwMeta.setAttribute('name', 'keywords');
        document.head.appendChild(kwMeta);
      }
      kwMeta.setAttribute('content', Array.isArray(keywords) ? keywords.join(', ') : String(keywords));
    }
  }, [language, isEn, initialSeo, fallbackTitleAr, fallbackTitleEn, fallbackDescAr, fallbackDescEn, fallbackKeywordsAr, fallbackKeywordsEn]);

  return null;
}
