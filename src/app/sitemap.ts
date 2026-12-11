import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/theme';

export const revalidate = 3600;

// Only the pages visitors can open without signing in. Everything else is behind sign-in, like Facebook.
const STATIC: Array<[string, MetadataRoute.Sitemap[number]['changeFrequency'], number]> = [
  ['/', 'weekly', 1], ['/about', 'monthly', 0.6], ['/contact', 'monthly', 0.6], ['/privacy', 'yearly', 0.2], ['/terms', 'yearly', 0.2], ['/delete-account', 'yearly', 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  return STATIC.map(([p, changeFrequency, priority]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, lastModified: now, changeFrequency, priority }));
}
