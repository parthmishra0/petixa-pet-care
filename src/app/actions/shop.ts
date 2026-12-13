'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin';
import { fail, done } from '@/lib/utils';
import { slugify } from '@/lib/blog';
import { safeLink } from '@/lib/theme';
import { ORDER_STATUSES } from '@/lib/shop';

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const int = (f: FormData, k: string) => { const s = str(f, k).replace(/[,₹\s]/g, ''); return s === '' ? null : Number(s); };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const productSchema = z.object({
  name: z.string().min(2, 'Add a product name.').max(160),
  description: z.string().max(5000, 'The description is too long (5000 characters max).'),
  price_inr: z.number({ invalid_type_error: 'Enter the price in rupees.' }).int('Use a whole rupee price.').min(1, 'The price must be at least ₹1.').max(1000000),
  mrp_inr: z.number().int('Use a whole rupee MRP.').min(1).max(1000000).nullable(),
  stock: z.number({ invalid_type_error: 'Enter how many are in stock.' }).int().min(0, 'Stock cannot be negative.').max(100000),
  sort_order: z.number().int().min(-1000).max(1000),
});

function refresh(slug?: string) {
  revalidateTag('shop');
  revalidatePath('/shop');
  if (slug) revalidatePath(`/shop/${slug}`);
}

export async function saveProduct(formData: FormData) {
  const id = str(formData, 'id');
  const back = id ? `/admin/shop/${id}` : '/admin/shop/new';
  const { supabase } = await requireAdmin();
  const category_id = str(formData, 'category_id');
  if (!UUID.test(category_id)) fail(back, 'Pick a category. Add one under Categories first if the list is empty.');
  const { data: cat } = await supabase.from('shop_categories').select('name').eq('id', category_id).maybeSingle();
  if (!cat) fail(back, 'That category no longer exists. Pick another one.');
  const parsed = productSchema.safeParse({
    name: str(formData, 'name'), description: String(formData.get('description') ?? ''),
    price_inr: int(formData, 'price_inr'), mrp_inr: int(formData, 'mrp_inr'), stock: int(formData, 'stock') ?? 0, sort_order: int(formData, 'sort_order') ?? 0,
  });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? 'Check the form.');
  const v = parsed.data!;
  if (v.mrp_inr !== null && v.mrp_inr < v.price_inr) fail(back, 'The MRP should be the same as or higher than the price. Leave it empty if there is no discount.');
  const slug = slugify(str(formData, 'slug') || v.name);
  if (!slug) fail(back, 'The URL slug needs letters or numbers.');
  const image = safeLink(str(formData, 'image_url'));
  if (image === null) fail(back, 'The image must be an https:// address or an uploaded file.');
  const is_active = formData.get('is_active') === 'on';

  let oldSlug: string | undefined;
  if (id) {
    const { data } = await supabase.from('shop_products').select('slug').eq('id', id).maybeSingle();
    if (!data) fail('/admin/shop', 'That product no longer exists.');
    oldSlug = data!.slug;
  }
  const row = { ...v, slug, image_url: image || null, is_active, category_id, category: cat!.name };
  const res = id
    ? await supabase.from('shop_products').update(row).eq('id', id).select('id').maybeSingle()
    : await supabase.from('shop_products').insert(row).select('id').maybeSingle();
  if (res.error) console.error('[admin] saveProduct failed', res.error.code, res.error.message);
  if (res.error) fail(back, res.error.code === '23505' ? 'Another product already uses that URL slug. Change the slug.' : 'Could not save the product.');
  if (!res.data) fail(back, 'The product was not saved. Sign out and back in as an admin.');
  refresh(slug);
  if (oldSlug && oldSlug !== slug) revalidatePath(`/shop/${oldSlug}`);
  done(`/admin/shop/${res.data!.id}`, is_active ? 'Product saved and showing in the shop.' : 'Product saved. It is hidden from the shop.');
}

export async function toggleProduct(formData: FormData) {
  const id = str(formData, 'id');
  const { supabase } = await requireAdmin();
  const show = formData.get('show') === 'yes';
  const { data, error } = await supabase.from('shop_products').update({ is_active: show }).eq('id', id).select('slug').maybeSingle();
  if (error || !data) fail('/admin/shop', 'Could not update the product.');
  refresh(data!.slug);
  done('/admin/shop', show ? 'Product is now showing in the shop.' : 'Product hidden from the shop.');
}

export async function deleteProduct(formData: FormData) {
  const id = str(formData, 'id');
  const back = id ? `/admin/shop/${id}` : '/admin/shop';
  const { supabase } = await requireAdmin();
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm you want to delete this product.');
  const { data: gone, error } = await supabase.from('shop_products').delete().eq('id', id).select('slug');
  if (error || !gone?.length) fail(back, 'Could not delete the product.');
  refresh(gone![0].slug);
  redirect('/admin/shop?message=' + encodeURIComponent('Product deleted. Past orders keep their details.'));
}

export async function updateOrder(formData: FormData) {
  const id = str(formData, 'id');
  const { supabase } = await requireAdmin();
  const status = str(formData, 'status');
  if (!(ORDER_STATUSES as readonly string[]).includes(status) || status === 'pending_payment') fail('/admin/shop/orders', 'Pick a valid status.');
  const note = str(formData, 'admin_note').slice(0, 1000);
  const { data: cur } = await supabase.from('shop_orders').select('status').eq('id', id).maybeSingle();
  if (!cur) fail('/admin/shop/orders', 'That order no longer exists.');
  if (cur!.status === 'pending_payment') fail('/admin/shop/orders', 'This order was never paid, so its status cannot be changed.');
  const { error } = await supabase.from('shop_orders').update({ status, admin_note: note }).eq('id', id);
  if (error) fail('/admin/shop/orders', 'Could not update the order.');
  done('/admin/shop/orders', 'Order updated.');
}

const categorySchema = z.object({
  name: z.string().min(2, 'Give the category a name, like Leash or Collar.').max(60, 'Keep the category name under 60 characters.'),
  description: z.string().max(500, 'Keep the description under 500 characters.'),
  sort_order: z.number({ invalid_type_error: 'The display order must be a number.' }).int().min(-1000).max(1000),
});

export async function saveCategory(formData: FormData) {
  const id = str(formData, 'id');
  const back = id ? `/admin/shop/categories/${id}` : '/admin/shop/categories';
  const { supabase } = await requireAdmin();
  if (id && !UUID.test(id)) fail('/admin/shop/categories', 'That category no longer exists.');
  const parsed = categorySchema.safeParse({ name: str(formData, 'name'), description: str(formData, 'description'), sort_order: int(formData, 'sort_order') ?? 0 });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? 'Check the form.');
  const v = parsed.data!;
  const slug = slugify(str(formData, 'slug') || v.name);
  if (!slug) fail(back, 'The category name needs letters or numbers.');
  const image = safeLink(str(formData, 'image_url'));
  if (image === null) fail(back, 'The image must be an https:// address or an uploaded file.');
  const row = { ...v, slug, image_url: image || null, is_active: id ? formData.get('is_active') === 'on' : true };
  const res = id
    ? await supabase.from('shop_categories').update(row).eq('id', id).select('id').maybeSingle()
    : await supabase.from('shop_categories').insert(row).select('id').maybeSingle();
  if (res.error) console.error('[admin] saveCategory failed', res.error.code, res.error.message);
  if (res.error) fail(back, res.error.code === '23505' ? 'A category with that name or URL already exists.' : 'Could not save the category.');
  if (!res.data) fail(back, 'The category was not saved. Sign out and back in as an admin.');
  if (id) await supabase.from('shop_products').update({ category: v.name }).eq('category_id', id);
  refresh();
  done(`/admin/shop/categories/${res.data!.id}`, id ? 'Category saved.' : 'Category added. Now add products to it.');
}

export async function toggleCategory(formData: FormData) {
  const id = str(formData, 'id');
  const { supabase } = await requireAdmin();
  const show = formData.get('show') === 'yes';
  const { data, error } = await supabase.from('shop_categories').update({ is_active: show }).eq('id', id).select('id').maybeSingle();
  if (error || !data) fail('/admin/shop/categories', 'Could not update the category.');
  refresh();
  done('/admin/shop/categories', show ? 'Category is showing in the shop.' : 'Category hidden. Its products are hidden from the shop too.');
}

export async function deleteCategory(formData: FormData) {
  const id = str(formData, 'id');
  const back = `/admin/shop/categories/${id}`;
  const { supabase } = await requireAdmin();
  if (!UUID.test(id)) fail('/admin/shop/categories', 'That category no longer exists.');
  if (formData.get('confirm') !== 'yes') fail(back, 'Tick the box to confirm you want to delete this category.');
  const { count } = await supabase.from('shop_products').select('id', { count: 'exact', head: true }).eq('category_id', id);
  if (count) fail(back, 'This category still has products. Move or delete them first.');
  const { data: gone, error } = await supabase.from('shop_categories').delete().eq('id', id).select('id');
  if (error || !gone?.length) fail(back, 'Could not delete the category.');
  refresh();
  redirect('/admin/shop/categories?message=' + encodeURIComponent('Category deleted.'));
}
