import { completeOnboarding } from '@/app/actions/auth';
import { Field, Flash, SelectField } from '@/components/ui';
import { requireUser } from '@/lib/utils';
import LocationFields from '@/components/LocationFields';
import PhotoInput from '@/components/PhotoInput';
import { getPartner } from '@/lib/jobs';

export const metadata = { title: 'Welcome to Petixa' };

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const sp = await searchParams;
  const { profile, user, supabase } = await requireUser('/onboarding');
  // Partners skip the pet section: they get their own jobs app.
  const partner = !!(await getPartner(supabase, user.id));
  const meta = (user.user_metadata ?? {}) as Record<string, string>;
  // Sign-up already asks for mobile and address, so show them folded up when we have them.
  const known = !!(profile.phone && (profile.pincode ?? meta.pincode) && profile.city && (profile.state ?? meta.state) && (profile.locality ?? meta.locality));
  const where = [profile.locality ?? meta.locality, profile.city].filter(Boolean).join(', ');
  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold text-brand">One last step</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{partner ? 'Let us get to know you' : 'Let us get to know you and your pet'}</h1>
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
            {!partner && (
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="wants_handler" className="mt-1 h-4 w-4 accent-brand" />
              <span>I would also like to apply to become a Petixa partner. Our team will contact you about training.</span>
            </label>
            )}
          </section>
          {!partner && (
          <section className="card space-y-4 p-6">
            <div>
              <h2 className="font-semibold">Your pet</h2>
              <p className="text-xs text-gray-500">Partners use these to recognise and care for your pet. All fields are needed.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="pet_name" label="Pet name" required placeholder="Bruno" />
              <SelectField name="pet_species" label="Pet type" options={[{ value: 'dog', label: 'Dog' }, { value: 'cat', label: 'Cat' }, { value: 'other', label: 'Other' }]} defaultValue="dog" />
              <div>
                <label htmlFor="pet_dob" className="label">Date of birth</label>
                <input id="pet_dob" name="pet_dob" type="date" required max={new Date().toISOString().slice(0, 10)} className="input" />
                <p className="mt-1 text-xs text-gray-500">If you are not sure, pick your best guess.</p>
              </div>
              <Field name="pet_breed" label="Breed (optional)" placeholder="Labrador, Indie, Shih Tzu…" />
            </div>
            <div>
              <label htmlFor="pet_marks" className="label">A mark to identify them</label>
              <input id="pet_marks" name="pet_marks" required minLength={2} maxLength={300} className="input" placeholder="White patch on the chest, left ear folds down" />
            </div>
            <div>
              <label htmlFor="pet_photo" className="label">Photo of your pet</label>
              <PhotoInput id="pet_photo" name="pet_photo" required className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-brand-soft file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand" />
              <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP. Big phone photos are made smaller for you.</p>
            </div>
          </section>
          )}
          <button className="btn-primary btn-lg w-full">Finish sign-up</button>
        </form>
      </div>
    </div>
  );
}
