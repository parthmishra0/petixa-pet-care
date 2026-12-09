import Link from 'next/link';
import { HomeShelter, PawTrail } from '@/components/art';
import { CheckCircle2 } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import AasraApplyForm from '@/components/AasraApplyForm';
import { getSessionProfile } from '@/lib/utils';

export const generateMetadata = () => pageMeta({ title: 'Join Aasra Ghar as a foster home', description: 'Offer a small, safe space in your home to a rescued dog or cat for a few days. Apply to join the Aasra Ghar temporary foster network in your neighbourhood.', path: '/aasra-ghar/apply' });

export default async function Apply({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  const { user, profile } = await getSessionProfile();
  const next = encodeURIComponent('/aasra-ghar/apply');
  if (sp.message) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand" strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Application received</h1>
        <p className="mt-3 text-slate-600">{sp.message}</p>
        <div className="mt-8 flex justify-center gap-3">{user ? <Link href="/dashboard" className="btn-primary">Go to my dashboard</Link> : <Link href="/aasra-ghar" className="btn-primary">Back to Aasra Ghar</Link>}<Link href="/" className="btn-outline">Home</Link></div>
      </div>
    );
  }
  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <HomeShelter className="mb-6 w-44 sm:float-right sm:ml-6 sm:w-52" />
      <p className="eyebrow">Aasra Ghar</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Join the foster home network</h1>
      <p className="mt-3 max-w-2xl text-slate-600">A few days of safe space can change what happens to a rescued animal. Tell us about your home. We review every application and photo set before anyone is placed with you.</p>
      {!user && <p className="clear-both mt-6 rounded-[var(--r-input)] border border-sage/25 bg-sage-soft px-4 py-3 text-sm text-sage">Want to follow your application? <Link href={`/signup?next=${next}`} className="font-semibold underline">Create an account</Link> or <Link href={`/login?next=${next}`} className="font-semibold underline">sign in</Link> first. You come straight back here.</p>}
      <div className="clear-both -mb-2 mt-6"><PawTrail n={7} amp={12} height={56} width={420} size={16} /></div>
      <div className="mt-4"><AasraApplyForm initialError={sp.error} prefill={{ full_name: profile?.full_name ?? '', phone: profile?.phone ?? '', email: profile?.email ?? '', pincode: profile?.pincode ?? '', city: profile?.city ?? '', state: profile?.state ?? '', area: profile?.locality ?? '' }} /></div>
    </div>
  );
}
