import Link from 'next/link';
import BookingWizard from '@/components/BookingWizard';
import { PageHeader } from '@/components/ui';
import { redirect } from 'next/navigation';
import { BOOKINGS_OPEN } from '@/lib/launch';
import { requireUser } from '@/lib/utils';

export const metadata = { title: 'Book a service' };

export default async function NewBooking({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!BOOKINGS_OPEN) redirect('/');
  const sp = await searchParams;
  const { supabase, user, profile } = await requireUser('/bookings/new');
  const [{ data: services }, { data: pets }, { data: last }] = await Promise.all([
    supabase.from('services').select('*').eq('is_active', true).order('base_price_inr'),
    supabase.from('pets').select('id, name, species, breed').eq('owner_id', user.id).order('created_at'),
    supabase.from('bookings').select('address').eq('parent_id', user.id).order('created_at', { ascending: false }).limit(1),
  ]);
  return (
    <div className="container-page max-w-3xl py-10">
      <Link href="/bookings" className="text-sm font-medium text-brand hover:underline">← Back to bookings</Link>
      <div className="mt-3"><PageHeader title="Book a service" subtitle="Choose what you need and we will assign a trained partner near your home." /></div>
      <BookingWizard
        services={services ?? []}
        pets={pets ?? []}
        defaultArea={{ pincode: (profile as { pincode?: string }).pincode ?? '', locality: (profile as { locality?: string }).locality ?? '', city: profile.city ?? '' }}
        defaultAddress={last?.[0]?.address ?? ''}
        error={sp.error}
      />
    </div>
  );
}
