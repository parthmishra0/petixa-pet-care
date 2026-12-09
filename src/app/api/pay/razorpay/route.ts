import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { razorpayLive, razorpayCreateOrder } from '@/lib/adapters';

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 });

  const { bookingId } = (await request.json().catch(() => ({}))) as { bookingId?: string };
  if (!bookingId) return NextResponse.json({ error: 'Missing booking.' }, { status: 400 });

  const { data: booking } = await supabase
    .from('bookings')
    .select('id, booking_code, total_amount_inr, status')
    .eq('id', bookingId)
    .eq('parent_id', user.id)
    .maybeSingle();
  if (!booking || booking.status === 'cancelled') return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });

  const { data: paid } = await supabase.from('payments').select('id').eq('booking_id', bookingId).eq('status', 'paid').limit(1);
  if (paid?.length) return NextResponse.json({ error: 'Already paid.' }, { status: 409 });

  if (razorpayLive()) {
    try {
      const order = await razorpayCreateOrder(booking.total_amount_inr, booking.booking_code);
      const { data: payment, error } = await supabase
        .from('payments')
        .insert({ booking_id: bookingId, payer_id: user.id, method: 'razorpay', transaction_ref: order.id, amount_inr: booking.total_amount_inr, status: 'pending' })
        .select('id')
        .single();
      if (error || !payment) throw new Error('payment row');
      return NextResponse.json({ mode: 'live', key: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, currency: order.currency, code: booking.booking_code });
    } catch {
      return NextResponse.json({ error: 'Could not start the payment. Please try again.' }, { status: 502 });
    }
  }

  // Sandbox: no money moves. The payment is recorded and marked paid so the full flow can be tested.
  let paymentId: string | undefined;
  const { data: existing } = await supabase
    .from('payments')
    .select('id')
    .eq('booking_id', bookingId)
    .eq('method', 'razorpay')
    .eq('status', 'pending')
    .limit(1);
  paymentId = existing?.[0]?.id;
  if (!paymentId) {
    const { data: created, error } = await supabase
      .from('payments')
      .insert({ booking_id: bookingId, payer_id: user.id, method: 'razorpay', amount_inr: booking.total_amount_inr, status: 'pending' })
      .select('id')
      .single();
    if (error || !created) return NextResponse.json({ error: 'Could not start the payment.' }, { status: 500 });
    paymentId = created.id;
  }
  const { error: rpcError } = await supabase.rpc('sandbox_pay', { p_payment_id: paymentId });
  if (rpcError) return NextResponse.json({ error: 'Sandbox payments are turned off. Ask the team to confirm your payment.' }, { status: 403 });
  return NextResponse.json({ mode: 'sandbox', ok: true });
}
