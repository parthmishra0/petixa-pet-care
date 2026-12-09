import Link from 'next/link';
import {
  ShieldCheck, GraduationCap, Camera, HeartHandshake, Footprints, Home as HomeIcon, Scissors, PartyPopper,
  CalendarCheck, UserCheck, MapPin, ChevronDown, ArrowRight, PawPrint, CheckCircle2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { inr, fmtDateTime, label, type Row } from '@/lib/utils';
import { StatusBadge } from '@/components/ui';

export const revalidate = 300;

const FAQ: Array<[string, string]> = [
  ['Who actually looks after my pet?', 'Only handlers who work with Petixa. Each one is interviewed, verified and trained by our team before taking a first booking. We do not list freelancers.'],
  ['How will I know my pet is okay during a visit?', 'Your handler checks in when they arrive, posts a note and a photo during the visit, and checks out when they finish. You see all of it on your booking page as it happens.'],
  ['How do I pay?', 'Pay by UPI QR, by card or UPI through Razorpay, or in cash. Your booking is confirmed once we see the payment. You get a printable receipt for every booking.'],
  ['Which cities do you serve?', 'Bengaluru, Bhilai and Raipur. We open a new city only after we have trained a local team of handlers and a city host.'],
  ['What if my pet has a medical condition or special diet?', 'Add it to your pet profile once. Your handler sees the temperament, diet and medical notes before every visit.'],
  ['Can I cancel a booking?', 'Yes. You can cancel any booking that has not started from its page. If you have already paid, our team will contact you about the refund.'],
  ['What is Aasra Ghar?', 'Aasra Ghar is our rescue foster wing. We rescue street and surrendered animals, treat and vaccinate them, and place them with foster families until they are adopted.'],
];

const ICONS: Record<string, typeof Footprints> = { walking: Footprints, boarding: HomeIcon, grooming: Scissors, event: PartyPopper };

export default async function Landing() {
  const supabase = await createClient();
  const [{ data: services }, { data: rescues }] = await Promise.all([
    supabase.from('services').select('*').eq('is_active', true).order('base_price_inr'),
    supabase.from('aasra_ghar_rescues').select('*').eq('foster_status', 'needs_foster').order('created_at', { ascending: false }).limit(3),
  ]);

  const byCat = (cat: string) => (services ?? []).filter((s: Row) => s.category === cat);
  const cats: Array<{ key: string; title: string; blurb: string }> = [
    { key: 'walking', title: 'Dog walking', blurb: 'Thirty or sixty minutes with a handler who knows your dog’s pace, with a photo at pickup and drop.' },
    { key: 'boarding', title: 'Boarding', blurb: 'Stays in a verified handler home or partner resort, with daily updates and photos.' },
    { key: 'grooming', title: 'Grooming', blurb: 'Bath, brush, nails and ears with gentle products, at your home or ours.' },
    { key: 'event', title: 'Community events', blurb: 'Weekend meet-ups like Paint with Puppies, hosted by our team in your city.' },
  ];
  const events = (services ?? []).filter((s: Row) => s.category === 'event' && s.event_starts_at && new Date(s.event_starts_at) > new Date());

  return (
    <>
      {/* HERO */}
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
              <MapPin className="h-3.5 w-3.5" /> Bengaluru · Bhilai · Raipur
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Your pet deserves a handler we have <span className="text-brand">trained ourselves.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">
              Dog walking, boarding, grooming and pet events, done only by vetted Petixa handlers. You get a check-in note and a photo for every visit, so you are never left wondering.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="btn-primary btn-lg">
                Book a handler <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#how" className="btn-outline btn-lg">See how it works</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
              {['Identity-verified handlers', 'Photo check-in and check-out', 'Pay by UPI, card or cash'].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="card overflow-hidden shadow-xl shadow-red-100">
              <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-red-100">Booking PTX-2612-1002</p>
                  <p className="font-bold">60-minute Dog Walk · Bruno</p>
                </div>
                <span className="badge bg-white text-brand">In progress</span>
              </div>
              <ol className="space-y-5 p-5">
                {[
                  ['4:02 pm', 'Handler checked in', 'Picked Bruno up at the gate. He is in a great mood.'],
                  ['4:30 pm', 'Update from your handler', 'Water break at the park. Keeping it slow for his hip.'],
                  ['5:03 pm', 'Handler checked out', 'Home safe, fresh water in his bowl.'],
                ].map(([t, h, b]) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                    <div>
                      <p className="text-sm font-semibold">{h} <span className="font-normal text-gray-500">· {t}</span></p>
                      <p className="text-sm text-gray-600">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* WHY TRAINED HANDLERS */}
      <section className="container-page py-16 md:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-brand">Why trained handlers matter</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Handing over your pet is a big ask. We treat it that way.</h2>
          <p className="mt-3 text-gray-600">Most pet care apps list whoever signs up. We do the opposite: fewer people, trained properly, answerable to one team.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [ShieldCheck, 'Vetted before the first visit', 'Identity and address checks, references, and an in-person interview with our city team.'],
            [GraduationCap, 'Trained by Petixa', 'Leash handling, dog body language, basic first aid and how to handle a nervous or reactive dog.'],
            [Camera, 'Proof on every visit', 'Timestamped check-in and check-out with photos, so you can see your pet is fine.'],
            [HeartHandshake, 'One team is accountable', 'If something goes wrong, you talk to Petixa, not to a stranger you found online.'],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <div key={t as string} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-soft text-brand"><I className="h-5 w-5" /></span>
                <h3 className="mt-4 font-bold">{t as string}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SERVICES + EVENTS */}
      <section id="services" className="scroll-mt-20 border-y border-line bg-gray-50 py-16 md:py-20">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-wide text-brand">Services and events</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Everyday care, and days out for you and your pet</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c) => {
              const list = byCat(c.key);
              const min = list.length ? Math.min(...list.map((s: Row) => s.base_price_inr)) : null;
              const I = ICONS[c.key];
              return (
                <div key={c.key} className="card flex flex-col p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand text-white"><I className="h-5 w-5" /></span>
                  <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{c.blurb}</p>
                  {min !== null && <p className="mt-4 text-sm"><span className="text-gray-500">from</span> <span className="text-xl font-extrabold">{inr(min)}</span></p>}
                </div>
              );
            })}
          </div>
          {events.length > 0 && (
            <div className="mt-10">
              <h3 className="font-bold">Coming up</h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {events.map((e: Row) => (
                  <div key={e.id} className="card flex items-center justify-between gap-4 p-5">
                    <div>
                      <p className="font-bold">{e.title}</p>
                      <p className="text-sm text-gray-600">{e.city} · {fmtDateTime(e.event_starts_at)}</p>
                    </div>
                    <p className="whitespace-nowrap text-lg font-extrabold text-brand">{inr(e.base_price_inr)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="container-page scroll-mt-20 py-16 md:py-20">
        <p className="text-sm font-bold uppercase tracking-wide text-brand">How it works</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">From booking to photo update in four steps</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            [PawPrint, 'Add your pet', 'Breed, age, vaccinations, temperament and any dietary or medical notes.'],
            [CalendarCheck, 'Choose a service', 'Pick a walk, stay, grooming or event and a time that suits you.'],
            [UserCheck, 'We assign a handler', 'A trained handler from your city is assigned and you are notified.'],
            [Camera, 'Follow along', 'Check-in notes and photos appear live on your booking. Download your receipt after.'],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof PawPrint;
            return (
              <div key={t as string} className="relative">
                <span className="text-5xl font-extrabold text-red-100">{i + 1}</span>
                <span className="mt-2 grid h-10 w-10 place-items-center rounded-lg bg-brand-soft text-brand"><I className="h-5 w-5" /></span>
                <h3 className="mt-3 font-bold">{t as string}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AASRA GHAR */}
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-wide text-red-400">Aasra Ghar</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Every rescue needs a home to heal in</h2>
              <p className="mt-3 text-gray-300">Aasra Ghar is Petixa’s rescue foster wing. We treat and vaccinate rescued animals, then place them with foster families until they are adopted.</p>
            </div>
            <Link href="/aasra-ghar" className="btn bg-white text-ink hover:bg-gray-100">Meet all the animals <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(rescues ?? []).map((r: Row) => (
              <Link key={r.id} href={`/aasra-ghar/${r.id}`} className="rounded-xl border border-white/15 bg-white/5 p-6 transition hover:border-red-400">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xl font-bold">{r.animal_name}</p>
                    <p className="text-sm text-gray-300">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p>
                  </div>
                  <StatusBadge status={r.foster_status} />
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-gray-300">{r.story}</p>
                <p className="mt-4 flex items-center gap-1 text-xs font-semibold text-red-300"><MapPin className="h-3.5 w-3.5" />{r.city}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-page scroll-mt-20 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-brand">Questions</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Things people ask before they book</h2>
          <div className="mt-8 divide-y divide-line rounded-xl border border-line">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-brand transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page">
        <div className="rounded-2xl bg-brand px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Book your first visit today</h2>
          <p className="mx-auto mt-3 max-w-xl text-red-50">Set up your pet’s profile in a minute and see which handler is assigned to you.</p>
          <Link href="/signup" className="btn mt-6 bg-white px-6 py-3.5 text-base text-brand hover:bg-red-50">Create your account</Link>
        </div>
      </section>
    </>
  );
}
