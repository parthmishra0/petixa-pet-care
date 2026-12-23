import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import StepList from '@/components/StepList';
import { WhatsAppIcon } from '@/components/SocialIcons';
import PageHero from '@/components/PageHero';
import PostCard from '@/components/blog/PostCard';
import { listPosts } from '@/lib/blog';
import { fromPrice, getPrices } from '@/lib/prices';
import { BOOKINGS_OPEN } from '@/lib/launch';
import { pageMeta } from '@/lib/seo';
import { SERVICE_PAGES, serviceHref, servicePage } from '@/lib/service-pages';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';
import { SOLID } from '@/lib/tones';

type Params = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Params) {
  const s = servicePage((await params).service);
  if (!s) return { title: 'Page not found', robots: { index: false } };
  return pageMeta({ title: s.metaTitle, description: s.description, path: serviceHref(s.slug), image: s.photo });
}

const STEPS = [
  ['Tell us what you need', 'Share your area, dates and a little about your pet.'],
  ['We look for a partner near you', 'The Petixa team checks who is available and gets back to you.'],
  ['Meet first', 'Your pet meets the partner. You agree on the plan and the price.'],
  ['Care begins', 'You get updates, and our team is one message away.'],
] as const;

export default async function ServiceInBengaluru({ params }: Params) {
  const s = servicePage((await params).service);
  if (!s) notFound();
  const [{ general }, posts, all] = await Promise.all([getSiteSettings(), listPosts(), getPrices()]);
  const prices = all[s.slug] ?? [];
  const wa = whatsappLink(general.whatsapp);
  const ask = wa ? `${wa}?text=${encodeURIComponent(`Hi Petixa, I need ${s.ask} in Bengaluru. My area is `)}` : '/contact';
  const url = SITE_URL + serviceHref(s.slug);
  const guides = s.guides.map((g) => posts.find((p) => p.slug === g)).filter((p) => !!p).slice(0, 3);
  const guestRequest = '/request-care?service=' + encodeURIComponent(s.slug) + '&city=Bengaluru';
  const request = BOOKINGS_OPEN && s.requestHref ? s.requestHref : guestRequest;
  const buttons = (light = false) => (
    <div className="mt-7 flex flex-wrap gap-3">
      <Link href={request} prefetch={false} className={light ? 'btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white' : 'btn-primary btn-lg'}>Check availability</Link>
      <a href={ask} {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={light ? 'btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white' : 'btn-outline btn-lg'}><WhatsAppIcon className="h-5 w-5" />Ask on WhatsApp</a>
    </div>
  );
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: s.h1, serviceType: s.name, description: s.description, url, image: s.photo,
        areaServed: { '@type': 'City', name: 'Bengaluru', alternateName: 'Bangalore' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#business`, name: general.site_name, url: SITE_URL },
      }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <PageHero title={s.h1} text={s.intro} color={SOLID[s.slug]} photo={s.photo} photoAlt={s.photoAlt}
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Bengaluru', href: '/bengaluru' }, { name: s.name, href: serviceHref(s.slug) }]}><p className="mt-4 text-lg font-bold">{fromPrice(prices) ?? 'Price on request'} · Confirmed before booking</p>{buttons(true)}<p className="mt-3 text-sm">No account or payment needed to ask.</p></PageHero>
      <div className="container-page">
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        <section className={`${s.tone} rounded-3xl p-6 sm:p-8`}>
          <h2 className="text-2xl font-bold">{s.includedTitle}</h2>
          <ul className="mt-4 space-y-3">{s.included.map((i) => <li key={i} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0" aria-hidden />{i}</li>)}</ul>
        </section>
        <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold">A good fit for</h2>
          <ul className="mt-4 space-y-3">{s.goodFor.map((i) => <li key={i} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />{i}</li>)}</ul>
        </section>
      </div>

      {prices.length > 0 && (
        <section className="mt-14">
          <h2 className="text-3xl font-bold tracking-tight">What it costs</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {prices.map((p) => (
              <li key={p.title} style={{ backgroundColor: SOLID[s.slug] }} className="rounded-3xl p-6 text-white">
                <p className="font-display text-5xl font-extrabold leading-none [font-stretch:112%]">₹{p.price.toLocaleString('en-IN')}</p>
                <p className="mt-3 text-xl font-bold leading-snug">{p.title}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">These are starting prices. Your area, dates and pet can change the total, and we confirm it with you before you book.</p>
        </section>
      )}

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
        <StepList steps={STEPS} />
        <p className="mt-5 max-w-3xl leading-relaxed text-muted">Partners apply in writing, verify their ID, talk to our team one to one and complete Petixa training before they are approved. <Link href="/how-it-works" className="font-semibold text-brand hover:underline">See how we check partners</Link>.</p>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">{s.section.title}</h2>
        {s.section.paragraphs.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>)}
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">What to tell us</h2>
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {s.tellUs.map(([t, d]) => <div key={t} className="py-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6"><dt className="font-bold">{t}</dt><dd className="mt-1 leading-relaxed text-muted sm:mt-0">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Common questions</h2>
        <FaqAccordion items={s.faqs} />
      </section>

      <section className="mt-14 rounded-[2rem] bg-brand-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Tell us about your pet</h2>
        <p className="mt-2 max-w-xl leading-relaxed">Send your area and dates. We reply with what is possible, and you decide.</p>
        {buttons()}
      </section>

      {guides.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-bold tracking-tight">Helpful guides</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{guides.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
      <nav className="mt-14" aria-label="Other services">
        <h2 className="text-xl font-bold">Other services in Bengaluru</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {SERVICE_PAGES.filter((o) => o.slug !== s.slug).sort((a, b) => Number(s.related.includes(b.slug)) - Number(s.related.includes(a.slug))).map((o) => <li key={o.slug}><Link href={serviceHref(o.slug)} className="btn-outline btn-sm">{o.name}</Link></li>)}
        </ul>
      </nav>
      </div>
    </>
  );
}
