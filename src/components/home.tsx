import Link from 'next/link';
import { BOOKINGS_OPEN, FIND_HREF, FIND_LABEL, FOSTER_HOMES_SHOWN } from '@/lib/launch';
import {
  ShieldCheck, UserCheck, HeartHandshake, ArrowRight, FileText, IdCard, MessagesSquare, Camera, GraduationCap, Handshake, Footprints, Stethoscope, DoorOpen,
  PawPrint, MapPin, CheckCircle2,
} from 'lucide-react';
import Photo from '@/components/Photo';
import { PawTrail, Paw, LeashIcon, VetPawIcon, PhotoPawIcon, HomeHeartIcon, TrailLayer, DogSilhouette } from '@/components/art';
import Calculator from '@/components/Calculator';
import CountUp from '@/components/CountUp';
import type { Row } from '@/lib/utils';
import { getSection } from '@/lib/content';
import type { PublicStats } from '@/lib/stats';

const H2 = 'mt-3 text-3xl font-semibold tracking-tight sm:text-4xl';

export function SectionHead({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={H2}>{title}</h2>
      {text && <p className="mt-4 text-slate-600">{text}</p>}
    </div>
  );
}

/* ---------- Hero visual ---------- */
function FloatCard({ className = '', children, href, delay = 0 }: { className?: string; children: React.ReactNode; href?: string; delay?: number }) {
  const cls = `float-in rounded-[var(--r-card)] border border-line bg-white p-3.5 shadow-[0_8px_30px_rgb(29,25,21,0.08)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md ${className}`;
  const style = { animationDelay: `${delay}ms` };
  return href ? <Link href={href} className={`block ${cls}`} style={style}>{children}</Link> : <div className={cls} style={style}>{children}</div>;
}

export function HeroVisual({ image, alt, sample, stats }: { image: string; alt: string; sample: React.ReactNode; stats: PublicStats }) {
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-3 hidden rounded-[calc(var(--r-card)+0.5rem)] bg-gradient-to-br from-sit-soft via-walk-soft to-aasra-soft lg:block" />
      <div className="relative">
        {image ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-card)] border border-gray-100 bg-surface shadow-[0_8px_30px_rgb(0,0,0,0.05)]"><Photo src={image} alt={alt} sizes="(min-width: 1024px) 45vw, 100vw" priority /></div>
        ) : (
          <div className="lg:py-24">{sample}</div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:contents">
        <FloatCard href={FIND_HREF} delay={150} className="lg:absolute lg:-left-6 lg:top-0 lg:w-64">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full tone-brand"><MapPin className="h-4 w-4" /></span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Care partners near your home</p>
              <p className="flex items-center gap-1 text-xs text-slate-600"><CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" />Vetted, interviewed, trained</p>
            </div>
          </div>
        </FloatCard>

        <FloatCard href="/aasra-ghar" delay={300} className="!border-aasra/15 !bg-aasra-soft lg:absolute lg:-bottom-4 lg:-right-4 lg:w-60">
          <p className="eyebrow !text-aasra">Aasra Ghar</p>
          <p className="mt-1 text-sm font-semibold">{stats.fosters > 0 ? `${stats.fosters} verified foster ${stats.fosters > 1 ? 'homes' : 'home'}` : 'Foster homes opening soon'}</p>
          <p className="mt-0.5 text-xs text-slate-600">{stats.fosters > 0 ? 'Temporary safe space for rescued dogs and cats.' : 'Join the neighbourhood foster network.'}</p>
        </FloatCard>

        <FloatCard delay={450} className="flex items-center gap-2.5 !rounded-full !py-2.5 sm:col-span-2 lg:absolute lg:bottom-2 lg:left-10 lg:w-auto lg:!p-0 lg:!px-4 lg:!py-2.5">
          <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" /></span>
          <span className="text-sm font-medium">{stats.handlers > 0 ? `${stats.handlers} approved ${stats.handlers > 1 ? 'partners' : 'partner'}` : 'Partner interviews open'}</span>
        </FloatCard>
      </div>
    </div>
  );
}

/* ---------- NGO strip ---------- */
export function NgoStrip() {
  return (
    <section className="relative overflow-x-clip border-y border-gray-100 bg-blush" aria-label="Rescue partners">
      <TrailLayer className="-right-6 -top-2 hidden w-[22rem] md:block" n={7} amp={10} height={60} width={360} size={16} tone="text-brand/20" />
      <div className="container-page relative flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-slate-700 md:text-base">Working with local rescuers and NGOs across neighbourhoods to give rescued dogs and cats a safe place to stay.</p>
        <Link href="/contact?topic=rescue" className="inline-flex items-center gap-1 text-sm font-medium text-ink underline-offset-4 hover:underline">Rescuer or NGO? Partner with us <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

/* ---------- Vetting roadmap ---------- */
const ROAD_ICONS = [FileText, IdCard, MessagesSquare, GraduationCap];
/** Dashed walk route with a stop above each vetting step and paw prints between them. */
function WalkRoute() {
  const stops = [125, 375, 625, 875];
  const y = (x: number) => 34 + 14 * Math.sin((x / 1000) * Math.PI * 3);
  const d = Array.from({ length: 41 }, (_, i) => { const x = i * 25; return `${i ? 'L' : 'M'}${x} ${y(x).toFixed(1)}`; }).join(' ');
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 1000 60" className="art mt-10 hidden h-12 w-full text-sage md:block">
      <path d={d} fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="2.4" strokeDasharray="2 9" strokeLinecap="round" />
      {stops.map((x) => <circle key={x} cx={x} cy={y(x)} r="6" fill="rgb(var(--brand))" />)}
      <g fill="currentColor" fillOpacity=".55">{[250, 500, 750].map((x, k) => <Paw key={x} kind={k % 2 ? 'cat' : 'dog'} x={x} y={y(x) - 2} size={22} rot={90} i={k} />)}</g>
    </svg>
  );
}

export function VettingRoadmap({ c }: { c: Record<string, unknown> }) {
  const items = ((c.items as Array<Record<string, string>> | undefined) ?? []).filter((i) => i.title).slice(0, 4);
  if (!items.length) return null;
  return (
    <section className="container-page section">
      <SectionHead eyebrow={String(c.eyebrow ?? '')} title={String(c.title ?? '')} text={String(c.text ?? '')} />
      <WalkRoute />
      <ol className="relative mt-3 grid gap-5 md:mt-3 md:grid-cols-4">
        {items.map((s, i) => {
          const Icon = ROAD_ICONS[i % 4];
          return (
            <li key={i} className="card lift relative p-5">
              <div className="flex items-center gap-3">
                <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-semibold tabular-nums text-white">{String(i + 1).padStart(2, '0')}</span>
                <Icon className="h-5 w-5 text-slate-500" aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ---------- Commitments ---------- */
const GUAR = [
  { icon: LeashIcon, title: 'Leash-safe walks', text: 'Every walker commits in writing to never walk dogs off-leash in public.' },
  { icon: VetPawIcon, title: 'Emergency vet plan', text: 'Partners must name the nearest emergency vet and a backup if they are unavailable.' },
  { icon: PhotoPawIcon, title: 'Photo and video updates', text: 'Regular WhatsApp updates during the visit, not just a message at the end.' },
  { icon: HomeHeartIcon, title: 'No-cage stays', text: 'Boarding happens in a home, with your pet out and around people.' },
];
export function Guarantees() {
  return (
    <section className="border-y border-gray-100 bg-surface">
      <div className="container-page section">
        <SectionHead eyebrow="What every partner commits to" title="Standards we hold every partner to" center />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUAR.map((g) => (
            <div key={g.title} className="card lift p-6">
              <span className="grid h-11 w-11 place-items-center rounded-[var(--r-input)] border border-gray-200 bg-surface"><g.icon className="h-5 w-5 text-brand" /></span>
              <h3 className="mt-5 text-base font-semibold tracking-tight">{g.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{g.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Impact ---------- */
export function Impact({ stats }: { stats: PublicStats }) {
  const tiles = [
    { v: stats.handlers, l: 'Approved partners', icon: ShieldCheck },
    { v: Math.max(stats.fosters, FOSTER_HOMES_SHOWN), l: 'Verified foster homes', icon: HeartHandshake },
    { v: stats.visits, l: 'Visits completed', icon: PawPrint },
  ].filter((t) => t.v > 0);
  if (!tiles.length) return null;
  const cols = tiles.length === 1 ? 'max-w-xs grid-cols-1' : tiles.length === 2 ? 'max-w-2xl grid-cols-2' : 'grid-cols-2 lg:grid-cols-3';
  return (
    <section className="container-page section">
      <SectionHead eyebrow="Where we are today" title="Real numbers, updated as we grow" />
      <dl className={`mt-10 grid gap-px overflow-hidden rounded-[var(--r-card)] border border-gray-100 bg-gray-100 ${cols}`}>
        {tiles.map((t) => (
          <div key={t.l} className="bg-white p-6 sm:p-8">
            <t.icon className="h-5 w-5 text-slate-400" aria-hidden />
            <dd className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl"><CountUp value={t.v} /></dd>
            <dt className="mt-1 text-sm text-slate-600">{t.l}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Calculator section ---------- */
export function CalculatorSection({ rateHints, waHref }: { rateHints: Record<string, number>; waHref: string }) {
  return (
    <section className="container-page section">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div>
          <p className="eyebrow">Plan your budget</p>
          <h2 className={H2}>See what care costs before you ask</h2>
          <p className="mt-4 text-slate-600">Rates come from partners who have passed our interview. Pick a service and the number of visits.</p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-600"><UserCheck className="h-4 w-4" />Price confirmed with you before any booking.</p>
        </div>
        <Calculator rateHints={rateHints} waHref={waHref} />
      </div>
    </section>
  );
}

/* ---------- Meet-and-greet (editable in Admin > Pages > Footer and meet-and-greet) ---------- */
export async function MeetGreet({ variant = 'full' }: { variant?: 'full' | 'compact' }) {
  const sec = await getSection('global', 'meetgreet');
  if (!sec || !sec.enabled) return null;
  const c = sec.content;
  const list = ((c.items ?? []) as Array<Record<string, string>>).filter((i) => i.title);
  if (!list.length) return null;
  if (variant === 'compact') {
    return (
      <section className="rounded-[var(--r-card)] border border-gray-100 bg-surface p-5" aria-label="How booking works">
        <p className="flex items-center gap-2 text-sm font-semibold"><Handshake className="h-4 w-4 text-brand" aria-hidden />{String(c.eyebrow ?? 'Compatibility guarantee')}</p>
        <ol className="mt-3 space-y-3">
          {list.map((it, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full border border-gray-300 bg-white text-[11px] font-semibold tabular-nums">{i + 1}</span>
              <span><span className="font-semibold">{it.title}.</span> <span className="text-slate-600">{it.text}</span></span>
            </li>
          ))}
        </ol>
      </section>
    );
  }
  return (
    <section className="border-y border-gray-100 bg-surface">
      <div className="container-page section">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="eyebrow">{String(c.eyebrow ?? '')}</p>
            <h2 className={H2}>{String(c.title ?? '')}</h2>
            {c.subtitle && <p className="mt-4 text-slate-600">{String(c.subtitle)}</p>}
            <Link href={FIND_HREF} className="btn-primary mt-6">{BOOKINGS_OPEN ? 'Find a partner near you' : FIND_LABEL} <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {list.map((it, i) => (
              <li key={i} className="card lift p-5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-semibold tabular-nums text-white">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{it.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
