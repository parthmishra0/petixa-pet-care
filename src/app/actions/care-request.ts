'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { firstError, phone, pincode } from '@/lib/schemas';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { revalidatePath } from 'next/cache';
import { after } from 'next/server';
import { alertTeamEmail, alertTeamWhatsApp } from '@/lib/adapters';

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid date').or(z.literal(''));
const schema = z.object({
  service: z.string().max(60),
  pin: pincode,
  city: z.string().trim().min(2, 'Enter your city').max(60),
  area: z.string().trim().min(2, 'Enter your neighbourhood').max(120),
  pet: z.string().trim().min(2, 'Tell us a little about your pet').max(300),
  start: date,
  end: date,
  notes: z.string().trim().max(800),
  name: z.string().trim().min(2, 'Enter your name').max(80),
  mobile: phone,
  email: z.string().trim().email('Enter a valid email').max(120).or(z.literal('')),
  preference: z.enum(['WhatsApp', 'Phone call', 'Either']),
  consent: z.literal('yes', { errorMap: () => ({ message: 'Please confirm we may contact you about this request' }) }),
  website: z.string().max(250),
});
export type CareResult = { ok: true } | { ok: false; error: string; signIn?: true };

/** The care request form at /request-care. Anyone can open the form; sending it needs an account. */
export async function submitCareRequest(input: unknown): Promise<CareResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, signIn: true, error: 'Please sign in to send your request.' };
  const result = schema.safeParse(input);
  if (!result.success) return { ok: false, error: firstError(result.error) };
  const d = result.data;
  const service = SERVICE_PAGES.find(s => s.slug === d.service);
  if (!service && d.service !== 'not-sure') return { ok: false, error: 'Choose a service' };
  if (d.website) return { ok: false, error: 'We could not send your request. Please try again.' };
  const now = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  if ((d.start && d.start < now) || (d.end && d.end < now)) return { ok: false, error: 'Choose today or a future date.' };
  if (d.end && d.start && d.end < d.start) return { ok: false, error: 'The end date must be on or after the start date.' };
  const message = [
    'Website care enquiry — ' + (service?.name ?? 'Help choosing a service'),
    'Location: ' + d.area + ', ' + d.city + ' — PIN ' + d.pin,
    'Pet: ' + d.pet,
    'Dates: ' + (d.start || 'Flexible') + (d.end ? ' to ' + d.end : ''),
    'Preferred contact: ' + d.preference,
    ...(d.notes ? ['Requirements: ' + d.notes] : []),
    ...(user.email ? ['Petixa account: ' + user.email] : []),
  ].join('\n');
  const { error } = await supabase.rpc('submit_contact', { p: { name: d.name, phone: d.mobile, email: d.email || user.email || '', topic: 'booking', message, website: d.website } });
  if (error) {
    console.error('care request failed', error.code);
    return { ok: false, error: 'We could not send your request. Try again, or contact us on WhatsApp.' };
  }
  // Same team alerts as a signed-in request, sent after the reply so the pet parent is not kept waiting.
  const lines = [...message.split('\n'), `From: ${d.name}, ${d.mobile}`, 'Open: Admin > Inquiries > Contact messages'];
  after(() => Promise.all([
    alertTeamWhatsApp(lines.join('\n')),
    alertTeamEmail(`New care request: ${service?.name ?? 'Help choosing'}, ${d.area}`, lines),
  ]));
  revalidatePath('/admin/inquiries');
  return { ok: true };
}
