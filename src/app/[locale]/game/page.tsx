import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FolderGit2, Home } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { ScouterRunGame } from '@/features/minigames/components/ScouterRunGame';
import { BRAND_INFO, ROUTES } from '@/lib/constants';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: t('gameTitle'),
    description: t('gameDescription'),
    alternates: {
      canonical: `/${locale}/game`,
      languages: { es: '/es/game', en: '/en/game' },
    },
    openGraph: {
      title: t('gameTitle'),
      description: t('gameDescription'),
      url: `${BRAND_INFO.siteUrl}/${locale}/game`,
    },
  };
};

const GamePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const tGame = await getTranslations({ locale, namespace: 'game' });
  const tRun = await getTranslations({ locale, namespace: 'states.notFound' });

  return (
    <div className="mesh-hero flex min-h-[75vh] flex-col items-center justify-center gap-8 px-4 pb-24 pt-12 text-center sm:px-6 md:pt-32">
      <div className="max-w-xl">
        <p className="font-mono text-xs font-medium tracking-wide text-brand-teal">
          {tGame('eyebrow')}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
          {tGame('title')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {tGame('subtitle')}
        </p>
      </div>

      <ScouterRunGame
        title={tRun('gameTitle')}
        hint={tRun('gameHint')}
        startLabel={tRun('start')}
        restartLabel={tRun('restart')}
        scoreLabel={tRun('score')}
        bestLabel={tRun('best')}
        gameOverLabel={tRun('gameOver')}
      />

      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild variant="secondary">
          <Link href={ROUTES.home}>
            <Home className="h-4 w-4" />
            <span>{tGame('homeCta')}</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={ROUTES.projects}>
            <FolderGit2 className="h-4 w-4" />
            <span>{tGame('projectsCta')}</span>
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default GamePage;
