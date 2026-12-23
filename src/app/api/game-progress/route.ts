import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

/**
 * Saved progress for the Petixa Pet Squad game at /game.
 * Visitors get { signedIn: false } and the game asks them to sign in before they play. Signed-in players read and write their own row only (RLS).
 * Test mode (testPets, testQuests) is for the Petixa admin only: isAdmin tells the game whether to show it, and the
 * flags are dropped from everyone else's saves here and again by a trigger on game_progress.
 */
const NO_STORE = { 'Cache-Control': 'no-store' };
const MAX_BYTES = 60_000;
const TEST_KEYS = ['testPets', 'testQuests'] as const;

async function isAdminUser(supabase: Awaited<ReturnType<typeof createClient>>, userId: string) {
  const { data } = await supabase.from('profiles').select('role').eq('id', userId).maybeSingle();
  return data?.role === 'admin';
}

function withoutTestMode(data: Record<string, unknown> | null) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const copy = { ...data };
  for (const k of TEST_KEYS) delete copy[k];
  return copy;
}

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ signedIn: false }, { headers: NO_STORE });
  const { data, error } = await supabase.from('game_progress').select('data').eq('user_id', user.id).maybeSingle();
  if (error) return NextResponse.json({ signedIn: true, error: 'read_failed' }, { status: 500, headers: NO_STORE });
  const isAdmin = await isAdminUser(supabase, user.id);
  const saved = (data?.data ?? null) as Record<string, unknown> | null;
  return NextResponse.json({ signedIn: true, isAdmin, data: isAdmin ? saved : withoutTestMode(saved) }, { headers: NO_STORE });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ signedIn: false }, { status: 401, headers: NO_STORE });
  const raw = await req.text();
  if (raw.length > MAX_BYTES) return NextResponse.json({ ok: false, error: 'too_large' }, { status: 413, headers: NO_STORE });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ ok: false, error: 'bad_json' }, { status: 400, headers: NO_STORE }); }
  const data = (body as { data?: unknown })?.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return NextResponse.json({ ok: false, error: 'bad_data' }, { status: 400, headers: NO_STORE });
  }
  const isAdmin = await isAdminUser(supabase, user.id);
  const clean = isAdmin ? data : withoutTestMode(data as Record<string, unknown>);
  const { error } = await supabase
    .from('game_progress')
    .upsert({ user_id: user.id, data: clean, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) return NextResponse.json({ ok: false, error: 'save_failed' }, { status: 500, headers: NO_STORE });
  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
