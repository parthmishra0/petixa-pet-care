import Link from 'next/link';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { MapPin, Briefcase, CalendarDays, ShieldCheck, Clock } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { sendInquiry } from '@/app/actions/providers';
import { TYPE_META, DAY_LABEL, type ProviderType } from '@/lib/providers';
import { Field, Flash, TextArea } from '@/components/ui';
import { inr } from '@/lib/utils';
import LocationFields from '@/components/LocationFields';
import { BOOKINGS_OPEN } from '@/lib/launch';
import { MeetGreet } from '@/components/home';

type Prov = {
  id: string; slug: string; full_name: string; provider_type: string; city: string; area: string; headline: string | null; bio: string;
  experience_years: number; starting_rate_inr: number; available_days: string[]; status: string; pet_types: string;
  provider_services: Array<{ title: string; price_inr: number; unit: string }>; distance_km: number | null;
};

/** Gated: approved profiles come only from a database function that checks sign-in and a listed pet. Owners and admins may also open their own non-approved profile. */
const getProvider = cache(async (slug: string): Promise<Prov | null> => {
  const supabase = await createClient();
  const { data: rows } = await supabase.rpc('get_provider_public', { p_slug: slug });
  const r = (rows as Array<Record<string, unknown>> | null)?.[0];
  if (r) return { ...(r as unknown as Prov), status: 'approved', provider_services: (r.services as Prov['provider_services']) ?? [], distance_km: r.distance_km === null ? null : Number(r.distance_km) };
  const { data } = await supabase.from('providers').select('id, slug, full_name, provider_type, city, area, headline, bio, experience_years, starting_rate_inr, available_days, status, pet_types, provider_services(id, title, price_inr, unit)').eq('slug', slug).maybeSingle();
  return data ? ({ ...(data as unknown as Prov), distance_km: null }) : null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProvider(slug);
  return { title: p ? `${p.full_name}, ${TYPE_META[p.provider_type as ProviderType]?.label ?? 'pet care partner'}` : 'Care partners near your home', robots: { index: false, follow: false } };
}

export default async function ProviderProfile({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  if (!BOOKINGS_OPEN) redirect('/');
  const { slug } = await params;
  const sp = await searchParams;
  const p = await getProvider(slug);
  if (!p) redirect('/providers');
  const approved = p.status === 'approved';
  const meta = TYPE_META[p.provider_type as ProviderType];
  const services = [...(p.provider_services ?? [])].sort((a, b) => a.price_inr - b.price_inr);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="container-page max-w-5xl py-10">
      <Link href="/providers" className="text-sm font-medium text-brand hover:underline">← Providers near you</Link>
      {!approved && (
        <p className="mt-4 flex items-center gap-2 rounded-[var(--r-input)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"><Clock className="h-4 w-4" />This profile is {p.status} and is only visible to you and the Petixa team.</p>
      )}
      <div className="mt-5 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="card p-6">
            <div className="flex items-start gap-5">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-[var(--r-card)] border border-line bg-surface text-3xl font-semibold text-ink" aria-hidden>{p.full_name.trim().charAt(0).toUpperCase()}</span>
              <div>
                <span className="badge bg-surface text-ink">{meta?.label}</span>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">{p.full_name}</h1>
                {p.headline && <p className="mt-1 text-gray-700">{p.headline}</p>}
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-gray-600">
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand" />{p.area}, {p.city}{p.distance_km !== null && ` · ${p.distance_km} km away`}</span>
                  <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-brand" />{p.experience_years} year{p.experience_years === 1 ? '' : 's'} of experience</span>
                </div>
              </div>
            </div>
            <h2 className="mt-6 text-lg font-semibold">About</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-700">{p.bio}</p>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-semibold">Services and rates</h2>
            {services.length === 0 ? (
              <p className="mt-2 text-sm text-gray-600">Starting from <strong>{inr(p.starting_rate_inr)}</strong>. Send an inquiry for a detailed quote.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {services.map((s, i) => (
                  <li key={i} className="flex items-center justify-between gap-4 py-3">
                    <span className="font-medium">{s.title}</span>
                    <span className="text-right"><span className="text-lg font-semibold">{inr(s.price_inr)}</span> <span className="text-xs text-gray-500">{s.unit}</span></span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold"><CalendarDays className="h-5 w-5 text-brand" />Availability</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.entries(DAY_LABEL).map(([k, v]) => {
                const on = p.available_days.includes(k);
                return <span key={k} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${on ? 'bg-ink text-white' : 'bg-gray-100 text-gray-400 line-through'}`}>{v}</span>;
              })}
            </div>
          </section>
        </div>

        <aside id="inquiry" className="scroll-mt-24">
          <div className="card p-6 lg:sticky lg:top-24">
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-3xl font-semibold">{inr(p.starting_rate_inr)}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-600"><ShieldCheck className="h-4 w-4 text-brand" />Reviewed by the Petixa team</p>
            <h2 className="mt-5 font-semibold">Send an inquiry</h2>
            <div className="mt-3"><Flash error={sp.error} message={sp.message} /></div>
            {approved ? (
              <form action={sendInquiry} className="space-y-3">
                <input type="hidden" name="provider_id" value={p.id} />
                <input type="hidden" name="slug" value={p.slug} />
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                <Field name="name" label="Your name" required autoComplete="name" />
                <Field name="phone" label="Mobile number" type="tel" required autoComplete="tel" placeholder="98450 12345" />
                <Field name="email" label="Email (optional)" type="email" autoComplete="email" />
                <LocationFields gps postCoords={false} localityLabel="Your area (optional)" />
                <Field name="pet_details" label="Your pet" placeholder="Bruno, Labrador, 4 years" />
                <div>
                  <label htmlFor="preferred_date" className="label">Preferred date</label>
                  <input id="preferred_date" name="preferred_date" type="date" min={today} className="input" />
                </div>
                <TextArea name="message" label="Message" rows={4} required placeholder="What do you need, and when?" />
                <button className="btn-primary w-full">Send inquiry</button>
                <p className="text-xs text-gray-500">The Petixa team receives your message and connects you with the provider. A meet-and-greet comes before any paid booking.</p>
              </form>
            ) : (
              <p className="text-sm text-gray-600">Inquiries open once this profile is approved.</p>
            )}
          </div>
          <div className="mt-4 space-y-3">
            <MeetGreet variant="compact" />
            <Link href={`/providers?type=${p.provider_type}&city=${encodeURIComponent(p.city)}#appoint`} className="block rounded-[var(--r-card)] border border-gray-100 p-4 text-sm transition-colors duration-150 hover:border-ink">
              <span className="font-semibold">Not sure this is the right fit?</span> <span className="text-slate-600">Ask Petixa to appoint a partner for you instead.</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
