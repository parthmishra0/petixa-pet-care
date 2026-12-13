import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import { getPage } from '@/lib/content';
import Photo from '@/components/Photo';
import { HomeShelter, SoftDecor } from '@/components/art';
import { Cta, Eyebrow } from '@/components/sections';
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
          return (
            <section key={s.key} className="relative isolate overflow-hidden"><SoftDecor />
              <div className="container-page grid items-center gap-10 py-14 md:py-20 md:grid-cols-2">
                <div>
                  <Eyebrow>{str('eyebrow')}</Eyebrow>
                  <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{str('headline')}</h1>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600">{str('subheadline')}</p>
                </div>
                {str('image_url')
                  ? <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r-card)] border border-line"><Photo src={str('image_url')} alt={str('headline')} sizes="(min-width: 768px) 50vw, 100vw" priority /></div>
                  : <div className="mx-auto w-full max-w-sm rounded-[var(--r-card)] bg-brand-soft/60 p-6 md:max-w-md"><HomeShelter className="h-auto w-full" /></div>}
              </div>
            </section>
          );
        }
        if (s.key === 'story') {
          return (
            <section key={s.key} className="container-page py-14">
              <div className="mx-auto max-w-3xl">
                <h2 className="text-3xl font-semibold tracking-tight">{str('title')}</h2>
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-gray-700">
                  {str('body').split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </section>
          );
        }
        if (s.key === 'values') {
          return (
            <section key={s.key} className="soft-band mx-3 sm:mx-6 py-14">
              <div className="container-page">
                <h2 className="text-3xl font-semibold tracking-tight">{str('title')}</h2>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((it, i) => (
                    <div key={i} className="card p-6"><h3 className="font-semibold">{it.title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600">{it.text}</p></div>
                  ))}
                </div>
              </div>
            </section>
          );
        }
        if (s.key === 'cta') return <div key={s.key} className="pt-14"><Cta c={c} /></div>;
        return null;
      })}
      <p className="container-page mt-10 text-center text-sm text-gray-600">Looking for a sitter, walker or vet? <Link href={FIND_HREF} className="font-semibold text-brand underline">{BOOKINGS_OPEN ? 'Browse the directory' : 'Tell us what your pet needs'}</Link>.</p>
    </>
  );
}
