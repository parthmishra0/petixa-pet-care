import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';
import { listPosts } from '@/lib/blog';

export const generateMetadata = () => pageMeta({
  title: 'Dog Walking & In-Home Pet Sitting in Bangalore',
  description: 'Ask Petixa about dog walking, pet sitting or a home vet visit in Bengaluru. Compare care options, explore neighbourhood guides and request a local partner.',
  path: '/bengaluru',
});

const options = [
  ['Dog walking', 'Share your usual route, preferred walk time and how your dog responds to lifts, traffic and other dogs. Ask whether the same walker can cover your regular days.', 'bg-walk-soft'],
  ['In-home pet sitting', 'Tell us when you leave and return, which meals or toilet breaks need covering and how long your pet is comfortable alone. Confirm the gaps between visits.', 'bg-sit-soft'],
  ['Home vet visits', 'For a planned appointment, share your pet’s species, the reason for the visit and your preferred date. Confirm what the vet can provide at home before booking.', 'bg-aasra-soft'],
] as const;

export default async function Bengaluru() {
  const [{ general }, posts] = await Promise.all([getSiteSettings(), listPosts()]);
  const wa = whatsappLink(general.whatsapp);
  const guides = posts.filter(p => p.category === 'Bengaluru Pet Care');
  return (
    <main className="container-page py-12 md:py-16">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: 'Pet care in Bengaluru', url: SITE_URL + '/bengaluru',
        about: options.map(([serviceType]) => ({ '@type': 'Service', serviceType,
          areaServed: { '@type': 'City', name: 'Bengaluru' },
          provider: { '@type': 'Organization', name: general.site_name, url: SITE_URL } })) }} />
      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Dog walking and pet sitting in Bengaluru</h1>
      <p className="mt-5 max-w-2xl text-lg text-gray-600">Tell Petixa your neighbourhood, dates and preferred time. Our team checks local partner availability and arranges an introduction. Confirm the price and visit length before you book.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {options.map(([name, description, colour]) => (
          <section key={name} className={colour + ' flex flex-col rounded-3xl p-6'}>
            <h2 className="text-2xl font-bold">{name}</h2>
            <p className="mb-6 mt-3 leading-relaxed">{description}</p>
            <a className="mt-auto font-bold underline underline-offset-4" href={wa ? wa + '?text=' + encodeURIComponent('Hi Petixa, can I check availability for ' + name.toLowerCase() + ' in Bengaluru? My neighbourhood and preferred dates are ') : '/contact'}>Ask about {name.toLowerCase()}</a>
          </section>
        ))}
      </div>
      <section className="mt-12 max-w-3xl">
        <h2 className="text-3xl font-bold">Planning around an office commute</h2>
        <p className="mt-3 leading-relaxed">If you leave HSR Layout at 8 am and expect to get back from Bellandur at 7 pm, start with the breaks your dog usually takes during those eleven hours. A lunchtime walk covers one outing. If your pet also needs company or an afternoon meal, ask about sitting visits and agree on a backup if you get delayed.</p>
        <p className="mt-4 leading-relaxed">For apartment visits, check the visitor process with security and agree on a handover point. Share gate instructions privately once your partner is confirmed.</p>
      </section>
      {guides.length > 0 && <section className="mt-12">
        <h2 className="text-3xl font-bold">Bangalore neighbourhood and booking guides</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">{guides.map(p => (
          <Link key={p.slug} href={'/blog/' + p.slug} className="rounded-2xl border border-line bg-white p-5 hover:border-brand">
            <h3 className="text-lg font-bold">{p.title}</h3><p className="mt-2 text-gray-600">{p.excerpt}</p>
          </Link>
        ))}</div>
      </section>}
      <div className="mt-10 flex flex-wrap gap-4"><Link href="/" className="btn">Request a service</Link><Link className="btn-outline" href="/how-it-works">How Petixa works</Link></div>
    </main>
  );
}
