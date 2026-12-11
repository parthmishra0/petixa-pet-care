import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { Flash, PageHeader } from '@/components/ui';
import ProductForm from '@/components/admin/ProductForm';
import type { Product } from '@/lib/shop';

export const metadata = { title: 'Edit product' };

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const { supabase } = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [{ data }, { data: cats }] = await Promise.all([
    supabase.from('shop_products').select('*').eq('id', id).maybeSingle(),
    supabase.from('shop_products').select('category').limit(1000),
  ]);
  if (!data) notFound();
  const categories = [...new Set((cats ?? []).map((r) => r.category as string))].sort();
  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/admin/shop" className="text-sm font-medium text-brand hover:underline">← All products</Link>
      <PageHeader title="Edit product" />
      <Flash error={sp.error} message={sp.message} />
      <ProductForm product={data as Product} categories={categories} />
    </div>
  );
}
