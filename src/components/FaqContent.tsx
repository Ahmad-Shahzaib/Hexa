'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import type { Faq } from '@/lib/marketing';

export default function FaqContent({ faqs }: { faqs: Faq[] }) {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const pick = (ar?: string | null, en?: string | null) => (isArabic ? ar || en : en || ar) || '';

  // Grouped by topic, keeping the order set in the CMS
  const groups = new Map<string, Faq[]>();
  faqs.forEach((f) => {
    const topic = pick(f.topic_ar, f.topic_en);
    groups.set(topic, [...(groups.get(topic) || []), f]);
  });

  return (
    <main className="w-full bg-surface min-h-[60vh]" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('الأسئلة الشائعة', 'Frequently asked questions')}</h1>

        {[...groups.entries()].map(([topic, list]) => (
          <section key={topic || 'general'} className="space-y-3">
            {topic && <h2 className="text-lg font-bold text-secondary">{topic}</h2>}
            {list.map((f) => (
              <details key={f.id} className="group rounded-xl bg-surface-container-low border border-surface-container-high">
                <summary className="cursor-pointer p-4 font-semibold text-on-surface">{pick(f.question_ar, f.question_en)}</summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-tertiary whitespace-pre-line">{pick(f.answer_ar, f.answer_en)}</p>
              </details>
            ))}
          </section>
        ))}

        <p className="text-sm text-tertiary">
          {faqs.length === 0 ? t('لا توجد أسئلة منشورة بعد.', 'No questions have been published yet.') : t('لم تجد إجابتك؟', 'Did not find your answer?')}{' '}
          <Link href="/contact" className="text-primary font-bold hover:underline">{t('تواصل معنا', 'Contact us')}</Link>
        </p>
      </div>
    </main>
  );
}
