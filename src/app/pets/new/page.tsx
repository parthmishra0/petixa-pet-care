import Link from 'next/link';
import { createPet } from '@/app/actions/pets';
import PetForm from '@/components/PetForm';
import { Flash, PageHeader } from '@/components/ui';
import { requireUser } from '@/lib/utils';

export const metadata = { title: 'Add a pet' };

export default async function NewPet({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  await requireUser('/pets/new');
  return (
    <div className="container-page max-w-2xl py-10">
      <Link href="/pets" className="text-sm font-medium text-brand hover:underline">← Back to my pets</Link>
      <div className="mt-3"><PageHeader title="Add a pet" /></div>
      <Flash error={sp.error} />
      <PetForm action={createPet} submitLabel="Save pet" />
    </div>
  );
}
