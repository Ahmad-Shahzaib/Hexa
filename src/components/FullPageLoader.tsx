'use client';

import React from 'react';
import Image from 'next/image';
import { usePageLoading } from '@/context/LoadingContext';
import { useLanguage } from '@/context/LanguageContext';

export default function FullPageLoader() {
  const { isLoading, progress, statusMessage } = usePageLoading();
  const { isArabic } = useLanguage();

  if (!isLoading && progress === 0) {
    return null;
  }

  return (
    <aside
      aria-label="Loading page content"
      aria-live="polite"
      className={`fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-surface-container-lowest/95 backdrop-blur-md transition-opacity duration-300 ease-in-out ${
        isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-80 h-80 bg-secondary/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm sm:max-w-md px-6 text-center">
        {/* Logo with pulsing halo ring */}
        <div className="relative mb-8 flex items-center justify-center">
          {/* Outer rotating technical dash ring */}
          <div className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-secondary/40 animate-[spin_8s_linear_infinite]" />
          
          {/* Inner counter-rotating gradient accent ring */}
          <div className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-t-primary border-r-secondary border-b-transparent border-l-transparent animate-[spin_2s_linear_infinite]" />

          {/* Logo container */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-surface-container-low border border-surface-container-high/80 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex items-center justify-center">
            <Image
              src="/assets/hex-logo.png"
              alt="HEX Industrial KSA"
              width={56}
              height={56}
              className="w-auto h-auto max-h-12 max-w-12 object-contain"
              priority
            />
          </div>
        </div>

        {/* Technical Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/25 text-secondary text-xs font-semibold mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          <span className="tracking-wide">
            {isArabic ? 'كود البناء السعودي SBC // معتمد' : 'SAUDI BUILDING CODE // CERTIFIED'}
          </span>
        </div>

        {/* Status Message */}
        <p className="text-sm sm:text-base font-medium text-on-surface mb-6 leading-relaxed">
          {isArabic ? statusMessage.ar : statusMessage.en}
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-[260px] sm:max-w-[300px] h-1.5 bg-surface-container-high/60 rounded-full overflow-hidden relative shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-primary via-emerald-500 to-secondary transition-all ease-out rounded-full shadow-[0_0_12px_rgba(245,166,35,0.6)]"
            style={{
              width: `${Math.min(progress, 100)}%`,
              transitionDuration: progress === 100 ? '160ms' : '280ms',
            }}
          />
        </div>

        {/* Progress Percentage */}
        <div className="mt-2.5 flex items-center justify-between w-full max-w-[260px] sm:max-w-[300px] text-[11px] font-mono text-on-surface-variant font-semibold">
          <span>HEX SYSTEM</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </aside>
  );
}
