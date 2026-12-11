import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, ArrowRight, Sparkles } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';

const ICON: Record<TileKey, typeof HomeIcon> = {
  'pet-sitting': HomeIcon,
  'dog-walking': Footprints,
  'on-call-vet': Stethoscope,
  'aasra-ghar': HeartHandshake,
};

/** The first thing on the home screen: four big service tiles. */
export default function ServiceTiles({ name }: { name?: string | null }) {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-brand-soft/60 to-transparent">
      <div className="container-page py-8 sm:py-12">
        <p className="text-sm font-semibold text-brand">{name ? `Hi ${name}` : 'Petixa Pet Care'}</p>
        <h1 className="mt-1 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">What does your pet need today?</h1>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TILES.map((t) => {
            const Icon = ICON[t.key];
            return (
              <li key={t.key}>
                <Link href={t.href} className={`press group flex aspect-[4/5] flex-col justify-between rounded-[1.75rem] p-4 shadow-[0_10px_28px_-16px_rgba(29,25,21,.45)] transition-transform duration-150 hover:-translate-y-0.5 sm:aspect-square sm:p-6 ${t.tile}`}>
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm sm:h-20 sm:w-20">
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span>
                    <span className="flex items-center justify-between gap-2 font-display text-xl font-semibold leading-tight sm:text-2xl">
                      {t.title}
                      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-ink/70 sm:text-sm">{t.blurb}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted">
          <Sparkles className="h-4 w-4 text-brand" aria-hidden />
          Pick a service, then swipe right on partners you like.
          <Link href="/find/dog-walking?demo=1" className="font-semibold text-brand">See how</Link>
        </p>
      </div>
    </section>
  );
}
