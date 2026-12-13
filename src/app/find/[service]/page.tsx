import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { getSessionProfile } from '@/lib/utils';
import { SWIPE_SERVICES, SAMPLE_CARDS, type DeckCard, type SwipeKey } from '@/lib/swipe';
import SwipeFlow from '@/components/swipe/SwipeFlow';
import PetBasicsForm from '@/components/swipe/PetBasicsForm';
import { Flash } from '@/components/ui';
import { getPartner } from '@/lib/jobs';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import { BOOKINGS_OPEN } from '@/lib/launch';
import RequestForm from '@/components/requests/RequestForm';

export const dynamic = 'force-dynamic';

type Params = { service: string };
type SP = { demo?: string; error?: string; message?: string };

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { service } = await params;
  const s = SWIPE_SERVICES[service as SwipeKey];
  return { title: s ? `${s.title} near you` : 'Find care' };
}

export default async function FindPage({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<SP> }) {
  const { service: key } = await params;
  const sp = await searchParams;
  if (key === 'aasra-ghar') redirect('/aasra-ghar');
  const service = SWIPE_SERVICES[key as SwipeKey];
  if (!service) notFound();
  const here = `/find/${service.key}`;

  const { supabase, user, profile } = await getSessionProfile();

  // Guided preview with sample profiles. Nothing is sent from it.
  if (BOOKINGS_OPEN && sp.demo === '1') {
    return <SwipeFlow service={service} cards={SAMPLE_CARDS[service.key]} pets={[{ id: 'sample', name: 'your pet', photo_url: null }]} demo signedIn={!!user} />;
  }

  // Partners see jobs, not the pet parent screens.
  if (user && profile && profile.role !== 'admin' && (await getPartner(supabase, user.id))) redirect('/jobs');

  if (!user || !profile) {
    return (
      <div className={`min-h-[calc(100dvh-4rem)] ${service.soft}`}>
        <div className="container-page py-6">
          <Link href="/" className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Back to all services"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
          <div className="mx-auto mt-6 max-w-md rounded-[1.75rem] bg-white p-6 shadow-sm">
            <p className={`text-sm font-semibold ${service.ink}`}>{service.title}</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">{BOOKINGS_OPEN ? 'Sign up to meet partners near you' : 'Sign up to tell us what your pet needs'}</h1>
            <p className="mt-2 text-muted">{BOOKINGS_OPEN ? 'You add your pet once, pick a time, then swipe through vetted partners in your area.' : 'Answer a few quick questions and the Petixa team will reach out to arrange care.'}</p>
            <div className="mt-6 flex flex-col gap-2">
              <Link href={`/signup?next=${encodeURIComponent(here)}`} className="btn-primary btn-lg">Sign up</Link>
              <Link href={`/login?next=${encodeURIComponent(here)}`} className="btn-outline">I already have an account</Link>
              {BOOKINGS_OPEN && <Link href={`${here}?demo=1`} className="mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold text-brand"><Sparkles className="h-4 w-4" aria-hidden />See how it works first</Link>}
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (!profile.onboarded) redirect(`/onboarding?next=${encodeURIComponent(here)}`);

  // Solo launch: no booking yet. A step-by-step form tells the Petixa team what this pet needs.
  if (!BOOKINGS_OPEN) {
    const [{ data: myPets }, { general }] = await Promise.all([
      supabase.from('pets').select('id, name, species, photo_url').eq('owner_id', user.id).order('created_at'),
      getSiteSettings(),
    ]);
    const digits = general.whatsapp.replace(/\D/g, '');
    return (
      <div className={`min-h-[calc(100dvh-4rem)] ${service.soft}`}>
        <div className="container-page py-6">
          <RequestForm
            service={service.key}
            title={service.title}
            tone={{ ink: service.ink, soft: service.soft, solid: service.solid }}
            pets={(myPets ?? []).map((p) => ({ id: p.id, name: p.name, species: p.species, photo_url: p.photo_url }))}
            defaults={{ name: String(profile.full_name ?? ''), phone: String(profile.phone ?? ''), pincode: String(profile.pincode ?? ''), locality: String(profile.locality ?? ''), city: String(profile.city ?? '') }}
            help={{ wa: general.whatsapp ? whatsappLink(general.whatsapp) : '', tel: digits ? `tel:+${digits.length === 10 ? '91' + digits : digits}` : '', phone: general.whatsapp }}
          />
        </div>
      </div>
    );
  }

  const { data: pets, error: petErr } = await supabase
    .from('pets')
    .select('id, name, species, photo_url, date_of_birth, identifying_marks')
    .eq('owner_id', user.id)
    .order('created_at');
  if (petErr) {
    console.error('find: pets query failed', petErr.code, petErr.message);
    return <SwipeFlow service={service} cards={SAMPLE_CARDS[service.key]} pets={[{ id: 'sample', name: 'your pet', photo_url: null }]} demo signedIn />;
  }

  const ready = (pets ?? []).filter((p) => p.photo_url && p.date_of_birth && (p.identifying_marks ?? '').trim());
  if (!ready.length) {
    const firstIncomplete = (pets ?? [])[0] ?? null;
    return (
      <div className={`min-h-[calc(100dvh-4rem)] ${service.soft}`}>
        <div className="container-page py-6">
          <Link href="/" className="press grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm" aria-label="Back to all services"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
          <div className="mx-auto mt-6 max-w-md rounded-[1.75rem] bg-white p-6 shadow-sm">
            <PetBasicsForm back={here} pet={firstIncomplete} tone={service.ink} error={sp.error} />
          </div>
        </div>
      </div>
    );
  }

  const { data: rows, error } = await supabase.rpc('get_swipe_providers', { p_type: service.type });
  if (error) console.error('get_swipe_providers failed', error.code, error.message);
  const cards: DeckCard[] = ((rows ?? []) as DeckCard[]).map((r) => ({ ...r, distance_km: r.distance_km == null ? null : Number(r.distance_km) }));

  const { general } = await getSiteSettings();
  const digits = general.whatsapp.replace(/\D/g, '');
  const help = { wa: general.whatsapp ? whatsappLink(general.whatsapp) : '', tel: digits ? `tel:+${digits.length === 10 ? '91' + digits : digits}` : '' };

  return (
    <>
      {(sp.error || sp.message) && <div className="container-page pt-3"><Flash error={sp.error} message={sp.message} /></div>}
      <SwipeFlow service={service} cards={cards} pets={ready.map((p) => ({ id: p.id, name: p.name, photo_url: p.photo_url }))} demo={false} signedIn help={help} />
    </>
  );
}
