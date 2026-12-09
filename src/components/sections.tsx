import Link from 'next/link';
import {
  ShieldCheck, GraduationCap, Camera, HeartHandshake, Footprints, Home as HomeIcon, Scissors, PartyPopper,
  CalendarCheck, UserCheck, MapPin, ChevronDown, ArrowRight, PawPrint, CheckCircle2, Quote, Search,
} from 'lucide-react';
import Photo from '@/components/Photo';
import ProviderCard from '@/components/ProviderCard';
import { StatusBadge } from '@/components/ui';
import { TYPE_META, type ProviderType } from '@/lib/providers';
import { inr, fmtDateTime, label, type Row } from '@/lib/utils';
import type { SectionContent, Item } from '@/lib/content';
import type { HeroKey } from '@/lib/theme';

type C = SectionContent;
const s = (c: C, k: string) => String(c[k] ?? '');
const items = (c: C): Item[] => (c.items ?? []) as Item[];
const TRUST_ICONS = [ShieldCheck, GraduationCap, Camera, HeartHandshake, MapPin, PawPrint];
const HOW_ICONS = [PawPrint, CalendarCheck, UserCheck, Camera, CheckCircle2];
const CAT_ICONS: Record<string, typeof Footprints> = { walking: Footprints, boarding: HomeIcon, grooming: Scissors, event: PartyPopper };
const TYPE_ICONS: Record<ProviderType, typeof Footprints> = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors };

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return children ? <p className={`text-sm font-bold uppercase tracking-wide ${light ? 'text-white/70' : 'text-brand'}`}>{children}</p> : null;
}

function Buttons({ c, light = false, center = false }: { c: C; light?: boolean; center?: boolean }) {
  return (
    <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      {s(c, 'cta_primary_text') && s(c, 'cta_primary_href') && (
        <Link href={s(c, 'cta_primary_href')} className="btn-primary btn-lg">{s(c, 'cta_primary_text')} <ArrowRight className="h-4 w-4" /></Link>
      )}
      {s(c, 'cta_secondary_text') && s(c, 'cta_secondary_href') && (
        <Link href={s(c, 'cta_secondary_href')} className={light ? 'btn btn-lg bg-white text-ink hover:bg-gray-100' : 'btn-outline btn-lg'}>{s(c, 'cta_secondary_text')}</Link>
      )}
      {s(c, 'cta_tertiary_text') && s(c, 'cta_tertiary_href') && (
        <Link href={s(c, 'cta_tertiary_href')} className={light ? 'btn btn-lg text-white hover:bg-white/10' : 'btn-ghost btn-lg'}>{s(c, 'cta_tertiary_text')}</Link>
      )}
    </div>
  );
}

function SampleCard() {
  return (
    <div className="card overflow-hidden shadow-xl">
      <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/80">Sample booking</p>
          <p className="font-bold">60-minute Dog Walk · Bruno</p>
        </div>
        <span className="badge bg-white text-brand">In progress</span>
      </div>
      <ol className="space-y-5 p-5">
        {[
          ['4:02 pm', 'Handler checked in', 'Picked Bruno up at the gate. He is in a great mood.'],
          ['4:30 pm', 'Update from your handler', 'Water break at the park. Keeping it slow for his hip.'],
          ['5:03 pm', 'Handler checked out', 'Home safe, fresh water in his bowl.'],
        ].map(([t, h, b]) => (
          <li key={t} className="flex gap-3">
            <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
            <div>
              <p className="text-sm font-semibold">{h} <span className="font-normal text-gray-500">· {t}</span></p>
              <p className="text-sm text-gray-600">{b}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero({ c, layout }: { c: C; layout: HeroKey }) {
  const img = s(c, 'image_url');
  const title = (
    <>
      {s(c, 'headline')} {s(c, 'highlight') && <span className="text-brand">{s(c, 'highlight')}</span>}
    </>
  );
  if (layout === 'overlay' && img) {
    return (
      <section className="relative isolate overflow-hidden border-b border-line text-white">
        <div className="absolute inset-0 -z-10"><Photo src={img} alt="" sizes="100vw" priority /></div>
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="container-page py-20 md:py-32">
          {s(c, 'eyebrow') && <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wide"><MapPin className="h-3.5 w-3.5" />{s(c, 'eyebrow')}</p>}
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{s(c, 'subheadline')}</p>
          <Buttons c={c} light />
        </div>
      </section>
    );
  }
  if (layout === 'centered') {
    return (
      <section className="border-b border-line bg-gradient-to-b from-brand-soft to-page">
        <div className="container-page py-16 text-center md:py-24">
          {s(c, 'eyebrow') && <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand"><MapPin className="h-3.5 w-3.5" />{s(c, 'eyebrow')}</p>}
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{s(c, 'subheadline')}</p>
          <Buttons c={c} center />
          {img && <div className="relative mx-auto mt-12 aspect-[16/7] max-w-4xl overflow-hidden rounded-[var(--r-card)] border border-line"><Photo src={img} alt="" sizes="(min-width: 1024px) 896px, 100vw" priority /></div>}
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-line bg-gradient-to-b from-brand-soft to-page">
      <div className="container-page grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
        <div>
          {s(c, 'eyebrow') && <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand"><MapPin className="h-3.5 w-3.5" />{s(c, 'eyebrow')}</p>}
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">{s(c, 'subheadline')}</p>
          <Buttons c={c} />
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
            {['Identity-verified handlers', 'Photo check-in and check-out', 'Pay by UPI, card or cash'].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand" />{t}</li>
            ))}
          </ul>
        </div>
        {img ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r-card)] border border-line shadow-xl"><Photo src={img} alt="" sizes="(min-width: 768px) 50vw, 100vw" priority /></div>
        ) : <SampleCard />}
      </div>
    </section>
  );
}

export function ProvidersTeaser({ c, providers }: { c: C; providers: Row[] }) {
  return (
    <section className="container-page py-16 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
          <p className="mt-3 text-gray-600">{s(c, 'subtitle')}</p>
        </div>
        {s(c, 'cta_text') && <Link href={s(c, 'cta_href') || '/providers'} className="btn-outline">{s(c, 'cta_text')} <ArrowRight className="h-4 w-4" /></Link>}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {(Object.keys(TYPE_META) as ProviderType[]).map((t) => {
          const I = TYPE_ICONS[t];
          return (
            <Link key={t} href={`/providers?type=${t}`} className="card group flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><I className="h-6 w-6" /></span>
              <span><span className="block font-bold group-hover:text-brand">{TYPE_META[t].plural}</span><span className="block text-sm text-gray-600">{TYPE_META[t].blurb}</span></span>
            </Link>
          );
        })}
      </div>
      {providers.length > 0 && <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{providers.map((p) => <ProviderCard key={p.id} p={p as never} />)}</div>}
      {providers.length === 0 && <p className="mt-6 flex items-center gap-2 text-sm text-gray-600"><Search className="h-4 w-4 text-brand" />Providers appear here as soon as they are approved.</p>}
    </section>
  );
}

export function Trust({ c }: { c: C }) {
  return (
    <section className="container-page py-16 md:py-20">
      <div className="max-w-2xl">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
        <p className="mt-3 text-gray-600">{s(c, 'subtitle')}</p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items(c).map((it, i) => {
          const I = TRUST_ICONS[i % TRUST_ICONS.length];
          return (
            <div key={i} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><I className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{it.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Services({ c, services }: { c: C; services: Row[] }) {
  const cats = [
    { key: 'walking', title: 'Dog walking', blurb: 'Thirty or sixty minutes with a handler who knows your dog’s pace, with a photo at pickup and drop.' },
    { key: 'boarding', title: 'Boarding', blurb: 'Stays in a verified handler home or partner resort, with daily updates and photos.' },
    { key: 'grooming', title: 'Grooming', blurb: 'Bath, brush, nails and ears with gentle products, at your home or ours.' },
    { key: 'event', title: 'Community events', blurb: 'Weekend meet-ups like Paint with Puppies, hosted by our team in your city.' },
  ];
  const byCat = (cat: string) => services.filter((x) => x.category === cat);
  const events = services.filter((x) => x.category === 'event' && x.event_starts_at && new Date(x.event_starts_at) > new Date());
  return (
    <section id="services" className="scroll-mt-20 border-y border-line bg-gray-50 py-16 md:py-20">
      <div className="container-page">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((cat) => {
            const list = byCat(cat.key);
            const min = list.length ? Math.min(...list.map((x) => x.base_price_inr)) : null;
            const I = CAT_ICONS[cat.key];
            return (
              <div key={cat.key} className="card flex flex-col p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white"><I className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-bold">{cat.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{cat.blurb}</p>
                {min !== null && <p className="mt-4 text-sm"><span className="text-gray-500">from</span> <span className="text-xl font-extrabold">{inr(min)}</span></p>}
              </div>
            );
          })}
        </div>
        {events.length > 0 && (
          <div className="mt-10">
            <h3 className="font-bold">Coming up</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {events.map((e) => (
                <div key={e.id} className="card flex items-center justify-between gap-4 p-5">
                  <div><p className="font-bold">{e.title}</p><p className="text-sm text-gray-600">{e.city} · {fmtDateTime(e.event_starts_at)}</p></div>
                  <p className="whitespace-nowrap text-lg font-extrabold text-brand">{inr(e.base_price_inr)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function How({ c }: { c: C }) {
  const list = items(c);
  return (
    <section id="how" className="container-page scroll-mt-20 py-16 md:py-20">
      <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
      <div className={`mt-10 grid gap-5 sm:grid-cols-2 ${list.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
        {list.map((it, i) => {
          const I = HOW_ICONS[i % HOW_ICONS.length];
          return (
            <div key={i}>
              <span className="text-5xl font-extrabold text-brand/20">{i + 1}</span>
              <span className="mt-2 grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand"><I className="h-5 w-5" /></span>
              <h3 className="mt-3 font-bold">{it.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{it.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Rescues({ c, rescues }: { c: C; rescues: Row[] }) {
  return (
    <section className="bg-accent py-16 text-white md:py-20">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <Eyebrow light>{s(c, 'eyebrow')}</Eyebrow>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
            <p className="mt-3 text-gray-300">{s(c, 'subtitle')}</p>
          </div>
          {s(c, 'cta_text') && <Link href="/aasra-ghar" className="btn bg-white text-ink hover:bg-gray-100">{s(c, 'cta_text')} <ArrowRight className="h-4 w-4" /></Link>}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {rescues.map((r) => (
            <Link key={r.id} href={`/aasra-ghar/${r.id}`} className="rounded-[var(--r-card)] border border-white/15 bg-white/5 p-6 transition hover:border-brand">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xl font-bold">{r.animal_name}</p>
                  <p className="text-sm text-gray-300">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p>
                </div>
                <StatusBadge status={r.foster_status} />
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-300">{r.story}</p>
              <p className="mt-4 flex items-center gap-1 text-xs font-semibold text-white/80"><MapPin className="h-3.5 w-3.5" />{r.city}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ c }: { c: C }) {
  const list = items(c).filter((i) => i.quote);
  if (!list.length) return null;
  return (
    <section className="border-y border-line bg-gray-50 py-16 md:py-20">
      <div className="container-page">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {list.map((t, i) => (
            <figure key={i} className="card flex flex-col p-6">
              <Quote className="h-6 w-6 text-brand" aria-hidden />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-gray-700">{t.quote}</blockquote>
              <figcaption className="mt-4 text-sm"><span className="font-bold">{t.name}</span>{t.role && <span className="text-gray-500"> · {t.role}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ c }: { c: C }) {
  const list = items(c).filter((i) => i.q);
  if (!list.length) return null;
  return (
    <section id="faq" className="container-page scroll-mt-20 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
        <div className="mt-8 divide-y divide-line rounded-[var(--r-card)] border border-line">
          {list.map((f, i) => (
            <details key={i} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-brand transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta({ c }: { c: C }) {
  return (
    <section className="container-page py-6">
      <div className="rounded-[var(--r-card)] bg-brand px-6 py-12 text-center text-white sm:px-12">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">{s(c, 'text')}</p>
        {s(c, 'button_text') && <Link href={s(c, 'button_href') || '/signup'} className="btn mt-6 bg-white px-6 py-3.5 text-base text-brand hover:bg-gray-100">{s(c, 'button_text')}</Link>}
      </div>
    </section>
  );
}
