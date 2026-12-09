import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import PostForm from '@/components/admin/PostForm';
import type { Post } from '@/lib/blog';

export const metadata = { title: 'Edit post' };

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase } = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from('blog_posts').select('*').eq('id', id).maybeSingle();
  if (!data) notFound();
  const post = data as Post;
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/blog" className="text-sm font-medium text-brand hover:underline">← All posts</Link>
      <PageHeader title="Edit post" action={<StatusBadge status={post.status} />} />
      <Flash error={sp.error} message={sp.message} />
      <PostForm post={post} />
    </div>
  );
}
