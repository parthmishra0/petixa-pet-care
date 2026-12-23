import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';
import { listPosts } from '@/lib/blog';
import PageHero from '@/components/PageHero';
import { SOLID } from '@/lib/tones';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';

export const generateMetadata = () => pageMeta({
  title: 'Pet Care in Bangalore: Walking, Sitting, Boarding and Vets',
  description: 'Pet care services in Bangalore: dog walking, pet and cat sitting, home boarding, vet visits, grooming and training, arranged near your home by Petixa.',
  path: '/bengaluru',
});

export default async function Bengaluru() {
  const [{ general }, posts] = await Promise.all([getSiteSettings(), listPosts()]);
  const wa = whatsappLink(general.whatsapp);
  const guides = posts.filter(p => p.category === 'Bengaluru Pet Care');
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: 'Pet care in Bengaluru', url: SITE_URL + '/bengaluru',
        about: SERVICE_PAGES.map((x) => ({ '@type': 'Service', serviceType: x.name, url: SITE_URL + serviceHref(x.slug),
          areaServed: { '@type': 'City', name: 'Bengaluru' },
          provider: { '@type': 'Organization', name: general.site_name, url: SITE_URL } })) }} />
      <PageHero title="Pet care services in Bengaluru" color="#0E7468" crumbs={[{ name: 'Home', href: '/' }, { name: 'Bengaluru', href: '/bengaluru' }]}
        text="Tell Petixa your neighbourhood, dates and preferred time. Our team checks local partner availability and arranges an introduction. Confirm the price and visit length before you book." />
      <div className="container-page">
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_PAGES.map((x) => (
          <Link key={x.slug} href={serviceHref(x.slug)} style={{ backgroundColor: SOLID[x.slug] }} className={'group flex flex-col text-white overflow-hidden rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2'}>
            <div className="relative aspect-[16/10]"><Photo src={x.photo} alt="" /></div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-3xl leading-tight group-hover:underline">{x.name}</h2>
              <p className="mt-2 text-lg leading-snug">{x.card}</p>
            </div>
          </Link>
        ))}
        <a href={wa ? wa + '?text=' + encodeURIComponent('Hi Petixa, I need help with my pet in Bengaluru. My area is ') : '/contact'} className="flex flex-col justify-center rounded-3xl border-2 border-ink p-6 text-ink hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
          <span className="font-display text-3xl font-extrabold leading-tight [font-stretch:114%]">Not sure what you need?</span><span className="mt-2 leading-relaxed">Message us on WhatsApp with your area and a line about your pet.</span>
        </a>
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
            <h3 className="text-lg font-bold">{p.title}</h3><p className="mt-2 text-muted">{p.excerpt}</p>
          </Link>
        ))}</div>
      </section>}
      <div className="mt-10 flex flex-wrap gap-4"><Link href="/" className="btn-primary btn-lg">Request a service</Link><Link className="btn-outline btn-lg" href="/how-it-works">How Petixa works</Link></div>
      </div>
    </>
  );
}
