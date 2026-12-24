import Photo from '@/components/Photo';
import Breadcrumbs from '@/components/blog/Breadcrumbs';

type Props = {
  title: React.ReactNode; text?: React.ReactNode;
  crumbs?: Array<{ name: string; href: string }>;
  photo?: string; photoAlt?: string;
  /** Shown on the right when there is no photo. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/** The top of every inner page: same light background everywhere, dark text, one photo at most. */
export default function PageHero({ title, text, crumbs, photo, photoAlt = '', aside, children }: Props) {
  const side = photo || aside;
  return (
    <header className="page-hero bg-sunken">
      <div className={`container-page grid items-center gap-x-14 gap-y-8 py-8 sm:py-12 lg:py-14 ${side ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div>
          {crumbs && <div className="mb-4 sm:mb-6"><Breadcrumbs items={crumbs} /></div>}
          <h1 className="max-w-[20ch] text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.06]">{title}</h1>
          {text && <div className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">{text}</div>}
          {children}
        </div>
        {photo && <div className="relative aspect-[3/2] overflow-hidden rounded-3xl"><Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 45vw, 100vw" priority /></div>}
        {!photo && aside && <div>{aside}</div>}
      </div>
    </header>
  );
}
