import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/Header';
import { MobileDock } from '@/components/layout/MobileDock';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { CustomCursor } from '@/components/shared/CustomCursor';
import { BRAND_INFO } from '@/lib/constants';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  const validLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: validLocale, namespace: 'metadata' });

  return {
    metadataBase: new URL(BRAND_INFO.siteUrl),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${validLocale}`,
      languages: {
        es: '/es',
        en: '/en',
      },
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      type: 'website',
      locale: validLocale === 'es' ? 'es_CO' : 'en_US',
      siteName: BRAND_INFO.alias,
      url: `${BRAND_INFO.siteUrl}/${validLocale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
  };
};

export interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: BRAND_INFO.fullName,
    alternateName: BRAND_INFO.alias,
    jobTitle: BRAND_INFO.role,
    url: `${BRAND_INFO.siteUrl}/${locale}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Medellín',
      addressCountry: 'CO',
    },
    sameAs: [
      'https://github.com/CodeInTheIzzyverse',
      'https://github.com/Isa-Bedoya-UdeA',
      'https://www.linkedin.com/in/isabela-bedoya-gaviria/',
      'https://www.youtube.com/@IzzyverseDev',
      'https://www.instagram.com/dev.izzyverse/',
      'https://eurowave-nights.vercel.app/',
    ],
  };

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-bg text-ink-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <CustomCursor />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <MobileDock />
          </div>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
};

export default LocaleLayout;
