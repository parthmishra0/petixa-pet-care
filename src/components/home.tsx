import Link from 'next/link';
import {
  ShieldCheck, UserCheck, HeartHandshake, ArrowRight, FileText, IdCard, MessagesSquare, Camera, GraduationCap, Handshake, Footprints, Stethoscope, DoorOpen,
  PawPrint, MapPin, CheckCircle2,
} from 'lucide-react';
import Photo from '@/components/Photo';
import Calculator from '@/components/Calculator';
import CountUp from '@/components/CountUp';
import { TYPE_META, type ProviderType } from '@/lib/providers';
import { CITIES, type Row } from '@/lib/utils';
import { getSection } from '@/lib/content';
import type { PublicStats } from '@/lib/stats';

const H2 = 'mt-3 text-3xl font-semibold tracking-tight sm:text-4xl';
const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');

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
  const cls = `float-in rounded-[var(--r-card)] border border-gray-100 bg-white p-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-md ${className}`;
  const style = { animationDelay: `${delay}ms` };
  return href ? <Link href={href} className={`block ${cls}`} style={style}>{children}</Link> : <div className={cls} style={style}>{children}</div>;
}

export function HeroVisual({ image, alt, sample, featured, stats }: { image: string; alt: string; sample: React.ReactNode; featured: Row | null; stats: PublicStats }) {
  const f = featured as (Row & { full_name: string; provider_type: ProviderType; city: string; area: string; slug: string }) | null;
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-3 hidden rounded-[0.75rem] border border-gray-100 bg-surface lg:block" />
      <div className="relative">
        {image ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--r-card)] border border-gray-100 bg-surface shadow-[0_8px_30px_rgb(0,0,0,0.05)]"><Photo src={image} alt={alt} sizes="(min-width: 1024px) 45vw, 100vw" priority /></div>
        ) : (
          <div className="lg:py-20">{sample}</div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:contents">
        <FloatCard href={f ? `/providers/${f.slug}` : '/providers/apply'} delay={150} className="lg:absolute lg:-left-6 lg:top-0 lg:w-64">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-200 bg-surface text-sm font-semibold">{f ? initials(f.full_name) : <PawPrint className="h-4 w-4" />}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{f ? f.full_name : 'Handlers being interviewed'}</p>
              <p className="flex items-center gap-1 text-xs text-slate-600"><CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand" />{f ? `Verified ${TYPE_META[f.provider_type].label.toLowerCase()}` : 'Apply to be one of the first'}</p>
            </div>
          </div>
          {f && <p className="mt-2.5 flex items-center gap-1 border-t border-gray-100 pt-2.5 text-xs text-slate-600"><MapPin className="h-3.5 w-3.5" />{f.area}, {f.city}</p>}
        </FloatCard>

        <FloatCard href="/aasra-ghar" delay={300} className="lg:absolute lg:-right-4 lg:bottom-24 lg:w-64">
          <p className="eyebrow">Aasra Ghar</p>
          <p className="mt-1 text-sm font-semibold">{stats.fosters > 0 ? `${stats.fosters} verified foster ${stats.fosters > 1 ? 'homes' : 'home'}` : 'Foster homes opening soon'}</p>
          <p className="mt-0.5 text-xs text-slate-600">{stats.fosters > 0 ? 'Temporary safe space for rescued dogs and cats.' : 'Bengaluru, Bhilai and Raipur. Join the network.'}</p>
        </FloatCard>

        <FloatCard delay={450} className="flex items-center gap-2.5 !rounded-full !py-2.5 sm:col-span-2 lg:absolute lg:bottom-2 lg:left-10 lg:w-auto lg:!p-0 lg:!px-4 lg:!py-2.5">
          <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" /></span>
          <span className="text-sm font-medium">{stats.handlers > 0 ? `${stats.handlers} approved ${stats.handlers > 1 ? 'handlers' : 'handler'}` : 'Handler interviews open'}</span>
        </FloatCard>
      </div>
    </div>
  );
}

/* ---------- NGO strip ---------- */
export function NgoStrip() {
  return (
    <section className="border-y border-gray-100 bg-surface" aria-label="Rescue partners">
      <div className="container-page flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-slate-700 md:text-base">Working alongside independent rescuers and animal welfare groups across Bengaluru, Bhilai and Raipur.</p>
        <div className="flex flex-wrap items-center gap-2">
          {[...CITIES].map((c) => <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium"><MapPin className="h-3.5 w-3.5 text-brand" />{c}</span>)}
          <Link href="/contact?topic=rescue" className="inline-flex items-center gap-1 px-2 text-sm font-medium text-ink underline-offset-4 hover:underline">Rescuer or NGO? Partner with us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Vetting roadmap ---------- */
const ROAD = [
  { icon: FileText, title: 'Detailed screening application', text: 'Scenario questions on leash safety and emergencies, plus written safety commitments.' },
  { icon: IdCard, title: 'Manual team review', text: 'The Petixa team reads every form and verifies government ID before anyone moves forward.' },
  { icon: MessagesSquare, title: '1-on-1 screening interview', text: 'Every shortlisted handler is interviewed by a Petixa coordinator.' },
  { icon: GraduationCap, title: 'Mandatory Petixa handler training', text: 'Safe handling, leash control, pet behaviour and emergency response, before the profile goes live.' },
];
export function VettingRoadmap() {
  return (
    <section className="container-page section">
      <SectionHead eyebrow="How we vet" title="Four steps before a handler meets your pet" text="Petixa is not an open marketplace. Every handler is reviewed, interviewed and trained by us before a profile goes live." />
      <ol className="relative mt-12 grid gap-5 md:grid-cols-4">
        <div aria-hidden className="absolute left-0 right-0 top-[1.65rem] hidden h-px bg-gray-200 md:block" />
        {ROAD.map((s, i) => (
          <li key={s.title} className="card lift relative p-5">
            <div className="flex items-center gap-3">
              <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full bg-brand text-sm font-semibold tabular-nums text-white">{String(i + 1).padStart(2, '0')}</span>
              <s.icon className="h-5 w-5 text-slate-500" aria-hidden />
            </div>
            <h3 className="mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Commitments ---------- */
const GUAR = [
  { icon: Footprints, title: 'Leash-safe walks', text: 'Every walker commits in writing to never walk dogs off-leash in public.' },
  { icon: Stethoscope, title: 'Emergency vet plan', text: 'Handlers must name the nearest emergency vet and a backup if they are unavailable.' },
  { icon: Camera, title: 'Photo and video updates', text: 'Regular WhatsApp updates during the visit, not just a message at the end.' },
  { icon: DoorOpen, title: 'No-cage stays', text: 'Boarding happens in a home, with your pet out and around people.' },
];
export function Guarantees() {
  return (
    <section className="border-y border-gray-100 bg-surface">
      <div className="container-page section">
        <SectionHead eyebrow="What every handler commits to" title="Standards we hold every handler to" center />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUAR.map((g) => (
            <div key={g.title} className="card lift p-6">
              <span className="grid h-11 w-11 place-items-center rounded-[var(--r-input)] border border-gray-200 bg-surface"><g.icon className="h-5 w-5 text-brand" aria-hidden /></span>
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
    { v: stats.handlers, l: 'Approved handlers', icon: ShieldCheck },
    { v: stats.fosters, l: 'Verified foster homes', icon: HeartHandshake },
    { v: stats.visits, l: 'Visits completed', icon: PawPrint },
    { v: CITIES.length, l: 'Cities', icon: MapPin },
  ].filter((t) => t.v > 0);
  if (stats.handlers + stats.fosters + stats.visits === 0) return null;
  return (
    <section className="container-page section">
      <SectionHead eyebrow="Where we are today" title="Real numbers, updated as we grow" />
      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--r-card)] border border-gray-100 bg-gray-100 lg:grid-cols-4">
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
export function CalculatorSection({ providers, waHref }: { providers: Row[]; waHref: string }) {
  return (
    <section className="container-page section">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div>
          <p className="eyebrow">Plan your budget</p>
          <h2 className={H2}>See what care costs before you ask</h2>
          <p className="mt-4 text-slate-600">Rates come from handlers who have passed our interview. Pick a service and the number of visits.</p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-slate-600"><UserCheck className="h-4 w-4" />Price confirmed with you before any booking.</p>
        </div>
        <Calculator providers={providers as never} cities={[...CITIES]} waHref={waHref} />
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
            <Link href="/providers" className="btn-primary mt-6">Find a handler near you <ArrowRight className="h-4 w-4" /></Link>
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
