import Link from 'next/link';
import { redirect } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import TrackOnce from '@/components/TrackOnce';
import { getPartner } from '@/lib/jobs';
import { requireUser } from '@/lib/utils';

export const metadata = { title: 'You are registered', robots: { index: false, follow: false } };

export default async function Joined() {
  const { supabase, user, profile } = await requireUser('/join/done');
  const partner = await getPartner(supabase, user.id);
  if (!partner) redirect('/join');
  const next = [
    'Our team reads your details.',
    `If it is a match, we call you on ${profile.phone} for an interview.`,
    'We check your ID and train you. Then jobs start coming.',
  ];
  return (
    <div className="mx-auto w-full max-w-lg px-4 pb-16 pt-10 sm:pt-16">
      <TrackOnce event="partner_registered" form="join" />
      <CheckCircle2 className="h-14 w-14 text-brand" strokeWidth={1.75} aria-hidden />
      <h1 className="mt-4 text-5xl leading-none">Done! You are registered, {partner.full_name.split(' ')[0]}.</h1>
      <h2 className="mt-8 text-2xl">What happens now</h2>
      <ol className="mt-3 space-y-3 text-xl leading-snug">
        {next.map((t, i) => <li key={t} className="flex gap-3"><span className="font-extrabold tabular-nums text-brand">{i + 1}.</span>{t}</li>)}
      </ol>
      <div className="mt-8 rounded-[var(--r-card)] bg-brand-soft p-6">
        <h2 className="text-2xl">Want to be picked sooner?</h2>
        <p className="mt-1 text-lg">Add your photos and price. You can also do this later.</p>
        <Link href="/jobs/profile" className="btn-primary btn-lg mt-4 w-full">Add photos and price</Link>
      </div>
      <Link href="/jobs" className="btn-outline btn-lg mt-3 w-full">Later</Link>
    </div>
  );
}
