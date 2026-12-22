import type { MetadataRoute } from 'next';
import { publicClient } from '@/lib/supabase/public';
import { SITE_URL } from '@/lib/theme';

export const revalidate = 300;

// Only the pages visitors can open without signing in: the welcome page, the blog, How Petixa works and the legal pages.
const STATIC: Array<[string, MetadataRoute.Sitemap[number]['changeFrequency'], number]> = [
  ['/', 'weekly', 1], ['/bengaluru', 'weekly', 0.9], ['/how-it-works', 'monthly', 0.8], ['/blog', 'weekly', 0.8], ['/about', 'monthly', 0.6], ['/contact', 'monthly', 0.6], ['/app', 'monthly', 0.5], ['/privacy', 'yearly', 0.2], ['/terms', 'yearly', 0.2], ['/delete-account', 'yearly', 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: posts, error } = await publicClient().from('blog_posts').select('slug, updated_at, published_at').eq('status', 'published').limit(5000);
  if (error) throw error;
  const now = new Date();
  return [
    ...STATIC.map(([p, changeFrequency, priority]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, changeFrequency, priority })),
    ...(posts ?? []).map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updated_at ?? p.published_at ?? now), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
