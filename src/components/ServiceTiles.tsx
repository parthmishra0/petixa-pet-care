import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, ShoppingBag, ArrowRight, Sparkles, PawPrint } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';
import { TrailLayer, WagTail, CatTail, Paw } from '@/components/art';
import { BOOKINGS_OPEN } from '@/lib/launch';
import GameBanner from '@/components/GameBanner';
import Words from '@/components/Words';
import Tilt from '@/components/Tilt';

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
    <section className="relative overflow-x-clip">
      <TrailLayer className="-right-16 top-6 w-[22rem] sm:right-4 sm:w-[30rem]" n={7} amp={16} height={70} width={420} tone="text-brand/15" />
      <div className="container-page relative py-8 sm:py-12">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-brand"><PawPrint className="h-4 w-4" aria-hidden />{name ? `Hi ${name}` : 'Petixa Pet Care'}</p>
        <h1 className="display mt-2 max-w-[13ch] text-5xl sm:text-7xl"><Words text="What does your pet need today?" /></h1>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TILES.map((t) => {
            const Icon = ICON[t.key];
            return (
              <li key={t.key} className="relative">
                {t.key === 'dog-walking' && <WagTail className="absolute -right-2 -top-9 h-14 w-auto" />}
                {t.key === 'pet-sitting' && <CatTail className="absolute -top-12 left-6 h-16 w-auto" tone="text-sit" />}
                <Tilt className="h-full rounded-[1.5rem]">
                <Link href={t.href} className={`tile-lift group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.5rem] p-4 ring-1 ring-inset ring-black/5 transition-[box-shadow] duration-200 hover:ring-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:aspect-square sm:p-6 ${t.tile}`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="art pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rotate-[-24deg] opacity-[0.12]" fill="currentColor"><Paw kind={t.key === 'pet-sitting' ? 'cat' : 'dog'} x={12} y={12} size={24} /></svg>
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white sm:h-16 sm:w-16">
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="relative">
                    <span className="display-sm flex items-center justify-between gap-2 text-2xl sm:text-3xl">
                      {t.title}
                      <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-ink/70 sm:text-sm">{t.blurb}</span>
                  </span>
                  <span aria-hidden className="tilt-glare" />
                </Link>
                </Tilt>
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
