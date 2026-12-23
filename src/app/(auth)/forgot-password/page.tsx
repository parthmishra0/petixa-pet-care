import AuthShell from '@/components/AuthShell';
import Link from 'next/link';
import { forgotPassword } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';

export const metadata = { title: 'Reset your password' };

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  return (
    <AuthShell title="Reset your password" text="Enter your email and we will send you a link to set a new one.">
        <div>
          <Flash error={sp.error} message={sp.message} />
          <form action={forgotPassword} className="space-y-4">
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <button className="btn-primary btn-lg w-full">Send reset link</button>
          </form>
        </div>
        <p className="mt-5 text-center">
          <Link href="/login" className="font-semibold text-brand hover:underline">Back to sign in</Link>
        </p>
    </AuthShell>
  );
}
