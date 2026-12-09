import Link from 'next/link';
import { PawPrint, Plus, Syringe } from 'lucide-react';
import { requireUser, label, type Row } from '@/lib/utils';
import { Empty, Flash, PageHeader } from '@/components/ui';

export const metadata = { title: 'My pets' };

export default async function PetsPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await requireUser('/pets');
  const { data: pets } = await supabase.from('pets').select('*').eq('owner_id', user.id).order('created_at');
  return (
    <div className="container-page py-10">
      <PageHeader
        title="My pets"
        subtitle="Your handler sees these details before every visit."
        action={<Link href="/pets/new" className="btn-primary"><Plus className="h-4 w-4" />Add a pet</Link>}
      />
      <Flash error={sp.error} message={sp.message} />
      {!pets?.length ? (
        <Empty title="No pets yet" hint="Add your pet’s details once and use them for every booking." href="/pets/new" cta="Add your first pet" />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((p: Row) => (
            <Link key={p.id} href={`/pets/${p.id}`} className="card overflow-hidden transition hover:border-brand">
              <div className="grid h-40 place-items-center bg-brand-soft">
                {p.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.photo_url} alt={p.name} className="h-full w-full object-cover" />
                ) : (
                  <PawPrint className="h-12 w-12 text-brand" />
                )}
              </div>
              <div className="p-5">
                <p className="text-lg font-bold">{p.name}</p>
                <p className="text-sm text-gray-600">{label(p.species)}{p.breed ? ` · ${p.breed}` : ''}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-gray-600">
                  <Syringe className="h-3.5 w-3.5 text-brand" />Vaccinations: {label(p.vaccination_status)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
