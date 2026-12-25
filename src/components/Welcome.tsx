import Link from 'next/link';
import { Check } from 'lucide-react';
import { Flash } from '@/components/ui';
import Photo from '@/components/Photo';
import FaqAccordion from '@/components/FaqAccordion';
import GameBanner from '@/components/GameBanner';
import StepList from '@/components/StepList';
import PostCard from '@/components/blog/PostCard';
import NewYearHero from '@/components/season/NewYearHero';
import Resolutions from '@/components/season/Resolutions';
import { isNewYearSeason } from '@/lib/season';
import HeroStage from '@/components/front/HeroStage';
import ServicePanels from '@/components/front/ServicePanels';
import { People, Reviews } from '@/components/front/People';
import { listPosts } from '@/lib/blog';
import { START_HERE } from '@/lib/blog-topics';
import { CITIES } from '@/lib/cities';
import { getPage } from '@/lib/content';
import { fromPrice, getPrices } from '@/lib/prices';
import { FOSTER_HOMES_SHOWN } from '@/lib/launch';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';

const HERO = { src: 'https://images.unsplash.com/photo-1579119134757-5c38803f34fc?auto=format&fit=crop&w=1400&q=75', alt: 'A smiling woman holding a shaggy brown dog' };
const RESCUE = { src: 'https://images.unsplash.com/photo-1767978278701-220ba20b2777?auto=format&fit=crop&w=1200&q=75', alt: 'A tan dog resting its head and looking at the camera' };
const H2 = 'text-4xl sm:text-5xl lg:text-6xl';

const STEPS = [
  ['Tell us what you need', 'Send your area, dates and a little about your pet. It is free.'],
  ['Your pet meets them', 'We find someone near you and they come to say hello first.'],
  ['You decide', 'You agree the price, then care starts. If it is not a good match, we look for someone else.'],
] as const;

/** Public front page. One idea per section, in the order people ask: what, how much, how, can I trust you. */
export default async function Welcome({ error, message }: { error?: string; message?: string }) {
  const [sections, posts, prices] = await Promise.all([getPage('home'), listPosts(), getPrices()]);
  const on = (key: string) => sections.find((s) => s.key === key && s.enabled)?.content;
  const items = (key: string) => (on(key)?.items ?? []) as Array<Record<string, string>>;
  const vetting = items('vetting').filter((i) => i.title).slice(0, 4);
  const faqs = items('faq').filter((i) => i.q).map((i) => ({ q: i.q, a: i.a ?? '' }));
  const picked = START_HERE.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p);
  const guides = [...picked, ...posts.filter((p) => !picked.includes(p))].slice(0, 3);
  const panels = SERVICE_PAGES.map((s) => ({ slug: s.slug, name: s.name, card: s.card, photo: s.photo, photoAlt: s.photoAlt, href: serviceHref(s.slug), price: fromPrice(prices[s.slug]) }));
  const custom = String(on('hero')?.image_url || '');

  return (
    <>
      {(error || message) && <div className="container-page pt-3"><Flash error={error} message={message} /></div>}
      {isNewYearSeason() ? <NewYearHero /> : <HeroStage photo={custom || HERO.src} photoAlt={custom ? 'A pet being looked after' : HERO.alt} />}

      <section id="services" className="container-page scroll-mt-24 py-14 sm:py-24">
        <h2 className={H2}>What does your pet need?</h2>
        <div className="mt-6 sm:mt-8"><ServicePanels panels={panels} /></div>
      </section>

      {isNewYearSeason() && <Resolutions />}

      <section className="bg-sunken">
        <div className="container-page py-14 sm:py-24">
          <h2 className={H2}>How it works</h2>
          <StepList steps={STEPS} />
          {vetting.length > 0 && (
            <div className="mt-12 border-t-2 border-ink pt-8 sm:mt-16 lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-x-12">
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">{String(on('vetting')?.title ?? '')}</h3>
              <div className="mt-6 lg:mt-1">
                <ol className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {vetting.map((v) => <li key={v.title} className="flex gap-3 text-xl font-semibold leading-snug"><Check className="mt-0.5 h-6 w-6 shrink-0 text-brand" aria-hidden />{v.title}</li>)}
                </ol>
                <Link href="/how-it-works" className="mt-7 inline-block text-lg font-bold text-brand underline underline-offset-4">See how we check people</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <People title={String(on('people')?.title ?? '')} text={String(on('people')?.text ?? '')} items={items('people')} />
      <Reviews title={String(on('testimonials')?.title ?? '')} items={items('testimonials')} />

      <section className="container-page grid items-center gap-x-14 gap-y-8 py-14 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="plate aspect-[4/3] bg-sunken"><Photo src={RESCUE.src} alt={RESCUE.alt} sizes="(min-width: 1024px) 40rem, 100vw" /></div>
        <div>
          <p lang="hi" className="font-deva text-[clamp(4rem,9vw,7.5rem)] leading-[1.05] text-brand">आसरा घर</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">A few safe days for a rescued animal</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{FOSTER_HOMES_SHOWN} verified foster homes give rescued dogs and cats a quiet corner until the rescue team is ready. If a family gets attached, they can adopt.</p>
          <Link href="/aasra-ghar" prefetch={false} className="btn-outline btn-lg mt-6">See how fostering works</Link>
        </div>
      </section>

      <section className="bg-accent text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-14 sm:py-20 lg:flex-row lg:items-center">
          <div>
            <h2 className={H2}>Get paid to walk dogs near your home</h2>
            <p className="mt-3 max-w-xl text-xl leading-snug">You choose your hours and your area. We train you before your first visit.</p>
          </div>
          <Link href="/join?as=dog_walker" className="btn btn-lg shrink-0 bg-white text-ink hover:bg-white/90 focus-visible:ring-white">Register as a dog walker</Link>
        </div>
      </section>

      <section className="container-page py-14 sm:py-24">
        <h2 className={H2}>We work in {CITIES.length + 1} cities</h2>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-display text-2xl sm:gap-x-9 sm:text-4xl">
          {[{ slug: 'bengaluru', name: 'Bengaluru' }, ...CITIES.slice(0, 9)].map((c) => <li key={c.slug}><Link href={'/' + c.slug} className="inline-flex min-h-11 items-center decoration-2 underline-offset-4 hover:text-brand hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">{c.name}</Link></li>)}
        </ul>
        <Link href="/cities" className="mt-4 inline-block text-lg font-bold text-brand underline underline-offset-4">See all cities</Link>
      </section>

      {guides.length > 0 && (
        <section className="container-page pb-24 max-sm:hidden">
          <div className="flex items-end justify-between gap-5">
            <h2 className={H2}>Pet care guides</h2>
            <Link href="/blog" className="text-lg font-bold text-brand underline underline-offset-4">Read all guides</Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6">{guides.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="container-page grid gap-x-14 pb-14 sm:pb-20 lg:grid-cols-[1fr_1.9fr]">
          <h2 className={H2}>Questions people ask</h2>
          <div className="max-sm:[&_h3]:text-lg"><FaqAccordion items={faqs} /></div>
        </section>
      )}
      <section className="container-page" aria-label="Pet Squad game"><GameBanner /></section>
    </>
  );
}
