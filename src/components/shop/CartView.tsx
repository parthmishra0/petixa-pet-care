'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, Lock, Minus, Plus, Trash2, PawPrint } from 'lucide-react';
import { useCart, writeCart, readCart } from '@/components/shop/cart';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay?: any;
  }
}

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function loadCheckout() {
  return new Promise<void>((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load the payment window. Check your connection and try again.'));
    document.body.appendChild(s);
  });
}

type Prefill = { name: string; phone: string; email: string; address_line: string; city: string; state: string; pincode: string };

export default function CartView({ signedIn, live, prefill }: { signedIn: boolean; live: boolean; prefill: Prefill }) {
  const router = useRouter();
  const { lines, ready } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const total = lines.reduce((s, l) => s + l.price_inr * l.qty, 0);

  const setQty = (id: string, qty: number) => writeCart(readCart().map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.min(qty, 20, l.stock || 20)) } : l)));
  const remove = (id: string) => writeCart(readCart().filter((l) => l.id !== id));

  async function checkout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const f = new FormData(e.currentTarget);
    const address = Object.fromEntries(['name', 'phone', 'email', 'address_line', 'city', 'state', 'pincode'].map((k) => [k, String(f.get(k) ?? '').trim()]));
    setBusy(true);
    try {
      const res = await fetch('/api/shop/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, qty: l.qty })), address }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Could not start your order.');
      await loadCheckout();
      const rzp = new window.Razorpay({
        key: data.key, amount: data.amount, currency: data.currency, order_id: data.orderId,
        name: 'Petixa Pet Care', description: `Order ${data.code}`, prefill: data.prefill, theme: { color: '#DC2626' },
        handler: async (r: Record<string, string>) => {
          const v = await fetch('/api/shop/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r) });
          if (v.ok) {
            writeCart([]);
            router.replace(`/shop/orders/${data.shopOrderId}?message=${encodeURIComponent('Payment received. Thank you for your order!')}`);
          } else {
            setError('We could not confirm the payment. If money was deducted, contact us with your order number ' + data.code + ' and we will sort it out.');
            setBusy(false);
          }
        },
        modal: { ondismiss: () => setBusy(false) },
      });
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setBusy(false);
    }
  }

  if (!ready) return <div className="card h-40 animate-pulse" aria-busy="true" />;
  if (!lines.length) {
    return (
      <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
        <PawPrint className="h-8 w-8 text-brand" aria-hidden />
        <p className="font-semibold">Your cart is empty</p>
        <Link href="/shop" className="btn-primary mt-2">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="card divide-y divide-line">
        {lines.map((l) => (
          <div key={l.id} className="flex items-center gap-4 p-4">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-brand-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {l.image_url && <img src={l.image_url} alt="" className="h-full w-full object-cover" />}
            </span>
            <div className="min-w-0 flex-1">
              <Link href={`/shop/${l.slug}`} className="line-clamp-2 font-semibold hover:text-brand">{l.name}</Link>
              <p className="text-sm text-gray-600">{inr(l.price_inr)} each</p>
            </div>
            <div className="flex items-center rounded-lg border border-line">
              <button type="button" aria-label={`One less ${l.name}`} className="p-2 disabled:opacity-40" onClick={() => setQty(l.id, l.qty - 1)} disabled={l.qty <= 1 || busy}><Minus className="h-3.5 w-3.5" /></button>
              <span className="w-8 text-center text-sm font-semibold">{l.qty}</span>
              <button type="button" aria-label={`One more ${l.name}`} className="p-2 disabled:opacity-40" onClick={() => setQty(l.id, l.qty + 1)} disabled={busy || l.qty >= Math.min(20, l.stock || 20)}><Plus className="h-3.5 w-3.5" /></button>
            </div>
            <p className="hidden w-24 text-right font-semibold sm:block">{inr(l.price_inr * l.qty)}</p>
            <button type="button" aria-label={`Remove ${l.name}`} className="p-2 text-gray-500 hover:text-brand" onClick={() => remove(l.id)} disabled={busy}><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>

      <div className="card h-fit p-5">
        <div className="flex items-center justify-between text-sm"><span>Subtotal</span><span className="font-semibold">{inr(total)}</span></div>
        <div className="mt-1 flex items-center justify-between text-sm"><span>Delivery</span><span className="font-semibold">Free</span></div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-lg"><span className="font-semibold">Total</span><span className="font-semibold">{inr(total)}</span></div>

        {!live ? (
          <p className="mt-5 rounded-lg border border-line bg-surface px-3 py-3 text-sm text-gray-700">Online payment is being set up and opens very soon. Your cart is saved on this device.</p>
        ) : !signedIn ? (
          <div className="mt-5 space-y-2">
            <p className="text-sm text-gray-600">Sign in so we can keep your order and send you updates.</p>
            <Link href="/login?next=/shop/cart" className="btn-primary w-full">Sign in to check out</Link>
            <Link href="/signup?next=/shop/cart" className="btn-outline w-full">Create an account</Link>
          </div>
        ) : (
          <form onSubmit={checkout} className="mt-5 space-y-3">
            <h2 className="font-semibold">Delivery details</h2>
            <div><label className="label" htmlFor="c-name">Full name</label><input id="c-name" name="name" required minLength={2} defaultValue={prefill.name} className="input" autoComplete="name" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label" htmlFor="c-phone">Mobile</label><input id="c-phone" name="phone" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} defaultValue={prefill.phone} className="input" autoComplete="tel-national" /></div>
              <div><label className="label" htmlFor="c-pin">PIN code</label><input id="c-pin" name="pincode" required inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} defaultValue={prefill.pincode} className="input" autoComplete="postal-code" /></div>
            </div>
            <div><label className="label" htmlFor="c-email">Email (for the receipt)</label><input id="c-email" name="email" type="email" defaultValue={prefill.email} className="input" autoComplete="email" /></div>
            <div><label className="label" htmlFor="c-addr">Address</label><textarea id="c-addr" name="address_line" required minLength={5} rows={2} defaultValue={prefill.address_line} className="input" autoComplete="street-address" placeholder="House, street, area, landmark" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label" htmlFor="c-city">City</label><input id="c-city" name="city" required defaultValue={prefill.city} className="input" autoComplete="address-level2" /></div>
              <div><label className="label" htmlFor="c-state">State</label><input id="c-state" name="state" required defaultValue={prefill.state} className="input" autoComplete="address-level1" /></div>
            </div>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}
            <button className="btn-primary w-full" disabled={busy}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}Pay {inr(total)}</button>
            <p className="text-center text-xs text-gray-500">Secure payment by Razorpay: card, UPI or netbanking</p>
          </form>
        )}
      </div>
    </div>
  );
}
