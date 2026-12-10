-- diePerspektive: bot orqali xabar yuborish uchun Telegram foydalanuvchilari ro'yxati.
-- Qayta ishga tushirish xavfsiz. Bot token bu yerda ham, saytda ham saqlanmaydi:
-- admin xabar yuborayotganda uni faqat o'z brauzerida kiritadi.

create table if not exists public.tg_users(
  tg_id bigint primary key,
  user_id uuid references auth.users(id) on delete cascade,
  username text,
  first_name text,
  allowed boolean not null default true,
  blocked boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.tg_users enable row level security;
revoke all on public.tg_users from anon, authenticated;
grant select, insert, update on public.tg_users to service_role;  -- tg-bot (Edge Function) yozishi uchun

-- Mini App ochilganda: shu Telegram akkaunti sayt akkauntiga bog'lanadi
create or replace function public.tg_register(p_id bigint, p_username text, p_first text, p_allowed boolean)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if me is null or p_id is null or p_id <= 0 then return; end if;
  insert into tg_users(tg_id, user_id, username, first_name, allowed)
  values (p_id, me, left(p_username, 64), left(p_first, 64), coalesce(p_allowed, true))
  on conflict (tg_id) do update set user_id = me, username = excluded.username, first_name = excluded.first_name,
    allowed = excluded.allowed or tg_users.allowed, blocked = false, updated_at = now();
end $$;

-- ADMIN: kimlarga yuborish mumkin
create or replace function public.tg_targets()
returns table(tg_id bigint, username text, site_user text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query select t.tg_id, t.username, p.username from tg_users t left join profiles p on p.id = t.user_id where not t.blocked order by t.created_at;
end $$;

-- ADMIN: o'zimning Telegram ID'im (sinov xabari uchun)
create or replace function public.tg_my_id()
returns bigint language sql stable security definer set search_path = public as $$
  select tg_id from tg_users where user_id = auth.uid() order by updated_at desc limit 1;
$$;

-- ADMIN: botni bloklaganlar ro'yxatdan chiqariladi
create or replace function public.tg_mark_blocked(p_ids bigint[])
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  update tg_users set blocked = true, updated_at = now() where tg_id = any(p_ids);
end $$;

create or replace function public.tg_stats()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return (select json_build_object('active', count(*) filter (where not blocked), 'blocked', count(*) filter (where blocked)) from tg_users);
end $$;

revoke all on function public.tg_register(bigint, text, text, boolean), public.tg_targets(), public.tg_my_id(), public.tg_mark_blocked(bigint[]), public.tg_stats() from public, anon;
grant execute on function public.tg_register(bigint, text, text, boolean), public.tg_targets(), public.tg_my_id(), public.tg_mark_blocked(bigint[]), public.tg_stats() to authenticated;
