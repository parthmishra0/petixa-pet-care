import Link from 'next/link';
import { importPreparedPosts } from '@/app/actions/blog';
import prepared from '@/content/prepared-posts.json';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import { fmtDate, type Row } from '@/lib/utils';

export const metadata = { title: 'Blog' };

export default async function BlogAdmin({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const filter = ['draft', 'published'].includes(sp.status ?? '') ? sp.status! : '';
  let q = supabase.from('blog_posts').select('id, slug, title, category, status, published_at, updated_at').order('updated_at', { ascending: false }).limit(1000);
  if (filter) q = q.eq('status', filter);
  const [{ data }, { data: slugs }] = await Promise.all([q, supabase.from('blog_posts').select('slug').limit(5000)]);
  const taken = new Set((slugs ?? []).map((p) => p.slug));
  const waiting = prepared.filter((p) => !taken.has(p.slug)).length;
  const now = new Date().toISOString();
  const scheduled = (p: Row) => p.status === 'published' && !!p.published_at && new Date(p.published_at).toISOString() > now;
  return (
    <div className="container-page py-10">
      <PageHeader title="Blog" subtitle="Write, publish and manage posts." action={<Link href="/admin/blog/new" className="btn-primary">New post</Link>} />
      <Flash error={sp.error} message={sp.message} />
      {waiting > 0 && (
        <form action={importPreparedPosts} className="card mb-5 flex flex-wrap items-center justify-between gap-4 p-5">
          <p><span className="font-semibold">{waiting} prepared posts are ready.</span> Each one goes live on its own date. You can edit or unpublish any of them.</p>
          <button className="btn-primary">Add {waiting} posts</button>
        </form>
      )}
      <div className="mb-5 flex gap-2">
        {[['', 'All'], ['published', 'Published'], ['draft', 'Drafts']].map(([k, l]) => <Link key={k} href={k ? `/admin/blog?status=${k}` : '/admin/blog'} className={`btn-sm ${filter === k ? 'btn-primary' : 'btn-outline'}`}>{l}</Link>)}
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Title</th><th className="th">Category</th><th className="th">Status</th><th className="th">Goes live</th><th className="th">Updated</th></tr></thead>
          <tbody className="divide-y divide-line">
            {!data?.length && <tr><td colSpan={5} className="td py-10 text-center text-gray-500">No posts yet. <Link href="/admin/blog/new" className="font-semibold text-brand underline">Write the first one</Link>.</td></tr>}
            {(data ?? []).map((p: Row) => (
              <tr key={p.id}>
                <td className="td"><Link href={`/admin/blog/${p.id}`} className="font-semibold text-brand hover:underline">{p.title}</Link><p className="font-mono text-xs text-gray-500">/blog/{p.slug}</p></td>
                <td className="td">{p.category}</td>
                <td className="td">{scheduled(p) ? <span className="badge bg-sunken text-ink">Scheduled</span> : <StatusBadge status={p.status} />}</td>
                <td className="td whitespace-nowrap">{p.published_at ? fmtDate(p.published_at) : ''}</td>
                <td className="td whitespace-nowrap">{fmtDate(p.updated_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
