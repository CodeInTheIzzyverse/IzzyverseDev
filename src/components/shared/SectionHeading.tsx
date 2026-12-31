import { cn } from '@/lib/utils/cn';

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      'max-w-2xl',
      align === 'center' && 'mx-auto text-center',
      className,
    )}
  >
    <p className="font-mono text-xs font-medium tracking-wide text-brand-teal">
      {eyebrow}
    </p>
    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl lg:text-4xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
        {subtitle}
      </p>
    )}
  </div>
);
