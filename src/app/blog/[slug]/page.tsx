import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Photo from '@/components/Photo';
import { getPost, readingMinutes } from '@/lib/blog';
import { fmtDate } from '@/lib/utils';
import { SITE_URL } from '@/lib/theme';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  if (!p) return { title: 'Post not found' };
  const desc = p.meta_description || p.excerpt || undefined;
  return { title: p.title, description: desc, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { title: p.title, description: desc, type: 'article', ...(p.cover_url ? { images: [{ url: p.cover_url }] } : {}) } };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const u = encodeURIComponent(url), t = encodeURIComponent(post.title);
  const shares: Array<[string, string]> = [
    ['WhatsApp', `https://wa.me/?text=${t}%20${u}`], ['X', `https://twitter.com/intent/tweet?text=${t}&url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ];
  return (
    <article className="container-page max-w-3xl py-10">
      <Link href="/blog" className="text-sm font-medium text-brand hover:underline">← All posts</Link>
      <span className="badge ml-3 bg-brand-soft text-brand">{post.category}</span>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-gray-500">{fmtDate(post.published_at)} · {readingMinutes(post.content)} min read</p>
      {post.cover_url && <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[var(--r-card)] border border-line"><Photo src={post.cover_url} alt="" sizes="(min-width: 768px) 768px, 100vw" priority /></div>}
      <div className="prose prose-lg prose-gray mt-8 max-w-none prose-a:text-brand prose-headings:tracking-tight">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
        <span className="mr-1 text-sm font-semibold">Share</span>
        {shares.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">{n}</a>)}
      </div>
      <div className="mt-10 rounded-[var(--r-card)] bg-brand px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-extrabold tracking-tight">Need someone you can trust with your pet?</h2>
        <p className="mx-auto mt-2 max-w-lg text-white/90">Browse sitters, walkers and groomers reviewed by the Petixa team.</p>
        <Link href="/providers" className="btn mt-5 bg-white text-brand hover:bg-gray-100">Find a provider</Link>
      </div>
    </article>
  );
}
