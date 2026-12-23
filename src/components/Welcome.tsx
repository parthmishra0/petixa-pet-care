import Link from 'next/link';
import { Flash } from '@/components/ui';
import { getPublicStats } from '@/lib/stats';
import { ArrowRight, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { HomeShelter } from '@/components/art';
import FaqAccordion from '@/components/FaqAccordion';
import GameBanner from '@/components/GameBanner';
import PostCard from '@/components/blog/PostCard';
import HeroStage from '@/components/front/HeroStage';
import ServicePanels from '@/components/front/ServicePanels';
import VettingWrap from '@/components/front/VettingWrap';
import { People, Reviews } from '@/components/front/People';
import PromiseStrip from '@/components/PromiseStrip';
import { listPosts } from '@/lib/blog';
import { START_HERE } from '@/lib/blog-topics';
import { CITIES } from '@/lib/cities';
import { getPage } from '@/lib/content';
import { fromPrice, getPrices } from '@/lib/prices';
import { FOSTER_HOMES_SHOWN } from '@/lib/launch';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';
import { SOLID } from '@/lib/tones';

const H2 = 'text-3xl leading-tight sm:text-5xl';

/** Public storefront for pet parents. Authentication remains available from the header. */
export default async function Welcome({ error, message }: { error?: string; message?: string }) {
  const [sections, posts, prices, stats, about] = await Promise.all([getPage('home'), listPosts(), getPrices(), getPublicStats(), getPage('about')]);
  const on = (key: string) => sections.find((s) => s.key === key && s.enabled)?.content;
  const items = (key: string) => (on(key)?.items ?? []) as Array<Record<string, string>>;
  const vetting = items('vetting').filter((i) => i.title).slice(0, 4).map((i) => ({ title: i.title, text: i.text ?? '' }));
  const faqs = items('faq').filter((i) => i.q).map((i) => ({ q: i.q, a: i.a ?? '' }));
  const picked = START_HERE.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p);
  const guides = [...picked, ...posts.filter((p) => !picked.includes(p))].slice(0, 3);
  const panels = SERVICE_PAGES.map((s) => ({ slug: s.slug, name: s.name, card: s.card, photo: s.photo, photoAlt: s.photoAlt, href: serviceHref(s.slug), solid: SOLID[s.slug] ?? '#CF2B1A', price: fromPrice(prices[s.slug]) }));

  return (
    <>
      {(error || message) && <div className="container-page pt-3"><Flash error={error} message={message} /></div>}
      <HeroStage panels={panels} photo={String(on('hero')?.image_url || panels[0].photo)} photoAlt={on('hero')?.image_url ? 'A pet care scene' : panels[0].photoAlt} />

      <section id="play" className="container-page scroll-mt-24 pt-7 sm:pt-10" aria-label="Play Petixa Pet Squad"><GameBanner /></section>
      <section id="services" className="container-page scroll-mt-24 py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className={H2}>Care for every kind of day</h2><p className="mt-2 text-lg text-muted">Choose the care that fits your pet’s routine.</p></div>
          <Link href="/request-care" className="font-bold text-brand hover:underline">Find care near you <ArrowRight className="inline h-4 w-4" aria-hidden /></Link>
        </div>
        <div className="mt-7 sm:mt-10"><ServicePanels panels={panels} /></div>
        <PromiseStrip className="mt-10 lg:mt-12" />
      </section>

      {vetting.length > 0 && (
        <section className="container-page section !pt-0">
          <VettingWrap title={String(on('vetting')?.title ?? '')} text={String(on('vetting')?.text ?? '')} items={vetting} />
        </section>
      )}

      <section className="container-page pb-12 sm:pb-16">
        <div className="grid gap-5 rounded-3xl border border-line bg-white p-6 sm:grid-cols-3 sm:p-9">
          <div><p className="text-4xl font-display font-extrabold text-brand">{CITIES.length + 1}</p><p className="mt-1 font-bold">Cities taking requests</p><p className="text-sm text-muted">We check for a partner near you before you book.</p></div>
          <div><p className="text-4xl font-display font-extrabold text-walk">{Math.max(stats.fosters, FOSTER_HOMES_SHOWN)}</p><p className="mt-1 font-bold">Verified foster homes</p><p className="text-sm text-muted">Supporting rescued pets through Aasra Ghar.</p></div>
          <div>{stats.visits > 0 ? <><p className="text-4xl font-display font-extrabold text-brand">{stats.visits.toLocaleString('en-IN')}</p><p className="mt-1 font-bold">Completed visits</p></> : <><ShieldCheck className="h-10 w-10 text-walk" aria-hidden /><p className="mt-1 font-bold">A team accountable for care</p><p className="text-sm text-muted">No paid booking before a meet-and-greet.</p></>}</div>
        </div>
      </section>

      <People title={String(on('people')?.title ?? '')} text={String(on('people')?.text ?? '')} items={items('people')} />
      <Reviews title={String(on('testimonials')?.title ?? '')} items={items('testimonials')} />

      <section className="container-page pb-12 max-sm:hidden sm:pb-16">
        <div className="grid gap-6 rounded-[2rem] bg-[#FFF8F3] p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div><h2 className="text-3xl leading-tight sm:text-4xl">Care with a purpose.</h2><p className="mt-3 text-lg text-muted">{String(about.find(s => s.key === 'story' && s.enabled)?.content.body ?? 'Petixa exists to make pet care more personal and accountable.').split(/\n\s*\n/)[0]}</p><Link href="/about" className="btn-outline mt-5">Our story <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
          <div className="space-y-3 text-lg">
            <p className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-walk" aria-hidden /> Vetted partners and transparent pricing.</p>
            <p className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-walk" aria-hidden /> Photo updates and emergency plans.</p>
            <p className="flex gap-3"><HeartHandshake className="mt-1 h-5 w-5 shrink-0 text-walk" aria-hidden /> A rescue foster network rooted in animal welfare.</p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-aasra text-white">
        <div className="container-page grid items-center gap-12 py-12 md:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p lang="hi" className="font-deva whitespace-nowrap text-[clamp(4.3rem,11vw,9rem)] font-extrabold leading-[1.05]">आसरा घर</p>
            <h2 className="mt-2 text-3xl leading-tight sm:text-4xl">Aasra Ghar means a sheltering home</h2>
            <p className="mt-4 max-w-xl text-xl leading-relaxed">Rescued dogs and cats often need just a few safe days. {FOSTER_HOMES_SHOWN} verified foster homes give them a quiet corner until the rescue team is ready. If a family gets attached, they can adopt.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/aasra-ghar" prefetch={false} className="btn btn-lg bg-white text-aasra hover:bg-white/90 focus-visible:ring-white">See how fostering works</Link>
              <Link href="/animal-ngos" className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white">Find a rescue group</Link>
            </div>
          </div>
          <div className="hidden rounded-[1.75rem] bg-white p-6 sm:block sm:p-10"><HomeShelter className="h-auto w-full" /></div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><h2 className={H2}>Find your city</h2><p className="mt-2 max-w-2xl text-lg text-muted">Petixa serves {CITIES.length + 1} cities across India. Check availability for your service, area and dates.</p></div>
          <Link href="/cities" className="btn-outline">View all cities <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[{ slug: 'bengaluru', name: 'Bengaluru' }, ...CITIES.slice(0, 5)].map(c => <li key={c.slug}><Link href={'/' + c.slug} className="block h-full rounded-2xl border border-line bg-white p-4 hover:border-brand"><span className="block text-lg font-bold">{c.name}</span><span className="mt-1 block text-sm font-semibold text-walk">Covered city</span></Link></li>)}
        </ul>
      </section>

      <section className="container-page">
        <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-walk-soft p-7 text-ink sm:p-10">
          <div>
            <h2 className="max-w-[14ch] text-4xl leading-none">Get paid to care for pets near your home</h2>
            <p className="mt-4 max-w-md text-lg leading-snug">Walk, sit, groom, train or treat. You choose your hours and area, and we train you before your first visit.</p>
          </div>
          <Link href="/become-a-partner" className="btn-primary btn-lg self-start">Become a partner</Link>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="container-page section">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className={H2}>Good to know</h2>
            <Link href="/blog" className="btn-outline btn-lg">Read all guides</Link>
          </div>
          <div className="no-scrollbar -mx-4 mt-7 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:px-0 lg:grid-cols-3">{guides.map((p) => <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-auto"><PostCard post={p} /></div>)}</div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className={`container-page grid gap-x-14 lg:grid-cols-[1fr_1.9fr] ${guides.length ? '' : 'section'}`}>
          <h2 className={H2}>Before you ask</h2>
          <div className="max-sm:[&_h3]:text-lg"><FaqAccordion items={faqs} /></div>
        </section>
      )}
    </>
  );
}
