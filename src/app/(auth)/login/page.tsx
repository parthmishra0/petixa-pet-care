import AuthShell from '@/components/AuthShell';
import Link from 'next/link';
import { login, magicLink } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import GoogleButton from '@/components/GoogleButton';

export const metadata = { title: 'Sign in' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; next?: string }> }) {
  const sp = await searchParams;
  const partner = !!sp.next?.startsWith('/join');
  return (
    <AuthShell title={partner ? 'Finish registering' : 'Welcome back'} text={partner ? 'Sign in and your registration is saved.' : 'Sign in to manage your pets, bookings and updates.'}>
        <div>
          <Flash error={sp.error} message={sp.message} />
          <GoogleButton next={sp.next ?? ''} from={`/login${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} />
          <form action={login} className="space-y-4">
            <input type="hidden" name="next" value={sp.next ?? ''} />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="password" label="Password" type="password" required autoComplete="current-password" />
            <button className="btn-primary btn-lg w-full">Sign in</button>
          </form>
          <div className="mt-3 text-right">
            <Link href="/forgot-password" className="font-medium text-brand hover:underline">Forgot password?</Link>
          </div>
          <div className="my-5 flex items-center gap-3 text-base text-muted">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>
          <form action={magicLink} className="space-y-3">
            <input type="hidden" name="next" value={sp.next ?? ''} />
            <Field name="email" id="magic-email" label="Email me a sign-in link" type="email" required placeholder="you@example.com" />
            <button className="btn-outline w-full">Send magic link</button>
          </form>
        </div>
        <p className="mt-5 text-center text-muted">
          {partner ? 'No account yet?' : 'New to Petixa?'} <Link href={partner ? '/join' : `/signup${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} className="font-semibold text-brand hover:underline">{partner ? 'Register here' : 'Create an account'}</Link>
        </p>
    </AuthShell>
  );
}
