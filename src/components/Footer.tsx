import Link from 'next/link';
import { FooterPets } from '@/components/art';
import { Logo } from '@/components/ui';
import { getSiteSettings, whatsappLink, phoneDisplay } from '@/lib/theme';
import { getSection } from '@/lib/content';
import { WhatsAppIcon, InstagramIcon, instagramHandle } from '@/components/SocialIcons';
import { Smartphone } from 'lucide-react';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';

export default async function Footer() {
  const [{ general }, section] = await Promise.all([getSiteSettings(), getSection('global', 'footer')]);
  const c = section?.content ?? {};
  const socials: Array<[string, string]> = ([['Facebook', general.facebook], ['YouTube', general.youtube], ['X', general.x], ['LinkedIn', general.linkedin]] as Array<[string, string]>).filter(([, u]) => u);
  const wa = whatsappLink(general.whatsapp);
  return (
    <footer className="relative mt-24 rounded-t-[2.5rem] bg-accent text-gray-300">
      <FooterPets />
      <div className="container-page py-12">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{String(c.text ?? '')}</p>
          <div className="mt-5 flex flex-wrap gap-3">
              {wa && (
                <a href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  <WhatsAppIcon className="h-5 w-5" />Chat on WhatsApp
                </a>
              )}
              <Link href="/app" className="hide-in-app press inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-brand transition-colors duration-150 hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <Smartphone className="h-5 w-5" aria-hidden />Get the Android app
              </Link>
              {general.instagram && (
                <a href={general.instagram} target="_blank" rel="noopener noreferrer" className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-brand transition-colors duration-150 hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  <InstagramIcon className="h-5 w-5" />Follow {instagramHandle(general.instagram) || 'us on Instagram'}
                </a>
              )}
          </div>
          {(wa || general.email || socials.length > 0) && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {wa && <li><a href={wa} className="hover:text-white" target="_blank" rel="noopener noreferrer">WhatsApp {phoneDisplay(general.whatsapp)}</a></li>}
              {general.whatsapp && <li><a href={`tel:${general.whatsapp.replace(/[^\d+]/g, '')}`} className="hover:text-white">Call us</a></li>}
              {general.email && <li><a href={`mailto:${general.email}`} className="hover:text-white">{general.email}</a></li>}
              {socials.map(([n, u]) => <li key={n}><a href={u} className="hover:text-white" rel="noopener noreferrer" target="_blank">{n}</a></li>)}
            </ul>
          )}
          <nav aria-label="Services" className="mt-8">
            <p className="text-sm font-semibold text-white">Pet care in Bengaluru</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SERVICE_PAGES.map((s) => <li key={s.slug}><Link href={serviceHref(s.slug)} className="hover:text-white">{s.name}</Link></li>)}
              <li><Link href="/become-a-partner" className="hover:text-white">Become a partner</Link></li>
            </ul>
            <p className="mt-6 text-sm font-semibold text-white">Across India</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {([['mumbai', 'Mumbai'], ['delhi', 'Delhi'], ['chennai', 'Chennai'], ['hyderabad', 'Hyderabad'], ['pune', 'Pune'], ['kolkata', 'Kolkata'], ['cities', 'All cities'], ['animal-ngos', 'Animal rescue NGOs']] as const).map(([h, n]) => <li key={h}><Link href={`/${h}`} className="hover:text-white">{n}</Link></li>)}
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {general.site_name}. All rights reserved.
        <span className="mt-1 block"><Link href="/how-it-works" className="hover:text-white">How it works</Link> · <Link href="/blog" className="hover:text-white">Blog</Link> · <Link href="/bengaluru" className="hover:text-white">Bengaluru pet care</Link> · <Link href="/about" className="hover:text-white">About</Link> · <Link href="/contact" className="hover:text-white">Contact</Link></span>
        <span className="mt-1 block"><Link href="/privacy" className="hover:text-white">Privacy policy</Link> · <Link href="/terms" className="hover:text-white">Terms of service</Link> · <Link href="/delete-account" className="hover:text-white">Delete your account</Link></span>
        {c.legal_note ? <span className="mt-1 block">{String(c.legal_note)}</span> : null}
      </div>
    </footer>
  );
}
