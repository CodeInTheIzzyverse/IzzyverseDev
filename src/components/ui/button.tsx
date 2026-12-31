import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-45 cursor-pointer select-none',
  {
    variants: {
      variant: {
        default:
          'bg-brand-teal text-[#0A0A0F] font-semibold md:hover:bg-[#52e3d0] active:scale-[0.98]',
        secondary:
          'bg-card text-ink-primary border border-line md:hover:border-brand-blue/60 md:hover:bg-[#1f2c3a] active:scale-[0.98]',
        violet:
          'bg-brand-violet text-ink-primary font-semibold md:hover:bg-[#8a6cf8] active:scale-[0.98]',
        ghost:
          'text-ink-secondary md:hover:text-ink-primary md:hover:bg-card/80',
        outline:
          'border border-line text-ink-primary bg-transparent md:hover:border-brand-teal/60 md:hover:text-brand-teal',
      },
      size: {
        default: 'h-11 px-5 py-2.5 text-sm',
        sm: 'h-9 px-3.5 py-2 text-xs',
        lg: 'h-12 px-7 py-3 text-sm sm:text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
