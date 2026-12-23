'use client';
/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import { ArrowRight, Heart, Gamepad2, Map, Sparkles } from 'lucide-react';

const REACTIONS = ['Tap Sheru to say hello', 'Sheru says woof!', 'Tail wagging!', 'You made Sheru happy!'];

export default function GameBanner({ compact = false }: { compact?: boolean }) {
  const [pats, setPats] = useState(0);
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[#C9DAE8] bg-[#EBF7FC] text-[#173E58]">
      <div className={`grid items-center gap-5 p-5 sm:p-7 ${compact ? '' : 'sm:grid-cols-[1fr_1.5fr] lg:gap-9'}`}>
        <div className="relative flex min-h-[168px] items-center justify-center overflow-hidden rounded-[1.3rem] bg-[#A8E0F6] px-4 py-3 sm:min-h-[180px]">
          <div className="absolute -bottom-9 left-1/2 h-24 w-[82%] -translate-x-1/2 rounded-[100%] bg-[#73BDE2]" aria-hidden />
          <img src="/games/pets/billu.webp" alt="" width={600} height={645} loading="lazy" className="absolute -bottom-2 left-2 h-24 w-24 object-contain opacity-90 sm:h-32 sm:w-32" />
          <img src="/games/pets/laddoo.webp" alt="" width={600} height={645} loading="lazy" className="absolute -bottom-3 right-1 h-20 w-20 object-contain opacity-90 sm:h-28 sm:w-28" />
          <button type="button" onClick={() => setPats(p => p+1)} aria-label="Pet Sheru" className="group relative z-10 flex min-w-0 flex-col items-center rounded-2xl px-2 pt-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#173E58]">
            <span className="relative">
              <img src="/games/pets/sheru.webp" alt="Sheru, a playful Indie dog" width={600} height={645} loading="lazy" className="h-32 w-32 object-contain transition-transform motion-safe:group-active:scale-95 motion-safe:group-hover:-translate-y-1 sm:h-36 sm:w-36"/>
              {pats>0 && <span key={pats} className="absolute -right-2 top-1 rounded-full bg-white p-2 text-[#CF2B1A] shadow-sm motion-safe:animate-bounce" aria-hidden><Heart className="h-5 w-5 fill-current"/></span>}
            </span>
            <span aria-live="polite" className="relative rounded-full bg-white/95 px-3 py-1.5 text-center text-xs font-bold shadow-sm sm:text-sm">{REACTIONS[Math.min(pats, 3)]}</span>
          </button>
        </div>
        <div>
          <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B6652]"><Sparkles className="h-4 w-4" aria-hidden/> Free to play with a Petixa account</p>
          <h2 className="font-display text-3xl font-extrabold leading-none text-[#173E58] sm:text-4xl">Take a little pet break.</h2>
          <p className="mt-2 max-w-lg font-medium leading-snug text-[#355B70]">Meet eleven animal friends, solve rescue adventures and challenge the Flappy Billu leaderboard.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/game" className="btn min-h-12 bg-brand text-white hover:bg-brand-dark focus-visible:ring-brand"><Gamepad2 className="h-5 w-5" aria-hidden/> Play Pet Squad <ArrowRight className="h-4 w-4" aria-hidden/></a>
            <a href="/game?mode=quests" className="btn min-h-12 border border-[#173E58]/20 bg-white text-[#173E58] hover:bg-white/70 focus-visible:ring-[#173E58]"><Map className="h-4 w-4" aria-hidden/> Quests</a>
            <a href="/game?mode=flappy" className="btn min-h-12 border border-[#173E58]/20 bg-white text-[#173E58] hover:bg-white/70 focus-visible:ring-[#173E58]">Fly with Billu</a>
          </div>
        </div>
      </div>
    </div>
  );
}
