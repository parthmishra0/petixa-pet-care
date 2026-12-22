type Item = { id: string; text: string };

const List = ({ items }: { items: Item[] }) => (
  <ol className="space-y-1 border-l-2 border-line">
    {items.map((i) => <li key={i.id}><a href={`#${i.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1.5 pl-4 text-sm leading-snug text-muted hover:border-brand hover:text-brand">{i.text}</a></li>)}
  </ol>
);

/** "On this page": folded on phones, and beside the article on wide screens. */
export function ContentsPhone({ items }: { items: Item[] }) {
  return (
    <details className="rounded-2xl border border-line bg-white px-5 py-4 lg:hidden">
      <summary className="cursor-pointer font-semibold">On this page</summary>
      <nav aria-label="On this page" className="mt-3"><List items={items} /></nav>
    </details>
  );
}

export function ContentsSide({ items }: { items: Item[] }) {
  return (
    <nav aria-label="On this page" className="hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:sticky lg:top-24 lg:block">
      <p className="mb-3 text-sm font-semibold">On this page</p>
      <List items={items} />
    </nav>
  );
}
