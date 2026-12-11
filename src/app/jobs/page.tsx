import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Briefcase, MessageCircle, Phone, CalendarDays, Sparkles, Clock, CheckCircle2, Camera } from 'lucide-react';
import { getSessionProfile } from '@/lib/utils';
import { Flash } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';
import JobsDeck from '@/components/jobs/JobsDeck';
import { WalkingPaws } from '@/components/art';
import { getPartner, sampleJobs, whenText, SERVICE_LABEL, SERVICE_TONE, type JobCard } from '@/lib/jobs';

export const metadata = { title: 'Jobs' };
export const dynamic = 'force-dynamic';

type SP = { demo?: string; error?: string; message?: string };

const REVIEW: Record<string, string> = {
  pending: 'Your partner profile is waiting for review.',
  shortlisted: 'You are shortlisted. The Petixa team will call you to set up an interview.',
  interview: 'Your interview is being set up.',
  training: 'You are in partner training.',
  rejected: 'Your partner profile was not approved.',
};

export default async function JobsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const demo = sp.demo === '1';
  const { supabase, user } = await getSessionProfile();

  if (!user && !demo) redirect('/login?next=/jobs');
  const partner = user ? await getPartner(supabase, user.id) : null;

  let jobs: JobCard[] = [];
  if (demo) jobs = sampleJobs();
  else if (partner) {
    const { data } = await supabase.rpc('incoming_match_requests');
    jobs = (data ?? []) as JobCard[];
  }
  const fresh = jobs.filter((j) => j.status === 'sent');
  const waiting = jobs.filter((j) => j.status === 'accepted');
  const booked = jobs.filter((j) => j.status === 'booked');
  const first = (partner?.full_name ?? '').split(' ')[0];

  return (
    <div className="relative min-h-[calc(100dvh-4rem)] overflow-x-clip bg-page pb-28 lg:pb-12">
      {user && <LiveRefresh userId={user.id} />}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-walk-soft opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <WalkingPaws className="pointer-events-none absolute -right-10 top-48 hidden w-80 -rotate-[150deg] sm:block" tone="text-walk/10" />
      <div className="container-page relative max-w-2xl pt-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-walk">Petixa Partner</p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{first ? `Hi ${first}` : 'Jobs near you'}</h1>
          </div>
          {fresh.length > 0 && <span className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold shadow-sm">{fresh.length} new</span>}
        </div>
        <div className="mt-3"><Flash error={sp.error} message={sp.message} /></div>

        {demo && (
          <p className="mt-3 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-muted shadow-sm">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
            Sample jobs to show the partner app. Nothing is sent.
          </p>
        )}

        {!demo && !partner && (
          <div className="mt-6 rounded-[1.75rem] bg-white p-6 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-walk-soft text-walk"><Briefcase className="h-6 w-6" aria-hidden /></span>
            <h2 className="mt-4 text-xl font-semibold">This is the partner app</h2>
            <p className="mt-1 text-muted">Sitters, walkers and vets get job requests here once Petixa approves their profile.</p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Link href="/providers/apply" className="btn-primary">Apply as a partner</Link>
              <Link href="/jobs?demo=1" className="btn-outline">See how it works</Link>
            </div>
          </div>
        )}

        {!demo && partner && partner.status !== 'approved' && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white p-4 text-sm shadow-sm">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-walk" aria-hidden />
            <p>{REVIEW[partner.status] ?? 'Your partner profile is being reviewed.'} New jobs start coming in once you are approved. <Link href="/jobs?demo=1" className="font-semibold text-brand">See sample jobs</Link></p>
          </div>
        )}

        {!demo && partner && (partner.photos?.length ?? 0) < 4 && (
          <div className="mt-4 rounded-[1.75rem] bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><Camera className="h-5 w-5" aria-hidden /></span>
              <div>
                <h2 className="text-lg font-semibold">Add at least 4 photos to get jobs</h2>
                <p className="mt-0.5 text-sm text-muted">Pet parents only see partners with 4 or more photos. You have {partner.photos?.length ?? 0}.</p>
              </div>
            </div>
            <Link href="/jobs/profile" className="btn-primary mt-4 w-full">Add my photos</Link>
          </div>
        )}

        {(demo || (partner && (partner.photos?.length ?? 0) >= 4)) && (
          <section aria-labelledby="new-jobs" className="mt-6">
            <h2 id="new-jobs" className="sr-only">New jobs</h2>
            <JobsDeck jobs={fresh} demo={demo} rate={partner?.starting_rate_inr ?? (demo ? 300 : null)} />
          </section>
        )}

        {(waiting.length > 0 || booked.length > 0) && (
          <section aria-labelledby="my-jobs" className="mt-10">
            <h2 id="my-jobs" className="text-lg font-semibold">Your jobs</h2>
            <ul className="mt-3 space-y-3">
              {[...booked, ...waiting].map((j) => {
                const tone = SERVICE_TONE[j.service] ?? SERVICE_TONE.dog_walker!;
                return (
                  <li key={j.id} className="card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold first-letter:uppercase">{j.pet_name ?? 'A pet'} <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${tone.chip}`}>{SERVICE_LABEL[j.service]}</span></p>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><CalendarDays className="h-4 w-4" aria-hidden />{whenText(j) || 'Date to agree'}</p>
                        <p className="mt-1 text-sm">{j.parent_name}{j.parent_area ? `, ${j.parent_area}` : ''} · ₹{j.quoted_price_inr}</p>
                      </div>
                      {j.status === 'booked'
                        ? <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-aasra-soft px-2.5 py-1 text-xs font-semibold text-aasra"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden />Booked</span>
                        : <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sunken px-2.5 py-1 text-xs font-semibold text-muted"><Clock className="h-3.5 w-3.5" aria-hidden />Waiting to book</span>}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Link href={`/chat/${j.id}`} className="btn-outline btn-sm flex-1"><MessageCircle className="h-4 w-4" aria-hidden />Chat</Link>
                      {j.status === 'booked' && j.parent_phone && <a href={`tel:${j.parent_phone}`} className="btn-primary btn-sm flex-1"><Phone className="h-4 w-4" aria-hidden />Call {j.parent_name}</a>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
