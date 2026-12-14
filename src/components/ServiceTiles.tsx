import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, ShoppingBag, ArrowRight, Sparkles, PawPrint } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';
import { TrailLayer, WagTail, CatTail, Paw } from '@/components/art';
import { BOOKINGS_OPEN } from '@/lib/launch';
import GameBanner from '@/components/GameBanner';

const ICON: Record<TileKey, typeof HomeIcon> = {
  'pet-sitting': HomeIcon,
  'dog-walking': Footprints,
  'on-call-vet': Stethoscope,
  'aasra-ghar': HeartHandshake,
  shop: ShoppingBag,
};

/** The first thing on the home screen: four big tiles. */
export default function ServiceTiles({ name }: { name?: string | null }) {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-brand-soft/70 to-transparent">
      <TrailLayer className="-right-16 top-6 w-[22rem] sm:right-4 sm:w-[30rem]" n={7} amp={16} height={70} width={420} tone="text-brand/15" />
      <div className="container-page relative py-8 sm:py-12">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-brand"><PawPrint className="h-4 w-4" aria-hidden />{name ? `Hi ${name}` : 'Petixa Pet Care'}</p>
        <h1 className="mt-1 max-w-xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">What does your pet need <span className="bg-gradient-to-r from-[#FF6F5E] to-brand bg-clip-text text-transparent">today?</span></h1>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TILES.map((t) => {
            const Icon = ICON[t.key];
            return (
              <li key={t.key} className="relative">
                {t.key === 'dog-walking' && <WagTail className="absolute -right-2 -top-9 h-14 w-auto" />}
                {t.key === 'pet-sitting' && <CatTail className="absolute -top-12 left-6 h-16 w-auto" tone="text-sit" />}
                <Link href={t.href} className={`press group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 shadow-[0_10px_28px_-16px_rgba(29,25,21,.45)] transition-transform duration-150 hover:-translate-y-0.5 sm:aspect-square sm:p-6 ${t.tile}`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="art pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rotate-[-24deg] opacity-[0.12]" fill="currentColor"><Paw kind={t.key === 'pet-sitting' ? 'cat' : 'dog'} x={12} y={12} size={24} /></svg>
                  <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-white shadow-sm sm:h-20 sm:w-20">
                    <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="relative">
                    <span className="flex items-center justify-between gap-2 font-display text-xl font-bold leading-tight sm:text-2xl">
                      {t.title}
                      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-ink/70 sm:text-sm">{t.blurb}</span>
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="col-span-2 lg:col-span-4"><GameBanner /></li>
        </ul>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted">
          <Sparkles className="h-4 w-4 text-brand" aria-hidden />
          {BOOKINGS_OPEN ? (
            <>Pick a service, then swipe right on partners you like.<Link href="/find/dog-walking?demo=1" className="font-semibold text-brand">See how</Link></>
          ) : (
            <>Pick a service and tell us what your pet needs. The Petixa team will reach out to you.</>
          )}
        </p>
      </div>
    </section>
  );
}
