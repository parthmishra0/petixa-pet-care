'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/components/shop/cart';

export default function CartLink() {
  const { lines } = useCart();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  return (
    <Link href="/shop/cart" className="btn-outline btn-sm">
      <ShoppingBag className="h-4 w-4" />Cart{n > 0 && <span className="ml-1 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-white">{n}</span>}
    </Link>
  );
}
