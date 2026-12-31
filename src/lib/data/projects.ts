import projectsJson from '@/data/projects.json';
import type { ProjectItem } from '@/features/projects/types/project.types';

export const PROJECTS: readonly ProjectItem[] = projectsJson as ProjectItem[];

export const getFeaturedProjects = (limit = 4): ProjectItem[] =>
  PROJECTS.filter((project) => project.featured).slice(0, limit);

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  PROJECTS.find((project) => project.slug === slug);
