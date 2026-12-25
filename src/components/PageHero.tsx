import Photo from '@/components/Photo';
import Fireworks from '@/components/season/Fireworks';
import PartyDog from '@/components/season/PartyDog';
import { isNewYearSeason } from '@/lib/season';
import Breadcrumbs from '@/components/blog/Breadcrumbs';

type Props = {
  title: React.ReactNode; text?: React.ReactNode;
  crumbs?: Array<{ name: string; href: string }>;
  photo?: string; photoAlt?: string;
  /** Shown on the right when there is no photo. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/** The top of every inner page: same pale blue-grey everywhere, dark text, one notched photo at most. */
export default function PageHero({ title, text, crumbs, photo, photoAlt = '', aside, children }: Props) {
  const side = photo || aside;
  const dog = !side && isNewYearSeason();
  return (
    <header className="page-hero night">
      <Fireworks />
      <div className={`container-page relative grid items-center gap-x-14 gap-y-8 py-8 sm:py-12 lg:py-14 ${side ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`}>
        <div className={dog ? 'md:pr-60 lg:pr-72' : ''}>
          {crumbs && <div className="mb-4 sm:mb-6"><Breadcrumbs items={crumbs} /></div>}
          <h1 className="max-w-[20ch] text-[clamp(2.5rem,5vw,4.4rem)] leading-none">{title}</h1>
          {text && <div className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted sm:text-xl">{text}</div>}
          {children}
        </div>
        {photo && <div className="plate aspect-[3/2] bg-sunken"><Photo src={photo} alt={photoAlt} sizes="(min-width: 1024px) 45vw, 100vw" priority /></div>}
        {!photo && aside && <div>{aside}</div>}
        {dog && <PartyDog className="absolute bottom-0 right-[8%] hidden w-44 md:block lg:w-52" />}
      </div>
    </header>
  );
}
