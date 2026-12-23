import Photo from '@/components/Photo';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import { BANDS } from '@/components/pagri/paths';

type Props = {
  title: React.ReactNode; text?: React.ReactNode; color?: string;
  crumbs?: Array<{ name: string; href: string }>;
  photo?: string; photoAlt?: string;
  /** Shown on the right when there is no photo. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/** Coloured page header used across the site, with the folds of the pagri running behind it. White text on `color`. */
export default function PageHero({ title, text, color = '#CF2B1A', crumbs, photo, photoAlt = '', aside, children }: Props) {
  return (
    <header className="page-hero relative isolate overflow-hidden text-white" style={{ backgroundColor: color }}>
      <svg aria-hidden focusable="false" viewBox="0 0 1648 1100" className="pointer-events-none absolute -right-[20rem] -top-[16rem] -z-10 w-[92rem] max-w-none text-white/[.07]" fill="currentColor">
        {BANDS.map((b, i) => <path key={i} d={b.d} />)}
      </svg>
      <div className={`container-page grid gap-x-14 ${photo || aside ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div className="py-8 sm:py-12 lg:py-16">
          {crumbs && <div className="mb-7"><Breadcrumbs items={crumbs} light /></div>}
          <h1 className={`text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[.97] ${photo || aside ? '' : 'max-w-[18ch]'}`}>{title}</h1>
          {text && <div className="mt-5 max-w-[36rem] text-xl leading-snug">{text}</div>}
          {children}
        </div>
        {photo && <div className="relative -mx-4 min-h-[19rem] sm:-mx-6 lg:mx-0"><div className="absolute inset-0 overflow-hidden lg:left-0 lg:right-[calc((100vw-min(100vw,78rem))/-2-1.5rem)]"><Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 50vw, 100vw" priority /></div></div>}
        {!photo && aside && <div className="self-end pb-10 lg:py-14">{aside}</div>}
      </div>
    </header>
  );
}
