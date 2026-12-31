'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, Gamepad2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { CopyEmailButton } from '@/components/shared/CopyEmailButton';
import { Button } from '@/components/ui/button';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { ProjectModal } from '@/features/projects/components/ProjectModal';
import type { ProjectItem } from '@/features/projects/types/project.types';
import { BRAND_INFO, ROUTES } from '@/lib/constants';
import { getFeaturedProjects } from '@/lib/data/projects';
import { cn } from '@/lib/utils/cn';
import type { Locale } from '@/types/common.types';
import { useStackFilter } from '../hooks/use-stack-filter';
import { TechLogo } from './TechLogo';

const VoxelPenguinCanvas = dynamic(
  () =>
    import('@/features/voxel-avatar/components/VoxelPenguinCanvas').then(
      (mod) => mod.VoxelPenguinCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-[340px] w-full flex-col items-center justify-center rounded-3xl border border-line/80 bg-surface/60 sm:h-[420px] lg:h-[460px]">
        <Image
          src={BRAND_INFO.isotypePath}
          alt={BRAND_INFO.alias}
          width={150}
          height={150}
          priority
          className="object-contain opacity-85"
        />
      </div>
    ),
  },
);

const FEATURED_PROJECTS = getFeaturedProjects(4);

export const HomeView = () => {
  const locale = useLocale() as Locale;
  const tHome = useTranslations('home');
  const tProjects = useTranslations('projects');
  const tContact = useTranslations('contact');

  const { stackFilter, setStackFilter, visibleStack, filters } = useStackFilter('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="flex flex-col">
      {/* HERO — Concise Full-Stack pitch + 3D voxel penguin avatar */}
      <section className="mesh-hero relative border-b border-line/60 pb-14 pt-8 md:pb-20 md:pt-32">
        <div
          className="voxel-grid-bg pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left typographic pitch */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-brand-teal sm:text-sm">
                {tHome('kicker')}
              </p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
                {tHome('headline')}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {tHome('subheading')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href={ROUTES.projects} prefetch>
                    <span>{tHome('primaryCta')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href={ROUTES.contact} prefetch>
                    {tHome('secondaryCta')}
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href={ROUTES.game} prefetch>
                    <Gamepad2 className="h-4 w-4 text-[#c7b8ff]" />
                    <span>{tHome('playGameCta')}</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right interactive 3D voxel penguin */}
            <div className="lg:col-span-5">
              <VoxelPenguinCanvas
                hintDesktop={tHome('avatarHintDesktop')}
                hintMobile={tHome('avatarHintMobile')}
                resetLabel={tHome('avatarReset')}
              />
            </div>
          </div>

          {/* Full-width concise proof metrics row below the split */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-4 lg:mt-14">
            {[
              {
                value: tHome('metrics.stackValue'),
                label: tHome('metrics.stackLabel'),
                accent: 'text-brand-teal',
              },
              {
                value: tHome('metrics.projectsValue'),
                label: tHome('metrics.projectsLabel'),
                accent: 'text-brand-blue',
              },
              {
                value: tHome('metrics.certsValue'),
                label: tHome('metrics.certsLabel'),
                accent: 'text-[#c7b8ff]',
              },
              {
                value: tHome('metrics.semesterValue'),
                label: tHome('metrics.semesterLabel'),
                accent: 'text-ink-primary',
              },
            ].map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <span
                  className={cn(
                    'font-display text-2xl font-bold tabular-nums sm:text-3xl',
                    metric.accent,
                  )}
                >
                  {metric.value}
                </span>
                <span className="text-xs text-ink-secondary sm:text-sm">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILTERABLE STACK — Unboxed chips + tool logos */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-22">
        <SectionHeading
          eyebrow={tHome('stackSection.eyebrow')}
          title={tHome('stackSection.title')}
          subtitle={tHome('stackSection.subtitle')}
        />

        <div
          role="tablist"
          aria-label={tHome('stackSection.title')}
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {filters.map((category) => {
            const active = stackFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStackFilter(category)}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal',
                  active
                    ? 'border-brand-teal bg-brand-teal/15 text-brand-teal'
                    : 'border-line bg-surface/70 text-ink-secondary md:hover:border-brand-blue/50 md:hover:text-ink-primary',
                )}
              >
                {tHome(`stackSection.filters.${category}`)}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleStack.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors md:hover:border-brand-blue/45"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card">
                <TechLogo id={item.id} className="h-4 w-4" />
              </span>
              <span className="truncate font-display text-sm font-semibold text-ink-primary">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-t border-line/60 bg-surface/35 py-16 md:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={tHome('projectsSection.eyebrow')}
              title={tHome('projectsSection.title')}
              subtitle={tHome('projectsSection.subtitle')}
            />
            <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
              <Link href={ROUTES.projects} prefetch>
                <span>{tHome('projectsSection.viewAll')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                statusLabel={tProjects(`status.${project.status}`)}
                actionLabel={tHome('projectsSection.viewDetails')}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mesh-cta rounded-3xl border border-line bg-surface p-8 text-center sm:p-12 lg:p-16">
          <p className="font-mono text-xs font-medium tracking-wide text-brand-teal">
            {tHome('ctaSection.eyebrow')}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            {tHome('ctaSection.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {tHome('ctaSection.subtitle')}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={ROUTES.contact} prefetch>
                <span>{tHome('ctaSection.primaryButton')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <CopyEmailButton
              label={tHome('ctaSection.secondaryButton')}
              copiedLabel={tContact('emailCard.copiedButton')}
              failedLabel={tContact('emailCard.copyFailed')}
              variant="secondary"
              size="lg"
              showMailIcon
            />
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        locale={locale}
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </div>
  );
};
