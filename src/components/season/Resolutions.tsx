import Link from 'next/link';
import Photo from '@/components/Photo';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';

const PROMISES = [
  { slug: 'dog-walking', title: 'A walk every single day', text: 'Even on the days you are stuck at work.', photo: '1701722579310-e033b550d55e' },
  { slug: 'home-vet-visit', title: 'The check-up we keep putting off', text: 'Vaccinations and a health check, at home.', photo: '1668302785920-00972ac2b266' },
  { slug: 'pet-sitting', title: 'No more lonely weekends', text: 'When you travel, someone stays with them.', photo: '1616095818012-c386cf5a4c0e' },
];

/** New Year promises a pet would ask for, each leading to the service that keeps it. */
export default function Resolutions() {
  const list = PROMISES.map((p) => ({ ...p, page: SERVICE_PAGES.find((s) => s.slug === p.slug) })).filter((p) => p.page);
  return (
    <section className="bg-brand text-white">
      <div className="container-page py-14 sm:py-24">
        <h2 className="max-w-[18ch] text-4xl sm:text-5xl lg:text-6xl">Three New Year promises to make your pet</h2>
        <ul className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-3 md:gap-6">
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={serviceHref(p.slug)} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-brand">
                <span className="plate block aspect-[4/3]"><Photo src={`https://images.unsplash.com/photo-${p.photo}?auto=format&fit=crop&w=900&h=675&q=75`} alt="" sizes="(min-width: 768px) 33vw, 100vw" /></span>
                <span className="mt-4 block font-display text-3xl leading-none">{p.title}</span>
                <span className="mt-2 block text-lg leading-snug">{p.text}</span>
                <span className="mt-2 inline-block text-lg font-bold underline underline-offset-4">{p.page!.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
