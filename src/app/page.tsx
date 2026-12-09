import { Fragment } from 'react';
import { getLandingData, getRateHints } from '@/lib/providers';
import { getPublicStats } from '@/lib/stats';
import { MeetGreet, NgoStrip, VettingRoadmap, Guarantees, Impact, CalculatorSection } from '@/components/home';
import { getPage } from '@/lib/content';
import { getSiteSettings, whatsappLink, DEFAULT_SEO_TITLE } from '@/lib/theme';
import { pageMeta, defaultDescription, businessLd } from '@/lib/seo';
import { Hero, MatcherSection, ProvidersTeaser, Trust, Services, How, Rescues, Testimonials, Faq, Cta } from '@/components/sections';
import HomeTabs from '@/components/HomeTabs';
import JsonLd from '@/components/JsonLd';

export async function generateMetadata() {
  const { general } = await getSiteSettings();
  return pageMeta({ title: general.seo_title.trim() || DEFAULT_SEO_TITLE, description: await defaultDescription(), path: '/', absoluteTitle: true });
}

const PANELS: { id: string; label: string; hint: string; keys: string[] }[] = [
  { id: 'partners', label: 'Find a Partner', hint: 'Match by area and pet', keys: ['matcher', 'providers'] },
  { id: 'services', label: 'Services and pricing', hint: 'Walks, stays, grooming', keys: ['services'] },
  { id: 'how', label: 'How it works', hint: 'Book, meet, relax', keys: ['how'] },
  { id: 'standards', label: 'Vetting and standards', hint: 'How Partners are checked', keys: ['vetting', 'trust'] },
  { id: 'aasra', label: 'Aasra Ghar', hint: 'Rescue and foster homes', keys: ['rescues'] },
  { id: 'reviews', label: 'Reviews', hint: 'What pet parents say', keys: ['testimonials'] },
  { id: 'faq', label: 'FAQ and contact', hint: 'Quick answers', keys: ['faq', 'cta'] },
];

export default async function Landing() {
  const [sections, data, rateHints, { theme, general }, ld, stats] = await Promise.all([getPage('home'), getLandingData(), getRateHints(), getSiteSettings(), businessLd(), getPublicStats()]);
  const wa = whatsappLink(general.whatsapp);
  const on = new Map(sections.filter((x) => x.enabled).map((x) => [x.key, x.content]));
  const render = (key: string): React.ReactNode => {
    const c = on.get(key);
    if (!c) return null;
    switch (key) {
      case 'matcher': return <><MatcherSection c={c} waHref={wa} /></>;
      case 'providers': return <ProvidersTeaser c={c} />;
      case 'vetting': return <VettingRoadmap c={c} />;
      case 'trust': return <><Trust c={c} /><Guarantees /></>;
      case 'services': return <><Services c={c} services={data.services} rateHints={rateHints} /><CalculatorSection rateHints={rateHints} waHref={wa} /></>;
      case 'how': return <><How c={c} /><Impact stats={stats} /><MeetGreet /></>;
      case 'rescues': return <><Rescues c={c} rescues={data.rescues} /><NgoStrip /></>;
      case 'testimonials': return <Testimonials c={c} />;
      case 'faq': return <Faq c={c} />;
      case 'cta': return <Cta c={c} />;
      default: return null;
    }
  };
  const panels = PANELS.map((p) => ({ id: p.id, label: p.label, hint: p.hint, node: <>{p.keys.map((k) => <Fragment key={k}>{render(k)}</Fragment>)}</>, has: p.keys.some((k) => on.has(k)) }))
    .filter((p) => p.has).map(({ has, ...p }) => p);
  const hero = on.get('hero');
  return (
    <>
      <JsonLd data={ld} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'WebSite', name: general.site_name, url: ld.url }} />
      {hero && <div><Hero c={hero} layout={theme.hero} stats={stats} /></div>}
      <HomeTabs panels={panels} />
    </>
  );
}
