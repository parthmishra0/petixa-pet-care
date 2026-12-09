import { redirect } from 'next/navigation';
import { resetPassword } from '@/app/actions/auth';
import { Field, Flash } from '@/components/ui';
import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Choose a new password' };

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/forgot-password?error=' + encodeURIComponent('Your reset link has expired. Request a new one.'));
  return (
    <div className="container-page grid min-h-[70vh] place-items-center py-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-extrabold tracking-tight">Choose a new password</h1>
        <div className="card mt-6 p-6">
          <Flash error={sp.error} />
          <form action={resetPassword} className="space-y-4">
            <Field name="password" label="New password" type="password" required autoComplete="new-password" hint="At least 8 characters." />
            <Field name="confirm" label="Confirm new password" type="password" required autoComplete="new-password" />
            <button className="btn-primary w-full">Update password</button>
          </form>
        </div>
      </div>
    </div>
  );
}
