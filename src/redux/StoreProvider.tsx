'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from './store';

/**
 * Client Store Provider component for Next.js App Router.
 * Official Pattern: https://redux.js.org/usage/nextjs
 * Ensures that store is created once per client component mount
 * and never leaked across server-side rendered requests.
 */
export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
