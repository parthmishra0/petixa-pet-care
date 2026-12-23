import LogoArt from '@/components/LogoArt';
import Link from 'next/link';
import { login } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import { HomeShelter } from '@/components/art';
import FaqAccordion from '@/components/FaqAccordion';
import GoogleButton from '@/components/GoogleButton';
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

const H2 = 'text-4xl leading-none sm:text-6xl';

/** The front page for visitors: what Petixa does, how partners are checked, and a log-in card in the first view. */
export default async function Welcome({ error, message }: { error?: string; message?: string }) {
  const [sections, posts, prices] = await Promise.all([getPage('home'), listPosts(), getPrices()]);
  const on = (key: string) => sections.find((s) => s.key === key && s.enabled)?.content;
  const items = (key: string) => (on(key)?.items ?? []) as Array<Record<string, string>>;
  const vetting = items('vetting').filter((i) => i.title).slice(0, 4).map((i) => ({ title: i.title, text: i.text ?? '' }));
  const faqs = items('faq').filter((i) => i.q).map((i) => ({ q: i.q, a: i.a ?? '' }));
  const picked = START_HERE.map((s) => posts.find((p) => p.slug === s)).filter((p) => !!p);
  const guides = [...picked, ...posts.filter((p) => !picked.includes(p))].slice(0, 3);
  const panels = SERVICE_PAGES.map((s) => ({ slug: s.slug, name: s.name, card: s.card, photo: s.photo, photoAlt: s.photoAlt, href: serviceHref(s.slug), solid: SOLID[s.slug] ?? '#CF2B1A', price: fromPrice(prices[s.slug]) }));

  return (
    <>
      <HeroStage logo={<LogoArt />} prices={Object.fromEntries(panels.map((p) => [p.slug, p.price]))}>
        <h2 className="text-2xl sm:pt-3">Log in to Petixa</h2>
        <div className="mt-4"><Flash error={error} message={message} /></div>
        <GoogleButton from="/" />
        <form action={login} className="space-y-3.5">
          <input type="hidden" name="next" value="" />
          <Field name="email" label="Email" type="email" required autoComplete="email" />
          <Field name="password" label="Password" type="password" required autoComplete="current-password" />
          <button className="btn-primary btn-lg w-full">Log in</button>
        </form>
        <div className="mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 font-semibold text-brand">
          <Link href="/forgot-password" className="py-1 hover:underline">Forgot password?</Link>
          <Link href="/login" className="py-1 hover:underline">Email me a link</Link>
        </div>
      </HeroStage>

      <section className="container-page section">
        <h2 className={`max-w-[15ch] ${H2}`}>Help for every kind of day</h2>
        <div className="mt-7 sm:mt-10"><ServicePanels panels={panels} /></div>
        <PromiseStrip className="mt-10 lg:mt-14" />
      </section>

      {vetting.length > 0 && (
        <section className="container-page section !pt-0">
          <VettingWrap logo={<LogoArt />} title={String(on('vetting')?.title ?? '')} text={String(on('vetting')?.text ?? '')} items={vetting} />
        </section>
      )}

      <People title={String(on('people')?.title ?? '')} text={String(on('people')?.text ?? '')} items={items('people')} />
      <Reviews title={String(on('testimonials')?.title ?? '')} items={items('testimonials')} />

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

      <section className="container-page section">
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.9fr]">
          <div>
            <h2 className={H2}>Find your city</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">We started in Bengaluru and are adding partners city by city. Ask from yours, and we tell you plainly if we cannot help there yet.</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-2xl max-sm:[&>li:nth-child(n+9):not(:last-child)]:hidden sm:gap-y-1.5 font-bold leading-snug sm:text-3xl">
            {[{ slug: 'bengaluru', name: 'Bengaluru' }, ...CITIES].map((c) => <li key={c.slug}><Link href={`/${c.slug}`} className="rounded-md decoration-logo decoration-4 underline-offset-[6px] hover:text-brand hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">{c.name}</Link></li>)}
            <li className="sm:hidden"><Link href="/cities" className="text-brand underline decoration-2 underline-offset-[6px]">All {CITIES.length + 1} cities</Link></li>
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] bg-sit p-7 text-white sm:p-10">
          <div>
            <h2 className="max-w-[14ch] text-4xl leading-none">Get paid to care for pets near your home</h2>
            <p className="mt-4 max-w-md text-lg leading-snug">Walk, sit, groom, train or treat. You choose your hours and area, and we train you before your first visit.</p>
          </div>
          <Link href="/become-a-partner" className="btn btn-lg self-start bg-white text-sit hover:bg-white/90 focus-visible:ring-white">Become a partner</Link>
        </div>
        <GameBanner />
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
