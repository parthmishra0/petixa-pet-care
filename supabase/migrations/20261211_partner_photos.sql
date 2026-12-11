-- Partner profile photos: every partner adds 4 to 8 photos, shown on the swipe cards.
-- Additive only: a new column, a new function, and get_swipe_providers now returns the photos.

alter table public.providers add column if not exists photos text[] not null default '{}';
do $$ begin
  alter table public.providers add constraint providers_photos_max check (coalesce(array_length(photos, 1), 0) <= 8);
exception when duplicate_object then null; end $$;

-- A partner saves their own photos. Only files in their own folder of the public pets bucket are accepted.
create or replace function public.set_provider_photos(p_photos text[])
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  u text;
  pat text;
begin
  if uid is null then raise exception 'Please sign in again'; end if;
  if coalesce(array_length(p_photos, 1), 0) < 4 then raise exception 'Add at least 4 photos'; end if;
  if array_length(p_photos, 1) > 8 then raise exception 'You can add up to 8 photos'; end if;
  pat := '^https://dwomwefttuhjwrhjdoxh\.supabase\.co/storage/v1/object/public/pets-and-rescues/' || uid::text || '/partner-[A-Za-z0-9-]+\.(jpg|png|webp)$';
  foreach u in array p_photos loop
    if u is null or u !~ pat then raise exception 'One of the photos could not be used. Please upload it again.'; end if;
  end loop;
  update public.providers set photos = p_photos, photo_url = p_photos[1], updated_at = now() where user_id = uid;
  if not found then raise exception 'This account has no partner profile'; end if;
end $$;
revoke all on function public.set_provider_photos(text[]) from public, anon;
grant execute on function public.set_provider_photos(text[]) to authenticated;

-- Swipe cards: only partners with at least 4 photos are shown, with all their photos.
drop function if exists public.get_swipe_providers(text);
create function public.get_swipe_providers(p_type text)
returns table(id uuid, full_name text, provider_type text, area text, city text, headline text, bio text, experience_years integer,
              starting_rate_inr integer, available_days text[], pet_types text, photo_url text, photos text[], distance_km numeric, pet_match boolean)
language sql
stable
security definer
set search_path = public
as $$
  select n.id, n.full_name, n.provider_type, n.area, n.city, n.headline, n.bio, n.experience_years, n.starting_rate_inr, n.available_days,
         n.pet_types, p.photo_url, p.photos, n.distance_km, n.pet_match
  from public.get_nearby_approved_providers(50, p_type, null) n
  join public.providers p on p.id = n.id
  where coalesce(array_length(p.photos, 1), 0) >= 4
  order by n.pet_match desc nulls last, n.distance_km asc nulls last, n.is_featured desc;
$$;
revoke all on function public.get_swipe_providers(text) from public, anon;
grant execute on function public.get_swipe_providers(text) to authenticated;
