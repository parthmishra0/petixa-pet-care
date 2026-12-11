import Link from 'next/link';
import { Home as HomeIcon, Footprints, HeartHandshake, ShoppingBag, Stethoscope, ArrowRight, ShieldCheck, Hand } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';

const ICON: Record<TileKey, typeof HomeIcon> = {
  'pet-sitting': HomeIcon,
  'dog-walking': Footprints,
  'on-call-vet': Stethoscope,
  'aasra-ghar': HeartHandshake,
  shop: ShoppingBag,
};

/* Bento layout: the first tile is the dark feature card, the last one runs full width. */
const LAYOUT: Record<number, string> = {
  0: 'col-span-2 lg:row-span-2',
  1: 'col-span-1',
  2: 'col-span-1',
  3: 'col-span-2',
};
const TRUST: Partial<Record<TileKey, string>> = {
  'pet-sitting': 'Vetted partners',
  'dog-walking': 'Vetted partners',
};

/** The first thing on the home screen: four tiles in a bento grid. */
export default function ServiceTiles({ name }: { name?: string | null }) {
  return (
    <section className="container-page py-6 sm:py-10">
      <p className="eyebrow">{name ? `Hi ${name}` : 'Petixa Pet Care'}</p>
      <h1 className="mt-1.5 max-w-xl font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-5xl">
        What does your pet need <span className="text-brand">today?</span>
      </h1>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
        {TILES.map((t, i) => {
          const Icon = ICON[t.key];
          const dark = i === 0;
          const wide = i === 3;
          const trust = TRUST[t.key];
          return (
            <li key={t.key} className={LAYOUT[i] ?? 'col-span-1'}>
              <Link
                href={t.href}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-4 transition-all duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 active:scale-[0.97] motion-safe:hover:-translate-y-0.5 sm:p-6 ${
                  dark
                    ? 'min-h-[11.5rem] bg-charcoal text-white shadow-lift sm:min-h-[13rem] lg:min-h-full'
                    : `border border-line bg-white shadow-card hover:shadow-lift ${wide ? 'min-h-[7.5rem]' : 'min-h-[10.5rem]'}`
                }`}
              >
                {/* Corner accent */}
                <span aria-hidden className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full ${dark ? 'bg-brand/25 blur-2xl' : 'bg-brand-soft'}`} />

                <span className="relative flex items-start justify-between gap-3">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl sm:h-14 sm:w-14 ${dark ? 'bg-brand text-white' : 'bg-brand-soft text-brand'}`}>
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} aria-hidden />
                  </span>
                  {trust && (
                    <span className={`pill ${dark ? 'bg-white/10 text-white' : 'hidden bg-success-soft text-success-ink lg:inline-flex'}`}>
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />{trust}
                    </span>
                  )}
                </span>

                <span className="relative mt-4 flex items-end justify-between gap-3">
                  <span className="min-w-0">
                    <span className={`block font-display font-bold leading-tight tracking-[-0.02em] ${dark ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'}`}>{t.title}</span>
                    <span className={`mt-1 block text-[13px] leading-snug sm:text-sm ${dark ? 'text-white/70' : 'text-slate-500'}`}>{t.blurb}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-active:scale-90 ${dark ? 'bg-white text-charcoal' : 'bg-charcoal text-white'} ${!dark && !wide ? 'hidden min-[400px]:grid' : 'grid'}`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 pr-2 shadow-card">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Hand className="h-5 w-5" aria-hidden /></span>
        <p className="min-w-0 flex-1 text-[13px] leading-snug text-slate-600 sm:text-sm">Pick a service, then swipe right on partners you like.</p>
        <Link href="/find/dog-walking?demo=1" className="btn-dark btn-sm shrink-0 rounded-full">See how</Link>
      </div>
    </section>
  );
}
