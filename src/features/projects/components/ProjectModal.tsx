'use client';

import { ArrowUpRight, Clock, ExternalLink, Layers, Server } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/types/common.types';
import type { ProjectItem } from '../types/project.types';
import { ProjectArtwork } from './ProjectArtwork';

export interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProjectModal = ({
  project,
  locale,
  open,
  onOpenChange,
}: ProjectModalProps) => {
  const t = useTranslations('projects');

  if (!project) return null;

  const statusVariant =
    project.status === 'shipped'
      ? 'success'
      : project.status === 'active'
        ? 'info'
        : project.status === 'paused'
          ? 'warning'
          : 'violet';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t('modal.close')} className="max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex items-center gap-2.5 text-xs text-ink-secondary">
            <Badge variant={statusVariant}>{t(`status.${project.status}`)}</Badge>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>
          <DialogTitle>{project.title[locale]}</DialogTitle>
          <DialogDescription>{project.kicker[locale]}</DialogDescription>
        </DialogHeader>

        <ProjectArtwork
          variant={project.visualVariant}
          title={project.title[locale]}
          imagePath={project.imagePath}
          className="h-44 sm:h-56"
        />

        <div className="space-y-5">
          <div>
            <h4 className="font-display text-sm font-semibold text-ink-primary">
              {t('modal.overview')}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              {project.description[locale]}
            </p>
          </div>

          <div>
            <h4 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink-primary">
              <Layers className="h-4 w-4 text-brand-teal" />
              <span>{t('modal.architecture')}</span>
            </h4>
            <ul className="mt-2 space-y-2">
              {project.architectureHighlights.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-brand-teal"
                  />
                  <span>{item[locale]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-ink-primary">
              {t('modal.stack')}
            </h4>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-brand-blue">
              {project.stack.join(' · ')}
            </p>
          </div>

          {project.deploymentNote && (
            <div className="flex items-start gap-3 rounded-xl border border-status-warning/35 bg-status-warning/10 p-3.5 text-xs leading-relaxed text-ink-primary/90">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-status-warning" />
              <p>{project.deploymentNote[locale]}</p>
            </div>
          )}

          <div className="border-t border-line pt-4">
            <h4 className="inline-flex items-center gap-2 font-display text-sm font-semibold text-ink-primary">
              <Server className="h-4 w-4 text-brand-violet" />
              <span>{t('modal.links')}</span>
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.liveUrl && (
                <Button asChild size="sm">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t('modal.liveDemo')}</span>
                  </a>
                </Button>
              )}
              {project.adminUrl && (
                <Button asChild variant="violet" size="sm">
                  <a href={project.adminUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t('modal.adminPanel')}</span>
                  </a>
                </Button>
              )}
              {project.serviceLinks?.map((service) => (
                <Button key={service.id} asChild variant="outline" size="sm">
                  <a href={service.href} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5 text-brand-blue" />
                    <span>{service.label[locale]}</span>
                  </a>
                </Button>
              ))}
              {project.repos
                .filter((repo) => repo.href !== project.liveUrl && repo.href !== project.adminUrl)
                .map((repo) => (
                  <Button key={repo.id} asChild variant="secondary" size="sm">
                    <a href={repo.href} target="_blank" rel="noopener noreferrer">
                      <span>{repo.label[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                ))}
            </div>
            <p className="mt-3 text-xs text-ink-secondary">{t('modal.repoNote')}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
