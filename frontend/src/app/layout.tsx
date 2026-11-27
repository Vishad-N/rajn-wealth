import type { Metadata, Viewport } from 'next';
import { Anybody, Schibsted_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import Providers from '@/components/Providers';
import { SITE } from '@/config/site';
import '@/styles/base.css';
import '@/styles/chrome.css';

// Anybody's width axis drives the stretched headlines.
const anybody = Anybody({ subsets: ['latin'], axes: ['wdth'], variable: '--font-anybody', display: 'swap' });
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: plan the exit first`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: 'website', siteName: SITE.name, title: `${SITE.name}: plan the exit first`, description: SITE.description },
};

export const viewport: Viewport = { themeColor: '#f2f4fb' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${anybody.variable} ${schibsted.variable}`} data-scroll-behavior="smooth">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
