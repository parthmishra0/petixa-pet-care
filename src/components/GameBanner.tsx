import { Gamepad2, Star, ArrowRight } from 'lucide-react';

/**
 * Wide red card that sits with the four service tiles and opens the Petixa Pet Squad game.
 * A plain <a> on purpose: /game is a static page, so it needs a full page load, not client routing.
 */
export default function GameBanner({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="/game"
      className={`press group relative flex items-center gap-4 overflow-hidden bg-brand text-white transition-colors duration-150 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${compact ? 'rounded-[1.25rem] p-3.5' : 'rounded-[1.5rem] p-4 sm:p-6'}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-8 -right-4 h-36 w-36 rotate-[-18deg] text-white opacity-[0.12] transition-transform duration-700 group-hover:rotate-[54deg] group-hover:scale-110" fill="currentColor">
        <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
      </svg>
      <span className={`relative grid shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm ${compact ? 'h-12 w-12' : 'h-16 w-16 sm:h-20 sm:w-20'}`}>
        <Gamepad2 className={`transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${compact ? 'h-6 w-6' : 'h-8 w-8 sm:h-10 sm:w-10'}`} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
          <Star className="h-3 w-3 fill-current" aria-hidden />New and free to play
        </span>
        <span className={`display-sm mt-1 block ${compact ? 'text-lg' : 'text-2xl sm:text-3xl'}`}>
          Play Petixa Pet Squad
        </span>
        <span className={`mt-0.5 block leading-snug text-white/85 ${compact ? 'text-xs' : 'text-xs sm:text-sm'}`}>
          Care for a pet, solve quests and earn Kindness Stars.
        </span>
      </span>
      <span className={`relative hidden shrink-0 items-center gap-1.5 rounded-full bg-white font-semibold text-brand sm:inline-flex ${compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'}`}>
        Play now<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </span>
      <ArrowRight className="relative h-5 w-5 shrink-0 sm:hidden" aria-hidden />
    </a>
  );
}
