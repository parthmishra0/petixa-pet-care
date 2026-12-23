import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { getPage } from '@/lib/content';
import PageHero from '@/components/PageHero';
import Pagri from '@/components/pagri/Pagri';
import { Cta } from '@/components/sections';
import { pageMeta, businessLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const generateMetadata = () => pageMeta({ title: 'About Petixa Pet Care', description: 'Petixa trains its own partners, shows you every visit with photo check-ins and runs the Aasra Ghar rescue foster wing, neighbourhood by neighbourhood.', path: '/about' });

export default async function About() {
  const [all, ld] = await Promise.all([getPage('about'), businessLd()]);
  const sections = all.filter((s) => s.enabled);
  return (
    <>
      <JsonLd data={ld} />
      {sections.map((s) => {
        const c = s.content;
        const str = (k: string) => String(c[k] ?? '');
        const items = (c.items ?? []) as Array<Record<string, string>>;
        if (s.key === 'hero') {
          return <PageHero key={s.key} title={str('headline')} text={str('subheadline')} color="#4A0E14" photo={str('image_url') || undefined} photoAlt={str('headline')}
            aside={<Pagri color="#EA3829" wraps={4} className="mx-auto w-56 lg:-mb-24 lg:w-80" />} />;
        }
        if (s.key === 'story') {
          return (
            <section key={s.key} className="container-page section">
              <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <h2 className="text-4xl leading-none sm:text-5xl">{str('title')}</h2>
                <div className="space-y-5 text-xl leading-relaxed">
                  {str('body').split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </section>
          );
        }
        if (s.key === 'values') {
          return (
            <section key={s.key} className="bg-sunken py-16 md:py-24">
              <div className="container-page">
                <h2 className="text-4xl leading-none sm:text-5xl">{str('title')}</h2>
                <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((it, i) => (
                    <div key={i} className="border-t-4 border-logo pt-5"><h3 className="text-2xl leading-tight">{it.title}</h3><p className="mt-2 text-lg leading-snug text-muted">{it.text}</p></div>
                  ))}
                </div>
              </div>
            </section>
          );
        }
        if (s.key === 'cta') return <div key={s.key} className="pt-14"><Cta c={c} /></div>;
        return null;
      })}
      <p className="container-page mt-10 text-center text-sm text-muted">Looking for a sitter, walker or vet? <Link href={FIND_HREF} className="font-semibold text-brand underline">{BOOKINGS_OPEN ? 'Browse the directory' : 'Tell us what your pet needs'}</Link>.</p>
    </>
  );
}
