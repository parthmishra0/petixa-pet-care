import { getLandingData } from '@/lib/providers';
import { getPage } from '@/lib/content';
import { getSiteSettings } from '@/lib/theme';
import { Hero, ProvidersTeaser, Trust, Services, How, Rescues, Testimonials, Faq, Cta } from '@/components/sections';

export default async function Landing() {
  const [sections, data, { theme }] = await Promise.all([getPage('home'), getLandingData(), getSiteSettings()]);
  return (
    <>
      {sections.filter((s) => s.enabled).map((s) => {
        const c = s.content;
        switch (s.key) {
          case 'hero': return <Hero key={s.key} c={c} layout={theme.hero} />;
          case 'providers': return <ProvidersTeaser key={s.key} c={c} providers={data.providers} />;
          case 'trust': return <Trust key={s.key} c={c} />;
          case 'services': return <Services key={s.key} c={c} services={data.services} />;
          case 'how': return <How key={s.key} c={c} />;
          case 'rescues': return <Rescues key={s.key} c={c} rescues={data.rescues} />;
          case 'testimonials': return <Testimonials key={s.key} c={c} />;
          case 'faq': return <Faq key={s.key} c={c} />;
          case 'cta': return <Cta key={s.key} c={c} />;
          default: return null;
        }
      })}
    </>
  );
}
