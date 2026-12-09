'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { phone, firstError } from '@/lib/schemas';
import { done, fail, requireRole } from '@/lib/utils';

import { CONTACT_TOPICS } from '@/lib/contact-topics';
const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  email: z.string().trim().email('Enter a valid email').max(120).optional().or(z.literal('')),
  topic: z.enum(['general', 'booking', 'provider', 'rescue', 'other']),
  message: z.string().trim().min(5, 'Write a short message so we know how to help').max(2000, 'Please keep your message under 2000 characters'),
});
const str = (f: FormData, k: string) => String(f.get(k) ?? '');

export async function sendContact(formData: FormData) {
  const back = '/contact#message-form';
  const parsed = schema.safeParse({ name: str(formData, 'name'), phone: str(formData, 'phone'), email: str(formData, 'email'), topic: str(formData, 'topic') || 'general', message: str(formData, 'message') });
  if (!parsed.success) fail(back, firstError(parsed.error));
  const supabase = await createClient();
  const { error } = await supabase.rpc('submit_contact', { p: { ...parsed.data!, website: str(formData, 'website') } });
  if (error) fail(back, 'We could not send your message. Please try again, or message us on WhatsApp.');
  done(back, 'Thank you. Your message has reached the Petixa team and we will reply by phone or WhatsApp.');
}

export async function setContactStatus(formData: FormData) {
  const back = str(formData, 'back') || '/admin/inquiries?tab=contact';
  const { supabase } = await requireRole(['admin'], back);
  const status = str(formData, 'status');
  if (!['new', 'contacted', 'confirmed', 'closed'].includes(status)) fail(back, 'Unknown status');
  const { error } = await supabase.from('contact_messages').update({ status }).eq('id', str(formData, 'id'));
  if (error) fail(back, 'Could not update the message.');
  revalidatePath('/admin/inquiries');
  done(back, 'Message updated.');
}
