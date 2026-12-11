'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { addToCart, type CartLine } from '@/components/shop/cart';

export default function AddToCart({ product }: { product: Omit<CartLine, 'qty'> }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const max = Math.min(20, product.stock);
  if (product.stock <= 0) return <p className="rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-gray-600">Out of stock</p>;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-lg border border-line">
          <button type="button" aria-label="One less" className="p-2.5 disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}><Minus className="h-4 w-4" /></button>
          <span className="w-10 text-center font-semibold" aria-live="polite">{qty}</span>
          <button type="button" aria-label="One more" className="p-2.5 disabled:opacity-40" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={qty >= max}><Plus className="h-4 w-4" /></button>
        </div>
        <button type="button" className="btn-primary" onClick={() => { addToCart(product, qty); setAdded(true); }}>
          {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}{added ? 'Added to cart' : 'Add to cart'}
        </button>
      </div>
      {added && <Link href="/shop/cart" className="inline-block text-sm font-semibold text-brand underline">Go to cart</Link>}
      {product.stock <= 5 && <p className="text-xs font-medium text-gray-600">Only {product.stock} left</p>}
    </div>
  );
}
