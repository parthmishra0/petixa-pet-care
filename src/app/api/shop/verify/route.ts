import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { razorpayVerify } from '@/lib/adapters';
import { shopPaymentsLive } from '@/lib/shop';

export async function POST(request: Request) {
  if (!shopPaymentsLive()) return NextResponse.json({ error: 'Online payment is not switched on.' }, { status: 503 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });

  const b = (await request.json().catch(() => ({}))) as { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string };
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = b;
  if (!orderId || !paymentId || !signature) return NextResponse.json({ error: 'Missing payment details.' }, { status: 400 });
  if (!razorpayVerify(orderId, paymentId, signature)) return NextResponse.json({ error: 'Payment could not be verified.' }, { status: 400 });

  // RLS limits this to the signed-in customer's own orders.
  const { data: order } = await supabase.from('shop_orders').select('id').eq('razorpay_order_id', orderId).eq('customer_id', user.id).maybeSingle();
  if (!order) return NextResponse.json({ error: 'Order not found.' }, { status: 404 });

  const { error } = await supabase.rpc('shop_mark_paid', { p_token: process.env.PETIXA_SERVER_TOKEN ?? '', p_rzp_order: orderId, p_payment: paymentId });
  if (error) return NextResponse.json({ error: 'Could not confirm the payment.' }, { status: 500 });
  return NextResponse.json({ ok: true, id: order.id });
}
