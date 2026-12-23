import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import Pagri from '@/components/pagri/Pagri';
import StepList from '@/components/StepList';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { Check, MapPin, PawPrint, HeartHandshake } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { label, type Row } from '@/lib/utils';
import { StatusBadge } from '@/components/ui';

export const generateMetadata = () => pageMeta({ title: 'Aasra Ghar temporary foster network', description: 'Aasra Ghar is Petixa’s temporary foster home network of local families. Offer a small safe space to a rescued dog or cat for a few days, or contact us as an NGO or rescuer.', path: '/aasra-ghar' });

const STEPS = [
  ['A rescuer or NGO reaches out', 'A partner NGO or rescuer contacts Petixa about a dog or cat that needs a safe place for a few days. We note the animal’s age, health and temperament.'],
  ['We place the animal with a verified foster', 'We match by city, available space and the animal’s needs, then connect the foster with the rescuer. Every foster has been reviewed and has shared photos of their home.'],
  ['Back to the NGO, or home for good', 'When the NGO is ready, the animal goes back. If the foster family gets attached, they can choose to adopt, and we help with that conversation.'],
];

export default async function AasraGhar({ searchParams }: { searchParams: Promise<{ city?: string; status?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  let q = supabase.from('aasra_ghar_rescues').select('*').order('created_at', { ascending: false });
  const place = (sp.city ?? '').trim().slice(0, 60).replace(/[%,()]/g, '');
  if (place) q = q.ilike('city', `%${place}%`);
  if (sp.status && ['needs_foster', 'in_foster', 'adopted'].includes(sp.status)) q = q.eq('foster_status', sp.status);
  const { data: rescues } = await q;

  return (
    <div>
      <PageHero title={<><span lang="hi" className="mb-3 block font-deva text-[1.15em]">आसरा घर</span>A safe place for a few days can change what happens next.</>} color="#197037"
        text="Aasra Ghar is Petixa’s temporary foster home network. If you have even a small, safe space at home, you can give a rescued dog or cat somewhere to rest while the rescue team plans the next step."
        aside={<Pagri color="#EA3829" wraps={4} className="mx-auto hidden w-80 lg:-mb-24 lg:block" />}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/aasra-ghar/apply" className="btn btn-lg bg-white text-ink hover:bg-white/90 focus-visible:ring-white">Join as a foster home</Link>
          <Link href="/aasra-ghar/request" className="btn btn-lg border-2 border-white/70 text-white hover:bg-white/15 focus-visible:ring-white">Request foster help for an animal</Link>
        </div>
      </PageHero>

      <div className="container-page">
        <dl className="grid gap-8 py-12 sm:grid-cols-3">
          {[['Any small space', 'A room, a balcony with a grille, a quiet corner'], ['A few days', 'Short stays, not open-ended commitments'], ['Adopt if you wish', 'Entirely your choice']].map(([t, d]) => (
            <div key={t} className="border-t-4 border-aasra pt-4"><dt className="font-display text-2xl font-bold">{t}</dt><dd className="mt-1 text-lg text-muted">{d}</dd></div>
          ))}
        </dl>
        <section id="how" className="scroll-mt-24 py-10">
          <h2 className="max-w-2xl text-4xl leading-none sm:text-5xl">From a rescuer’s call to a foster’s doorstep</h2>
          <StepList steps={STEPS.map(([t, d]) => [t, d] as const)} />
        </section>
        <section id="paths" className="scroll-mt-24 grid gap-5 py-10 md:grid-cols-2">
          {[
            { t: 'If you want to foster', href: '/aasra-ghar/apply', cta: 'Join as a foster home', cls: 'bg-aasra-soft', list: ['You do not need a big home. A safe room, a closed balcony or a spare corner is enough.', 'You choose dogs, cats or both, and how long you can host.', 'Everyone you live with needs to agree.', 'You apply once with details and at least 3 photos of your space. Only our team sees them.', 'We review every application before anyone is placed with you.'] },
            { t: 'If you run an NGO or rescue', href: '/aasra-ghar/request', cta: 'Request foster help', cls: 'border-2 border-line', list: ['Tell us about the animal and how many days you need. We find a verified foster near you.', 'You stay in charge of the animal’s care plan and take the animal back when you are ready.', 'We handle introductions and follow-up so you are not chasing people on WhatsApp.', 'Fosters who want to adopt are guided through it with you.'] },
          ].map((x) => (
            <div key={x.href} className={`flex flex-col rounded-[2rem] p-6 sm:p-10 ${x.cls}`}>
              <h2 className="text-3xl">{x.t}</h2>
              <ul className="mb-8 mt-5 space-y-3 text-lg leading-snug">{x.list.map((l) => <li key={l} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-aasra" aria-hidden />{l}</li>)}</ul>
              <Link href={x.href} className="btn-primary btn-lg mt-auto self-start">{x.cta}</Link>
            </div>
          ))}
        </section>
        <section id="animals" className="scroll-mt-24 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl leading-none sm:text-5xl">Waiting for a safe place</h2>
          </div>
          <form className="flex flex-wrap items-end gap-3" method="get">
            <div><label htmlFor="city" className="label">Neighbourhood or city</label><input id="city" name="city" defaultValue={sp.city ?? ''} placeholder="Any area" className="input" /></div>
            <div><label htmlFor="status" className="label">Status</label><select id="status" name="status" defaultValue={sp.status ?? ''} className="input"><option value="">All</option><option value="needs_foster">Needs a foster home</option><option value="in_foster">In foster care</option><option value="adopted">Adopted</option></select></div>
            <button className="btn-outline">Filter</button>
            {(sp.city || sp.status) && <Link href="/aasra-ghar" className="btn-ghost">Clear</Link>}
          </form>
        </div>

        {!rescues?.length ? (
          <div className="mt-8 rounded-[var(--r-card)] border border-line p-10 text-center">
            <HeartHandshake className="mx-auto h-6 w-6 text-slate-400" />
            <p className="mt-3 font-semibold">No animals match right now</p>
            <p className="mt-1 text-sm text-muted">Join the network now and we will reach out as soon as a rescuer needs a foster in your neighbourhood.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rescues.map((r: Row) => (
              <Link key={r.id} href={`/aasra-ghar/${r.id}`} className="card lift overflow-hidden">
                <div className="grid h-48 place-items-center bg-surface">
                  {r.photo_url ? <Photo src={r.photo_url} alt={r.animal_name} /> : <PawPrint className="h-10 w-10 text-slate-300" />}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div><p className="text-lg font-semibold">{r.animal_name}</p><p className="text-sm text-muted">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p></div>
                    <StatusBadge status={r.foster_status} />
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink">{r.story}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5" />{r.city}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        </section>
      </div>
    </div>
  );
}
