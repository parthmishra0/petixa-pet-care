import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { PeekingCat } from '@/components/art';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import { ContentsPhone, ContentsSide } from '@/components/blog/Contents';
import PostCard from '@/components/blog/PostCard';
import PostMarkdown from '@/components/blog/PostMarkdown';
import { getPost, listPosts, readingMinutes } from '@/lib/blog';
import { contentsOf, faqOf, plain, splitPost } from '@/lib/blog-content';
import { groupByTopic, topicFor, topicHref } from '@/lib/blog-topics';
import { serviceForTopic } from '@/lib/service-pages';
import { abs, pageMeta } from '@/lib/seo';
import { SITE_URL, getSiteSettings } from '@/lib/theme';
import { fmtDate } from '@/lib/utils';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  if (!p) return { title: 'Post not found', robots: { index: false } };
  const desc = p.meta_description || p.excerpt || plain(p.content.replace(/^#+\s+/gm, '')).slice(0, 155);
  return pageMeta({ title: p.title, description: desc, path: `/blog/${p.slug}`, image: p.cover_url, type: 'article', publishedTime: p.published_at, modifiedTime: p.updated_at });
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const [{ theme, general }, all] = await Promise.all([getSiteSettings(), listPosts()]);
  const topic = topicFor(post.category);
  // A link to a scheduled post shows as plain text until that post is out.
  const live = new Set(all.map((p) => p.slug));
  const content = post.content.replace(/\[([^\]]+)\]\(\/blog\/([a-z0-9-]+)\)/g, (link, text, slug) => (live.has(slug) ? link : text));
  const { answer, body, notes } = splitPost(content);
  const care = serviceForTopic(post.category);
  const contents = contentsOf(body);
  const faq = faqOf(content);
  const url = `${SITE_URL}/blog/${post.slug}`;

  // Next in this topic's reading order, wrapping round, then the start of other topics if there are fewer than three.
  const groups = groupByTopic(all);
  const same = groups.find((g) => g.topic.slug === topic.slug)?.posts ?? [];
  const at = same.findIndex((p) => p.slug === post.slug);
  const related = [...same.slice(at + 1), ...same.slice(0, Math.max(at, 0)), ...groups.filter((g) => g.topic.slug !== topic.slug).map((g) => g.posts[0])].slice(0, 3);

  const edited = post.published_at && fmtDate(post.updated_at) !== fmtDate(post.published_at) && post.updated_at > post.published_at;
  const u = encodeURIComponent(url), t = encodeURIComponent(post.title);
  const shares: Array<[string, string]> = [
    ['WhatsApp', `https://wa.me/?text=${t}%20${u}`], ['X', `https://twitter.com/intent/tweet?text=${t}&url=${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ];
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#post`, headline: post.title, description: post.meta_description || post.excerpt || undefined,
        image: [abs(post.cover_url || theme.og_image_url || '/og-default.png')], datePublished: post.published_at, dateModified: post.updated_at, inLanguage: 'en-IN',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url }, isPartOf: { '@id': `${SITE_URL}/blog#blog` }, articleSection: topic.heading, wordCount: plain(post.content).split(' ').length, url,
        author: { '@type': 'Organization', '@id': `${SITE_URL}/#business`, name: general.site_name, url: `${SITE_URL}/about` },
        publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#business`, name: general.site_name, url: SITE_URL, publishingPrinciples: `${SITE_URL}/editorial-policy`, logo: { '@type': 'ImageObject', url: abs(theme.logo_url) } },
      }} />
      {faq.length > 0 && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />}
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: topic.heading, href: topicHref(topic) }, { name: post.title, href: `/blog/${post.slug}` }]} />

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,45rem)_16rem] lg:justify-between lg:gap-12">
        <article>
          <header>
            <h1 className="text-balance text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">{post.title}</h1>
            <p className="mt-5 text-muted">
              By the <Link href="/about" className="underline underline-offset-4">{general.site_name} team</Link>, <time dateTime={post.published_at ?? undefined}>{fmtDate(post.published_at)}</time>
              {edited && <>, Updated <time dateTime={post.updated_at}>{fmtDate(post.updated_at)}</time></>}. {readingMinutes(post.content)} min read
            </p>
            {post.cover_url && <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[var(--r-card)]"><Photo src={post.cover_url} alt={post.title} sizes="(min-width: 1024px) 720px, 100vw" priority /></div>}
          </header>
          {answer && (
            <section aria-labelledby="quick-answer" className="mt-7 rounded-[var(--r-card)] bg-brand-soft p-6 sm:p-8">
              <h2 id="quick-answer" className="text-2xl">Quick answer</h2>
              <PostMarkdown className="sm:prose-lg mt-2 !text-ink prose-p:my-0">{answer}</PostMarkdown>
            </section>
          )}
          {contents.length > 2 && <div className="mt-6"><ContentsPhone items={contents} /></div>}
          <PostMarkdown className="sm:prose-lg mt-8">{body}</PostMarkdown>
          {notes && <footer className="mt-10 border-t border-line pt-6"><PostMarkdown className="prose-sm text-muted">{notes}</PostMarkdown></footer>}
          <p className="mt-6 text-sm text-muted">Spotted a mistake? See <Link href="/editorial-policy" className="font-semibold underline">how we write our guides</Link> and tell us.</p>
          <div className="no-print mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold">Share</span>
            {shares.map(([n, h]) => <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm !py-2">{n}</a>)}
          </div>
        </article>
        <aside>{contents.length > 2 && <ContentsSide items={contents} />}</aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="read-next" className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="read-next" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Read next</h2>
            <Link href={topicHref(topic)} className="py-1 font-semibold text-brand hover:underline">See all: {topic.heading}</Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <PostCard key={p.id} post={p} showTopic={p.category !== post.category} />)}</div>
        </section>
      )}
      <section className="relative mt-20 rounded-[2rem] bg-accent px-6 py-12 text-white sm:px-12">
        <PeekingCat className="right-8" tone="text-accent" />
        <h2 className="max-w-[16ch] text-3xl leading-tight sm:text-4xl">Need someone you can trust with your pet?</h2>
        <p className="mt-4 max-w-xl text-xl leading-snug">Tell us what your pet needs, and the Petixa team appoints a vetted sitter, walker or vet near you.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={care.href} className="btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white">{care.label}</Link>
          <Link href={FIND_HREF} className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white">{FIND_LABEL}</Link>
        </div>
      </section>
    </div>
  );
}
