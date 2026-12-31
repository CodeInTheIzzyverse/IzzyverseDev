import Image from 'next/image';
import { BRAND_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils/cn';

export interface BrandMarkProps {
  showLabel?: boolean;
  size?: number;
  className?: string;
}

export const BrandMark = ({
  showLabel = true,
  size = 30,
  className,
}: BrandMarkProps) => (
  <span className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
    <span
      className="relative flex items-center justify-center rounded-lg bg-card/80 p-0.5 shrink-0"
      style={{ width: size + 4, height: size + 4 }}
    >
      <Image
        src={BRAND_INFO.isotypePath}
        alt={`${BRAND_INFO.alias} penguin mascot with scouter`}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        priority
        className="object-contain"
      />
    </span>
    {showLabel && (
      <span className="font-display text-base font-bold tracking-tight text-ink-primary whitespace-nowrap shrink-0">
        {BRAND_INFO.alias}
      </span>
    )}
  </span>
);
