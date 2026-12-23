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
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col rounded-[1.5rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem]">
        {post.cover_url
          ? <Photo src={post.cover_url} alt="" priority={priority} />
          : <span className={`grid h-full place-items-center ${t.tone}`} aria-hidden><t.Icon className="h-12 w-12" /></span>}
      </div>
      <div className="flex flex-1 flex-col pb-2 pt-4">
        {showTopic && <span className={`mb-3 self-start rounded-full px-3 py-1 text-sm font-bold ${t.tone}`}>{t.heading}</span>}
        <H className="text-2xl font-bold leading-tight underline-offset-4 group-hover:underline">{post.title}</H>
        {post.excerpt && <p className="mt-2 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>}
        <p className="mt-auto pt-3 text-muted">{post.minutes} min read, {fmtDate(post.published_at)}</p>
      </div>
    </Link>
  );
}
