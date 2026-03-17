'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useTransition } from 'react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (newLocale: string) => {
    const params = new URLSearchParams();
    if (newLocale !== 'en') {
      params.set('lang', newLocale);
    }
    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname);
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-white/60" />
      <select
        value={locale}
        onChange={(e) => switchLocale(e.target.value)}
        disabled={isPending}
        className="bg-transparent text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer focus:outline-none"
        style={{ backgroundColor: 'transparent' }}
      >
        <option value="en" className="bg-black text-white">English</option>
        <option value="zh" className="bg-black text-white">中文</option>
      </select>
    </div>
  );
}
