-- Admin can delete any person's account, or just a partner listing.
-- Additive only: two new admin-checked functions. Nothing runs until an admin presses Delete.

-- Deletes a person's sign-in account. Their profile, pets, requests, chats and notifications go with it
-- (those tables already cascade), and any partner listing they own is removed too.
-- People with bookings, payments or shop orders are kept, because those are money records.
create or replace function public.admin_delete_user(p_user uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  if p_user is null then raise exception 'Choose a person'; end if;
  if p_user = auth.uid() then raise exception 'You cannot delete your own account here.'; end if;
  if exists (select 1 from public.bookings where parent_id = p_user)
     or exists (select 1 from public.payments where payer_id = p_user)
     or exists (select 1 from public.shop_orders where customer_id = p_user) then
    raise exception 'This person has bookings, payments or shop orders on record, so the account is kept.';
  end if;
  delete from public.providers where user_id = p_user;
  delete from auth.users where id = p_user;
  if not found then raise exception 'This person was not found. They may already be deleted.'; end if;
end $$;
revoke all on function public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_delete_user(uuid) to authenticated;

-- Deletes one partner listing (its services, enquiries and match requests go with it). The person's account stays.
create or replace function public.admin_delete_provider(p_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'Admins only'; end if;
  delete from public.providers where id = p_id;
  if not found then raise exception 'This partner profile was not found. It may already be deleted.'; end if;
end $$;
revoke all on function public.admin_delete_provider(uuid) from public, anon;
grant execute on function public.admin_delete_provider(uuid) to authenticated;
