import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StepList from '@/components/StepList';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import NgoFinder from '@/components/NgoFinder';
import { AWBI_LIST, DIRECTORY, DIRECTORY_CITIES, RECOGNISED_GROUPS } from '@/lib/ngo-directory';
import { NGOS, NGOS_CHECKED, ngoHref } from '@/lib/ngos';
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
        <h2 className="text-3xl font-bold tracking-tight">Find a group near you</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-600">Choose your city to see who to call. Big groups run a hospital or several centres. Medium groups run one shelter, clinic or ambulance. Small groups rely on volunteers or foster homes. Size says nothing about how good a group is.</p>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-600">No group for your city? Try <a href="tel:1962" className="font-semibold text-brand hover:underline">1962</a>, the government animal ambulance line in many states.</p>
        <NgoFinder items={DIRECTORY} recognised={RECOGNISED_GROUPS} cities={DIRECTORY_CITIES} />
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">Reviewed on {NGOS_CHECKED}. Many numbers come from public lists by <a href="https://sniffsociety.in/animal-helpline" target="_blank" rel="noopener noreferrer" className="underline">SniffSociety</a> (August 2026) and <a href="https://dogwithblog.in/animal-helpline-and-shelters-near-you/" target="_blank" rel="noopener noreferrer" className="underline">DogWithBlog</a>, and we have not rung each one. Recognised groups come from the <a href={AWBI_LIST} target="_blank" rel="noopener noreferrer" className="underline">Animal Welfare Board of India list of 31 May 2026</a>, which has over 3,600 entries, many of them cow shelters. Numbers change, so check the group’s website if one does not work.</p>
      </section>

      <section className="mt-14 rounded-[2rem] bg-aasra-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Run a group, or spotted a mistake?</h2>
        <p className="mt-2 max-w-2xl leading-relaxed">These groups are independent. A listing here does not mean that they work with Petixa or that we have inspected them. Tell us if something should be corrected, added or removed.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link href="/contact" className="btn-primary btn-lg">Contact us</Link><Link href="/blog/what-is-short-term-pet-fostering-aasra-ghar-india" className="btn-outline btn-lg">Learn about fostering</Link></div>
      </section>
    </div>
  );
}
