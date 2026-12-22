-- ===== O'sish: admin statistikasi va faol bo'lmaganlarga eslatma (2026-12-22) =====
-- exam.sql dan keyin. Qayta ishga tushirish xavfsiz.

-- Admin: o'sish voronkasi. Kun — Toshkent vaqti. Bonus qatorlar hisobga olinmaydi.
create or replace function public.admin_funnel(p_days int default 21) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r jsonb;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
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
end $$;
revoke all on function public.admin_funnel(int) from public, anon;
grant execute on function public.admin_funnel(int) to authenticated;

-- Admin: Telegram'i ulangan, lekin p_days kundan beri test ishlamaganlarga eslatma (bot orqali).
-- Har odamga 7 kunda ko'pi bilan bitta (_tg_push ref 'comeback'). p_send = false — faqat sanaydi.
create or replace function public.admin_nudge_inactive(p_days int default 3, p_send boolean default false) returns int
language plpgsql security definer set search_path = public as $$
declare u record; n int := 0;
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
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
end $$;
revoke all on function public.admin_nudge_inactive(int, boolean) from public, anon;
grant execute on function public.admin_nudge_inactive(int, boolean) to authenticated;
