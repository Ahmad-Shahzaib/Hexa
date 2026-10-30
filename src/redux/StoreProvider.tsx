'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

export default function StoreProvider({
  children,
  initialSettings,
}: {
  children: React.ReactNode;
  initialSettings?: Record<string, any>;
}) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    const preloadedState =
      initialSettings && Object.keys(initialSettings).length > 0
        ? {
            settings: {
              settings: initialSettings,
              status: 'succeeded' as const,
              error: null,
              lastUpdated: Date.now(),
            },
          }
        : undefined;
    storeRef.current = makeStore(preloadedState);
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
