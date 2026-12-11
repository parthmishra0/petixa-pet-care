import type { MetadataRoute } from 'next';
import { publicClient } from '@/lib/supabase/public';
import { SITE_URL } from '@/lib/theme';

export const revalidate = 3600;

const STATIC: Array<[string, MetadataRoute.Sitemap[number]['changeFrequency'], number]> = [
  ['/', 'weekly', 1], ['/providers', 'daily', 0.9], ['/blog', 'weekly', 0.8], ['/shop', 'daily', 0.8], ['/how-it-works', 'monthly', 0.7], ['/about', 'monthly', 0.6], ['/contact', 'monthly', 0.6],
  ['/aasra-ghar', 'weekly', 0.7], ['/providers/apply', 'monthly', 0.5], ['/privacy', 'yearly', 0.2], ['/terms', 'yearly', 0.2], ['/delete-account', 'yearly', 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const db = publicClient();
  const [{ data: posts }, { data: products }] = await Promise.all([
    db.from('blog_posts').select('slug, updated_at, published_at').eq('status', 'published').limit(5000),
    db.from('shop_products').select('slug, updated_at').eq('is_active', true).limit(5000),
  ]);
  const now = new Date();
  return [
    ...STATIC.map(([p, changeFrequency, priority]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, lastModified: now, changeFrequency, priority })),
    ...(posts ?? []).map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updated_at ?? p.published_at ?? now), changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...(products ?? []).map((p) => ({ url: `${SITE_URL}/shop/${p.slug}`, lastModified: new Date(p.updated_at ?? now), changeFrequency: 'weekly' as const, priority: 0.6 })),
  ];
}
