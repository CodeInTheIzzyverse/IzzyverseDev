'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  Compass,
  FolderGit2,
  Home,
  LayoutGrid,
  Mail,
  Music2,
  UserRound,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, usePathname } from '@/i18n/navigation';
import { BRAND_INFO, ROUTES, SOCIAL_LINKS } from '@/lib/constants';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { CopyEmailButton } from '@/components/shared/CopyEmailButton';
import { cn } from '@/lib/utils/cn';

const MOBILE_TABS = [
  { key: 'home', href: ROUTES.home, icon: Home },
  { key: 'projects', href: ROUTES.projects, icon: FolderGit2 },
  { key: 'about', href: ROUTES.about, icon: UserRound },
  { key: 'contact', href: ROUTES.contact, icon: Mail },
] as const;

export const MobileDock = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');
  const pathname = usePathname();

  const isRouteActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <div className="md:hidden">
      {/* Quick-action portal drawer (triggered by creative 2x2 voxel grid icon, never hamburger) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-[#0A0A0F]/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={tNav('menu')}
              className="fixed inset-x-3 bottom-22 z-50 rounded-2xl border border-line bg-surface p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-brand-teal" />
                  <span className="font-display text-sm font-semibold text-ink-primary">
                    {BRAND_INFO.alias}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={tNav('close')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-card text-ink-secondary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-ink-secondary">{tNav('languageLabel')}</span>
                <LanguageSwitcher />
              </div>

              <div className="mt-4">
                <CopyEmailButton
                  label={tContact('emailCard.copyButton')}
                  copiedLabel={tContact('emailCard.copiedButton')}
                  failedLabel={tContact('emailCard.copyFailed')}
                  showMailIcon
                  className="w-full justify-center"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {SOCIAL_LINKS.slice(0, 4).map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-line bg-card px-3 py-2.5 text-xs font-medium text-ink-primary active:scale-[0.98]"
                  >
                    <span className="truncate">{tContact(`linkLabels.${link.labelKey}`)}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
                  </a>
                ))}
              </div>

              <a
                href={BRAND_INFO.musicUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="mt-3 flex items-center justify-between rounded-xl border border-brand-violet/40 bg-brand-violet/12 px-3.5 py-2.5 text-xs font-medium text-ink-primary"
              >
                <span className="inline-flex items-center gap-2">
                  <Music2 className="h-3.5 w-3.5 text-brand-violet" />
                  <span>{BRAND_INFO.musicUniverse}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#c7b8ff]" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Fixed compact bottom dock (height ~62px -> well under 15% mobile sticky cap) */}
      <nav
        aria-label={tNav('mobileNavLabel')}
        className="fixed inset-x-3 bottom-3 z-50 flex items-center justify-between rounded-2xl border border-line/90 bg-surface/95 px-2 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md"
      >
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          const active = isRouteActive(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              prefetch
              onClick={() => setDrawerOpen(false)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-[46px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium transition-colors',
                active ? 'bg-card text-brand-teal' : 'text-ink-secondary',
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate whitespace-nowrap">{tNav(item.key)}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? tNav('close') : tNav('menu')}
          className={cn(
            'flex min-h-[46px] min-w-[54px] flex-col items-center justify-center gap-1 rounded-xl px-2 text-[10px] font-medium transition-colors cursor-pointer',
            drawerOpen ? 'bg-brand-violet/20 text-[#c7b8ff]' : 'text-ink-primary',
          )}
        >
          {drawerOpen ? <X className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4 text-brand-blue" />}
          <span className="whitespace-nowrap">{drawerOpen ? tNav('close') : tNav('menu')}</span>
        </button>
      </nav>
    </div>
  );
};
