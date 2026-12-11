import Link from 'next/link';
import { requireRole, label, fmtDate, fmtDateTime, PROFILE_COLS, type Row } from '@/lib/utils';
import { mapsLink } from '@/lib/admin';
import { saveRoleAndVerification, deletePerson } from '@/app/actions/admin';
import ConfirmButton from '@/components/ConfirmButton';
import { Flash, PageHeader } from '@/components/ui';

export const metadata = { title: 'People' };

const ROLES = ['pet_parent', 'handler', 'city_host', 'admin'];

export default async function People({ searchParams }: { searchParams: Promise<{ error?: string; message?: string; role?: string }> }) {
  const sp = await searchParams;
  const { supabase, user } = await requireRole(['admin'], '/admin/people');
  let q = supabase.from('profiles').select(PROFILE_COLS).order('created_at', { ascending: false }).limit(300);
  if (sp.role && ROLES.includes(sp.role)) q = q.eq('role', sp.role);
  const { data: people } = await q;
  const ids = (people ?? []).map((p: Row) => p.id);
  const [{ data: petRows }, { data: locRows }] = ids.length
    ? await Promise.all([supabase.from('pets').select('owner_id, name, species, breed').in('owner_id', ids), supabase.rpc('admin_user_locations')])
    : [{ data: [] as Row[] }, { data: [] as Row[] }];
  const petsBy = new Map<string, Row[]>();
  for (const pt of (petRows ?? []) as Row[]) petsBy.set(pt.owner_id, [...(petsBy.get(pt.owner_id) ?? []), pt]);
  const locBy = new Map<string, Row>(((locRows ?? []) as Row[]).filter((l) => l.kind === 'customer').map((l) => [l.id, l]));
  const back = `/admin/people${sp.role ? `?role=${sp.role}` : ''}`;
  return (
    <div className="container-page py-10">
      <PageHeader title="People" subtitle="Verify and onboard partners, appoint city hosts, and manage roles." />
      <Flash error={sp.error} message={sp.message} />
      <div className="mb-5 flex flex-wrap gap-2">
        <Link href="/admin/people" className={`btn-sm ${!sp.role ? 'btn-primary' : 'btn-outline'}`}>Everyone</Link>
        {ROLES.map((r) => <Link key={r} href={`/admin/people?role=${r}`} className={`btn-sm ${sp.role === r ? 'btn-primary' : 'btn-outline'}`}>{label(r)}</Link>)}
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[820px]">
          <thead className="border-b border-line bg-surface"><tr><th className="th">Person</th><th className="th">Location and pets</th><th className="th">Joined</th><th className="th" colSpan={3}>Role and verification</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(people ?? []).map((p: Row) => (
              <tr key={p.id}>
                <td className="td">
                  <p className="font-semibold">{p.full_name || '—'}</p>
                  <p className="text-xs text-gray-500">{p.email}{p.phone ? ` · ${p.phone}` : ''}</p>
                  {p.wants_handler && p.role === 'pet_parent' && <span className="badge mt-1 bg-red-50 text-red-700">Wants to be a partner</span>}
                </td>
                <td className="td text-sm">
                  <p>{[p.locality, p.city, p.state].filter(Boolean).join(', ') || '—'}{p.pincode ? ` · ${p.pincode}` : ''}</p>
                  <p className="text-xs text-gray-500">{p.location_updated_at ? `${p.location_source === 'gps' ? 'GPS' : 'PIN'} updated ${fmtDateTime(p.location_updated_at)}` : 'No location yet'}
                    {mapsLink(locBy.get(p.id)?.latitude, locBy.get(p.id)?.longitude) && <> · <a href={mapsLink(locBy.get(p.id)?.latitude, locBy.get(p.id)?.longitude)} target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline">Google Maps</a></>}
                  </p>
                  {!!petsBy.get(p.id)?.length && <p className="mt-1 text-xs text-gray-700">Pets: {petsBy.get(p.id)!.map((pt) => `${pt.name} (${pt.species}${pt.breed ? `, ${pt.breed}` : ''})`).join(', ')}</p>}
                </td>
                <td className="td whitespace-nowrap">{fmtDate(p.created_at)}</td>
                <td className="td" colSpan={3}>
                  <form action={saveRoleAndVerification} className="flex flex-wrap items-center gap-3">
                    <input type="hidden" name="user_id" value={p.id} />
                    <input type="hidden" name="back" value={back} />
                    <select name="role" defaultValue={p.role} className="input w-auto py-1.5" aria-label={`Role for ${p.full_name}`}>
                      {ROLES.map((r) => <option key={r} value={r}>{label(r)}</option>)}
                    </select>
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is_verified" defaultChecked={p.is_verified} className="h-4 w-4 accent-brand" />Verified</label>
                    <button className="btn-primary btn-sm">Save</button>
                    {p.id === user.id && <span className="text-xs text-gray-500">(you)</span>}
                  </form>
                  {p.id !== user.id && (
                    <form action={deletePerson} className="mt-2">
                      <input type="hidden" name="user_id" value={p.id} />
                      <input type="hidden" name="back" value={back} />
                      <ConfirmButton message={`Delete ${p.full_name || p.email || 'this person'} for good? Their account, pets, requests and any partner profile will be removed. This can't be undone.`} className="text-xs font-medium text-red-700 underline hover:text-red-800">Delete account</ConfirmButton>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
