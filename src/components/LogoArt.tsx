import Image from 'next/image';
import { getSiteSettings } from '@/lib/theme';
import { optimisable } from '@/components/Photo';

/**
 * The Petixa logo at a large size, always whole and exactly as drawn: never recoloured, cropped, animated or redrawn.
 * `tile` puts it on a plain white tile, for use on coloured backgrounds.
 */
export default async function LogoArt({ className = '', tile = false }: { className?: string; tile?: boolean }) {
  const { theme } = await getSiteSettings();
  const img = optimisable(theme.logo_url)
    ? <Image src={theme.logo_url} alt="" width={571} height={720} sizes="(min-width: 1024px) 24rem, 50vw" className="h-auto w-full" />
    // eslint-disable-next-line @next/next/no-img-element
    : <img src={theme.logo_url} alt="" className="h-auto w-full" />;
  if (!tile) return <span className={`block ${className}`}>{img}</span>;
  return <span className={`rounded-[2rem] bg-white ${className}`}><span className="mx-auto block w-4/5 py-[10%]">{img}</span></span>;
}
