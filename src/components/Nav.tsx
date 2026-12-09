import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/actions/auth';
import { Logo } from '@/components/ui';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import NavClient, { type NavLink } from '@/components/NavClient';

export default async function Nav() {
  const supabase = await createClient();
  const [{ data: claims }, { general }] = await Promise.all([supabase.auth.getClaims(), getSiteSettings()]);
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

  const links: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'Find handlers', href: '/providers' },
    { label: 'Aasra Ghar', href: '/aasra-ghar' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];
  const account: NavLink[] = [];
  if (role === 'pet_parent') account.push({ label: 'My dashboard', href: '/dashboard' }, { label: 'My pets', href: '/pets' }, { label: 'Bookings', href: '/bookings' });
  if (role === 'handler' || role === 'city_host') account.push({ label: 'Handler workspace', href: '/handler' });
  if (role === 'admin') account.push({ label: 'Bookings', href: '/bookings' });
  account.push({ label: 'About Petixa', href: '/about' });

  const wa = general.whatsapp ? whatsappLink(general.whatsapp) : '';
  const digits = general.whatsapp.replace(/\D/g, '');
  const tel = digits ? `tel:+${digits.length === 10 ? '91' + digits : digits}` : '';

  return (
    <NavClient
      logo={<Logo />} drawerLogo={<span className="flex items-center gap-2.5"><Logo showName={false} height={32} /><span className="text-base font-semibold tracking-tight">{general.site_name}</span></span>}
      links={links} account={account} role={role} signedIn={!!uid} name={name} unread={unread}
      wa={wa} tel={tel} signOutAction={signOut}
    />
  );
}
