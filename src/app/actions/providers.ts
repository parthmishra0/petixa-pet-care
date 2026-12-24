'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { partnerDetailsSchema, inquirySchema, appointSchema, firstError, DAYS } from '@/lib/schemas';
import { done, fail, requireRole, requireUser } from '@/lib/utils';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

function parsePhotos(formData: FormData): string[] {
  try {
    const v = JSON.parse(str(formData, 'photos') || '[]');
    return Array.isArray(v) ? v.filter((u): u is string => typeof u === 'string').slice(0, 8) : [];
  } catch {
    return [];
  }
}

/** A partner replaces their profile photos (4 to 8). */
export async function savePartnerPhotos(formData: FormData) {
  const back = '/jobs/profile';
  const photos = parsePhotos(formData);
  if (photos.length < 4) fail(back, 'Add at least 4 photos of yourself');
  const { supabase } = await requireUser(back);
  const { error } = await supabase.rpc('set_provider_photos', { p_photos: photos });
  if (error) fail(back, error.message.length < 120 ? error.message : 'Your photos could not be saved. Please try again.');
  revalidatePath('/jobs');
  done(back, 'Your photos are saved.');
}

/** A partner adds their price, days and a few words while Petixa is still reviewing them. */
export async function savePartnerDetails(formData: FormData) {
  const back = '/jobs/profile';
  const { supabase } = await requireUser(back);
  const parsed = partnerDetailsSchema.safeParse({
    area: str(formData, 'area'),
    bio: str(formData, 'bio'),
    experience_years: str(formData, 'experience_years'),
    starting_rate_inr: str(formData, 'starting_rate_inr'),
    pet_types: str(formData, 'pet_types'),
    available_days: DAYS.filter((d) => formData.get(`day_${d}`) === 'on'),
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const { error } = await supabase.rpc('update_my_partner_details', { p: parsed.data! });
  if (error) {
    console.error('update_my_partner_details failed', error.code, error.message);
    fail(back, 'Your details could not be saved. Please try again.');
  }
  revalidatePath('/jobs');
  done(back, 'Your details are saved.');
}

export async function sendInquiry(formData: FormData) {
  const slug = str(formData, 'slug');
  const back = `/providers/${slug}`;
  const parsed = inquirySchema.safeParse({
    provider_id: str(formData, 'provider_id'),
    name: str(formData, 'name'),
    phone: str(formData, 'phone'),
    email: str(formData, 'email'),
    pincode: str(formData, 'pincode'),
    state: str(formData, 'state'),
    city: str(formData, 'city'),
    locality: str(formData, 'area'),
    pet_details: str(formData, 'pet_details'),
    preferred_date: str(formData, 'preferred_date'),
    message: str(formData, 'message'),
  });
  if (!parsed.success) fail(`${back}#inquiry`, firstError(parsed.error));
  const { supabase } = await requireUser(back);
  const { error } = await supabase.rpc('submit_inquiry', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) fail(`${back}#inquiry`, 'Could not send your message. Please try again.');
  done(`${back}#inquiry`, 'Your message has been sent. The Petixa team will connect you with this provider shortly.');
}

const PROVIDER_STATUSES = ['pending', 'shortlisted', 'interview', 'training', 'approved', 'rejected'];
const PROVIDER_STATUS_MSG: Record<string, string> = {
  training: 'Moved to training. Add notes on their progress, then approve once they complete it.',
  pending: 'Moved back to pending review.',
  shortlisted: 'Shortlisted. Contact the candidate to set up an interview.',
  interview: 'Marked as interview scheduled.',
  approved: 'Approved. The profile is now public.',
  rejected: 'Application rejected.',
};

export async function setProviderStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/providers';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!PROVIDER_STATUSES.includes(status)) fail(back, 'Unknown status');
  const rawAt = str(formData, 'interview_at');
  let interview_at: string | null = null;
  if (rawAt) {
    // The admin enters Indian time (datetime-local has no zone).
    const d = new Date(`${rawAt}:00+05:30`);
    if (Number.isNaN(d.getTime())) fail(back, 'That interview date and time is not valid.');
    interview_at = d.toISOString();
  }
  if (status === 'interview' && !interview_at) fail(back, 'Set the interview date and time first.');
  if (status === 'approved') {
    const { data: p } = await supabase.from('providers').select('bio, starting_rate_inr').eq('id', str(formData, 'provider_id')).maybeSingle();
    if (p && (!p.bio || !p.starting_rate_inr)) fail(back, 'This partner has not added their price and description yet. Ask them to fill in Profile on petixa.in, then approve.');
  }
  const pet = str(formData, 'pet_types');
  const { data, error } = await supabase
    .from('providers')
    .update({
      status,
      is_featured: status === 'approved' && formData.get('is_featured') === 'on',
      pet_types: ['dogs', 'cats', 'both'].includes(pet) ? pet : 'both',
      admin_note: str(formData, 'admin_note').slice(0, 300) || null,
      screening_notes: str(formData, 'screening_notes').slice(0, 2000) || null,
      training_notes: str(formData, 'training_notes').slice(0, 2000) || null,
      interview_at,
    })
    .eq('id', str(formData, 'provider_id'))
    .select('id');
  if (error) console.error('setProviderStatus failed', error.code, error.message);
  if (error || !data?.length) fail(back, 'Could not update this profile.');
  revalidateTag('providers');
  revalidatePath('/providers');
  done(back, PROVIDER_STATUS_MSG[status]);
}

export async function setInquiryStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/inquiries';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!['new', 'contacted', 'confirmed', 'closed'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase.from('provider_inquiries').update({ status }).eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not update the inquiry.');
  done(back, 'Inquiry updated.');
}

export async function requestAppointed(formData: FormData) {
  const back = str(formData, 'back') || '/providers';
  const parsed = appointSchema.safeParse({
    name: str(formData, 'name'), phone: str(formData, 'phone'), email: str(formData, 'email'),
    pincode: str(formData, 'pincode'), state: str(formData, 'state'), city: str(formData, 'city'), locality: str(formData, 'area'),
    service_needed: str(formData, 'service_needed'), pet_details: str(formData, 'pet_details'),
    preferred_date: str(formData, 'preferred_date'), end_date: str(formData, 'end_date'), message: str(formData, 'message'),
  });
  if (!parsed.success) fail(`${back}#appoint`, firstError(parsed.error));
  const { supabase } = await requireUser(back);
  const { error } = await supabase.rpc('submit_appoint_request', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) { console.error('submit_appoint_request failed', error.code, error.message); fail(`${back}#appoint`, 'We could not send your request. Please try again or message us on WhatsApp.'); }
  done(`${back}#appoint`, 'Request received. The Petixa team will find a vetted partner near your PIN code and contact you to arrange a meet-and-greet.');
}
