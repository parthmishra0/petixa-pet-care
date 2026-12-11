import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import ShopTabs from '@/components/admin/ShopTabs';
import { toggleProduct } from '@/app/actions/shop';
import { inr, type Row } from '@/lib/utils';
import { shopPaymentsLive } from '@/lib/shop';

export const metadata = { title: 'Shop' };

export default async function ShopAdmin({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; category?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data: cats } = await supabase.from('shop_categories').select('id, name').order('sort_order').order('name').limit(1000);
  const cat = (cats ?? []).find((c) => c.id === sp.category) ?? null;
  let q = supabase.from('shop_products').select('id, slug, name, category, price_inr, stock, is_active, image_url, cat:shop_categories(name)').order('sort_order').order('created_at', { ascending: false }).limit(2000);
  if (cat) q = q.eq('category_id', cat.id);
  const { data } = await q;
  const live = shopPaymentsLive();
  return (
    <div className="container-page py-10">
      <PageHeader title="Shop" subtitle="Add products, set prices and stock, and see orders." action={<Link href={cat ? `/admin/shop/new?category=${cat.id}` : '/admin/shop/new'} className="btn-primary">Add product</Link>} />
      <Flash error={sp.error} message={sp.message} />
      {!live && <p className="mb-5 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-gray-700">Online payment is off. Customers can browse and fill a cart, but checkout opens only after the Razorpay keys are added in Vercel.</p>}
      <ShopTabs on="products" />
      {(cats?.length ?? 0) > 0 && (
        <form className="mb-4 flex flex-wrap items-center gap-2 text-sm">
          <label htmlFor="category" className="font-medium">Category</label>
          <select id="category" name="category" defaultValue={cat?.id ?? ''} className="input w-auto py-1.5">
            <option value="">All categories</option>
            {(cats ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button className="btn-outline btn-sm">Show</button>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Product</th><th className="th">Category</th><th className="th">Price</th><th className="th">Stock</th><th className="th">In shop</th></tr></thead>
          <tbody className="divide-y divide-line">
            {!data?.length && <tr><td colSpan={5} className="td py-10 text-center text-gray-500">No products yet. <Link href="/admin/shop/new" className="font-semibold text-brand underline">Add the first one</Link>.</td></tr>}
            {(data ?? []).map((p: Row) => (
              <tr key={p.id}>
                <td className="td">
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 shrink-0 overflow-hidden rounded border border-line bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.image_url && <img src={p.image_url} alt="" className="h-full w-full object-cover" />}
                    </span>
                    <Link href={`/admin/shop/${p.id}`} className="font-semibold text-brand hover:underline">{p.name}</Link>
                  </div>
                </td>
                <td className="td">{p.cat?.name ?? p.category}</td>
                <td className="td font-semibold">{inr(p.price_inr)}</td>
                <td className={`td ${p.stock === 0 ? 'font-semibold text-red-700' : ''}`}>{p.stock === 0 ? 'Out of stock' : p.stock}</td>
                <td className="td">
                  <form action={toggleProduct} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={p.id} />
                    <input type="hidden" name="show" value={p.is_active ? 'no' : 'yes'} />
                    <span className={`badge ${p.is_active ? 'bg-sage-soft text-sage' : 'bg-gray-200 text-gray-600'}`}>{p.is_active ? 'Showing' : 'Hidden'}</span>
                    <button className="text-xs font-semibold text-gray-600 underline">{p.is_active ? 'Hide' : 'Show'}</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
