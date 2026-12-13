import { Users, Tag, Route, ShieldCheck, Heart, Star, HelpCircle } from 'lucide-react';

export type TabPanel = { id: string; label: string; hint: string; node: React.ReactNode };

/* Each shortcut carries its own colour so the page reads as one neighbourhood of services. */
const LOOK: Record<string, { tone: string; Icon: typeof Users }> = {
  partners: { tone: 'tone-brand', Icon: Users },
  services: { tone: 'tone-walk', Icon: Tag },
  how: { tone: 'tone-sit', Icon: Route },
  standards: { tone: 'tone-groom', Icon: ShieldCheck },
  aasra: { tone: 'tone-aasra', Icon: Heart },
  reviews: { tone: 'tone-brand', Icon: Star },
  faq: { tone: 'tone-sit', Icon: HelpCircle },
};
/* These sections already carry their own anchor id, so the wrapper must not repeat it. */
const OWN_ID = new Set(['services', 'faq']);

/** Open home page: every section is shown, with coloured shortcuts to jump to each one. */
export default function HomeTabs({ panels }: { panels: TabPanel[] }) {
  return (
    <>
      <nav aria-label="Jump to a section" className="container-page -mt-6 relative z-10">
        <ul className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 py-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {panels.map((p) => {
            const l = LOOK[p.id] ?? LOOK.partners;
            return (
              <li key={p.id}>
                <a href={`#${p.id}`} className="chip whitespace-nowrap py-1.5 pl-1.5 pr-4 hover:bg-brand hover:text-white">
                  <span className={`grid h-8 w-8 place-items-center rounded-full ${l.tone}`}><l.Icon className="h-4 w-4" aria-hidden /></span>
                  {p.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      {panels.map((p) => (
        <div key={p.id} id={OWN_ID.has(p.id) ? undefined : p.id} className="scroll-mt-20 overflow-x-clip">
          {p.node}
        </div>
      ))}
    </>
  );
}
