import Link from 'next/link';
import { saveProduct, deleteProduct } from '@/app/actions/shop';
import { ImageField } from '@/components/admin/Fields';
import MarkdownEditor from '@/components/admin/MarkdownEditor';
import type { Product } from '@/lib/shop';

type Cat = { id: string; name: string; is_active: boolean };

export default function ProductForm({ product, categories, preset }: { product?: Pick<Product, 'id' | 'name' | 'slug' | 'description' | 'category_id' | 'price_inr' | 'mrp_inr' | 'image_url' | 'stock' | 'is_active' | 'sort_order'>; categories: Cat[]; preset?: string }) {
  const chosen = product?.category_id ?? (categories.some((c) => c.id === preset) ? preset : '');
  return (
    <>
      <form action={saveProduct} className="space-y-5">
        {product && <input type="hidden" name="id" value={product.id} />}
        <div className="card space-y-4 p-6">
          <div><label className="label" htmlFor="name">Product name</label><input id="name" name="name" defaultValue={product?.name} required className="input" /></div>
          <ImageField name="image_url" label="Photo" defaultValue={product?.image_url ?? ''} folder="products" hint="Square photos (1:1) look best." />
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="label" htmlFor="price_inr">Price (₹)</label><input id="price_inr" name="price_inr" type="number" min={1} step={1} required defaultValue={product?.price_inr} className="input" /></div>
            <div><label className="label" htmlFor="mrp_inr">MRP (₹, optional)</label><input id="mrp_inr" name="mrp_inr" type="number" min={1} step={1} defaultValue={product?.mrp_inr ?? ''} className="input" /><p className="mt-1 text-xs text-gray-500">Shown crossed out when higher than the price.</p></div>
            <div><label className="label" htmlFor="stock">In stock</label><input id="stock" name="stock" type="number" min={0} step={1} required defaultValue={product?.stock ?? 0} className="input" /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="category_id">Category</label>
              <select id="category_id" name="category_id" required defaultValue={chosen ?? ''} className="input">
                <option value="" disabled>Pick a category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}{c.is_active ? '' : ' (hidden)'}</option>)}
              </select>
              <p className="mt-1 text-xs text-gray-500"><Link href="/admin/shop/categories" className="font-semibold text-brand underline">Add a category</Link></p>
            </div>
            <div><label className="label" htmlFor="slug">URL slug</label><input id="slug" name="slug" defaultValue={product?.slug} placeholder="built from the name" className="input font-mono" /></div>
            <div><label className="label" htmlFor="sort_order">Display order</label><input id="sort_order" name="sort_order" type="number" step={1} defaultValue={product?.sort_order ?? 0} className="input" /><p className="mt-1 text-xs text-gray-500">Lower numbers show first.</p></div>
          </div>
          <div><label className="label" htmlFor="description">Description</label><MarkdownEditor name="description" defaultValue={product?.description} /></div>
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} className="accent-brand" />Show this product in the shop</label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn-primary">Save product</button>
          {product?.is_active && <Link href={`/shop/${product.slug}`} target="_blank" className="ml-auto text-sm font-semibold text-brand underline">View in shop ↗</Link>}
        </div>
      </form>
      {product && (
        <form action={deleteProduct} className="mt-10 flex flex-wrap items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <input type="hidden" name="id" value={product.id} />
          <label className="flex items-center gap-2"><input type="checkbox" name="confirm" value="yes" />Delete this product permanently. To take it off sale for now, untick &quot;Show this product&quot; instead.</label>
          <button className="btn-outline btn-sm border-red-300 text-red-800">Delete product</button>
        </form>
      )}
    </>
  );
}
