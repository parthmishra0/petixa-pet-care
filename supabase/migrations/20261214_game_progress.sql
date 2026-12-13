-- Petixa Pet Squad game: one saved game per signed-in player.
-- Guests play without an account; their progress stays in the browser tab only.
create table if not exists public.game_progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null check (pg_column_size(data) <= 65536),
  updated_at timestamptz not null default now()
);

alter table public.game_progress enable row level security;

drop policy if exists "game_progress owner read" on public.game_progress;
create policy "game_progress owner read" on public.game_progress
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "game_progress owner insert" on public.game_progress;
create policy "game_progress owner insert" on public.game_progress
  for insert to authenticated with check (user_id = (select auth.uid()));

drop policy if exists "game_progress owner update" on public.game_progress;
create policy "game_progress owner update" on public.game_progress
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
