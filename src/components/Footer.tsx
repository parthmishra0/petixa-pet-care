import Link from 'next/link';
import Fireworks from '@/components/season/Fireworks';
import LogoArt from '@/components/LogoArt';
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
  const link = 'inline-flex min-h-9 items-center rounded decoration-2 underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white';
  const Column = ({ title, links }: { title: string; links: ReadonlyArray<readonly [string, string]> }) => (
    <nav aria-label={title}>
      <p className="font-display text-2xl">{title}</p>
      <ul className="mt-2 text-white/85">{links.map(([h, n]) => <li key={h}><Link href={h} className={link}>{n}</Link></li>)}</ul>
    </nav>
  );
  return (
    <footer className="night night-always mt-20 sm:mt-28">
      <Fireworks set="footer" />
      <div className="container-page grid gap-x-10 gap-y-12 pt-14 md:grid-cols-[1.5fr_2fr] lg:pt-20">
        <div>
          <p className="max-w-[13ch] font-display text-4xl leading-none sm:text-5xl">Say hello. We reply on WhatsApp.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {wa && (
              <a href={`${wa}?text=${encodeURIComponent('Hi Petixa, I have a question.')}`} target="_blank" rel="noopener noreferrer" className="btn btn-lg bg-white text-accent hover:bg-white/90 focus-visible:ring-white">
                <WhatsAppIcon className="h-5 w-5" />Chat on WhatsApp
              </a>
            )}
            <Link href="/app" className="hide-in-app btn btn-lg border-2 border-white/50 text-white hover:border-white focus-visible:ring-white">
              <Smartphone className="h-5 w-5" aria-hidden />Get the Android app
            </Link>
          </div>
          <ul className="mt-6 text-lg text-white/85">
            {general.whatsapp && <li><a href={`tel:${general.whatsapp.replace(/[^\d+]/g, '')}`} className={link}>{phoneDisplay(general.whatsapp)}</a></li>}
            {general.email && <li><a href={`mailto:${general.email}`} className={link}>{general.email}</a></li>}
            {general.instagram && <li><a href={general.instagram} target="_blank" rel="noopener noreferrer" className={`${link} gap-2`}><InstagramIcon className="h-5 w-5" />{instagramHandle(general.instagram) || 'Instagram'}</a></li>}
            {socials.map(([n, u]) => <li key={n}><a href={u} className={link} rel="noopener noreferrer" target="_blank">{n}</a></li>)}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          <Column title="Bengaluru" links={SERVICE_PAGES.map((s) => [serviceHref(s.slug), s.name] as const)} />
          <Column title="Across India" links={[['/mumbai', 'Mumbai'], ['/delhi', 'Delhi'], ['/chennai', 'Chennai'], ['/hyderabad', 'Hyderabad'], ['/pune', 'Pune'], ['/kolkata', 'Kolkata'], ['/cities', 'All cities'], ['/animal-ngos', 'Animal rescue NGOs']]} />
          <Column title="Petixa" links={[['/how-it-works', 'How it works'], ['/join', 'Register as a dog walker'], ['/become-a-partner', 'Work with us'], ['/blog', 'Blog'], ['/editorial-policy', 'How we write our guides'], ['/about', 'About'], ['/contact', 'Contact'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms of service']]} />
        </div>
      </div>
      <div className="container-page mt-14 grid items-end gap-x-10 gap-y-8 md:grid-cols-[1fr_auto]">
        <div className="pb-8 text-white/75 md:pb-12">
          <p className="max-w-xl leading-relaxed">{String(c.text ?? '')}</p>
          <p className="mt-3">© {new Date().getFullYear()} {general.site_name}. All rights reserved.</p>
          {c.legal_note ? <p className="mt-1">{String(c.legal_note)}</p> : null}
        </div>
        <LogoArt tile className="mb-12 hidden w-32 sm:block sm:w-40" />
      </div>
    </footer>
  );
}
