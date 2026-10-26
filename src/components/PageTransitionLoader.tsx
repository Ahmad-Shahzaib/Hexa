'use client';

import React, { useEffect, useState, useRef, Suspense, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

function PageTransitionLoaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  // When pathname or searchParams change, complete the progress and fade out
  useEffect(() => {
    if (loading) {
      clearAllTimeouts();
      setProgress(100);
      const timer = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 250);
      timeoutsRef.current.push(timer);
    }
  }, [pathname, searchParams, loading, clearAllTimeouts]);

  // Clean up all timeouts on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  // Intercept all internal navigation link clicks
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      // Find closest anchor tag
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Ignore external links, mailto, tel, anchors, download, or new tabs
      if (
        !href ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('//') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        targetAttr === '_blank' ||
        target.hasAttribute('download')
      ) {
        return;
      }

      // Check if clicking same exact route
      const currentUrl = window.location.pathname + window.location.search;
      if (href === currentUrl) return;

      clearAllTimeouts();

      // Start the progress bar immediately
      setLoading(true);
      setProgress(25);

      // Smooth step advancement
      const step1 = setTimeout(() => setProgress(55), 120);
      const step2 = setTimeout(() => setProgress(78), 350);
      const step3 = setTimeout(() => setProgress(90), 800);
      const failsafe = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 8000);

      timeoutsRef.current.push(step1, step2, step3, failsafe);
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [clearAllTimeouts]);

  const isVisible = loading || progress > 0;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-[99999] pointer-events-none transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Top Gradient Progress Bar */}
      <div className="relative w-full h-[3px] bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary via-red-500 to-amber-500 shadow-[0_0_12px_rgba(229,25,36,0.9)] transition-all ease-out"
          style={{
            width: `${progress}%`,
            transitionDuration: progress === 100 ? '180ms' : '300ms',
          }}
        />
        {/* Glow peg at leading edge */}
        <div
          className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent to-white/60 blur-[2px] transition-all ease-out"
          style={{
            left: `calc(${progress}% - 96px)`,
            transitionDuration: progress === 100 ? '180ms' : '300ms',
          }}
        />
      </div>
    </div>
  );
}

export default function PageTransitionLoader() {
  return (
    <Suspense fallback={null}>
      <PageTransitionLoaderContent />
    </Suspense>
  );
}
