import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { requireUser, fmtDateTime, type Row } from '@/lib/utils';
import { Empty, PageHeader } from '@/components/ui';
import LiveRefresh from '@/components/LiveRefresh';

export const metadata = { title: 'Notifications' };

async function markAllRead() {
  'use server';
  const { supabase, user } = await requireUser('/notifications');
  await supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id).eq('is_read', false);
  revalidatePath('/', 'layout');
}

export default async function Notifications() {
  const { supabase, user } = await requireUser('/notifications');
  const { data } = await supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50);
  const unread = (data ?? []).filter((n: Row) => !n.is_read).length;
  return (
    <div className="container-page max-w-2xl py-10">
      <LiveRefresh userId={user.id} />
      <PageHeader
        title="Notifications"
        action={unread > 0 ? <form action={markAllRead}><button className="btn-outline btn-sm">Mark all as read</button></form> : undefined}
      />
      {!data?.length ? (
        <Empty title="You are all caught up" hint="Booking updates and handler check-ins show up here." />
      ) : (
        <ul className="space-y-3">
          {data.map((n: Row) => (
            <li key={n.id} className={`card p-4 ${n.is_read ? '' : 'border-brand bg-brand-soft'}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{n.title}</p>
                  {n.body && <p className="mt-0.5 text-sm text-gray-700">{n.body}</p>}
                  <p className="mt-1 text-xs text-gray-500">{fmtDateTime(n.created_at)}</p>
                </div>
                {n.link && <Link href={n.link} className="btn-outline btn-sm shrink-0">Open</Link>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
