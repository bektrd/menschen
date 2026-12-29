-- diePerspektive — admin belgisi faqat adminlarga ko'rinadi (2026-12-30, Bekzodning qarori). weekly/levels/plan fayllaridan keyin ishga tushiriladi.
-- Reyting, odamlar ro'yxati, profil va suhbatlarda boshqa odamning roli oddiy foydalanuvchiga 'user' bo'lib qaytadi. O'zining roli o'ziga ko'rinadi.
create or replace function public._role_vis(p_role text, p_id uuid) returns text
language sql stable security definer set search_path = public as $$
  select case when p_id = auth.uid() or public.is_admin() then p_role else 'user' end
$$;
revoke all on function public._role_vis(text, uuid) from public, anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_profile(p_username text)
 RETURNS json
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select json_build_object(
    'id', p.id, 'username', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color, 'badge', p.badge,
    'role', public._role_vis(p.role, p.id), 'bio', p.bio, 'telegram', p.telegram, 'avatar_v', p.avatar_v, 'created', p.created,
    'last_active', p.last_active, 'blocked', p.blocked,
    'premium_until', case when public.is_admin() or p.id = auth.uid() then p.premium_until end,
    'rename_after', case when p.id = auth.uid() and p.username_changed_at > now() - interval '24 hours' then p.username_changed_at + interval '24 hours' end,
    'tests', (select count(*) from public.attempts a where a.user_id = p.id),
    'questions', (select coalesce(sum(total), 0) from public.attempts a where a.user_id = p.id),
    'correct', (select coalesce(sum(correct), 0) from public.attempts a where a.user_id = p.id),
    'seconds', (select coalesce(sum(duration), 0) from public.attempts a where a.user_id = p.id))
  from public.profiles p where p.username = lower(p_username) $function$;

CREATE OR REPLACE FUNCTION public.leaderboard(p_kind text DEFAULT 'all'::text)
 RETURNS TABLE(username text, prefix text, prefix_color text, badge text, role text, last_active timestamp with time zone, tests bigint, questions bigint, seconds bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select p.username, p.prefix, p.prefix_color, p.badge, public._role_vis(p.role, p.id), p.last_active,
         count(a.id), coalesce(sum(a.total), 0)::bigint, coalesce(sum(a.duration), 0)::bigint
  from public.profiles p join public.attempts a on a.user_id = p.id
  where not p.blocked
    and (coalesce(p_kind, 'all') = 'all'
         or (p_kind = 'grammar' and a.mode = 'grammar')
         or (p_kind = 'lesen' and a.mode = 'lesen')
         or (p_kind = 'vocab' and a.mode not in ('grammar', 'lesen')))
  group by p.id order by 7 desc, 9 desc limit 10 $function$;

CREATE OR REPLACE FUNCTION public.leaderboard2(p_kind text DEFAULT 'all'::text, p_period text DEFAULT 'all'::text, p_scope text DEFAULT 'all'::text)
 RETURNS json
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare me uuid := auth.uid(); since timestamptz := public._since(p_period); res json;
begin
  if me is null then raise exception 'not_auth'; end if;
  with pool as (
    select p.id from profiles p where not p.blocked and (coalesce(p_scope, 'all') <> 'friends' or p.id = me
      or exists (select 1 from friendships f where f.status = 'accepted' and ((f.a = me and f.b = p.id) or (f.b = me and f.a = p.id))))
  ), att as (
    select a.user_id, sum(a.points) pts, sum(a.total) q, sum(a.correct) c, count(*) n from attempts a
    where a.created >= since and a.user_id in (select id from pool) and (coalesce(p_kind, 'all') in ('all') or a.kind = p_kind)
      and p_kind <> 'arena'
    group by 1
  ), ar as (
    select x.user_id, sum(x.pts) pts, count(*) games, count(*) filter (where x.win) wins from public._arena(since) x
    where x.user_id in (select id from pool) and p_kind in ('all', 'arena') group by 1
  ), tot as (
    select coalesce(att.user_id, ar.user_id) user_id, coalesce(att.pts, 0) + coalesce(ar.pts, 0) pts,
      coalesce(att.q, 0) q, coalesce(att.c, 0) c, coalesce(att.n, 0) tests, coalesce(ar.games, 0) games, coalesce(ar.wins, 0) wins
    from att full join ar on ar.user_id = att.user_id
  ), ranked as (
    select t.*, rank() over (order by t.pts desc, t.c desc) rk from tot t where t.pts > 0
  ), full_rows as (
    select r.rk, pr.username, pr.prefix, pr.prefix_color, pr.badge, public._role_vis(pr.role, pr.id) as role, pr.last_active, pr.avatar_v, pr.id,
      r.pts, r.q, r.c, r.tests, r.games, r.wins,
      case when p_kind = 'vocab' then (select count(*) from item_progress ip where ip.user_id = r.user_id and ip.item like 'v:%' and ip.ok >= 2 and ip.ok > ip.bad) end mastered
    from ranked r join profiles pr on pr.id = r.user_id
  )
  select json_build_object(
    'rows', coalesce((select json_agg(f order by f.rk, f.username) from (select * from full_rows order by rk, username limit 10) f), '[]'::json),
    'me', (select row_to_json(f) from full_rows f where f.id = me),
    'gold', public.gold_user()
  ) into res;
  return res;
end $function$;

CREATE OR REPLACE FUNCTION public.my_threads()
 RETURNS TABLE(kind text, other text, prefix text, prefix_color text, role text, last_body text, last_at timestamp with time zone, last_mine boolean, unread bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with me as (select auth.uid() id, public.is_admin() adm),
  dm as (
    select case when m.sender = me.id then m.recipient else m.sender end oth, m.*, (m.sender = me.id) mine
    from messages m, me where not m.support and (m.sender = me.id or m.recipient = me.id)
  ),
  dmg as (
    select 'dm'::text kind, d.oth, (array_agg(d.body order by d.created_at desc))[1] lb, max(d.created_at) la,
      (array_agg(d.mine order by d.created_at desc))[1] lm, count(*) filter (where not d.mine and d.read_at is null) un
    from dm d group by d.oth
  ),
  sup as (  -- foydalanuvchining o'z "Adminga yozish" suhbati
    select 'support'::text kind, null::uuid oth, (array_agg(m.body order by m.created_at desc))[1] lb, max(m.created_at) la,
      (array_agg(m.sender = me.id order by m.created_at desc))[1] lm, count(*) filter (where m.recipient = me.id and m.read_at is null) un
    from messages m, me where m.support and ((m.recipient is null and m.sender = me.id) or m.recipient = me.id)
    having count(*) > 0
  ),
  adm as (  -- adminlar uchun: har bir foydalanuvchining yordam suhbati
    select 'inbox'::text kind, x.uid oth, (array_agg(m.body order by m.created_at desc))[1] lb, max(m.created_at) la,
      (array_agg(m.recipient is not null order by m.created_at desc))[1] lm, count(*) filter (where m.recipient is null and m.read_at is null) un
    from messages m cross join me cross join lateral (select case when m.recipient is null then m.sender else m.recipient end uid) x
    where me.adm and m.support and x.uid <> me.id
    group by x.uid
  ),
  allx as (select * from dmg union all select * from sup union all select * from adm)
  select a.kind, p.username, p.prefix, p.prefix_color, public._role_vis(p.role, p.id), a.lb, a.la, a.lm, a.un
  from allx a left join profiles p on p.id = a.oth
  order by a.la desc;
$function$;

CREATE OR REPLACE FUNCTION public.people(p_q text DEFAULT ''::text)
 RETURNS TABLE(username text, prefix text, prefix_color text, badge text, role text, last_active timestamp with time zone, avatar_v integer, id uuid, rel text, points bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select p.username, p.prefix, p.prefix_color, p.badge, public._role_vis(p.role, p.id), p.last_active, p.avatar_v, p.id,
    case when f.status = 'accepted' then 'friend' when f.status = 'pending' and f.requester = auth.uid() then 'out' when f.status = 'pending' then 'in' end,
    coalesce((select sum(a.points) from attempts a where a.user_id = p.id), 0)
  from profiles p
  left join friendships f on f.a = least(auth.uid(), p.id) and f.b = greatest(auth.uid(), p.id)
  where auth.uid() is not null and not p.blocked and p.id <> auth.uid()
    and (coalesce(p_q, '') = '' or p.username like lower(trim(p_q)) || '%' or p.username like '%' || lower(trim(p_q)) || '%')
  order by (f.status is not null and f.requester <> auth.uid() and f.status = 'pending') desc, (f.status = 'accepted') desc nulls last, p.last_active desc nulls last
  limit 200
$function$;

