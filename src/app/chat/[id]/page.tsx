import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, PawPrint, Phone, CheckCircle2, Clock } from 'lucide-react';
import { requireUser, type Row } from '@/lib/utils';
import { Flash } from '@/components/ui';
import ChatLive from '@/components/chat/ChatLive';
import ChatComposer from '@/components/chat/ChatComposer';
import { decideRequest, respondToRequest } from '@/app/actions/match';
import { SERVICE_LABEL, SERVICE_TONE, whenText } from '@/lib/jobs';

export const metadata = { title: 'Chat' };
export const dynamic = 'force-dynamic';

const time = (d: string) => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date(d));
const dayLabel = (d: string) => new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(d));

export default async function ChatPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; message?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const here = `/chat/${id}`;
  const { supabase, user } = await requireUser(here);

  const [{ data: mine }, { data: incoming }, { data: msgs }] = await Promise.all([
    supabase.rpc('my_match_requests'),
    supabase.rpc('incoming_match_requests'),
    supabase.from('match_messages').select('id, sender_id, body, created_at').eq('request_id', id).order('created_at').limit(300),
  ]);
  const asParent = ((mine ?? []) as Row[]).find((r) => r.id === id);
  const asPartner = ((incoming ?? []) as Row[]).find((r) => r.id === id);
  const r = asPartner ?? asParent;
  if (!r) notFound();
  const partnerView = !!asPartner;

  // Opening the chat clears its alerts.
  await supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id).eq('link', here).eq('is_read', false);

  const tone = SERVICE_TONE[r.service] ?? SERVICE_TONE.dog_walker!;
  const other = partnerView ? r.parent_name : r.provider_name;
  const photo = partnerView ? r.pet_photo : r.provider_photo;
  const open = ['sent', 'accepted', 'booked'].includes(r.status);
  const list = (msgs ?? []) as Row[];

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col bg-sunken pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <ChatLive requestId={id} />
      {/* Who and what */}
      <header className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-page flex max-w-2xl items-center gap-3 py-3">
          <Link href={partnerView ? '/jobs' : '/requests'} aria-label="Back" className="press grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-sunken"><ArrowLeft className="h-5 w-5" aria-hidden /></Link>
          <span className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full font-semibold ${tone.chip}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : partnerView ? <PawPrint className="h-5 w-5" aria-hidden /> : String(other ?? '?').slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{partnerView ? `${r.pet_name ?? 'A pet'} · ${other}` : other}</p>
            <p className="truncate text-xs text-muted">{SERVICE_LABEL[r.service]}{whenText(r) ? ` · ${whenText(r)}` : ''}</p>
          </div>
        </div>

        {/* What happens next */}
        <div className="container-page max-w-2xl pb-3">
          {r.status === 'sent' && !partnerView && (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-sunken px-4 py-3 text-sm">
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-muted" aria-hidden />Waiting for {other} to confirm the charge</span>
              <form action={decideRequest}><input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={here} /><button name="decision" value="cancel" className="font-semibold text-muted underline underline-offset-2">Cancel</button></form>
            </div>
          )}
          {r.status === 'sent' && partnerView && (
            <form action={respondToRequest} className="grid grid-cols-[1fr,1fr,auto] items-end gap-2 rounded-2xl bg-sunken p-3">
              <input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={here} />
              <div><label htmlFor="price" className="label !mb-1 text-xs">Your charge (₹)</label><input id="price" name="price" inputMode="numeric" pattern="[0-9]*" required className="input !min-h-10 bg-white" placeholder="500" /></div>
              <div><label htmlFor="time" className="label !mb-1 text-xs">Time (optional)</label><input id="time" name="time" maxLength={80} className="input !min-h-10 bg-white" placeholder="8 to 9 am" /></div>
              <button name="decision" value="accept" className="btn-primary !min-h-10">Take job</button>
              <button name="decision" value="decline" formNoValidate className="col-span-3 justify-self-start text-xs font-semibold text-muted underline underline-offset-2">I can’t take this one</button>
            </form>
          )}
          {r.status === 'accepted' && !partnerView && (
            <form action={decideRequest} className="flex items-center gap-2 rounded-2xl bg-aasra-soft p-3">
              <input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={here} />
              <div className="min-w-0 flex-1 text-sm"><p className="text-lg font-semibold">₹{r.quoted_price_inr}</p>{r.confirmed_time && <p className="truncate text-muted">{r.confirmed_time}</p>}</div>
              <button name="decision" value="cancel" className="btn-ghost btn-sm">Cancel</button>
              <button name="decision" value="book" className="btn-primary">Book for ₹{r.quoted_price_inr}</button>
            </form>
          )}
          {r.status === 'accepted' && partnerView && (
            <p className="flex items-center gap-2 rounded-2xl bg-sunken px-4 py-3 text-sm"><Clock className="h-4 w-4 text-muted" aria-hidden />You offered ₹{r.quoted_price_inr}. Waiting for {other} to book.</p>
          )}
          {r.status === 'booked' && (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-aasra-soft px-4 py-3 text-sm">
              <span className="flex items-center gap-2 font-medium text-aasra"><CheckCircle2 className="h-4 w-4" aria-hidden />Booked at ₹{r.quoted_price_inr}{r.confirmed_time ? ` · ${r.confirmed_time}` : ''}</span>
              {partnerView && r.parent_phone && <a href={`tel:${r.parent_phone}`} className="btn-primary btn-sm shrink-0"><Phone className="h-4 w-4" aria-hidden />Call</a>}
            </div>
          )}
          {!open && <p className="rounded-2xl bg-sunken px-4 py-3 text-sm text-muted">{r.status === 'declined' ? 'This partner was not available, so the chat is closed.' : 'This request was cancelled, so the chat is closed.'}</p>}
        </div>
      </header>

      <div className="container-page max-w-2xl flex-1 py-4">
        <Flash error={sp.error} message={sp.message} />
        {partnerView && r.pet_marks && (
          <p className="mx-auto mb-4 max-w-sm rounded-2xl bg-white px-4 py-3 text-center text-xs text-muted shadow-sm">
            {r.pet_name}’s mark: <span className="text-ink">{r.pet_marks}</span>
          </p>
        )}
        {list.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted">{partnerView ? `Say hello to ${other} and ask anything about ${r.pet_name ?? 'their pet'}.` : `Say hello to ${other}. Ask anything before you book.`}</p>
        ) : (
          <ol className="space-y-2">
            {list.map((m, i) => {
              const me = m.sender_id === user.id;
              const newDay = i === 0 || dayLabel(m.created_at) !== dayLabel(list[i - 1]!.created_at);
              return (
                <li key={m.id}>
                  {newDay && <p className="my-3 text-center text-xs font-medium text-muted">{dayLabel(m.created_at)}</p>}
                  <div className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
                    <p className={`max-w-[80%] whitespace-pre-wrap break-words rounded-3xl px-4 py-2.5 text-[15px] leading-snug shadow-sm ${me ? 'rounded-br-lg bg-brand text-white' : 'rounded-bl-lg bg-white'}`}>
                      {m.body}
                      <span className={`ml-2 align-bottom text-[11px] ${me ? 'text-white/70' : 'text-muted'}`}>{time(m.created_at)}</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
        <div id="end" />
      </div>

      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] z-20 border-t border-line bg-white lg:bottom-0">
        <div className="container-page max-w-2xl py-3">
          {open ? <ChatComposer id={id} /> : <p className="text-center text-sm text-muted">This chat is closed.</p>}
        </div>
      </div>
    </div>
  );
}
