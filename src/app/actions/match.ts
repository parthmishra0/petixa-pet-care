'use server';

import { revalidatePath } from 'next/cache';
import { fail, done, requireUser } from '@/lib/utils';
import { SWIPE_SERVICES, type SwipeKey } from '@/lib/swipe';
import { uploadPetPhoto, checkPetBasics, monthsSince } from '@/lib/petPhoto';

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const isKey = (k: string): k is SwipeKey => k in SWIPE_SERVICES;
const safeBack = (b: string, d: string) => (b.startsWith('/') && !b.startsWith('//') ? b : d);

/** The short pet sheet on a service page: name, type, birth date, a mark and a photo, all required. */
export async function savePetBasics(formData: FormData) {
  const back = safeBack(str(formData, 'back'), '/');
  const { supabase, user } = await requireUser(back);
  const id = str(formData, 'id');
  const name = str(formData, 'name');
  const species = ['dog', 'cat', 'other'].includes(str(formData, 'species')) ? str(formData, 'species') : 'dog';
  const dob = str(formData, 'date_of_birth');
  const marks = str(formData, 'identifying_marks');
  if (name.length < 1 || name.length > 80) fail(back, 'Enter your pet’s name');
  const problem = checkPetBasics(dob, marks);
  if (problem) fail(back, problem);

  let existingPhoto: string | null = null;
  if (id) {
    const { data } = await supabase.from('pets').select('photo_url').eq('id', id).eq('owner_id', user.id).maybeSingle();
    if (!data) fail(back, 'We could not find that pet. Please try again.');
    existingPhoto = data!.photo_url ?? null;
  }
  const up = await uploadPetPhoto(supabase, user.id, formData.get('photo'));
  if (up.error) fail(back, up.error);
  const photo = up.url ?? existingPhoto;
  if (!photo) fail(back, 'Add a photo of your pet');

  const row = { name, species, date_of_birth: dob, identifying_marks: marks, photo_url: photo, age_months: monthsSince(dob) };
  const { error } = id
    ? await supabase.from('pets').update(row).eq('id', id).eq('owner_id', user.id)
    : await supabase.from('pets').insert({ ...row, owner_id: user.id, vaccination_status: 'unknown' });
  if (error) fail(back, 'Could not save your pet. Please try again.');
  revalidatePath('/', 'layout');
  done(back, `${name} is ready. Now tell us when you need help.`);
}

/** Right swipe sends a request; up swipe sends a message. Returns a result for the card to show. */
export async function sendMatchRequest(input: {
  providerId: string; petId: string; service: string; kind: 'request' | 'message'; date?: string; slot?: string; note?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!isKey(input.service)) return { ok: false, error: 'Pick a service first.' };
  const { supabase } = await requireUser(`/find/${input.service}`);
  const note = (input.note ?? '').trim().slice(0, 500);
  if (input.kind === 'message' && note.length < 2) return { ok: false, error: 'Write a short message first.' };
  const date = input.date && /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : null;
  const slot = ['morning', 'afternoon', 'evening', 'asap'].includes(input.slot ?? '') ? input.slot! : null;
  const { error } = await supabase.rpc('send_match_request', {
    p_provider: input.providerId, p_pet: input.petId, p_service: SWIPE_SERVICES[input.service].type,
    p_kind: input.kind, p_date: date, p_slot: slot, p_note: note || null,
  });
  if (error) {
    console.error('send_match_request failed', error.code, error.message);
    return { ok: false, error: /too many/.test(error.message) ? 'You have sent a lot of requests this hour. Please wait a little.' : 'That did not go through. Please try again.' };
  }
  revalidatePath('/requests');
  return { ok: true };
}

/** Partner side: confirm time and price, or say they can't. */
export async function respondToRequest(formData: FormData) {
  const { supabase } = await requireUser('/requests');
  const id = str(formData, 'id');
  const accept = str(formData, 'decision') === 'accept';
  const price = Number(str(formData, 'price'));
  if (accept && (!Number.isFinite(price) || price < 50 || price > 100000)) fail('/requests#incoming', 'Enter your charge in rupees, at least ₹50');
  const { error } = await supabase.rpc('respond_match_request', {
    p_id: id, p_accept: accept, p_price: accept ? Math.round(price) : null,
    p_time: str(formData, 'time').slice(0, 80) || null, p_reply: str(formData, 'reply').slice(0, 500) || null,
  });
  if (error) fail('/requests#incoming', 'Could not save your reply. Please try again.');
  revalidatePath('/requests');
  done('/requests#incoming', accept ? 'Sent. The pet parent can now book at your price.' : 'Sent. The pet parent will see that you are not available.');
}

/** Pet parent: book after the partner has confirmed, or cancel. */
export async function decideRequest(formData: FormData) {
  const { supabase } = await requireUser('/requests');
  const book = str(formData, 'decision') === 'book';
  const { error } = await supabase.rpc('parent_decide_match', { p_id: str(formData, 'id'), p_book: book });
  if (error) fail('/requests', 'Could not update this request. Please try again.');
  revalidatePath('/requests');
  done('/requests', book ? 'Booked. Your partner has the time and price you agreed.' : 'Request cancelled.');
}
