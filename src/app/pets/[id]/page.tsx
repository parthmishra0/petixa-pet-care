import Link from 'next/link';
import { notFound } from 'next/navigation';
import { updatePet, deletePet } from '@/app/actions/pets';
import PetForm from '@/components/PetForm';
import { Flash, PageHeader } from '@/components/ui';
import { requireUser } from '@/lib/utils';

export const metadata = { title: 'Edit pet' };

export default async function EditPet({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const { supabase, user } = await requireUser(`/pets/${id}`);
  const { data: pet } = await supabase.from('pets').select('*').eq('id', id).eq('owner_id', user.id).maybeSingle();
  if (!pet) notFound();
  return (
    <div className="container-page max-w-2xl py-10">
      <Link href="/pets" className="text-sm font-medium text-brand hover:underline">← Back to my pets</Link>
      <div className="mt-3"><PageHeader title={pet.name} subtitle="Update the details your partner sees." /></div>
      <Flash error={sp.error} message={sp.message} />
      {pet.photo_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={pet.photo_url} alt={pet.name} className="mb-5 h-48 w-48 rounded-[var(--r-input)] border border-line object-cover" />
      )}
      <PetForm action={updatePet} pet={pet} submitLabel="Save changes" />
      <form action={deletePet} className="mt-6 flex items-center justify-between rounded-[var(--r-input)] border border-red-200 bg-red-50 p-4">
        <input type="hidden" name="id" value={pet.id} />
        <p className="text-sm text-red-800">Delete this profile. Past bookings are kept in your history.</p>
        <button className="btn-outline btn-sm border-red-300 text-red-700 hover:border-red-600">Delete pet</button>
      </form>
    </div>
  );
}
