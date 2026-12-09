import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export const TYPE_META = {
  pet_sitter: { label: 'Pet sitter', plural: 'Pet sitters', blurb: 'Home visits and stays while you are away' },
  dog_walker: { label: 'Dog walker', plural: 'Dog walkers', blurb: 'Regular walks and exercise' },
  groomer: { label: 'Groomer', plural: 'Groomers', blurb: 'Baths, trims and coat care' },
} as const;
export type ProviderType = keyof typeof TYPE_META;

export const DAY_LABEL: Record<string, string> = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

export type ProviderFilters = { type?: string; city?: string; area?: string; max?: number; day?: string };

export const listProviders = unstable_cache(
  async (f: ProviderFilters) => {
    let q = publicClient()
      .from('providers')
      .select('id, slug, full_name, provider_type, city, area, headline, bio, experience_years, starting_rate_inr, available_days, is_featured, provider_services(title, price_inr, unit)')
      .eq('status', 'approved')
      .order('is_featured', { ascending: false })
      .order('experience_years', { ascending: false })
      .limit(60);
    if (f.type && f.type in TYPE_META) q = q.eq('provider_type', f.type);
    if (f.city) q = q.eq('city', f.city);
    if (f.area) q = q.ilike('area', `%${f.area.replace(/[%,]/g, '')}%`);
    if (f.max) q = q.lte('starting_rate_inr', f.max);
    if (f.day) q = q.contains('available_days', [f.day]);
    const { data } = await q;
    return data ?? [];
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
      db.from('providers').select('id, slug, full_name, provider_type, city, area, headline, experience_years, starting_rate_inr, available_days, is_featured').eq('status', 'approved').order('is_featured', { ascending: false }).limit(3),
    ]);
    return { services: services ?? [], rescues: rescues ?? [], providers: providers ?? [] };
  },
  ['landing-data'],
  { revalidate: 300, tags: ['providers', 'landing'] },
);
