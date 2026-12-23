import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import Photo from '@/components/Photo';
import StepList from '@/components/StepList';
import { WhatsAppIcon } from '@/components/SocialIcons';
import Breadcrumbs from '@/components/blog/Breadcrumbs';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings, whatsappLink } from '@/lib/theme';

const PHOTO = 'https://images.unsplash.com/photo-1579119134757-5c38803f34fc?auto=format&fit=crop&w=1200&h=900&q=75';

export const generateMetadata = () => pageMeta({
  title: 'Pet Sitter and Dog Walker Work in Bangalore: Join Petixa',
  description: 'Love animals? Join Petixa as a dog walker, pet sitter, groomer, trainer or vet in Bangalore. Work near home, choose your hours and get trained.',
  path: '/become-a-partner', image: PHOTO,
});

const ROLES = [
  ['Dog walker', 'Walk one dog at a time in your own neighbourhood. Good for early mornings, lunch breaks and evenings.', 'bg-walk-soft'],
  ['Pet sitter', 'Visit pets at their home, stay overnight, or host a pet at yours.', 'bg-sit-soft'],
  ['Cat sitter', 'Quiet visits for feeding, litter and play while families travel.', 'bg-groom-soft'],
  ['Groomer', 'Baths, brushing and nail trims at the pet’s home.', 'bg-aasra-soft'],
  ['Dog trainer', 'Reward-based training for puppies and adult dogs.', 'bg-walk-soft'],
  ['Vet', 'Planned home visits and calls. You need a valid veterinary registration.', 'bg-brand-soft'],
] as const;
const STEPS = [
  ['Apply', 'Create an account and tell us about your experience, your area and your free hours.'],
  ['We review it', 'A person on our team reads every application.'],
  ['One-to-one interview', 'We talk about how you handle animals and what you would do if something goes wrong.'],
  ['Training', 'Safe handling, leash control, pet behaviour and emergencies. Your profile opens after this.'],
] as const;
const FAQS = [
  { q: 'Do I need experience to become a pet sitter or dog walker?', a: 'Formal experience is not always needed. Tell us about the pets you have lived with or cared for. You must be comfortable with animals, reliable and willing to complete our training.' },
  { q: 'Can I do this part time?', a: 'Yes. Many walks are in the morning and evening, so it can fit around college or another job. You tell us which hours you are free.' },
  { q: 'How much can I earn?', a: 'It depends on the service, the length of each visit and how many jobs you take. You see the details of a job before you say yes. We do not promise a fixed monthly income.' },
  { q: 'Is this a full-time job?', a: 'No. Petixa partners take up visits when they are free. It is not a salaried role.' },
  { q: 'Do I have to pay to join?', a: 'No. We do not charge you to apply. If anyone asks you for money to join Petixa, please message us on our official WhatsApp number.' },
  { q: 'Which areas do you need people in?', a: 'We are starting with Bengaluru and need partners in every part of the city. You can also apply from any other city in India, and we contact you when requests come in near you.' },
];

export default async function BecomeAPartner() {
  const { general } = await getSiteSettings();
  const wa = whatsappLink(general.whatsapp);
  const buttons = (
    <div className="mt-7 flex flex-wrap gap-3">
      <Link href="/providers/apply" prefetch={false} className="btn-primary btn-lg">Start your application</Link>
      {wa && <a href={`${wa}?text=${encodeURIComponent('Hi Petixa, I would like to join as a partner. I live in ')}`} target="_blank" rel="noopener noreferrer" className="btn-outline btn-lg"><WhatsAppIcon className="h-5 w-5" />Ask us first</a>}
    </div>
  );
  return (
    <div className="container-page pb-16 pt-6">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Become a partner', href: '/become-a-partner' }]} />
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">Get paid to care for pets near your home</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">Petixa is looking for dog walkers, pet sitters, groomers, trainers and vets in Bengaluru. You choose your hours and your area. We train you before your first visit.</p>
          {buttons}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo src={PHOTO} alt="A smiling woman holding a small brown dog" sizes="(min-width: 1024px) 560px, 100vw" priority /></div>
      </header>
      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">Ways to work with us</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(([t, d, c]) => <div key={t} className={`${c} rounded-3xl p-6`}><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed">{d}</p></div>)}
        </div>
      </section>
      <section className="mt-14">
        <h2 className="text-3xl font-bold tracking-tight">How to join</h2>
        <StepList steps={STEPS} />
      </section>
      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Who does well here</h2>
        <p className="mt-4 text-lg leading-relaxed">You notice when a dog is scared before it barks. You turn up on time, lock the gate behind you and call when something looks wrong. You are happy to send a photo, because you know someone is worrying about their pet at work.</p>
        <p className="mt-4 text-lg leading-relaxed">Students, homemakers, retired people and anyone with a few free hours can apply. You must be 18 or older.</p>
      </section>
      <section className="mt-14 max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight">Common questions</h2>
        <FaqAccordion items={FAQS} />
      </section>
      <section className="mt-14 rounded-[2rem] bg-brand-soft p-6 sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight">Ready to apply?</h2>
        <p className="mt-2 max-w-xl leading-relaxed">Keep a photo ID and a few clear photos of yourself, ideally with pets, close by.</p>
        {buttons}
      </section>
    </div>
  );
}
