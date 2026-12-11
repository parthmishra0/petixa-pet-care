'use server';

import crypto from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { b2bSchema, rescueSchema, firstError } from '@/lib/schemas';
import { done, fail, requireRole } from '@/lib/utils';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');
const admin = (back: string) => requireRole(['admin'], back);

export async function saveRoleAndVerification(formData: FormData) {
  const back = str(formData, 'back') || '/admin/people';
  const { supabase, user } = await admin(back);
  const id = str(formData, 'user_id');
  const role = str(formData, 'role');
  if (!['pet_parent', 'handler', 'city_host', 'admin'].includes(role)) fail(back, 'Unknown role');
  if (id === user.id && role !== 'admin') fail(back, 'You cannot remove your own admin access.');
  const { error } = await supabase.from('profiles').update({ role, is_verified: formData.get('is_verified') === 'on' }).eq('id', id);
  if (error) fail(back, 'Could not update this person.');
  revalidatePath('/admin/people');
  done(back, 'Saved.');
}

export async function setBookingStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/bookings';
  const { supabase } = await admin(back);
  const status = str(formData, 'status');
  if (!['pending', 'confirmed', 'handler_assigned', 'in_progress', 'completed', 'cancelled'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase.from('bookings').update({ status }).eq('id', str(formData, 'booking_id'));
  if (error) fail(back, 'Could not change the status.');
  revalidatePath('/admin/bookings');
  done(back, 'Booking updated.');
}

export async function setPaymentStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/bookings';
  const { supabase } = await admin(back);
  const status = str(formData, 'status');
  if (!['paid', 'refunded'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase.from('payments').update({ status, ...(status === 'paid' ? { paid_at: new Date().toISOString() } : {}) }).eq('id', str(formData, 'payment_id'));
  if (error) fail(back, 'Could not update the payment.');
  revalidatePath('/admin/bookings');
  revalidatePath('/admin');
  done(back, status === 'paid' ? 'Payment confirmed. The booking is now confirmed.' : 'Payment marked as refunded.');
}

export async function decideFoster(formData: FormData) {
  const back = '/admin/aasra-ghar';
  const { supabase } = await admin(back);
  const id = str(formData, 'application_id');
  const decision = str(formData, 'decision');
  if (!['approved', 'rejected'].includes(decision)) fail(back, 'Unknown decision');
  const { data: app } = await supabase.from('foster_applications').select('id, rescue_id, applicant_id, aasra_ghar_rescues(animal_name)').eq('id', id).maybeSingle();
  if (!app) fail(back, 'Application not found.');
  const { error } = await supabase.from('foster_applications').update({ status: decision }).eq('id', id);
  if (error) fail(back, 'Could not save the decision.');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const animal = (app as any).aasra_ghar_rescues?.animal_name ?? 'the animal';
  if (decision === 'approved') {
    await supabase.from('aasra_ghar_rescues').update({ current_foster_id: app!.applicant_id, foster_status: 'in_foster' }).eq('id', app!.rescue_id);
  }
  await supabase.from('notifications').insert({
    user_id: app!.applicant_id,
    title: decision === 'approved' ? 'Your foster application was approved' : 'Update on your foster application',
    body: decision === 'approved' ? `Great news. You have been approved for ${animal}. The Aasra Ghar team will contact you about next steps.` : `Thank you for applying for ${animal}. We are not able to go ahead this time, but we would love you to look at other animals.`,
    link: '/dashboard',
  });
  revalidatePath('/admin/aasra-ghar');
  revalidatePath('/aasra-ghar');
  done(back, decision === 'approved' ? 'Approved. The animal is now marked as in foster care.' : 'Application rejected.');
}

export async function createRescue(formData: FormData) {
  const back = '/admin/aasra-ghar';
  const { supabase, user } = await admin(back);
  const parsed = rescueSchema.safeParse({
    animal_name: str(formData, 'animal_name'),
    species: str(formData, 'species'),
    breed_mix: str(formData, 'breed_mix'),
    age_estimate: str(formData, 'age_estimate'),
    health_status: str(formData, 'health_status'),
    city: str(formData, 'city'),
    story: str(formData, 'story'),
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  let photo: string | null = null;
  const file = formData.get('photo');
  if (file instanceof File && file.size > 0) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) fail(back, 'Photos must be JPG, PNG or WebP');
    if (file.size > 4 * 1024 * 1024) fail(back, 'Photo must be under 4 MB');
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `${user.id}/rescue-${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from('pets-and-rescues').upload(path, await file.arrayBuffer(), { contentType: file.type });
    if (error) fail(back, 'Could not upload the photo.');
    photo = supabase.storage.from('pets-and-rescues').getPublicUrl(path).data.publicUrl;
  }
  const v = parsed.data!;
  const { error } = await supabase.from('aasra_ghar_rescues').insert({
    animal_name: v.animal_name,
    species: v.species,
    breed_mix: v.breed_mix || null,
    age_estimate: v.age_estimate || null,
    health_status: v.health_status || null,
    city: v.city,
    story: v.story || null,
    photo_url: photo,
  });
  if (error) fail(back, 'Could not add the animal.');
  revalidatePath('/aasra-ghar');
  done(back, `${v.animal_name} has been added to Aasra Ghar.`);
}

export async function setRescueStatus(formData: FormData) {
  const back = '/admin/aasra-ghar';
  const { supabase } = await admin(back);
  const status = str(formData, 'foster_status');
  if (!['needs_foster', 'in_foster', 'adopted'].includes(status)) fail(back, 'Unknown status');
  const patch: Record<string, unknown> = { foster_status: status };
  if (status === 'needs_foster' || status === 'adopted') patch.current_foster_id = null;
  const { error } = await supabase.from('aasra_ghar_rescues').update(patch).eq('id', str(formData, 'rescue_id'));
  if (error) fail(back, 'Could not update the animal.');
  revalidatePath('/aasra-ghar');
  done(back, 'Status updated.');
}

export async function createCampaign(formData: FormData) {
  const back = '/admin/b2b';
  const { supabase } = await admin(back);
  const parsed = b2bSchema.safeParse({
    brand_name: str(formData, 'brand_name'),
    contact_name: str(formData, 'contact_name'),
    contact_email: str(formData, 'contact_email'),
    city: str(formData, 'city'),
    campaign_type: str(formData, 'campaign_type'),
    budget_inr: str(formData, 'budget_inr') || undefined,
    status: str(formData, 'status') || 'lead',
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const { error } = await supabase.from('b2b_campaigns').insert({ ...parsed.data!, budget_inr: parsed.data!.budget_inr ?? null });
  if (error) fail(back, 'Could not add the campaign.');
  revalidatePath('/admin/b2b');
  done(back, 'Campaign added.');
}

export async function setCampaignStatus(formData: FormData) {
  const back = '/admin/b2b';
  const { supabase } = await admin(back);
  const status = str(formData, 'status');
  if (!['lead', 'active', 'completed'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase.from('b2b_campaigns').update({ status }).eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not update the campaign.');
  revalidatePath('/admin/b2b');
  done(back, 'Campaign updated.');
}

export async function deleteCampaign(formData: FormData) {
  const back = '/admin/b2b';
  const { supabase } = await admin(back);
  const { error } = await supabase.from('b2b_campaigns').delete().eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not delete the campaign.');
  revalidatePath('/admin/b2b');
  done(back, 'Campaign deleted.');
}

export async function saveSettings(formData: FormData) {
  const back = '/admin/settings';
  const { supabase } = await admin(back);
  const pct = Number(str(formData, 'handler_payout_percent'));
  const upi = str(formData, 'upi_id').trim();
  const wa = str(formData, 'support_whatsapp').trim();
  if (!Number.isFinite(pct) || pct < 0 || pct > 100) fail(back, 'Payout percentage must be between 0 and 100');
  if (!/^[\w.\-]{2,}@[A-Za-z]{2,}$/.test(upi)) fail(back, 'Enter a valid UPI ID such as petixa@upi');
  if (wa && !/^\+?\d[\d\s-]{8,15}$/.test(wa)) fail(back, 'Enter the WhatsApp number with country code');
  const rows = [
    { key: 'handler_payout_percent', value: pct, is_public: false },
    { key: 'upi_id', value: upi, is_public: true },
    { key: 'support_whatsapp', value: wa, is_public: true },
    { key: 'payment_simulation', value: formData.get('payment_simulation') === 'on', is_public: true },
  ];
  const { error } = await supabase.from('app_settings').upsert(rows, { onConflict: 'key' });
  if (error) fail(back, 'Could not save settings.');
  revalidatePath('/admin/settings');
  done(back, 'Settings saved.');
}

export async function markPayoutPaid(formData: FormData) {
  const back = '/admin/settings';
  const { supabase } = await admin(back);
  const { error } = await supabase.from('handler_payouts').update({ status: 'paid', paid_at: new Date().toISOString() }).eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not update the payout.');
  revalidatePath('/admin/settings');
  done(back, 'Payout marked as paid.');
}

/** Deletes a person's whole account. The database function checks admin rights and keeps anyone with money records. */
export async function deletePerson(formData: FormData) {
  const back = str(formData, 'back') || '/admin/people';
  const { supabase, user } = await admin(back);
  const id = str(formData, 'user_id');
  if (!id) fail(back, 'Choose a person.');
  if (id === user.id) fail(back, 'You cannot delete your own account here.');
  const { error } = await supabase.rpc('admin_delete_user', { p_user: id });
  if (error) fail(back, error.message?.startsWith('This ') || error.message?.startsWith('You ') ? error.message : 'Could not delete this person.');
  revalidatePath('/admin/people');
  revalidatePath('/admin/providers');
  revalidatePath('/providers');
  done(back, 'Account deleted.');
}

/** Deletes one partner listing. The person's account stays. */
export async function deletePartnerProfile(formData: FormData) {
  const back = str(formData, 'back') || '/admin/providers';
  const { supabase } = await admin(back);
  const { error } = await supabase.rpc('admin_delete_provider', { p_id: str(formData, 'provider_id') });
  if (error) fail(back, error.message?.startsWith('This ') ? error.message : 'Could not delete this partner profile.');
  revalidatePath('/admin/providers');
  revalidatePath('/providers');
  done(back, 'Partner profile deleted.');
}
