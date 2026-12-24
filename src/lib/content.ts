import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';
import type { Row } from '@/lib/utils';

export type PageKey = 'home' | 'about' | 'contact' | 'global';
export const PAGES: Record<PageKey, { label: string; href: string }> = {
  home: { label: 'Home', href: '/' },
  about: { label: 'About', href: '/about' },
  contact: { label: 'Contact', href: '/contact' },
  global: { label: 'Footer, meet-and-greet and unlock screen', href: '/' },
};

export type FieldDef = { name: string; label: string; type: 'text' | 'textarea' | 'image' | 'link'; hint?: string };
export type Content = Record<string, string> & { items?: never };
export type Item = Record<string, string>;
export type SectionContent = { [k: string]: string | Item[] | undefined; items?: Item[] };
export type SectionDef = {
  page: PageKey; key: string; title: string; description?: string;
  fields: FieldDef[];
  list?: { label: string; max: number; fields: FieldDef[] };
  defaults: SectionContent;
};

const t = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: 'text', hint });
const ta = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: 'textarea', hint });
const ln = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: 'link', hint: hint ?? 'A page like /providers, or a full https:// address' });
const im = (name: string, label: string, hint?: string): FieldDef => ({ name, label, type: 'image', hint });

export const SECTIONS: SectionDef[] = [
  // HOME
  {
    page: 'home', key: 'hero', title: 'Hero', description: 'The first thing visitors see.',
    fields: [t('eyebrow', 'Small label above the headline'), t('headline', 'Headline'), t('highlight', 'Highlighted end of the headline', 'Shown in the brand colour'), ta('subheadline', 'Sub-headline'),
      im('image_url', 'Hero image', 'Optional. Replaces the sample booking card.'),
      t('cta_primary_text', 'Main button text'), ln('cta_primary_href', 'Main button link'),
      t('cta_secondary_text', 'Second button text'), ln('cta_secondary_href', 'Second button link'),
      t('cta_tertiary_text', 'Third button text'), ln('cta_tertiary_href', 'Third button link')],
    defaults: {
      eyebrow: 'Pet care service in your neighbourhood', headline: 'Reliable pet care by people we', highlight: 'actually interview.',
      subheadline: 'Pet sitting, dog walking and on-call vets from partners in your neighbourhood, who pass a written application, ID verification and a 1-on-1 interview. You get photo updates on every visit.',
      image_url: '', cta_primary_text: 'Find care partners near your home', cta_primary_href: '/providers', cta_secondary_text: 'Apply as partner', cta_secondary_href: '/providers/apply',
      cta_tertiary_text: '', cta_tertiary_href: '',
    },
  },
  {
    page: 'home', key: 'matcher', title: 'Find Your Care matcher', description: 'The 3-step widget that sends visitors into the neighbourhood unlock flow.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('subtitle', 'Text')],
    defaults: { eyebrow: 'Find your care', title: 'Tell us what your pet needs. See who is near your home.', subtitle: 'Pick your pet and the service. Then sign up, add your pet and see vetted partners in your neighbourhood, nearest first.' },
  },
  {
    page: 'home', key: 'providers', title: 'Partner directory teaser', description: 'Links to the sitter, walker and vet directory.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('subtitle', 'Text'), t('cta_text', 'Button text'), ln('cta_href', 'Button link')],
    defaults: { eyebrow: 'Pet care partners', title: 'Find care partners near your home', subtitle: 'Every profile is reviewed by the Petixa team before it appears. Register your pet to see partners in your neighbourhood, nearest first.', cta_text: 'Find care partners near your home', cta_href: '/providers' },
  },
  {
    page: 'home', key: 'vetting', title: 'Partner vetting steps', description: 'The four steps shown under “How we vet”. Edit the wording of each step.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('text', 'Text under the title')],
    list: { label: 'Vetting step', max: 4, fields: [t('title', 'Step title'), ta('text', 'Step description')] },
    defaults: {
      eyebrow: 'How we vet', title: 'Four checks before anyone meets your pet',
      text: 'Petixa is not an open marketplace. Every partner is reviewed, interviewed and trained by us before a profile goes live.',
      items: [
        { title: 'They answer our safety questions', text: 'Scenario questions on leash safety and emergencies, plus written safety commitments.' },
        { title: 'We check their government ID', text: 'The Petixa team reads every form and verifies government ID before anyone moves forward.' },
        { title: 'We interview them one to one', text: 'Every shortlisted partner is interviewed by a Petixa coordinator.' },
        { title: 'We train them before the first visit', text: 'Safe handling, leash control, pet behaviour and emergency response, before the profile goes live.' },
      ],
    },
  },
  {
    page: 'home', key: 'trust', title: 'Trust and safety highlights',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('subtitle', 'Text')],
    list: { label: 'Highlight', max: 6, fields: [t('title', 'Title'), ta('text', 'Text')] },
    defaults: {
      eyebrow: 'Why trained partners matter', title: 'Handing over your pet is a big ask. We treat it that way.',
      subtitle: 'Most pet care apps list whoever signs up. We do the opposite: fewer people, trained properly, answerable to one team.',
      items: [
        { title: 'Vetted before the first visit', text: 'Identity and address checks, references, and an in-person interview with our city team.' },
        { title: 'Trained by Petixa', text: 'Leash handling, dog body language, basic first aid and how to handle a nervous or reactive dog.' },
        { title: 'Proof on every visit', text: 'Timestamped check-in and check-out with photos, so you can see your pet is fine.' },
        { title: 'One team is accountable', text: 'If something goes wrong, you talk to Petixa, not to a stranger you found online.' },
      ],
    },
  },
  {
    page: 'home', key: 'services', title: 'Services', description: 'Prices come from the booking system.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title')],
    list: { label: 'Category tab (in order: Pet sitters, Dog walkers, On-call vets)', max: 3, fields: [t('title', 'Tab name'), ta('blurb', 'Short description'), ta('inclusions', 'What is included', 'One item per line'), ta('vetting', 'How we vet them', 'One item per line')] },
    defaults: {
      eyebrow: 'Services', title: 'Everyday care for your pet, close to home',
      items: [
        { title: 'Pet sitters', blurb: 'Someone you can trust at home with your pet, or looking after them in theirs, while you are away.',
          inclusions: 'Home visits or stays\nFeeding and fresh water\nPlay, cuddles and company\nMedication as instructed\nPhoto and note updates', vetting: 'Identity and address checks\nReferences confirmed\nIn-person interview with our city team\nTrained by Petixa before a first booking' },
        { title: 'Dog walkers', blurb: 'Regular walks with a partner who knows your dog’s pace, with a photo at pickup and drop.',
          inclusions: 'Thirty or sixty minute walks\nSafe leash handling\nWater breaks on the way\nPhoto at pickup and drop\nNotes on how the walk went', vetting: 'Identity and address checks\nReferences confirmed\nTrained in dog body language and first aid\nCheck-in and check-out on every walk' },
        { title: 'On-call vets', blurb: 'A vet who comes to your home or calls you back when your pet is unwell.',
          inclusions: 'Home visit or a call back\nCheck-up for common worries\nAdvice on next steps\nNotes on what the vet found', vetting: 'Identity and address checks\nVeterinary qualifications checked\nInterview with the Petixa team\nReviewed by the Petixa team before a first visit' },
      ],
    },
  },
  {
    page: 'home', key: 'how', title: 'How it works',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title')],
    list: { label: 'Step', max: 5, fields: [t('title', 'Step title'), ta('text', 'Step text')] },
    defaults: {
      eyebrow: 'How it works', title: 'Meet first. Go ahead only if your pet is comfortable.',
      items: [
        { title: 'Tell us what your pet needs', text: 'Send a request, and the Petixa team appoints a vetted partner near your home.' },
        { title: 'Meet-and-greet first', text: 'Before any paid booking, the partner visits your home or you bring your pet to theirs.' },
        { title: 'Go ahead if you both click', text: 'Care starts only when you and your pet feel comfortable with the partner.' },
        { title: 'Follow along', text: 'Photo and WhatsApp updates on every visit, so you are never left wondering.' },
      ],
    },
  },
  {
    page: 'home', key: 'rescues', title: 'Aasra Ghar rescue band', description: 'Animals shown here come from the Aasra Ghar admin tab.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('subtitle', 'Text'), t('cta_text', 'Button text')],
    defaults: { eyebrow: 'Aasra Ghar', title: 'A few days in a safe home can change everything for a rescued animal', subtitle: 'Aasra Ghar is Petixa’s temporary foster network. Partner NGOs and rescuers place a dog or cat with a verified foster family for a few days. If the family gets attached, they can adopt.', cta_text: 'See animals needing a home' },
  },
  {
    page: 'home', key: 'people', title: 'Meet your partners', description: 'Real Petixa partners, with their permission. The section stays hidden until you add a name and a photo.',
    fields: [t('title', 'Title'), ta('text', 'Text under the title')],
    list: { label: 'Partner', max: 8, fields: [t('name', 'First name'), im('photo_url', 'Photo'), t('role', 'What they do and where', 'For example: Dog walker, HSR Layout'), t('line', 'One line about them (optional)')] },
    defaults: { title: 'The people who come to your door', text: 'Each one is ID-checked, interviewed and trained by our team.', items: [] },
  },
  {
    page: 'home', key: 'testimonials', title: 'Testimonials', description: 'Add real quotes from pet parents. The section stays hidden until you add one.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title')],
    list: { label: 'Testimonial', max: 6, fields: [ta('quote', 'Quote'), t('name', 'Name'), t('role', 'Pet or city (optional)')] },
    defaults: { eyebrow: 'Kind words', title: 'What pet parents say', items: [] },
  },
  {
    page: 'home', key: 'faq', title: 'FAQs',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title')],
    list: { label: 'Question', max: 12, fields: [t('q', 'Question'), ta('a', 'Answer')] },
    defaults: {
      eyebrow: 'Questions', title: 'Things people ask before they book',
      items: [
        { q: 'Who actually looks after my pet?', a: 'Only partners who work with Petixa. Each one is interviewed, verified and trained by our team before taking a first booking. We do not list freelancers.' },
        { q: 'How will I know my pet is okay during a visit?', a: 'Your partner checks in when they arrive, posts a note and a photo during the visit, and checks out when they finish. You see all of it on your booking page as it happens.' },
        { q: 'How do I pay?', a: 'Pay by UPI QR or in cash. Card payments are coming soon. Your booking is confirmed once we see the payment. You get a printable receipt for every booking.' },
        { q: 'Where do you operate?', a: 'Petixa covers 30 cities across India. Availability depends on your service, area and dates. Share your PIN code and what your pet needs. Sign in to send your request. We look for a vetted partner near your home and tell you honestly if we cannot find one yet.' },
        { q: 'What if my pet has a medical condition or special diet?', a: 'Add it to your pet profile once. Your partner sees the temperament, diet and medical notes before every visit.' },
        { q: 'Can I cancel a booking?', a: 'Yes. You can cancel any booking that has not started from its page. If you have already paid, our team will contact you about the refund.' },
        { q: 'What is Aasra Ghar?', a: 'Aasra Ghar is our temporary foster home network. Anyone with a small safe space at home can join. Partner NGOs and rescuers reach us when a dog or cat needs a few days of safety, and we place the animal with a verified foster. The animal goes back to the NGO when ready, or the family can choose to adopt.' },
      ],
    },
  },
  {
    page: 'home', key: 'cta', title: 'Closing call to action',
    fields: [t('title', 'Title'), ta('text', 'Text'), t('button_text', 'Button text'), ln('button_href', 'Button link')],
    defaults: { title: 'Ready for a first visit?', text: 'Tell us what your pet needs. Sign in to send your request. You pay nothing to ask.', button_text: 'Request care', button_href: '/request-care' },
  },
  // ABOUT
  {
    page: 'about', key: 'hero', title: 'Page header',
    fields: [t('eyebrow', 'Small label'), t('headline', 'Headline'), ta('subheadline', 'Sub-headline'), im('image_url', 'Image', 'Optional')],
    defaults: { eyebrow: 'About Petixa', headline: 'Pet care we answer for', subheadline: 'Petixa is a neighbourhood pet care company. We train our own partners, show you every visit, and run Aasra Ghar, a rescue foster wing.', image_url: '' },
  },
  {
    page: 'about', key: 'story', title: 'Our story', description: 'Leave a blank line between paragraphs.',
    fields: [t('title', 'Title'), ta('body', 'Story')],
    defaults: {
      title: 'Why we built Petixa',
      body: 'Handing your pet to someone should not feel like a gamble.\n\nWe vet every partner, train them ourselves and keep one team accountable for every visit. You get a check-in note and a photo, so you always know how your pet is doing.\n\nAasra Ghar, our rescue foster wing, places rescued dogs and cats with verified foster homes for a few days. They go back to the rescue team when it is ready, or the foster family can choose to adopt.',
    },
  },
  {
    page: 'about', key: 'values', title: 'What we stand for',
    fields: [t('title', 'Title')],
    list: { label: 'Value', max: 6, fields: [t('title', 'Title'), ta('text', 'Text')] },
    defaults: {
      title: 'What we stand for',
      items: [
        { title: 'Trained partners', text: 'Every partner is verified and trained by our team before a first booking.' },
        { title: 'Proof you can see', text: 'Check-in and check-out notes with photos on every visit.' },
        { title: 'Local teams', text: 'Partners and local hosts who live in the neighbourhoods they serve.' },
        { title: 'Rescue at the core', text: 'Aasra Ghar gives rescued dogs and cats a few safe days in a verified foster home.' },
      ],
    },
  },
  {
    page: 'about', key: 'cta', title: 'Call to action',
    fields: [t('title', 'Title'), ta('text', 'Text'), t('button_text', 'Button text'), ln('button_href', 'Button link')],
    defaults: { title: 'Ready to meet your partner?', text: 'Tell us what your pet needs. Sign in to send your request. You pay nothing to ask.', button_text: 'Request care', button_href: '/request-care' },
  },
  // CONTACT
  {
    page: 'contact', key: 'hero', title: 'Page header',
    fields: [t('eyebrow', 'Small label'), t('headline', 'Headline'), ta('subheadline', 'Sub-headline')],
    defaults: { eyebrow: 'Contact', headline: 'Talk to the Petixa team', subheadline: 'Questions about a request, a partner or Aasra Ghar? Reach us on WhatsApp or email.' },
  },
  {
    page: 'contact', key: 'form', title: 'Message form', description: 'Messages from this form arrive in Admin → Inquiries → Contact messages.',
    fields: [t('title', 'Title'), ta('text', 'Text')],
    defaults: { title: 'Send us a message', text: 'Tell us how we can help. The Petixa team will reply by phone or WhatsApp.' },
  },
  {
    page: 'contact', key: 'details', title: 'Details',
    description: 'WhatsApp number and email come from Design & Theme → Site details.',
    fields: [t('title', 'Title'), ta('text', 'Text'), t('hours', 'Support hours (optional)')],
    defaults: { title: 'Where we work', text: 'We connect pet parents with vetted partners in their own neighbourhood. Share your location or PIN code and we will find someone near your home.', hours: '' },
  },
  // GLOBAL
  {
    page: 'global', key: 'unlock', title: 'Find care near your home (sign-up and pet unlock screens)',
    description: 'Shown on the partner directory to visitors who are logged out, and to customers who have not listed a pet yet.',
    fields: [t('title', 'Headline'), ta('text', 'Text under the headline'), t('step_1', 'Step 1'), t('step_2', 'Step 2'), t('step_3', 'Step 3'),
      t('cta_text', 'Sign-up button'), t('login_text', 'Log-in button'), t('pet_title', 'Headline when a pet is still needed'), ta('pet_text', 'Text when a pet is still needed')],
    defaults: {
      title: 'Find care partners near your home',
      text: 'Tell us about you and your pet, and the Petixa team appoints a vetted sitter, walker or vet in your neighbourhood. It takes about two minutes.',
      step_1: 'Sign up & share your neighbourhood location', step_2: 'Add your pet’s details', step_3: 'Unlock vetted partners near you',
      cta_text: 'Sign up to find care', login_text: 'I already have an account',
      pet_title: 'One quick step: list your pet to unlock nearby care partners',
      pet_text: 'Partners are matched to your pet, and you can add more pets any time.',
    },
  },
  {
    page: 'global', key: 'meetgreet', title: 'Meet-and-greet and compatibility process',
    description: 'Shown on the homepage, the partner directory and every partner page.',
    fields: [t('eyebrow', 'Small label'), t('title', 'Title'), ta('subtitle', 'Text under the title')],
    list: { label: 'Step', max: 5, fields: [t('title', 'Step title'), ta('text', 'Step text')] },
    defaults: {
      eyebrow: 'Compatibility guarantee', title: 'Your pet meets the partner before anything is booked',
      subtitle: 'A good match matters more than a fast booking. This is how every Petixa booking starts.',
      items: [
        { title: 'Tell us what your pet needs', text: 'Send a request, and the Petixa team appoints a vetted sitter, walker or vet near your home.' },
        { title: 'Compatibility meet-and-greet first', text: 'Before any paid booking begins, the partner visits your home, or you bring your pet to the partner’s place, so your pet can meet them in a relaxed setting.' },
        { title: 'Proceed only if they click', text: 'You move ahead only when you and your pet feel genuinely comfortable and compatible with the partner.' },
        { title: 'Free reassignment if it is not a match', text: 'If your pet is not comfortable with the first match, Petixa appoints a different vetted partner right away. Your pet’s comfort comes first.' },
      ],
    },
  },
  {
    page: 'global', key: 'footer', title: 'Footer',
    fields: [ta('text', 'Footer description'), t('legal_note', 'Extra line under the copyright (optional)')],
    defaults: { text: 'Pet sitting, dog walking, on-call vets and rescue fostering in your neighbourhood. Every visit is done by a partner Petixa has vetted and trained.', legal_note: '' },
  },
];

export type Resolved = { key: string; def: SectionDef; enabled: boolean; position: number; content: SectionContent; customised: boolean };

export function defsFor(page: PageKey) { return SECTIONS.filter((s) => s.page === page); }

export function resolveSections(page: PageKey, rows: Row[]): Resolved[] {
  const out = defsFor(page).map((def, i): Resolved => {
    const row = rows.find((r) => r.key === def.key);
    const saved = (row?.content ?? {}) as SectionContent;
    return { key: def.key, def, enabled: row ? row.enabled !== false : true, position: row ? Number(row.position) : i, content: { ...def.defaults, ...saved }, customised: !!row && Object.keys(saved).length > 0 };
  });
  return out.sort((a, b) => a.position - b.position);
}

export const getPageRows = unstable_cache(
  async (page: PageKey) => {
    const { data } = await publicClient().from('page_sections').select('key, content, position, enabled').eq('page', page);
    return (data ?? []) as Row[];
  },
  ['page-rows'],
  { revalidate: 300, tags: ['site'] },
);

export async function getPage(page: PageKey) {
  return resolveSections(page, await getPageRows(page));
}
export async function getSection(page: PageKey, key: string) {
  return (await getPage(page)).find((s) => s.key === key);
}
