import Link from 'next/link';
import Photo from '@/components/Photo';
import { notFound } from 'next/navigation';
import { MapPin, PawPrint, Stethoscope } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { applyToFoster } from '@/app/actions/aasra';
import { Flash, SelectField, StatusBadge, TextArea } from '@/components/ui';
import { label } from '@/lib/utils';
import { pageMeta } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { title: 'Animal not found' };
  const supabase = await createClient();
  const { data: r } = await supabase.from('aasra_ghar_rescues').select('animal_name, species, city, story, photo_url').eq('id', id).maybeSingle();
  if (!r) return { title: 'Animal not found' };
  return pageMeta({ title: `${r.animal_name}, a rescued ${String(r.species).replace(/_/g, ' ')} in ${r.city}`, description: String(r.story ?? '').replace(/\s+/g, ' ').slice(0, 155) || `Meet ${r.animal_name} at Aasra Ghar.`, path: `/aasra-ghar/${id}`, image: r.photo_url });
}

export default async function Rescue({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const supabase = await createClient();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: r } = await supabase.from('aasra_ghar_rescues').select('*').eq('id', id).maybeSingle();
  if (!r) notFound();
  const { data: { user } } = await supabase.auth.getUser();
  let applied = false;
  if (user) {
    const { data } = await supabase.from('foster_applications').select('id').eq('rescue_id', id).eq('applicant_id', user.id).maybeSingle();
    applied = !!data;
  }

  return (
    <div className="container-page max-w-4xl py-10">
      <Link href="/aasra-ghar" className="text-sm font-medium text-brand hover:underline">← All animals</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="grid aspect-square place-items-center overflow-hidden rounded-[var(--r-input)] border border-line bg-brand-soft">
            {r.photo_url ? (
              <Photo src={r.photo_url} alt={r.animal_name} />
            ) : (
              <PawPrint className="h-20 w-20 text-brand" />
            )}
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-4xl font-semibold tracking-tight">{r.animal_name}</h1>
            <StatusBadge status={r.foster_status} />
          </div>
          <p className="mt-1 text-gray-600">{label(r.species)} · {r.breed_mix ?? 'Mixed'} · {r.age_estimate}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium"><MapPin className="h-4 w-4 text-brand" />{r.city}</p>
          <p className="mt-5 leading-relaxed text-gray-800">{r.story}</p>
          {r.health_status && (
            <p className="mt-5 flex gap-2 rounded-lg border border-line bg-surface p-4 text-sm"><Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><span><strong>Health:</strong> {r.health_status}</span></p>
          )}
        </div>
      </div>

      <section className="mt-10 card p-6" id="apply">
        <h2 className="text-xl font-semibold">Apply to foster or adopt {r.animal_name}</h2>
        <Flash error={sp.error} message={sp.message} />
        {r.foster_status === 'adopted' ? (
          <p className="mt-3 text-sm text-gray-600">{r.animal_name} has found a family. <Link href="/aasra-ghar?status=needs_foster" className="font-semibold text-brand underline">See who still needs a home</Link>.</p>
        ) : applied ? (
          <p className="mt-3 text-sm text-gray-700">You have applied for {r.animal_name}. Track the status on <Link href="/dashboard" className="font-semibold text-brand underline">your dashboard</Link>.</p>
        ) : !user ? (
          <p className="mt-3 text-sm text-gray-700">
            <Link href={`/login?next=/aasra-ghar/${id}`} className="font-semibold text-brand underline">Sign in</Link> or <Link href="/signup" className="font-semibold text-brand underline">create an account</Link> to apply.
          </p>
        ) : (
          <form action={applyToFoster} className="mt-4 space-y-4">
            <input type="hidden" name="rescue_id" value={id} />
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField name="intent" label="I would like to" options={['Foster', 'Adopt', 'Foster or adopt']} defaultValue="Foster" required />
              <SelectField
                name="home_type"
                label="Where do you live?"
                options={[
                  { value: 'apartment', label: 'Apartment' },
                  { value: 'independent_house', label: 'Independent house' },
                  { value: 'farm_house', label: 'Farm house' },
                  { value: 'other', label: 'Other' },
                ]}
                required
              />
            </div>
            <TextArea name="experience_notes" label="Your experience with pets and your home" rows={4} required placeholder="Pets you have had, who lives with you, who is home during the day, any fenced space…" />
            <button className="btn-primary">Send application</button>
          </form>
        )}
      </section>
    </div>
  );
}
