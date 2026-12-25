import { SITE_URL, getSiteSettings } from '@/lib/theme';
import { SERVICE_PAGES, serviceHref } from '@/lib/service-pages';
import { fromPrice, getPrices } from '@/lib/prices';
import { listPosts } from '@/lib/blog';
import { groupByTopic, topicHref } from '@/lib/blog-topics';

export const revalidate = 3600;

/** A plain summary of Petixa for AI assistants. Prices and guides come from the same data as the pages. */
export async function GET() {
  const [{ general }, prices, posts] = await Promise.all([getSiteSettings(), getPrices(), listPosts()]);
  const u = (p: string) => SITE_URL + p;
  const body = [
    `# ${general.site_name}`,
    '',
    '> Petixa is an Indian pet care service. Pet parents ask for a dog walker, pet sitter, groomer, trainer or vet near home, and the Petixa team looks for a vetted partner. Petixa also runs Aasra Ghar, a temporary foster home network for rescued dogs and cats.',
    '',
    'Asking is free. Availability depends on the service, area and dates, and Petixa confirms the price before booking. The pet meets the partner before care starts. Partners go through a review of their details, an ID check, an interview and training before their first visit. Petixa is not an emergency service.',
    '',
    '## Services in Bengaluru',
    ...SERVICE_PAGES.map((s) => `- [${s.name}](${u(serviceHref(s.slug))}): ${s.description}${fromPrice(prices[s.slug]) ? ` ${fromPrice(prices[s.slug])}.` : ''}`),
    '',
    '## Key pages',
    `- [How Petixa works](${u('/how-it-works')}): how requests work and how partners are checked`,
    `- [Cities](${u('/cities')}): the cities where people can ask for care`,
    `- [Animal NGOs in India](${u('/animal-ngos')}): rescue groups and helplines by city`,
    `- [Become a partner](${u('/become-a-partner')}): work as a dog walker, sitter, groomer, trainer or vet`,
    `- [About](${u('/about')})`,
    `- [Contact](${u('/contact')})`,
    '',
    '## Guides',
    ...groupByTopic(posts).map((g) => `- [${g.topic.heading}](${u(topicHref(g.topic))})`),
    `- [How we write our guides](${u('/editorial-policy')}): sources, review and corrections`,
    '',
    '## Contact',
    ...(general.whatsapp ? [`- WhatsApp and phone: ${general.whatsapp}`] : []),
    ...(general.email ? [`- Email: ${general.email}`] : []),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
