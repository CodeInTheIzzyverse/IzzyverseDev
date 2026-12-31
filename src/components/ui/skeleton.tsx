import * as React from 'react';
import { cn } from '@/lib/utils/cn';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton = ({ className, ...props }: SkeletonProps) => (
  <div
    className={cn('skeleton-shimmer rounded-xl border border-line/40', className)}
    aria-hidden="true"
    {...props}
  />
);
