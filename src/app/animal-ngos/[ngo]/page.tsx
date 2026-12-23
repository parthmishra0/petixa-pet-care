import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ExternalLink, Phone } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import { cityBySlug } from '@/lib/cities';
import { NGOS, NGOS_CHECKED, ngoBySlug, ngoHref, telHref } from '@/lib/ngos';
import { pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/theme';

type Params = { params: Promise<{ ngo: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => NGOS.map((n) => ({ ngo: n.slug }));

export async function generateMetadata({ params }: Params) {
  const n = ngoBySlug((await params).ngo);
  if (!n) return { title: 'Page not found', robots: { index: false } };
  const title = `${n.name}${n.name.includes(n.city) || n.city === 'National' ? '' : `, ${n.city}`}`;
  return pageMeta({ title: `${title}: Contact and How to Help`, description: `${n.summary} See contact details, areas covered and ways to help.`, path: ngoHref(n.slug) });
}

export default async function NgoPage({ params }: Params) {
  const n = ngoBySlug((await params).ngo);
  if (!n) notFound();
  const cities = n.cities.map((c) => (c === 'bengaluru' ? { slug: c, name: 'Bengaluru' } : cityBySlug(c))).filter((c) => !!c);
  const others = NGOS.filter((o) => o.slug !== n.slug).map((o) => ({ o, s: o.cities.filter((c) => n.cities.includes(c)).length })).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.o);
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'WebPage', name: n.name, url: SITE_URL + ngoHref(n.slug),
        about: { '@type': 'NGO', name: n.name, url: n.site, areaServed: n.area, ...(n.since ? { foundingDate: n.since } : {}), ...(n.phones[0] ? { telephone: n.phones[0].number } : {}), ...(n.email ? { email: n.email } : {}) },
      }} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Animal NGOs', href: '/animal-ngos' }, { name: n.short ?? n.name, href: ngoHref(n.slug) }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{n.name}{n.short ? ` (${n.short})` : ''}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{n.summary}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-aasra-soft p-6"><h2 className="text-xl font-bold">Call them for</h2><p className="mt-2 leading-relaxed">{n.callFor}</p></div>
            <div className="rounded-3xl border border-line bg-white p-6"><h2 className="text-xl font-bold">{n.notFor ? 'Not for' : 'Area covered'}</h2><p className="mt-2 leading-relaxed">{n.notFor ?? n.area}</p></div>
          </div>
          <section className="mt-10 max-w-2xl"><h2 className="text-2xl font-bold tracking-tight">About the group</h2>{n.about.map((p) => <p key={p} className="mt-3 text-lg leading-relaxed">{p}</p>)}</section>
          <section className="mt-10"><h2 className="text-2xl font-bold tracking-tight">What they do</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{n.does.map((d) => <li key={d} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-aasra" aria-hidden />{d}</li>)}</ul></section>
          <section className="mt-10"><h2 className="text-2xl font-bold tracking-tight">How you can help</h2><ul className="mt-4 space-y-3">{n.help.map((d) => <li key={d} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />{d}</li>)}</ul><p className="mt-4 max-w-2xl leading-relaxed text-gray-600">Donate only through the group’s own website, and ask for a receipt.</p></section>
        </div>

        <aside className="h-fit rounded-[2rem] border border-line bg-white p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Contact</h2>
          {n.phones.length > 0 && <ul className="mt-4 space-y-3">{n.phones.map((p) => (
            <li key={p.number}><a href={p.label.startsWith('WhatsApp') ? `https://wa.me/${p.number.replace(/\D/g, '')}` : telHref(p.number)} className="flex items-center gap-3 rounded-2xl bg-brand-soft p-3 text-brand-dark hover:underline"><Phone className="h-5 w-5 shrink-0" aria-hidden /><span><span className="block text-sm">{p.label}</span><span className="block font-bold">{p.number}</span></span></a></li>
          ))}</ul>}
          {n.phoneNote && <p className="mt-3 leading-relaxed">{n.phoneNote}</p>}
          <dl className="mt-4 space-y-3">
            {n.email && <div><dt className="text-sm text-muted">Email</dt><dd className="break-words"><a className="font-semibold hover:underline" href={`mailto:${n.email}`}>{n.email}</a></dd></div>}
            {n.hours && <div><dt className="text-sm text-muted">Hours</dt><dd>{n.hours}</dd></div>}
            {n.address && <div><dt className="text-sm text-muted">Address</dt><dd>{n.address}</dd></div>}
            {n.notFor && <div><dt className="text-sm text-muted">Area covered</dt><dd>{n.area}</dd></div>}
          </dl>
          <a href={n.site} target="_blank" rel="noopener noreferrer" className="btn-outline mt-5 w-full">Visit their website<ExternalLink className="h-4 w-4" aria-hidden /></a>
          <p className="mt-4 text-sm leading-relaxed text-muted">{n.checked === 'site' ? `Details from the group’s website and public listings, checked ${NGOS_CHECKED}.` : <>Number from the <a href="https://sniffsociety.in/animal-helpline" target="_blank" rel="noopener noreferrer" className="underline">SniffSociety helpline list</a> of August 2026, reviewed {NGOS_CHECKED}. We have not confirmed it on the group’s own site.</>} Numbers can change.</p>
        </aside>
      </div>

      <section className="mt-14 rounded-3xl bg-sunken p-6 leading-relaxed">
        <p>{n.name} is independent. This page does not mean that it works with or endorses Petixa. <Link href="/contact" className="font-semibold text-brand hover:underline">Ask us to correct or remove it</Link>.</p>
      </section>
      {cities.length > 0 && <nav className="mt-10" aria-label="City pages"><h2 className="text-xl font-bold">Pet care in these cities</h2><ul className="mt-4 flex flex-wrap gap-3">{cities.slice(0, 8).map((c) => <li key={c.slug}><Link href={`/${c.slug}`} className="btn-outline btn-sm">{c.name}</Link></li>)}</ul></nav>}
      <section className="mt-12"><h2 className="text-2xl font-bold tracking-tight">Other groups to know</h2><ul className="mt-5 grid gap-4 md:grid-cols-3">{others.map((o) => <li key={o.slug}><Link href={ngoHref(o.slug)} className="block h-full rounded-3xl border border-line bg-white p-5 hover:border-brand"><span className="text-lg font-bold">{o.name}</span><span className="mt-1 block text-gray-600">{o.city}</span></Link></li>)}</ul>
        <Link href="/animal-ngos" className="mt-5 inline-block font-semibold text-brand hover:underline">See all groups and numbers</Link></section>
    </div>
  );
}
