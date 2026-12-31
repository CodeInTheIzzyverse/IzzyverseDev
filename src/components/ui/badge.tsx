import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

// Reserved strictly for interactive toggles or genuine state labels inside dialogs/forms.
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-card text-ink-primary border border-line',
        success: 'bg-brand-teal/12 text-brand-teal border border-brand-teal/30',
        info: 'bg-brand-blue/12 text-brand-blue border border-brand-blue/30',
        violet: 'bg-brand-violet/15 text-[#c7b8ff] border border-brand-violet/35',
        warning: 'bg-status-warning/12 text-status-warning border border-status-warning/30',
        error: 'bg-status-error/12 text-status-error border border-status-error/30',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = ({ className, variant, ...props }: BadgeProps) => (
  <span className={cn(badgeVariants({ variant }), className)} {...props} />
);
