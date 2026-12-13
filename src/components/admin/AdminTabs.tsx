'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const MAIN: Array<[string, string]> = [
  ['Overview', '/admin'], ['Requests', '/admin/requests'], ['Partners', '/admin/providers'], ['Aasra Ghar', '/admin/aasra-ghar'], ['Shop', '/admin/shop'], ['Inquiries', '/admin/inquiries'],
  ['Blog', '/admin/blog'], ['Pages & Sections', '/admin/pages'], ['Design & Theme', '/admin/design'],
];
const MORE: Array<[string, string]> = [
  ['Bookings', '/admin/bookings'], ['People', '/admin/people'], ['B2B', '/admin/b2b'], ['Payouts', '/admin/settings'],
];

export default function AdminTabs() {
  const path = usePathname();
  const on = (h: string) => (h === '/admin' ? path === '/admin' : path === h || path.startsWith(h + '/'));
  const cls = (h: string, small = false) =>
    `whitespace-nowrap rounded-lg px-3 py-2 font-semibold ${small ? 'text-xs' : 'text-sm'} ${on(h) ? 'bg-brand text-white' : 'text-gray-700 hover:bg-white hover:text-brand'}`;
  return (
    <nav className="container-page flex items-center gap-1 overflow-x-auto py-2" aria-label="Admin">
      {MAIN.map(([t, h]) => <Link key={h} href={h} className={cls(h)} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}
      <span className="mx-2 h-5 w-px shrink-0 bg-line" aria-hidden />
      {MORE.map(([t, h]) => <Link key={h} href={h} className={cls(h, true)} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}
    </nav>
  );
}
