'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { phone, pincode } from '@/lib/schemas';
import { done, fail, requireRole } from '@/lib/utils';
import { after } from 'next/server';
import { cleanAnswers, isRequestService, answerLines, REQUEST_LABEL } from '@/lib/requests';
import { alertTeamWhatsApp, alertTeamEmail } from '@/lib/adapters';

const base = z.object({
  service: z.string(),
  petId: z.string().uuid().nullable().optional(),
  petName: z.string().trim().max(80).optional().default(''),
  petSpecies: z.enum(['dog', 'cat', 'other']).optional().default('dog'),
  answers: z.record(z.union([z.string(), z.array(z.string())])).default({}),
  notes: z.string().trim().max(2000, 'Please keep your note under 2000 characters').optional().default(''),
  contactName: z.string().trim().min(2, 'Enter your name').max(80),
  contactPhone: phone,
  contactPref: z.enum(['whatsapp', 'call', 'either']),
  pincode,
  locality: z.string().trim().min(2, 'Enter your area or neighbourhood').max(120),
  city: z.string().trim().min(2, 'Enter your city or town').max(60),
});

export type RequestResult = { ok: true } | { ok: false; error: string };

/** Saves a service request from the step-by-step form. The Petixa team follows up by hand. */
export async function submitServiceRequest(input: unknown): Promise<RequestResult> {
  const parsed = base.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Please check your answers' };
  const d = parsed.data;
  if (!isRequestService(d.service)) return { ok: false, error: 'That service is not available' };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Please sign in again, then send your request.' };

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

  let petName = d.petName;
  let petSpecies = d.petSpecies;
  if (d.petId) {
    const { data: pet } = await supabase.from('pets').select('id, name, species').eq('id', d.petId).eq('owner_id', user.id).maybeSingle();
    if (!pet) return { ok: false, error: 'Choose one of your own pets' };
    petName = pet.name;
    petSpecies = (['dog', 'cat', 'other'].includes(pet.species) ? pet.species : 'other') as typeof petSpecies;
  }
  if (!petName) return { ok: false, error: "Enter your pet's name" };
  const { answers, error } = cleanAnswers(d.service, d.answers, today, petSpecies);
  if (error) return { ok: false, error };

  const { error: insErr } = await supabase.from('service_requests').insert({
    user_id: user.id,
    service: d.service,
    pet_id: d.petId ?? null,
    pet_name: petName,
    pet_species: petSpecies,
    answers,
    notes: d.notes || null,
    contact_name: d.contactName,
    contact_phone: d.contactPhone.replace(/[\s-]/g, ''),
    contact_pref: d.contactPref,
    pincode: d.pincode,
    locality: d.locality,
    city: d.city,
  });
  if (insErr) {
    console.error('service request insert failed', insErr.code, insErr.message);
    return { ok: false, error: 'We could not send your request. Please try again, or message us on WhatsApp.' };
  }
  // Email and WhatsApp alerts to the Petixa team, sent after the reply so the pet parent is not kept waiting.
  const label = REQUEST_LABEL[d.service];
  const prefText = { whatsapp: 'WhatsApp', call: 'a call', either: 'WhatsApp or a call' }[d.contactPref];
  const lines = [
    `New Petixa request: ${label} for ${petName} (${petSpecies})`,
    `From: ${d.contactName}, ${d.contactPhone.replace(/[\s-]/g, '')} (prefers ${prefText})`,
    `Where: ${d.locality}, ${d.city} ${d.pincode}`,
    ...answerLines(d.service, answers).map(([q, a]) => `${q} ${a}`),
    ...(d.notes ? [`Notes: ${d.notes}`] : []),
    'Open: Admin > Requests',
  ];
  after(() => Promise.all([
    alertTeamWhatsApp(lines.join('\n')),
    alertTeamEmail(`New request: ${label} for ${petName}, ${d.locality}`, lines),
  ]));

  revalidatePath('/requests');
  revalidatePath('/admin/requests');
  return { ok: true };
}

const str = (f: FormData, k: string) => String(f.get(k) ?? '');

/** Admin: move a request along and keep a private note. */
export async function updateServiceRequest(formData: FormData) {
  const raw = str(formData, 'back');
  const back = raw.startsWith('/admin/requests') ? raw : '/admin/requests';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!['new', 'contacted', 'arranged', 'closed'].includes(status)) fail(back, 'Unknown status');
  const note = str(formData, 'admin_note').trim().slice(0, 2000);
  const { error } = await supabase.from('service_requests').update({ status, admin_note: note || null }).eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not update the request.');
  revalidatePath('/admin/requests');
  revalidatePath('/requests');
  done(back, 'Request updated.');
}
