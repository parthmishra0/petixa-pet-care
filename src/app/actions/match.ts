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
  providerId: string; petId: string; service: string; kind: 'request' | 'message'; date?: string; endDate?: string; slot?: string; note?: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!isKey(input.service)) return { ok: false, error: 'Pick a service first.' };
  const { supabase } = await requireUser(`/find/${input.service}`);
  const note = (input.note ?? '').trim().slice(0, 500);
  if (input.kind === 'message' && note.length < 2) return { ok: false, error: 'Write a short message first.' };
  const date = input.date && /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : null;
  const iso = (v?: string) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
  let endDate = iso(input.endDate);
  if (endDate && date && endDate < date) return { ok: false, error: 'The end date has to be on or after the start date.' };
  if (!date) endDate = null;
  const slot = ['morning', 'afternoon', 'evening', 'asap'].includes(input.slot ?? '') ? input.slot! : null;
  const { error } = await supabase.rpc('send_match_request', {
    p_provider: input.providerId, p_pet: input.petId, p_service: SWIPE_SERVICES[input.service].type,
    p_kind: input.kind, p_date: date, p_end_date: endDate, p_slot: slot, p_note: note || null,
  });
  if (error) {
    console.error('send_match_request failed', error.code, error.message);
    return { ok: false, error: /too many/.test(error.message) ? 'You have sent a lot of requests this hour. Please wait a little.' : 'That did not go through. Please try again.' };
  }
  revalidatePath('/requests');
  return { ok: true };
}

/** Partner side, from a form: confirm time and price, or say they can't. */
export async function respondToRequest(formData: FormData) {
  const back = safeBack(str(formData, 'back'), '/jobs');
  const { supabase } = await requireUser(back);
  const id = str(formData, 'id');
  const accept = str(formData, 'decision') === 'accept';
  const price = Number(str(formData, 'price'));
  if (accept && (!Number.isFinite(price) || price < 50 || price > 100000)) fail(back, 'Enter your charge in rupees, at least ₹50');
  const { error } = await supabase.rpc('respond_match_request', {
    p_id: id, p_accept: accept, p_price: accept ? Math.round(price) : null,
    p_time: str(formData, 'time').slice(0, 80) || null, p_reply: str(formData, 'reply').slice(0, 500) || null,
  });
  if (error) fail(back, 'Could not save your reply. Please try again.');
  revalidatePath('/jobs');
  revalidatePath('/requests');
  done(back, accept ? 'Sent. The pet parent can now book at your charge.' : 'Sent. The pet parent will see that you are not available.');
}

/** Partner swipes right: take the job at a charge. Returns a result for the jobs deck. */
export async function acceptJob(input: { id: string; price: number; time?: string; reply?: string }): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireUser('/jobs');
  const price = Math.round(Number(input.price));
  if (!Number.isFinite(price) || price < 50 || price > 100000) return { ok: false, error: 'Enter your charge in rupees, at least ₹50.' };
  const { error } = await supabase.rpc('respond_match_request', {
    p_id: input.id, p_accept: true, p_price: price,
    p_time: (input.time ?? '').trim().slice(0, 80) || null, p_reply: (input.reply ?? '').trim().slice(0, 500) || null,
  });
  if (error) {
    console.error('accept job failed', error.code, error.message);
    return { ok: false, error: /not found/.test(error.message) ? 'This job is no longer open.' : 'That did not go through. Please try again.' };
  }
  revalidatePath('/jobs');
  return { ok: true };
}

/** Partner swipes left: pass on the job. The pet parent sees that they are not available. */
export async function passJob(id: string): Promise<{ ok: boolean; error?: string }> {
  const { supabase } = await requireUser('/jobs');
  const { error } = await supabase.rpc('respond_match_request', { p_id: id, p_accept: false, p_price: null, p_time: null, p_reply: null });
  if (error) return { ok: false, error: /not found/.test(error.message) ? 'This job is no longer open.' : 'That did not go through. Please try again.' };
  revalidatePath('/jobs');
  return { ok: true };
}

/** Chat between the pet parent and the partner on one request. */
export async function sendChatMessage(id: string, text: string): Promise<{ ok: boolean; error?: string }> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, error: 'This chat was not found.' };
  const { supabase } = await requireUser(`/chat/${id}`);
  const body = text.trim().slice(0, 1000);
  if (!body) return { ok: false, error: 'Write a message first.' };
  const { error } = await supabase.rpc('send_match_message', { p_request: id, p_body: body });
  if (error) return { ok: false, error: /closed/.test(error.message) ? 'This chat is closed.' : /too many/.test(error.message) ? 'Please wait a moment before sending more.' : 'Your message did not send. Please try again.' };
  revalidatePath(`/chat/${id}`);
  return { ok: true };
}

/** Pet parent: book after the partner has confirmed, or cancel. */
export async function decideRequest(formData: FormData) {
  const back = safeBack(str(formData, 'back'), '/requests');
  const { supabase } = await requireUser(back);
  const book = str(formData, 'decision') === 'book';
  const { error } = await supabase.rpc('parent_decide_match', { p_id: str(formData, 'id'), p_book: book });
  if (error) fail(back, 'Could not update this request. Please try again.');
  revalidatePath('/requests');
  done(back, book ? 'Booked. Your partner has the time and price you agreed.' : 'Request cancelled.');
}
