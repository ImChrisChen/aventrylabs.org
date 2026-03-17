import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { I18nProvider } from '../components/I18nProvider';

export const metadata: Metadata = {
  title: 'Aventry Labs',
  description: 'Aventry Labs - AI-Powered Software Solutions',
  authors: [{ name: 'Aventry Labs' }],
  creator: 'Aventry Labs',
  publisher: 'Aventry Labs LLC',
  metadataBase: new URL('https://aventrylabs.org'),
  openGraph: {
    type: 'website',
    url: 'https://aventrylabs.org',
    siteName: 'Aventry Labs',
    title: 'Aventry Labs',
    description: 'Aventry Labs - AI-Powered Software Solutions',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Aventry Labs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@aventrylabs',
    creator: '@aventrylabs',
    title: 'Aventry Labs',
    description: 'Aventry Labs - AI-Powered Software Solutions',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="apple-touch-icon" href="/logo.svg" />
      </head>
      <body>
        <I18nProvider>
          <div id="root">{children}</div>
        </I18nProvider>
      </body>
    </html>
  );
}
