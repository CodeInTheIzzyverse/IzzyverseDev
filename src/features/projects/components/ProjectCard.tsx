'use client';

import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { Locale } from '@/types/common.types';
import type { ProjectItem } from '../types/project.types';
import { ProjectArtwork } from './ProjectArtwork';

export interface ProjectCardProps {
  project: ProjectItem;
  locale: Locale;
  statusLabel: string;
  actionLabel: string;
  onSelect: (project: ProjectItem) => void;
}

const ACCENT_RING: Record<ProjectItem['accent'], string> = {
  teal: 'md:hover:border-brand-teal/55',
  blue: 'md:hover:border-brand-blue/55',
  violet: 'md:hover:border-brand-violet/55',
};

export const ProjectCard = ({
  project,
  locale,
  statusLabel,
  actionLabel,
  onSelect,
}: ProjectCardProps) => (
  <button
    type="button"
    onClick={() => onSelect(project)}
    className={cn(
      'group flex h-full w-full flex-col rounded-2xl border border-line bg-surface p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal md:hover:-translate-y-0.5 cursor-pointer',
      ACCENT_RING[project.accent],
    )}
  >
    <ProjectArtwork
      variant={project.visualVariant}
      title={project.title[locale]}
      imagePath={project.imagePath}
    />

    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-secondary">
      <span>{project.kicker[locale]}</span>
      <span aria-hidden="true">·</span>
      <span className="font-mono tabular-nums">{project.year}</span>
      <span aria-hidden="true">·</span>
      <span className="text-brand-teal">{statusLabel}</span>
    </div>

    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink-primary">
      {project.title[locale]}
    </h3>

    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
      {project.summary[locale]}
    </p>

    <div className="mt-4 border-t border-line/80 pt-3.5 flex items-center justify-between gap-3">
      <span className="truncate font-mono text-[11px] text-ink-secondary">
        {project.stack.slice(0, 3).join(' / ')}
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-teal transition-transform duration-150 md:group-hover:translate-x-0.5">
        <span>{actionLabel}</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </div>
  </button>
);
