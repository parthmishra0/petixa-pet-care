import type { MetadataRoute } from 'next';
import { publicClient } from '@/lib/supabase/public';
import { SITE_URL } from '@/lib/theme';
import { CITY_SLUGS } from '@/lib/city-slugs';
import { NGOS, ngoHref } from '@/lib/ngos';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';
import { groupByTopic, topicHref } from '@/lib/blog-topics';

export const revalidate = 300;

// Only the pages visitors can open without signing in: the welcome page, the blog, How Petixa works and the legal pages.
const STATIC: Array<[string, MetadataRoute.Sitemap[number]['changeFrequency'], number]> = [
  ['/', 'weekly', 1], ['/bengaluru', 'weekly', 0.9], ...SERVICE_PAGES.map((s): [string, 'monthly', number] => [serviceHref(s.slug), 'monthly', 0.9]), ['/become-a-partner', 'monthly', 0.7], ['/join', 'monthly', 0.7], ['/cities', 'monthly', 0.8], ...CITY_SLUGS.map((c): [string, 'monthly', number] => ['/' + c, 'monthly', 0.8]), ['/animal-ngos', 'monthly', 0.8], ...NGOS.map((n): [string, 'monthly', number] => [ngoHref(n.slug), 'monthly', 0.6]), ['/how-it-works', 'monthly', 0.8], ['/blog', 'weekly', 0.8], ['/about', 'monthly', 0.6], ['/editorial-policy', 'yearly', 0.4], ['/contact', 'monthly', 0.6], ['/app', 'monthly', 0.5], ['/privacy', 'yearly', 0.2], ['/terms', 'yearly', 0.2], ['/delete-account', 'yearly', 0.2],
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: posts, error } = await publicClient().from('blog_posts').select('slug, category, cover_url, updated_at, published_at').eq('status', 'published').lte('published_at', new Date().toISOString()).limit(5000);
  if (error) throw error;
  const now = new Date();
  const when = (p: { updated_at: string | null; published_at: string | null }) => new Date(p.updated_at ?? p.published_at ?? now);
  const newest = (list: Array<{ updated_at: string | null; published_at: string | null }>) => list.length ? new Date(Math.max(...list.map((p) => when(p).getTime()))) : undefined;
  return [
    ...STATIC.map(([p, changeFrequency, priority]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, changeFrequency, priority, ...(p === '/blog' ? { lastModified: newest(posts ?? []) } : {}) })),
    // A topic page with one post is thin, so it waits until there are two.
    ...groupByTopic(posts ?? []).filter((g) => g.posts.length > 1).map((g) => ({ url: SITE_URL + topicHref(g.topic), lastModified: newest(g.posts), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...(posts ?? []).map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: when(p), ...(p.cover_url?.startsWith('https://') ? { images: [p.cover_url.replace(/&/g, '&amp;')] } : {}), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
