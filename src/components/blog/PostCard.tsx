import Link from 'next/link';
import Photo from '@/components/Photo';
import { fmtDate } from '@/lib/utils';
import type { PostCard as Card } from '@/lib/blog';
import { topicFor } from '@/lib/blog-topics';

/** One post in a grid. `level` keeps the heading order right wherever the card is used. */
export default function PostCard({ post, level = 3, priority = false, showTopic = false }: { post: Card; level?: 2 | 3; priority?: boolean; showTopic?: boolean }) {
  const H = `h${level}` as 'h2' | 'h3';
  const t = topicFor(post.category);
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-brand/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
      <div className="relative aspect-[16/9] overflow-hidden">
        {post.cover_url
          ? <Photo src={post.cover_url} alt="" priority={priority} />
          : <span className={`grid h-full place-items-center ${t.tone}`} aria-hidden><t.Icon className="h-12 w-12" /></span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {showTopic && <span className={`badge mb-3 self-start ${t.tone}`}>{t.heading}</span>}
        <H className="text-lg font-semibold leading-snug group-hover:text-brand">{post.title}</H>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>}
        <p className="mt-auto pt-4 text-xs text-muted">{post.minutes} min read · {fmtDate(post.published_at)}</p>
      </div>
    </Link>
  );
}
