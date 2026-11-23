'use client';

import React from 'react';
import { CustomerAuthProvider } from '@/context/CustomerAuthContext';

export default function PageContentGate({ children }: { children: React.ReactNode }) {
  return (
    <CustomerAuthProvider>
      <div className="w-full">
        {children}
      </div>
    </CustomerAuthProvider>
  );
}
