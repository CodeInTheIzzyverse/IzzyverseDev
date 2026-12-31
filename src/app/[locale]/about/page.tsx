import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AboutView } from '@/features/about/components/AboutView';
import { BRAND_INFO } from '@/lib/constants';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: t('aboutTitle'),
    description: t('aboutDescription'),
    alternates: {
      canonical: `/${locale}/about`,
      languages: { es: '/es/about', en: '/en/about' },
    },
    openGraph: {
      title: t('aboutTitle'),
      description: t('aboutDescription'),
      url: `${BRAND_INFO.siteUrl}/${locale}/about`,
    },
  };
};

const AboutPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutView />;
};

export default AboutPage;
