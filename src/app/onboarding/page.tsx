import { completeOnboarding } from '@/app/actions/auth';
import { Field, Flash, SelectField } from '@/components/ui';
import { requireUser } from '@/lib/utils';
import LocationFields from '@/components/LocationFields';

export const metadata = { title: 'Welcome to Petixa' };

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const sp = await searchParams;
  const { profile, user } = await requireUser('/onboarding');
  const meta = (user.user_metadata ?? {}) as Record<string, string>;
  // Sign-up already asks for mobile and address, so show them folded up when we have them.
  const known = !!(profile.phone && (profile.pincode ?? meta.pincode) && profile.city && (profile.state ?? meta.state) && (profile.locality ?? meta.locality));
  const where = [profile.locality ?? meta.locality, profile.city].filter(Boolean).join(', ');
  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-brand">One last step</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Let us get to know you and your pet</h1>
        <p className="mt-2 text-sm text-gray-600">This helps your partner arrive prepared. You can edit everything later.</p>
        <form action={completeOnboarding} className="mt-6 space-y-6">
          <input type="hidden" name="next" value={sp.next ?? ''} />
          <Flash error={sp.error} />
          <section className="card space-y-4 p-6">
            <h2 className="font-semibold">About you</h2>
            <details open={!known} className="group">
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-[var(--r-input)] bg-sunken px-4 py-3 text-sm ${known ? '' : 'hidden'}`}>
                <span><span className="font-semibold">{profile.phone}</span>{where && <span className="text-muted"> · {where}</span>}</span>
                <span className="font-semibold text-brand group-open:hidden">Edit</span>
              </summary>
              <div className="space-y-4 group-open:mt-4">
                <Field name="phone" label="Mobile number" type="tel" required defaultValue={profile.phone} placeholder="98450 12345" />
                <LocationFields gps defaults={{ pincode: profile.pincode ?? meta.pincode ?? '', city: profile.city ?? '', state: profile.state ?? meta.state ?? '', area: profile.locality ?? meta.locality ?? '' }} />
              </div>
            </details>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="wants_handler" className="mt-1 h-4 w-4 accent-brand" />
              <span>I would also like to apply to become a Petixa partner. Our team will contact you about training.</span>
            </label>
          </section>
          <section className="card space-y-4 p-6">
            <div>
              <h2 className="font-semibold">Your first pet</h2>
              <p className="text-xs text-gray-500">Optional. You can skip this and add pets later.</p>
            </div>
            <Field name="pet_name" label="Pet name" />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField name="pet_species" label="Species" options={['dog', 'cat', 'other']} defaultValue="dog" />
              <Field name="pet_breed" label="Breed" placeholder="Labrador, Indie, Shih Tzu…" />
              <Field name="pet_age_months" label="Age in months" type="number" />
              <SelectField name="pet_vaccination" label="Vaccinations" options={['up_to_date', 'due_soon', 'overdue', 'unknown']} defaultValue="unknown" />
            </div>
          </section>
          <button className="btn-primary btn-lg w-full">Finish and go to my dashboard</button>
        </form>
      </div>
    </div>
  );
}
