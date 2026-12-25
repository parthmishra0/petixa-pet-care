import Image from 'next/image';
import { isNewYearSeason } from '@/lib/season';

/** The New Year dog, looking over the bottom edge of a midnight panel. Returns `after` outside the season. */
export default function PartyDog({ className = '', after = null }: { className?: string; after?: React.ReactNode }) {
  if (!isNewYearSeason()) return after;
  return <Image src="/new-year-dog.webp" alt="" width={760} height={1020} sizes="16rem" className={`h-auto ${className}`} />;
}
