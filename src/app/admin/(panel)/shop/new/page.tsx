import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import ProductForm from '@/components/admin/ProductForm';

export const metadata = { title: 'Add product' };

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from('shop_products').select('category').limit(1000);
  const categories = [...new Set((data ?? []).map((r) => r.category as string))].sort();
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/shop" className="text-sm font-medium text-brand hover:underline">← All products</Link>
      <PageHeader title="Add product" />
      <Flash error={sp.error} message={sp.message} />
      <ProductForm categories={categories} />
    </div>
  );
}
