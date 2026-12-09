import Link from 'next/link';
import { requireRole } from '@/lib/utils';

const TABS: Array<[string, string]> = [
  ['Overview', '/admin'],
  ['Bookings and payments', '/admin/bookings'],
  ['People', '/admin/people'],
  ['Providers', '/admin/providers'],
  ['Aasra Ghar', '/admin/aasra-ghar'],
  ['B2B campaigns', '/admin/b2b'],
  ['Payouts and settings', '/admin/settings'],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole(['admin'], '/admin');
  return (
    <div>
      <div className="border-b border-line bg-gray-50">
        <nav className="container-page flex gap-1 overflow-x-auto py-2" aria-label="Admin">
          {TABS.map(([t, h]) => (
            <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-white hover:text-brand">
              {t}
            </Link>
          ))}
        </nav>
      </div>
      {children}
    </div>
  );
}
