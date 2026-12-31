'use client';

import { useCallback, useMemo, useState } from 'react';
import { PROJECTS } from '@/lib/data/projects';
import type { ProjectItem, QuickProofType } from '../types/project.types';

export const PROOF_OPTIONS: ReadonlyArray<'all' | QuickProofType> = [
  'all',
  'demo',
  'docs',
  'api',
] as const;

export const useProjectsFilter = () => {
  const [selectedProof, setSelectedProof] = useState<'all' | QuickProofType>('all');
  const [selectedStack, setSelectedStack] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const availableStacks = useMemo(() => {
    const unique = new Set<string>();
    PROJECTS.forEach((project) => {
      project.stack.forEach((tech) => unique.add(tech));
    });
    return ['all', ...Array.from(unique)];
  }, []);

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter((project) => {
        const matchesProof =
          selectedProof === 'all' || project.proofTypes.includes(selectedProof);
        const matchesStack =
          selectedStack === 'all' || project.stack.includes(selectedStack);
        return matchesProof && matchesStack;
      }),
    [selectedProof, selectedStack],
  );

  const resetFilters = useCallback(() => {
    setSelectedProof('all');
    setSelectedStack('all');
  }, []);

  return {
    selectedProof,
    setSelectedProof,
    selectedStack,
    setSelectedStack,
    activeProject,
    setActiveProject,
    availableStacks,
    filteredProjects,
    proofOptions: PROOF_OPTIONS,
    resetFilters,
  };
};
