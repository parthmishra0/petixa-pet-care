import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/theme';

/** The trail at the top of blog pages, with the matching data Google reads. The last item is the current page. */
export default function Breadcrumbs({ items, light = false }: { items: Array<{ name: string; href: string }>; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.name, item: SITE_URL + (i.href === '/' ? '' : i.href) })) }} />
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${light ? 'text-white/90' : 'text-muted'}`}>
        {items.map((i, n) => n < items.length - 1
          ? <li key={i.href} className="flex items-center gap-2"><Link href={i.href} className={`py-1 font-medium underline-offset-4 hover:underline ${light ? '' : 'hover:text-brand'}`}>{i.name}</Link><span aria-hidden>/</span></li>
          : <li key={i.href} aria-current="page" className={`line-clamp-1 max-w-full py-1 ${light ? 'font-bold' : 'text-ink'}`}>{i.name}</li>)}
      </ol>
    </nav>
  );
}
