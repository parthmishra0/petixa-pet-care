import Image from 'next/image';
import { unsplashSet } from '@/lib/images';

export function optimisable(src: string) {
  if (src.startsWith('/')) return true;
  try { return new URL(src).hostname.endsWith('.supabase.co'); } catch { return false; }
}

/** Optimised, lazy-loaded image. Parent must be `relative` and sized. Unknown hosts fall back to a plain img. */
export default function Photo({ src, alt, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', priority = false }: { src: string; alt: string; sizes?: string; priority?: boolean }) {
  if (!optimisable(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} srcSet={unsplashSet(src)} sizes={sizes} alt={alt} fetchPriority={priority ? 'high' : undefined} loading={priority ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 h-full w-full object-cover" />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
}
