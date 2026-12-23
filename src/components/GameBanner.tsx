/* eslint-disable @next/next/no-img-element */
const PETS = ['barf', 'billu', 'sheru', 'laddoo', 'simha'];

/**
 * Red card with the game's own pets lined up along the bottom. Opens Petixa Pet Squad.
 * A plain <a> on purpose: /game is a static page, so it needs a full page load, not client routing.
 */
export default function GameBanner({ compact = false }: { compact?: boolean }) {
  return (
    <a href="/game" className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-[#CF2B1A] text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand focus-visible:ring-offset-2 ${compact ? 'p-5' : 'p-7 sm:p-10'}`}>
      <span className="relative">
        <span className={`block font-display font-extrabold leading-none [font-stretch:115%] ${compact ? 'text-2xl' : 'text-4xl'}`}>Play Petixa Pet Squad</span>
        <span className={`mt-3 block max-w-md font-bold leading-snug ${compact ? '' : 'text-[1.2rem]'}`}>Care for a pet, solve quests and earn Kindness Stars. Free to play.</span>
        <span className="btn btn-lg mt-5 bg-white text-brand group-hover:bg-white/90">Play now</span>
      </span>
      <span aria-hidden className={`relative -mb-16 mt-4 flex justify-center ${compact ? 'max-h-28' : ''}`}>
        {PETS.map((p, i) => <img key={p} src={`/games/pet3d/${p}.webp`} alt="" width={600} height={645} loading="lazy" className="-mx-[3%] w-[23%] object-contain object-top transition-transform duration-300 motion-safe:group-hover:-translate-y-3" style={{ transitionDelay: `${i * 45}ms` }} />)}
      </span>
    </a>
  );
}
