import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL } from '@/lib/launch';
import {
  ShieldCheck, GraduationCap, Camera, HeartHandshake, Footprints, Home as HomeIcon, Scissors,
  MapPin, ArrowRight, PawPrint, CheckCircle2, Search, Heart, UserCheck, Stethoscope,
} from 'lucide-react';
import Photo from '@/components/Photo';
import JsonLd from '@/components/JsonLd';
import Matcher from '@/components/Matcher';
import ServiceTabs, { type Tab } from '@/components/ServiceTabs';
import FaqAccordion from '@/components/FaqAccordion';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { StatusBadge } from '@/components/ui';
import { TrailLayer, DogSilhouette } from '@/components/art';
import { HeroVisual } from '@/components/home';
import type { PublicStats } from '@/lib/stats';
import { TYPE_META, type ProviderType } from '@/lib/providers';
import { TYPE_TONE } from '@/lib/tones';
import { inr, fmtDateTime, label, type Row } from '@/lib/utils';
import type { SectionContent, Item } from '@/lib/content';
import type { HeroKey } from '@/lib/theme';

type C = SectionContent;
const s = (c: C, k: string) => String(c[k] ?? '');
const items = (c: C): Item[] => (c.items ?? []) as Item[];
const TRUST_ICONS = [ShieldCheck, GraduationCap, Camera, HeartHandshake, MapPin, PawPrint];
const TONES = ['tone-walk', 'tone-sit', 'tone-groom', 'tone-aasra', 'tone-brand'];
const TYPE_ICONS: Record<ProviderType, typeof Footprints> = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors, vet: Stethoscope };

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return children ? <p className={`eyebrow ${light ? '!bg-white/10 !text-white/70' : ''}`}>{children}</p> : null;
}

const H2 = 'mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl';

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
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-4">
        <div>
          <p className="eyebrow">Sample visit log</p>
          <p className="mt-1 font-semibold">60-minute dog walk, Bruno</p>
        </div>
        <span className="badge tone-walk">In progress</span>
      </div>
      <ol className="divide-y divide-line">
        {[
          ['4:02 pm', 'Checked in', 'Picked Bruno up at the gate. Photo sent.'],
          ['4:30 pm', 'Update from your partner', 'Water break at the park. Keeping it slow for his hip.'],
          ['5:03 pm', 'Checked out', 'Home safe, fresh water in his bowl.'],
        ].map(([t, h, b]) => (
          <li key={t} className="grid grid-cols-[4.5rem_1fr] gap-3 px-5 py-4">
            <span className="text-xs font-semibold tabular-nums text-walk">{t}</span>
            <div>
              <p className="text-sm font-semibold">{h}</p>
              <p className="mt-0.5 text-sm text-slate-600">{b}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero({ c, layout, stats }: { c: C; layout: HeroKey; stats: PublicStats }) {
  const img = s(c, 'image_url');
  const title = (
    <>
      {s(c, 'headline')} {s(c, 'highlight') && <span className="text-brand">{s(c, 'highlight')}</span>}
    </>
  );
  const h1 = 'font-semibold leading-[1.06] tracking-[-0.03em]';
  if (layout === 'overlay' && img) {
    return (
      <section className="relative isolate overflow-hidden border-b border-line text-white">
        <div className="absolute inset-0 -z-10"><Photo src={img} alt={s(c, 'headline')} sizes="100vw" priority /></div>
        <div className="absolute inset-0 -z-10 bg-black/60" />
        <div className="container-page py-24 md:py-32">
          {s(c, 'eyebrow') && <p className="eyebrow !bg-white/10 !text-white/70">{s(c, 'eyebrow')}</p>}
          <h1 className={`mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl ${h1}`}>{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{s(c, 'subheadline')}</p>
          <Buttons c={c} light />
        </div>
      </section>
    );
  }
  if (layout === 'centered') {
    return (
      <section className="border-b border-line bg-white">
        <div className="container-page py-20 text-center md:py-28">
          {s(c, 'eyebrow') && <p className="eyebrow">{s(c, 'eyebrow')}</p>}
          <h1 className={`mx-auto mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl ${h1}`}>{title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{s(c, 'subheadline')}</p>
          <Buttons c={c} center />
          {img && <div className="relative mx-auto mt-14 aspect-[16/7] max-w-4xl overflow-hidden rounded-[var(--r-card)] border border-line"><Photo src={img} alt={s(c, 'headline')} sizes="(min-width: 1024px) 896px, 100vw" priority /></div>}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-x-clip pb-6">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-brand-soft" />
      <div aria-hidden className="pointer-events-none absolute right-1/3 -top-24 h-56 w-56 rounded-full bg-sit-soft/70" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-walk-soft" />
      <TrailLayer className="left-0 right-0 bottom-3 hidden lg:block" n={16} amp={14} height={70} width={1280} size={16} tone="text-sage/25" />
      <div className="container-page relative grid items-center gap-12 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          {s(c, 'eyebrow') && <p className="inline-flex items-center gap-2 rounded-full bg-walk-soft px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-walk"><DogSilhouette className="-my-1 h-5 w-auto" />{s(c, 'eyebrow')}</p>}
          <h1 className={`mt-5 text-[2.5rem] sm:text-5xl lg:text-[3.6rem] ${h1}`}>{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{s(c, 'subheadline')}</p>
          <Buttons c={c} />
          <ul className="mt-9 flex flex-wrap gap-2 text-sm font-semibold">
            {[[ShieldCheck, 'Manually screened', 'tone-sit'], [UserCheck, 'Interviewed 1-on-1', 'tone-groom'], [HeartHandshake, 'NGO partnered', 'tone-aasra']].map(([I, t, tone]) => {
              const Icon = I as typeof ShieldCheck;
              return <li key={t as string} className={`flex items-center gap-2 rounded-full px-3 py-1.5 ${tone as string}`}><Icon className="h-4 w-4" aria-hidden />{t as string}</li>;
            })}
          </ul>
        </div>
        <HeroVisual image={img} alt={s(c, 'headline')} sample={<SampleCard />} stats={stats} />
      </div>
    </section>
  );
}

export function ProvidersTeaser({ c }: { c: C }) {
  return (
    <section className="container-page section">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
          <h2 className={H2}>{s(c, 'title')}</h2>
          <p className="mt-4 text-slate-600">{s(c, 'subtitle')}</p>
          {s(c, 'cta_text') && <Link href={BOOKINGS_OPEN ? s(c, 'cta_href') || '/providers' : FIND_HREF} className="btn-outline mt-6">{s(c, 'cta_text')} <ArrowRight className="h-4 w-4" /></Link>}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(TYPE_META) as ProviderType[]).map((t) => {
            const I = TYPE_ICONS[t];
            const tone = TYPE_TONE[t];
            return (
              <Link key={t} href={BOOKINGS_OPEN ? `/providers?type=${t}` : FIND_HREF} className={`group flex flex-col gap-3 rounded-[1.25rem] p-5 transition-transform duration-150 motion-safe:hover:-translate-y-0.5 ${tone.soft}`}>
                <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-white ${tone.text}`}><I className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0 flex-1"><span className={`block font-display text-lg font-semibold ${tone.text}`}>{TYPE_META[t].plural}</span><span className="mt-0.5 block text-sm text-muted">{TYPE_META[t].blurb}</span></span>
                <span className={`inline-flex items-center gap-1 text-sm font-semibold ${tone.text}`}>{BOOKINGS_OPEN ? 'See partners' : FIND_LABEL} <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden /></span>
              </Link>
            );
          })}
        </div>
      </div>
      <p className="mt-8 flex items-center gap-2 text-sm text-slate-600"><Search className="h-4 w-4" />Sign up and add your pet to see vetted partners near your home. Profiles are shown to registered pet parents only.</p>
    </section>
  );
}

export function Trust({ c }: { c: C }) {
  return (
    <section className="soft-band mx-3 sm:mx-6">
      <div className="container-page section grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
          <h2 className={H2}>{s(c, 'title')}</h2>
          <p className="mt-4 text-slate-600">{s(c, 'subtitle')}</p>
        </div>
        <ul className="divide-y divide-line overflow-hidden rounded-[var(--r-card)] border border-line bg-white">
          {items(c).map((it, i) => {
            const I = TRUST_ICONS[i % TRUST_ICONS.length];
            return (
              <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-4 p-5 sm:p-6">
                <span className={`grid h-10 w-10 place-items-center rounded-full ${TONES[i % TONES.length]}`}><I className="h-5 w-5" aria-hidden /></span>
                <div>
                  <h3 className="font-semibold">{it.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{it.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Services({ c, services, rateHints }: { c: C; services: Row[]; rateHints: Record<string, number> }) {
  const ORDER = ['pet_sitter', 'dog_walker', 'vet'] as const;
  const FALLBACK_CAT = { pet_sitter: 'boarding', dog_walker: 'walking', vet: 'vet' } as const;
  const lines = (v: string | undefined) => String(v ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
  const tabs: Tab[] = items(c).slice(0, 3).map((it, n) => {
    const type = ORDER[n];
    const rates = rateHints[type] > 0 ? [Number(rateHints[type])] : [];
    const base = services.filter((x) => x.category === FALLBACK_CAT[type]).map((x) => Number(x.base_price_inr)).filter((x) => x > 0);
    const min = rates.length ? Math.min(...rates) : base.length ? Math.min(...base) : null;
    return { type, title: it.title || TYPE_META[type].plural, blurb: it.blurb ?? '', inclusions: lines(it.inclusions), vetting: lines(it.vetting), rate: min === null ? null : inr(min) };
  });
  const events = services.filter((x) => x.category === 'event' && x.event_starts_at && new Date(x.event_starts_at) > new Date());
  return (
    <section id="services" className="container-page section scroll-mt-20">
      <div className="max-w-2xl">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className={H2}>{s(c, 'title')}</h2>
      </div>
      {tabs.length > 0 && <ServiceTabs tabs={tabs} />}
      {events.length > 0 && (
        <div className="mt-14">
          <p className="eyebrow">Coming up</p>
          <div className="mt-4 divide-y divide-line border-y border-line">
            {events.map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-4 py-4">
                <div><p className="font-semibold">{e.title}</p><p className="text-sm text-slate-600">{e.city} · {fmtDateTime(e.event_starts_at)}</p></div>
                <p className="whitespace-nowrap font-semibold">{inr(e.base_price_inr)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function MatcherSection({ c, waHref }: { c: C; waHref: string }) {
  return <Matcher waHref={waHref} eyebrow={s(c, 'eyebrow')} title={s(c, 'title')} subtitle={s(c, 'subtitle')} />;
}

export function How({ c }: { c: C }) {
  const list = items(c);
  return (
    <section id="how" className="container-page section scroll-mt-20">
      <div className="max-w-2xl">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className={H2}>{s(c, 'title')}</h2>
      </div>
      <ol className={`mt-12 grid gap-4 sm:grid-cols-2 ${list.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {list.map((it, i) => (
          <li key={i} className="card p-6">
            <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold tabular-nums ${TONES[i % TONES.length]}`}>{i + 1}</span>
            <h3 className="mt-3 font-semibold">{it.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Rescues({ c, rescues }: { c: C; rescues: Row[] }) {
  const steps = [
    ['A rescuer or partner NGO contacts Petixa', 'They tell us about an animal that needs a safe place for a few days.'],
    ['We place the animal with a verified foster', 'Matched by neighbourhood, space and the animal’s needs.'],
    ['The animal goes back, or stays', 'It returns to the NGO when ready. If you get attached, you can adopt.'],
  ];
  return (
    <section className="mx-3 overflow-hidden rounded-[2.25rem] bg-accent text-white sm:mx-6">
      <div className="container-page section grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <Eyebrow light>{s(c, 'eyebrow')}</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{s(c, 'title')}</h2>
          <p className="mt-4 text-white/70">{s(c, 'subtitle')}</p>
          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4">
                <span className="text-sm font-medium tabular-nums text-white/50">{String(i + 1).padStart(2, '0')}</span>
                <div><p className="font-medium">{t}</p><p className="mt-0.5 text-sm text-white/60">{d}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/aasra-ghar/apply" className="btn-primary btn-lg"><Heart className="h-4 w-4" />Join as a foster home</Link>
            {s(c, 'cta_text') && <Link href="/aasra-ghar" className="btn btn-lg border border-white/25 text-white hover:border-white">{s(c, 'cta_text')}</Link>}
          </div>
        </div>
        <div>
          <p className="eyebrow !bg-white/10 !text-white/70">Waiting for a safe place</p>
          {rescues.length === 0 ? (
            <p className="mt-4 border-y border-white/10 py-8 text-sm text-white/60">No animals are listed right now. Partner NGOs can reach us any time through the Aasra Ghar page.</p>
          ) : (
            <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {rescues.map((r) => (
                <li key={r.id}>
                  <Link href={`/aasra-ghar/${r.id}`} className="group block py-5 transition-colors duration-150 hover:bg-white/[0.04] md:px-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold">{r.animal_name}</p>
                        <p className="text-sm text-white/60">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p>
                      </div>
                      <StatusBadge status={r.foster_status} />
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/70">{r.story}</p>
                    <p className="mt-3 flex items-center gap-1 text-xs text-white/50"><MapPin className="h-3.5 w-3.5" />{r.city}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ c }: { c: C }) {
  const list = items(c).filter((i) => i.quote).map((i) => ({ quote: i.quote, name: i.name, role: i.role }));
  return (
    <section className="soft-band mx-3 sm:mx-6">
      <div className="container-page section">
        <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
        <h2 className={H2}>{s(c, 'title')}</h2>
        {list.length ? (
          <TestimonialCarousel items={list} />
        ) : (
          <div className="card mt-8 grid items-center gap-6 p-8 md:grid-cols-[auto_1fr_auto]">
            <span className="grid h-12 w-12 place-items-center rounded-[var(--r-input)] border border-gray-200 bg-surface"><Heart className="h-5 w-5 text-brand" aria-hidden /></span>
            <div>
              <p className="text-lg font-semibold tracking-tight">Stories from the first families will appear here</p>
              <p className="mt-1 text-sm text-slate-600">We only publish words from real pet parents and rescuers, after a completed visit or placement.</p>
            </div>
            <Link href={FIND_HREF} className="btn-primary">{FIND_LABEL} <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function Faq({ c }: { c: C }) {
  const list = items(c).filter((i) => i.q).map((i) => ({ q: i.q, a: i.a ?? '' }));
  if (!list.length) return null;
  return (
    <section id="faq" className="container-page section scroll-mt-20">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <div>
          <Eyebrow>{s(c, 'eyebrow')}</Eyebrow>
          <h2 className={H2}>{s(c, 'title')}</h2>
        </div>
        <FaqAccordion items={list} />
      </div>
    </section>
  );
}

export function Cta({ c }: { c: C }) {
  return (
    <section className="container-page pb-4">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[var(--r-card)] bg-brand-soft px-6 py-10 sm:flex-row sm:items-center sm:px-10">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s(c, 'title')}</h2>
          <p className="mt-2 text-slate-600">{s(c, 'text')}</p>
        </div>
        {s(c, 'button_text') && <Link href={s(c, 'button_href') || '/signup'} className="btn-primary btn-lg shrink-0">{s(c, 'button_text')} <ArrowRight className="h-4 w-4" /></Link>}
      </div>
    </section>
  );
}
