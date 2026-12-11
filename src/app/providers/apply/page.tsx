import { pageMeta } from '@/lib/seo';
import { TrailLayer } from '@/components/art';
import Link from 'next/link';
import { applyProvider } from '@/app/actions/providers';
import { Field, Flash, SelectField, TextArea } from '@/components/ui';
import LocationFields from '@/components/LocationFields';
import { TYPE_META, DAY_LABEL, PET_LABEL, type ProviderType } from '@/lib/providers';
import { EXPERIENCE_WITH } from '@/lib/schemas';
import { CheckCircle2 } from 'lucide-react';
import { requireUser } from '@/lib/utils';
import { redirect } from 'next/navigation';
import { getPartner } from '@/lib/jobs';
import PartnerPhotos from '@/components/PartnerPhotos';

export const generateMetadata = () => pageMeta({ title: 'Apply to work with Petixa', description: 'Petixa hires and vets trained pet sitters, dog walkers and groomers. Apply in detail, pass a manual review and a one-on-one interview before a profile goes live.', path: '/providers/apply' });

const STEPS = [
  ['Detailed application', 'Experience, safety questions and commitments.'],
  ['Manual review', 'The Petixa team reads every application.'],
  ['Scheduled 1-on-1 interview', 'Shortlisted candidates only, before any approval.'],
  ['Mandatory Petixa training', 'Safe handling, leash control, pet behaviour and emergency response. Your profile goes live only after this.'],
];

const sect = 'rounded-[var(--r-card)] border border-line bg-white p-6 space-y-5';
const check = 'flex cursor-pointer items-start gap-3 text-sm';

export default async function Apply({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { supabase, user, profile } = await requireUser('/providers/apply');
  if (sp.message) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand" strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Application submitted</h1>
        <p className="mt-3 text-slate-600">{sp.message}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/dashboard" className="btn-primary">Go to my account</Link>
          <Link href="/" className="btn-outline">Back to home</Link>
        </div>
      </div>
    );
  }
  // Someone who has already applied manages their profile and photos from the partner app.
  if (profile.role !== 'admin' && (await getPartner(supabase, user.id))) redirect('/jobs/profile');
  return (
    <div className="relative overflow-x-clip">
    <TrailLayer className="-right-24 top-2 hidden w-[26rem] rotate-90 lg:block" n={7} amp={18} height={80} width={400} />
    <TrailLayer className="-left-24 top-[44rem] hidden w-[26rem] -rotate-90 lg:block" n={7} amp={18} height={80} width={400} flip />
    <div className="container-page relative max-w-3xl py-16 md:py-20">
      <p className="eyebrow">Work with Petixa</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Apply to become a Petixa partner</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Petixa hires and vets trained partners. This is not an open marketplace: every profile is reviewed and every candidate is interviewed before anyone is approved. Your application is linked to your Petixa account, and we ask for your neighbourhood location so we can match you with pet parents nearby. Your exact location is never shown publicly.</p>

      <ol className="mt-8 grid border-y border-line sm:grid-cols-4" aria-label="Vetting process">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="border-b border-line py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0">
            <span className="text-sm font-medium tabular-nums text-brand">{i + 1}.</span>
            <p className="mt-1 text-sm font-semibold">{t}</p>
            <p className="mt-0.5 text-sm text-slate-600">{d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8"><Flash error={sp.error} /></div>
      <form action={applyProvider} className="space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        <section className={sect}>
          <h2 className="text-base font-semibold tracking-tight">About you</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="full_name" label="Full name" required autoComplete="name" defaultValue={profile.full_name} />
            <SelectField name="provider_type" label="Service focus" options={(Object.keys(TYPE_META) as ProviderType[]).map((t) => ({ value: t, label: TYPE_META[t].label }))} required />
            <SelectField name="pet_types" label="Pets you look after" options={Object.entries(PET_LABEL).map(([value, label]) => ({ value, label }))} required />
            <div className="sm:col-span-2"><LocationFields gps localityLabel="Area or neighbourhood" defaults={{ pincode: profile.pincode ?? '', city: profile.city ?? '', state: profile.state ?? '', area: profile.locality ?? '' }} /></div>
            <Field name="phone" label="Mobile number" type="tel" required autoComplete="tel" placeholder="98450 12345" defaultValue={profile.phone} />
            <Field name="email" label="Email" type="email" required autoComplete="email" defaultValue={profile.email} />
            <Field name="experience_years" label="Years of experience" type="number" required defaultValue={0} />
            <Field name="starting_rate_inr" label="Starting rate (₹)" type="number" required hint="Your lowest price, shown on your card if approved." />
          </div>
          <Field name="headline" label="One-line headline" placeholder="Calm, reliable walker for small and senior dogs" />
          <TextArea name="bio" label="About you" rows={5} required placeholder="Your background with animals, how you work, and anything a pet parent should know." />
        </section>

        <section className={sect}>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Your photos</h2>
            <p className="mt-1 text-sm text-slate-600">Add at least 4 clear photos of yourself, ideally with pets. Pet parents swipe through them on your card, so a smiling face in good light works best.</p>
          </div>
          <PartnerPhotos userId={user.id} />
        </section>

        <section className={sect}>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Hands-on experience</h2>
            <p className="mt-1 text-sm text-slate-600">Tick everything you have real, practical experience with.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(EXPERIENCE_WITH).map(([k, v]) => (
              <label key={k} className={check}><input type="checkbox" name={`exp_${k}`} className="mt-0.5 h-4 w-4 accent-brand" />{v}</label>
            ))}
          </div>
        </section>

        <section className={sect}>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Scenario questions</h2>
            <p className="mt-1 text-sm text-slate-600">Both are required. Be specific: we read these closely and discuss them in the interview.</p>
          </div>
          <TextArea name="scenario_leash" label="What exact steps would you take if a dog slips its collar or reacts aggressively toward another dog during a walk?" rows={5} required />
          <TextArea name="scenario_sick" label="What would you do if a pet in your care suddenly vomits, gets injured, or refuses food?" rows={5} required />
        </section>

        <section className={sect}>
          <h2 className="text-base font-semibold tracking-tight">Safety and reliability</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="emergency_vet" label="Nearest emergency vet you know" required placeholder="Clinic name and area" />
            <Field name="backup_plan" label="Your backup plan if you are unavailable" required placeholder="Who covers, and how you tell the pet parent" />
          </div>
          <div className="space-y-3 border-t border-line pt-5">
            <label className={check}><input type="checkbox" name="agrees_id_check" required className="mt-0.5 h-4 w-4 accent-brand" />I will submit government ID for verification before I am approved.</label>
            <label className={check}><input type="checkbox" name="agrees_no_offleash" required className="mt-0.5 h-4 w-4 accent-brand" />I will never walk a dog off-leash in public.</label>
            <label className={check}><input type="checkbox" name="agrees_updates" required className="mt-0.5 h-4 w-4 accent-brand" />I will send regular photo or video updates during every visit.</label>
            <label className={check}><input type="checkbox" name="agrees_training" required className="mt-0.5 h-4 w-4 accent-brand" />I understand that after my form is reviewed, I must complete Petixa&apos;s manual interview and mandatory partner training before being approved to accept bookings.</label>
          </div>
          <TextArea name="reference_note" label="References or proof of past work (optional)" rows={3} placeholder="Names and phone numbers of people we can speak to, or links to past work" />
        </section>

        <section className={sect}>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Services and rates</h2>
            <p className="mt-1 text-sm text-slate-600">Add up to three. Optional.</p>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
              <Field name={`service_title_${i}`} label={i === 0 ? 'Service' : ' '} placeholder={['30-minute walk', 'Home visit', 'Full groom'][i]} />
              <Field name={`service_price_${i}`} label={i === 0 ? 'Price (₹)' : ' '} type="number" />
              <Field name={`service_unit_${i}`} label={i === 0 ? 'Per' : ' '} placeholder="per visit" />
            </div>
          ))}
        </section>

        <section className={sect}>
          <h2 className="text-base font-semibold tracking-tight">Days you are available</h2>
          <div className="flex flex-wrap gap-2">
            {Object.entries(DAY_LABEL).map(([k, v]) => (
              <label key={k} className="flex cursor-pointer items-center gap-2 rounded-[var(--r-btn)] border border-line px-3 py-2 text-sm font-medium transition-colors duration-150 hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white">
                <input type="checkbox" name={`day_${k}`} className="sr-only" />{v}
              </label>
            ))}
          </div>
        </section>

        <button className="btn-primary btn-lg w-full">Submit my application</button>
        <p className="text-center text-xs text-slate-500">By applying you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>. Your phone, email and answers are seen only by the Petixa team.</p>
      </form>
    </div>
    </div>
  );
}
