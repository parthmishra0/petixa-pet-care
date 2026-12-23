import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export type Post = {
  id: string; slug: string; title: string; category: string; excerpt: string; cover_url: string | null;
  content: string; meta_description: string; status: string; published_at: string | null; created_at: string; updated_at: string;
};

export const readingMinutes = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).filter(Boolean).length / 200));

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100);

const CARD = 'id, slug, title, category, excerpt, cover_url, published_at, updated_at, content';

/** Published posts with a future date stay hidden until that time, so posts can be scheduled. */
export const listPosts = unstable_cache(
  async () => {
    const { data, error } = await publicClient().from('blog_posts').select(CARD).eq('status', 'published').lte('published_at', new Date().toISOString()).order('published_at', { ascending: false }).order('slug').limit(1000);
    if (error) throw error;
    return (data ?? []).map((p) => ({ ...p, minutes: readingMinutes(p.content), content: undefined })) as unknown as Array<Pick<Post, 'id' | 'slug' | 'title' | 'category' | 'excerpt' | 'cover_url' | 'published_at' | 'updated_at'> & { minutes: number }>;
  },
  ['blog-list-v3'],
  { revalidate: 60, tags: ['blog'] },
);

export type PostCard = Awaited<ReturnType<typeof listPosts>>[number];

export const getPost = unstable_cache(
  async (slug: string) => {
    const { data, error } = await publicClient().from('blog_posts').select('*').eq('slug', slug).eq('status', 'published').lte('published_at', new Date().toISOString()).maybeSingle();
    if (error) throw error;
    return (data as Post | null) ?? null;
  },
  ['blog-post'],
  { revalidate: 60, tags: ['blog'] },
);
