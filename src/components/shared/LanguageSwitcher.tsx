'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils/cn';
import type { AppLocale } from '@/i18n/routing';

export interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  const handleSwitch = (nextLocale: AppLocale) => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      role="group"
      aria-label={t('languageLabel')}
      className={cn(
        'inline-flex items-center rounded-lg border border-line bg-bg/80 p-0.5 font-mono text-[11px]',
        className,
      )}
    >
      {(['es', 'en'] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => handleSwitch(code)}
            aria-pressed={active}
            className={cn(
              'rounded-md px-2.5 py-1 font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              active
                ? 'bg-card text-brand-teal'
                : 'text-ink-secondary md:hover:text-ink-primary',
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
};
