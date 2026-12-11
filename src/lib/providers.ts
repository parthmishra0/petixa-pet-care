import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export const TYPE_META = {
  pet_sitter: { label: 'Pet sitter', plural: 'Pet sitters', blurb: 'Home visits and stays while you are away' },
  dog_walker: { label: 'Dog walker', plural: 'Dog walkers', blurb: 'Regular walks and exercise' },
  groomer: { label: 'Groomer', plural: 'Groomers', blurb: 'Baths, trims and coat care' },
  vet: { label: 'Vet', plural: 'On-call vets', blurb: 'Home visits and call-backs for sick pets' },
} as const;
export type ProviderType = keyof typeof TYPE_META;

export const DAY_LABEL: Record<string, string> = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

export const PET_LABEL = { dogs: 'Dogs', cats: 'Cats', both: 'Dogs and cats' } as const;
export type PetTypes = keyof typeof PET_LABEL;
/** Pet filter value from the URL: dog or cat. */
export const PET_FILTERS = { dog: 'dogs', cat: 'cats' } as const;

export type ProviderFilters = { type?: string; pet?: string; radius?: number };

/** Aggregate-only starting rates per service (no identities). Safe for logged-out pages. */
export const getRateHints = unstable_cache(
  async () => {
    const { data } = await publicClient().rpc('public_rate_hints');
    return ((data ?? {}) as Record<string, number>);
  },
  ['rate-hints'],
  { revalidate: 300, tags: ['providers'] },
);

export const getLandingData = unstable_cache(
  async () => {
    const db = publicClient();
    const [{ data: services }, { data: rescues }] = await Promise.all([
      db.from('services').select('*').eq('is_active', true).order('base_price_inr'),
      db.from('aasra_ghar_rescues').select('*').eq('foster_status', 'needs_foster').order('created_at', { ascending: false }).limit(3),
    ]);
    return { services: services ?? [], rescues: rescues ?? [] };
  },
  ['landing-data'],
  { revalidate: 300, tags: ['providers', 'landing'] },
);
