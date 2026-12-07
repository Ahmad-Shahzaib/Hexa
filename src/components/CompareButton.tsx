'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { COMPARE_LIMIT, toggleCompare, useCompareList, type CompareItem } from '@/lib/compareList';

export default function CompareButton({ item, className = '' }: { item: CompareItem; className?: string }) {
  const { isArabic } = useLanguage();
  const selected = useCompareList().some((i) => i.slug === item.slug);
  const [full, setFull] = useState(false);

  return (
    <button
      type="button"
      data-compare={item.slug}
      aria-pressed={selected}
      onClick={() => {
        if (!toggleCompare(item)) {
          setFull(true);
          setTimeout(() => setFull(false), 2200);
        }
      }}
      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
        selected
          ? 'border-primary text-primary bg-primary/10'
          : 'border-surface-container-high bg-surface-container text-on-surface hover:border-primary/50 hover:text-primary'
      } ${className}`}
    >
      <span className="material-symbols-outlined text-[18px]">{selected ? 'check' : 'compare_arrows'}</span>
      <span aria-live="polite">
        {full
          ? isArabic
            ? `الحد الأقصى ${COMPARE_LIMIT} منتجات`
            : `Up to ${COMPARE_LIMIT} products`
          : selected
            ? isArabic ? 'في المقارنة' : 'In comparison'
            : isArabic ? 'قارن' : 'Compare'}
      </span>
    </button>
  );
}
