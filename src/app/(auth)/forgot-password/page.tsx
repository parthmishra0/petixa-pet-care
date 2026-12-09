import Link from 'next/link';
import { forgotPassword } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';

export const metadata = { title: 'Reset your password' };

export default async function ForgotPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const sp = await searchParams;
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-extrabold tracking-tight">Reset your password</h1>
        <p className="mt-1 text-sm text-gray-600">Enter your email and we will send you a link to set a new one.</p>
        <div className="card mt-6 p-6">
          <Flash error={sp.error} message={sp.message} />
          <form action={forgotPassword} className="space-y-4">
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <button className="btn-primary w-full">Send reset link</button>
          </form>
        </div>
        <p className="mt-5 text-center text-sm">
          <Link href="/login" className="font-semibold text-brand hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
