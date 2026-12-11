import Link from 'next/link';
import { requireUser, inr, fmtDateTime, type Row } from '@/lib/utils';
import { Empty, PageHeader, StatusBadge } from '@/components/ui';

export const metadata = { title: 'My orders', robots: { index: false, follow: false } };

export default async function MyOrders() {
  const { supabase, user } = await requireUser('/shop/orders');
  const { data } = await supabase.from('shop_orders').select('id, order_code, total_inr, status, created_at, items').eq('customer_id', user.id).neq('status', 'pending_payment').order('created_at', { ascending: false }).limit(100);
  return (
    <div className="container-page py-10">
      <PageHeader title="My orders" action={<Link href="/shop" className="btn-outline btn-sm">Shop</Link>} />
      {!data?.length ? <Empty title="No orders yet" hint="Orders you place in the shop show up here." href="/shop" cta="Browse the shop" /> : (
        <div className="card divide-y divide-line">
          {data.map((o: Row) => (
            <Link key={o.id} href={`/shop/orders/${o.id}`} className="flex flex-wrap items-center gap-3 p-4 hover:bg-surface">
              <span className="font-mono text-sm font-semibold text-brand">{o.order_code}</span>
              <span className="text-sm text-gray-600">{fmtDateTime(o.created_at)} · {(o.items as Row[]).reduce((s, i) => s + i.qty, 0)} items</span>
              <span className="ml-auto font-semibold">{inr(o.total_inr)}</span>
              <StatusBadge status={o.status} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
