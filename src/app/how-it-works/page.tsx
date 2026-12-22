import { Fragment } from 'react';
import { getLandingData, getRateHints } from '@/lib/providers';
import { getPublicStats } from '@/lib/stats';
import { MeetGreet, NgoStrip, VettingRoadmap, Guarantees, Impact, CalculatorSection } from '@/components/home';
import { getPage } from '@/lib/content';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import { pageMeta } from '@/lib/seo';
import { MatcherSection, ProvidersTeaser, Services, Rescues, Testimonials, Faq, Cta } from '@/components/sections';
import HomeTabs from '@/components/HomeTabs';
import { BOOKINGS_OPEN } from '@/lib/launch';
import Words from '@/components/Words';
import GoogleReviews from '@/components/GoogleReviews';

export function generateMetadata() {
  return pageMeta({ title: 'How Petixa works', description: 'Pet sitting, dog walking and on-call vets, how the Petixa team arranges care, how partners are vetted, Aasra Ghar and answers to common questions.', path: '/how-it-works' });
}

const PANELS: { id: string; label: string; hint: string; keys: string[] }[] = [
  { id: 'partners', label: 'Find a Partner', hint: 'Match by area and pet', keys: ['matcher', 'providers'] },
  { id: 'services', label: 'Services', hint: 'Sitting, walking, vets', keys: ['services'] },
  { id: 'how', label: 'How it works', hint: 'Request, meet, relax', keys: ['how'] },
  { id: 'standards', label: 'Vetting', hint: 'How Partners are checked', keys: ['vetting', 'trust'] },
  { id: 'aasra', label: 'Aasra Ghar', hint: 'Rescue and foster homes', keys: ['rescues'] },
  { id: 'reviews', label: 'Reviews', hint: 'What pet parents say', keys: ['testimonials'] },
  { id: 'faq', label: 'FAQ', hint: 'Quick answers', keys: ['faq', 'cta'] },
];

export default async function HowItWorks() {
  const [sections, data, rateHints, { general }, stats] = await Promise.all([getPage('home'), getLandingData(), getRateHints(), getSiteSettings(), getPublicStats()]);
  const wa = whatsappLink(general.whatsapp);
  const on = new Map(sections.filter((x) => x.enabled).map((x) => [x.key, x.content]));
  const hasRates = Object.values(rateHints).some((v) => Number(v) > 0);
  /* Reviews stay hidden until there is a real quote to show. */
  const quotes = ((on.get('testimonials')?.items ?? []) as Array<Record<string, string>>).filter((i) => i.quote);
  if (!quotes.length) on.delete('testimonials');
  const render = (key: string): React.ReactNode => {
    const c = on.get(key);
    if (!c) return null;
    switch (key) {
      case 'matcher': return <><MatcherSection c={c} waHref={wa} /></>;
      case 'providers': return <ProvidersTeaser c={c} />;
      case 'vetting': return <VettingRoadmap c={c} />;
      case 'trust': return <Guarantees />;
      case 'services': return <><Services c={c} services={data.services} rateHints={rateHints} />{hasRates && <CalculatorSection rateHints={rateHints} waHref={wa} />}</>;
      case 'how': return <><MeetGreet /><Impact stats={stats} /></>;
      case 'rescues': return <><Rescues c={c} rescues={data.rescues} /><NgoStrip /></>;
      case 'testimonials': return <Testimonials c={c} />;
      case 'faq': return <Faq c={c} />;
      case 'cta': return <Cta c={c} />;
      default: return null;
    }
  };
  const panels = PANELS.filter((p) => BOOKINGS_OPEN || p.id !== 'partners').map((p) => ({ id: p.id, label: p.label, hint: p.hint, node: <>{p.keys.map((k) => <Fragment key={k}>{render(k)}</Fragment>)}</>, has: p.keys.some((k) => on.has(k)) }))
    .filter((p) => p.has).map(({ has, ...p }) => p);
  return (
    <>
      <div className="container-page pb-10 pt-10 sm:pt-16">
        <h1 className="display text-5xl sm:text-7xl"><Words text="How Petixa works" /></h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">Our services, how we check every partner, and answers to the questions pet parents ask most.</p>
      </div>
      <HomeTabs panels={panels} />
      <GoogleReviews />
    </>
  );
}
