import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import ShopTabs from '@/components/admin/ShopTabs';
import CategoryForm from '@/components/admin/CategoryForm';
import { toggleCategory } from '@/app/actions/shop';

export const metadata = { title: 'Shop categories' };

export default async function ShopCategories({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const [{ data: cats }, { data: prods }] = await Promise.all([
    supabase.from('shop_categories').select('id, name, slug, is_active, sort_order').order('sort_order').order('name').limit(1000),
    supabase.from('shop_products').select('category_id').limit(5000),
  ]);
  const count = new Map<string, number>();
  for (const p of prods ?? []) if (p.category_id) count.set(p.category_id, (count.get(p.category_id) ?? 0) + 1);
  return (
    <div className="container-page py-10">
      <PageHeader title="Shop" subtitle="Make as many categories as you like, then add products inside each one." />
      <Flash error={sp.error} message={sp.message} />
      <ShopTabs on="categories" />
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead className="border-b border-line bg-surface"><tr><th className="th">Category</th><th className="th">Products</th><th className="th">In shop</th><th className="th"><span className="sr-only">Add</span></th></tr></thead>
            <tbody className="divide-y divide-line">
              {!cats?.length && <tr><td colSpan={4} className="td py-10 text-center text-gray-500">No categories yet. Add the first one with the form.</td></tr>}
              {(cats ?? []).map((c) => (
                <tr key={c.id}>
                  <td className="td"><Link href={`/admin/shop/categories/${c.id}`} className="font-semibold text-brand hover:underline">{c.name}</Link></td>
                  <td className="td"><Link href={`/admin/shop?category=${c.id}`} className="hover:underline">{count.get(c.id) ?? 0}</Link></td>
                  <td className="td">
                    <form action={toggleCategory} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={c.id} />
                      <input type="hidden" name="show" value={c.is_active ? 'no' : 'yes'} />
                      <span className={`badge ${c.is_active ? 'bg-sage-soft text-sage' : 'bg-gray-200 text-gray-600'}`}>{c.is_active ? 'Showing' : 'Hidden'}</span>
                      <button className="text-xs font-semibold text-gray-600 underline">{c.is_active ? 'Hide' : 'Show'}</button>
                    </form>
                  </td>
                  <td className="td text-right"><Link href={`/admin/shop/new?category=${c.id}`} className="btn-outline btn-sm">Add product</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">Add a category</h2>
          <CategoryForm />
        </div>
      </div>
    </div>
  );
}
