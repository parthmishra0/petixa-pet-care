import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { PawDivider, PeekingCat } from '@/components/art';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Photo from '@/components/Photo';
import { getPost, readingMinutes } from '@/lib/blog';
import { fmtDate } from '@/lib/utils';
import { SITE_URL, getSiteSettings } from '@/lib/theme';
import { pageMeta, abs } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  if (!p) return { title: 'Post not found', robots: { index: false } };
  const desc = p.meta_description || p.excerpt || p.content.replace(/[#*_>`\[\]()!-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155);
  return pageMeta({ title: p.title, description: desc, path: `/blog/${p.slug}`, image: p.cover_url, type: 'article', publishedTime: p.published_at, modifiedTime: p.updated_at });
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const { theme, general } = await getSiteSettings();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const u = encodeURIComponent(url), t = encodeURIComponent(post.title);
  const shares: Array<[string, string]> = [
    ['WhatsApp', `https://wa.me/?text=${t}%20${u}`], ['X', `https://twitter.com/intent/tweet?text=${t}&url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ];
  return (
    <article className="container-page max-w-3xl py-10">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.meta_description || post.excerpt || undefined,
        image: abs(post.cover_url || theme.og_image_url || '/og-default.png'), datePublished: post.published_at, dateModified: post.updated_at,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url }, articleSection: post.category, url,
        author: { '@type': 'Organization', name: general.site_name, url: SITE_URL },
        publisher: { '@type': 'Organization', name: general.site_name, logo: { '@type': 'ImageObject', url: abs(theme.logo_url) } },
      }} />
      <Link href="/blog" className="text-sm font-medium text-brand hover:underline">← All posts</Link>
      {post.category && post.category !== 'General' && <span className="badge ml-3 bg-surface text-ink">{post.category}</span>}
      <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-gray-500">{fmtDate(post.published_at)} · {readingMinutes(post.content)} min read</p>
      {post.cover_url && <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[var(--r-card)] border border-line"><Photo src={post.cover_url} alt={post.title} sizes="(min-width: 768px) 768px, 100vw" priority /></div>}
      <div className="prose prose-lg prose-gray mt-8 max-w-none prose-a:text-brand prose-headings:tracking-tight">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>
      <PawDivider className="mt-10" />
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-semibold">Share</span>
        {shares.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm">{n}</a>)}
      </div>
      <div className="relative mt-16 rounded-[var(--r-card)] bg-brand px-6 py-10 text-center text-white">
        <PeekingCat className="right-8" tone="text-brand" />
        <h2 className="text-2xl font-semibold tracking-tight">Need someone you can trust with your pet?</h2>
        <p className="mx-auto mt-2 max-w-lg text-white/90">Tell us what your pet needs, and the Petixa team appoints a vetted sitter, walker or vet near you.</p>
        <Link href={FIND_HREF} className="btn mt-5 bg-white text-brand hover:bg-gray-100">{FIND_LABEL}</Link>
      </div>
    </article>
  );
}
