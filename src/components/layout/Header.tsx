'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { BrandMark } from '@/components/shared/BrandMark';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils/cn';

const NAV_ITEMS = [
  { key: 'home', href: ROUTES.home },
  { key: 'projects', href: ROUTES.projects },
  { key: 'about', href: ROUTES.about },
  { key: 'contact', href: ROUTES.contact },
] as const;

export const Header = () => {
  const t = useTranslations('nav');
  const pathname = usePathname();

  const isRouteActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-xl focus:bg-brand-teal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0A0A0F]"
      >
        {t('skipToContent')}
      </a>

      {/* Mobile compact brand bar */}
      <div className="flex items-center justify-between px-4 pt-4 md:hidden">
        <Link
          href={ROUTES.home}
          prefetch
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal rounded-xl"
        >
          <BrandMark size={26} />
        </Link>
        <LanguageSwitcher />
      </div>

      {/* Desktop floating command island */}
      <header className="pointer-events-none fixed inset-x-0 top-5 z-40 hidden justify-center px-4 md:flex">
        <nav
          aria-label={t('mobileNavLabel')}
          className="pointer-events-auto flex items-center gap-6 rounded-2xl border border-line/90 bg-surface/92 px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md lg:gap-8 lg:px-4"
        >
          {/* Zone 1: Brand mark */}
          <Link
            href={ROUTES.home}
            prefetch
            className="rounded-xl px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal whitespace-nowrap shrink-0"
          >
            <BrandMark size={26} />
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <div className="flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  prefetch
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal',
                    active
                      ? 'bg-card text-brand-teal'
                      : 'text-ink-secondary md:hover:text-ink-primary',
                  )}
                >
                  {t(item.key)}
                </Link>
              );
            })}
          </div>

          {/* Zone 3: Language switch + primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />
            <Button asChild size="sm">
              <Link href={ROUTES.contact} prefetch>
                {t('cta')}
              </Link>
            </Button>
          </div>
        </nav>
      </header>
    </>
  );
};
