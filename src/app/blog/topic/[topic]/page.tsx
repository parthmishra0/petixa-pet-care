import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import PostCard from '@/components/blog/PostCard';
import { listPosts } from '@/lib/blog';
import { groupByTopic, topicHref } from '@/lib/blog-topics';
import { pageMeta } from '@/lib/seo';
import { SITE_URL } from '@/lib/theme';

type Props = { params: Promise<{ topic: string }> };

async function load(params: Props['params']) {
  const { topic } = await params;
  const groups = groupByTopic(await listPosts());
  return { groups, group: groups.find((g) => g.topic.slug === topic) };
}

export async function generateMetadata({ params }: Props) {
  const { group } = await load(params);
  if (!group) return { title: 'Topic not found', robots: { index: false } };
  return pageMeta({ title: group.topic.metaTitle, description: group.topic.description, path: topicHref(group.topic), image: group.posts[0].cover_url });
}

export default async function TopicPage({ params }: Props) {
  const { group, groups } = await load(params);
  if (!group) notFound();
  const { topic: t, posts } = group;
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.metaTitle, description: t.description, url: SITE_URL + topicHref(t), inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
        mainEntity: { '@type': 'ItemList', numberOfItems: posts.length, itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${SITE_URL}/blog/${p.slug}` })) },
      }} />
      <PageHero title={t.heading} color="#4A0E14" crumbs={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: t.heading, href: topicHref(t) }]}
        text={<><p>{t.intro}</p>{t.slug === 'bengaluru' && <p className="mt-3">Looking for help nearby? See <Link href="/bengaluru" className="font-bold underline underline-offset-4">dog walking and pet sitting in Bengaluru</Link>.</p>}</>} />
      <div className="container-page">
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p, i) => <PostCard key={p.id} post={p} level={2} priority={i === 0} />)}</div>
      {groups.length > 1 && (
        <nav aria-labelledby="more-topics" className="mt-16">
          <h2 id="more-topics" className="text-2xl font-extrabold tracking-tight">More topics</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">{groups.filter((g) => g !== group).map(({ topic: o }) => <Link key={o.slug} href={topicHref(o)} className="chip"><o.Icon className="h-4 w-4 text-brand" />{o.heading}</Link>)}</div>
        </nav>
      )}
      </div>
    </>
  );
}
