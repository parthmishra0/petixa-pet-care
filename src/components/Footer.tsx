import Link from 'next/link';
import { FooterPets } from '@/components/art';
import { Logo } from '@/components/ui';
import { getSiteSettings, whatsappLink, phoneDisplay } from '@/lib/theme';
import { getSection } from '@/lib/content';

export default async function Footer() {
  const [{ general }, section] = await Promise.all([getSiteSettings(), getSection('global', 'footer')]);
  const c = section?.content ?? {};
  const socials: Array<[string, string]> = ([['Instagram', general.instagram], ['Facebook', general.facebook], ['YouTube', general.youtube], ['X', general.x], ['LinkedIn', general.linkedin]] as Array<[string, string]>).filter(([, u]) => u);
  const wa = whatsappLink(general.whatsapp);
  return (
    <footer className="relative mt-24 bg-accent text-gray-300">
      <FooterPets />
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{String(c.text ?? '')}</p>
          {(wa || general.email || socials.length > 0) && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {wa && <li><a href={wa} className="hover:text-white" target="_blank" rel="noopener noreferrer">WhatsApp {phoneDisplay(general.whatsapp)}</a></li>}
              {general.whatsapp && <li><a href={`tel:${general.whatsapp.replace(/[^\d+]/g, '')}`} className="hover:text-white">Call us</a></li>}
              {general.email && <li><a href={`mailto:${general.email}`} className="hover:text-white">{general.email}</a></li>}
              {socials.map(([n, u]) => <li key={n}><a href={u} className="hover:text-white" rel="noopener noreferrer" target="_blank">{n}</a></li>)}
            </ul>
          )}
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/providers" className="hover:text-white">Find Partners</Link></li>
            <li><Link href="/providers/apply" className="hover:text-white">Become a Partner</Link></li>
            <li><Link href="/#services" className="hover:text-white">Services and events</Link></li>
            <li><Link href="/aasra-ghar" className="hover:text-white">Aasra Ghar</Link></li>
            <li><Link href="/aasra-ghar/apply" className="hover:text-white">Join as a foster home</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-white">Legal</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/delete-account" className="hover:text-white">Delete your account</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {general.site_name}. All rights reserved.
        {c.legal_note ? <span className="mt-1 block">{String(c.legal_note)}</span> : null}
      </div>
    </footer>
  );
}
