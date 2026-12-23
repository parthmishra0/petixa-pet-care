import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, ShoppingBag, ArrowRight } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';
import Pagri from '@/components/pagri/Pagri';
import { BOOKINGS_OPEN } from '@/lib/launch';
import GameBanner from '@/components/GameBanner';

const LOOK: Record<TileKey, { Icon: typeof HomeIcon; color: string }> = {
  'pet-sitting': { Icon: HomeIcon, color: '#0060A6' },
  'dog-walking': { Icon: Footprints, color: '#0E7468' },
  'on-call-vet': { Icon: Stethoscope, color: '#CF2B1A' },
  'aasra-ghar': { Icon: HeartHandshake, color: '#197037' },
  shop: { Icon: ShoppingBag, color: '#7B3A93' },
};

/** The first thing on the home screen: the Petixa dog peeks over the service tiles. */
export default function ServiceTiles({ name }: { name?: string | null }) {
  return (
    <>
      <section className="overflow-hidden bg-logo text-white">
        <div className="container-page flex items-end justify-between gap-4 pt-7 sm:pt-10">
          <div className="pb-16 sm:pb-28">
            {name && <p className="text-xl font-bold sm:text-2xl">Hi {name}</p>}
            <h1 className="mt-2 max-w-[11ch] text-[clamp(2.3rem,6.4vw,5.2rem)] leading-[.95]">What does your pet need today?</h1>
          </div>
          <Pagri color="#4A0E14" className="-mb-10 w-32 shrink-0 sm:-mb-8 sm:w-64 lg:w-80" />
        </div>
      </section>
      <div className="container-page relative -mt-10 pb-12 sm:-mt-14">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TILES.map((t) => {
            const { Icon, color } = LOOK[t.key];
            return (
              <li key={t.key}>
                <Link href={t.href} style={{ backgroundColor: color }} className="group flex h-full min-h-44 flex-col justify-between gap-6 rounded-[1.75rem] p-5 text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-ink focus-visible:ring-offset-2 sm:min-h-60 sm:p-6">
                  <span className="flex items-start justify-between"><Icon className="h-10 w-10 sm:h-12 sm:w-12" aria-hidden /><ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  <span>
                    <span className="block font-display text-2xl font-extrabold leading-none [font-stretch:108%] sm:text-3xl">{t.title}</span>
                    <span className="mt-2 block leading-snug">{t.blurb}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mb-8 mt-6 text-lg text-muted">
          {BOOKINGS_OPEN ? (
            <>Pick a service, then swipe right on partners you like. <Link href="/find/dog-walking?demo=1" className="font-semibold text-brand underline underline-offset-4">See how</Link></>
          ) : (
            <>Pick a service and tell us what your pet needs. The Petixa team will reach out to you.</>
          )}
        </p>
        <GameBanner />
      </div>
    </>
  );
}
