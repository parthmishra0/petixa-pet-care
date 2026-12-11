import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { razorpayCreateOrder } from '@/lib/adapters';
import { shopPaymentsLive } from '@/lib/shop';

const body = z.object({
  items: z.array(z.object({ id: z.string().uuid(), qty: z.number().int().min(1).max(20) })).min(1).max(30),
  address: z.object({
    name: z.string().trim().min(2, 'Enter your full name.').max(120),
    phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number.'),
    email: z.string().trim().email('Enter a valid email.').max(200).or(z.literal('')),
    address_line: z.string().trim().min(5, 'Enter your full address.').max(500),
    city: z.string().trim().min(2, 'Enter your city.').max(80),
    state: z.string().trim().min(2, 'Enter your state.').max(80),
    pincode: z.string().trim().regex(/^[1-9]\d{5}$/, 'Enter a 6-digit PIN code.'),
  }),
});

export async function POST(request: Request) {
  if (!shopPaymentsLive()) return NextResponse.json({ error: 'Online payment is not switched on yet. Please check back soon.' }, { status: 503 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in to check out.' }, { status: 401 });

  const parsed = body.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Check your details.' }, { status: 400 });

  const { data, error } = await supabase.rpc('shop_create_order', { p_items: parsed.data.items, p_address: parsed.data.address });
  const order = Array.isArray(data) ? data[0] : data;
  if (error || !order) {
    const msg = error?.message && !/violates|syntax|function/i.test(error.message) ? error.message : 'Could not start your order. Please try again.';
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  try {
    const rzp = await razorpayCreateOrder(order.total_inr, order.order_code);
    const { error: linkError } = await supabase.rpc('shop_attach_razorpay', { p_token: process.env.PETIXA_SERVER_TOKEN ?? '', p_order: order.order_id, p_rzp_order: rzp.id });
    if (linkError) throw new Error('link');
    return NextResponse.json({
      key: process.env.RAZORPAY_KEY_ID, orderId: rzp.id, amount: rzp.amount, currency: rzp.currency,
      code: order.order_code, shopOrderId: order.order_id,
      prefill: { name: parsed.data.address.name, email: parsed.data.address.email || user.email || '', contact: parsed.data.address.phone },
    });
  } catch {
    return NextResponse.json({ error: 'Could not start the payment. Please try again.' }, { status: 502 });
  }
}
