'use client';

import { NextIntlClientProvider } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import en from '../messages/en.json';
import zh from '../messages/zh.json';

const messages = { en, zh } as const;
type Locale = keyof typeof messages;

function I18nProviderInner({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang');
  const locale: Locale = lang === 'en' ? 'en' : 'zh';

  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      {children}
    </NextIntlClientProvider>
  );
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <I18nProviderInner>{children}</I18nProviderInner>
    </Suspense>
  );
}
