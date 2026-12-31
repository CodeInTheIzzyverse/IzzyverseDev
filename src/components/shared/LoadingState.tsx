'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils/cn';

const BLOCK_COLORS = [
  'bg-brand-teal',
  'bg-brand-blue',
  'bg-brand-violet',
  'bg-status-warning',
];

export const LoadingState = () => {
  const t = useTranslations('states');
  const [activeBlocks, setActiveBlocks] = useState<number[]>([0, 0, 0, 0, 0, 0]);
  const [clicks, setClicks] = useState<number>(0);

  const toggleBlock = (index: number) => {
    setActiveBlocks((prev) =>
      prev.map((val, i) => (i === index ? (val + 1) % BLOCK_COLORS.length : val)),
    );
    setClicks((prev) => prev + 1);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-28 pt-24 sm:px-6 lg:pt-32">
      {/* Header skeleton matching hero split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <Skeleton className="h-4 w-52" />
          <Skeleton className="h-12 w-full max-w-xl" />
          <Skeleton className="h-12 w-4/5 max-w-lg" />
          <Skeleton className="h-5 w-full max-w-md" />
          <div className="mt-2 flex gap-3">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-11 w-32" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <Skeleton className="h-[320px] w-full rounded-2xl sm:h-[380px]" />
        </div>
      </div>

      {/* Cards skeleton row */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5"
          >
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>

      {/* Playful interactive voxel fidget strip while loading */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink-primary">
            {t('loadingLabel')}
          </p>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {clicks > 0 ? t('loadingClicks', { count: clicks }) : t('loadingTip')}
          </p>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label={t('loadingTip')}>
          {activeBlocks.map((colorIdx, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleBlock(idx)}
              aria-label={`Voxel block ${idx + 1}`}
              className={cn(
                'h-8 w-8 rounded-md border border-white/15 transition-transform duration-150 active:scale-90 md:hover:-translate-y-0.5 cursor-pointer',
                BLOCK_COLORS[colorIdx],
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
