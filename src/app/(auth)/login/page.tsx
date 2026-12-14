import Link from 'next/link';
import { login, magicLink } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import GoogleButton from '@/components/GoogleButton';
import { Briefcase } from 'lucide-react';

export const metadata = { title: 'Sign in' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; next?: string }> }) {
  const sp = await searchParams;
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-gray-600">Sign in to manage your pets, bookings and updates.</p>
        <div className="card mt-6 p-6">
          <Flash error={sp.error} message={sp.message} />
          <GoogleButton next={sp.next ?? ''} from={`/login${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} />
          <form action={login} className="space-y-4">
            <input type="hidden" name="next" value={sp.next ?? ''} />
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="password" label="Password" type="password" required autoComplete="current-password" />
            <button className="btn-primary w-full">Sign in</button>
          </form>
          <div className="mt-3 text-right text-sm">
            <Link href="/forgot-password" className="font-medium text-brand hover:underline">Forgot password?</Link>
          </div>
          <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>
          <form action={magicLink} className="space-y-3">
            <Field name="email" label="Email me a sign-in link" type="email" required placeholder="you@example.com" />
            <button className="btn-outline w-full">Send magic link</button>
          </form>
        </div>
        <p className="mt-5 text-center text-sm text-gray-600">
          New to Petixa? <Link href={`/signup${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ''}`} className="font-semibold text-brand hover:underline">Create an account</Link>
        </p>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-sm text-gray-600">
          <Briefcase className="h-4 w-4" aria-hidden />Pet care professional?
          <Link href="/signup?next=%2Fproviders%2Fapply" className="font-semibold text-brand hover:underline">Join as a Petixa partner</Link>
        </p>
      </div>
    </div>
  );
}
