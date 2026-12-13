import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { Eyebrow } from '@/components/sections';
import { PawDivider } from '@/components/art';
import ProductCard from '@/components/shop/ProductCard';
import CartLink from '@/components/shop/CartLink';
import { listCategories, listProducts, type Product } from '@/lib/shop';
import { pageMeta } from '@/lib/seo';

export const generateMetadata = () => pageMeta({ title: 'Shop pet essentials', description: 'Leashes, collars, wearables, food, treats and everyday essentials for your pet, picked by the Petixa team and delivered across India.', path: '/shop' });

const Grid = ({ items, first = false }: { items: Product[]; first?: boolean }) => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
    {items.map((p, i) => <ProductCard key={p.id} p={p} priority={first && i < 4} />)}
  </div>
);

export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams;
  const [cats, all] = await Promise.all([listCategories(), listProducts()]);
  const bySlug = new Map<string, Product[]>();
  for (const p of all) bySlug.set(p.category_slug, [...(bySlug.get(p.category_slug) ?? []), p]);
  const filled = cats.filter((c) => bySlug.get(c.slug)?.length);
  const other = bySlug.get('') ?? [];
  const current = filled.find((c) => c.slug === sp.category) ?? null;
  const chip = (on: boolean) => `rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`;
  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Eyebrow>Shop</Eyebrow>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{current ? current.name : 'Pet essentials'}</h1>
              <p className="mt-3 max-w-2xl text-lg text-gray-600">{current?.description || 'Everyday gear and care for your pet, picked by the people who look after pets every day.'}</p>
            </div>
            <CartLink />
          </div>
          {filled.length > 0 && (
            <nav aria-label="Shop categories" className="mt-6 flex flex-wrap gap-2">
              <Link href="/shop" className={chip(!current)}>All</Link>
              {filled.map((c) => <Link key={c.id} href={`/shop?category=${c.slug}`} className={chip(current?.id === c.id)}>{c.name}</Link>)}
            </nav>
          )}
        </div>
      </section>
      <div className="container-page py-10">
        <PawDivider className="mb-10" />
        {all.length === 0 ? (
          <div className="card px-6 py-14 text-center"><p className="text-lg font-semibold">The shop opens soon</p><p className="mt-1 text-sm text-gray-600">We are stocking the shelves. Meanwhile, book trusted care for your pet.</p><Link href={FIND_HREF} className="btn-primary mt-5">{FIND_LABEL}</Link></div>
        ) : current ? (
          <Grid items={bySlug.get(current.slug) ?? []} first />
        ) : (
          <div className="space-y-14">
            {filled.map((c, n) => {
              const items = bySlug.get(c.slug) ?? [];
              return (
                <section key={c.id} aria-labelledby={`cat-${c.slug}`}>
                  <div className="mb-5 flex items-end justify-between gap-4">
                    <div>
                      <h2 id={`cat-${c.slug}`} className="text-2xl font-semibold tracking-tight">{c.name}</h2>
                      {c.description && <p className="mt-1 max-w-2xl text-sm text-gray-600">{c.description}</p>}
                    </div>
                    {items.length > 8 && <Link href={`/shop?category=${c.slug}`} className="shrink-0 text-sm font-semibold text-brand hover:underline">See all {items.length}</Link>}
                  </div>
                  <Grid items={items.slice(0, 8)} first={n === 0} />
                </section>
              );
            })}
            {other.length > 0 && (
              <section aria-labelledby="cat-other">
                <h2 id="cat-other" className="mb-5 text-2xl font-semibold tracking-tight">More for your pet</h2>
                <Grid items={other} first={filled.length === 0} />
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
