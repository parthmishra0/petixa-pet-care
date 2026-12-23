'use client';
import Link from 'next/link';
import { useState } from 'react';

const PICKS = [
  { key: 'walk', label: 'Dog walking', color: '#0E7468', text: 'Daily, weekday or one-off walks from your door. One dog at a time, always on a leash.', cta: 'See dog walking', href: '/bengaluru/dog-walking' },
  { key: 'sit', label: 'Pet sitting', color: '#0060A6', text: 'Drop-in visits or overnight stays at your place, so your pet keeps their own bed and routine.', cta: 'See pet sitting', href: '/bengaluru/pet-sitting' },
  { key: 'vet', label: 'Vet at home', color: '#7B3A93', text: 'Vaccinations, check-ups and follow-ups at home. Good for nervous pets and seniors.', cta: 'See home vet visits', href: '/bengaluru/home-vet-visit' },
  { key: 'aasra', label: 'Foster a rescue', color: '#1C7F3E', text: 'Give a rescued dog or cat a safe corner for a few days through Aasra Ghar, our foster network.', cta: 'See Aasra Ghar', href: '/aasra-ghar' },
] as const;

/** Opening scene: pick what your pet needs, next to the log-in card with the logo. */
export default function HeroStage({ logo, prices, children }: { logo: React.ReactNode; prices: Record<string, string | null>; children: React.ReactNode }) {
  const [n, setN] = useState(0);
  const p = PICKS[n];
  const price = prices[p.href.split('/').pop() ?? ''];
  return (
    <section id="welcome" className="relative isolate overflow-hidden bg-logo text-white">
      <div className="container-page grid gap-x-12 gap-y-7 pb-10 pt-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:pb-16 lg:pt-8">
        <div className="self-center">
          <h1 className="max-w-[12ch] text-[clamp(2.9rem,6vw,5.3rem)] leading-[.94]">We meet them first. Then your pet does.</h1>
          <p className="mt-5 max-w-[34rem] text-[1.2rem] font-bold leading-snug sm:text-2xl sm:font-medium">Dog walkers, pet sitters and vets near your home. Every one is ID-checked, interviewed and trained by the Petixa team.</p>

          <fieldset className="mt-6">
            <legend className="text-[1.2rem] font-bold">What does your pet need?</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {PICKS.map((x, i) => (
                <label key={x.key} className="cursor-pointer">
                  <input type="radio" name="need" className="peer sr-only" checked={n === i} onChange={() => setN(i)} />
                  <span style={{ ['--pick' as string]: x.color }} className="flex min-h-12 items-center rounded-full border-2 border-white px-4 text-[1.2rem] font-bold transition-colors sm:px-5 duration-150 hover:bg-white/15 peer-checked:bg-white peer-checked:text-[var(--pick)] peer-focus-visible:ring-4 peer-focus-visible:ring-white/60">{x.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 max-w-[38rem] rounded-3xl p-5 transition-colors duration-500" style={{ backgroundColor: p.color }}>
            <p aria-live="polite" className="min-h-[2.75em] text-lg leading-snug">{p.text}{price && <strong className="block text-2xl">{price}</strong>}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={p.href} prefetch={false} className="btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white">{p.cta}</Link>
              <Link href="/signup" className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white">Create an account</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[25rem] lg:mr-0">
          <div className="rounded-[1.75rem] bg-white p-6 text-ink sm:p-7">
            <div className="mx-auto mb-5 hidden w-36 sm:block">{logo}</div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
