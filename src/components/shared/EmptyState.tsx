import { Box } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-16 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-card text-brand-blue">
      <Box className="h-5 w-5" />
    </div>
    <h3 className="font-display text-lg font-semibold text-ink-primary">{title}</h3>
    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
      {description}
    </p>
    {actionLabel && onAction && (
      <Button variant="secondary" size="sm" onClick={onAction} className="mt-6">
        {actionLabel}
      </Button>
    )}
  </div>
);
