import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export const TYPE_META = {
  pet_sitter: { label: 'Pet sitter', plural: 'Pet sitters', blurb: 'Home visits and stays while you are away' },
  dog_walker: { label: 'Dog walker', plural: 'Dog walkers', blurb: 'Regular walks and exercise' },
  groomer: { label: 'Groomer', plural: 'Groomers', blurb: 'Baths, trims and coat care' },
} as const;
export type ProviderType = keyof typeof TYPE_META;

export const DAY_LABEL: Record<string, string> = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

export const PET_LABEL = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' } as const;
export type PetTypes = keyof typeof PET_LABEL;
/** Pet filter value from the URL: dog or cat. */
export const PET_FILTERS = { dog: 'dogs', cat: 'cats' } as const;

export type ProviderFilters = { type?: string; city?: string; area?: string; max?: number; day?: string; pet?: string; pin?: string };

export const listProviders = unstable_cache(
  async (f: ProviderFilters) => {
    // PIN or city search: ranks come from a SECURITY DEFINER function (0 exact PIN, 1 same 3-digit prefix, 2 same city) that exposes no contact data.
    const pin = f.pin && /^[1-9][0-9]{5}$/.test(f.pin) ? f.pin : '';
    let near: Map<string, number> | null = null;
    if (pin || f.city) {
      const { data: ranks } = await publicClient().rpc('providers_near', { p_pin: pin, p_city: f.city ?? '' });
      near = new Map(((ranks ?? []) as Array<{ id: string; match_rank: number | null }>).filter((r) => r.match_rank !== null).map((r) => [r.id, r.match_rank as number]));
      if (!near.size) return [];
    }
    let q = publicClient()
      .from('providers')
      .select('id, slug, full_name, provider_type, city, state, pin_prefix, area, headline, bio, experience_years, starting_rate_inr, available_days, is_featured, pet_types, provider_services(title, price_inr, unit)')
      .eq('status', 'approved')
      .order('is_featured', { ascending: false })
      .order('experience_years', { ascending: false })
      .limit(60);
    if (f.type && f.type in TYPE_META) q = q.eq('provider_type', f.type);
    if (near) q = q.in('id', [...near.keys()]);
    if (f.area) q = q.ilike('area', `%${f.area.replace(/[%,]/g, '')}%`);
    if (f.max) q = q.lte('starting_rate_inr', f.max);
    if (f.day) q = q.contains('available_days', [f.day]);
    if (f.pet && f.pet in PET_FILTERS) q = q.in('pet_types', [PET_FILTERS[f.pet as keyof typeof PET_FILTERS], 'both']);
    const { data } = await q;
    const rows = data ?? [];
    if (!near) return rows;
    return rows.map((r) => ({ ...r, match_rank: near!.get(r.id) ?? 2 })).sort((a, b) => a.match_rank - b.match_rank);
  },
  ['providers-list'],
  { revalidate: 120, tags: ['providers'] },
);

export const getLandingData = unstable_cache(
  async () => {
    const db = publicClient();
    const [{ data: services }, { data: rescues }, { data: providers }] = await Promise.all([
      db.from('services').select('*').eq('is_active', true).order('base_price_inr'),
      db.from('aasra_ghar_rescues').select('*').eq('foster_status', 'needs_foster').order('created_at', { ascending: false }).limit(3),
      db.from('providers').select('id, slug, full_name, provider_type, city, area, headline, experience_years, starting_rate_inr, available_days, is_featured, pet_types').eq('status', 'approved').order('is_featured', { ascending: false }).limit(3),
    ]);
    return { services: services ?? [], rescues: rescues ?? [], providers: providers ?? [] };
  },
  ['landing-data'],
  { revalidate: 300, tags: ['providers', 'landing'] },
);
