import { requireAdmin } from '@/lib/admin';
import AdminTabs from '@/components/admin/AdminTabs';
import { adminSignOut } from '@/app/actions/auth';

export const metadata = { robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div>
      <div className="border-b border-line bg-gray-50">
        <div className="container-page flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1"><AdminTabs /></div>
          <form action={adminSignOut}><button className="btn-ghost btn-sm shrink-0 text-xs">Sign out</button></form>
        </div>
      </div>
      {children}
    </div>
  );
}
