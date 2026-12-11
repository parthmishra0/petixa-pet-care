import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import CategoryForm from '@/components/admin/CategoryForm';
import { deleteCategory } from '@/app/actions/shop';
import { inr } from '@/lib/utils';

export const metadata = { title: 'Edit category' };

export default async function EditCategory({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const [{ data: cat }, { data: prods }] = await Promise.all([
    supabase.from('shop_categories').select('id, name, slug, description, image_url, sort_order, is_active').eq('id', id).maybeSingle(),
    supabase.from('shop_products').select('id, name, price_inr, stock, is_active').eq('category_id', id).order('sort_order').order('created_at', { ascending: false }).limit(2000),
  ]);
  if (!cat) notFound();
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/shop/categories" className="text-sm font-medium text-brand hover:underline">← All categories</Link>
      <PageHeader title={cat.name} subtitle={`${prods?.length ?? 0} product${prods?.length === 1 ? '' : 's'} in this category`} action={<Link href={`/admin/shop/new?category=${cat.id}`} className="btn-primary">Add product here</Link>} />
      <Flash error={sp.error} message={sp.message} />
      <div className="card mb-8 overflow-x-auto">
        <table className="w-full min-w-[480px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Product</th><th className="th">Price</th><th className="th">Stock</th><th className="th">In shop</th></tr></thead>
          <tbody className="divide-y divide-line">
            {!prods?.length && <tr><td colSpan={4} className="td py-8 text-center text-gray-500">No products here yet. <Link href={`/admin/shop/new?category=${cat.id}`} className="font-semibold text-brand underline">Add the first one</Link>.</td></tr>}
            {(prods ?? []).map((p) => (
              <tr key={p.id}>
                <td className="td"><Link href={`/admin/shop/${p.id}`} className="font-semibold text-brand hover:underline">{p.name}</Link></td>
                <td className="td font-semibold">{inr(p.price_inr)}</td>
                <td className={`td ${p.stock === 0 ? 'font-semibold text-red-700' : ''}`}>{p.stock === 0 ? 'Out of stock' : p.stock}</td>
                <td className="td">{p.is_active ? 'Showing' : 'Hidden'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mb-3 text-lg font-semibold">Category details</h2>
      <CategoryForm category={cat} />
      <form action={deleteCategory} className="mt-10 flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
        <input type="hidden" name="id" value={cat.id} />
        <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" />Delete this category. It must have no products. To take it off the shop for now, untick &quot;Show this category&quot; instead.</label>
        <button className="btn-outline btn-sm border-red-300 text-red-800">Delete category</button>
      </form>
    </div>
  );
}
