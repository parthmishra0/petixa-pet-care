import { saveCategory } from '@/app/actions/shop';
import { ImageField } from '@/components/admin/Fields';

type Cat = { id: string; name: string; slug: string; description: string; image_url: string | null; sort_order: number; is_active: boolean };

export default function CategoryForm({ category }: { category?: Cat }) {
  return (
    <form action={saveCategory} className="card space-y-4 p-6">
      {category && <input type="hidden" name="id" value={category.id} />}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2"><label className="label" htmlFor="name">Category name</label><input id="name" name="name" defaultValue={category?.name} required maxLength={60} placeholder="For example: Leash, Collar, Wearables" className="input" /></div>
        <div><label className="label" htmlFor="sort_order">Display order</label><input id="sort_order" name="sort_order" type="number" step={1} defaultValue={category?.sort_order ?? 0} className="input" /><p className="mt-1 text-xs text-gray-500">Lower numbers show first.</p></div>
      </div>
      <div><label className="label" htmlFor="description">Short description (optional)</label><input id="description" name="description" defaultValue={category?.description} maxLength={500} placeholder="Shown under the category name in the shop" className="input" /></div>
      {category && (
        <>
          <ImageField name="image_url" label="Picture (optional)" defaultValue={category.image_url ?? ''} folder="shop-categories" />
          <div><label className="label" htmlFor="slug">URL slug</label><input id="slug" name="slug" defaultValue={category.slug} className="input font-mono" /><p className="mt-1 text-xs text-gray-500">The shop link becomes /shop?category=this-slug.</p></div>
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" name="is_active" defaultChecked={category.is_active} className="accent-brand" />Show this category and its products in the shop</label>
        </>
      )}
      <button className="btn-primary">{category ? 'Save category' : 'Add category'}</button>
    </form>
  );
}
