-- Short partner registration at /join: name, mobile, PIN code and the kind of work.
-- Price, a few words about themselves, days and photos are added later on the partner's own page,
-- and nobody can be approved (shown to pet parents) until price and description are there.
-- submit_provider stays as it is, because the Android app still uses it.

alter table public.providers alter column bio drop not null;
alter table public.providers alter column starting_rate_inr drop not null;
alter table public.providers drop constraint if exists providers_approved_complete;
alter table public.providers add constraint providers_approved_complete
  check (status <> 'approved' or (bio is not null and starting_rate_inr is not null));

create or replace function public.join_as_partner(p jsonb)
returns boolean
language plpgsql
security definer
set search_path to ''
as $$
declare
  uid uuid := auth.uid();
  pid uuid := gen_random_uuid();
  nm text := trim(coalesce(p->>'full_name', ''));
  mail text;
  base text;
begin
  if uid is null then raise exception 'Please sign in again'; end if;
  -- Two taps at once must not create two profiles.
  perform pg_advisory_xact_lock(hashtextextended('join_as_partner:' || uid::text, 0));
  if exists (select 1 from public.providers where user_id = uid) then return false; end if;
  if (select count(*) from public.providers where created_at > now() - interval '1 minute') > 20 then raise exception 'rate limit'; end if;
  if coalesce(p->>'pincode', '') !~ '^[1-9][0-9]{5}$' then raise exception 'pincode'; end if;
  if not coalesce((p->>'agrees')::boolean, false) then raise exception 'agreement'; end if;

  select email into mail from auth.users where id = uid;
  base := trim(both '-' from regexp_replace(lower(nm), '[^a-z0-9]+', '-', 'g'));
  insert into public.providers (id, user_id, slug, full_name, provider_type, city, state, pincode, area, phone, email, pet_types, status,
    agrees_id_check, agrees_no_offleash, agrees_updates, agrees_training)
  values (pid, uid, coalesce(nullif(base, ''), 'partner') || '-' || substr(pid::text, 1, 6), nm, p->>'provider_type',
    trim(p->>'city'), nullif(trim(p->>'state'), ''), p->>'pincode', coalesce(nullif(trim(p->>'area'), ''), trim(p->>'city')),
    trim(p->>'phone'), coalesce(mail, ''), case when p->>'provider_type' = 'dog_walker' then 'dogs' else 'both' end, 'pending',
    true, true, true, true);

  -- The account is complete: partners are never asked for a pet.
  update public.profiles set full_name = nm, phone = trim(p->>'phone'), city = trim(p->>'city'), onboarded = true where id = uid;

  insert into public.notifications (user_id, title, body, link)
  select a.id, 'New partner registration',
         nm || ' registered as a ' || replace(p->>'provider_type', '_', ' ') || ' in ' || trim(p->>'city'), '/admin/providers'
  from public.profiles a where a.role = 'admin';
  return true;
end $$;
revoke all on function public.join_as_partner(jsonb) from public, anon;
grant execute on function public.join_as_partner(jsonb) to authenticated;

-- A partner fills in the rest of their profile while Petixa is still reviewing it.
create or replace function public.update_my_partner_details(p jsonb)
returns void
language plpgsql
security definer
set search_path to ''
as $$
begin
  if auth.uid() is null then raise exception 'Please sign in again'; end if;
  update public.providers set
    bio = trim(p->>'bio'),
    starting_rate_inr = (p->>'starting_rate_inr')::int,
    experience_years = coalesce((p->>'experience_years')::int, 0),
    area = trim(p->>'area'),
    pet_types = p->>'pet_types',
    available_days = array(select d from jsonb_array_elements_text(coalesce(p->'available_days', '[]'::jsonb)) d where d in ('mon','tue','wed','thu','fri','sat','sun'))
  where user_id = auth.uid() and status not in ('approved', 'rejected');
  if not found then raise exception 'This profile can no longer be changed here'; end if;
end $$;
revoke all on function public.update_my_partner_details(jsonb) from public, anon;
grant execute on function public.update_my_partner_details(jsonb) to authenticated;

-- The website reads user_id and photos with the rest of a partner's own row. Without this the whole read was refused, so the
-- site never recognised anyone as a partner. Row security still limits it to the partner's own row and admins.
grant select (user_id, photos) on public.providers to authenticated;
