import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { MapPin, PawPrint, Syringe } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { CITIES, label, type Row } from '@/lib/utils';
import { PageHeader, StatusBadge } from '@/components/ui';

export const generateMetadata = () => pageMeta({ title: 'Aasra Ghar rescue hub', description: 'Meet the rescued animals at Aasra Ghar, Petixa’s rescue foster wing, waiting for a foster home or a family in Bengaluru, Bhilai and Raipur.', path: '/aasra-ghar' });

export default async function AasraGhar({ searchParams }: { searchParams: Promise<{ city?: string; status?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  let q = supabase.from('aasra_ghar_rescues').select('*').order('created_at', { ascending: false });
  if (sp.city && (CITIES as readonly string[]).includes(sp.city)) q = q.eq('city', sp.city);
  if (sp.status && ['needs_foster', 'in_foster', 'adopted'].includes(sp.status)) q = q.eq('foster_status', sp.status);
  const { data: rescues } = await q;

  return (
    <div className="container-page py-10">
      <PageHeader
        title="Aasra Ghar"
        subtitle="Petixa’s rescue foster wing. Every animal here has been treated and vaccinated, and is waiting for a foster home or a family."
      />
      <form className="card mb-8 flex flex-wrap items-end gap-3 p-4" method="get">
        <div>
          <label htmlFor="city" className="label">City</label>
          <select id="city" name="city" defaultValue={sp.city ?? ''} className="input">
            <option value="">All cities</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="label">Status</label>
          <select id="status" name="status" defaultValue={sp.status ?? ''} className="input">
            <option value="">All</option>
            <option value="needs_foster">Needs a foster home</option>
            <option value="in_foster">In foster care</option>
            <option value="adopted">Adopted</option>
          </select>
        </div>
        <button className="btn-primary">Filter</button>
        {(sp.city || sp.status) && <Link href="/aasra-ghar" className="btn-ghost">Clear</Link>}
      </form>

      {!rescues?.length ? (
        <div className="card p-10 text-center text-gray-600">No animals match those filters right now.</div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rescues.map((r: Row) => (
            <Link key={r.id} href={`/aasra-ghar/${r.id}`} className="card overflow-hidden transition hover:border-brand">
              <div className="grid h-44 place-items-center bg-brand-soft">
                {r.photo_url ? (
                  <Photo src={r.photo_url} alt={r.animal_name} />
                ) : (
                  <PawPrint className="h-14 w-14 text-brand" />
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-lg font-bold">{r.animal_name}</p>
                    <p className="text-sm text-gray-600">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p>
                  </div>
                  <StatusBadge status={r.foster_status} />
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-700">{r.story}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-gray-600">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-brand" />{r.city}</span>
                  <span className="flex items-center gap-1"><Syringe className="h-3.5 w-3.5 text-brand" />{r.health_status ? r.health_status.split(',')[0] : 'Health check done'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
