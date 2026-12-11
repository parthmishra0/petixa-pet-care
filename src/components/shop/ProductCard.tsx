import Link from 'next/link';
import { PawPrint } from 'lucide-react';
import Photo from '@/components/Photo';
import { inr } from '@/lib/utils';
import { discountPercent, type Product } from '@/lib/shop';

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const off = discountPercent(p);
  return (
    <Link href={`/shop/${p.slug}`} className="card group flex h-full flex-col overflow-hidden transition">
      <div className="relative aspect-square bg-brand-soft">
        {p.image_url ? <Photo src={p.image_url} alt={p.name} priority={priority} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" /> : <span className="absolute inset-0 grid place-items-center"><PawPrint className="h-10 w-10 text-brand/40" aria-hidden /></span>}
        {off > 0 && <span className="badge absolute left-3 top-3 bg-brand text-white">{off}% off</span>}
        {p.stock <= 0 && <span className="badge absolute right-3 top-3 bg-white text-gray-700">Out of stock</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium text-gray-500">{p.category}</span>
        <h2 className="mt-1 line-clamp-2 font-semibold group-hover:text-brand">{p.name}</h2>
        <p className="mt-auto pt-3">
          <span className="text-lg font-semibold">{inr(p.price_inr)}</span>
          {off > 0 && <span className="ml-2 text-sm text-gray-500 line-through">{inr(p.mrp_inr)}</span>}
        </p>
      </div>
    </Link>
  );
}
