import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export type Product = {
  id: string; slug: string; name: string; description: string; category: string;
  category_id: string | null; category_slug: string;
  price_inr: number; mrp_inr: number | null; image_url: string | null; stock: number;
  is_active: boolean; sort_order: number; created_at: string; updated_at: string;
};

export type Category = {
  id: string; name: string; slug: string; description: string; image_url: string | null;
  sort_order: number; is_active: boolean;
};

export type OrderItem = { id: string; name: string; slug: string; price_inr: number; qty: number; image_url: string | null };

export const ORDER_STATUSES = ['pending_payment', 'paid', 'packed', 'shipped', 'delivered', 'cancelled', 'refunded'] as const;

/** Online payment is switched on only when both Razorpay keys are set in Vercel. */
export const shopPaymentsLive = () => !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET && !!process.env.PETIXA_SERVER_TOKEN;

const CARD = 'id, slug, name, description, category, category_id, price_inr, mrp_inr, image_url, stock, is_active, sort_order, created_at, updated_at, cat:shop_categories(name, slug, is_active)';

type Raw = Omit<Product, 'category_slug'> & { cat: { name: string; slug: string; is_active: boolean } | null };

/** Uses the category's current name, and hides products whose category is hidden. */
const shape = (rows: Raw[]) => rows
  .filter((r) => !r.cat || r.cat.is_active)
  .map(({ cat, ...p }) => ({ ...p, category: cat?.name ?? p.category, category_slug: cat?.slug ?? '' }) as Product);

export const listCategories = unstable_cache(
  async () => {
    const { data } = await publicClient().from('shop_categories').select('id, name, slug, description, image_url, sort_order, is_active')
      .eq('is_active', true).order('sort_order', { ascending: true }).order('name', { ascending: true }).limit(500);
    return (data ?? []) as Category[];
  },
  ['shop-categories'],
  { revalidate: 300, tags: ['shop'] },
);

export const listProducts = unstable_cache(
  async () => {
    const { data } = await publicClient().from('shop_products').select(CARD).eq('is_active', true)
      .order('sort_order', { ascending: true }).order('created_at', { ascending: false }).limit(2000);
    return shape((data ?? []) as unknown as Raw[]);
  },
  ['shop-list-v2'],
  { revalidate: 300, tags: ['shop'] },
);

export const getProduct = unstable_cache(
  async (slug: string) => {
    const { data } = await publicClient().from('shop_products').select(CARD).eq('slug', slug).eq('is_active', true).maybeSingle();
    return data ? shape([data as unknown as Raw])[0] ?? null : null;
  },
  ['shop-product-v2'],
  { revalidate: 300, tags: ['shop'] },
);

export const discountPercent = (p: Pick<Product, 'price_inr' | 'mrp_inr'>) =>
  p.mrp_inr && p.mrp_inr > p.price_inr ? Math.round(((p.mrp_inr - p.price_inr) / p.mrp_inr) * 100) : 0;
