import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import JoinForm from '@/components/JoinForm';
import { googleEnabled } from '@/lib/googleAuth';
import { getPartner } from '@/lib/jobs';
import { JOIN_COOKIE, readDraft } from '@/lib/join';
import { PROVIDER_TYPES } from '@/lib/schemas';
import { pageMeta } from '@/lib/seo';
import { getSiteSettings, whatsappLink } from '@/lib/theme';
import { getSessionProfile } from '@/lib/utils';

export const generateMetadata = () => pageMeta({ title: 'Register as a Dog Walker or Pet Sitter', description: 'Join Petixa in about a minute. Tell us your name, mobile number and PIN code to register as a dog walker, pet sitter, groomer or vet.', path: '/join' });

export default async function Join({ searchParams }: { searchParams: Promise<{ as?: string; error?: string }> }) {
  const [sp, { supabase, user, profile }, { general }, google, jar] = await Promise.all([searchParams, getSessionProfile(), getSiteSettings(), googleEnabled(), cookies()]);
  if (user && profile?.role !== 'admin' && (await getPartner(supabase, user.id))) redirect('/jobs');
  // Someone who came back from the Google page finds their answers still there.
  const draft = readDraft(jar.get(JOIN_COOKIE)?.value);
  const as = (PROVIDER_TYPES as readonly string[]).includes(sp.as ?? '') ? sp.as! : '';
  const initial = {
    provider_type: as || draft?.provider_type || '',
    full_name: draft?.full_name ?? profile?.full_name ?? '',
    phone: draft?.phone ?? profile?.phone ?? '',
    pincode: draft?.pincode ?? profile?.pincode ?? '',
    city: draft?.city ?? profile?.city ?? '',
  };
  const startAt = draft && !user ? 3 : initial.provider_type ? 2 : 1;
  return (
    <div className="mx-auto w-full max-w-lg px-4 pb-16 pt-6 sm:pt-12">
      {sp.error && <p role="alert" className="mb-5 rounded-[var(--r-input)] border-2 border-brand bg-brand-soft px-4 py-3 text-lg font-semibold text-brand-dark">{sp.error}</p>}
      <JoinForm signedIn={!!user} google={!!google} initial={initial} startAt={startAt} wa={whatsappLink(general.whatsapp)} />
    </div>
  );
}
