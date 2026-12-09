import Link from 'next/link';
import { Bell } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/actions/auth';
import { Logo } from '@/components/ui';

export default async function Nav() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const uid = (claims?.claims?.sub as string | undefined) ?? null;
  let role: string | null = null;
  let name = '';
  let unread = 0;
  if (uid) {
    const [{ data: p }, { count }] = await Promise.all([
      supabase.from('profiles').select('role, full_name').eq('id', uid).maybeSingle(),
      supabase.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('is_read', false),
    ]);
    role = p?.role ?? 'pet_parent';
    name = p?.full_name ?? '';
    unread = count ?? 0;
  }

  const links: Array<[string, string]> = [['Find a provider', '/providers'], ['Aasra Ghar', '/aasra-ghar'], ['Blog', '/blog'], ['About', '/about'], ['Contact', '/contact']];
  if (role === 'pet_parent') links.unshift(['Dashboard', '/dashboard'], ['My pets', '/pets'], ['Bookings', '/bookings']);
  if (role === 'handler' || role === 'city_host') links.unshift(['Workspace', '/handler']);
  if (role === 'admin') links.unshift(['Admin', '/admin'], ['Bookings', '/bookings']);
  if (!role) links.splice(1, 0, ['Services', '/#services']);
  if (!role || role === 'pet_parent') links.push(['Become a provider', '/providers/apply']);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium lg:flex" aria-label="Main">
          {links.map(([t, h]) => (
            <Link key={h} href={h} className="text-slate-600 transition-colors duration-150 hover:text-ink">
              {t}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {uid ? (
            <>
              <Link href="/notifications" className="btn-ghost btn-sm relative" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}>
                <Bell className="h-4 w-4" />
                {unread > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </Link>
              <span className="hidden text-sm text-gray-600 xl:inline">{name.split(' ')[0]}</span>
              <form action={signOut}>
                <button className="btn-outline btn-sm">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost btn-sm">
                Sign in
              </Link>
              <Link href="/signup" className="btn-primary btn-sm">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
      <nav className="container-page flex gap-5 overflow-x-auto pb-2.5 text-sm font-medium lg:hidden" aria-label="Mobile">
        {links.map(([t, h]) => (
          <Link key={h} href={h} className="whitespace-nowrap text-gray-700">
            {t}
          </Link>
        ))}
      </nav>
    </header>
  );
}
