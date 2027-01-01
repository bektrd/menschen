-- diePerspektive: KUNLIK REJA (2026-12-26). exam.sql / levels.sql dan keyin. Qayta ishga tushirish xavfsiz.
--  1) profiles.plan — «3 ta savol» javoblari: { why, book, u, zero, goal (5|10|15 daqiqa), abc, at }. Faqat egasi yozadi (set_my_plan).
--  2) Seriya qoidasi: kun hisoblanadi, agar saytda 5+ daqiqa faol bo'lsa YOKI 10+ savolga javob bergan bo'lsa.
--  3) admin_plan_stats() — admin paneldagi «Nima uchun o'rganishmoqda» jadvali.
alter table public.profiles add column if not exists plan jsonb;

create or replace function public.set_my_plan(p jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare q jsonb;
begin
  if auth.uid() is null then raise exception 'not_allowed'; end if;
  if p is null or jsonb_typeof(p) <> 'object' or length(p::text) > 600 then raise exception 'plan_invalid'; end if;
  -- faqat ma'lum maydonlar va ma'lum qiymatlar saqlanadi
  q := jsonb_strip_nulls(jsonb_build_object(
    'why',  case when p->>'why' in ('uni', 'telc', 'move', 'self') then p->>'why' end,
    'book', case when p->>'book' ~ '^(a[12]|m1)\.[12]$' then p->>'book' end,
    'u',    case when p->>'u' ~ '^\d{1,2}$' then (p->>'u')::int end,
    'zero', case when p->>'zero' = 'true' then true end,
    'goal', case when p->>'goal' in ('5', '10', '15') then (p->>'goal')::int end,
    'abc',  case when p->>'abc' ~ '^\d{4}-\d\d-\d\d$' then p->>'abc' end,
    'at',   case when p->>'at' ~ '^\d{10,15}$' then (p->>'at')::bigint end));
  if not (q ? 'book' and q ? 'u' and q ? 'goal') then raise exception 'plan_invalid'; end if;
  update profiles set plan = q where id = auth.uid();
end $$;
revoke all on function public.set_my_plan(jsonb) from public, anon;
grant execute on function public.set_my_plan(jsonb) to authenticated;

-- seriyalar: activity.sql dagi _activity ning yangi varianti (kun = 300+ soniya yoki 10+ javob)
create or replace function public._activity(p_id uuid)
returns json language sql stable security definer set search_path = public as $$
  with today as (select (now() at time zone 'Asia/Tashkent')::date d),
  tm as (select day, seconds from daily_activity where user_id = p_id),
  an as (select (created at time zone 'Asia/Tashkent')::date as day,
                sum(case when mode = 'live' and jsonb_typeof(answers) = 'array' then jsonb_array_length(answers) else coalesce(total, 0) end)::int n
         from attempts where user_id = p_id and mode <> 'bonus' group by 1),
  days as (select coalesce(tm.day, an.day) as day, coalesce(tm.seconds, 0) as seconds, coalesce(an.n, 0) as n from tm full join an on an.day = tm.day),
  act as (select day from days where seconds >= 300 or n >= 10),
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
    'today_sec', coalesce((select seconds from days, today where day = today.d), 0),
    'today_ans', coalesce((select n from days, today where day = today.d), 0),
    'week', (select json_agg(exists(select 1 from act where act.day = g.d::date) order by g.d) from today,
              generate_series(date_trunc('week', today.d)::date, date_trunc('week', today.d)::date + 6, interval '1 day') g(d)),
    'week_days', (select count(*) from act, today where day >= date_trunc('week', today.d)::date),
    'month_days', (select count(*) from act, today where day >= date_trunc('month', today.d)::date),
    'week_streak', coalesce((select n from wruns, today where e >= date_trunc('week', today.d)::date - 7 order by e desc limit 1), 0),
    'month_streak', coalesce((select n from mruns, today where e >= (date_trunc('month', today.d) - interval '1 month')::date order by e desc limit 1), 0),
    'site_seconds', coalesce((select sum(seconds) from tm), 0),
    'today', (select d from today)
  );
$$;
revoke all on function public._activity(uuid) from public, anon, authenticated;

-- admin: rejalar statistikasi (kim nima uchun, qaysi darajadan, kuniga qancha)
create or replace function public.admin_plan_stats()
returns json language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_allowed'; end if;
  return (select json_build_object(
    'n', count(*), 'zero', count(*) filter (where plan->>'zero' = 'true'),
    'why',  (select coalesce(json_object_agg(k, n), '{}'::json) from (select coalesce(plan->>'why', '-') k, count(*) n from profiles where plan is not null group by 1) x),
    'book', (select coalesce(json_object_agg(k, n), '{}'::json) from (select plan->>'book' k, count(*) n from profiles where plan is not null group by 1) x),
    'goal', (select coalesce(json_object_agg(k, n), '{}'::json) from (select plan->>'goal' k, count(*) n from profiles where plan is not null group by 1) x))
    from profiles where plan is not null);
end $$;
revoke all on function public.admin_plan_stats() from public, anon;
grant execute on function public.admin_plan_stats() to authenticated;
notify pgrst, 'reload schema';
