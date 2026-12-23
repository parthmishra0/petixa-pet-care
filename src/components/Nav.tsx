import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/actions/auth';
import { Logo } from '@/components/ui';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import NavClient, { type NavLink } from '@/components/NavClient';
import LocationSync from '@/components/LocationSync';
import { BOOKINGS_OPEN } from '@/lib/launch';

export default async function Nav() {
  const supabase = await createClient();
  const [{ data: claims }, { general }] = await Promise.all([supabase.auth.getClaims(), getSiteSettings()]);
  const uid = (claims?.claims?.sub as string | undefined) ?? null;
  let role: string | null = null;
  let name = '';
  let unread = 0;
  let hasLocation = false;
  let hasPet = false;
  let isPartner = false;
  if (uid) {
    const [{ data: p }, { count }, { count: petCount }, { count: partnerCount }] = await Promise.all([
      supabase.from('profiles').select('role, full_name, location_updated_at').eq('id', uid).maybeSingle(),
      supabase.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('is_read', false),
      supabase.from('pets').select('id', { count: 'exact', head: true }).eq('owner_id', uid),
      supabase.from('providers').select('id', { count: 'exact', head: true }).eq('user_id', uid),
    ]);
    isPartner = (partnerCount ?? 0) > 0;
    hasPet = (petCount ?? 0) > 0;
    role = p?.role ?? 'pet_parent';
    name = p?.full_name ?? '';
    unread = count ?? 0;
    hasLocation = !!p?.location_updated_at;
  }

  const partnerApp = isPartner && role !== 'admin';
  // Visitors only see pages they can open without signing in.
  const links: NavLink[] = !uid ? [
    { label: 'Request care', href: '/request-care' },
    { label: 'Play Pet Squad', href: '/game' },
    { label: 'Services', href: '/bengaluru' },
    { label: 'Cities', href: '/cities' },
    { label: 'How it works', href: '/how-it-works' },
    { label: 'Blog', href: '/blog' },
    { label: 'Animal rescue groups', href: '/animal-ngos' },
    { label: 'Become a partner', href: '/become-a-partner' },
    { label: 'Contact', href: '/contact' },
  ] : partnerApp ? [
    { label: 'Jobs', href: '/jobs' },
    { label: 'Chats', href: '/chats' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ] : [
    { label: 'Home', href: '/' },
    ...(BOOKINGS_OPEN ? [{ label: 'Find Partners', href: '/providers' }] : []),
    { label: 'On-call vet', href: '/find/on-call-vet' },
    { label: 'Services and pricing', href: '/how-it-works#services' },
    { label: 'How it works', href: '/how-it-works#how' },
    { label: 'Vetting and standards', href: '/how-it-works#standards' },
    { label: 'Reviews', href: '/how-it-works#reviews' },
    { label: 'Questions', href: '/how-it-works#faq' },
    { label: 'Pet game', href: '/game' },
    { label: 'Shop', href: '/shop' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];
  const account: NavLink[] = [];
  if (partnerApp) account.push({ label: 'Partner profile', href: '/jobs/profile' });
  else if (role === 'pet_parent') account.push({ label: 'My requests', href: '/requests' }, { label: 'Bookings', href: '/bookings' }, { label: 'My pets', href: '/pets' }, { label: 'My account', href: '/dashboard' });
  if (role === 'handler' || role === 'city_host') account.push({ label: 'Partner workspace', href: '/partner' });
  if (role === 'admin') account.push({ label: 'Bookings', href: '/bookings' });
  if (role === 'admin' && isPartner) account.push({ label: 'Partner jobs app', href: '/jobs' });
  account.push({ label: 'About Petixa', href: '/about' }, { label: 'Privacy policy', href: '/privacy' }, { label: 'Terms of service', href: '/terms' });

  const wa = general.whatsapp ? whatsappLink(general.whatsapp) : '';
  const digits = general.whatsapp.replace(/\D/g, '');
  const tel = digits ? `tel:+${digits.length === 10 ? '91' + digits : digits}` : '';

  return (
    <>
    <NavClient
      logo={<Logo light height={36} />} drawerLogo={<span className="flex items-center gap-2.5"><Logo showName={false} height={32} /><span className="text-base font-semibold tracking-tight">{general.site_name}</span></span>}
      links={links} account={account} role={role} hasPet={hasPet} isPartner={isPartner} signedIn={!!uid} name={name} unread={unread}
      wa={wa} tel={tel} instagram={general.instagram} signOutAction={signOut}
    />
    {uid && role !== 'admin' && <LocationSync signedIn hasLocation={hasLocation} />}
    </>
  );
}
