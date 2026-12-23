import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { CITY_SLUGS } from '@/lib/city-slugs';

const STAFF_HOME: Record<string, string> = { admin: '/admin', handler: '/partner', city_host: '/partner', pet_parent: '/dashboard' };
const AUTH_PAGES = ['/login', '/signup', '/forgot-password'];
/** Like Facebook: visitors see only these pages. Everything else opens after they sign in. */
const PUBLIC = ['/', '/request-care', '/bengaluru', '/become-a-partner', '/cities', '/animal-ngos', ...CITY_SLUGS.map((c) => '/' + c), '/login', '/signup', '/forgot-password', '/reset-password', '/privacy', '/terms', '/delete-account', '/about', '/contact', '/how-it-works', '/blog', '/admin/login', '/game', '/app'];
// The blog, the service, city and NGO pages and How Petixa works stay open so Google can list them. Aasra Ghar is open so people can read about fostering before they sign in; its forms and animal pages still need an account. Visitors can open the pet game at /game and the form at /request-care, but playing and sending both need an account (checked in the game and in the action).
const isPublic = (p: string) => PUBLIC.includes(p) || p === '/aasra-ghar' || p.startsWith('/auth/') || p.startsWith('/blog/') || p.startsWith('/bengaluru/') || p.startsWith('/animal-ngos/') || p.startsWith('/games/');

/** First part of every address that needs an account. Add new private sections here. Anything unknown gets the "not found" page, not the sign-in page. */
const PRIVATE = ['aasra-ghar', 'admin', 'bookings', 'chat', 'chats', 'dashboard', 'find', 'handler', 'jobs', 'notifications', 'onboarding', 'partner', 'pets', 'providers', 'requests', 'shop'];
const exists = (p: string) => isPublic(p) || PRIVATE.includes(p.split('/')[1]);
/** People applying as a partner are mostly new, so they start at sign-up. */
const gate = (p: string) => (p.startsWith('/providers/apply') ? '/signup' : '/login');

export async function middleware(request: NextRequest) {
  const p0 = request.nextUrl.pathname;
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith('sb-'));
  const isAdmin0 = p0 === '/admin' || p0.startsWith('/admin/');
  // No sign-in cookie at all: public pages load as they are, every other page goes to sign in.
  if (!hasSession && !isAdmin0) {
    if (isPublic(p0) || !exists(p0)) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = gate(p0);
    url.search = `?next=${encodeURIComponent(p0 + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list: Array<{ name: string; value: string; options: CookieOptions }>) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  const isAuthPage = AUTH_PAGES.includes(path);

  const redirect = (to: string, next?: string) => {
    const url = request.nextUrl.clone();
    url.pathname = to;
    url.search = next ? `?next=${encodeURIComponent(next)}` : '';
    const r = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };

  // Admin area: only a verified account whose profile role is 'admin' gets in. Everyone else is sent to the admin login.
  const isAdminPath = path === '/admin' || path.startsWith('/admin/');
  if (isAdminPath) {
    const onLogin = path === '/admin/login';
    let isAdmin = false;
    if (user) {
      const { data: p } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
      isAdmin = p?.role === 'admin';
    }
    if (isAdmin) return onLogin ? redirect('/admin') : response;
    if (onLogin) return response;
    const r = redirect('/admin/login');
    r.headers.set('Cache-Control', 'no-store');
    return r;
  }

  if (!user) {
    if (!isPublic(path) && exists(path)) return redirect(gate(path), path + request.nextUrl.search);
    return response;
  }

  // Open pages load as they are. Every other page needs a finished profile, so someone who signed in
  // with Google and skipped the profile step is sent back to it before using the site.
  const skipsProfileCheck = (isPublic(path) && !isAuthPage) || path === '/onboarding' || path.startsWith('/providers/apply');
  if (skipsProfileCheck) return response;

  const { data: profile } = await supabase.from('profiles').select('role, onboarded').eq('id', user.id).maybeSingle();
  const role: string = profile?.role ?? 'pet_parent';
  const home = STAFF_HOME[role] ?? '/dashboard';

  if (isAuthPage) return redirect(profile?.onboarded === false ? '/onboarding' : home);
  if (profile && !profile.onboarded) return redirect('/onboarding', path + request.nextUrl.search);

  if (path === '/admin' || path.startsWith('/admin/')) {
    if (role !== 'admin') return redirect(home);
  }
  if (path === '/partner' || path.startsWith('/partner/')) {
    if (!['handler', 'city_host', 'admin'].includes(role)) return redirect(home);
  }
  if (path === '/dashboard' && role !== 'pet_parent') return redirect(home);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|api/|\\.well-known/|downloads/|google[0-9a-f]+\\.html$|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|apk)$).*)'],
};
