import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = safeNext(searchParams.get('next'), '/dashboard');
  const oauthError = searchParams.get('error_description');
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // A first sign-in with Google has no phone or address yet, so finish the profile first.
      // People registering as a partner gave theirs at /join and are never asked for a pet.
      let to = next;
      if (data.user && next !== '/reset-password' && !next.startsWith('/onboarding') && !next.startsWith('/join')) {
        const { data: profile } = await supabase.from('profiles').select('onboarded').eq('id', data.user.id).maybeSingle();
        if (profile && !profile.onboarded) to = `/onboarding${next !== '/dashboard' ? `?next=${encodeURIComponent(next)}` : ''}`;
      }
      const res = NextResponse.redirect(`${origin}${to}`);
      res.cookies.set('petixa_loc_sync', '1', { path: '/', maxAge: 600, sameSite: 'lax', httpOnly: false });
      return res;
    }
  }
  const msg = oauthError ? 'Google sign-in did not finish. Please try again.' : 'That link has expired or was already used. Please sign in again.';
  return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(msg)}${next.startsWith('/join') ? `&next=${encodeURIComponent(next)}` : ''}`);
}
