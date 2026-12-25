'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { bookingSchema, firstError } from '@/lib/schemas';
import { fail, done, requireUser, fmtDateTime, inr } from '@/lib/utils';
import { sendEmail, esc, sendWhatsApp, alertTeamWhatsApp, alertTeamEmail } from '@/lib/adapters';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

export async function createBooking(formData: FormData) {
  const { supabase, user, profile } = await requireUser('/bookings/new');
  const parsed = bookingSchema.safeParse({
    service_id: str(formData, 'service_id'),
    pet_id: str(formData, 'pet_id'),
    scheduled_at: str(formData, 'scheduled_at'),
    address: str(formData, 'address'),
    special_instructions: str(formData, 'special_instructions'),
    method: str(formData, 'method'),
  });
  if (!parsed.success) fail('/bookings/new', firstError(parsed.error));
  const v = parsed.data!;
  const aPin = str(formData, 'area_pin'), aLoc = str(formData, 'area_locality').trim().slice(0, 80), aCity = str(formData, 'area_city').trim().slice(0, 60);
  if (!/^[1-9][0-9]{5}$/.test(aPin) || aLoc.length < 2 || aCity.length < 2) fail('/bookings/new', 'Enter your PIN code, neighbourhood and city');

  const { data: service } = await supabase.from('services').select('*').eq('id', v.service_id).eq('is_active', true).maybeSingle();
  if (!service) fail('/bookings/new', 'That service is no longer available');

  let when = new Date(v.scheduled_at);
  if (service!.category === 'event' && service!.event_starts_at) when = new Date(service!.event_starts_at);
  if (Number.isNaN(when.getTime()) || when.getTime() < Date.now() + 30 * 60 * 1000) {
    fail('/bookings/new', 'Choose a time at least 30 minutes from now');
  }

  const { data: booking, error } = await supabase
    .from('bookings')
    .insert({
      parent_id: user.id,
      pet_id: v.pet_id,
      service_id: v.service_id,
      city: service!.category === 'event' ? service!.city : aCity,
      scheduled_at: when.toISOString(),
      address: `${v.address}\nArea: ${aLoc}, ${aCity} - ${aPin}`,
      special_instructions: v.special_instructions || null,
      total_amount_inr: 0,
    })
    .select('id, booking_code, total_amount_inr')
    .single();
  if (error || !booking) fail('/bookings/new', error?.message?.includes('Pet does not belong') ? 'Choose one of your own pets' : 'Could not create the booking. Please try again.');

  const text = `Hi ${profile.full_name || 'there'}, your Petixa booking ${booking!.booking_code} for ${service!.title} on ${fmtDateTime(when)} is received. Total ${inr(booking!.total_amount_inr)}.`;
  if (profile.phone) await sendWhatsApp(profile.phone, text);
  if (profile.email) await sendEmail(profile.email, `Booking ${booking!.booking_code} received`, `<p>${esc(text)}</p>`);
  const teamText = `New Petixa booking ${booking!.booking_code}: ${service!.title} on ${fmtDateTime(when)}, ${inr(booking!.total_amount_inr)}. From ${profile.full_name || 'a pet parent'}${profile.phone ? `, ${profile.phone}` : ''}. Open: Admin > Bookings`;
  await Promise.all([alertTeamWhatsApp(teamText), alertTeamEmail(`New booking ${booking!.booking_code}`, [teamText])]);

  revalidatePath('/bookings');
  redirect(`/bookings/${booking!.id}?pay=${v.method}`);
}

export async function cancelBooking(formData: FormData) {
  const id = str(formData, 'id');
  const { supabase } = await requireUser(`/bookings/${id}`);
  const { error } = await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', id);
  if (error) fail(`/bookings/${id}`, 'This booking can no longer be cancelled.');
  revalidatePath('/bookings');
  done(`/bookings/${id}`, 'Booking cancelled. If you have paid, our team will contact you about the refund.');
}

async function bookingForPayment(id: string) {
  const { supabase, user } = await requireUser(`/bookings/${id}`);
  const { data: booking } = await supabase.from('bookings').select('id, total_amount_inr, status, parent_id').eq('id', id).eq('parent_id', user.id).maybeSingle();
  if (!booking || booking.status === 'cancelled') fail(`/bookings/${id}`, 'This booking is not open for payment.');
  const { data: paid } = await supabase.from('payments').select('id').eq('booking_id', id).eq('status', 'paid').limit(1);
  if (paid?.length) fail(`/bookings/${id}`, 'This booking is already paid.');
  return { supabase, user, booking: booking! };
}

export async function submitUpi(formData: FormData) {
  const id = str(formData, 'booking_id');
  const utr = str(formData, 'utr').trim();
  if (!/^[A-Za-z0-9]{8,30}$/.test(utr)) fail(`/bookings/${id}?pay=upi_qr`, 'Enter the UPI reference number (8 to 30 letters or digits) from your payment app');
  const { supabase, user, booking } = await bookingForPayment(id);
  const { error } = await supabase.from('payments').insert({
    booking_id: id,
    payer_id: user.id,
    method: 'upi_qr',
    transaction_ref: utr,
    amount_inr: booking.total_amount_inr,
    status: 'pending',
  });
  if (error) fail(`/bookings/${id}`, 'Could not record your payment. Please try again.');
  revalidatePath(`/bookings/${id}`);
  done(`/bookings/${id}`, 'Thanks. We will confirm your UPI payment shortly and your booking will be confirmed.');
}

export async function chooseCash(formData: FormData) {
  const id = str(formData, 'booking_id');
  const { supabase, user, booking } = await bookingForPayment(id);
  const { error } = await supabase.from('payments').insert({
    booking_id: id,
    payer_id: user.id,
    method: 'cash',
    amount_inr: booking.total_amount_inr,
    status: 'pending',
  });
  if (error) fail(`/bookings/${id}`, 'Could not record your choice. Please try again.');
  revalidatePath(`/bookings/${id}`);
  done(`/bookings/${id}`, 'Cash payment noted. Pay your partner at the visit and our team will confirm it.');
}
