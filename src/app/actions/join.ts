'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { JOIN_COOKIE, FINISH, joinSchema } from '@/lib/join';
import { finishJoin, register } from '@/lib/join-save';
import { lookupPin } from '@/lib/pincode';
import { firstError, signupSchema } from '@/lib/schemas';
import { createClient } from '@/lib/supabase/server';
import { siteUrl } from '@/lib/utils';

/** step says which screen holds the box to fix. */
export type JoinState = { error?: string; step?: 1 | 2 | 3; checkEmail?: string; haveAccount?: string };

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const TRY_AGAIN = 'We could not save that. Please try again, or message us on WhatsApp.';

/** The registration form at /join. The answers are kept while the person signs in, then saved by /join/finish. */
export async function joinPartner(_: JoinState, f: FormData): Promise<JoinState> {
  if (str(f, 'website')) return { error: TRY_AGAIN, step: 3 };
  if (!joinSchema.shape.provider_type.safeParse(str(f, 'provider_type')).success) return { error: 'Choose the work you want to do', step: 1 };
  let city = str(f, 'city'), state = str(f, 'state');
  if (!city) {
    const place = await lookupPin(str(f, 'pincode'));
    if (place.ok) { city = place.city; state = place.state; }
  }
  const parsed = joinSchema.safeParse({ provider_type: str(f, 'provider_type'), full_name: str(f, 'full_name'), phone: str(f, 'phone'), pincode: str(f, 'pincode'), city, state, area: str(f, 'area') });
  if (!parsed.success) return { error: firstError(parsed.error), step: 2 };
  const draft = parsed.data;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    if (!(await register(supabase, draft))) return { error: TRY_AGAIN, step: 2 };
    redirect('/join/done');
  }

  (await cookies()).set(JOIN_COOKIE, JSON.stringify(draft), { path: '/', maxAge: 60 * 60, sameSite: 'lax', httpOnly: true, secure: process.env.NODE_ENV === 'production' });
  const back = `${await siteUrl()}/auth/callback?next=${encodeURIComponent(FINISH)}`;

  if (str(f, 'method') === 'google') {
    const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: back, queryParams: { prompt: 'select_account' } } });
    if (error || !data?.url) return { error: 'Google did not open. Please use email below.', step: 3 };
    redirect(data.url);
  }

  const login = signupSchema.pick({ email: true, password: true }).safeParse({ email: str(f, 'email'), password: String(f.get('password') ?? '') });
  if (!login.success) return { error: firstError(login.error), step: 3 };
  const { data, error } = await supabase.auth.signUp({
    ...login.data,
    options: { emailRedirectTo: back, data: { full_name: draft.full_name, phone: draft.phone, city: draft.city, pincode: draft.pincode, state: draft.state, join: draft } },
  });
  // Supabase answers with an account that has no identities when the email is already registered.
  if (error?.code === 'user_already_exists' || (data?.user && !data.user.identities?.length)) return { haveAccount: login.data.email, step: 3 };
  if (error) {
    console.error('join sign-up failed', error.code, error.message);
    return { error: error.code === 'over_email_send_rate_limit' ? 'We cannot send emails right now. Please use Google, or message us on WhatsApp.' : error.message, step: 3 };
  }
  if (data.session) redirect(await finishJoin());
  return { checkEmail: login.data.email };
}
