'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { addToBasket, type QuoteBasketItem } from '@/lib/quoteBasket';

export default function AddToQuoteButton({
  item,
  className = '',
}: {
  item: Omit<QuoteBasketItem, 'quantity'>;
  className?: string;
}) {
  const { isArabic } = useLanguage();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      data-add-to-quote={item.slug}
      onClick={() => {
        addToBasket(item);
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
      }}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-surface-container text-on-surface border border-surface-container-high hover:border-primary/50 hover:text-primary text-xs sm:text-sm font-semibold active:scale-[0.98] transition-all cursor-pointer ${className}`}
    >
      <span className="material-symbols-outlined text-[18px]">{added ? 'check' : 'playlist_add'}</span>
      <span aria-live="polite">
        {added ? (isArabic ? 'أضيف للطلب' : 'Added') : isArabic ? 'أضف لطلب السعر' : 'Add to quote'}
      </span>
    </button>
  );
}
