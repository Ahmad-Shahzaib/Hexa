'use client';

import React from 'react';
import { usePageLoading } from '@/context/LoadingContext';

export default function PageContentGate({ children }: { children: React.ReactNode }) {
  const { isReady } = usePageLoading();

  return (
    <div
      className={`transition-opacity duration-300 ease-in-out ${
        isReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {children}
    </div>
  );
}
