'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useQuoteBasket } from '@/lib/quoteBasket';

/** Floating reminder of the collected products; appears only when there are some. */
export default function QuoteBasketPill() {
  const { isArabic } = useLanguage();
  const items = useQuoteBasket();
  const pathname = usePathname();

  if (items.length === 0 || pathname === '/quote') return null;

  return (
    <Link
      href="/quote"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary-container text-white text-sm font-bold shadow-[0_8px_28px_rgba(229,25,36,0.4)] print:hidden"
    >
      <span className="material-symbols-outlined text-[18px]">request_quote</span>
      <span>
        {isArabic ? 'طلب السعر' : 'Quote request'} ({items.length})
      </span>
    </Link>
  );
}
