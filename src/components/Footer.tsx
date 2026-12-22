import Link from 'next/link';
import { FooterPets } from '@/components/art';
import { Logo } from '@/components/ui';
import { getSiteSettings, whatsappLink, phoneDisplay } from '@/lib/theme';
import { getSection } from '@/lib/content';
import { WhatsAppIcon, InstagramIcon, instagramHandle } from '@/components/SocialIcons';
import { Smartphone } from 'lucide-react';

const EXPLORE: Array<[string, string]> = [
  ['How it works', '/how-it-works'],
  ['Blog', '/blog'],
  ['Bengaluru pet care', '/bengaluru'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

const linkCls = 'rounded-sm text-white/70 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

export default async function Footer() {
  const [{ general }, section] = await Promise.all([getSiteSettings(), getSection('global', 'footer')]);
  const c = section?.content ?? {};
  const socials: Array<[string, string]> = ([['Facebook', general.facebook], ['YouTube', general.youtube], ['X', general.x], ['LinkedIn', general.linkedin]] as Array<[string, string]>).filter(([, u]) => u);
  const wa = whatsappLink(general.whatsapp);
  const hasContact = !!(wa || general.whatsapp || general.email || socials.length);
  return (
    <footer className="relative mt-24 rounded-t-[2rem] bg-accent text-white/70">
      <FooterPets />
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{String(c.text ?? '')}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {wa && (
              <a href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--r-btn)] bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <WhatsAppIcon className="h-5 w-5" />Chat on WhatsApp
              </a>
            )}
            <Link href="/app" className="hide-in-app inline-flex min-h-11 items-center gap-2 rounded-[var(--r-btn)] border border-white/20 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <Smartphone className="h-5 w-5" aria-hidden />Get the Android app
            </Link>
            {general.instagram && (
              <a href={general.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--r-btn)] border border-white/20 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <InstagramIcon className="h-5 w-5" />Follow {instagramHandle(general.instagram) || 'us on Instagram'}
              </a>
            )}
          </div>
        </div>

        <nav aria-label="Explore Petixa">
          <p className="text-sm font-semibold text-white">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {EXPLORE.map(([label, href]) => <li key={href}><Link href={href} className={linkCls}>{label}</Link></li>)}
          </ul>
        </nav>

        {hasContact && (
          <div>
            <p className="text-sm font-semibold text-white">Talk to us</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {wa && <li><a href={wa} className={linkCls} target="_blank" rel="noopener noreferrer">WhatsApp {phoneDisplay(general.whatsapp)}</a></li>}
              {general.whatsapp && <li><a href={`tel:${general.whatsapp.replace(/[^\d+]/g, '')}`} className={linkCls}>Call us</a></li>}
              {general.email && <li><a href={`mailto:${general.email}`} className={linkCls}>{general.email}</a></li>}
              {socials.map(([n, u]) => <li key={n}><a href={u} className={linkCls} rel="noopener noreferrer" target="_blank">{n}</a></li>)}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {general.site_name}. All rights reserved.{c.legal_note ? <span className="mt-1 block">{String(c.legal_note)}</span> : null}</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className={linkCls}>Privacy policy</Link></li>
            <li><Link href="/terms" className={linkCls}>Terms of service</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
