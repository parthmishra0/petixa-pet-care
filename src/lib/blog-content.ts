import { slugify } from '@/lib/blog';

/** Markdown to plain text, for ids and structured data. */
export const plain = (s: string) =>
  s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/(\*\*|__|`|\*)/g, '').replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '').replace(/\s+/g, ' ').trim();

export const headingId = (text: string) => slugify(plain(text)) || 'section';

/** The H2 headings, for the "On this page" list. */
export const contentsOf = (md: string) =>
  [...md.matchAll(/^##\s+(.+?)\s*#*$/gm)].map((m) => ({ id: headingId(m[1]), text: plain(m[1]) })).filter((h) => h.id !== 'keep-reading');

/** Questions and answers under "## Frequently asked questions", exactly as shown on the page. */
export function faqOf(md: string) {
  const part = md.split(/^##\s+Frequently asked questions\s*$/im)[1]?.split(/^(?:##\s|---\s*$)/m)[0];
  if (!part) return [];
  return part.split(/^###\s+/m).slice(1).map((b) => {
    const [q, ...a] = b.split('\n');
    return { q: plain(q), a: plain(a.join('\n')) };
  }).filter((f) => f.q && f.a);
}

/** Splits a post into the quick answer at the top, the body, and the sources and credits after the last rule. */
export function splitPost(md: string) {
  let body = md.trim(), answer = '', notes = '';
  const m = body.match(/^\*\*Quick answer:\*\*\s*([\s\S]*?)(?:\n\s*\n|$)/);
  if (m) { answer = m[1].charAt(0).toUpperCase() + m[1].slice(1); body = body.slice(m[0].length); }
  const i = body.lastIndexOf('\n---\n');
  if (i > 0 && /\*\*(Sources|Photos):\*\*/.test(body.slice(i))) { notes = body.slice(i + 5).trim(); body = body.slice(0, i); }
  return { answer, body: body.trim(), notes };
}
