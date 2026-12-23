'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon, InstagramIcon } from '@/components/SocialIcons';
import { Menu, X, Bell, MessageCircle, Phone, ArrowRight, ShieldCheck, User, Briefcase, Gamepad2 } from 'lucide-react';

/* Phone tab bar for partners: their own app, like a delivery partner app. */
const PARTNER_TABS = [
  { label: 'Jobs', href: '/jobs', Icon: Briefcase, on: 'text-walk', dot: 'bg-walk-soft' },
  { label: 'Chats', href: '/chats', Icon: MessageCircle, on: 'text-sit', dot: 'bg-sit-soft' },
  { label: 'Alerts', href: '/notifications', Icon: Bell, on: 'text-brand', dot: 'bg-brand-soft' },
  { label: 'Profile', href: '/jobs/profile', Icon: User, on: 'text-groom', dot: 'bg-groom-soft' },
] as const;

const TOP_LINKS: NavLink[] = [
  { label: 'Services', href: '/#services' },
  { label: 'Cities', href: '/cities' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Blog', href: '/blog' },
];

export type NavLink = { label: string; href: string };
type Props = {
  logo: React.ReactNode; drawerLogo: React.ReactNode;
  links: NavLink[]; account: NavLink[]; role: string | null; hasPet: boolean; isPartner: boolean; signedIn: boolean; name: string; unread: number;
  wa: string; tel: string; instagram?: string; signOutAction: () => void | Promise<void>;
};

export default function NavClient({ logo, drawerLogo, links, account, role, hasPet, isPartner, signedIn, name, unread, wa, tel, instagram, signOutAction }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  // Close on navigation.
  useEffect(() => { setOpen(false); }, [path]);

  // Lock body scroll, close on Escape, keep focus inside the sheet, restore focus on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = sheet.current?.querySelector<HTMLElement>('a,button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab' || !sheet.current) return;
      const f = Array.from(sheet.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])'));
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const trigger = btn.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open]);

  const active = (h: string) => (h === '/' ? path === '/' : !h.includes('#') && path.startsWith(h));
  const isAdmin = role === 'admin';
  // Pet parents with a pet listed keep a header focused on finding care; the apply path stays in the footer.
  const partnerApp = isPartner && !isAdmin;
  const partnerPage = ['/jobs', '/chats', '/chat/'].some((p) => path === p || path.startsWith(p.endsWith('/') ? p : p + '/'));
  const joinable = !partnerApp && (!signedIn || role === 'pet_parent');
  const provider = joinable && !hasPet;

  return (
    <>
      <header className="sticky top-0 z-50 h-[4.5rem] bg-logo text-white">
        <div className="container-page flex h-full items-center justify-between gap-4">
          <Link href="/" aria-label="Petixa home" className="-ml-1 flex min-h-11 items-center rounded-md px-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{logo}</Link>
          <div className="flex items-center gap-1">
            {signedIn && (
              <Link href="/notifications" className="relative grid h-11 w-11 place-items-center rounded-md text-white hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}>
                <Bell className="h-5 w-5" />
                {unread > 0 && <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-[#C8251A] ring-2 ring-[#EA3829]">{unread > 9 ? '9+' : unread}</span>}
              </Link>
            )}
            {!signedIn && (
              <>
                <nav aria-label="Main" className="mr-2 hidden items-center lg:flex">
                  {TOP_LINKS.map((l) => (
                    <Link key={l.href} href={l.href} aria-current={active(l.href) ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded-full px-2.5 xl:px-4 text-lg font-bold decoration-[3px] underline-offset-8 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${active(l.href) ? 'underline' : ''}`}>{l.label}</Link>
                  ))}
                  <a href="/game" className="ml-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-white/55 px-3 font-bold text-white hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white"><Gamepad2 className="h-5 w-5" aria-hidden/> Play</a>
                </nav>
                {path !== '/login' && <Link href="/login" className="btn text-[1.2rem] text-white hover:bg-white/15 focus-visible:ring-white max-sm:hidden">Log in</Link>}
                {path !== '/request-care' ? <Link href="/request-care" className="btn bg-white text-base text-brand-dark hover:bg-white/90 focus-visible:ring-white sm:text-lg">Find care</Link> : <Link href="/#services" className="btn bg-white text-brand-dark hover:bg-white/90 focus-visible:ring-white">Services</Link>}
              </>
            )}
            <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative grid h-11 w-11 place-items-center rounded-full text-white transition-colors duration-150 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${signedIn ? '' : 'lg:hidden'}`}>
              <Menu className={`absolute h-6 w-6 transition-all duration-200 ${open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
              <X className={`absolute h-6 w-6 transition-all duration-200 ${open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Sibling of the header on purpose: backdrop-filter on the header would trap a fixed child inside it. */}
      <div className={`fixed inset-0 z-[60] ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open} inert={!open ? true : undefined}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <div id="mobile-menu" ref={sheet} role="dialog" aria-modal="true" aria-label="Menu"
          className={`absolute right-0 top-0 flex h-[100dvh] max-h-[100dvh] w-full max-w-full flex-col bg-white transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none sm:max-w-sm ${open ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
            <Link href="/" className="flex min-h-11 items-center">{drawerLogo}</Link>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"><X className="h-6 w-6" /></button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile">
            <ul className="divide-y divide-line">
              {links.map((l) => (
                <li key={l.href}>
                  {l.href === '/game' ? (
                    <a href={l.href} aria-current={active(l.href) ? 'page' : undefined}
                      className={`flex min-h-14 items-center justify-between text-xl font-bold transition-colors duration-150 ${active(l.href) ? 'text-brand' : 'text-ink'}`}>
                      {l.label}<ArrowRight className="h-4 w-4 text-ink/40" />
                    </a>
                  ) : (
                  <Link href={l.href} onClick={() => setOpen(false)} aria-current={active(l.href) ? 'page' : undefined}
                    className={`flex min-h-14 items-center justify-between text-xl font-bold transition-colors duration-150 ${active(l.href) ? 'text-brand' : 'text-ink'}`}>
                    {l.label}<ArrowRight className="h-4 w-4 text-ink/40" />
                  </Link>
                  )}
                </li>
              ))}
              {account.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="flex min-h-12 items-center justify-between text-base font-medium text-muted">{l.label}<ArrowRight className="h-4 w-4 text-ink/30" /></Link>
                </li>
              ))}
            </ul>
            {isAdmin && (
              <Link href="/admin" className="btn-outline mt-4 w-full"><ShieldCheck className="h-4 w-4" />Admin dashboard</Link>
            )}
          </nav>

          <div className="shrink-0 space-y-3 border-t border-line bg-sunken px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            {joinable && (
              <div className={`grid gap-2 ${provider ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {provider && <Link href="/become-a-partner" className="btn-primary btn-lg w-full !px-3 text-center">Become a partner</Link>}
                <Link href="/aasra-ghar" className="btn-outline btn-lg w-full !px-3 text-center">Aasra Ghar</Link>
              </div>
            )}
            {(wa || tel) && (
              <div className="grid grid-cols-2 gap-2">
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-outline w-full"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>}
                {tel && <a href={tel} className="btn-outline w-full"><Phone className="h-4 w-4" />Call us</a>}
                {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn-outline col-span-2 w-full"><InstagramIcon className="h-4 w-4" />Follow us on Instagram</a>}
              </div>
            )}
            {signedIn ? (
              <form action={signOutAction} className="flex items-center justify-between text-sm text-muted">
                <span className="truncate">Signed in{name ? ` as ${name.split(' ')[0]}` : ''}</span>
                <button className="font-medium text-ink underline underline-offset-2">Sign out</button>
              </form>
            ) : (
              <div className="grid grid-cols-2 gap-2 text-center text-sm font-medium">
                <Link href="/login" className="rounded-md py-2 text-ink hover:bg-gray-100">Sign in</Link>
                <Link href="/signup" className="rounded-md py-2 text-ink hover:bg-gray-100">Create account</Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {signedIn && isPartner && (partnerApp || partnerPage) && !path.startsWith('/admin') && (
        <nav id="tabbar" aria-label="Partner app" className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
          <ul className="mx-auto grid max-w-md grid-cols-4">
            {PARTNER_TABS.map((t) => {
              const on = t.href === '/jobs' ? path === '/jobs' : path === t.href || path.startsWith(t.href + '/') || (t.href === '/chats' && path.startsWith('/chat/'));
              return (
                <li key={t.href}>
                  <Link href={t.href} aria-current={on ? 'page' : undefined} className={`relative flex min-h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors duration-150 ${on ? t.on : 'text-muted hover:text-ink'}`}>
                    <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors duration-150 ${on ? t.dot : ''}`}><t.Icon className="h-5 w-5" aria-hidden /></span>
                    {t.label}
                    {t.href === '/notifications' && unread > 0 && <span className="absolute right-[calc(50%-1.4rem)] top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">{unread > 9 ? '9+' : unread}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </>
  );
}
