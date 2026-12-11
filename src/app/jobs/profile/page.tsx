import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Camera } from 'lucide-react';
import { getSessionProfile } from '@/lib/utils';
import { getPartner, SERVICE_LABEL } from '@/lib/jobs';
import { Flash } from '@/components/ui';
import PartnerPhotos from '@/components/PartnerPhotos';
import { savePartnerPhotos } from '@/app/actions/providers';
import { PawTrail } from '@/components/art';

export const metadata = { title: 'Partner profile' };
export const dynamic = 'force-dynamic';

export default async function PartnerProfile({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await getSessionProfile();
  if (!user) redirect('/login?next=/jobs/profile');
  const partner = await getPartner(supabase, user.id);
  if (!partner) redirect('/providers/apply');
  const photos = partner.photos ?? [];

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip bg-page pb-28 lg:pb-12">
      <PawTrail className="pointer-events-none absolute -right-10 top-24 w-72 rotate-90 opacity-60" n={6} />
      <div className="container-page relative max-w-xl pt-5">
        <Link href="/jobs" className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Back to jobs"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
        <p className="mt-5 text-sm font-semibold text-brand">Partner profile</p>
        <h1 className="text-3xl font-semibold tracking-tight">{partner.full_name}</h1>
        <p className="mt-1 text-muted">{SERVICE_LABEL[partner.provider_type] ?? 'Partner'}{partner.starting_rate_inr ? ` · from ₹${partner.starting_rate_inr}` : ''}</p>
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
      </div>
    </div>
  );
}
