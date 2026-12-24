// Shared labels and helpers for partner jobs, requests and chat.
type Dates = { preferred_date?: string | null; end_date?: string | null; time_slot?: string | null };

export const SERVICE_LABEL: Record<string, string> = { pet_sitter: 'Pet sitting', dog_walker: 'Dog walking', vet: 'On-call vet' };
export const SLOT_LABEL: Record<string, string> = { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening', asap: 'Right now' };
// Literal classes so the build keeps them.
export const SERVICE_TONE: Record<string, { chip: string; soft: string; solid: string; ink: string }> = {
  pet_sitter: { chip: 'bg-sit-soft text-sit', soft: 'bg-sit-soft', solid: 'bg-sit', ink: 'text-sit' },
  dog_walker: { chip: 'bg-walk-soft text-walk', soft: 'bg-walk-soft', solid: 'bg-walk', ink: 'text-walk' },
  vet: { chip: 'bg-groom-soft text-groom', soft: 'bg-groom-soft', solid: 'bg-groom', ink: 'text-groom' },
};

const day = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

/** "Sat 13 Dec to Mon 15 Dec · Morning", or one day when the dates match. */
export function whenText(r: Dates) {
  const from = r.preferred_date ? day(r.preferred_date) : '';
  const to = r.end_date && r.end_date !== r.preferred_date ? day(r.end_date) : '';
  const range = from && to ? `${from} to ${to}` : from;
  return [r.time_slot === 'asap' ? '' : range, SLOT_LABEL[r.time_slot ?? ''] ?? ''].filter(Boolean).join(' · ');
}

/** Number of days in a from-to range, counting both ends. */
export function dayCount(r: Dates) {
  if (!r.preferred_date || !r.end_date) return 1;
  const ms = new Date(`${r.end_date}T12:00:00`).getTime() - new Date(`${r.preferred_date}T12:00:00`).getTime();
  return Math.max(1, Math.round(ms / 86400000) + 1);
}

export function petAge(dob: string | null | undefined) {
  if (!dob) return '';
  const b = new Date(`${dob}T12:00:00`);
  const n = new Date();
  let m = (n.getFullYear() - b.getFullYear()) * 12 + (n.getMonth() - b.getMonth());
  if (n.getDate() < b.getDate()) m -= 1;
  if (m < 1) return 'under a month old';
  if (m < 24) return `${m} month${m === 1 ? '' : 's'} old`;
  return `${Math.floor(m / 12)} years old`;
}

export type JobCard = {
  id: string; parent_name: string; parent_area: string | null; parent_phone: string | null;
  pet_name: string | null; pet_species: string | null; pet_photo: string | null; pet_dob: string | null; pet_marks: string | null;
  service: string; kind: string; preferred_date: string | null; end_date: string | null; time_slot: string | null; note: string | null;
  status: string; quoted_price_inr: number | null; confirmed_time: string | null; created_at: string; sample?: boolean;
};

const inDays = (n: number) => {
  const d = new Date(Date.now() + n * 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Sample jobs for the partner preview. Clearly labelled; nothing is sent from them. */
export function sampleJobs(): JobCard[] {
  const base = { parent_phone: null, pet_photo: null, kind: 'request', status: 'sent', quoted_price_inr: null, confirmed_time: null, created_at: new Date().toISOString(), sample: true };
  return [
    { ...base, id: 'sample-job-1', parent_name: 'Sample parent A', parent_area: 'Indiranagar', pet_name: 'Bruno', pet_species: 'dog', pet_dob: '2021-03-10', pet_marks: 'White patch on the chest', service: 'pet_sitter', preferred_date: inDays(2), end_date: inDays(4), time_slot: 'morning', note: 'He is shy for the first hour, then very friendly.' },
    { ...base, id: 'sample-job-2', parent_name: 'Sample parent B', parent_area: 'Koramangala', pet_name: 'Mishti', pet_species: 'dog', pet_dob: '2024-01-20', pet_marks: 'Brown ear tips, red collar', service: 'dog_walker', preferred_date: inDays(1), end_date: inDays(5), time_slot: 'evening', note: null },
    { ...base, id: 'sample-job-3', parent_name: 'Sample parent C', parent_area: 'HSR Layout', pet_name: 'Leo', pet_species: 'cat', pet_dob: '2019-07-01', pet_marks: 'Ginger, torn left ear', service: 'pet_sitter', preferred_date: inDays(6), end_date: inDays(6), time_slot: 'afternoon', note: 'Needs one tablet with food at 2 pm.' },
  ];
}

/** A signed-in user counts as a partner when they have a partner profile. */
export async function getPartner(supabase: { from: (t: string) => any }, uid: string) { // eslint-disable-line @typescript-eslint/no-explicit-any
  const { data } = await supabase.from('providers').select('id, full_name, status, provider_type, slug, starting_rate_inr, photos, area, city, bio, experience_years, pet_types, available_days').eq('user_id', uid).maybeSingle();
  return (data ?? null) as { id: string; full_name: string; status: string; provider_type: string; slug: string | null; starting_rate_inr: number | null; photos: string[] | null;
    area: string; city: string; bio: string | null; experience_years: number; pet_types: string; available_days: string[] } | null;
}
