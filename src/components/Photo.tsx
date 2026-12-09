import Image from 'next/image';

/** Optimised, lazy-loaded image. Parent must be `relative` and sized. */
export default function Photo({ src, alt, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', priority = false }: { src: string; alt: string; sizes?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
}
