'use client';

import React from 'react';
import { usePageLoading } from '@/context/LoadingContext';
import { CustomerAuthProvider } from '@/context/CustomerAuthContext';

export default function PageContentGate({ children }: { children: React.ReactNode }) {
  const { isReady } = usePageLoading();

  return (
    <CustomerAuthProvider>
      <div
        className={`transition-opacity duration-300 ease-in-out ${
          isReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {children}
      </div>
    </CustomerAuthProvider>
  );
}

