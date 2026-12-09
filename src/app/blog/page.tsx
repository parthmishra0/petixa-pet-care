import Link from 'next/link';
import { PawDivider, PeekingCat } from '@/components/art';
import Photo from '@/components/Photo';
import { listPosts } from '@/lib/blog';
import { fmtDate } from '@/lib/utils';
import { Eyebrow } from '@/components/sections';
import { pageMeta } from '@/lib/seo';

export const generateMetadata = () => pageMeta({ title: 'Pet care advice and stories', description: 'Practical pet care advice, stories and updates from the Petixa team.', path: '/blog' });

export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams;
  const all = await listPosts();
  const categories = [...new Set(all.map((p) => p.category))].sort();
  const cat = sp.category && categories.includes(sp.category) ? sp.category : '';
  const posts = cat ? all.filter((p) => p.category === cat) : all;
  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="container-page py-12 md:py-16">
          <Eyebrow>Blog</Eyebrow>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Pet care, explained</h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">Advice, stories and updates from the Petixa team.</p>
          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/blog" className={`rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${!cat ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`}>All</Link>
              {categories.map((c) => <Link key={c} href={`/blog?category=${encodeURIComponent(c)}`} className={`rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${cat === c ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`}>{c}</Link>)}
            </div>
          )}
        </div>
      </section>
      <div className="container-page py-10">
        <PawDivider className="mb-10" />
        {posts.length === 0 ? (
          <div className="card px-6 py-14 text-center"><p className="text-lg font-semibold">No posts yet</p><p className="mt-1 text-sm text-gray-600">Check back soon, or browse our providers in the meantime.</p><Link href="/providers" className="btn-primary mt-5">Find a provider</Link></div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <div key={p.id} className="relative mt-6">
              <PeekingCat small className="right-5" tone={i % 2 ? 'text-brand/80' : 'text-sage'} />
              <Link href={`/blog/${p.slug}`} className="card group flex h-full flex-col overflow-hidden transition">
                <div className="relative aspect-[16/9] bg-brand-soft">{p.cover_url && <Photo src={p.cover_url} alt="" priority={i < 3} />}</div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="badge self-start bg-surface text-ink">{p.category}</span>
                  <h2 className="mt-3 text-lg font-semibold group-hover:text-brand">{p.title}</h2>
                  {p.excerpt && <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">{p.excerpt}</p>}
                  <p className="mt-4 text-xs text-gray-500">{fmtDate(p.published_at)} · {p.minutes} min read</p>
                </div>
              </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
