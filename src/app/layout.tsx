import type { Metadata } from 'next';
import { ReactNode } from 'react';
import { I18nProvider } from '../components/I18nProvider';

export const metadata: Metadata = {
  title: '广州查脉科技有限公司 | ChatMax Tech',
  description: '广州查脉科技有限公司（ChatMax Tech）—— 打造精致的 AI 与 SaaS 产品，将创意转化为优雅、高性能的解决方案。',
  authors: [{ name: 'ChatMax Tech' }],
  creator: 'ChatMax Tech',
  publisher: '广州查脉科技有限公司',
  metadataBase: new URL('https://chatmax.tech'),
  openGraph: {
    type: 'website',
    url: 'https://chatmax.tech',
    siteName: 'ChatMax Tech',
    title: '广州查脉科技有限公司 | ChatMax Tech',
    description: '广州查脉科技有限公司（ChatMax Tech）—— 打造精致的 AI 与 SaaS 产品，将创意转化为优雅、高性能的解决方案。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ChatMax Tech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@chatmaxtech',
    creator: '@chatmaxtech',
    title: '广州查脉科技有限公司 | ChatMax Tech',
    description: '广州查脉科技有限公司（ChatMax Tech）—— 打造精致的 AI 与 SaaS 产品，将创意转化为优雅、高性能的解决方案。',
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
    <html lang="zh-CN" suppressHydrationWarning>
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
