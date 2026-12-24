import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Camera } from 'lucide-react';
import { getSessionProfile } from '@/lib/utils';
import { getPartner } from '@/lib/jobs';
import { Field, Flash, SelectField, TextArea } from '@/components/ui';
import { DAY_LABEL, PET_LABEL, TYPE_META, type ProviderType } from '@/lib/providers';
import PartnerPhotos from '@/components/PartnerPhotos';
import { savePartnerDetails, savePartnerPhotos } from '@/app/actions/providers';
import { PawTrail } from '@/components/art';

export const metadata = { title: 'Partner profile' };
export const dynamic = 'force-dynamic';

export default async function PartnerProfile({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await getSessionProfile();
  if (!user) redirect('/login?next=/jobs/profile');
  const partner = await getPartner(supabase, user.id);
  if (!partner) redirect('/join');
  const photos = partner.photos ?? [];

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip bg-page pb-28 lg:pb-12">
      <PawTrail className="pointer-events-none absolute -right-10 top-24 w-72 rotate-90 opacity-60" n={6} />
      <div className="container-page relative max-w-xl pt-5">
        <Link href="/jobs" className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Back to jobs"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
        <p className="mt-5 text-sm font-semibold text-brand">Partner profile</p>
        <h1 className="text-3xl font-semibold tracking-tight">{partner.full_name}</h1>
        <p className="mt-1 text-muted">{TYPE_META[partner.provider_type as ProviderType]?.label ?? 'Partner'}{partner.starting_rate_inr ? ` · from ₹${partner.starting_rate_inr}` : ''}</p>
        <div className="mt-4"><Flash error={sp.error} message={sp.message} /></div>

        <form action={savePartnerPhotos} className="mt-4 rounded-[1.75rem] bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><Camera className="h-5 w-5" aria-hidden /></span>
            <div>
              <h2 className="text-lg font-semibold">Your photos</h2>
              <p className="text-sm text-muted">Pet parents swipe through these on your card. Add 4 to 8 clear photos of yourself, ideally with pets.</p>
            </div>
          </div>
          <div className="mt-4"><PartnerPhotos userId={user.id} initial={photos} /></div>
          <button className="btn-primary btn-lg mt-5 w-full">Save photos</button>
        </form>

        {/* Once approved, what pet parents see was reviewed by Petixa, so it is changed through the team. */}
        {!['approved', 'rejected'].includes(partner.status) && (
          <form action={savePartnerDetails} className="mt-4 space-y-4 rounded-[1.75rem] bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Your price and days</h2>
            <Field name="starting_rate_inr" label="Your price for one visit (₹)" type="number" required defaultValue={partner.starting_rate_inr} placeholder="250" />
            <Field name="area" label="Your area" required defaultValue={partner.area === partner.city ? '' : partner.area} placeholder="Indiranagar" />
            <SelectField name="pet_types" label="Pets you look after" required options={Object.entries(PET_LABEL).map(([value, label]) => ({ value, label }))} defaultValue={partner.pet_types} />
            <Field name="experience_years" label="Years of experience with pets" type="number" required defaultValue={partner.experience_years} />
            <fieldset>
              <legend className="label">Days you are free</legend>
              <div className="flex flex-wrap gap-2">
                {Object.entries(DAY_LABEL).map(([k, v]) => (
                  <label key={k} className="flex min-h-11 cursor-pointer items-center rounded-[var(--r-btn)] border-2 border-line px-4 font-semibold transition-colors duration-150 hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand">
                    <input type="checkbox" name={`day_${k}`} defaultChecked={partner.available_days?.includes(k)} className="sr-only" />{v}
                  </label>
                ))}
              </div>
            </fieldset>
            <TextArea name="bio" label="A few words about you" rows={3} required defaultValue={partner.bio} placeholder="I grew up with two Labradors and walk my neighbour's dog every morning." />
            <button className="btn-primary btn-lg w-full">Save details</button>
          </form>
        )}
      </div>
    </div>
  );
}
