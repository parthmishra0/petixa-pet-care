import { pageMeta } from '@/lib/seo';
import { HomeShelter, PawTrail } from '@/components/art';
import Link from 'next/link';
import Accordion from '@/components/Accordion';
import Photo from '@/components/Photo';
import { MapPin, PawPrint, Home as HomeIcon, Building2, HeartHandshake, ArrowRight } from 'lucide-react';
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
      <section className="relative overflow-x-clip border-b border-line bg-white">
        <div className="container-page grid gap-12 py-16 md:grid-cols-[1.2fr_1fr] md:items-end md:py-24">
          <div>
            <p className="eyebrow">Aasra Ghar</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl">A safe place for a few days can change what happens next.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">Aasra Ghar is Petixa’s temporary foster home network. If you have even a small, safe space at home, you can give a rescued dog or cat somewhere to rest while the rescue team plans the next step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/aasra-ghar/apply" className="btn-primary btn-lg">Join as a Foster Home <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/aasra-ghar/request" className="btn-outline btn-lg">NGO / Rescuer: Request Foster Help</Link>
            </div>
          </div>
          <div>
          <HomeShelter className="mx-auto mb-8 w-full max-w-[21rem]" />
          <dl className="grid grid-cols-3 divide-x divide-line border-y border-line text-sm">
            {[['Any small space', 'A room, a balcony with a grille, a quiet corner'], ['A few days', 'Short stays, not open-ended commitments'], ['Adopt if you wish', 'Entirely your choice']].map(([t, d]) => (
              <div key={t} className="px-4 py-5 first:pl-0"><dt className="font-semibold">{t}</dt><dd className="mt-1 text-slate-600">{d}</dd></div>
            ))}
          </dl>
          </div>
        </div>
      </section>
      <div className="relative -mb-6 overflow-x-clip"><PawTrail n={10} kinds="mixed" tone="text-sage/35" amp={20} height={70} /></div>

      <section className="container-page py-10">
        <Accordion items={[
          { id: 'how', title: 'How it works', node: <>      <section className="container-page section">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">From a rescuer’s call to a foster’s doorstep</h2>
        <ol className="mt-12 grid border-t border-line md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <span className="text-sm font-medium tabular-nums text-brand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

</> },
          { id: 'paths', title: 'Foster at home, or request help as an NGO', node: <>      <section className="border-y border-line bg-surface">
        <div className="container-page section grid gap-12 md:grid-cols-2">
          <div>
            <HomeIcon className="h-5 w-5 text-brand" />
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">If you want to foster</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {['You do not need a big home. A safe room, a closed balcony or a spare corner is enough.', 'You choose dogs, cats or both, and how long you can host.', 'Everyone you live with needs to agree.', 'You apply once with details and at least 3 photos of your space. Only our team sees them.', 'We review every application before anyone is placed with you.'].map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />{x}</li>)}
            </ul>
            <Link href="/aasra-ghar/apply" className="btn-primary mt-7">Join as a Foster Home</Link>
            <div className="mt-6 max-w-[16rem]"><PawTrail n={5} amp={10} height={50} width={320} size={16} /></div>
          </div>
          <div>
            <Building2 className="h-5 w-5 text-brand" />
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">If you run an NGO or rescue</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {['Tell us about the animal and how many days you need. We find a verified foster near you.', 'You stay in charge of the animal’s care plan and take the animal back when you are ready.', 'We handle introductions and follow-up so you are not chasing people on WhatsApp.', 'Fosters who want to adopt are guided through it with you.'].map((x) => <li key={x} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink" />{x}</li>)}
            </ul>
            <Link href="/aasra-ghar/request" className="btn-primary mt-7">NGO / Rescuer: Request Foster Help</Link>
          </div>
        </div>
      </section>

</> },
          { id: 'animals', title: 'Animals waiting for a safe place', open: !!(sp.city || sp.status), node: <>      <section className="container-page section">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Animals right now</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Waiting for a safe place</h2>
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
            <p className="mt-1 text-sm text-slate-600">Join the network now and we will reach out as soon as a rescuer needs a foster in your neighbourhood.</p>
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
                    <div><p className="text-lg font-semibold">{r.animal_name}</p><p className="text-sm text-slate-600">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p></div>
                    <StatusBadge status={r.foster_status} />
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-700">{r.story}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" />{r.city}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
</> },
        ]} />
      </section>
    </div>
  );
}
