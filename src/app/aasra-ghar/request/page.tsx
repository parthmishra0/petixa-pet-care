import Link from 'next/link';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { getSessionProfile } from '@/lib/utils';
import LocationFields from '@/components/LocationFields';
import { Field, Flash, SelectField, TextArea } from '@/components/ui';
import { submitRescuerRequest } from '@/app/actions/aasra';
import { ORG_TYPES, FOSTER_ANIMALS, URGENCY } from '@/lib/aasra';
import { PawTrail } from '@/components/art';

export const generateMetadata = () => pageMeta({ title: 'Request foster help for a rescued animal', description: 'NGOs and independent rescuers: tell Petixa about a dog or cat that needs a few days in a safe foster home and we will match a verified foster near you.', path: '/aasra-ghar/request' });
export const dynamic = 'force-dynamic';

export default async function RescuerRequest({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  const { user, profile } = await getSessionProfile();
  const back = encodeURIComponent('/aasra-ghar/request');
  const sect = 'rounded-[var(--r-card)] border border-line bg-white p-6 space-y-5';
  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <p className="eyebrow">Aasra Ghar · NGOs and rescuers</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Request foster help</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Tell us about the animal and how many days you need. Petixa finds a verified foster home near you. You stay in charge of the animal’s care plan and take the animal back when you are ready.</p>

      {!user ? (
        <div className="card mt-8 p-6 sm:p-8">
          <HeartHandshake className="h-6 w-6 text-brand" aria-hidden />
          <h2 className="mt-3 text-xl font-semibold tracking-tight">Sign in to register your NGO or rescue</h2>
          <p className="mt-2 text-sm text-slate-600">Your account keeps every request in one place, so you can follow its status on your dashboard. It takes about a minute, and you come straight back here.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={`/signup?next=${back}`} className="btn-primary btn-lg">Create an account</Link>
            <Link href={`/login?next=${back}`} className="btn-outline btn-lg">I already have an account</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8"><Flash error={sp.error} /></div>
          <form action={submitRescuerRequest} className="space-y-6">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <section className={sect}>
              <h2 className="text-base font-semibold tracking-tight">About you</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField name="org_type" label="You are" required options={Object.entries(ORG_TYPES).map(([value, label]) => ({ value, label }))} />
                <Field name="org_name" label="NGO or rescuer name" required placeholder="Name of your organisation, or your own name" />
                <Field name="contact_name" label="Contact person" required defaultValue={profile?.full_name ?? ''} autoComplete="name" />
                <Field name="phone" label="Phone (WhatsApp)" type="tel" required defaultValue={profile?.phone ?? ''} autoComplete="tel" />
                <div className="sm:col-span-2"><Field name="email" label="Email" type="email" required defaultValue={profile?.email ?? ''} autoComplete="email" /></div>
                <div className="sm:col-span-2"><LocationFields gps postCoords={false} localityLabel="Area or neighbourhood" defaults={{ pincode: profile?.pincode ?? '', city: profile?.city ?? '', state: profile?.state ?? '', area: profile?.locality ?? '' }} /></div>
              </div>
            </section>
            <section className={sect}>
              <h2 className="text-base font-semibold tracking-tight">The animals</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                <SelectField name="animals" label="Animals" required options={Object.entries(FOSTER_ANIMALS).map(([value, label]) => ({ value, label }))} />
                <Field name="animal_count" label="How many?" type="number" required defaultValue="1" />
                <Field name="days_needed" label="Days of foster needed" required placeholder="e.g. 5 to 7 days" />
              </div>
              <SelectField name="urgency" label="How soon?" defaultValue="this_week" options={Object.entries(URGENCY).map(([value, label]) => ({ value, label }))} />
              <TextArea name="details" label="About the animal" rows={4} required placeholder="Age, health, temperament, vaccinations, anything a foster should know." />
            </section>
            <button className="btn-primary btn-lg w-full">Send request</button>
            <p className="flex items-start justify-center gap-2 text-center text-xs text-slate-500"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />Your contact details are seen only by the Aasra Ghar team and are never shown publicly.</p>
          </form>
        </>
      )}
      <div className="mt-10"><PawTrail n={7} amp={12} height={56} width={420} size={16} /></div>
    </div>
  );
}
