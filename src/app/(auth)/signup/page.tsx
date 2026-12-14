import Link from 'next/link';
import { signup } from '@/app/actions/auth';
import { Field, Flash, SelectField } from '@/components/ui';
import LocationFields from '@/components/LocationFields';
import GoogleButton from '@/components/GoogleButton';

export const metadata = { title: 'Create your account' };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const sp = await searchParams;
  // Someone who came from a "Join as a partner" link creates an account first, then fills in the partner application.
  const partner = (sp.next ?? '').startsWith('/providers/apply');
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        {partner ? (
          <>
            <p className="eyebrow">Work with Petixa</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Become a Petixa partner</h1>
            <p className="mt-1 text-sm text-gray-600">Step 1: create your account. Step 2: fill in the partner application. Our team reviews every application and calls shortlisted partners for a 1-on-1 interview.</p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold tracking-tight">Create your account</h1>
            <p className="mt-1 text-sm text-gray-600">Share your neighbourhood, and the Petixa team appoints a vetted care partner near your home.</p>
          </>
        )}
        <div className="card mt-6 p-6">
          <Flash error={sp.error} />
          <GoogleButton label="Sign up with Google" next={sp.next ?? ''} from={`/signup${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} />
          <form action={signup} className="space-y-4">
            <input type="hidden" name="next" value={sp.next ?? ''} />
            <Field name="full_name" label="Full name" required autoComplete="name" />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="phone" label="Mobile number" type="tel" required placeholder="98450 12345" autoComplete="tel" hint="We use this for booking updates only." />
            <div className="border-t border-gray-100 pt-4">
              <p className="mb-3 text-sm font-semibold">Your neighbourhood</p>
              <LocationFields gps showLocality localityLabel="Locality or area" />
            </div>
            <Field name="password" label="Password" type="password" required autoComplete="new-password" hint="At least 8 characters." />
            <button className="btn-primary w-full">Create account</button>
          </form>
          <p className="mt-4 text-xs text-gray-500">
            By signing up you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </div>
        <p className="mt-5 text-center text-sm text-gray-600">
          Already have an account? <Link href={`/login${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} className="font-semibold text-brand hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
