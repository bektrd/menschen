-- diePerspektive: reyting turlari (umumiy / lug'at / grammatika), admin: rol berish va akkauntni o'chirish.
-- Supabase → SQL Editor → New query → hammasini qo'yib Run. Qayta ishga tushirish xavfsiz.

-- 1) Reyting: p_kind = 'all' | 'vocab' | 'grammar'. Grammatika testlari attempts.mode = 'grammar' bilan saqlanadi.
drop function if exists public.leaderboard();
drop function if exists public.leaderboard(text);
create or replace function public.leaderboard(p_kind text default 'all')
returns table(username text, prefix text, prefix_color text, badge text, role text, last_active timestamptz, tests bigint, questions bigint, seconds bigint)
language sql security definer stable set search_path = public as $$
  select p.username, p.prefix, p.prefix_color, p.badge, p.role, p.last_active,
         count(a.id), coalesce(sum(a.total), 0)::bigint, coalesce(sum(a.duration), 0)::bigint
  from public.profiles p join public.attempts a on a.user_id = p.id
  where not p.blocked
    and (coalesce(p_kind, 'all') = 'all'
         or (p_kind = 'grammar' and a.mode = 'grammar')
         or (p_kind = 'vocab' and a.mode <> 'grammar'))
  group by p.id order by 7 desc, 9 desc limit 10 $$;

-- 2) Admin: rol berish / olish
create or replace function public.admin_set_role(p_id uuid, p_role text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if p_role not in ('user', 'admin') then raise exception 'bad_role'; end if;
  if p_id = auth.uid() and p_role <> 'admin' then raise exception 'cannot_demote_self'; end if;
  update public.profiles set role = p_role where id = p_id;
end $$;

-- 3) Admin: akkauntni butunlay o'chirish (profil va natijalar ham o'chadi)
create or replace function public.admin_delete_user(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if p_id = auth.uid() then raise exception 'cannot_delete_self'; end if;
  delete from public.attempts where user_id = p_id;
  delete from public.profiles where id = p_id;
  delete from auth.users where id = p_id;
end $$;

revoke all on function public.leaderboard(text), public.admin_set_role(uuid, text), public.admin_delete_user(uuid) from public, anon;
grant execute on function public.leaderboard(text), public.admin_set_role(uuid, text), public.admin_delete_user(uuid) to authenticated;
