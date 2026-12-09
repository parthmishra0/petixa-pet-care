'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { providerSchema, inquirySchema, firstError, DAYS } from '@/lib/schemas';
import { done, fail, requireRole } from '@/lib/utils';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

export async function applyProvider(formData: FormData) {
  const services: Array<{ title: string; price_inr: string; unit: string }> = [];
  for (let i = 0; i < 3; i++) {
    const title = str(formData, `service_title_${i}`).trim();
    const price = str(formData, `service_price_${i}`).trim();
    if (title || price) services.push({ title, price_inr: price, unit: str(formData, `service_unit_${i}`).trim() || 'per visit' });
  }
  const parsed = providerSchema.safeParse({
    full_name: str(formData, 'full_name'),
    provider_type: str(formData, 'provider_type'),
    city: str(formData, 'city'),
    area: str(formData, 'area'),
    headline: str(formData, 'headline'),
    bio: str(formData, 'bio'),
    experience_years: str(formData, 'experience_years'),
    starting_rate_inr: str(formData, 'starting_rate_inr'),
    phone: str(formData, 'phone'),
    email: str(formData, 'email'),
    pet_types: str(formData, 'pet_types'),
    available_days: DAYS.filter((d) => formData.get(`day_${d}`) === 'on'),
    services,
  });
  if (!parsed.success) fail('/providers/apply', firstError(parsed.error));
  const supabase = await createClient();
  const { error } = await supabase.rpc('submit_provider', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) fail('/providers/apply', 'We could not save your profile. Please check the details and try again.');
  done('/providers/apply', 'Thank you. Your profile has been sent to the Petixa team. We review every profile and will contact you before it goes live.');
}

export async function sendInquiry(formData: FormData) {
  const slug = str(formData, 'slug');
  const back = `/providers/${slug}`;
  const parsed = inquirySchema.safeParse({
    provider_id: str(formData, 'provider_id'),
    name: str(formData, 'name'),
    phone: str(formData, 'phone'),
    email: str(formData, 'email'),
    pet_details: str(formData, 'pet_details'),
    preferred_date: str(formData, 'preferred_date'),
    message: str(formData, 'message'),
  });
  if (!parsed.success) fail(`${back}#inquiry`, firstError(parsed.error));
  const supabase = await createClient();
  const { error } = await supabase.rpc('submit_inquiry', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) fail(`${back}#inquiry`, 'Could not send your message. Please try again.');
  done(`${back}#inquiry`, 'Your message has been sent. The Petixa team will connect you with this provider shortly.');
}

export async function setProviderStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/providers';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!['pending', 'approved', 'rejected'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase
    .from('providers')
    .update({ status, is_featured: status === 'approved' && formData.get('is_featured') === 'on', pet_types: ['dogs', 'cats', 'both'].includes(str(formData, 'pet_types')) ? str(formData, 'pet_types') : 'both', admin_note: str(formData, 'admin_note').slice(0, 300) || null })
    .eq('id', str(formData, 'provider_id'));
  if (error) { console.error('setProviderStatus failed', error.code, error.message); fail(back, 'Could not update this profile.'); }
  revalidateTag('providers');
  revalidatePath('/providers');
  done(back, status === 'approved' ? 'Approved. The profile is now public.' : status === 'rejected' ? 'Profile rejected.' : 'Moved back to pending.');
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
