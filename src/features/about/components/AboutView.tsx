'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  GraduationCap,
  Music2,
} from 'lucide-react';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Button } from '@/components/ui/button';
import {
  BRAND_INFO,
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
} from '@/lib/constants';
import { cn } from '@/lib/utils/cn';
import type { AccentColor, Locale } from '@/types/common.types';
import type { CertificationItem } from '../types/about.types';
import { CertificatePdfModal } from './CertificatePdfModal';

const ACCENT_TOP: Record<AccentColor, string> = {
  teal: 'text-brand-teal',
  blue: 'text-brand-blue',
  violet: 'text-[#c7b8ff]',
};

export const AboutView = () => {
  const locale = useLocale() as Locale;
  const t = useTranslations('about');
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  return (
    <div className="flex flex-col">
      {/* Intro Bio */}
      <section className="mesh-hero border-b border-line/60 pb-14 pt-8 md:pb-20 md:pt-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-medium tracking-wide text-brand-teal">
              {t('eyebrow')}
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
              {t('title')}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t('lead')}
            </p>
            <div className="mt-6 border-t border-line pt-6">
              <h2 className="font-display text-lg font-semibold text-ink-primary">
                {t('storyTitle')}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {t('storyBody')}
              </p>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-surface/80 p-8 text-center">
              <Image
                src={BRAND_INFO.isotypePath}
                alt={`${BRAND_INFO.alias} penguin mascot with scouter`}
                width={150}
                height={150}
                className="object-contain"
              />
              <div>
                <p className="font-display text-lg font-semibold text-ink-primary">
                  {BRAND_INFO.alias}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {BRAND_INFO.role} · {BRAND_INFO.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience — KeyvanTI */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-22">
        <SectionHeading
          eyebrow={t('experienceSection.eyebrow')}
          title={t('experienceSection.title')}
          subtitle={t('experienceSection.subtitle')}
        />

        <div className="mt-10 grid grid-cols-1 gap-6">
          {EXPERIENCE_LIST.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col rounded-2xl border border-brand-violet/35 bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <p className={cn('font-mono text-xs tabular-nums', ACCENT_TOP[exp.accent])}>
                    {exp.period[locale]}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold text-ink-primary">
                      {exp.company}
                    </h3>
                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-brand-blue transition-colors md:hover:text-brand-teal"
                      >
                        <span>{t('experienceSection.visitSite')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-ink-primary/90">
                    {exp.role[locale]} · <span className="text-ink-secondary">{exp.modality[locale]}</span>
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-card">
                  <Briefcase className={cn('h-5 w-5', ACCENT_TOP[exp.accent])} />
                </div>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {exp.summary[locale]}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-line pt-5 md:grid-cols-3 md:gap-4">
                {exp.highlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-violet"
                    />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-xs text-brand-teal">
                {exp.tools.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-line/60 bg-surface/35 py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={t('educationSection.eyebrow')}
            title={t('educationSection.title')}
            subtitle={t('educationSection.subtitle')}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_LIST.map((edu) => (
              <article
                key={edu.id}
                className="flex flex-col rounded-2xl border border-line bg-surface p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className={cn('font-mono text-xs tabular-nums', ACCENT_TOP[edu.accent])}>
                      {edu.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-ink-primary">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink-primary/90">
                      {edu.program[locale]}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-card">
                    <GraduationCap className={cn('h-5 w-5', ACCENT_TOP[edu.accent])} />
                  </div>
                </div>

                <p className="mt-4 text-xs font-medium text-brand-teal">
                  {edu.stage[locale]} · {edu.statusNote[locale]}
                </p>

                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {edu.highlights.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-blue"
                      />
                      <span>{item[locale]}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications with interactive PDF viewer */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-22">
        <SectionHeading
          eyebrow={t('certificationsSection.eyebrow')}
          title={t('certificationsSection.title')}
          subtitle={t('certificationsSection.subtitle')}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_LIST.map((cert) => (
            <article
              key={cert.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors md:hover:border-brand-blue/50"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
                <span className="truncate font-mono">{cert.issuer}</span>
                <Award className={cn('h-4 w-4 shrink-0', ACCENT_TOP[cert.accent])} />
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink-primary">
                {cert.title}
              </h3>

              <p className="mt-2 text-xs text-ink-secondary">
                {cert.instructors}
                {cert.hoursLabel ? ` · ${cert.hoursLabel}` : ''}
                {cert.levelLabel ? ` · ${cert.levelLabel[locale]}` : ''}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                {cert.note[locale]}
              </p>

              <div className="mt-5 border-t border-line pt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveCert(cert)}
                  className="w-full justify-center"
                >
                  <FileText className="h-3.5 w-3.5 text-brand-teal" />
                  <span>
                    {t('certificationsSection.viewPdf')}
                    {cert.documents && cert.documents.length > 1
                      ? ` (${cert.documents.length})`
                      : ''}
                  </span>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Secondary Facet: EuroWave Nights / Late Passenger */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 md:pb-24">
        <div className="mesh-eurowave rounded-3xl border border-brand-violet/35 bg-[#0e0b1c] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs text-[#c7b8ff]">
                <Music2 className="h-3.5 w-3.5" />
                <span>{t('musicSection.eyebrow')}</span>
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                {t('musicSection.title')}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {t('musicSection.body')}
              </p>
              <p className="mt-4 font-mono text-xs text-status-warning">
                {t('musicSection.status')}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Button asChild variant="violet" size="lg">
                <a href={BRAND_INFO.musicUrl} target="_blank" rel="noopener noreferrer">
                  <span>{t('musicSection.cta')}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CertificatePdfModal
        certification={activeCert}
        locale={locale}
        open={Boolean(activeCert)}
        onOpenChange={(open) => {
          if (!open) setActiveCert(null);
        }}
      />
    </div>
  );
};
