import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser, inr, fmtDateTime, type Row } from '@/lib/utils';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';

export const metadata = { title: 'Order', robots: { index: false, follow: false } };

export default async function OrderPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ message?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireUser(`/shop/orders/${id}`);
  const { data: o } = await supabase.from('shop_orders').select('*').eq('id', id).maybeSingle();
  if (!o) notFound();
  return (
    <div className="container-page max-w-3xl py-10">
      <Link href="/shop/orders" className="text-sm font-medium text-brand hover:underline">← My orders</Link>
      <PageHeader title={`Order ${o.order_code}`} subtitle={`Placed ${fmtDateTime(o.created_at)}`} action={<StatusBadge status={o.status} />} />
      <Flash message={sp.message} />
      <div className="card divide-y divide-line">
        {(o.items as Row[]).map((i) => (
          <div key={i.id} className="flex items-center justify-between gap-3 p-4 text-sm">
            <span><Link href={`/shop/${i.slug}`} className="font-semibold hover:text-brand">{i.name}</Link> × {i.qty}</span>
            <span className="font-semibold">{inr(i.price_inr * i.qty)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between p-4"><span className="font-semibold">Total paid</span><span className="text-lg font-semibold">{inr(o.total_inr)}</span></div>
      </div>
      <div className="card mt-5 p-5 text-sm">
        <h2 className="font-semibold">Delivering to</h2>
        <p className="mt-2 text-gray-700">{o.customer_name}, {o.phone}<br />{o.address_line}<br />{o.city}, {o.state} {o.pincode}</p>
      </div>
    </div>
  );
}
