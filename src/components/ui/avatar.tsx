import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils/cn';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt: string;
  fallback: string;
}

export const Avatar = ({ src, alt, fallback, className, ...props }: AvatarProps) => (
  <div
    className={cn(
      'relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-card',
      className,
    )}
    {...props}
  >
    {src ? (
      <Image
        src={src}
        alt={alt}
        fill
        sizes="40px"
        referrerPolicy="no-referrer"
        className="object-contain p-1"
      />
    ) : (
      <span className="font-display text-sm font-semibold text-ink-primary">{fallback}</span>
    )}
  </div>
);
