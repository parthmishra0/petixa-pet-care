import Link from 'next/link';
import { HomeShelter, PawTrail } from '@/components/art';
import { CheckCircle2 } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import AasraApplyForm from '@/components/AasraApplyForm';

export const generateMetadata = () => pageMeta({ title: 'Join Aasra Ghar as a foster home', description: 'Offer a small, safe space in your home to a rescued dog or cat for a few days. Apply to join the Aasra Ghar temporary foster network in your neighbourhood.', path: '/aasra-ghar/apply' });

export default async function Apply({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  if (sp.message) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand" strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Application received</h1>
        <p className="mt-3 text-slate-600">{sp.message}</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/aasra-ghar" className="btn-primary">Back to Aasra Ghar</Link><Link href="/" className="btn-outline">Home</Link></div>
      </div>
    );
  }
  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <HomeShelter className="mb-6 w-44 sm:float-right sm:ml-6 sm:w-52" />
      <p className="eyebrow">Aasra Ghar</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Join the foster home network</h1>
      <p className="mt-3 max-w-2xl text-slate-600">A few days of safe space can change what happens to a rescued animal. Tell us about your home. We review every application and photo set before anyone is placed with you.</p>
      <div className="clear-both -mb-2 mt-6"><PawTrail n={7} amp={12} height={56} width={420} size={16} /></div>
      <div className="mt-4"><AasraApplyForm initialError={sp.error} /></div>
    </div>
  );
}
