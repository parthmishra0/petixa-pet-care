import AuthShell from '@/components/AuthShell';
import Link from 'next/link';
import { signup } from '@/app/actions/auth';
import { Field, Flash, SelectField } from '@/components/ui';
import LocationFields from '@/components/LocationFields';
import GoogleButton from '@/components/GoogleButton';

export const metadata = { title: 'Create your account' };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const sp = await searchParams;
  return (
    <AuthShell title="Create your account" text="Share your neighbourhood, and the Petixa team appoints a vetted care partner near your home.">
        <div>
          <Flash error={sp.error} />
          <GoogleButton label="Sign up with Google" next={sp.next ?? ''} from={`/signup${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} />
          <form action={signup} className="space-y-4">
            <input type="hidden" name="next" value={sp.next ?? ''} />
            <Field name="full_name" label="Full name" required autoComplete="name" />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="phone" label="Mobile number" type="tel" required placeholder="98450 12345" autoComplete="tel" hint="We use this for booking updates only." />
            <div className="border-t border-line pt-4">
              <p className="mb-3 text-sm font-semibold">Your neighbourhood</p>
              <LocationFields gps showLocality localityLabel="Locality or area" />
            </div>
            <Field name="password" label="Password" type="password" required autoComplete="new-password" hint="At least 8 characters." />
            <button className="btn-primary btn-lg w-full">Create account</button>
          </form>
          <p className="mt-4 text-xs text-muted">
            By signing up you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
          </p>
        </div>
        <p className="mt-5 text-center text-muted">
          Already have an account? <Link href={`/login${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} className="font-semibold text-brand hover:underline">Sign in</Link>
        </p>
    </AuthShell>
  );
}
