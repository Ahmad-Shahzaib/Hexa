'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface LoadingStatusMessage {
  ar: string;
  en: string;
}

interface LoadingContextType {
  isLoading: boolean;
  isReady: boolean;
  progress: number;
  statusMessage: LoadingStatusMessage;
  startLoading: (msg?: Partial<LoadingStatusMessage>) => void;
  finishLoading: () => void;
}

const DEFAULT_MESSAGE: LoadingStatusMessage = {
  ar: 'HEX للصناعات الهندسية — جارٍ تجهيز الأنظمة المعتمدة...',
  en: 'HEX Industrial KSA — Initializing Certified Systems...',
};

const LoadingContext = createContext<LoadingContextType>({
  isLoading: false,
  isReady: true,
  progress: 0,
  statusMessage: DEFAULT_MESSAGE,
  startLoading: () => {},
  finishLoading: () => {},
});

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initial SSR / First Mount: immediately ready and NOT blocking
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState<LoadingStatusMessage>(DEFAULT_MESSAGE);

  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isInitialMount = useRef(true);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const finishLoading = useCallback(() => {
    clearAllTimeouts();
    setProgress(100);
    const t1 = setTimeout(() => {
      setIsReady(true);
      setIsLoading(false);
      setProgress(0);
    }, 200);
    timeoutsRef.current.push(t1);
  }, [clearAllTimeouts]);

  const startLoading = useCallback((msg?: Partial<LoadingStatusMessage>) => {
    clearAllTimeouts();
    setIsLoading(true);
    setProgress(35);

    if (msg) {
      setStatusMessage({
        ar: msg.ar || DEFAULT_MESSAGE.ar,
        en: msg.en || DEFAULT_MESSAGE.en,
      });
    } else {
      setStatusMessage(DEFAULT_MESSAGE);
    }

    const s1 = setTimeout(() => setProgress(70), 150);
    const s2 = setTimeout(() => setProgress(90), 350);

    // Hard failsafe: loader NEVER stays stuck beyond 2.0s even if navigation stalls
    const failsafe = setTimeout(() => {
      finishLoading();
    }, 2000);

    timeoutsRef.current.push(s1, s2, failsafe);
  }, [clearAllTimeouts, finishLoading]);

  // Initial mount: mark ready
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    }
  }, []);

  // Handle Route Changes (finish loader on route settlement)
  useEffect(() => {
    if (!isInitialMount.current) {
      finishLoading();
    }
  }, [pathname, searchParams, finishLoading]);

  // Intercept Internal Link Clicks for Smooth Seamless Navigation
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Ignore external links, mailto, tel, anchors, downloads, or new tabs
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

      // Ignore clicking identical current route
      const currentUrl = window.location.pathname + window.location.search;
      if (href === currentUrl) return;

      // Start full-page loader transition
      startLoading();
    };

    document.addEventListener('click', handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleDocumentClick, { capture: true });
    };
  }, [startLoading]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  return (
    <LoadingContext.Provider
      value={{
        isLoading,
        isReady,
        progress,
        statusMessage,
        startLoading,
        finishLoading,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
}

export function usePageLoading() {
  return useContext(LoadingContext);
}
