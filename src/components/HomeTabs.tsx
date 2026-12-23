export type TabPanel = { id: string; label: string; hint: string; node: React.ReactNode };

/* These sections already carry their own anchor id, so the wrapper must not repeat it. */
const OWN_ID = new Set(['services', 'faq']);

/** Open home page: every section is shown, with shortcuts to jump to each one. */
export default function HomeTabs({ panels }: { panels: TabPanel[] }) {
  return (
    <>
      <nav aria-label="Jump to a section" className="container-page pt-6">
        <ul className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 py-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {panels.map((p) => (
            <li key={p.id}><a href={`#${p.id}`} className="chip whitespace-nowrap text-lg">{p.label}</a></li>
          ))}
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
