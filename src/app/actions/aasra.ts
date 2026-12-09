'use server';

import { revalidatePath } from 'next/cache';
import { fosterSchema, firstError } from '@/lib/schemas';
import { fail, done, getSessionProfile } from '@/lib/utils';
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
