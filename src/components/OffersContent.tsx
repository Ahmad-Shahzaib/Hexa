'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import type { MarketingPage } from '@/lib/marketing';

export default function OffersContent({ offers }: { offers: MarketingPage[] }) {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const pick = (ar?: string | null, en?: string | null) => (isArabic ? ar || en : en || ar) || '';

  return (
    <main className="w-full bg-surface min-h-[60vh]" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('العروض والحملات', 'Offers & campaigns')}</h1>

        {offers.length === 0 ? (
          <p className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high text-sm text-on-surface">
            {t('لا توجد عروض حالياً.', 'There are no offers right now.')}{' '}
            <Link href="/products" className="text-primary font-bold hover:underline">{t('تصفح المنتجات', 'Browse products')}</Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <Link key={offer.slug} href={`/p/${offer.slug}`} className="group block rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container-high hover:border-primary/50 transition-colors">
                {offer.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={offer.image} alt={pick(offer.title_ar, offer.title_en)} className="w-full aspect-[16/10] object-cover" />
                )}
                <div className="p-4 space-y-2">
                  <h2 className="font-bold text-on-surface group-hover:text-primary">{pick(offer.title_ar, offer.title_en)}</h2>
                  <p className="text-sm text-tertiary line-clamp-3">{pick(offer.summary_ar, offer.summary_en)}</p>
                  {offer.ends_at && <p className="text-xs font-semibold text-secondary">{t('حتى', 'Until')} {offer.ends_at}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
