'use server';

import { revalidatePath } from 'next/cache';
import { fosterSchema, aasraApplicationSchema, rescuerRequestSchema, firstError } from '@/lib/schemas';
import { fail, done, getSessionProfile, requireRole } from '@/lib/utils';
import { createClient } from '@/lib/supabase/server';
import { APP_STATUS, RESCUER_STATUS } from '@/lib/aasra';
import { redirect } from 'next/navigation';

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

export async function applyToFoster(formData: FormData) {
  const rescueId = str(formData, 'rescue_id');
  const back = `/aasra-ghar/${rescueId}`;
  const { supabase, user } = await getSessionProfile();
  if (!user) redirect(`/login?next=${encodeURIComponent(back)}`);

  const intent = ['Foster', 'Adopt', 'Foster or adopt'].includes(str(formData, 'intent')) ? str(formData, 'intent') : 'Foster';
  const parsed = fosterSchema.safeParse({
    rescue_id: rescueId,
    home_type: str(formData, 'home_type'),
    experience_notes: str(formData, 'experience_notes'),
  });
  if (!parsed.success) fail(back, firstError(parsed.error));

  const { data: rescue } = await supabase.from('aasra_ghar_rescues').select('id, foster_status, animal_name').eq('id', rescueId).maybeSingle();
  if (!rescue) fail('/aasra-ghar', 'That animal could not be found.');
  if (rescue!.foster_status === 'adopted') fail(back, `${rescue!.animal_name} has already found a home.`);

  const { error } = await supabase.from('foster_applications').insert({
    rescue_id: rescueId,
    applicant_id: user!.id,
    home_type: parsed.data!.home_type,
    experience_notes: `[${intent}] ${parsed.data!.experience_notes}`,
    status: 'submitted',
  });
  if (error) {
    if (error.code === '23505') fail(back, 'You have already applied for this animal. Track it on your dashboard.');
    fail(back, 'Could not send your application. Please try again.');
  }
  revalidatePath('/dashboard');
  done('/dashboard', `Application sent for ${rescue!.animal_name}. The Aasra Ghar team will contact you.`);
}

/** Photos are uploaded straight from the browser to the private bucket; this action saves the application row. */
export async function submitAasraApplication(formData: FormData) {
  const back = '/aasra-ghar/apply';
  let paths: string[] = [];
  try { paths = JSON.parse(str(formData, 'photo_paths')); } catch { /* handled by the schema */ }
  const yes = (k: string) => str(formData, k) === 'yes';
  const parsed = aasraApplicationSchema.safeParse({
    id: str(formData, 'id'),
    full_name: str(formData, 'full_name'),
    phone: str(formData, 'phone'),
    email: str(formData, 'email'),
    pincode: str(formData, 'pincode'),
    state: str(formData, 'state'),
    city: str(formData, 'city'),
    area: str(formData, 'area'),
    home_type: str(formData, 'home_type'),
    indoor_space: str(formData, 'indoor_space'),
    household_consent: formData.get('household_consent') === 'on',
    has_pets: yes('has_pets'),
    pets_note: str(formData, 'pets_note'),
    animals: str(formData, 'animals'),
    duration: str(formData, 'duration'),
    medical_training: yes('medical_training'),
    medical_details: str(formData, 'medical_details'),
    rescue_experience: yes('rescue_experience'),
    rescue_details: str(formData, 'rescue_details'),
    photo_paths: Array.isArray(paths) ? paths.map(String) : [],
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const supabase = await createClient();
  const { error } = await supabase.rpc('submit_aasra_application', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) {
    console.error('submit_aasra_application failed', error.code, error.message);
    fail(back, 'We could not save your application. Please check the details and try again.');
  }
  done(back, 'Thank you for offering a safe space. The Aasra Ghar team will review your application and your home photos, and contact you on WhatsApp before anything is confirmed.');
}

export async function setAasraApplication(formData: FormData) {
  const back = str(formData, 'back') || '/admin/aasra-ghar';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!(status in APP_STATUS)) fail(back, 'Unknown status');
  const { data, error } = await supabase
    .from('aasra_ghar_applications')
    .update({ status, admin_note: str(formData, 'admin_note').slice(0, 600) || null, updated_at: new Date().toISOString() })
    .eq('id', str(formData, 'id'))
    .select('id');
  if (error) console.error('setAasraApplication failed', error.code, error.message);
  if (error || !data?.length) fail(back, 'Could not update this application.');
  done(back, 'Application updated.');
}

/** NGO or independent rescuer asks for temporary foster help. Needs a signed-in account so the request shows on their dashboard. */
export async function submitRescuerRequest(formData: FormData) {
  const back = '/aasra-ghar/request';
  const { supabase, user } = await getSessionProfile();
  if (!user) redirect(`/login?next=${encodeURIComponent(back)}`);
  const parsed = rescuerRequestSchema.safeParse({
    org_type: str(formData, 'org_type'), org_name: str(formData, 'org_name'), contact_name: str(formData, 'contact_name'),
    phone: str(formData, 'phone'), email: str(formData, 'email'), pincode: str(formData, 'pincode'), state: str(formData, 'state'),
    city: str(formData, 'city'), area: str(formData, 'area'), animals: str(formData, 'animals'), animal_count: str(formData, 'animal_count'),
    days_needed: str(formData, 'days_needed'), urgency: str(formData, 'urgency') || 'this_week', details: str(formData, 'details'),
  });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const { error } = await supabase.rpc('submit_rescuer_request', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) {
    console.error('submit_rescuer_request failed', error.code, error.message);
    fail(back, 'We could not save your request. Please check the details and try again.');
  }
  revalidatePath('/dashboard');
  revalidatePath('/admin/aasra-ghar');
  done('/dashboard', 'Request received. The Aasra Ghar team will contact you to arrange a foster home. You can follow it here.');
}

export async function setRescuerRequest(formData: FormData) {
  const back = str(formData, 'back') || '/admin/aasra-ghar';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!(status in RESCUER_STATUS)) fail(back, 'Unknown status');
  const { data, error } = await supabase
    .from('rescuer_requests')
    .update({ status, admin_note: str(formData, 'admin_note').slice(0, 600) || null, updated_at: new Date().toISOString() })
    .eq('id', str(formData, 'id'))
    .select('id');
  if (error) console.error('setRescuerRequest failed', error.code, error.message);
  if (error || !data?.length) fail(back, 'Could not update this request.');
  revalidatePath('/dashboard');
  done(back, 'Request updated.');
}
