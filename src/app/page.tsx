import { Fragment } from 'react';
import { PawTrail } from '@/components/art';
import { getLandingData, getRateHints } from '@/lib/providers';
import { getPublicStats } from '@/lib/stats';
import { MeetGreet, NgoStrip, VettingRoadmap, Guarantees, Impact, CalculatorSection } from '@/components/home';
import { getPage } from '@/lib/content';
import { getSiteSettings, whatsappLink, DEFAULT_SEO_TITLE } from '@/lib/theme';
import { pageMeta, defaultDescription, businessLd } from '@/lib/seo';
import { Hero, MatcherSection, ProvidersTeaser, Trust, Services, How, Rescues, Testimonials, Faq, Cta } from '@/components/sections';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';

export async function generateMetadata() {
  const { general } = await getSiteSettings();
  return pageMeta({ title: general.seo_title.trim() || DEFAULT_SEO_TITLE, description: await defaultDescription(), path: '/', absoluteTitle: true });
}

const BRIDGE = new Map([['matcher', 'a'], ['trust', 'f'], ['how', 'a'], ['rescues', 'f']]);
export default async function Landing() {
  const [sections, data, rateHints, { theme, general }, ld, stats] = await Promise.all([getPage('home'), getLandingData(), getRateHints(), getSiteSettings(), businessLd(), getPublicStats()]);
  const wa = whatsappLink(general.whatsapp);
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: general.site_name, url: ld.url }} />
      {sections.filter((s) => s.enabled).map((s) => {
        const c = s.content;
        const body = (() => {
          switch (s.key) {
            case 'hero': return <Hero c={c} layout={theme.hero} stats={stats} />;
            case 'matcher': return <MatcherSection c={c} waHref={wa} />;
            case 'providers': return <ProvidersTeaser c={c} />;
            case 'vetting': return <VettingRoadmap c={c} />;
            case 'trust': return <Trust c={c} />;
            case 'services': return <Services c={c} services={data.services} rateHints={rateHints} />;
            case 'how': return <How c={c} />;
            case 'rescues': return <Rescues c={c} rescues={data.rescues} />;
            case 'testimonials': return <Testimonials c={c} />;
            case 'faq': return <Faq c={c} />;
            case 'cta': return <Cta c={c} />;
            default: return null;
          }
        })();
        if (!body) return null;
        const extra: Record<string, React.ReactNode> = {
          matcher: <NgoStrip />,
          trust: <Guarantees />,
          services: <CalculatorSection rateHints={rateHints} waHref={wa} />,
          how: <MeetGreet />,
        };
        const before = s.key === 'how' ? <Impact stats={stats} /> : null;
        const node = s.key === 'hero' || s.key === 'matcher' ? <div>{body}</div> : <Reveal>{body}</Reveal>;
        return (
          <Fragment key={s.key}>
            {before && <Reveal>{before}</Reveal>}
            {node}
            {extra[s.key] && <Reveal>{extra[s.key]}</Reveal>}
            {BRIDGE.has(s.key) && <div className="relative -my-4 overflow-x-clip"><PawTrail n={13} amp={22} height={80} width={1100} size={17} flip={BRIDGE.get(s.key) === 'f'} tone="text-sage/30" /></div>}
          </Fragment>
        );
      })}
    </>
  );
}
