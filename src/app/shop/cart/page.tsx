import Link from 'next/link';
import CartView from '@/components/shop/CartView';
import { PageHeader } from '@/components/ui';
import { getSessionProfile } from '@/lib/utils';
import { shopPaymentsLive } from '@/lib/shop';

export const metadata = { title: 'Your cart', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function CartPage() {
  const { user, profile } = await getSessionProfile();
  const prefill = {
    name: profile?.full_name ?? '', phone: String(profile?.phone ?? '').replace(/\D/g, '').slice(-10), email: profile?.email ?? user?.email ?? '',
    address_line: '', city: profile?.city ?? '', state: profile?.state ?? '', pincode: profile?.pincode ?? '',
  };
  return (
    <div className="container-page py-10">
      <Link href="/shop" className="text-sm font-medium text-brand hover:underline">← Keep shopping</Link>
      <PageHeader title="Your cart" action={user ? <Link href="/shop/orders" className="text-sm font-semibold text-brand underline">My orders</Link> : undefined} />
      <CartView signedIn={!!user} live={shopPaymentsLive()} prefill={prefill} />
    </div>
  );
}
