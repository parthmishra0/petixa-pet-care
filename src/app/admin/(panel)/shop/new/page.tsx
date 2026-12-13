import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import ProductForm from '@/components/admin/ProductForm';

export const metadata = { title: 'Add product' };

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; category?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('shop_categories').select('id, name, is_active').order('sort_order').order('name').limit(1000);
  const categories = data ?? [];
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/shop" className="text-sm font-medium text-brand hover:underline">← All products</Link>
      <PageHeader title="Add product" />
      <Flash error={sp.error} message={sp.message} />
      {categories.length === 0 && <p className="mb-5 rounded-lg border border-line bg-surface px-4 py-3 text-sm text-gray-700">Every product sits in a category. <Link href="/admin/shop/categories" className="font-semibold text-brand underline">Add your first category</Link>, like Leash or Collar, then come back here.</p>}
      <ProductForm categories={categories} preset={sp.category} />
    </div>
  );
}
