'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Home, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { BugSquasherGame } from '@/features/minigames/components/BugSquasherGame';
import { ROUTES } from '@/lib/constants';

export interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  const t = useTranslations('states.error');

  useEffect(() => {
    // Log silently for developer diagnostics without cluttering the UI
    console.error(error);
  }, [error]);

  return (
    <div className="mesh-hero flex min-h-[75vh] flex-col items-center justify-center gap-8 px-4 pb-24 pt-12 text-center sm:px-6 md:pt-32">
      <div className="max-w-lg">
        <p className="font-mono text-sm font-medium text-status-error">{t('code')}</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {t('subtitle')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={() => reset()}>
            <RotateCcw className="h-4 w-4" />
            <span>{t('retry')}</span>
          </Button>
          <Button asChild variant="secondary">
            <Link href={ROUTES.home}>
              <Home className="h-4 w-4" />
              <span>{t('homeCta')}</span>
            </Link>
          </Button>
        </div>
      </div>

      <BugSquasherGame
        title={t('gameTitle')}
        hint={t('gameHint')}
        startLabel={t('start')}
        restartLabel={t('restart')}
        scoreLabel={t('score')}
        timeLabel={t('timeLeft')}
        bestLabel={t('best')}
        doneLabel={t('done')}
      />
    </div>
  );
};

export default ErrorPage;
