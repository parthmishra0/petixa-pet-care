'use server';

import { revalidatePath } from 'next/cache';
import { requireUser, fail, done } from '@/lib/utils';

type Action = 'check_in' | 'update' | 'check_out';

export async function handlerProgress(input: { bookingId: string; action: Action; note: string; photoPath: string | null }): Promise<{ ok: boolean; error?: string }> {
  const { supabase, user, profile } = await requireUser(`/handler/${input.bookingId}`);
  const { bookingId, action } = input;
  const note = input.note.trim().slice(0, 500);

  if (!['check_in', 'update', 'check_out'].includes(action)) return { ok: false, error: 'Unknown action' };
  if (input.photoPath && !input.photoPath.startsWith(`${bookingId}/`)) return { ok: false, error: 'Invalid photo' };

  const { data: b } = await supabase.from('bookings').select('id, status, handler_id').eq('id', bookingId).maybeSingle();
  if (!b) return { ok: false, error: 'Booking not found' };
  if (b.handler_id !== user.id && profile.role !== 'admin') return { ok: false, error: 'This booking is not assigned to you' };

  if (action === 'check_in') {
    if (b.status !== 'handler_assigned') return { ok: false, error: 'This session cannot be started right now' };
    if (!input.photoPath) return { ok: false, error: 'Add a photo to check in' };
  }
  if (action === 'check_out') {
    if (b.status !== 'in_progress') return { ok: false, error: 'Check in first' };
    if (!input.photoPath) return { ok: false, error: 'Add a photo to check out' };
  }
  if (action === 'update') {
    if (b.status !== 'in_progress') return { ok: false, error: 'Updates can be posted while the session is in progress' };
    if (!note && !input.photoPath) return { ok: false, error: 'Write a note or add a photo' };
  }

  const defaults: Record<Action, string> = {
    check_in: 'Checked in and started the session.',
    update: '',
    check_out: 'Session finished. Pet is safe and settled.',
  };

  const { error: logError } = await supabase.from('booking_logs').insert({
    booking_id: bookingId,
    actor_id: user.id,
    event_type: action,
    note: note || defaults[action] || null,
    proof_photo_url: input.photoPath,
  });
  if (logError) return { ok: false, error: 'Could not save your update. Please try again.' };

  if (action !== 'update') {
    const { error } = await supabase
      .from('bookings')
      .update({ status: action === 'check_in' ? 'in_progress' : 'completed' })
      .eq('id', bookingId);
    if (error) return { ok: false, error: 'Your note was saved but the status could not change. Please try again.' };
  }

  revalidatePath(`/handler/${bookingId}`);
  revalidatePath('/handler');
  return { ok: true };
}

export async function assignHandler(formData: FormData) {
  const bookingId = String(formData.get('booking_id') ?? '');
  const handlerId = String(formData.get('handler_id') ?? '');
  const back = String(formData.get('back') ?? '/handler');
  const { supabase } = await requireUser(back);
  if (!bookingId || !handlerId) fail(back, 'Choose a handler');

  const { data: h } = await supabase.from('profiles').select('id, role, is_verified').eq('id', handlerId).maybeSingle();
  if (!h || h.role !== 'handler' || !h.is_verified) fail(back, 'Only verified handlers can be assigned');

  const { error } = await supabase.from('bookings').update({ handler_id: handlerId, status: 'handler_assigned' }).eq('id', bookingId).in('status', ['pending', 'confirmed', 'handler_assigned']);
  if (error) fail(back, 'Could not assign this handler.');
  revalidatePath('/handler');
  revalidatePath('/admin/bookings');
  done(back, 'Handler assigned and notified.');
}
