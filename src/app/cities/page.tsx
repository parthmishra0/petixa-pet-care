import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { WhatsAppIcon } from '@/components/SocialIcons';
import PageHero from '@/components/PageHero';
import { areasOf, CITIES, REGIONS } from '@/lib/cities';
import { pageMeta } from '@/lib/seo';
import CityDirectory from '@/components/front/CityDirectory';
import { getSiteSettings, SITE_URL, whatsappLink } from '@/lib/theme';

export const generateMetadata = () => pageMeta({
  title: 'Pet Care Across India: Find Your City',
  description: 'Choose your city to ask for dog walking, pet sitting, grooming or a vet visit, and to read local pet tips, licence rules and rescue contacts.',
  path: '/cities',
});

const BLR = { slug: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', region: 'South', areas: ['HSR Layout', 'Koramangala', 'Whitefield', 'Bellandur'] };

export default async function Cities() {
  const { general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  const all = [BLR, ...CITIES.map((c) => ({ slug: c.slug, name: c.name, state: c.state, region: c.region as string, areas: areasOf(c).slice(0, 4) }))];
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Cities where you can ask Petixa for pet care', itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${SITE_URL}/${c.slug}` })) }} />
      <PageHero title="Pet care across India" color="#0E7468" crumbs={[{ name: 'Home', href: '/' }, { name: 'Cities', href: '/cities' }]}
        text="You can send us a request from 30 cities. We are starting with Bengaluru, so finding a partner elsewhere may take longer. Asking is free." />
      <div className="container-page">
      <CityDirectory cities={all} regions={REGIONS} />
      <section className="mt-14 rounded-[2rem] bg-brand-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Your city is not here?</h2>
        <p className="mt-2 max-w-xl leading-relaxed">Message us your PIN code. Requests help us decide where to look for partners next.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={wa ? `${wa}?text=${encodeURIComponent('Hi Petixa, I need pet care. My city and PIN code are ')}` : '/contact'} className="btn-primary btn-lg"><WhatsAppIcon className="h-5 w-5" />Message us</a>
          <Link href="/become-a-partner" className="btn-outline btn-lg">Become a partner</Link>
        </div>
      </section>
      </div>
    </>
  );
}
