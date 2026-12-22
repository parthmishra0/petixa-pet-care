-- Petixa Pet Squad game: test mode (testPets = unlock all pets, testQuests = jump to any quest) is for the admin only.
-- Whatever a player's browser sends, the database drops these two flags from every non-admin save.
create or replace function public.game_progress_strip_test_mode()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not (select public.is_admin()) then
    new.data := new.data - 'testPets' - 'testQuests';
  end if;
  return new;
end;
$$;

revoke all on function public.game_progress_strip_test_mode() from public, anon, authenticated;

drop trigger if exists game_progress_strip_test_mode on public.game_progress;
create trigger game_progress_strip_test_mode
  before insert or update on public.game_progress
  for each row execute function public.game_progress_strip_test_mode();

-- Clear test mode from saves that are not an admin's (the trigger above drops the flags on this update).
update public.game_progress g
   set data = g.data - 'testPets' - 'testQuests'
 where (g.data ? 'testPets' or g.data ? 'testQuests')
   and not exists (select 1 from public.profiles p where p.id = g.user_id and p.role = 'admin');
