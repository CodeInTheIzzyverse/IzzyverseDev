import type { MetadataRoute } from 'next';
import { BRAND_INFO } from '@/lib/constants';
import { routing } from '@/i18n/routing';

const PATHS = ['', '/projects', '/about', '/contact', '/links', '/game'];

const sitemap = (): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date();

  routing.locales.forEach((locale) => {
    PATHS.forEach((path) => {
      entries.push({
        url: `${BRAND_INFO.siteUrl}/${locale}${path}`,
        lastModified,
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : 0.8,
        alternates: {
          languages: {
            es: `${BRAND_INFO.siteUrl}/es${path}`,
            en: `${BRAND_INFO.siteUrl}/en${path}`,
          },
        },
      });
    });
  });

  return entries;
};

export default sitemap;
