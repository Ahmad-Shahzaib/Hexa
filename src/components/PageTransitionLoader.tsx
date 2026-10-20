'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Top Route Navigation Progress Bar & Floating Loading State
 * Provides instant feedback during client-side navigation between pages and button clicks.
 */
export default function PageTransitionLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isArabic } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Complete loading when route/query changes
  useEffect(() => {
    if (loading) {
      setProgress(100);
      const timer = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [pathname, searchParams]);

  // Intercept clicks on internal links and interactive navigation elements
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        target.target === '_blank' ||
        target.hasAttribute('download')
      ) {
        return;
      }

      // Check if navigating to a different pathname
      try {
        const url = new URL(href, window.location.href);
        if (
          url.origin === window.location.origin &&
          (url.pathname !== window.location.pathname || url.search !== window.location.search)
        ) {
          setLoading(true);
          setProgress(40);
          setTimeout(() => setProgress(80), 180);
        }
      } catch {
        // ignore invalid URL
      }
    };

    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  if (!loading && progress === 0) return null;

  return (
    <>
      {/* Top glowing progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[3.5px] z-[9999] pointer-events-none transition-all duration-300 ease-out"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #b8000f, #e51924, #ffb955)',
          boxShadow: '0 0 14px rgba(229, 25, 36, 0.85)',
          opacity: progress === 100 ? 0 : 1,
        }}
      />

      {/* Floating loading toast indicator */}
      {loading && (
        <div className="fixed top-4 start-1/2 -translate-x-1/2 z-[9999] pointer-events-none transition-all duration-200 animate-in fade-in slide-in-from-top-3">
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container-high/95 text-on-surface border border-primary/40 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md">
            <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
            <span className="text-xs font-bold font-body-sm whitespace-nowrap">
              {isArabic ? 'جاري التحميل...' : 'Loading...'}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
