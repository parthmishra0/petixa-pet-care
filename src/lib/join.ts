import { z } from 'zod';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cityName, phone, pincode, PROVIDER_TYPES } from '@/lib/schemas';
import { getPartner } from '@/lib/jobs';

/** Holds the answers from /join while the person signs in with Google or finds their password. */
export const JOIN_COOKIE = 'petixa_join';
export { FINISH } from '@/lib/join-paths';

export const joinSchema = z.object({
  provider_type: z.enum(PROVIDER_TYPES, { errorMap: () => ({ message: 'Choose the work you want to do' }) }),
  full_name: z.string().trim().min(2, 'Enter your name').max(80),
  phone,
  pincode,
  city: cityName,
  state: z.string().trim().max(60).default(''),
  area: z.string().trim().max(80).default(''),
});
export type JoinDraft = z.infer<typeof joinSchema>;

export function readDraft(raw: unknown): JoinDraft | null {
  if (!raw) return null;
  try {
    const r = joinSchema.safeParse(typeof raw === 'string' ? JSON.parse(raw) : raw);
    return r.success ? r.data : null;
  } catch {
    return null;
  }
}

/** Someone who registered with email and still has answers waiting to be saved. */
export async function hasWaitingDraft(supabase: SupabaseClient, user: { id: string; user_metadata?: Record<string, unknown> }) {
  return !!readDraft(user.user_metadata?.join) && !(await getPartner(supabase, user.id));
}
