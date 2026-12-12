-- Solo launch: service tiles open a request form instead of booking.
-- Each request is saved here; the Petixa team follows up by WhatsApp or a call.
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  service text not null check (service in ('pet-sitting', 'dog-walking', 'on-call-vet')),
  pet_id uuid references public.pets(id) on delete set null,
  pet_name text not null check (char_length(pet_name) between 1 and 80),
  pet_species text not null default 'dog' check (pet_species in ('dog', 'cat', 'other')),
  answers jsonb not null default '{}'::jsonb,
  notes text check (char_length(notes) <= 2000),
  contact_name text not null check (char_length(contact_name) between 2 and 80),
  contact_phone text not null check (char_length(contact_phone) between 10 and 20),
  contact_pref text not null default 'whatsapp' check (contact_pref in ('whatsapp', 'call', 'either')),
  pincode text check (pincode ~ '^[1-9][0-9]{5}$'),
  locality text check (char_length(locality) <= 120),
  city text check (char_length(city) <= 60),
  status text not null default 'new' check (status in ('new', 'contacted', 'arranged', 'closed')),
  admin_note text check (char_length(admin_note) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_requests_user_idx on public.service_requests(user_id, created_at desc);
create index if not exists service_requests_status_idx on public.service_requests(status, created_at desc);

alter table public.service_requests enable row level security;

drop policy if exists "service_requests owner or admin read" on public.service_requests;
create policy "service_requests owner or admin read" on public.service_requests
  for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "service_requests owner insert" on public.service_requests;
create policy "service_requests owner insert" on public.service_requests
  for insert to authenticated with check (
    user_id = (select auth.uid()) and status = 'new' and admin_note is null
    and (pet_id is null or exists (select 1 from public.pets p where p.id = pet_id and p.owner_id = (select auth.uid())))
  );

drop policy if exists "service_requests admin update" on public.service_requests;
create policy "service_requests admin update" on public.service_requests
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "service_requests admin delete" on public.service_requests;
create policy "service_requests admin delete" on public.service_requests
  for delete to authenticated using ((select public.is_admin()));

drop trigger if exists service_requests_updated_at on public.service_requests;
create trigger service_requests_updated_at before update on public.service_requests
  for each row execute function public.set_updated_at();

-- In-app alert (bell in the menu) for every admin when a request comes in.
create or replace function public.notify_admins_service_request()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  insert into public.notifications(user_id, title, body, link)
  select p.id,
         'New service request',
         new.contact_name || ' asked for ' ||
           case new.service when 'pet-sitting' then 'pet sitting' when 'dog-walking' then 'dog walking' else 'an on-call vet' end ||
           ' for ' || new.pet_name || coalesce(' in ' || nullif(new.locality, ''), ''),
         '/admin/requests'
  from public.profiles p
  where p.role = 'admin';
  return new;
end;
$$;
revoke all on function public.notify_admins_service_request() from public, anon, authenticated;

drop trigger if exists service_requests_notify_admins on public.service_requests;
create trigger service_requests_notify_admins after insert on public.service_requests
  for each row execute function public.notify_admins_service_request();
