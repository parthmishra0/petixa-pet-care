import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { safeNext } from '@/lib/utils';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const next = safeNext(searchParams.get('next'), '/dashboard');
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const res = NextResponse.redirect(`${origin}${next}`);
      res.cookies.set('petixa_loc_sync', '1', { path: '/', maxAge: 600, sameSite: 'lax', httpOnly: false });
      return res;
    }
  }
  return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent('That link has expired or was already used. Please sign in again.')}`);
}
