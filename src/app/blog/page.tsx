import Link from 'next/link';
import { PawPrint, Footprints, Home as HomeIcon, HeartHandshake } from 'lucide-react';
import { PawDivider, PeekingCat, SoftDecor } from '@/components/art';
import Photo from '@/components/Photo';
import { listPosts } from '@/lib/blog';
import { fmtDate } from '@/lib/utils';
import { Eyebrow } from '@/components/sections';
import { pageMeta } from '@/lib/seo';

/* Covers for posts without a photo: one soft service colour and an icon each, so the grid never shows blank boxes. */
const COVERS = [
  { bg: 'bg-sit-soft', ink: 'text-sit', Icon: HomeIcon },
  { bg: 'bg-walk-soft', ink: 'text-walk', Icon: Footprints },
  { bg: 'bg-aasra-soft', ink: 'text-aasra', Icon: HeartHandshake },
  { bg: 'bg-groom-soft', ink: 'text-groom', Icon: PawPrint },
] as const;

export const generateMetadata = () => pageMeta({ title: 'Pet care advice and stories', description: 'Practical pet care advice, stories and updates from the Petixa team.', path: '/blog' });

export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams;
  const all = await listPosts();
  const categories = [...new Set(all.map((p) => p.category))].sort();
  const cat = sp.category && categories.includes(sp.category) ? sp.category : '';
  const posts = cat ? all.filter((p) => p.category === cat) : all;
  return (
    <div>
      <section className="relative isolate overflow-hidden"><SoftDecor />
        <div className="container-page py-12 md:py-16">
          <Eyebrow>Blog</Eyebrow>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">Pet care, explained</h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-600">Planning a walk or a sitter visit in Bangalore? <Link href="/bengaluru" className="font-semibold text-brand underline">Explore Bengaluru pet care and neighbourhood guides</Link>.</p>
          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/blog" className={`rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${!cat ? 'border-brand bg-brand text-white' : 'border-[#F6E6E2] bg-white hover:border-brand/40'}`}>All</Link>
              {categories.map((c) => <Link key={c} href={`/blog?category=${encodeURIComponent(c)}`} className={`rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${cat === c ? 'border-brand bg-brand text-white' : 'border-[#F6E6E2] bg-white hover:border-brand/40'}`}>{c}</Link>)}
            </div>
          )}
        </div>
      </section>
      <div className="container-page py-10">
        <PawDivider className="mb-10" />
        {posts.length === 0 ? (
          <div className="card px-6 py-14 text-center"><p className="text-lg font-semibold">No posts yet</p><p className="mt-1 text-sm text-gray-600">Check back soon for pet care advice from the Petixa team.</p><Link href="/" className="btn-primary mt-5">Back to home</Link></div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <div key={p.id} className="relative mt-6">
              <PeekingCat small className="right-5" tone={i % 2 ? 'text-brand/80' : 'text-sage'} />
              <Link href={`/blog/${p.slug}`} className="card group flex h-full flex-col overflow-hidden transition">
                {p.cover_url ? (
                  <div className="relative aspect-[16/9] bg-brand-soft"><Photo src={p.cover_url} alt="" priority={i < 3} /></div>
                ) : (() => {
                  const { bg, ink, Icon } = COVERS[i % COVERS.length];
                  return (
                    <div className={`relative grid aspect-[16/9] place-items-center overflow-hidden ${bg}`} aria-hidden>
                      <PawPrint className={`absolute -left-3 top-3 h-14 w-14 -rotate-12 opacity-20 ${ink}`} />
                      <PawPrint className={`absolute bottom-2 right-6 h-10 w-10 rotate-12 opacity-20 ${ink}`} />
                      <span className={`grid h-16 w-16 place-items-center rounded-2xl bg-white/80 shadow-sm ${ink}`}><Icon className="h-8 w-8" /></span>
                    </div>
                  );
                })()}
                <div className="flex flex-1 flex-col p-5">
                  {p.category && p.category !== 'General' && <span className="badge mb-3 self-start bg-surface text-ink">{p.category}</span>}
                  <h2 className="text-lg font-semibold group-hover:text-brand">{p.title}</h2>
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
