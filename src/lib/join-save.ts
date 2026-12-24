import 'server-only';
import { after } from 'next/server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import type { SupabaseClient } from '@supabase/supabase-js';
import { alertTeamEmail, alertTeamWhatsApp } from '@/lib/adapters';
import { getPartner } from '@/lib/jobs';
import { FINISH, JOIN_COOKIE, readDraft, type JoinDraft } from '@/lib/join';
import { TYPE_META } from '@/lib/providers';
import { createClient } from '@/lib/supabase/server';

/** Saves the registration for the signed-in person. */
export async function register(supabase: SupabaseClient, d: JoinDraft): Promise<boolean> {
  const { data: isNew, error } = await supabase.rpc('join_as_partner', { p: { ...d, agrees: true } });
  if (error) {
    console.error('join_as_partner failed', error.code, error.message);
    return false;
  }
  const loc = await supabase.rpc('set_my_location', { p_lat: null, p_lng: null, p_source: 'pincode', p_pincode: d.pincode, p_locality: d.area || null, p_city: d.city, p_state: d.state || null });
  if (loc.error) console.error('set_my_location failed', loc.error.code, loc.error.message);
  if (isNew) {
    const what = TYPE_META[d.provider_type].label;
    const lines = [`New partner registration: ${what}`, `${d.full_name}, ${d.phone}`, `${[d.area, d.city].filter(Boolean).join(', ')}, PIN ${d.pincode}`, 'Open: Admin > Partner applications'];
    after(() => Promise.all([alertTeamWhatsApp(lines.join('\n')), alertTeamEmail(`New partner: ${d.full_name}, ${what}`, lines)]));
  }
  revalidatePath('/', 'layout');
  return true;
}

/** Saves the answers a person gave before signing in. Returns the page to open next. */
export async function finishJoin(): Promise<string> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return `/login?next=${encodeURIComponent(FINISH)}`;
  if (await getPartner(supabase, user.id)) return '/jobs';
  const jar = await cookies();
  const draft = readDraft(jar.get(JOIN_COOKIE)?.value) ?? readDraft(user.user_metadata?.join);
  if (!draft) return '/join';
  if (!(await register(supabase, draft))) return `/join?error=${encodeURIComponent('We could not save your registration. Please try once more.')}`;
  jar.delete(JOIN_COOKIE);
  // Answers kept on the account are no longer needed, and must not register them again later.
  if (user.user_metadata?.join) await supabase.auth.updateUser({ data: { join: null } });
  return '/join/done';
}
