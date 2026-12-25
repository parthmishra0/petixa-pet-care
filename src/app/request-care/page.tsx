import Link from 'next/link';
import Fireworks from '@/components/season/Fireworks';
import CareRequestForm from '@/components/requests/CareRequestForm';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { fromPrice, getPrices } from '@/lib/prices';
import { getSessionProfile } from '@/lib/utils';
import { getSiteSettings, whatsappLink } from '@/lib/theme';

export const metadata = { title: 'Request pet care near you', description: 'Ask Petixa about vetted pet care near your home. Free to ask, with no payment.', robots: { index: false, follow: true } };
type SP = { service?: string; pin?: string; city?: string; area?: string };

export default async function RequestCare({ searchParams }: { searchParams: Promise<SP> }) {
  const [sp, prices, { general }, { user, profile }] = await Promise.all([searchParams, getPrices(), getSiteSettings(), getSessionProfile()]);
  const service = SERVICE_PAGES.some(p => p.slug === sp.service) ? sp.service! : 'not-sure';
  const pin = typeof sp.pin === 'string' && /^[1-9][0-9]{5}$/.test(sp.pin) ? sp.pin : '';
  const clean = (x: unknown, max: number) => typeof x === 'string' ? x.slice(0,max) : '';
  return (
    <div className="night">
      <Fireworks />
      <div className="container-page py-8 sm:py-12">
        <Link className="font-semibold text-brand hover:underline" href="/#services">← All services</Link>
        <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">Let’s find the right care for your pet.</h1>
        <p className="mt-2 mb-8 max-w-2xl text-lg text-muted">Tell us what you need. Our team will check local availability, send your quote and help arrange a meet-and-greet.</p>
        <CareRequestForm services={SERVICE_PAGES.map(s=>({ slug:s.slug, name:s.name, card:s.card, price:fromPrice(prices[s.slug]) }))} initialService={service} initialPin={pin} initialCity={clean(sp.city,60)} initialArea={clean(sp.area,120)} wa={whatsappLink(general.whatsapp)} signedIn={!!user} contact={{ name: String(profile?.full_name ?? ''), mobile: String(profile?.phone ?? ''), email: user?.email ?? '' }}/>
      </div>
    </div>
  );
}
