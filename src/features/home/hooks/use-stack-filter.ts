'use client';

import { useMemo, useState } from 'react';
import { TECH_STACK } from '@/lib/constants';
import type { StackCategory } from '../types/stack.types';

export const STACK_FILTERS: readonly StackCategory[] = [
  'all',
  'languages',
  'frameworks',
  'databases',
  'cloud',
  'tools',
] as const;

export const useStackFilter = (initialCategory: StackCategory = 'all') => {
  const [stackFilter, setStackFilter] = useState<StackCategory>(initialCategory);

  const visibleStack = useMemo(
    () =>
      stackFilter === 'all'
        ? TECH_STACK
        : TECH_STACK.filter((item) => item.category === stackFilter),
    [stackFilter],
  );

  return {
    stackFilter,
    setStackFilter,
    visibleStack,
    filters: STACK_FILTERS,
  };
};
