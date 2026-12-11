-- Swipe app: pet birth date and identifying marks, on-call vets, and partner requests.
-- Additive only: nothing existing is removed or renamed.
alter table public.pets add column if not exists date_of_birth date;
alter table public.pets add column if not exists identifying_marks text;
alter table public.pets drop constraint if exists pets_identifying_marks_check;
alter table public.pets add constraint pets_identifying_marks_check check (identifying_marks is null or char_length(identifying_marks) <= 300);

alter table public.providers drop constraint providers_provider_type_check;
alter table public.providers add constraint providers_provider_type_check check (provider_type = any (array['pet_sitter','dog_walker','groomer','vet']));
alter table public.provider_inquiries drop constraint provider_inquiries_service_needed_check;
alter table public.provider_inquiries add constraint provider_inquiries_service_needed_check check (service_needed = any (array['pet_sitter','dog_walker','groomer','vet']));

create table if not exists public.match_requests (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.providers(id) on delete cascade,
  pet_id uuid references public.pets(id) on delete set null,
  service text not null check (service in ('pet_sitter','dog_walker','vet')),
  kind text not null default 'request' check (kind in ('request','message')),
  preferred_date date,
  end_date date,
  time_slot text check (time_slot is null or time_slot in ('morning','afternoon','evening','asap')),
  note text check (note is null or char_length(note) <= 500),
  status text not null default 'sent' check (status in ('sent','accepted','declined','booked','cancelled')),
  quoted_price_inr integer check (quoted_price_inr is null or (quoted_price_inr between 50 and 100000)),
  confirmed_time text check (confirmed_time is null or char_length(confirmed_time) <= 80),
  provider_reply text check (provider_reply is null or char_length(provider_reply) <= 500),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint match_requests_dates_check check (end_date is null or preferred_date is null or end_date >= preferred_date)
);
create index if not exists match_requests_parent_idx on public.match_requests(parent_id, created_at desc);
create index if not exists match_requests_provider_idx on public.match_requests(provider_id, created_at desc);
alter table public.match_requests enable row level security;

-- Read only: every change goes through the functions below.
create policy match_requests_select on public.match_requests for select using (
  parent_id = (select auth.uid())
  or (select public.is_admin())
  or exists (select 1 from public.providers p where p.id = match_requests.provider_id and p.user_id = (select auth.uid()))
);

-- Chat between the pet parent and the partner on one request.
create table if not exists public.match_messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.match_requests(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists match_messages_request_idx on public.match_messages(request_id, created_at);
alter table public.match_messages enable row level security;
create policy match_messages_select on public.match_messages for select using (
  exists (select 1 from public.match_requests m join public.providers p on p.id = m.provider_id
          where m.id = match_messages.request_id
            and (m.parent_id = (select auth.uid()) or p.user_id = (select auth.uid()) or (select public.is_admin())))
);
alter publication supabase_realtime add table public.match_messages;

-- Swipe deck: nearby approved partners for one service, with their photo.
create or replace function public.get_swipe_providers(p_type text)
returns table(id uuid, full_name text, provider_type text, area text, city text, headline text, bio text, experience_years integer, starting_rate_inr integer, available_days text[], pet_types text, photo_url text, distance_km numeric, pet_match boolean)
language sql stable security definer set search_path = public as $$
  select n.id, n.full_name, n.provider_type, n.area, n.city, n.headline, n.bio, n.experience_years, n.starting_rate_inr, n.available_days, n.pet_types, p.photo_url, n.distance_km, n.pet_match
  from public.get_nearby_approved_providers(50, p_type, null) n
  join public.providers p on p.id = n.id
  order by n.pet_match desc nulls last, n.distance_km asc nulls last, n.is_featured desc;
$$;
revoke all on function public.get_swipe_providers(text) from public, anon;
grant execute on function public.get_swipe_providers(text) to authenticated;

-- Right swipe (request) or up swipe (message). Alerts the partner and opens the chat with the parent's note.
create or replace function public.send_match_request(p_provider uuid, p_pet uuid, p_service text, p_kind text, p_date date, p_end_date date, p_slot text, p_note text)
returns uuid language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid uuid; partner uuid; pet_name text; what text;
begin
  if uid is null then raise exception 'not signed in'; end if;
  select name into pet_name from public.pets where id = p_pet and owner_id = uid;
  if pet_name is null then raise exception 'pet not found'; end if;
  select user_id into partner from public.providers where id = p_provider and status = 'approved';
  if not found then raise exception 'partner not available'; end if;
  if p_kind = 'message' and coalesce(char_length(trim(p_note)),0) < 2 then raise exception 'message empty'; end if;
  if p_end_date is not null and p_date is not null and p_end_date < p_date then raise exception 'end before start'; end if;
  if (select count(*) from public.match_requests where parent_id = uid and created_at > now() - interval '1 hour') >= 30 then raise exception 'too many requests'; end if;
  insert into public.match_requests(parent_id, provider_id, pet_id, service, kind, preferred_date, end_date, time_slot, note)
  values (uid, p_provider, p_pet, p_service, coalesce(p_kind,'request'), p_date, p_end_date, nullif(p_slot,''), left(nullif(trim(p_note),''),500))
  returning id into rid;
  if nullif(trim(p_note),'') is not null then
    insert into public.match_messages(request_id, sender_id, body) values (rid, uid, left(trim(p_note),1000));
  end if;
  if partner is not null then
    what := case p_service when 'pet_sitter' then 'pet sitting' when 'dog_walker' then 'a dog walk' else 'an on-call vet visit' end;
    insert into public.notifications(user_id, title, body, link)
    values (partner, 'New job request',
            'A pet parent wants ' || what || ' for ' || pet_name ||
            case when p_date is null then '' else ' from ' || to_char(p_date, 'DD Mon') || coalesce(' to ' || to_char(p_end_date, 'DD Mon'), '') end || '.',
            '/jobs');
  end if;
  return rid;
end $$;
revoke all on function public.send_match_request(uuid,uuid,text,text,date,date,text,text) from public, anon;
grant execute on function public.send_match_request(uuid,uuid,text,text,date,date,text,text) to authenticated;

-- Partner confirms time and price, or declines.
create or replace function public.respond_match_request(p_id uuid, p_accept boolean, p_price integer, p_time text, p_reply text)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if not exists (select 1 from public.match_requests m join public.providers p on p.id = m.provider_id
                 where m.id = p_id and (p.user_id = uid or public.is_admin()) and m.status = 'sent') then
    raise exception 'request not found';
  end if;
  if p_accept and (p_price is null or p_price < 50) then raise exception 'price needed'; end if;
  update public.match_requests set
    status = case when p_accept then 'accepted' else 'declined' end,
    quoted_price_inr = case when p_accept then p_price else null end,
    confirmed_time = case when p_accept then left(nullif(trim(p_time),''),80) else null end,
    provider_reply = left(nullif(trim(p_reply),''),500),
    updated_at = now()
  where id = p_id;
  if nullif(trim(p_reply),'') is not null then
    insert into public.match_messages(request_id, sender_id, body) values (p_id, uid, left(trim(p_reply),1000));
  end if;
  insert into public.notifications(user_id, title, body, link)
  select m.parent_id,
         case when p_accept then split_part(p.full_name, ' ', 1) || ' can take the job' else split_part(p.full_name, ' ', 1) || ' is not available' end,
         case when p_accept then 'Their charge is ₹' || p_price || '. Book it when you are ready.' else 'Swipe again to find someone else.' end,
         case when p_accept then '/chat/' || m.id else '/requests' end
  from public.match_requests m join public.providers p on p.id = m.provider_id where m.id = p_id;
end $$;
revoke all on function public.respond_match_request(uuid,boolean,integer,text,text) from public, anon;
grant execute on function public.respond_match_request(uuid,boolean,integer,text,text) to authenticated;

-- Pet parent books once the partner has confirmed, or cancels.
create or replace function public.parent_decide_match(p_id uuid, p_book boolean)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if p_book then
    update public.match_requests set status = 'booked', updated_at = now()
    where id = p_id and parent_id = uid and status = 'accepted';
  else
    update public.match_requests set status = 'cancelled', updated_at = now()
    where id = p_id and parent_id = uid and status in ('sent','accepted');
  end if;
  if not found then raise exception 'request not found'; end if;
  insert into public.notifications(user_id, title, body, link)
  select p.user_id, case when p_book then 'Job booked' else 'Request cancelled' end,
         case when p_book then 'The pet parent booked at your price. Their phone number is now on the job.' else 'The pet parent cancelled this request.' end,
         '/jobs'
  from public.match_requests m join public.providers p on p.id = m.provider_id
  where m.id = p_id and p.user_id is not null;
end $$;
revoke all on function public.parent_decide_match(uuid,boolean) from public, anon;
grant execute on function public.parent_decide_match(uuid,boolean) to authenticated;

-- Pet parent's own requests, with the partner's public details.
create or replace function public.my_match_requests()
returns table(id uuid, provider_name text, provider_area text, provider_photo text, pet_name text, service text, kind text, preferred_date date, end_date date, time_slot text, note text, status text, quoted_price_inr integer, confirmed_time text, provider_reply text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.id, p.full_name, p.area, p.photo_url, pt.name, m.service, m.kind, m.preferred_date, m.end_date, m.time_slot, m.note, m.status, m.quoted_price_inr, m.confirmed_time, m.provider_reply, m.created_at
  from public.match_requests m
  join public.providers p on p.id = m.provider_id
  left join public.pets pt on pt.id = m.pet_id
  where m.parent_id = auth.uid()
  order by m.created_at desc
  limit 100;
$$;
revoke all on function public.my_match_requests() from public, anon;
grant execute on function public.my_match_requests() to authenticated;

-- Partner's incoming requests. The parent's phone shows only once they have booked.
create or replace function public.incoming_match_requests()
returns table(id uuid, parent_name text, parent_area text, parent_phone text, pet_name text, pet_species text, pet_photo text, pet_dob date, pet_marks text, service text, kind text, preferred_date date, end_date date, time_slot text, note text, status text, quoted_price_inr integer, confirmed_time text, provider_reply text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.id, split_part(coalesce(pr.full_name, 'Pet parent'), ' ', 1), coalesce(pr.locality, pr.city), case when m.status = 'booked' then pr.phone end,
         pt.name, pt.species, pt.photo_url, pt.date_of_birth, pt.identifying_marks,
         m.service, m.kind, m.preferred_date, m.end_date, m.time_slot, m.note, m.status, m.quoted_price_inr, m.confirmed_time, m.provider_reply, m.created_at
  from public.match_requests m
  join public.providers p on p.id = m.provider_id and p.user_id = auth.uid()
  join public.profiles pr on pr.id = m.parent_id
  left join public.pets pt on pt.id = m.pet_id
  order by (m.status = 'sent') desc, m.created_at desc
  limit 100;
$$;
revoke all on function public.incoming_match_requests() from public, anon;
grant execute on function public.incoming_match_requests() to authenticated;

-- Send a chat message. Open while the request is waiting, accepted or booked.
create or replace function public.send_match_message(p_request uuid, p_body text)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); m record;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if coalesce(char_length(trim(p_body)),0) < 1 then raise exception 'message empty'; end if;
  select r.parent_id, r.status, p.user_id as partner, p.full_name as partner_name into m
  from public.match_requests r join public.providers p on p.id = r.provider_id where r.id = p_request;
  if not found or (uid <> m.parent_id and uid is distinct from m.partner) then raise exception 'chat not found'; end if;
  if m.status not in ('sent','accepted','booked') then raise exception 'chat closed'; end if;
  if (select count(*) from public.match_messages where sender_id = uid and created_at > now() - interval '1 minute') >= 20 then raise exception 'too many messages'; end if;
  insert into public.match_messages(request_id, sender_id, body) values (p_request, uid, left(trim(p_body),1000));
  -- One unread alert per chat is enough.
  insert into public.notifications(user_id, title, body, link)
  select tgt, case when uid = m.parent_id then 'New message from a pet parent' else 'New message from ' || split_part(m.partner_name, ' ', 1) end,
         left(trim(p_body), 120), '/chat/' || p_request
  from (select case when uid = m.parent_id then m.partner else m.parent_id end as tgt) t
  where tgt is not null
    and not exists (select 1 from public.notifications n where n.user_id = t.tgt and n.link = '/chat/' || p_request and not n.is_read);
end $$;
revoke all on function public.send_match_message(uuid,text) from public, anon;
grant execute on function public.send_match_message(uuid,text) to authenticated;
