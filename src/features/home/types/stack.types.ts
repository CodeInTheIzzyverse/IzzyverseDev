import type { AccentColor } from '@/types/common.types';

export type StackCategory =
  | 'all'
  | 'languages'
  | 'frameworks'
  | 'databases'
  | 'cloud'
  | 'tools';

export interface StackItem {
  id: string;
  name: string;
  category: Exclude<StackCategory, 'all'>;
  featured?: boolean;
  accent: AccentColor;
}
