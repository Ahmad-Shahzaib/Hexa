'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ArabicHome from '@/components/ArabicHome';
import { useLanguage } from '@/context/LanguageContext';
import { PageSectionItem } from '@/lib/api';

const EnglishHome = dynamic(() => import('@/components/EnglishHome'), {
  ssr: false,
});

interface HomeClientProps {
  initialSections?: Record<string, PageSectionItem>;
  initialArticles?: any[];
}

export default function HomeClient({ initialSections, initialArticles }: HomeClientProps) {
  const { isArabic } = useLanguage();

  if (!isArabic) {
    return <EnglishHome initialSections={initialSections} initialArticles={initialArticles} />;
  }

  return <ArabicHome initialSections={initialSections} initialArticles={initialArticles} />;
}
