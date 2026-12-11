'use client';

import { useEffect, useState } from 'react';

export type CartLine = { id: string; slug: string; name: string; price_inr: number; image_url: string | null; qty: number; stock: number };

const KEY = 'petixa-cart-v1';
const EVENT = 'petixa-cart';

export function readCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((l) => l && typeof l.id === 'string' && Number(l.qty) > 0) : [];
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}

export function addToCart(line: Omit<CartLine, 'qty'>, qty = 1) {
  const cart = readCart();
  const i = cart.findIndex((l) => l.id === line.id);
  const max = Math.min(20, Math.max(line.stock, 0));
  if (i >= 0) cart[i] = { ...cart[i], ...line, qty: Math.min(cart[i].qty + qty, max) };
  else cart.push({ ...line, qty: Math.min(qty, max) });
  writeCart(cart.filter((l) => l.qty > 0));
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const sync = () => setLines(readCart());
    sync();
    setReady(true);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return { lines, ready };
}
