import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { razorpayVerify } from '@/lib/adapters';

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });

  const body = (await request.json().catch(() => ({}))) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  };
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentRef, razorpay_signature: signature } = body;
  if (!orderId || !paymentRef || !signature) return NextResponse.json({ error: 'Missing payment details.' }, { status: 400 });
  if (!razorpayVerify(orderId, paymentRef, signature)) return NextResponse.json({ error: 'Payment could not be verified.' }, { status: 400 });

  const { data: payment } = await supabase
    .from('payments')
    .select('id')
    .eq('transaction_ref', orderId)
    .eq('payer_id', user.id)
    .eq('status', 'pending')
    .maybeSingle();
  if (!payment) return NextResponse.json({ error: 'Payment not found.' }, { status: 404 });

  const { error } = await supabase.rpc('service_mark_payment', {
    p_token: process.env.PETIXA_SERVER_TOKEN ?? '',
    p_payment_id: payment.id,
    p_ref: `${orderId}:${paymentRef}`,
  });
  if (error) return NextResponse.json({ error: 'Could not confirm the payment.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
