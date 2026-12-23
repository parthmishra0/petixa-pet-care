import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkName } from '@/lib/flappyNames';
import FlappySim from '../../../../public/games/flappy-sim.js';

/**
 * Score board for Flappy Billu, the flappy-style mini-game in the Pet Squad game at /game.
 * POST { a: 'board' | 'start' | 'finish' | 'name', key?, run?, flaps?, name? }
 *  - Playing needs an account: 'start', 'finish' and 'name' answer 401 to anyone signed out. A signed-out visitor can only
 *    read the board, using `key`, a random code kept in their browser; only its hash leaves this route.
 *  - 'start' gives a run id and the seed that lays out the posts. 'finish' takes the steps where the player tapped,
 *    plays the run again here with the same rules file as the game, and saves only the score that replay reaches.
 *    A run counts once, and it cannot finish faster than it could really be played.
 * The database only answers this route (functions need the server token), and both tables have RLS with no policies.
 */
export const dynamic = 'force-dynamic';
const NO_STORE = { 'Cache-Control': 'no-store' };
const MAX_BODY = 200_000;

type Body = { a?: unknown; key?: unknown; run?: unknown; flaps?: unknown; name?: unknown };

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });

function missingFunction(err: { code?: string; message?: string } | null) {
  return !!err && (err.code === 'PGRST202' || err.code === '42883' || /could not find the function/i.test(err.message ?? ''));
}

export async function POST(req: Request) {
  const token = process.env.PETIXA_SERVER_TOKEN ?? '';
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);
  let body: Body;
  try { body = JSON.parse(raw) as Body; } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (!token) return json({ ok: false, available: false });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let playerKey: string;
  if (user) playerKey = `u:${user.id}`;
  else if (typeof body.key === 'string' && /^[0-9a-f]{32,64}$/.test(body.key)) playerKey = `g:${createHash('sha256').update(body.key).digest('hex')}`;
  else return json({ ok: false, error: 'no_player' }, 400);
  if (!user && body.a !== 'board') return json({ ok: false, error: 'sign_in' }, 401);
  const userId = user?.id ?? null;
  const signedIn = !!user;

  const board = async () => {
    const { data, error } = await supabase.rpc('flappy_board', { p_token: token, p_key: playerKey });
    if (missingFunction(error)) return null;
    return error ? undefined : data;
  };

  switch (body.a) {
    case 'board': {
      const b = await board();
      if (b === null) return json({ ok: false, available: false });
      if (b === undefined) return json({ ok: false, error: 'read_failed' }, 500);
      return json({ ok: true, available: true, signedIn, board: b });
    }
    case 'start': {
      const { data, error } = await supabase.rpc('flappy_start', { p_token: token, p_key: playerKey });
      if (missingFunction(error)) return json({ ok: false, available: false });
      if (error) return json({ ok: false, error: /slow_down/.test(error.message) ? 'slow_down' : 'start_failed' }, /slow_down/.test(error.message) ? 429 : 500);
      return json({ ok: true, available: true, run: data.run, seed: Number(data.seed) });
    }
    case 'finish': {
      if (typeof body.run !== 'string' || !/^[0-9a-f-]{36}$/.test(body.run)) return json({ ok: false, error: 'bad_run' }, 400);
      const flaps = body.flaps;
      if (!Array.isArray(flaps) || flaps.length > 30_000 || !flaps.every((f, i) => Number.isInteger(f) && f >= 0 && (i === 0 || f > flaps[i - 1]))) {
        return json({ ok: false, error: 'bad_flaps' }, 400);
      }
      let name: string | null = null;
      if (body.name != null) { const c = checkName(body.name); if (c.ok) name = c.name; }
      const { data: run, error } = await supabase.rpc('flappy_take', { p_token: token, p_key: playerKey, p_run: body.run });
      if (missingFunction(error)) return json({ ok: false, available: false });
      if (error) return json({ ok: false, error: 'finish_failed' }, 500);
      if (!run) return json({ ok: false, error: 'run_used', board: await board() });
      const r = FlappySim.replay(Number(run.seed), flaps as number[]);
      const played = r.ticks / FlappySim.C.TPS;
      // A finished run, and no quicker than real time (with a little slack for the network).
      if (!r.dead || Number(run.elapsed) + 3 < played) return json({ ok: false, error: 'not_counted', board: await board() });
      const { data: b, error: e2 } = await supabase.rpc('flappy_record', { p_token: token, p_key: playerKey, p_user: userId, p_name: name, p_score: r.score });
      if (e2) return json({ ok: false, error: 'save_failed' }, 500);
      return json({ ok: true, available: true, score: r.score, board: b });
    }
    case 'name': {
      const c = checkName(body.name);
      if (!c.ok) return json({ ok: false, error: 'bad_name', why: c.why });
      const { data, error } = await supabase.rpc('flappy_set_name', { p_token: token, p_key: playerKey, p_user: userId, p_name: c.name });
      if (missingFunction(error)) return json({ ok: false, available: false });
      if (error) return json({ ok: false, error: 'save_failed' }, 500);
      return json({ ok: true, available: true, name: c.name, board: data });
    }
    default:
      return json({ ok: false, error: 'bad_action' }, 400);
  }
}
