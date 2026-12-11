import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader, StatusBadge } from '@/components/ui';
import ShopTabs from '@/components/admin/ShopTabs';
import { updateOrder } from '@/app/actions/shop';
import { inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { ORDER_STATUSES } from '@/lib/shop';

export const metadata = { title: 'Shop orders' };

export default async function ShopOrders({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; status?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const filter = (ORDER_STATUSES as readonly string[]).includes(sp.status ?? '') ? sp.status! : '';
  let q = supabase.from('shop_orders').select('*').order('created_at', { ascending: false }).limit(200);
  q = filter ? q.eq('status', filter) : q.neq('status', 'pending_payment');
  const { data } = await q;
  const tabs: Array<[string, string]> = [['', 'All paid'], ['paid', 'New'], ['packed', 'Packed'], ['shipped', 'Shipped'], ['delivered', 'Delivered'], ['pending_payment', 'Unpaid attempts']];
  return (
    <div className="container-page py-10">
      <PageHeader title="Shop" subtitle="Orders placed in the shop. Newest first." />
      <Flash error={sp.error} message={sp.message} />
      <ShopTabs on="orders" />
      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map(([k, l]) => <Link key={k} href={k ? `/admin/shop/orders?status=${k}` : '/admin/shop/orders'} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${filter === k ? 'bg-ink text-white' : 'bg-surface text-gray-700 hover:bg-white'}`}>{l}</Link>)}
      </div>
      {!data?.length ? <div className="card px-6 py-12 text-center text-sm text-gray-500">No orders here yet.</div> : (
        <div className="space-y-4">
          {data.map((o: Row) => (
            <div key={o.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-sm font-semibold">{o.order_code}</span>
                <StatusBadge status={o.status} />
                <span className="text-sm text-gray-600">{fmtDateTime(o.paid_at ?? o.created_at)}</span>
                <span className="ml-auto text-lg font-semibold">{inr(o.total_inr)}</span>
              </div>
              <div className="mt-3 grid gap-4 text-sm md:grid-cols-2">
                <ul className="space-y-1">{(o.items as Row[]).map((i) => <li key={i.id}>{i.qty} × {i.name} <span className="text-gray-500">({inr(i.price_inr)})</span></li>)}</ul>
                <p className="text-gray-700">{o.customer_name} · <a href={`tel:+91${o.phone}`} className="text-brand underline">{o.phone}</a>{o.email && <> · {o.email}</>}<br />{o.address_line}, {o.city}, {o.state} {o.pincode}</p>
              </div>
              {o.razorpay_payment_id && <p className="mt-2 font-mono text-xs text-gray-500">Razorpay payment {o.razorpay_payment_id}</p>}
              {o.status !== 'pending_payment' && (
                <form action={updateOrder} className="mt-4 flex flex-wrap items-end gap-3 border-t border-line pt-4">
                  <input type="hidden" name="id" value={o.id} />
                  <div><label className="label" htmlFor={`s-${o.id}`}>Status</label>
                    <select id={`s-${o.id}`} name="status" defaultValue={o.status} className="input w-40">{ORDER_STATUSES.filter((s) => s !== 'pending_payment').map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
                  </div>
                  <div className="min-w-[200px] flex-1"><label className="label" htmlFor={`n-${o.id}`}>Note (only admins see this)</label><input id={`n-${o.id}`} name="admin_note" defaultValue={o.admin_note} maxLength={1000} className="input" placeholder="Courier and tracking number, etc." /></div>
                  <button className="btn-outline btn-sm">Save</button>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
