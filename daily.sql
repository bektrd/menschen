-- diePerspektive: KUNLIK VAZIFALAR. ball.sql dan keyin. Qayta ishga tushirish xavfsiz.
-- Har kuni har bir foydalanuvchiga 3 ta vazifa (foydalanuvchi + kun bo'yicha doimiy tanlanadi). Bajarilganini server o'zi
-- shu kungi natijalardan hisoblaydi. Uchala vazifa bajarilsa — claim_daily() mukofot beradi (attempts ga mode='bonus' qator).
-- Mukofot: 30 ball + ketma-ket har kun uchun +5 (ko'pi bilan 60).

create table if not exists public.daily_claims(
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  bonus int not null,
  primary key (user_id, day)
);
alter table public.daily_claims enable row level security;
revoke all on public.daily_claims from anon, authenticated;

-- vazifalar ro'yxati: kalit, kerakli son
create or replace function public._daily_pool() returns table(k text, need int)
language sql immutable as $$
  values ('vocab10', 10), ('saetze5', 5), ('hoeren2', 2), ('artikel15', 15), ('gram5', 5), ('type5', 5), ('arena1', 1)
$$;

create or replace function public._daily_progress(p_uid uuid, p_day date) returns table(k text, need int, have int)
language sql stable security definer set search_path = public as $$
  with t0 as (select (p_day::timestamp at time zone 'Asia/Tashkent') b, ((p_day + 1)::timestamp at time zone 'Asia/Tashkent') e),
  a as (select at.* from attempts at, t0 where at.user_id = p_uid and at.created >= t0.b and at.created < t0.e and at.mode <> 'bonus'),
  x as (select a.kind, a.mode, v from a, jsonb_array_elements(coalesce(a.answers, '[]'::jsonb)) v),
  pick as (select p.k, p.need from public._daily_pool() p order by md5(p_uid::text || p_day::text || p.k) limit 3)
  select pick.k, pick.need, least(pick.need, case pick.k
    when 'vocab10' then (select count(*) from x where kind = 'vocab' and (v->>'ok')::boolean)
    when 'saetze5' then (select count(*) from x where kind = 'saetze' and (v->>'ok')::boolean)
    when 'hoeren2' then (select count(distinct split_part(v->>'id', 'q', 1)) from x where kind = 'hoeren')
    when 'artikel15' then (select count(*) from x where kind = 'artikel' and (v->>'ok')::boolean)
    when 'gram5' then (select count(*) from x where kind = 'grammar' and (v->>'ok')::boolean)
    when 'type5' then (select count(*) from x where (v->>'ok')::boolean and (mode = 'type' or v->>'t' = '1' or v->>'k' in ('wr', 'fill') or (kind = 'grammar' and v->>'id' ~ '^g\d+-f')))
    when 'arena1' then (select count(*) from t0, public._arena(t0.b) g where g.user_id = p_uid and g.at < t0.e)
    else 0 end)::int
  from pick
$$;
revoke all on function public._daily_progress(uuid, date) from public, anon, authenticated;

create or replace function public._daily_streak(p_uid uuid, p_day date) returns int
language sql stable security definer set search_path = public as $$
  with recursive s(d, n) as (
    select p_day - 1, 0
    union all select s.d - 1, s.n + 1 from s where exists (select 1 from daily_claims c where c.user_id = p_uid and c.day = s.d)
  ) select max(n) from s
$$;
revoke all on function public._daily_streak(uuid, date) from public, anon, authenticated;

create or replace function public.daily_tasks() returns json
language plpgsql stable security definer set search_path = public as $$
declare me uuid := auth.uid(); d date := (now() at time zone 'Asia/Tashkent')::date; st int;
begin
  if me is null then raise exception 'not_auth'; end if;
  st := public._daily_streak(me, d);
  return json_build_object(
    'tasks', (select json_agg(json_build_object('k', k, 'need', need, 'have', have)) from public._daily_progress(me, d)),
    'claimed', (select bonus from daily_claims where user_id = me and day = d),
    'streak', st + case when exists (select 1 from daily_claims where user_id = me and day = d) then 1 else 0 end,
    'bonus', least(60, 30 + 5 * st));
end $$;

create or replace function public.claim_daily() returns int
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); d date := (now() at time zone 'Asia/Tashkent')::date; b int; un text;
begin
  if me is null then raise exception 'not_auth'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  if exists (select 1 from daily_claims where user_id = me and day = d) then raise exception 'daily_claimed'; end if;
  if exists (select 1 from public._daily_progress(me, d) where have < need) then raise exception 'daily_not_done'; end if;
  b := least(60, 30 + 5 * public._daily_streak(me, d));
  insert into daily_claims(user_id, day, bonus) values (me, d, b);
  select username into un from profiles where id = me;
  perform set_config('app.bonus', b::text, true);
  insert into attempts(user_id, username, units, mode, direction, total, correct, answers, duration)
  values (me, un, 'Kunlik vazifalar', 'bonus', d::text, 0, 0, '[]'::jsonb, 0);
  perform set_config('app.bonus', '', true);
  return b;
end $$;

revoke all on function public.daily_tasks(), public.claim_daily() from public, anon;
grant execute on function public.daily_tasks(), public.claim_daily() to authenticated;
