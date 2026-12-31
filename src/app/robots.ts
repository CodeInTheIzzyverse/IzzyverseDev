import type { MetadataRoute } from 'next';
import { BRAND_INFO } from '@/lib/constants';

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: '*',
    allow: '/',
  },
  sitemap: `${BRAND_INFO.siteUrl}/sitemap.xml`,
});

export default robots;
