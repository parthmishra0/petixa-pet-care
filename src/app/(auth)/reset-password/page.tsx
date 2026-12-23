import AuthShell from '@/components/AuthShell';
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
    <AuthShell title="Choose a new password" text="Use at least 8 characters.">
        <div>
          <Flash error={sp.error} />
          <form action={resetPassword} className="space-y-4">
            <Field name="password" label="New password" type="password" required autoComplete="new-password" hint="At least 8 characters." />
            <Field name="confirm" label="Confirm new password" type="password" required autoComplete="new-password" />
            <button className="btn-primary btn-lg w-full">Update password</button>
          </form>
        </div>
    </AuthShell>
  );
}
