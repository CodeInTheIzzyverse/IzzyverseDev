'use client';

import { Check, Copy, Mail } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { resolveProtectedEmail } from '@/lib/utils/email';

export interface CopyEmailButtonProps {
  label: string;
  copiedLabel: string;
  failedLabel?: string;
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  className?: string;
  showMailIcon?: boolean;
}

export const CopyEmailButton = ({
  label,
  copiedLabel,
  failedLabel = 'Failed',
  variant = 'secondary',
  size = 'default',
  className,
  showMailIcon = false,
}: CopyEmailButtonProps) => {
  const { status, copy } = useCopyToClipboard();

  const handleCopy = () => {
    void copy(resolveProtectedEmail());
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleCopy}
      className={className}
      aria-live="polite"
    >
      {status === 'copied' ? (
        <Check className="h-4 w-4 text-brand-teal" />
      ) : showMailIcon ? (
        <Mail className="h-4 w-4" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      <span>
        {status === 'copied'
          ? copiedLabel
          : status === 'failed'
            ? failedLabel
            : label}
      </span>
    </Button>
  );
};
