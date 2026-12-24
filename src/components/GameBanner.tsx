/* eslint-disable @next/next/no-img-element */

/** One quiet strip that points to the game. A plain link, because /game is a separate app. */
export default function GameBanner() {
  return (
    <a href="/game" className="group flex flex-col gap-5 rounded-3xl bg-sunken p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <span className="flex items-center gap-4">
        <img src="/games/pets/sheru_f.webp" alt="" width={80} height={80} loading="lazy" className="h-16 w-16 shrink-0 rounded-full bg-white object-cover object-top sm:h-20 sm:w-20" />
        <span>
          <span className="block text-xl font-bold leading-tight">Pet Squad, our free pet game</span>
          <span className="mt-1 block text-muted">Play with Sheru and his friends. You need a Petixa account.</span>
        </span>
      </span>
      <span className="btn-outline shrink-0 self-start group-hover:border-ink sm:self-auto">Play</span>
    </a>
  );
}
