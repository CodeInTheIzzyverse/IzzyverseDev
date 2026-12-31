import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LinksView } from '@/features/links/components/LinksView';
import { BRAND_INFO } from '@/lib/constants';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('linksTitle'),
    description: t('linksDescription'),
    alternates: {
      canonical: `/${locale}/links`,
      languages: { es: '/es/links', en: '/en/links' },
    },
    openGraph: {
      title: t('linksTitle'),
      description: t('linksDescription'),
      url: `${BRAND_INFO.siteUrl}/${locale}/links`,
    },
  };
};

const LinksPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LinksView />;
};

export default LinksPage;
