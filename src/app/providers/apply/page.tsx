import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { applyProvider } from '@/app/actions/providers';
import { Field, Flash, SelectField, TextArea } from '@/components/ui';
import { CITIES } from '@/lib/utils';
import { TYPE_META, DAY_LABEL, PET_LABEL, type ProviderType } from '@/lib/providers';
import { CheckCircle2 } from 'lucide-react';

export const generateMetadata = () => pageMeta({ title: 'List your pet care profile', description: 'Pet sitters, dog walkers and groomers: apply to be listed on Petixa. Profiles go live after a review by our team.', path: '/providers/apply' });

export default async function Apply({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  if (sp.message) {
    return (
      <div className="container-page max-w-xl py-16 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight">Application received</h1>
        <p className="mt-3 text-gray-600">{sp.message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/providers" className="btn-primary">Browse providers</Link>
          <Link href="/" className="btn-outline">Back to home</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="container-page max-w-3xl py-10">
      <p className="text-sm font-bold uppercase tracking-wide text-brand">For providers</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">List your profile on Petixa</h1>
      <p className="mt-2 text-gray-600">Tell pet parents who you are and what you offer. Your profile stays private until the Petixa team approves it.</p>
      <div className="mt-6"><Flash error={sp.error} /></div>
      <form action={applyProvider} className="space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <section className="card space-y-4 p-6">
          <h2 className="font-bold">About you</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="full_name" label="Full name" required autoComplete="name" />
            <SelectField name="provider_type" label="I am a" options={(Object.keys(TYPE_META) as ProviderType[]).map((t) => ({ value: t, label: TYPE_META[t].label }))} required />
            <SelectField name="pet_types" label="Pets I look after" options={[{ value: 'dogs', label: PET_LABEL.dogs }, { value: 'cats', label: PET_LABEL.cats }, { value: 'both', label: PET_LABEL.both }]} required />
            <SelectField name="city" label="City" options={[...CITIES]} required />
            <Field name="area" label="Area or neighbourhood" required placeholder="Indiranagar" />
            <Field name="phone" label="Mobile number" type="tel" required autoComplete="tel" placeholder="98450 12345" />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="experience_years" label="Years of experience" type="number" required defaultValue={0} />
            <Field name="starting_rate_inr" label="Starting rate (₹)" type="number" required hint="Your lowest price, shown on your card." />
          </div>
          <Field name="headline" label="One-line headline" placeholder="Calm, reliable walker for small and senior dogs" />
          <TextArea name="bio" label="About you" rows={5} required placeholder="Your experience with animals, how you work, anything pet parents should know." />
        </section>
        <section className="card space-y-4 p-6">
          <div>
            <h2 className="font-bold">Services and rates</h2>
            <p className="text-xs text-gray-500">Add up to three. Optional, but profiles with rates get more inquiries.</p>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
              <Field name={`service_title_${i}`} label={i === 0 ? 'Service' : ' '} placeholder={['30-minute walk', 'Home visit', 'Full groom'][i]} />
              <Field name={`service_price_${i}`} label={i === 0 ? 'Price (₹)' : ' '} type="number" />
              <Field name={`service_unit_${i}`} label={i === 0 ? 'Per' : ' '} placeholder="per visit" />
            </div>
          ))}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">Days you are available</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {Object.entries(DAY_LABEL).map(([k, v]) => (
              <label key={k} className="flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-semibold has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:checked]:text-brand">
                <input type="checkbox" name={`day_${k}`} className="h-4 w-4 accent-brand" />{v}
              </label>
            ))}
          </div>
        </section>
        <button className="btn-primary btn-lg w-full">Submit my profile for review</button>
        <p className="text-center text-xs text-gray-500">By applying you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>. Your phone and email are shared only with the Petixa team.</p>
      </form>
    </div>
  );
}
