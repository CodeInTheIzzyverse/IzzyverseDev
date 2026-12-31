'use client';

import { useLocale, useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { EmptyState } from '@/components/shared/EmptyState';
import { cn } from '@/lib/utils/cn';
import type { Locale } from '@/types/common.types';
import { useProjectsFilter } from '../hooks/use-projects-filter';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export const ProjectsCatalogView = () => {
  const locale = useLocale() as Locale;
  const t = useTranslations('projects');
  const tHome = useTranslations('home');

  const {
    selectedProof,
    setSelectedProof,
    selectedStack,
    setSelectedStack,
    activeProject,
    setActiveProject,
    availableStacks,
    filteredProjects,
    proofOptions,
    resetFilters,
  } = useProjectsFilter();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-8 sm:px-6 md:pt-32">
      <SectionHeading
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
      />

      {/* Filter Toolbar */}
      <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <span className="text-xs font-medium text-ink-secondary whitespace-nowrap">
              {t('filterByProof')}
            </span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('filterByProof')}>
              {proofOptions.map((proof) => {
                const active = selectedProof === proof;
                return (
                  <button
                    key={proof}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedProof(proof)}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                      active
                        ? 'border-brand-teal/60 bg-brand-teal/15 text-brand-teal'
                        : 'border-line bg-card text-ink-secondary md:hover:text-ink-primary',
                    )}
                  >
                    {t(`proofFilters.${proof}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="font-mono text-xs text-ink-secondary tabular-nums">
            {t('resultsCount', { count: filteredProjects.length })}
          </span>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-start sm:gap-3">
          <span className="pt-1.5 text-xs font-medium text-ink-secondary whitespace-nowrap">
            {t('filterByStack')}
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={t('filterByStack')}>
            {availableStacks.map((tech) => {
              const active = selectedStack === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedStack(tech)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    active
                      ? 'border-brand-blue/60 bg-brand-blue/15 text-brand-blue'
                      : 'border-line bg-bg text-ink-secondary md:hover:text-ink-primary',
                  )}
                >
                  {tech === 'all' ? t('allStacks') : tech}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-8">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                statusLabel={t(`status.${project.status}`)}
                actionLabel={tHome('projectsSection.viewDetails')}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title={t('emptyTitle')}
            description={t('emptyDescription')}
            actionLabel={t('resetFilters')}
            onAction={resetFilters}
          />
        )}
      </div>

      <ProjectModal
        project={activeProject}
        locale={locale}
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      />
    </div>
  );
};
