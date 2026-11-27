import type { ReactNode } from 'react';
import ClientOnly from '@/components/ClientOnly';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import '@/styles/app.css';
import '@/features/styles/reading.css';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="rd-main light">
        <ClientOnly>{children}</ClientOnly>
      </main>
      <SiteFooter />
    </>
  );
}
