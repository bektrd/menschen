-- Supabase → SQL Editor ga qo'yib Run qiling
create table attempts(
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  username text, created timestamptz default now(),
  units text, mode text, direction text, total int, correct int, answers jsonb);
create table admins(user_id uuid primary key references auth.users on delete cascade);
alter table attempts enable row level security;
alter table admins enable row level security;
create policy "own insert" on attempts for insert to authenticated with check (user_id = auth.uid());
create policy "own read" on attempts for select to authenticated using (user_id = auth.uid());
create policy "admin read" on attempts for select to authenticated using (exists (select 1 from admins a where a.user_id = auth.uid()));
create policy "own admin row" on admins for select to authenticated using (user_id = auth.uid());
-- Ro'yxatdan o'tganingizdan keyin o'zingizni admin qiling (login nomingizni yozing):
-- insert into admins select id from auth.users where email = 'LOGINNOMINGIZ@menschen.app';
