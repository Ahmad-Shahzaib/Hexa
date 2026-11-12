'use client';

import { useEffect, useRef } from 'react';
import { useAppDispatch } from '@/redux/hooks';

interface UseCmsPageSyncOptions {
  initialSections?: Record<string, any>;
  setSections: (sections: Record<string, any>) => any;
  fetchSections: () => any;
  extraRefreshers?: Array<() => any>;
}

/**
 * Keeps page-level Redux section state synchronized with SSR props,
 * fresh API data on client navigation, and browser tab focus returns.
 */
export function useCmsPageSync({
  initialSections,
  setSections,
  fetchSections,
  extraRefreshers = [],
}: UseCmsPageSyncOptions) {
  const dispatch = useAppDispatch();
  const extraRef = useRef(extraRefreshers);
  extraRef.current = extraRefreshers;

  useEffect(() => {
    const isDraftLocked = () =>
      typeof window !== 'undefined' && (window as any).__hexCmsPreviewDraftActive === true;

    if (initialSections && Object.keys(initialSections).length > 0 && !isDraftLocked()) {
      dispatch(setSections(initialSections));
    }

    if (!isDraftLocked()) {
      dispatch(fetchSections());
      for (const actionCreator of extraRef.current) {
        dispatch(actionCreator());
      }
    }
  }, [dispatch, initialSections, setSections, fetchSections]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let lastSync = 0;

    const syncOnFocus = () => {
      if ((window as any).__hexCmsPreviewDraftActive === true) return;
      if (document.visibilityState === 'hidden') return;
      const now = Date.now();
      if (now - lastSync < 2000) return;
      lastSync = now;
      dispatch(fetchSections());
      for (const actionCreator of extraRef.current) {
        dispatch(actionCreator());
      }
    };

    window.addEventListener('focus', syncOnFocus);
    document.addEventListener('visibilitychange', syncOnFocus);
    return () => {
      window.removeEventListener('focus', syncOnFocus);
      document.removeEventListener('visibilitychange', syncOnFocus);
    };
  }, [dispatch, fetchSections]);
}
