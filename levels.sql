-- levels.sql — admin darajalari (2026-12-24). panel.sql, ..., growth.sql dan keyin.
-- Rollar: user (0) · admin (1) · super = Maxsus admin (2) · owner = Bosh admin (3, faqat bitta: bektrd).
-- is_admin() = har qanday admin (1+). admin_level() — chaqiruvchining darajasi. Ruxsatlar jadvali CLAUDE.md da.

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('user', 'admin', 'super', 'owner'));
create unique index if not exists profiles_one_owner on public.profiles ((true)) where role = 'owner';

create or replace function public._lvl(p_id uuid) returns int language sql stable security definer set search_path = public as $$
  select coalesce((select case role when 'owner' then 3 when 'super' then 2 when 'admin' then 1 else 0 end from public.profiles where id = p_id), 0) $$;
create or replace function public.admin_level() returns int language sql stable security definer set search_path = public as $$ select public._lvl(auth.uid()) $$;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$ select public._lvl(auth.uid()) >= 1 $$;
-- chaqiruvchi maqsaddan yuqori darajadami (o'ziga tenglar va yuqoridagilarga tegolmaydi)
create or replace function public._adm_over(p_id uuid) returns boolean language sql stable security definer set search_path = public as $$ select public.admin_level() > public._lvl(p_id) $$;
revoke execute on function public._lvl(uuid) from anon;

-- rolni faqat security definer funksiyalar (admin_set_role) o'zgartira oladi: to'g'ridan-to'g'ri jadval orqali emas
create or replace function public._role_guard() returns trigger language plpgsql as $$
begin
  if new.role is distinct from old.role and current_user in ('authenticated', 'anon') then raise exception 'role_locked'; end if;
  return new;
end $$;
drop trigger if exists profiles_role_guard on public.profiles;
create trigger profiles_role_guard before update on public.profiles for each row execute function public._role_guard();

update public.profiles set role = 'owner' where username = 'bektrd';

-- RLS
drop policy if exists "profiles admin update" on public.profiles;
create policy "profiles admin update" on public.profiles for update to authenticated
  using (public.admin_level() >= 2 and public._adm_over(id)) with check (public.admin_level() >= 2);
drop policy if exists "admin delete" on public.attempts;
create policy "admin delete" on public.attempts for delete to authenticated using (public.admin_level() >= 2 and (user_id = auth.uid() or public._adm_over(user_id)));
drop policy if exists "settings admin write" on public.site_settings;
create policy "settings admin write" on public.site_settings for all to authenticated using (public.admin_level() >= 2) with check (public.admin_level() >= 2);

-- rol tayinlash: admin <-> user — Maxsus va Bosh admin; super <-> boshqasi — faqat Bosh admin. Bosh adminni hech kim o'zgartirmaydi.
create or replace function public.admin_set_role(p_id uuid, p_role text) returns void language plpgsql security definer set search_path = public as $$
declare cur text; lv int := public.admin_level();
begin
  if lv < 2 then raise exception 'not_allowed'; end if;
  if p_role not in ('user', 'admin', 'super') then raise exception 'bad_role'; end if;
  if p_id = auth.uid() then raise exception 'cannot_change_self'; end if;
  select role into cur from public.profiles where id = p_id;
  if cur is null then raise exception 'not_found'; end if;
  if cur = 'owner' then raise exception 'not_allowed'; end if;
  if (p_role = 'super' or cur = 'super') and lv < 3 then raise exception 'owner_only'; end if;
  update public.profiles set role = p_role where id = p_id;
end $$;

CREATE OR REPLACE FUNCTION public.admin_update_profile(p_id uuid, p_prefix text, p_prefix_color text, p_bio text, p_telegram text, p_badge text, p_role text, p_premium timestamp with time zone)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  if p_id <> auth.uid() and not public._adm_over(p_id) then raise exception 'not_allowed'; end if;
  if p_prefix_color is not null and p_prefix_color !~ '^#[0-9a-fA-F]{6}$' then raise exception 'bad_color'; end if;
  update public.profiles set
    prefix = left(nullif(btrim(coalesce(p_prefix, '')), ''), 12), prefix_color = coalesce(p_prefix_color, prefix_color),
    bio = left(nullif(btrim(coalesce(p_bio, '')), ''), 300), telegram = public.clean_telegram(p_telegram),
    badge = left(nullif(btrim(coalesce(p_badge, '')), ''), 12), premium_until = p_premium
  where id = p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_set_blocked(p_id uuid, p_blocked boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if not public._adm_over(p_id) then raise exception 'not_allowed'; end if;
  if p_id = auth.uid() then raise exception 'cannot_block_self'; end if;
  update public.profiles set blocked = p_blocked where id = p_id;
  update auth.users set banned_until = case when p_blocked then 'infinity'::timestamptz else null end where id = p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_set_password(p_id uuid, p_password text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  if not public._adm_over(p_id) then raise exception 'not_allowed'; end if;
  if char_length(coalesce(p_password, '')) < 6 then raise exception 'password_too_short'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')), updated_at = now() where id = p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_delete_user(p_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  if not public._adm_over(p_id) then raise exception 'not_allowed'; end if;
  if p_id = auth.uid() then raise exception 'cannot_delete_self'; end if;
  delete from public.attempts where user_id = p_id;
  delete from public.profiles where id = p_id;
  delete from auth.users where id = p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_rename(p_id uuid, p_new text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  if p_id <> auth.uid() and not public._adm_over(p_id) then raise exception 'not_allowed'; end if;
  perform public._rename_user(p_id, p_new);
end $function$;

CREATE OR REPLACE FUNCTION public.admin_conversation(p_a uuid, p_b uuid DEFAULT NULL::uuid)
 RETURNS TABLE(id bigint, sender_id uuid, sender_name text, body text, created_at timestamp with time zone, read_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
#variable_conflict use_column
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  return query select m.id, m.sender, p.username, m.body, m.created_at, m.read_at
    from messages m left join profiles p on p.id = m.sender
    where (p_b is null and m.support and ((m.recipient is null and m.sender = p_a) or m.recipient = p_a))
       or (p_b is not null and not m.support and ((m.sender = p_a and m.recipient = p_b) or (m.sender = p_b and m.recipient = p_a)))
    order by m.created_at limit 1000;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_conversations()
 RETURNS TABLE(kind text, a_id uuid, a_name text, b_id uuid, b_name text, n bigint, last_body text, last_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
#variable_conflict use_column
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  return query
  with c as (
    select case when m.support then 'support' else 'dm' end k,
      case when m.support then (case when m.recipient is null then m.sender else m.recipient end) else least(m.sender, m.recipient) end a,
      case when m.support then null else greatest(m.sender, m.recipient) end b, m.body, m.created_at
    from messages m
  )
  select c.k, c.a, pa.username, c.b, pb.username, count(*), (array_agg(c.body order by c.created_at desc))[1], max(c.created_at)
  from c left join profiles pa on pa.id = c.a left join profiles pb on pb.id = c.b
  group by c.k, c.a, pa.username, c.b, pb.username
  order by max(c.created_at) desc limit 500;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_delete_message(p_id bigint)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  delete from messages where id = p_id;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_funnel(p_days integer DEFAULT 21)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r jsonb;
begin
  if public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  with p as (select id, (created at time zone 'Asia/Tashkent')::date d from profiles where not coalesce(blocked, false)),
  a as (select user_id, (created at time zone 'Asia/Tashkent')::date d from attempts where mode <> 'bonus'),
  f as (select user_id, min(d) d0, count(distinct d) days, max(d) last from a group by user_id),
  days as (select generate_series((now() at time zone 'Asia/Tashkent')::date - (p_days - 1), (now() at time zone 'Asia/Tashkent')::date, interval '1 day')::date d)
  select jsonb_build_object(
    'users', (select count(*) from p),
    'activated', (select count(*) from p join f on f.user_id = p.id),
    'returned', (select count(*) from p join f on f.user_id = p.id where f.days >= 2),
    'regular', (select count(*) from p join f on f.user_id = p.id where f.days >= 5),
    'wau', (select count(distinct user_id) from a where d > (now() at time zone 'Asia/Tashkent')::date - 7),
    'tg', (select count(*) from tg_users where user_id is not null and notify and not coalesce(blocked, false)),
    'daily', (select jsonb_agg(jsonb_build_object('d', days.d,
        'reg', (select count(*) from p where p.d = days.d),
        'first', (select count(*) from f where f.d0 = days.d),
        'act', (select count(distinct user_id) from a where a.d = days.d)) order by days.d) from days)
  ) into r;
  return r;
end $function$;

CREATE OR REPLACE FUNCTION public.rescore_all()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare u uuid; n int := 0;
begin
  if auth.uid() is not null and public.admin_level() < 2 then raise exception 'not_allowed'; end if;
  for u in select distinct user_id from attempts where user_id is not null loop perform public._rescore_user(u); n := n + 1; end loop;
  return n;
end $function$;

CREATE OR REPLACE FUNCTION public.admin_nudge_inactive(p_days integer DEFAULT 3, p_send boolean DEFAULT false)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare u record; n int := 0;
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  for u in
    select p.id, p.username from profiles p
    join tg_users tu on tu.user_id = p.id and tu.notify and not coalesce(tu.blocked, false)
    where not coalesce(p.blocked, false)
      and not exists (select 1 from attempts a where a.user_id = p.id and a.created > now() - make_interval(days => greatest(p_days, 1)))
      and not exists (select 1 from tg_outbox o where o.tg_id = tu.tg_id and o.ref = 'comeback' and o.created_at > now() - interval '7 days')
  loop
    n := n + 1;
    if p_send then
      perform public._tg_push(u.id, 'comeback', jsonb_build_object('u', u.username, 'go', 'exam'), 'comeback', interval '7 days');
    end if;
  end loop;
  return n;
end $function$;

CREATE OR REPLACE FUNCTION public.tg_targets()
 RETURNS TABLE(tg_id bigint, username text, site_user text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  return query select t.tg_id, t.username, p.username from tg_users t left join profiles p on p.id = t.user_id where not t.blocked order by t.created_at;
end $function$;

CREATE OR REPLACE FUNCTION public.tg_stats()
 RETURNS json
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  return (select json_build_object('active', count(*) filter (where not blocked), 'blocked', count(*) filter (where blocked)) from tg_users);
end $function$;

CREATE OR REPLACE FUNCTION public.tg_mark_blocked(p_ids bigint[])
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  update tg_users set blocked = true, updated_at = now() where tg_id = any(p_ids);
end $function$;

CREATE OR REPLACE FUNCTION public._tg_msg_trg()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare sn text; a record;
begin
  select username into sn from profiles where id = new.sender;
  if new.support and new.recipient is null then
    for a in select id from profiles where role in ('admin', 'super', 'owner') and id <> new.sender loop
      perform public._tg_push(a.id, 'support', jsonb_build_object('from', sn, 'body', left(new.body, 300)), 'sup:' || new.sender, interval '10 minutes');
    end loop;
  elsif new.recipient is not null then
    if exists (select 1 from profiles where id = new.recipient and last_active > now() - interval '2 minutes') then return new; end if;
    perform public._tg_push(new.recipient, case when new.support then 'support_reply' else 'msg' end,
      jsonb_build_object('from', sn, 'body', left(new.body, 300)), 'msg:' || new.sender, interval '10 minutes');
  end if;
  return new;
exception when others then return new;
end $function$;

CREATE OR REPLACE FUNCTION public.report_item(p_item text, p_kind text, p_reason text, p_ctx jsonb, p_note text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare me uuid := auth.uid(); rid bigint; un text;
begin
  if me is null then raise exception 'not_auth'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  if coalesce(p_item, '') = '' or length(p_item) > 40 then raise exception 'bad_item'; end if;
  if p_kind not in ('vocab', 'grammar', 'lesen', 'saetze', 'hoeren', 'artikel') then raise exception 'bad_kind'; end if;
  if p_reason not in ('tr', 'two', 'audio', 'other') then raise exception 'bad_reason'; end if;
  if (select count(*) from item_reports where user_id = me and created > now() - interval '1 day') >= 30 then raise exception 'report_rate'; end if;
  select id into rid from item_reports where user_id = me and item = p_item and kind = p_kind and resolved_at is null;
  if rid is not null then
    update item_reports set reason = p_reason, note = left(coalesce(p_note, ''), 500), ctx = coalesce(p_ctx, '{}'), created = now() where id = rid;
    return rid;
  end if;
  insert into item_reports(user_id, item, kind, reason, ctx, note)
  values (me, p_item, p_kind, p_reason, coalesce(p_ctx, '{}'::jsonb), left(coalesce(p_note, ''), 500)) returning id into rid;
  select username into un from profiles where id = me;
  begin
    perform public._tg_push(a.id, 'report', jsonb_build_object('from', un, 'item', p_item, 'q', left(coalesce(p_ctx->>'q', ''), 120), 'note', left(coalesce(p_note, ''), 200)), 'report', interval '30 minutes')
    from profiles a where a.role in ('admin', 'super', 'owner') and a.id <> me;
  exception when others then null;
  end;
  return rid;
end $function$;

CREATE OR REPLACE FUNCTION public.tg_pw_request(p_tg bigint, p_login text)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare uid uuid; un text; c text; rid bigint;
begin
  if (select count(*) from pw_resets where tg_id = p_tg and created_at > now() - interval '1 day') >= 5 then return json_build_object('status', 'rate'); end if;
  select id, username into uid, un from profiles where username = lower(trim(both '@' from coalesce(p_login, '')));
  if uid is null then return json_build_object('status', 'notfound'); end if;
  update pw_resets set status = 'expired' where user_id = uid and status in ('pending', 'approved');
  if exists (select 1 from tg_users where tg_id = p_tg and user_id = uid) then
    c := public._pw_code();
    insert into pw_resets(user_id, tg_id, status, code_hash, expires_at) values (uid, p_tg, 'approved', public._pw_hash(c), now() + interval '24 hours');
    return json_build_object('status', 'auto', 'code', c, 'username', un);
  end if;
  insert into pw_resets(user_id, tg_id) values (uid, p_tg) returning id into rid;
  return json_build_object('status', 'pending', 'id', rid, 'username', un,
    'linked', (select tu.username from tg_users tu where tu.user_id = uid limit 1),
    'admins', coalesce((select json_agg(t.tg_id) from tg_users t join profiles p on p.id = t.user_id where p.role in ('super', 'owner') and not t.blocked), '[]'::json));
end $function$;

CREATE OR REPLACE FUNCTION public.tg_pw_decide(p_id bigint, p_admin_tg bigint, p_ok boolean)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r pw_resets; c text; un text;
begin
  if not exists (select 1 from tg_users t join profiles p on p.id = t.user_id where t.tg_id = p_admin_tg and p.role in ('super', 'owner')) then
    return json_build_object('status', 'not_admin'); end if;
  select * into r from pw_resets where id = p_id;
  select username into un from profiles where id = r.user_id;
  if r.id is null or r.status <> 'pending' then return json_build_object('status', 'done', 'username', un, 'was', r.status); end if;
  if p_ok then
    c := public._pw_code();
    update pw_resets set status = 'approved', code_hash = public._pw_hash(c), expires_at = now() + interval '24 hours' where id = p_id;
    return json_build_object('status', 'approved', 'tg_id', r.tg_id, 'code', c, 'username', un);
  end if;
  update pw_resets set status = 'rejected' where id = p_id;
  return json_build_object('status', 'rejected', 'tg_id', r.tg_id, 'username', un);
end $function$;

CREATE OR REPLACE FUNCTION public.set_prefix(p_text text, p_color text)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and blocked) then raise exception 'not_allowed'; end if;
  p_text := nullif(btrim(coalesce(p_text, '')), '');
  if p_text is not null and char_length(p_text) > 12 then raise exception 'prefix_too_long'; end if;
  if p_text is not null and lower(p_text) in ('admin', 'админ', 'moderator', 'tester', 'support', 'owner', 'super', 'bosh admin', 'maxsus admin', 'boss') and not public.is_admin() then raise exception 'prefix_reserved'; end if;
  if p_color is not null and p_color !~ '^#[0-9a-fA-F]{6}$' then raise exception 'bad_color'; end if;
  update public.profiles set prefix = p_text, prefix_color = coalesce(p_color, prefix_color, '#3f6593') where id = auth.uid();
  return null;
end $function$;

revoke execute on function public._adm_over(uuid) from anon;
