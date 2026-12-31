import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const alertVariants = cva(
  'relative w-full rounded-xl border p-4 text-sm flex items-start gap-3',
  {
    variants: {
      variant: {
        default: 'bg-surface border-line text-ink-primary',
        success: 'bg-brand-teal/10 border-brand-teal/35 text-ink-primary',
        info: 'bg-brand-blue/10 border-brand-blue/35 text-ink-primary',
        warning: 'bg-status-warning/10 border-status-warning/35 text-ink-primary',
        error: 'bg-status-error/10 border-status-error/35 text-ink-primary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  ),
);
Alert.displayName = 'Alert';

export const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn('font-display font-semibold leading-none tracking-tight mb-1', className)}
    {...props}
  />
));
AlertTitle.displayName = 'AlertTitle';

export const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm leading-relaxed text-ink-secondary', className)}
    {...props}
  />
));
AlertDescription.displayName = 'AlertDescription';
