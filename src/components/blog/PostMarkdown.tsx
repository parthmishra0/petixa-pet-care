import Link from 'next/link';
import type { ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { headingId } from '@/lib/blog-content';
import { unsplashSet } from '@/lib/images';

const textOf = (n: ReactNode): string =>
  typeof n === 'string' || typeof n === 'number' ? String(n) : Array.isArray(n) ? n.map(textOf).join('') : n && typeof n === 'object' && 'props' in n ? textOf((n.props as { children?: ReactNode }).children) : '';

/** Post text with linkable headings, tables that scroll on phones, responsive photos and safe outside links. */
export default function PostMarkdown({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div className={`prose prose-gray max-w-none break-words prose-headings:tracking-tight prose-h2:scroll-mt-24 prose-h3:scroll-mt-24 prose-a:text-brand prose-a:underline-offset-4 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children: c }) => <h2 id={headingId(textOf(c))}>{c}</h2>,
          h3: ({ children: c }) => <h3 id={headingId(textOf(c))}>{c}</h3>,
          a: ({ href = '', children: c }) => {
            const path = href.replace(/^https:\/\/(www\.)?petixa\.in(?=\/|$)/, '') || '/';
            return path.startsWith('/') || path.startsWith('#') ? <Link href={path}>{c}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{c}</a>;
          },
          table: ({ children: c }) => <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="Table"><table className="w-full min-w-[30rem] text-left text-sm sm:text-base">{c}</table></div>,
          thead: ({ children: c }) => <thead className="bg-sunken">{c}</thead>,
          th: ({ children: c }) => <th scope="col" className="px-3.5 py-3 text-sm font-semibold sm:px-4">{c}</th>,
          td: ({ children: c }) => <td className="border-t border-line px-3.5 py-3 sm:px-4 align-top leading-relaxed">{c}</td>,
          img: ({ src, alt }) => {
            const s = typeof src === 'string' ? src : '';
            // eslint-disable-next-line @next/next/no-img-element
            return <img src={s} srcSet={unsplashSet(s)} sizes="(min-width: 1024px) 720px, 100vw" alt={alt ?? ''} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-2xl object-cover" />;
          },
        }}
      >{children}</ReactMarkdown>
    </div>
  );
}
