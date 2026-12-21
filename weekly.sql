-- ===== Haftalik hisobot: har yakshanba 19:00 (Toshkent = 14:00 UTC) =====
-- Bot (quick-endpoint, task 'weekly') shu funksiyadan ro'yxat oladi. Faqat Telegram'i akkauntga ulangan,
-- bildirishnomasi yoqilgan va oxirgi 4 haftada mashq qilgan foydalanuvchilarga boradi. Hafta = dushanba–yakshanba (Toshkent).
alter table public.tg_users add column if not exists last_weekly date;

create or replace function public.tg_weekly_targets() returns table(
  tg_id bigint, lang text, username text, tests int, q int, c int, pts int, prev_pts int, days int, seconds int, streak int, rk int, total int)
language sql security definer set search_path = public as $$
  with w as (
    select date_trunc('week', (now() at time zone 'Asia/Tashkent'))::date d0
  ), b as (
    select w.d0, (w.d0::timestamp at time zone 'Asia/Tashkent') t0, ((w.d0 - 7)::timestamp at time zone 'Asia/Tashkent') tp,
           ((w.d0 - 28)::timestamp at time zone 'Asia/Tashkent') t4 from w
  ), wk as (   -- shu haftadagi ball (reyting uchun hamma foydalanuvchi)
    select a.user_id, sum(coalesce(a.points, 0))::int pts from attempts a, b
    where a.created >= b.t0 group by a.user_id
  ), rnk as (
    select wk.user_id, wk.pts, rank() over (order by wk.pts desc)::int rk, count(*) over ()::int total
    from wk join profiles p on p.id = wk.user_id where not p.blocked and wk.pts > 0
  ), t as (
    select tu.tg_id, tu.lang, p.username, p.id from tg_users tu join profiles p on p.id = tu.user_id, b
    where tu.notify and not coalesce(tu.blocked, false) and coalesce(tu.allowed, true) and not p.blocked
      and tu.last_weekly is distinct from b.d0
      and exists (select 1 from attempts a where a.user_id = p.id and a.created >= b.t4)
  ), upd as (update tg_users u set last_weekly = (select d0 from b) from t where u.tg_id = t.tg_id returning u.tg_id)
  select t.tg_id, t.lang, t.username,
    (select count(*) from attempts a, b where a.user_id = t.id and a.created >= b.t0 and a.mode <> 'bonus')::int,
    (select coalesce(sum(a.total), 0) from attempts a, b where a.user_id = t.id and a.created >= b.t0 and a.mode not in ('bonus', 'live'))::int,
    (select coalesce(sum(a.correct), 0) from attempts a, b where a.user_id = t.id and a.created >= b.t0 and a.mode not in ('bonus', 'live'))::int,
    coalesce((select r.pts from rnk r where r.user_id = t.id), 0),
    (select coalesce(sum(a.points), 0) from attempts a, b where a.user_id = t.id and a.created >= b.tp and a.created < b.t0)::int,
    (select count(*) from daily_activity da, b where da.user_id = t.id and da.day >= b.d0 and da.seconds >= 300)::int,
    (select coalesce(sum(da.seconds), 0) from daily_activity da, b where da.user_id = t.id and da.day >= b.d0)::int,
    coalesce((public._activity(t.id)->>'streak')::int, 0),
    (select r.rk from rnk r where r.user_id = t.id),
    (select max(r.total) from rnk r)
  from t where t.tg_id in (select tg_id from upd)
$$;
revoke all on function public.tg_weekly_targets() from public, anon, authenticated;
grant execute on function public.tg_weekly_targets() to service_role;

select cron.unschedule(jobid) from cron.job where jobname = 'tg-weekly';
select cron.schedule('tg-weekly', '0 14 * * 0', $$select public._tg_task('weekly')$$);
