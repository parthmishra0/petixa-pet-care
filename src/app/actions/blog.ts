'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin';
import { fail, done } from '@/lib/utils';
import { slugify } from '@/lib/blog';
import { safeLink } from '@/lib/theme';

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const postSchema = z.object({
  title: z.string().min(2, 'Add a title.').max(200),
  category: z.string().max(60).default('General'),
  excerpt: z.string().max(400, 'The excerpt is too long (400 characters max).'),
  content: z.string().max(100000),
  meta_description: z.string().max(300, 'The SEO description is too long (300 characters max).'),
});

function refresh(slug?: string) {
  revalidateTag('blog');
  revalidatePath('/blog');
  revalidatePath('/blog/topic/[topic]', 'page');
  revalidatePath('/sitemap.xml');
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function savePost(formData: FormData) {
  const id = str(formData, 'id');
  const intent = str(formData, 'intent'); // draft | publish | unpublish
  const back = id ? `/admin/blog/${id}` : '/admin/blog/new';
  const { supabase } = await requireAdmin();
  const parsed = postSchema.safeParse({
    title: str(formData, 'title'), category: str(formData, 'category') || 'General', excerpt: str(formData, 'excerpt'),
    content: String(formData.get('content') ?? ''), meta_description: str(formData, 'meta_description'),
  });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? 'Check the form.');
  const v = parsed.data!;
  const slug = slugify(str(formData, 'slug') || v.title);
  if (!slug) fail(back, 'The URL slug needs letters or numbers.');
  const cover = safeLink(str(formData, 'cover_url'));
  if (cover === null) fail(back, 'The cover image must be an https:// address or a path on this site.');
  if (!['draft', 'publish', 'unpublish'].includes(intent)) fail(back, 'Unknown action.');

  let existing: { status: string; published_at: string | null; slug: string } | null = null;
  if (id) {
    const { data } = await supabase.from('blog_posts').select('status, published_at, slug').eq('id', id).maybeSingle();
    existing = data;
    if (!existing) fail('/admin/blog', 'That post no longer exists.');
  }
  const status = intent === 'publish' ? 'published' : intent === 'unpublish' ? 'draft' : existing?.status ?? 'draft';
  const published_at = status === 'published' ? existing?.published_at ?? new Date().toISOString() : existing?.published_at ?? null;
  const row = { slug, title: v.title, category: v.category, excerpt: v.excerpt, content: v.content, meta_description: v.meta_description, cover_url: cover || null, status, published_at };

  const res = id ? await supabase.from('blog_posts').update(row).eq('id', id).select('id').maybeSingle() : await supabase.from('blog_posts').insert(row).select('id').maybeSingle();
  if (res.error) console.error('[admin] savePost failed', res.error.code, res.error.message);
  if (!res.error && !res.data) fail(back, 'The post was not saved. Sign out and back in as an admin.');
  if (res.error) fail(back, res.error.code === '23505' ? 'Another post already uses that URL slug. Change the slug.' : 'Could not save the post.');
  refresh(slug);
  if (existing && existing.slug !== slug) revalidatePath(`/blog/${existing.slug}`);
  const msg = intent === 'publish' ? 'Post published.' : intent === 'unpublish' ? 'Post moved back to drafts.' : 'Draft saved.';
  done(`/admin/blog/${res.data!.id}`, msg);
}

export async function deletePost(formData: FormData) {
  const id = str(formData, 'id');
  const back = id ? `/admin/blog/${id}` : '/admin/blog';
  const { supabase } = await requireAdmin();
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm you want to delete this post.');
  const { data } = await supabase.from('blog_posts').select('slug').eq('id', id).maybeSingle();
  const { data: gone, error } = await supabase.from('blog_posts').delete().eq('id', id).select('id');
  if (error) console.error('[admin] deletePost failed', error.code, error.message);
  if (error || !gone?.length) fail(back, 'Could not delete the post.');
  refresh(data?.slug);
  redirect('/admin/blog?message=' + encodeURIComponent('Post deleted.'));
}

/** Adds the prepared posts that are not in the blog yet. Posts already there, edited or not, are left alone. */
export async function importPreparedPosts() {
  const { supabase } = await requireAdmin();
  const { default: prepared } = await import('@/content/prepared-posts.json');
  const { data: have, error: readError } = await supabase.from('blog_posts').select('slug').limit(5000);
  if (readError) fail('/admin/blog', 'Could not read the blog. Try again.');
  const taken = new Set((have ?? []).map((p) => p.slug));
  const rows = prepared.filter((p) => !taken.has(p.slug)).map((p) => ({ ...p, updated_at: p.published_at }));
  if (rows.length) {
    const { error } = await supabase.from('blog_posts').insert(rows);
    if (error) { console.error('[admin] importPreparedPosts failed', error.code, error.message); fail('/admin/blog', 'Could not add the posts. Nothing was changed.'); }
    refresh(rows[0].slug);
  }
  done('/admin/blog', `${rows.length} posts added. Each one goes live on its own date.`);
}
