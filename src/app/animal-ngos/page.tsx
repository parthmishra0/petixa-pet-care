import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StepList from '@/components/StepList';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import { MORE_GROUPS, NGOS, NGOS_CHECKED, ngoHref, telHref } from '@/lib/ngos';
import { pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/theme';

const PHOTO = 'https://images.unsplash.com/photo-1594004844563-536a03a6e532?auto=format&fit=crop&w=1200&h=900&q=75';
export const generateMetadata = () => pageMeta({
  title: 'Animal Rescue NGOs in India: Helplines by City',
  description: 'Found an injured dog, cat, bird or snake? Find animal rescue NGOs and helpline numbers in Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Pune and more.',
  path: '/animal-ngos', image: PHOTO,
});

const FIRST = [
  ['Keep yourself safe', 'An animal in pain may bite. Move slowly, keep children back and do not touch the mouth.'],
  ['Stop the danger', 'Warn traffic and give shade. Do not chase the animal.'],
  ['Note the place', 'Share a live location, a landmark, a photo and a short video.'],
  ['Call more than one group', 'Vans are few. Ask how long it will take, and whether you can bring the animal in.'],
] as const;

export default function AnimalNgos() {
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Animal rescue NGOs in India', itemListElement: NGOS.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.name, url: SITE_URL + ngoHref(n.slug) })) }} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Animal NGOs', href: '/animal-ngos' }]} />
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">Animal rescue NGOs in India</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">Find someone to call when an animal is hurt, and groups to adopt from, volunteer with or support.</p>
          <a href="#numbers" className="btn-primary btn-lg mt-7">Find a number by city</a>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo src={PHOTO} alt="A person gently touching the neck of a dark brindle dog" sizes="(min-width: 1024px) 560px, 100vw" priority /></div>
      </header>

      <section className="mt-14"><h2 className="text-3xl font-bold tracking-tight">If an animal is hurt right now</h2><StepList steps={FIRST} />
        <p className="mt-5 max-w-3xl leading-relaxed">If you have been bitten or scratched, <Link href="/blog/dog-cat-bite-first-aid-india" className="font-semibold text-brand hover:underline">wash the wound for 15 minutes and see a doctor the same day</Link>. For the full steps, read <Link href="/blog/help-injured-street-dog-india" className="font-semibold text-brand hover:underline">how to help an injured street dog</Link>.</p>
      </section>

      <section id="numbers" className="mt-14 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight">Groups with a full page</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-600">Each page says what the group does, which areas it covers and when not to call it.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...NGOS].sort((a, b) => a.city.localeCompare(b.city)).map((n) => (
            <li key={n.slug}><Link href={ngoHref(n.slug)} className="group block h-full rounded-3xl border border-line bg-white p-5 hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              <span className="badge bg-aasra-soft text-aasra">{n.city}</span>
              <h3 className="mt-3 text-lg font-bold group-hover:text-brand">{n.name}</h3>
              <p className="mt-1 leading-relaxed text-gray-600">{n.summary}</p>
            </Link></li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">More numbers by city</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="More numbers by city">
          <table className="w-full min-w-[40rem] text-left">
            <thead className="bg-sunken"><tr>{['City', 'Group', 'Number', 'Good to know'].map((h) => <th key={h} scope="col" className="px-4 py-3 text-sm font-semibold">{h}</th>)}</tr></thead>
            <tbody>{MORE_GROUPS.map((g) => (
              <tr key={g.name} className="border-t border-line align-top">
                <td className="px-4 py-3">{g.city}</td>
                <td className="px-4 py-3"><a href={g.site} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">{g.name}</a></td>
                <td className="whitespace-nowrap px-4 py-3"><a href={telHref(g.number)} className="font-semibold hover:underline">{g.number}</a></td>
                <td className="px-4 py-3 text-gray-600">{g.note}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">Numbers in this table come from the <a href="https://sniffsociety.in/animal-helpline" target="_blank" rel="noopener noreferrer" className="underline">SniffSociety helpline list</a>, which took them from each group’s own website or page in August 2026. We reviewed this page on {NGOS_CHECKED}. Numbers change, so if one does not work, check the group’s website.</p>
      </section>

      <section className="mt-14 rounded-[2rem] bg-aasra-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Run a group, or spotted a mistake?</h2>
        <p className="mt-2 max-w-2xl leading-relaxed">These groups are independent. A listing here does not mean that they work with Petixa or that we have inspected them. Tell us if something should be corrected, added or removed.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary btn-lg">Contact us</Link><Link href="/blog/what-is-short-term-pet-fostering-aasra-ghar-india" className="btn-outline btn-lg">Learn about fostering</Link></div>
      </section>
    </div>
  );
}
