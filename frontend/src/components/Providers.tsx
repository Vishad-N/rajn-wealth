'use client';
import type { ReactNode } from 'react';
import { AuthProvider } from '@/features/context/AuthContext.jsx';
import { PricingProvider } from '@/features/context/PricingContext.jsx';
import { SiteLinksProvider } from '@/features/context/SiteLinksContext.jsx';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <SiteLinksProvider>
        <PricingProvider>{children}</PricingProvider>
      </SiteLinksProvider>
    </AuthProvider>
  );
}
