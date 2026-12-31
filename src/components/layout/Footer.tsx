'use client';

import { useTranslations } from 'next-intl';
import { ArrowUpRight, Music2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { BrandMark } from '@/components/shared/BrandMark';
import { LegalNoticeModal } from '@/components/shared/LegalNoticeModal';
import { BRAND_INFO, ROUTES, SOCIAL_LINKS } from '@/lib/constants';

export const Footer = () => {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');

  const navItems = [
    { key: 'home', href: ROUTES.home },
    { key: 'projects', href: ROUTES.projects },
    { key: 'about', href: ROUTES.about },
    { key: 'contact', href: ROUTES.contact },
    { key: 'links', href: ROUTES.links },
  ] as const;

  const connectItems = SOCIAL_LINKS.filter((item) =>
    ['linkedin', 'github-personal', 'github-university', 'youtube', 'discord'].includes(item.id),
  );

  return (
    <footer className="border-t border-line bg-surface/60 pb-24 pt-12 md:pb-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BrandMark size={28} />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
            {t('tagline')}
          </p>
          <a
            href={BRAND_INFO.musicUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#c7b8ff] transition-colors md:hover:text-brand-teal"
          >
            <Music2 className="h-3.5 w-3.5" />
            <span>
              {BRAND_INFO.musicUniverse} · {BRAND_INFO.musicAlias}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-display text-sm font-semibold text-ink-primary">
            {t('quickLinks')}
          </h4>
          <ul className="mt-3 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-secondary transition-colors md:hover:text-brand-teal"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="font-display text-sm font-semibold text-ink-primary">
            {t('connect')}
          </h4>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {connectItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-ink-secondary transition-colors md:hover:text-ink-primary"
                >
                  <span>{tContact(`linkLabels.${item.labelKey}`)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-disabled" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-line px-4 pt-6 sm:flex-row sm:items-center sm:px-6">
        <p className="font-mono text-xs text-ink-secondary">
          © {new Date().getFullYear()} {BRAND_INFO.fullName} · {t('rights')}
        </p>
        <LegalNoticeModal triggerLabel={t('privacy')} />
      </div>
    </footer>
  );
};
