'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, MapPin, ShieldCheck, HeartHandshake, Camera, Gamepad2 } from 'lucide-react';
import Photo from '@/components/Photo';
import type { Panel } from './ServicePanels';

export default function HeroStage({ panels, photo, photoAlt }: { panels: Panel[]; photo: string; photoAlt: string }) {
  const [service, setService] = useState(panels[0]?.slug ?? 'dog-walking');
  const selected = panels.find(p => p.slug === service);
  return (
    <section id="welcome" className="bg-[#FFF8F3]">
      <div className="container-page grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-16">
        <div className="min-w-0">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-walk"><MapPin className="h-4 w-4" aria-hidden /> Pet care across 30 cities in India</p>
          <h1 className="max-w-[14ch] text-[clamp(2.8rem,5.4vw,5rem)] leading-[.99]">We meet them first. <span className="text-brand">Then your pet does.</span></h1>
          <p className="mt-5 max-w-xl text-xl leading-snug text-muted sm:text-2xl">Thoughtful care near your home, from people Petixa has ID-checked, interviewed and trained.</p>
          <form action="/request-care" method="get" className="mt-7 rounded-3xl border border-line bg-white p-4 shadow-sm sm:p-6">
            <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
              <div>
                <label htmlFor="hero-service" className="label">What does your pet need?</label>
                <select id="hero-service" name="service" className="input !min-h-12" value={service} onChange={e => setService(e.target.value)}>
                  {panels.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="hero-pin" className="label">Your PIN code</label>
                <input id="hero-pin" name="pin" className="input !min-h-12" inputMode="numeric" autoComplete="postal-code" placeholder="560001" pattern="[1-9][0-9]{5}" maxLength={6} required />
              </div>
            </div>
            <div aria-live="polite" className="mt-3 text-sm text-muted">{selected?.price ?? 'Price on request'} · Final pricing confirmed before care begins.</div>
            <button className="btn-primary btn-lg mt-4 w-full">Check availability <ArrowRight className="h-5 w-5" aria-hidden /></button>
            <p className="mt-2 text-center text-sm text-muted">No account or payment needed to ask.</p>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="#services" className="font-bold text-brand underline underline-offset-4">Explore services</Link>
            <Link href="/how-it-works" className="font-semibold text-ink hover:underline">How Petixa works</Link>
            <a href="/game" className="inline-flex min-h-10 items-center gap-1.5 font-bold text-[#0B6652] hover:underline"><Gamepad2 className="h-5 w-5" aria-hidden/> Play Pet Squad</a>
          </div>
        </div>
        <div className="relative min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-walk-soft lg:aspect-[4/4.1]">
            <Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 48vw, 100vw" priority />
          </div>
          <div className="relative -mt-12 mx-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm sm:mx-6 sm:p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-walk-soft text-walk"><HeartHandshake className="h-6 w-6" aria-hidden /></span>
            <div><p className="font-bold leading-tight">Meet first. Feel at ease.</p><p className="mt-1 text-sm text-muted">Move ahead only when it feels right for you and your pet.</p></div>
          </div>
        </div>
      </div>
      <div className="border-y border-line bg-white">
        <ul className="container-page grid grid-cols-1 gap-4 py-5 sm:grid-cols-3 sm:gap-6">
          {[{Icon:ShieldCheck,label:'Vetted and trained partners'},{Icon:HeartHandshake,label:'Compatibility meet-and-greet'},{Icon:Camera,label:'Photo and visit updates'}].map(({Icon,label}) => <li key={label} className="flex items-center gap-3 text-base font-bold text-ink"><Icon className="h-6 w-6 shrink-0 text-walk" aria-hidden />{label}</li>)}
        </ul>
      </div>
    </section>
  );
}
