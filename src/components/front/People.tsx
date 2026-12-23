import Photo from '@/components/Photo';

type Item = Record<string, string>;

/** Real partners, added in Admin > Pages > Home. Nothing shows until a name and a photo are there. */
export function People({ title, text, items }: { title: string; text: string; items: Item[] }) {
  const list = items.filter((i) => i.name && i.photo_url);
  if (!list.length) return null;
  return (
    <section className="container-page section !pt-0">
      <h2 className="max-w-[16ch] text-4xl leading-none sm:text-6xl">{title}</h2>
      {text && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{text}</p>}
      <ul className="no-scrollbar -mx-4 mt-8 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:px-0 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.name + p.photo_url} className="w-[70%] shrink-0 snap-start sm:w-auto">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sunken"><Photo src={p.photo_url} alt={p.name} sizes="(min-width: 1024px) 25vw, 70vw" /></div>
            <h3 className="mt-4 text-2xl leading-tight">{p.name}</h3>
            {p.role && <p className="text-lg text-muted">{p.role}</p>}
            {p.line && <p className="mt-1.5 text-lg leading-snug">{p.line}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Real reviews, added in Admin > Pages > Home. Nothing shows until there is one. */
export function Reviews({ title, items }: { title: string; items: Item[] }) {
  const list = items.filter((i) => i.quote && i.name);
  if (!list.length) return null;
  return (
    <section className="container-page section !pt-0">
      <h2 className="text-4xl leading-none sm:text-6xl">{title}</h2>
      <ul className="no-scrollbar -mx-4 mt-8 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:px-0 lg:grid-cols-3">
        {list.map((r) => (
          <li key={r.name + r.quote} className="w-[85%] shrink-0 snap-start sm:w-auto">
            <figure className="flex h-full flex-col rounded-3xl bg-sunken p-6 sm:p-8">
              <blockquote className="flex-1 text-xl leading-snug">{r.quote}</blockquote>
              <figcaption className="mt-5 text-lg font-bold">{r.name}{r.role && <span className="block font-normal text-muted">{r.role}</span>}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
