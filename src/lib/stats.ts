import { unstable_cache } from 'next/cache';
import { publicClient } from '@/lib/supabase/public';

export type PublicStats = { handlers: number; fosters: number; visits: number };

/** Real counts only, from a SECURITY DEFINER function that returns numbers and nothing else. */
export const getPublicStats = unstable_cache(
  async (): Promise<PublicStats> => {
    const { data } = await publicClient().rpc('public_stats');
    const d = (data ?? {}) as Partial<PublicStats>;
    return { handlers: Number(d.handlers ?? 0), fosters: Number(d.fosters ?? 0), visits: Number(d.visits ?? 0) };
  },
  ['public-stats'],
  { revalidate: 300, tags: ['providers', 'landing'] },
);
