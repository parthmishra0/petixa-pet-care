import Link from 'next/link';
import Accordion from '@/components/Accordion';
import { LeashTrail, PeekingCat, PetPair } from '@/components/art';
import { Search, Footprints, Scissors, Stethoscope, Home as HomeIcon, X, RotateCcw, MapPin, PawPrint, Unlock, UserPlus, ArrowRight, Dog, Cat } from 'lucide-react';
import { TYPE_META, type ProviderType } from '@/lib/providers';
import { createClient } from '@/lib/supabase/server';
import { pageMeta } from '@/lib/seo';
import { Flash } from '@/components/ui';
import ProviderGrid, { type GridProvider } from '@/components/ProviderGrid';
import AppointForm from '@/components/AppointForm';
import PetQuickForm from '@/components/PetQuickForm';
import LocationSync from '@/components/LocationSync';
import { MeetGreet } from '@/components/home';
import { getSection } from '@/lib/content';
import { redirect } from 'next/navigation';
import { BOOKINGS_OPEN } from '@/lib/launch';

export const generateMetadata = () => pageMeta({
  title: 'Find care partners near your home',
  description: 'Sign up, share your neighbourhood and add your pet and send a request, and the Petixa team appoints a vetted pet sitter, dog walker or vet near your home.',
  path: '/providers',
});
export const dynamic = 'force-dynamic';

const ICON: Record<ProviderType, typeof Footprints> = { pet_sitter: HomeIcon, dog_walker: Footprints, groomer: Scissors, vet: Stethoscope };
const RADII = [5, 10, 25, 50, 100] as const;
type Filters = { type?: string; pet?: string; radius?: number };
type SP = { type?: string; pet?: string; radius?: string; error?: string; message?: string };

const href = (f: Filters) => {
  const q = new URLSearchParams();
  if (f.type) q.set('type', f.type);
  if (f.pet) q.set('pet', f.pet);
  if (f.radius && f.radius !== 25) q.set('radius', String(f.radius));
  return q.size ? `/providers?${q}` : '/providers';
};
const chip = (on: boolean) => `press inline-flex items-center gap-2 rounded-[var(--r-btn)] border px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${on ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`;

function Header({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-x-clip border-b border-line bg-white">
      <LeashTrail className="absolute right-0 top-1/2 hidden w-[24rem] -translate-y-1/2 lg:block" />
      <div className="container-page relative py-12 md:py-16">
        <p className="eyebrow">Pet care service in your neighbourhood</p>
        <h1 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-gray-600">{text}</p>
      </div>
    </section>
  );
}

const ICONS = [UserPlus, PawPrint, Unlock];

function StepRail({ done, steps }: { done: number; steps: string[] }) {
  const STEPS = steps.map((t, i) => ({ icon: ICONS[i], t }));
  return (
    <ol className="grid gap-3 sm:grid-cols-3" aria-label="Unlock steps">
      {STEPS.map((s, i) => {
        const isDone = i < done;
        return (
          <li key={s.t} className={`rounded-[var(--r-card)] border p-4 ${isDone ? 'border-gray-200 bg-surface' : i === done ? 'border-brand bg-white' : 'border-gray-100 bg-white'}`} aria-current={i === done ? 'step' : undefined}>
            <div className="flex items-center gap-3">
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${isDone ? 'bg-ink text-white' : i === done ? 'bg-brand text-white' : 'bg-gray-100 text-gray-500'}`}>{String(i + 1).padStart(2, '0')}</span>
              <s.icon className={`h-4 w-4 ${i === done ? 'text-brand' : 'text-slate-400'}`} aria-hidden />
            </div>
            <p className="mt-3 text-sm font-medium leading-snug">{s.t}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default async function Providers({ searchParams }: { searchParams: Promise<SP> }) {
  // Solo launch: no partner directory yet. Service tiles open a request form instead.
  if (!BOOKINGS_OPEN) redirect('/');
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const uc = ((await getSection('global', 'unlock'))?.content ?? {}) as Record<string, string>;
  const txt = (k: string, d: string) => (uc[k] && String(uc[k]).trim() ? String(uc[k]) : d);
  const steps = [txt('step_1', 'Sign up & share your neighbourhood location'), txt('step_2', 'Add your pet’s details'), txt('step_3', 'Unlock vetted partners near you')];

  /* ---------- State A: logged out. No provider data is fetched. ---------- */
  if (!user) {
    const next = encodeURIComponent(href({ type: sp.type, pet: sp.pet }));
    return (
      <div>
        <Header title={txt('title', 'Find care partners near your home')} text={txt('text', 'Tell us about you and your pet, and the Petixa team appoints a vetted sitter, walker or vet in your neighbourhood. It takes about two minutes.')} />
        <div className="container-page max-w-4xl py-10">
          <section className="card relative mt-14 p-6 sm:p-8" aria-labelledby="unlock-h">
            <PeekingCat className="left-6 sm:left-10" />
            <PetPair className="absolute bottom-full right-6 hidden sm:flex" />
            <h2 id="unlock-h" className="text-2xl font-semibold tracking-tight">Unlock partners near you</h2>
            <div className="mt-6"><StepRail done={0} steps={steps} /></div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/signup?next=${next}`} className="btn-primary btn-lg"><UserPlus className="h-4 w-4" aria-hidden />{txt('cta_text', 'Sign up to find care')} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href={`/login?next=${next}`} className="btn-outline btn-lg">{txt('login_text', 'I already have an account')}</Link>
            </div>
            <p className="mt-4 text-xs text-slate-500">Your exact location is never shown to other users. Partners see only what you choose to send in an inquiry.</p>
          </section>
          <div className="mt-6"><Accordion items={[{ id: 'meet', title: 'Meet and Greet before you commit', node: <MeetGreet variant="compact" /> }]} /></div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--r-card)] bg-accent p-6 text-white">
            <div>
              <h2 className="text-lg font-semibold">Offer pet care in your neighbourhood?</h2>
              <p className="text-sm text-gray-300">Apply to be listed. Every partner is reviewed, interviewed and trained by Petixa.</p>
            </div>
            <Link href="/providers/apply" className="btn bg-white text-ink hover:bg-gray-100">Apply as a partner</Link>
          </div>
        </div>
      </div>
    );
  }

  const [{ data: profile }, { data: pets }] = await Promise.all([
    supabase.from('profiles').select('role, full_name, phone, email, pincode, city, state, locality, location_source, location_updated_at').eq('id', user.id).maybeSingle(),
    supabase.from('pets').select('id, name, species, breed, age_months').eq('owner_id', user.id).order('created_at'),
  ]);
  const isAdmin = profile?.role === 'admin';
  const petList = pets ?? [];
  const hasLocation = !!profile?.location_updated_at || !!profile?.pincode;

  /* ---------- State B: signed in, no pet listed yet. ---------- */
  if (!isAdmin && petList.length === 0) {
    return (
      <div>
        <Header title="Find care partners near your home" text="One quick step left. Tell us about your pet and we will show vetted partners near you." />
        <div className="container-page max-w-4xl space-y-6 py-10">
          <Flash error={sp.error} message={sp.message} />
          <StepRail done={hasLocation ? 1 : 0} steps={steps} />
          {!hasLocation && <LocationSync signedIn hasLocation={false} variant="card" />}
          <section className="card p-6 sm:p-8" aria-labelledby="pet-h">
            <h2 id="pet-h" className="text-2xl font-semibold tracking-tight">{txt('pet_title', 'One quick step: list your pet to unlock nearby care partners')}</h2>
            <p className="mt-2 text-sm text-slate-600">{txt('pet_text', 'Providers are matched to your pet, and you can add more pets any time.')}</p>
            <div className="mt-6"><PetQuickForm back={href({ type: sp.type, pet: sp.pet })} /></div>
          </section>
        </div>
      </div>
    );
  }

  /* ---------- State C: unlocked (or admin preview). ---------- */
  const radius = RADII.includes(Number(sp.radius) as (typeof RADII)[number]) ? Number(sp.radius) : 25;
  const f: Filters = {
    type: sp.type && sp.type in TYPE_META ? sp.type : undefined,
    pet: sp.pet === 'dog' || sp.pet === 'cat' ? sp.pet : undefined,
    radius,
  };
  const needsLocation = !isAdmin && !hasLocation;
  let list: GridProvider[] = [];
  if (!needsLocation) {
    const { data } = await supabase.rpc('get_nearby_approved_providers', { p_radius_km: radius, p_type: f.type ?? null, p_pet: f.pet ?? null });
    list = ((data ?? []) as Array<Record<string, unknown>>).map((r) => ({
      ...(r as unknown as GridProvider),
      distance_km: r.distance_km === null ? null : Number(r.distance_km),
      provider_services: (r.services as GridProvider['provider_services']) ?? [],
    }));
  }
  const gps = profile?.location_source === 'gps';
  const petLine = petList.map((p) => `${p.name} (${p.species}${p.breed ? `, ${p.breed}` : ''}${p.age_months != null ? `, ${p.age_months >= 12 ? `${Math.round(p.age_months / 12)} yr` : `${p.age_months} mo`}` : ''})`).join('; ');
  const activeChips: Array<[string, Filters]> = [];
  if (f.type) activeChips.push([TYPE_META[f.type as ProviderType].plural, { ...f, type: undefined }]);
  if (f.pet) activeChips.push([f.pet === 'dog' ? 'Dogs' : 'Cats', { ...f, pet: undefined }]);
  const toggle = (k: 'type' | 'pet', v: string): Filters => ({ ...f, [k]: f[k] === v ? undefined : v });

  return (
    <div>
      <Header title="Care partners near your home" text={needsLocation ? 'Share your neighbourhood location to see who is nearby.' : `Vetted by Petixa and shown nearest first${gps ? `, within ${radius} km of your location` : ' in your area'}.`} />
      <div className="container-page space-y-6 py-10">
        <Flash error={sp.error} message={sp.message} />
        {isAdmin && <p className="rounded-[var(--r-input)] border border-gray-200 bg-surface px-4 py-3 text-sm text-slate-700">Admin preview. You can always open this page; customers must sign up and list a pet first.</p>}
        {needsLocation ? (
          <LocationSync signedIn hasLocation={false} variant="card" />
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Service type">
                <Link href={href({ ...f, type: undefined })} className={chip(!f.type)} aria-pressed={!f.type}><Search className="h-4 w-4" aria-hidden />All services</Link>
                {(Object.keys(TYPE_META) as ProviderType[]).map((t) => { const I = ICON[t]; return <Link key={t} href={href(toggle('type', t))} className={chip(f.type === t)} aria-pressed={f.type === t}><I className="h-4 w-4" aria-hidden />{TYPE_META[t].plural}</Link>; })}
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Pet type">
                {(['dog', 'cat'] as const).map((k) => <Link key={k} href={href(toggle('pet', k))} className={chip(f.pet === k)} aria-pressed={f.pet === k}>{k === 'dog' ? <Dog className="h-4 w-4" aria-hidden /> : <Cat className="h-4 w-4" aria-hidden />}{k === 'dog' ? 'Dogs' : 'Cats'}</Link>)}
              </div>
            </div>
            {gps && (
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Distance">
                <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600"><MapPin className="h-4 w-4 text-brand" aria-hidden />Within</span>
                {RADII.map((r) => <Link key={r} href={href({ ...f, radius: r })} className={`${chip(radius === r)} !px-3 !py-1.5`} aria-pressed={radius === r}>{r} km</Link>)}
              </div>
            )}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
                {activeChips.map(([l, next]) => (
                  <Link key={l} href={href(next)} className="inline-flex items-center gap-1.5 rounded-[var(--r-btn)] border border-line bg-white px-3 py-1 text-sm font-medium transition-colors duration-150 hover:border-ink" aria-label={`Remove filter ${l}`}>{l}<X className="h-3.5 w-3.5" aria-hidden /></Link>
                ))}
                <Link href={href({ radius })} className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 underline"><RotateCcw className="h-3.5 w-3.5" aria-hidden />Clear</Link>
              </div>
            )}
          </>
        )}

        <MeetGreet variant="compact" />

        {!isAdmin && (
          <details className="card group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-2"><PawPrint className="h-4 w-4 text-brand" aria-hidden />Manage my pets ({petList.length})</span>
              <span className="text-xs font-medium text-slate-500 group-open:hidden">Show</span>
            </summary>
            <div className="border-t border-gray-100 p-4">
              <ul className="divide-y divide-gray-100">
                {petList.map((p) => <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-sm"><span><span className="font-semibold">{p.name}</span> <span className="text-slate-600">· {p.species}{p.breed ? `, ${p.breed}` : ''}</span></span><Link href={`/pets/${p.id}`} className="font-medium text-brand underline">Edit</Link></li>)}
              </ul>
              <Link href="/pets/new" className="btn-outline btn-sm mt-3"><PawPrint className="h-3.5 w-3.5" aria-hidden />Add another pet</Link>
            </div>
          </details>
        )}

        {!needsLocation && (
          <>
            <p className="text-sm text-gray-600" aria-live="polite">{list.length} provider{list.length === 1 ? '' : 's'} near you</p>
            {list.length === 0 ? (
              <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
                <PetPair className="scale-90" />
                <p className="text-lg font-semibold">No approved partners near your home yet</p>
                <p className="max-w-md text-sm text-gray-600">We add partners neighbourhood by neighbourhood. Request a Petixa-appointed partner and our team will find, vet and appoint one for you.</p>
                <a href="#appoint" className="btn-primary">Request a Petixa-Appointed Partner near your home</a>
              </div>
            ) : <ProviderGrid providers={list} />}
            <AppointForm
              back={href(f)} pin={profile?.pincode ?? ''} city={profile?.city ?? ''} service={f.type} open={list.length === 0} error={sp.error} message={sp.message}
              defaults={{ name: profile?.full_name ?? '', phone: profile?.phone ?? '', email: profile?.email ?? '', pet: petLine, state: profile?.state ?? '', area: profile?.locality ?? '' }}
            />
          </>
        )}
      </div>
    </div>
  );
}
