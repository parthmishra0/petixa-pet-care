import Countdown from '@/components/season/Countdown';
import { NEW_YEAR, isNewYearSeason } from '@/lib/season';

/** The red strip at the very top of every page: a countdown until midnight on the 31st, then the greeting. */
export default function NewYearStrip() {
  if (!isNewYearSeason()) return null;
  const now = Date.now();
  return (
    <div className="bg-brand px-4 py-2 text-center text-base font-semibold text-white">
      {now < NEW_YEAR
        ? <span className="flex flex-wrap items-baseline justify-center gap-x-3">2027 starts in <Countdown to={NEW_YEAR} now={now} /></span>
        : 'Happy New Year 2027 from everyone at Petixa'}
    </div>
  );
}
