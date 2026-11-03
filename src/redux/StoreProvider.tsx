'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

export default function StoreProvider({
  children,
  initialSettings,
  initialNavHeader,
  initialNavFooter,
}: {
  children: React.ReactNode;
  initialSettings?: Record<string, any>;
  initialNavHeader?: any;
  initialNavFooter?: any;
}) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    const preloadedState: Record<string, any> = {};

    if (initialSettings && Object.keys(initialSettings).length > 0) {
      preloadedState.settings = {
        settings: initialSettings,
        status: 'succeeded' as const,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    if (initialNavHeader) {
      preloadedState.homeNav = {
        data: initialNavHeader,
        status: 'succeeded' as const,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    if (initialNavFooter) {
      preloadedState.navigation = {
        footer: initialNavFooter,
        status: 'succeeded' as const,
        error: null,
        lastUpdated: Date.now(),
      };
    }

    storeRef.current = makeStore(Object.keys(preloadedState).length > 0 ? preloadedState : undefined);
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
