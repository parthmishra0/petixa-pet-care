import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import BlogSearch from '@/components/blog/BlogSearch';
import PageHero from '@/components/PageHero';
import PostCard from '@/components/blog/PostCard';
import { listPosts } from '@/lib/blog';
import { START_HERE, groupByTopic, topicHref, topicFor } from '@/lib/blog-topics';
import { pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/theme';

const TITLE = 'Pet Care Guides for Dog and Cat Parents in India';
const DESC = 'Clear pet care guides for Indian homes: puppy and kitten vaccination dates, feeding, safety, dog walking, pet sitting and Bengaluru costs.';

export const generateMetadata = () => pageMeta({ title: TITLE, description: DESC, path: '/blog' });

export default async function Blog() {
  const posts = await listPosts();
  const groups = groupByTopic(posts);
  const start = START_HERE.map((s) => posts.find((p) => p.slug === s)).filter((p) => p !== undefined);
  return (
    <div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Blog', '@id': `${SITE_URL}/blog#blog`, name: TITLE, description: DESC, url: `${SITE_URL}/blog`, inLanguage: 'en-IN', publisher: { '@type': 'Organization', name: 'Petixa Pet Care', url: SITE_URL } }} />
      <PageHero title="Pet care guides for dog and cat parents" color="#4A0E14" crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }]}
        text="Vaccination dates, feeding, safety and everyday care, written for homes in India.">
        <div className="mt-8 text-ink">
          {posts.length > 0 && <BlogSearch items={posts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, topic: topicFor(p.category).heading }))} />}
          <nav aria-label="Blog topics" className="mt-7 flex flex-wrap gap-2.5">
            {groups.map(({ topic: t, posts: ps }) => (
              <Link key={t.slug} href={topicHref(t)} className="chip"><t.Icon className="h-4 w-4 text-brand" />{t.heading}<span className="font-normal text-muted">{ps.length}</span></Link>
            ))}
          </nav>
        </div>
      </PageHero>

      <div className="container-page space-y-12 pb-12 pt-12 md:space-y-20">
        {posts.length === 0 && (
          <div className="card px-6 py-14 text-center"><p className="text-lg font-semibold">No posts yet</p><p className="mt-1 text-sm text-muted">Check back soon for pet care advice from the Petixa team.</p><Link href="/" className="btn-primary mt-5">Back to home</Link></div>
        )}
        {start.length > 0 && (
          <section aria-labelledby="start-here">
            <h2 id="start-here" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Start here</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{start.map((p, i) => <PostCard key={p.id} post={p} priority={i === 0} showTopic />)}</div>
          </section>
        )}
        {groups.map(({ topic: t, posts: ps }) => {
          // Bigger topics skip what "Start here" already shows.
          const shown = ps.length > 3 ? ps.filter((p) => !START_HERE.includes(p.slug)).slice(0, 3) : ps;
          return (
            <section key={t.slug} id={t.slug} aria-labelledby={`${t.slug}-h`} className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                <div>
                  <h2 id={`${t.slug}-h`} className="text-2xl font-extrabold tracking-tight sm:text-3xl"><Link href={topicHref(t)} className="hover:text-brand">{t.heading}</Link></h2>
                  <p className="mt-1.5 max-w-2xl text-muted">{t.intro}</p>
                </div>
                <Link href={topicHref(t)} className="inline-flex items-center gap-1.5 py-1 font-semibold text-brand hover:underline">All {ps.length} {t.heading.toLowerCase().replace('bengaluru', 'Bengaluru')}{/guides$/.test(t.heading) ? '' : ' guides'} <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="no-scrollbar -mx-4 mt-6 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:px-0 lg:grid-cols-3">{shown.map((p) => <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-auto"><PostCard post={p} /></div>)}</div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
