import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectsCatalogView } from '@/features/projects/components/ProjectsCatalogView';
import { BRAND_INFO } from '@/lib/constants';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: t('projectsTitle'),
    description: t('projectsDescription'),
    alternates: {
      canonical: `/${locale}/projects`,
      languages: { es: '/es/projects', en: '/en/projects' },
    },
    openGraph: {
      title: t('projectsTitle'),
      description: t('projectsDescription'),
      url: `${BRAND_INFO.siteUrl}/${locale}/projects`,
    },
  };
};

const ProjectsPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProjectsCatalogView />;
};

export default ProjectsPage;
