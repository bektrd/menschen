-- diePerspektive: saytda o'tkazilgan vaqt va seriyalar (streak)
-- messages.sql dan keyin ishga tushiring. Qayta ishga tushirsa ham xavfsiz.
-- Kun Toshkent vaqti bilan hisoblanadi. Kun "faol" bo'lishi uchun saytda kamida 5 daqiqa (300 soniya) bo'lish kerak.
-- Hafta seriyasi: ketma-ket haftalar, har birida kamida 3 ta faol kun. Oy seriyasi: ketma-ket oylar, har birida kamida 10 ta faol kun.

create table if not exists public.daily_activity(
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  seconds int not null default 0,
  primary key (user_id, day)
);
alter table public.daily_activity enable row level security;
revoke all on public.daily_activity from anon, authenticated;
alter table public.profiles add column if not exists last_hb timestamptz;

-- seriyalarni hisoblash (ichki funksiya)
create or replace function public._activity(p_id uuid)
returns json language sql stable security definer set search_path = public as $$
  with today as (select (now() at time zone 'Asia/Tashkent')::date d),
  act as (select day from daily_activity where user_id = p_id and seconds >= 300),
  -- kunlik seriya: ketma-ket faol kunlar orollari
  isl as (select day, day - (row_number() over (order by day))::int g from act),
  runs as (select min(day) s, max(day) e, count(*) n from isl group by g),
  cur as (select n from runs, today where e >= today.d - 1 order by e desc limit 1),
  wk as (select date_trunc('week', day)::date w from act group by 1 having count(*) >= 3),
  wisl as (select w, w - 7 * (row_number() over (order by w))::int g from wk),
  wruns as (select max(w) e, count(*) n from wisl group by g),
  mo as (select date_trunc('month', day)::date m from act group by 1 having count(*) >= 10),
  misl as (select m, (extract(year from m) * 12 + extract(month from m))::int - (row_number() over (order by m))::int g from mo),
  mruns as (select max(m) e, count(*) n from misl group by g)
  select json_build_object(
    'streak', coalesce((select n from cur), 0),
    'best', coalesce((select max(n) from runs), 0),
    'today_sec', coalesce((select seconds from daily_activity, today where user_id = p_id and day = today.d), 0),
    'week', (select json_agg(coalesce(a.seconds, 0) >= 300 order by g.d) from today,
              generate_series(date_trunc('week', today.d)::date, date_trunc('week', today.d)::date + 6, interval '1 day') g(d)
              left join daily_activity a on a.user_id = p_id and a.day = g.d::date),
    'week_days', (select count(*) from act, today where day >= date_trunc('week', today.d)::date),
    'month_days', (select count(*) from act, today where day >= date_trunc('month', today.d)::date),
    'week_streak', coalesce((select n from wruns, today where e >= date_trunc('week', today.d)::date - 7 order by e desc limit 1), 0),
    'month_streak', coalesce((select n from mruns, today where e >= (date_trunc('month', today.d) - interval '1 month')::date order by e desc limit 1), 0),
    'site_seconds', coalesce((select sum(seconds) from daily_activity where user_id = p_id), 0),
    'today', (select d from today)
  );
$$;
revoke all on function public._activity(uuid) from public, anon, authenticated;

-- har daqiqada saytdan keladi: faol bo'lingan soniyalar. Server oldingi heartbeat'dan beri haqiqatan o'tgan
-- vaqtdan ko'pini qabul qilmaydi (pastga yaxlitlanadi, qo'shimcha soniya yo'q). Shuning uchun tez-tez chaqirish
-- yoki bir nechta tab ochish vaqtni ko'paytirmaydi: barcha chaqiruvlar yig'indisi o'tgan vaqtdan oshmaydi.
create or replace function public.heartbeat(p_sec int)
returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); lh timestamptz; sec int; d date := (now() at time zone 'Asia/Tashkent')::date;
begin
  if me is null then return null; end if;
  select last_hb into lh from profiles where id = me for update;   -- bir vaqtdagi ikki chaqiruv bir xil vaqtni ikki marta olmasin
  sec := least(greatest(coalesce(p_sec, 0), 0), 120, coalesce(greatest(floor(extract(epoch from now() - lh))::int, 0) + 5, 120));
  -- faol bo'lmagan oyna yoki qurilma (p_sec = 0) last_hb ni yangilamaydi, aks holda faol oynaning vaqti kesilib qolardi (2026-12-11)
  update profiles set last_active = now(), last_hb = case when sec > 0 then now() else last_hb end where id = me;
  if sec > 0 then
    insert into daily_activity(user_id, day, seconds) values (me, d, sec)
    on conflict (user_id, day) do update set seconds = daily_activity.seconds + excluded.seconds;
  end if;
  return public._activity(me);
end $$;

-- istalgan foydalanuvchining seriyasi va saytdagi vaqti (profil sahifasi uchun)
create or replace function public.activity_of(p_username text)
returns json language sql stable security definer set search_path = public as $$
  select public._activity(id) from profiles where username = lower(btrim(p_username));
$$;

revoke all on function public.heartbeat(int), public.activity_of(text) from public, anon;
grant execute on function public.heartbeat(int), public.activity_of(text) to authenticated;
