import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import PostForm from '@/components/admin/PostForm';

export const metadata = { title: 'New post' };

export default async function NewPost({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  await requireAdmin();
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/blog" className="text-sm font-medium text-brand hover:underline">← All posts</Link>
      <PageHeader title="New post" />
      <Flash error={sp.error} message={sp.message} />
      <PostForm />
    </div>
  );
}
