'use client';

import { useTranslations } from 'next-intl';
import { FolderGit2, Home } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { ScouterRunGame } from '@/features/minigames/components/ScouterRunGame';
import { ROUTES } from '@/lib/constants';

const NotFoundPage = () => {
  const t = useTranslations('states.notFound');

  return (
    <div className="mesh-hero flex min-h-[75vh] flex-col items-center justify-center gap-8 px-4 pb-24 pt-12 text-center sm:px-6 md:pt-32">
      <div className="max-w-lg">
        <p className="font-mono text-sm font-medium text-brand-teal">{t('code')}</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {t('title')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {t('subtitle')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href={ROUTES.home}>
              <Home className="h-4 w-4" />
              <span>{t('homeCta')}</span>
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={ROUTES.projects}>
              <FolderGit2 className="h-4 w-4" />
              <span>{t('projectsCta')}</span>
            </Link>
          </Button>
        </div>
      </div>

      <ScouterRunGame
        title={t('gameTitle')}
        hint={t('gameHint')}
        startLabel={t('start')}
        restartLabel={t('restart')}
        scoreLabel={t('score')}
        bestLabel={t('best')}
        gameOverLabel={t('gameOver')}
      />
    </div>
  );
};

export default NotFoundPage;
