import type { AccentColor, LocalizedText } from '@/types/common.types';

export type QuickProofType = 'demo' | 'docs' | 'api';

export type ProjectStatus = 'shipped' | 'active' | 'building' | 'paused';

export type ProjectVisualVariant = 'lectuaria' | 'booking' | 'armoniq' | 'eurowave';

export interface RepoLink {
  id: string;
  label: LocalizedText;
  href: string;
  kind: 'frontend' | 'backend' | 'admin' | 'storefront' | 'api' | 'profile';
}

export interface ProjectItem {
  id: string;
  slug: string;
  featured: boolean;
  status: ProjectStatus;
  year: string;
  title: LocalizedText;
  kicker: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  architectureHighlights: LocalizedText[];
  deploymentNote?: LocalizedText;
  stack: string[];
  proofTypes: QuickProofType[];
  imagePath?: string;
  liveUrl?: string;
  adminUrl?: string;
  accent: AccentColor;
  visualVariant: ProjectVisualVariant;
  serviceLinks?: RepoLink[];
  repos: RepoLink[];
}
