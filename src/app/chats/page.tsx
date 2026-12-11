import Link from 'next/link';
import { MessageCircle, PawPrint } from 'lucide-react';
import { requireUser, type Row } from '@/lib/utils';
import LiveRefresh from '@/components/LiveRefresh';
import { SERVICE_LABEL, SERVICE_TONE, whenText } from '@/lib/jobs';

export const metadata = { title: 'Chats' };
export const dynamic = 'force-dynamic';

const when = (d: string) => {
  const t = new Date(d);
  const today = new Date().toDateString() === t.toDateString();
  return new Intl.DateTimeFormat('en-IN', today ? { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' } : { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }).format(t);
};

export default async function ChatsPage() {
  const { supabase, user } = await requireUser('/chats');
  const [{ data: mine }, { data: incoming }, { data: msgs }, { data: unread }] = await Promise.all([
    supabase.rpc('my_match_requests'),
    supabase.rpc('incoming_match_requests'),
    supabase.from('match_messages').select('request_id, sender_id, body, created_at').order('created_at', { ascending: false }).limit(400),
    supabase.from('notifications').select('link').eq('user_id', user.id).eq('is_read', false).like('link', '/chat/%'),
  ]);
  const last = new Map<string, Row>();
  for (const m of (msgs ?? []) as Row[]) if (!last.has(m.request_id)) last.set(m.request_id, m);
  const unreadSet = new Set(((unread ?? []) as Row[]).map((n) => String(n.link).slice(6)));

  const rows = [
    ...((incoming ?? []) as Row[]).map((r) => ({ id: r.id, name: `${r.pet_name ?? 'A pet'} · ${r.parent_name}`, photo: r.pet_photo, service: r.service, r })),
    ...((mine ?? []) as Row[]).map((r) => ({ id: r.id, name: r.provider_name, photo: r.provider_photo, service: r.service, r })),
  ]
    .filter((x) => last.has(x.id) || ['accepted', 'booked'].includes(x.r.status))
    .sort((a, b) => String(last.get(b.id)?.created_at ?? b.r.created_at).localeCompare(String(last.get(a.id)?.created_at ?? a.r.created_at)));

  return (
    <div className="container-page max-w-2xl py-8 pb-28">
      <LiveRefresh userId={user.id} />
      <h1 className="text-3xl font-semibold tracking-tight">Chats</h1>
      {rows.length === 0 ? (
        <div className="mt-6 rounded-[1.75rem] bg-white p-8 text-center shadow-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sit-soft text-sit"><MessageCircle className="h-6 w-6" aria-hidden /></span>
          <p className="mt-4 font-semibold">No chats yet</p>
          <p className="mt-1 text-sm text-muted">A chat starts when a job is sent or taken.</p>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-line overflow-hidden rounded-[1.5rem] bg-white shadow-sm">
          {rows.map((x) => {
            const m = last.get(x.id);
            const tone = SERVICE_TONE[x.service] ?? SERVICE_TONE.dog_walker!;
            const isNew = unreadSet.has(x.id);
            return (
              <li key={x.id}>
                <Link href={`/chat/${x.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-sunken">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full font-semibold ${tone.chip}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {x.photo ? <img src={x.photo} alt="" className="h-full w-full object-cover" /> : <PawPrint className="h-5 w-5" aria-hidden />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className={`truncate ${isNew ? 'font-bold' : 'font-semibold'}`}>{x.name}</span>
                      <span className="shrink-0 text-xs text-muted">{when(m?.created_at ?? x.r.created_at)}</span>
                    </span>
                    <span className={`block truncate text-sm ${isNew ? 'font-medium text-ink' : 'text-muted'}`}>
                      {m ? `${m.sender_id === user.id ? 'You: ' : ''}${m.body}` : `${SERVICE_LABEL[x.service]} · ${whenText(x.r)}`}
                    </span>
                  </span>
                  {isNew && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand" aria-label="New message" />}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
