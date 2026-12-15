'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useQuoteBasket } from '@/lib/quoteBasket';
import { clearCompare, useCompareList } from '@/lib/compareList';

const pill = 'inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold whitespace-nowrap';

/** Floating reminders of the collected products; each appears only when there are some. */
export default function QuoteBasketPill() {
  const { isArabic } = useLanguage();
  const items = useQuoteBasket();
  const compare = useCompareList();
  const pathname = usePathname();

  const showQuote = items.length > 0 && pathname !== '/quote';
  const showCompare = compare.length > 0 && pathname !== '/compare';
  if (!showQuote && !showCompare) return null;

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 print:hidden">
      {showCompare && (
        <span className="flex items-center">
          <Link href="/compare" className={`${pill} bg-surface-container-lowest text-on-surface border border-primary shadow-lg`}>
            <span className="material-symbols-outlined text-[18px]">compare_arrows</span>
            <span>
              {isArabic ? 'المقارنة' : 'Compare'} ({compare.length})
            </span>
          </Link>
          <button
            type="button"
            onClick={clearCompare}
            aria-label={isArabic ? 'مسح المقارنة' : 'Clear comparison'}
            title={isArabic ? 'مسح المقارنة' : 'Clear comparison'}
            className="-ms-3 w-7 h-7 rounded-full bg-on-surface text-surface flex items-center justify-center shadow cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </span>
      )}
      {showQuote && (
        <Link href="/quote" className={`${pill} bg-primary-container text-white shadow-[0_8px_28px_rgba(229,25,36,0.4)]`}>
          <span className="material-symbols-outlined text-[18px]">request_quote</span>
          <span>
            {isArabic ? 'طلب السعر' : 'Quote request'} ({items.length})
          </span>
        </Link>
      )}
    </div>
  );
}
