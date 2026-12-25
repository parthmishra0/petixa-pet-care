import Link from 'next/link';
import { Home as HomeIcon, Footprints, Stethoscope, HeartHandshake, ShoppingBag, ArrowRight } from 'lucide-react';
import { TILES, type TileKey } from '@/lib/swipe';
import LogoArt from '@/components/LogoArt';
import { BOOKINGS_OPEN } from '@/lib/launch';
import Fireworks from '@/components/season/Fireworks';
import PartyDog from '@/components/season/PartyDog';
import GameBanner from '@/components/GameBanner';

const ICONS: Record<TileKey, typeof HomeIcon> = { 'pet-sitting': HomeIcon, 'dog-walking': Footprints, 'on-call-vet': Stethoscope, 'aasra-ghar': HeartHandshake, shop: ShoppingBag };

/** The first thing on the home screen: a greeting and the service tiles. */
export default function ServiceTiles({ name }: { name?: string | null }) {
  return (
    <>
      <section className="night">
        <Fireworks />
        <div className="container-page flex items-end justify-between gap-4 pt-7 sm:pt-10">
          <div className="pb-16 sm:pb-28">
            {name && <p className="text-xl font-bold sm:text-2xl">Hi {name}</p>}
            <h1 className="mt-2 max-w-[14ch] text-[clamp(2.6rem,6vw,5rem)] leading-none">What does your pet need today?</h1>
          </div>
          <PartyDog className="mb-10 hidden w-48 shrink-0 sm:mb-14 sm:block lg:w-56" after={<LogoArt tile className="mb-20 hidden w-40 shrink-0 sm:block lg:mb-24 lg:w-48" />} />
        </div>
      </section>
      <div className="container-page relative -mt-10 pb-12 sm:-mt-14">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TILES.map((t) => {
            const Icon = ICONS[t.key];
            return (
              <li key={t.key}>
                <Link href={t.href} className="group flex h-full min-h-44 flex-col justify-between gap-6 rounded-3xl border-2 border-line bg-white p-5 transition-colors hover:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:min-h-52 sm:p-6">
                  <span className="flex items-start justify-between"><Icon className="h-10 w-10 text-brand" aria-hidden /><ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden /></span>
                  <span>
                    <span className="block font-display text-[1.7rem] leading-none sm:text-4xl">{t.title}</span>
                    <span className="mt-2 block leading-snug text-muted">{t.blurb}</span>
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
