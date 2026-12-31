'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import {
  ArrowUpRight,
  Check,
  Coffee,
  Copy,
  Globe,
  Mail,
  MessageCircle,
  Music2,
} from 'lucide-react';
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { Link } from '@/i18n/navigation';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { BRAND_INFO, ROUTES, SOCIAL_LINKS } from '@/lib/constants';
import { resolveProtectedEmail } from '@/lib/utils/email';
import { cn } from '@/lib/utils/cn';

const SOCIAL_ICON_MAP: Record<string, { icon: IconType; color: string }> = {
  linkedin: { icon: FaLinkedin, color: 'text-[#71B3FF]' },
  'github-personal': { icon: FaGithub, color: 'text-ink-primary' },
  'github-university': { icon: FaGithub, color: 'text-brand-teal' },
  youtube: { icon: FaYoutube, color: 'text-[#FF5D73]' },
  instagram: { icon: FaInstagram, color: 'text-[#C7B8FF]' },
  facebook: { icon: FaFacebook, color: 'text-[#71B3FF]' },
  discord: { icon: FaDiscord, color: 'text-[#9B8CFF]' },
};

export const LinksView = () => {
  const t = useTranslations('links');
  const tContact = useTranslations('contact');
  const { status, copy } = useCopyToClipboard();

  const socialItems = SOCIAL_LINKS.filter((item) =>
    [
      'linkedin',
      'github-personal',
      'github-university',
      'youtube',
      'instagram',
      'facebook',
      'discord',
    ].includes(item.id),
  );

  const kofiLink = SOCIAL_LINKS.find((item) => item.id === 'kofi');

  const handleCopyEmail = () => {
    void copy(resolveProtectedEmail());
  };

  return (
    <div className="mesh-hero relative min-h-[82vh] pb-24 pt-8 md:pt-32">
      <div
        className="voxel-grid-bg pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-xl px-4 sm:px-6">
        {/* Profile Header Card */}
        <section className="relative overflow-hidden rounded-3xl border border-line bg-surface/90 p-6 text-center shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-brand-teal/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-brand-blue/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-brand-violet/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-brand-teal/60"
          />

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-brand-teal/40 bg-card/90 p-3 shadow-[0_0_30px_rgba(45,212,191,0.16)]">
            <Image
              src={BRAND_INFO.isotypePath}
              alt={`${BRAND_INFO.alias} mascot`}
              width={72}
              height={72}
              priority
              className="object-contain"
            />
          </div>

          <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-brand-teal">
            {t('eyebrow')}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
            {BRAND_INFO.fullName}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
            {t('tagline')}
          </p>

          {/* Direct Contact Actions */}
          <div className="mt-7 space-y-3 text-left">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
              {t('primarySection')}
            </p>

            {/* WhatsApp Primary CTA */}
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-brand-teal/55 bg-brand-teal px-4 py-3.5 text-[#0A0A0F] transition-all duration-150 md:hover:bg-[#3de0cb]"
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0F]/15">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold">
                    {t('actions.whatsapp')}
                  </span>
                  <span className="block truncate text-xs text-[#0A0A0F]/75">
                    {t('actions.whatsappSub')}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5" />
            </a>

            {/* Copy Protected Email */}
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className={cn(
                'group flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal',
                status === 'copied'
                  ? 'border-brand-teal/70 bg-brand-teal/15 text-brand-teal'
                  : 'border-line bg-card/85 text-ink-primary md:hover:border-brand-blue/55',
              )}
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-brand-teal">
                  {status === 'copied' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-semibold">
                    {status === 'copied'
                      ? t('actions.emailCopied')
                      : status === 'failed'
                        ? t('actions.emailFailed')
                        : t('actions.email')}
                  </span>
                  <span className="block truncate font-mono text-[11px] text-ink-secondary">
                    {BRAND_INFO.alias}
                  </span>
                </span>
              </span>
              {status === 'copied' ? (
                <Check className="h-4 w-4 shrink-0 text-brand-teal" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-ink-secondary md:group-hover:text-brand-teal" />
              )}
            </button>

            {/* Portfolio Website */}
            <Link
              href={ROUTES.home}
              prefetch
              className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-card/85 px-4 py-3.5 text-ink-primary transition-all duration-150 md:hover:border-brand-teal/55"
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-brand-blue">
                  <Globe className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-semibold">
                    {t('actions.portfolio')}
                  </span>
                  <span className="block truncate text-xs text-ink-secondary">
                    {t('actions.portfolioSub')}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-blue transition-transform duration-150 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Code, Socials & Community */}
          <div className="mt-7 space-y-2.5 text-left">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
              {t('socialSection')}
            </p>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {socialItems.map((link) => {
                const entry = SOCIAL_ICON_MAP[link.id];
                const Icon = entry?.icon;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line/90 bg-card/70 px-3.5 py-3 transition-colors md:hover:border-brand-blue/55"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface">
                        {Icon && <Icon className={cn('h-4 w-4', entry.color)} />}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-ink-primary">
                          {tContact(`linkLabels.${link.labelKey}`)}
                        </span>
                        <span className="block truncate font-mono text-[11px] text-ink-secondary">
                          {link.handle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-secondary transition-colors md:group-hover:text-brand-blue" />
                  </a>
                );
              })}

              {kofiLink && (
                <a
                  href={kofiLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line/90 bg-card/70 px-3.5 py-3 transition-colors md:hover:border-brand-teal/55"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-status-warning">
                      <Coffee className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink-primary">
                        {t('actions.kofi')}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-ink-secondary">
                        {kofiLink.handle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-secondary transition-colors md:group-hover:text-brand-teal" />
                </a>
              )}
            </div>
          </div>

          {/* Music Universe */}
          <div className="mt-7 space-y-2.5 text-left">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#c7b8ff]">
              {t('creativeSection')}
            </p>
            <a
              href={BRAND_INFO.musicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mesh-eurowave group flex items-center justify-between gap-3 rounded-2xl border border-brand-violet/45 bg-[#0e0b1c] px-4 py-3.5 text-ink-primary transition-all duration-150 md:hover:border-brand-violet/80"
            >
              <span className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-violet/40 bg-brand-violet/15 text-[#c7b8ff]">
                  <Music2 className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm font-semibold">
                    {t('actions.eurowave')}
                  </span>
                  <span className="block truncate text-xs text-ink-secondary">
                    {t('actions.eurowaveSub')}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#c7b8ff] transition-transform duration-150 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
