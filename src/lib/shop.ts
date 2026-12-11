import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export type Product = {
  id: string; slug: string; name: string; description: string; category: string;
  price_inr: number; mrp_inr: number | null; image_url: string | null; stock: number;
  is_active: boolean; sort_order: number; created_at: string; updated_at: string;
};

export type OrderItem = { id: string; name: string; slug: string; price_inr: number; qty: number; image_url: string | null };

export const ORDER_STATUSES = ['pending_payment', 'paid', 'packed', 'shipped', 'delivered', 'cancelled', 'refunded'] as const;

/** Online payment is switched on only when both Razorpay keys are set in Vercel. */
export const shopPaymentsLive = () => !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET && !!process.env.PETIXA_SERVER_TOKEN;

const CARD = 'id, slug, name, description, category, price_inr, mrp_inr, image_url, stock, is_active, sort_order, created_at, updated_at';

export const listProducts = unstable_cache(
  async () => {
    const { data } = await publicClient().from('shop_products').select(CARD).eq('is_active', true)
      .order('sort_order', { ascending: true }).order('created_at', { ascending: false }).limit(500);
    return (data ?? []) as Product[];
  },
  ['shop-list'],
  { revalidate: 300, tags: ['shop'] },
);

export const getProduct = unstable_cache(
  async (slug: string) => {
    const { data } = await publicClient().from('shop_products').select(CARD).eq('slug', slug).eq('is_active', true).maybeSingle();
    return (data as Product | null) ?? null;
  },
  ['shop-product'],
  { revalidate: 300, tags: ['shop'] },
);

export const discountPercent = (p: Pick<Product, 'price_inr' | 'mrp_inr'>) =>
  p.mrp_inr && p.mrp_inr > p.price_inr ? Math.round(((p.mrp_inr - p.price_inr) / p.mrp_inr) * 100) : 0;
