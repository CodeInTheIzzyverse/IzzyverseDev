import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactView } from '@/features/contact/components/ContactView';
import { BRAND_INFO } from '@/lib/constants';

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return {
    title: t('contactTitle'),
    description: t('contactDescription'),
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { es: '/es/contact', en: '/en/contact' },
    },
    openGraph: {
      title: t('contactTitle'),
      description: t('contactDescription'),
      url: `${BRAND_INFO.siteUrl}/${locale}/contact`,
    },
  };
};

const ContactPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactView />;
};

export default ContactPage;
