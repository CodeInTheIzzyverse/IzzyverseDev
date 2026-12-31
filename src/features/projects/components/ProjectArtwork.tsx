'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';
import type { ProjectVisualVariant } from '../types/project.types';

export interface ProjectArtworkProps {
  variant: ProjectVisualVariant;
  title: string;
  imagePath?: string;
  className?: string;
}

export const ProjectArtwork = ({
  variant,
  title,
  imagePath,
  className,
}: ProjectArtworkProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (imagePath && !imageFailed) {
    return (
      <div
        className={cn(
          'relative h-44 w-full overflow-hidden rounded-xl border border-line/70 bg-[#0d151d]',
          className,
        )}
      >
        <Image
          src={imagePath}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setImageFailed(true)}
          className="object-cover object-top transition-transform duration-300 md:group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/40 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (variant === 'lectuaria') {
    return (
      <div
        aria-label={title}
        className={cn(
          'relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-line/70 bg-[#0d151d] p-5',
          className,
        )}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 60% at 20% 25%, rgba(45, 212, 191, 0.22), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 80%, rgba(113, 179, 255, 0.18), transparent 65%)',
          }}
        />
        <div className="relative flex items-end gap-2.5">
          <div className="h-24 w-7 rounded-sm border border-brand-teal/40 bg-brand-teal/15" />
          <div className="flex h-28 w-20 flex-col justify-between rounded-md border border-brand-blue/40 bg-surface/95 p-2.5 shadow-lg">
            <div className="h-1.5 w-10 rounded-sm bg-brand-teal/80" />
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-sm bg-line" />
              <div className="h-1.5 w-4/5 rounded-sm bg-line" />
              <div className="h-1.5 w-2/3 rounded-sm bg-brand-blue/50" />
            </div>
            <span className="font-mono text-[9px] text-brand-teal">HATEOAS</span>
          </div>
          <div className="h-20 w-7 rounded-sm border border-brand-violet/40 bg-brand-violet/15" />
          <div className="hidden h-24 w-14 flex-col justify-end rounded-md border border-line bg-card/90 p-2 sm:flex">
            <span className="font-mono text-[8px] text-ink-secondary">REST</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'booking') {
    return (
      <div
        aria-label={title}
        className={cn(
          'relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-line/70 bg-[#0d1420] p-5',
          className,
        )}
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 60% at 75% 20%, rgba(113, 179, 255, 0.24), transparent 65%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(119, 84, 245, 0.2), transparent 65%)',
          }}
        />
        <div className="relative grid w-full max-w-[260px] grid-cols-3 gap-2">
          {['Auth', 'Catalog', 'Slots'].map((label, idx) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-line bg-surface/95 py-3"
            >
              <div
                className={cn(
                  'h-3 w-3 rounded-[3px]',
                  idx === 0
                    ? 'bg-brand-teal'
                    : idx === 1
                      ? 'bg-brand-blue'
                      : 'bg-brand-violet',
                )}
              />
              <span className="font-mono text-[9px] text-ink-secondary">{label}</span>
            </div>
          ))}
          <div className="col-span-3 flex items-center justify-between rounded-lg border border-brand-blue/35 bg-card/90 px-3 py-2">
            <span className="font-mono text-[10px] text-ink-primary">Spring Boot</span>
            <span className="font-mono text-[9px] text-brand-blue">Docker · K8s</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'armoniq') {
    return (
      <div
        aria-label={title}
        className={cn(
          'relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-line/70 bg-[#12101f] p-5',
          className,
        )}
      >
        <div
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 60% at 20% 75%, rgba(119, 84, 245, 0.28), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 22%, rgba(45, 212, 191, 0.16), transparent 65%)',
          }}
        />
        <div className="relative flex w-full max-w-[260px] flex-col gap-3 rounded-xl border border-brand-violet/35 bg-surface/95 p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-semibold text-ink-primary">
              Armoniq
            </span>
            <span className="font-mono text-[9px] text-[#c7b8ff]">3 repos</span>
          </div>
          <div className="flex h-12 items-end justify-between gap-1.5 px-1">
            {[42, 76, 58, 92, 64, 48, 84, 52, 70, 38].map((h, idx) => (
              <div
                key={idx}
                className={cn(
                  'w-full rounded-xs',
                  idx % 3 === 0
                    ? 'bg-brand-violet/80'
                    : idx % 3 === 1
                      ? 'bg-brand-blue/80'
                      : 'bg-brand-teal/80',
                )}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-ink-secondary">
            <span>Storefront</span>
            <span>Admin</span>
            <span>NestJS API</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={title}
      className={cn(
        'relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-brand-violet/35 bg-[#0c0a18] p-5',
        className,
      )}
    >
      <div className="mesh-eurowave absolute inset-0" />
      <div className="relative flex flex-col items-center gap-3">
        <div className="h-14 w-14 rounded-full bg-gradient-to-b from-[#FFC857] via-[#FF5D73] to-[#7754F5] shadow-[0_0_32px_rgba(119,84,245,0.45)]" />
        <div className="grid grid-cols-7 gap-1">
          {[3, 5, 7, 5, 6, 4, 3].map((bars, i) => (
            <div key={i} className="flex h-5 items-end">
              <div
                className="w-2.5 rounded-[1px] bg-brand-teal/85"
                style={{ height: `${bars * 13}%` }}
              />
            </div>
          ))}
        </div>
        <span className="font-mono text-[10px] tracking-widest text-[#c7b8ff]">
          Late Passenger
        </span>
      </div>
    </div>
  );
};
