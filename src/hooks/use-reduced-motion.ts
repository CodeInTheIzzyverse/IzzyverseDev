'use client';

import { useMediaQuery } from './use-media-query';

export const useReducedMotionPreference = (): boolean =>
  useMediaQuery('(prefers-reduced-motion: reduce)');
