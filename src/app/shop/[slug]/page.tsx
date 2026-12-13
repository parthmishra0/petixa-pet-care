import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PawPrint, Truck, ShieldCheck } from 'lucide-react';
import Photo from '@/components/Photo';
import AddToCart from '@/components/shop/AddToCart';
import CartLink from '@/components/shop/CartLink';
import { getProduct, discountPercent } from '@/lib/shop';
import { inr } from '@/lib/utils';
import { pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: 'Product not found' };
  const desc = p.description.replace(/[#*_>`\[\]()]/g, '').trim().slice(0, 155) || `${p.name} from the Petixa shop.`;
  return pageMeta({ title: p.name, description: desc, path: `/shop/${p.slug}`, image: p.image_url });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const off = discountPercent(p);
  return (
    <div className="container-page py-10">
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link href="/shop" className="text-sm font-medium text-brand hover:underline">← All products</Link>
        <CartLink />
      </div>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="card relative aspect-square overflow-hidden bg-brand-soft">
          {p.image_url ? <Photo src={p.image_url} alt={p.name} priority sizes="(min-width: 768px) 50vw, 100vw" /> : <span className="absolute inset-0 grid place-items-center"><PawPrint className="h-16 w-16 text-brand/40" aria-hidden /></span>}
        </div>
        <div>
          <Link href={p.category_slug ? `/shop?category=${p.category_slug}` : '/shop'} className="badge bg-surface text-ink">{p.category}</Link>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h1>
          <p className="mt-4">
            <span className="text-3xl font-semibold">{inr(p.price_inr)}</span>
            {off > 0 && <><span className="ml-3 text-lg text-gray-500 line-through">{inr(p.mrp_inr)}</span><span className="ml-2 text-sm font-semibold text-brand">{off}% off</span></>}
          </p>
          <p className="mt-1 text-xs text-gray-500">Inclusive of all taxes</p>
          <div className="mt-6">
            <AddToCart product={{ id: p.id, slug: p.slug, name: p.name, price_inr: p.price_inr, image_url: p.image_url, stock: p.stock }} />
          </div>
          <ul className="mt-6 space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand" aria-hidden />Delivered to your door across India</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" aria-hidden />Secure payment by card, UPI or netbanking</li>
          </ul>
          {p.description && <div className="prose prose-sm mt-8 max-w-none"><ReactMarkdown remarkPlugins={[remarkGfm]}>{p.description}</ReactMarkdown></div>}
        </div>
      </div>
    </div>
  );
}
