import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StepList from '@/components/StepList';
import { WhatsAppIcon } from '@/components/SocialIcons';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import PostCard from '@/components/blog/PostCard';
import { listPosts } from '@/lib/blog';
import { CITIES, cityBySlug } from '@/lib/cities';
import { DIRECTORY_CITIES } from '@/lib/ngo-directory';
import { ngoBySlug, ngoHref, ngosForCity } from '@/lib/ngos';
import { pageMeta } from '@/lib/seo';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';

type Params = { params: Promise<{ city: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CITIES.map((c) => ({ city: c.slug }));

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&h=900&q=75`;
const PHOTOS: Array<[string, string]> = [
  ['photo-1657110605851-ebd3a5fcf650', 'A happy tan Indian dog standing by a road'], ['photo-1546177747-80e61bda11cb', 'A long-haired cat relaxing on a white sofa'],
  ['photo-1530700131180-d43d9b8cc41f', 'A golden retriever on a leash walking beside a person'], ['photo-1611254965886-e7caa829b627', 'A yellow Labrador in a green harness'],
  ['photo-1581888227599-779811939961', 'A brown dog resting on a pet bed at home'], ['photo-1536072081788-37ac3d8324c5', 'A small fluffy dog sitting in soft light'],
];
const COAST: [string, string] = ['photo-1709653009396-51aeac91fc7f', 'Two dogs on a sandy beach with palm trees behind them'];
const COASTAL = ['goa', 'visakhapatnam', 'thiruvananthapuram', 'kochi'];
const photoFor = (slug: string) => (COASTAL.includes(slug) ? COAST : slug === 'pune' ? PHOTOS[2] : PHOTOS[CITIES.findIndex((c) => c.slug === slug) % PHOTOS.length]);

export async function generateMetadata({ params }: Params) {
  const c = cityBySlug((await params).city);
  if (!c) return { title: 'Page not found', robots: { index: false } };
  return pageMeta({
    title: `Pet Care in ${c.name}: Dog Walking, Pet Sitting and More`,
    description: `Ask for a dog walker, pet sitter, groomer or vet visit in ${c.name}. See the areas you can ask from, local pet tips, licence rules and animal rescue groups.`,
    path: `/${c.slug}`, image: img(photoFor(c.slug)[0]),
  });
}

const STEPS = [
  ['Tell us your area', 'Send your area or PIN code, your dates and a little about your pet.'],
  ['We look near you', 'Our team checks whether we can find a suitable partner close by.'],
  ['We tell you honestly', 'If nobody is available in your area yet, we say so. You pay nothing to ask.'],
  ['Meet, then decide', 'If we find someone, your pet meets them first. You agree on the price before care starts.'],
] as const;

export default async function CityPage({ params }: Params) {
  const c = cityBySlug((await params).city);
  if (!c) notFound();
  const [{ general }, posts] = await Promise.all([getSiteSettings(), listPosts()]);
  const wa = whatsappLink(general.whatsapp);
  const msg = (text: string) => (wa ? `${wa}?text=${encodeURIComponent(text)}` : '/contact');
  const [photo, alt] = photoFor(c.slug);
  const guides = c.guides.map((g) => posts.find((p) => p.slug === g)).filter((p) => !!p);
  // The groups chosen for this city first, then any other group that says it works here.
  const ngos = [...new Set([...c.ngos, ...ngosForCity(c.slug).map((n) => n.slug)])].map(ngoBySlug).filter((n) => !!n);
  const ngoCity = [c.name, c.name.split(' ')[0]].find((x) => DIRECTORY_CITIES.includes(x));
  const near = CITIES.filter((x) => x.region === c.region && x.slug !== c.slug).slice(0, 6);
  const faqs = [
    { q: `Is Petixa available in ${c.name}?`, a: `You can send a request from ${c.name} today. We started in Bengaluru and are adding partners city by city, so we check your area first and tell you plainly if we cannot help yet.` },
    c.faq,
    { q: `How much does pet care cost in ${c.name}?`, a: 'It depends on the service, your area, the dates and what your pet needs. We confirm the full price with you before you book.' },
    { q: `Can I work with Petixa in ${c.name}?`, a: 'Yes, please apply. We need dog walkers, pet sitters, groomers, trainers and vets, and we train every partner before the first visit.' },
  ];
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', '@id': `${SITE_URL}/${c.slug}#service`, name: `Pet care in ${c.name}`, serviceType: 'Pet care', url: `${SITE_URL}/${c.slug}`,
        areaServed: { '@type': 'City', name: c.name }, provider: { '@type': 'LocalBusiness', '@id': `${SITE_URL}/#business`, name: general.site_name, url: SITE_URL },
      }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Cities', href: '/cities' }, { name: c.name, href: `/${c.slug}` }]} />

      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">Pet care in {c.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">{c.intro}</p>
          <p className="mt-3 max-w-xl leading-relaxed text-gray-600">Requests are open here, and we are now building our partner network in the city.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={msg(`Hi Petixa, I need pet care in ${c.name}. My area is `)} target="_blank" rel="noopener noreferrer" className="btn-primary btn-lg"><WhatsAppIcon className="h-5 w-5" />Ask on WhatsApp</a>
            <Link href="/become-a-partner" className="btn-outline btn-lg">Work with us</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo src={img(photo)} alt={alt} sizes="(min-width: 1024px) 560px, 100vw" priority /></div>
      </header>

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">What you can ask for in {c.name}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PAGES.map((s) => (
            <li key={s.slug}><a href={msg(`Hi Petixa, I need ${s.ask} in ${c.name}. My area is `)} target="_blank" rel="noopener noreferrer" className={`${s.tone} group flex h-full flex-col rounded-3xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}>
              <span className="text-lg font-bold group-hover:underline">{s.name}</span><span className="mt-1 leading-relaxed">{s.card}</span>
            </a></li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">Areas in {c.name}</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-gray-600">Choose your area to message us. If it is not here, ask anyway.</p>
        <div className="mt-6 space-y-6">
          {c.areas.map(([zone, list]) => (
            <div key={zone}>
              <h3 className="font-bold">{zone}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {list.split(', ').map((a) => <li key={a}><a href={msg(`Hi Petixa, I need pet care in ${a}, ${c.name}. My pet is `)} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">{a}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">Living with a pet in {c.name}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {c.local.map(([t, d]) => <div key={t} className="rounded-3xl border border-line bg-white p-6"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed text-gray-600">{d}</p></div>)}
        </div>
        <div className="mt-4 rounded-3xl bg-sit-soft p-6">
          <h3 className="text-xl font-bold">Pet licence rules</h3>
          <p className="mt-2 max-w-3xl leading-relaxed">{c.rule}</p>
          <p className="mt-2 text-sm">Checked in December 2026. Rules and fees change, so confirm with the civic body. <Link href="/blog/dog-licence-india-city-wise" className="font-semibold underline underline-offset-4">Compare cities</Link></p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
        <StepList steps={STEPS} />
      </section>

      {ngos.length > 0 && (
        <section className="mt-14">
          <h2 className="text-3xl font-bold tracking-tight">Found an animal who needs help?</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-gray-600">Petixa does not run a rescue service. These independent groups may be able to help or point you to someone who can.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {ngos.map((n) => <li key={n.slug}><Link href={ngoHref(n.slug)} className="block h-full rounded-3xl border border-line bg-white p-5 hover:border-brand"><span className="text-lg font-bold">{n.name}</span><span className="mt-1 block leading-relaxed text-gray-600">{n.callFor}</span></Link></li>)}
          </ul>
          <Link href={ngoCity ? `/animal-ngos?city=${encodeURIComponent(ngoCity)}#numbers` : '/animal-ngos'} className="mt-4 inline-flex items-center gap-1 font-semibold text-brand hover:underline">{ngoCity ? `See more animal groups in ${ngoCity}` : 'See all animal rescue groups'}<ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </section>
      )}

      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Common questions</h2>
        <FaqAccordion items={faqs} />
      </section>

      {guides.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-bold tracking-tight">Guides for {c.name} pet parents</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{guides.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}
      <nav className="mt-14" aria-label="Other cities">
        <h2 className="text-xl font-bold">Other cities</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          <li><Link href="/bengaluru" className="btn-outline btn-sm">Bengaluru</Link></li>
          {near.map((x) => <li key={x.slug}><Link href={`/${x.slug}`} className="btn-outline btn-sm">{x.name}</Link></li>)}
          <li><Link href="/cities" className="btn-outline btn-sm">All cities</Link></li>
        </ul>
      </nav>
    </div>
  );
}
