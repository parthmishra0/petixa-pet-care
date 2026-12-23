import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StepList from '@/components/StepList';
import { WhatsAppIcon } from '@/components/SocialIcons';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import PostCard from '@/components/blog/PostCard';
import { listPosts } from '@/lib/blog';
import { pageMeta } from '@/lib/seo';
import { SERVICE_PAGES, serviceHref, servicePage } from '@/lib/service-pages';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';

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
  const [{ general }, posts] = await Promise.all([getSiteSettings(), listPosts()]);
  const wa = whatsappLink(general.whatsapp);
  const ask = wa ? `${wa}?text=${encodeURIComponent(`Hi Petixa, I need ${s.ask} in Bengaluru. My area is `)}` : '/contact';
  const url = SITE_URL + serviceHref(s.slug);
  const guides = s.guides.map((g) => posts.find((p) => p.slug === g)).filter((p) => !!p).slice(0, 3);
  const buttons = (
    <div className="mt-7 flex flex-wrap gap-3">
      <a href={ask} {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="btn-primary btn-lg"><WhatsAppIcon className="h-5 w-5" />Ask on WhatsApp</a>
      {s.requestHref && <Link href={s.requestHref} prefetch={false} className="btn-outline btn-lg">Send a request</Link>}
    </div>
  );
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: s.h1, serviceType: s.name, description: s.description, url, image: s.photo,
        areaServed: { '@type': 'City', name: 'Bengaluru', alternateName: 'Bangalore' },
        provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#business`, name: general.site_name, url: SITE_URL },
      }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Bengaluru', href: '/bengaluru' }, { name: s.name, href: serviceHref(s.slug) }]} />

      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{s.h1}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">{s.intro}</p>
          {buttons}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo src={s.photo} alt={s.photoAlt} sizes="(min-width: 1024px) 560px, 100vw" priority /></div>
      </header>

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

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
        <StepList steps={STEPS} />
        <p className="mt-5 max-w-3xl leading-relaxed text-gray-600">Partners apply in writing, verify their ID, talk to our team one to one and complete Petixa training before they are approved. <Link href="/how-it-works" className="font-semibold text-brand hover:underline">See how we check partners</Link>.</p>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">{s.section.title}</h2>
        {s.section.paragraphs.map((p) => <p key={p} className="mt-4 text-lg leading-relaxed">{p}</p>)}
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">What to tell us</h2>
        <dl className="mt-5 divide-y divide-line border-y border-line">
          {s.tellUs.map(([t, d]) => <div key={t} className="py-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6"><dt className="font-bold">{t}</dt><dd className="mt-1 leading-relaxed text-gray-600 sm:mt-0">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Common questions</h2>
        <FaqAccordion items={s.faqs} />
      </section>

      <section className="mt-14 rounded-[2rem] bg-brand-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Tell us about your pet</h2>
        <p className="mt-2 max-w-xl leading-relaxed">Send your area and dates. We reply with what is possible, and you decide.</p>
        {buttons}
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
  );
}
