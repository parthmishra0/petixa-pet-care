import Link from 'next/link';
import { adminLogin, adminSignOut } from '@/app/actions/auth';
import { Field, Flash, Logo } from '@/components/ui';
import { getSessionProfile } from '@/lib/utils';
import { ShieldCheck } from 'lucide-react';
import GoogleButton from '@/components/GoogleButton';

export const metadata = { title: 'Admin sign in', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  const { user, profile } = await getSessionProfile();
  const wrongAccount = !!user && profile?.role !== 'admin';
  return (
    <div className="grid min-h-[80vh] place-items-center bg-surface px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center"><Logo height={64} /></div>
        <div className="card p-6">
          <h1 className="flex items-center gap-2 text-xl font-semibold tracking-tight"><ShieldCheck className="h-5 w-5 text-brand" />Admin sign in</h1>
          <p className="mt-1 text-sm text-gray-600">Restricted to Petixa administrators.</p>
          <div className="mt-5"><Flash error={sp.error} /></div>
          {wrongAccount && (
            <div className="mb-4 rounded-lg border border-line bg-surface p-3 text-sm text-gray-700">
              You are signed in without admin access.
              <form action={adminSignOut} className="mt-2"><button className="btn-outline btn-sm">Sign out and use another account</button></form>
            </div>
          )}
          <GoogleButton next="/admin" from="/admin/login" />
          <form action={adminLogin} className="space-y-4">
            <Field name="email" label="Email" type="email" required autoComplete="email" />
            <Field name="password" label="Password" type="password" required autoComplete="current-password" />
            <button className="btn-primary w-full">Sign in</button>
          </form>
        </div>
        <p className="mt-5 text-center text-sm text-gray-600"><Link href="/" className="font-medium text-brand hover:underline">← Back to the website</Link></p>
      </div>
    </div>
  );
}
