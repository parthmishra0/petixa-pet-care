import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings } from '@/lib/theme';

export const generateMetadata = () => pageMeta({ title: 'How we write our pet guides', description: 'Where the facts in Petixa pet guides come from, what our guides cannot do, and how to tell us about a mistake.', path: '/editorial-policy' });

const S = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <section>
    <h2 className="text-3xl leading-tight">{t}</h2>
    <div className="mt-3 space-y-4 text-lg leading-relaxed">{children}</div>
  </section>
);
const a = 'font-semibold text-brand underline';

export default async function EditorialPolicy() {
  const { general } = await getSiteSettings();
  return (
    <>
      <PageHero title="How we write our pet guides" text="Where our facts come from, what a guide cannot do, and how to tell us when something is wrong."
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: 'How we write our guides', href: '/editorial-policy' }]} />
      <div className="container-page">
        <div className="mt-14 max-w-3xl space-y-12">
          <S t="Who writes them">
            <p>The {general.site_name} team publishes every guide on this site. We write for pet parents in India, so we cover Indian weather, homes, prices and rules.</p>
          </S>
          <S t="Where the facts come from">
            <p>Health, safety and legal guides list their sources at the end, with links, so you can read them yourself. We look to vets, animal welfare groups and government pages.</p>
            <p>Prices in our guides are a guide to what people usually pay. They change by city and clinic, so ask before you book.</p>
          </S>
          <S t="What a guide cannot do">
            <p>Our guides are general information. They have not been reviewed by a vet unless the guide names the vet who reviewed it. They do not replace advice from a vet who has seen your pet.</p>
            <p>If your pet is very unwell, go to the nearest vet clinic now. If an animal bites or scratches a person, wash the wound with soap and running water and see a doctor the same day.</p>
          </S>
          <S t="Petixa services in our guides">
            <p>Some guides link to services that Petixa offers.</p>
          </S>
          <S t="Found a mistake?">
            <p>Tell us on the <Link href="/contact" className={a}>contact page</Link>{general.email && <> or write to <a href={`mailto:${general.email}`} className={a}>{general.email}</a></>}. We check it and correct the guide.</p>
          </S>
          <p className="text-lg"><Link href="/blog" className={a}>Read our guides</Link></p>
        </div>
      </div>
    </>
  );
}
