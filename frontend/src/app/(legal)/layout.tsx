import type { ReactNode } from 'react';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import '@/styles/app.css';
import '@/features/styles/reading.css';

// Static (server-rendered) so legal text is readable without JavaScript.
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="rd-main light">{children}</main>
      <SiteFooter />
    </>
  );
}
