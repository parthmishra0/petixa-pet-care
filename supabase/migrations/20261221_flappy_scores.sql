-- Flappy Billu, the flappy-style mini-game in the Petixa Pet Squad game (/game).
-- One row per player with their best score and the name they chose for the board. Guests play too: their key is a
-- hash of a random code kept in their own browser, signed-in players use their account.
-- Nobody reads or writes these tables directly (RLS on, no policies). Only /api/flappy can, through the functions
-- below, and only with the server token, after it has replayed the run from its taps and checked the score is real.

create table if not exists public.flappy_players (
  player_key text primary key check (player_key ~ '^(u:[0-9a-f-]{36}|g:[0-9a-f]{64})$'),
  user_id uuid references auth.users(id) on delete cascade,
  nickname text not null check (nickname ~ '^[A-Za-z0-9][A-Za-z0-9 ._-]{1,14}[A-Za-z0-9._-]$'),
  best integer not null default 0 check (best between 0 and 100000),
  best_at timestamptz,
  runs integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists flappy_players_board on public.flappy_players (best desc, best_at asc) where best > 0;

create table if not exists public.flappy_runs (
  id uuid primary key default gen_random_uuid(),
  player_key text not null,
  seed bigint not null,
  started_at timestamptz not null default now(),
  used boolean not null default false
);
create index if not exists flappy_runs_player on public.flappy_runs (player_key, started_at desc);

alter table public.flappy_players enable row level security;
alter table public.flappy_runs enable row level security;
revoke all on public.flappy_players from anon, authenticated;
revoke all on public.flappy_runs from anon, authenticated;

create or replace function public.flappy_check_token(p_token text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_token is null or p_token = '' or p_token <> (select value #>> '{}' from public.app_settings where key = 'server_token') then
    raise exception 'Not authorised';
  end if;
end $$;
revoke all on function public.flappy_check_token(text) from public, anon, authenticated;

-- Top 3, the player's own best and rank (ties share a rank), and how many players are on the board.
create or replace function public.flappy_board(p_token text, p_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_top jsonb; v_me jsonb; v_n integer;
begin
  perform public.flappy_check_token(p_token);
  select coalesce(jsonb_agg(jsonb_build_object('name', t.nickname, 'score', t.best, 'me', t.player_key = p_key) order by t.best desc, t.best_at asc), '[]'::jsonb)
    into v_top
    from (select nickname, best, best_at, player_key from public.flappy_players where best > 0 order by best desc, best_at asc limit 3) t;
  select count(*) into v_n from public.flappy_players where best > 0;
  select jsonb_build_object('name', p.nickname, 'best', p.best,
           'rank', case when p.best > 0 then 1 + (select count(*) from public.flappy_players o where o.best > p.best) else null end)
    into v_me from public.flappy_players p where p.player_key = p_key;
  return jsonb_build_object('top', v_top, 'me', v_me, 'players', v_n);
end $$;

-- A new run: a fresh seed for the posts. At most 40 runs a minute for one player.
create or replace function public.flappy_start(p_token text, p_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_seed bigint;
begin
  perform public.flappy_check_token(p_token);
  if p_key !~ '^(u:[0-9a-f-]{36}|g:[0-9a-f]{64})$' then raise exception 'bad_player'; end if;
  if (select count(*) from public.flappy_runs where player_key = p_key and started_at > now() - interval '1 minute') >= 40 then
    raise exception 'slow_down';
  end if;
  delete from public.flappy_runs where started_at < now() - interval '1 day';
  v_seed := floor(random() * 2147483647)::bigint + 1;
  insert into public.flappy_runs (player_key, seed) values (p_key, v_seed) returning id into v_id;
  return jsonb_build_object('run', v_id, 'seed', v_seed);
end $$;

-- Use up a run once, so it can be scored only one time. Gives back its seed and how many seconds ago it started.
create or replace function public.flappy_take(p_token text, p_key text, p_run uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_seed bigint; v_started timestamptz;
begin
  perform public.flappy_check_token(p_token);
  update public.flappy_runs set used = true
   where id = p_run and player_key = p_key and not used and started_at > now() - interval '45 minutes'
   returning seed, started_at into v_seed, v_started;
  if v_seed is null then return null; end if;
  return jsonb_build_object('seed', v_seed, 'elapsed', extract(epoch from now() - v_started));
end $$;

-- Save a checked score: keeps the best, counts the run, and sets the name when one is given.
create or replace function public.flappy_record(p_token text, p_key text, p_user uuid, p_name text, p_score integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  perform public.flappy_check_token(p_token);
  if p_score < 0 or p_score > 100000 then raise exception 'bad_score'; end if;
  insert into public.flappy_players (player_key, user_id, nickname, best, best_at, runs)
  values (p_key, p_user, coalesce(p_name, 'Player ' || (100 + floor(random() * 900))::int), p_score, case when p_score > 0 then now() end, 1)
  on conflict (player_key) do update set
    runs = public.flappy_players.runs + 1,
    nickname = coalesce(p_name, public.flappy_players.nickname),
    best_at = case when excluded.best > public.flappy_players.best then now() else public.flappy_players.best_at end,
    best = greatest(public.flappy_players.best, excluded.best),
    updated_at = now();
  return public.flappy_board(p_token, p_key);
end $$;

-- Change the name shown on the board.
create or replace function public.flappy_set_name(p_token text, p_key text, p_user uuid, p_name text)
returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  perform public.flappy_check_token(p_token);
  insert into public.flappy_players (player_key, user_id, nickname) values (p_key, p_user, p_name)
  on conflict (player_key) do update set nickname = excluded.nickname, updated_at = now();
  return public.flappy_board(p_token, p_key);
end $$;

grant execute on function public.flappy_board(text, text) to anon, authenticated;
grant execute on function public.flappy_start(text, text) to anon, authenticated;
grant execute on function public.flappy_take(text, text, uuid) to anon, authenticated;
grant execute on function public.flappy_record(text, text, uuid, text, integer) to anon, authenticated;
grant execute on function public.flappy_set_name(text, text, uuid, text) to anon, authenticated;
