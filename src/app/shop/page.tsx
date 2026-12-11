import Link from 'next/link';
import { Eyebrow } from '@/components/sections';
import { PawDivider } from '@/components/art';
import ProductCard from '@/components/shop/ProductCard';
import CartLink from '@/components/shop/CartLink';
import { listProducts } from '@/lib/shop';
import { pageMeta } from '@/lib/seo';

export const generateMetadata = () => pageMeta({ title: 'Shop pet essentials', description: 'Food, treats, grooming and everyday essentials for your pet, picked by the Petixa team and delivered across India.', path: '/shop' });

export default async function Shop({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams;
  const all = await listProducts();
  const categories = [...new Set(all.map((p) => p.category))].sort();
  const cat = sp.category && categories.includes(sp.category) ? sp.category : '';
  const products = cat ? all.filter((p) => p.category === cat) : all;
  const chip = (on: boolean) => `rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`;
  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Eyebrow>Shop</Eyebrow>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Pet essentials</h1>
              <p className="mt-3 max-w-2xl text-lg text-gray-600">Food, treats, grooming and everyday care, picked by the people who look after pets every day.</p>
            </div>
            <CartLink />
          </div>
          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/shop" className={chip(!cat)}>All</Link>
              {categories.map((c) => <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} className={chip(cat === c)}>{c}</Link>)}
            </div>
          )}
        </div>
      </section>
      <div className="container-page py-10">
        <PawDivider className="mb-10" />
        {products.length === 0 ? (
          <div className="card px-6 py-14 text-center"><p className="text-lg font-semibold">The shop opens soon</p><p className="mt-1 text-sm text-gray-600">We are stocking the shelves. Meanwhile, book trusted care for your pet.</p><Link href="/providers" className="btn-primary mt-5">Find a partner</Link></div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
            {products.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}
          </div>
        )}
      </div>
    </div>
  );
}
