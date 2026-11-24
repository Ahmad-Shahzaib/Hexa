'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useAppDispatch } from '@/redux/hooks';
import { NavigationFooterData, NavigationHeaderData } from '@/lib/api';
import { setSiteSettings, fetchSiteSettings } from '@/redux/pages/settings';
import { setHomeNavData } from '@/redux/pages/home/slices/homeNavSlice';
import { fetchHomeNav } from '@/redux/pages/home/thunks/homeNavThunk';
import {
  setHeaderData,
  setFooterData,
  fetchNavigationFooter,
} from '@/redux/pages/navigation';
import { fetchCategories } from '@/redux/pages/products';
import CmsPreviewBridge from '@/components/CmsPreviewBridge';

interface CmsLiveSyncProps {
  initialSettings?: Record<string, any>;
  initialNavHeader?: NavigationHeaderData | null;
  initialNavFooter?: NavigationFooterData | null;
}

/**
 * Syncs global layout settings, header/footer navigation, and categories with live CMS updates
 * across Server Component refreshes, soft <Link> navigations, and tab focus switches.
 */
export default function CmsLiveSync({
  initialSettings,
  initialNavHeader,
  initialNavFooter,
}: CmsLiveSyncProps) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const lastRefreshRef = useRef<number>(0);
  const mountedAtRef = useRef<number>(Date.now());

  // Sync updated SSR props whenever Server Layout re-renders
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).__hexCmsPreviewDraftActive) return;
    if (initialSettings && Object.keys(initialSettings).length > 0) {
      dispatch(setSiteSettings(initialSettings));
    }
  }, [dispatch, initialSettings]);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).__hexCmsPreviewDraftActive) return;
    if (initialNavHeader) {
      dispatch(setHomeNavData(initialNavHeader));
      dispatch(setHeaderData(initialNavHeader));
    }
  }, [dispatch, initialNavHeader]);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).__hexCmsPreviewDraftActive) return;
    if (initialNavFooter) {
      dispatch(setFooterData(initialNavFooter));
    }
  }, [dispatch, initialNavFooter]);

  // Refresh global CMS state on route navigation ONLY when initial data is absent, and on tab focus
  useEffect(() => {
    const refreshGlobalCms = () => {
      if (typeof window !== 'undefined' && (window as any).__hexCmsPreviewDraftActive) return;
      const now = Date.now();
      if (now - lastRefreshRef.current < 5000) return;
      // Server-rendered data is already fresh: skip focus/visibility refreshes while the page is still loading.
      if (initialSettings && Object.keys(initialSettings).length > 0 && now - mountedAtRef.current < 4000) return;
      lastRefreshRef.current = now;

      dispatch(fetchSiteSettings());
      dispatch(fetchHomeNav());
      dispatch(fetchNavigationFooter());
      dispatch(fetchCategories());
    };

    if (!initialSettings || Object.keys(initialSettings).length === 0) {
      refreshGlobalCms();
    }

    const handleVisibilityOrFocus = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        return;
      }
      refreshGlobalCms();
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [dispatch, pathname]);

  return <CmsPreviewBridge />;
}
