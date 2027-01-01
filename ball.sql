-- diePerspektive: ADOLATLI BALL TIZIMI va yangi reyting (hafta / oy / do'stlar).
-- reyting.sql dan keyin ishga tushiring. Qayta ishga tushirish xavfsiz.
--
-- Ball faqat TO'G'RI javob uchun beriladi (test soni emas):
--   asosiy ball ............................ 10
--   javob usuli: variantli ×1.0, yozma ×1.6   (grammatikada "g<u>-f<n>" = yozma)
--   yo'nalish: nemischani topish (uz→de) ×1.3, tarjimani topish (de→uz) ×1.0
--   bo'lim: Wortschatz ×1.0, Lesen ×1.15, Grammatik ×1.3
--   dars raqami: har keyingi dars +3% (L1 ×1.00 … L12 ×1.33 … L24 ×1.69)
--   takrorlash: so'z/savol 1-marta ×1.0, 2-marta ×0.8, 3-marta ×0.6, keyin ×0.4;
--               lekin 3+ kun tanaffusdan keyin takrorlasangiz kamida ×0.7 (unutmaslik uchun)
--   kunlik chek: bitta so'z bir kunda ko'pi bilan 3 marta ball beradi
--   test aniqligi (≥5 savol): ≥90% → +20%,  <50% → ×0.5 (taxmin qilib bosishga qarshi)
--   juda tez (savoliga 1 soniyadan kam) → ×0.5
-- Arena: o'yindagi ochko / 100 (savolga 10 gacha) + g'olibga 20 ball.
-- Yangi bo'limlar: Der·Die·Das ×0.5, Gaplar ×1.2 (tur: tde/ord ×1.3, gap ×1.2, yozma ×1.6×1.15), Hören ×1.4 (⭐⭐ ×1.3, ⭐⭐⭐ ×1.6, A1.2 dars 13 kabi). "bonus" — kunlik vazifa mukofoti, faqat claim_daily() beradi.
-- Yangi so'zlar qo'shilsa: vocab_units ga ham qo'shing (pastdagi "vocab_units" bo'limi, CLAUDE.md ga qarang).

alter table public.attempts add column if not exists points int not null default 0;
alter table public.attempts add column if not exists kind text;
create index if not exists attempts_user_created on public.attempts(user_id, created);
create index if not exists attempts_created on public.attempts(created);

-- so'z id → dars raqami (vocab.js dan)
create table if not exists public.vocab_units(id int primary key, u int not null);
alter table public.vocab_units enable row level security;
revoke all on public.vocab_units from anon, authenticated;

-- har bir foydalanuvchining har bir so'z/savol bo'yicha tarixi (ball hisoblash uchun)
create table if not exists public.item_progress(
  user_id uuid not null references auth.users(id) on delete cascade,
  item text not null,
  ok int not null default 0,
  bad int not null default 0,
  last_day date,
  day_n int not null default 0,
  primary key(user_id, item)
);
alter table public.item_progress enable row level security;
revoke all on public.item_progress from anon, authenticated;

-- bitta testning balli. item_progress ni ham yangilaydi, shuning uchun testlar vaqt tartibida hisoblanadi.
-- Yangi bo'limlar: artikel (Der·Die·Das), saetze (Gaplar), hoeren (Hören)
create or replace function public._score(a public.attempts) returns int
language plpgsql security definer set search_path = public as $$
declare
  x jsonb; key text; iid text; u int; typed boolean; f numeric; s numeric := 0; m numeric;
  n int := 0; okn int := 0; d date := (coalesce(a.created, now()) at time zone 'Asia/Tashkent')::date;
  pr item_progress; dn int; rep numeric; sec numeric; k text; hm text[]; fast numeric;
begin
  if a.user_id is null or a.answers is null or jsonb_typeof(a.answers) <> 'array' then return 0; end if;
  if a.mode = 'bonus' then return coalesce(nullif(current_setting('app.bonus', true), '')::int, 0); end if;
  sec := case a.mode when 'grammar' then 1.3 when 'lesen' then 1.15 when 'artikel' then 0.5 when 'saetze' then 1.2 when 'hoeren' then 1.4 else 1.0 end;
  for x in select v from jsonb_array_elements(a.answers) v limit 100 loop
    n := n + 1; u := null; m := 1; iid := x->>'id'; if iid is null then continue; end if;
    k := coalesce(x->>'k', '');
    if a.mode = 'grammar' then
      key := 'g:' || iid; u := nullif(substring(iid from '^g(\d+)-'), '')::int + case when iid ~ 'b$' then 24 else 0 end; typed := iid ~ '^g\d+-f';   -- oxirida "b": Menschen A2 (L1 = 25-dars)
    elsif a.mode = 'lesen' then
      key := iid; u := nullif(split_part(iid, ':', 2), '')::int + case when iid like 'Lme-a2.%' then 24 else 0 end; typed := coalesce(x->>'t', '') = '1';
    elsif a.mode = 'artikel' then
      key := 'a:' || iid; typed := false;
      select vu.u into u from vocab_units vu where vu.id = (case when iid ~ '^a?\d+$' then ltrim(iid, 'a')::int end);
    elsif a.mode = 'saetze' then
      key := 's:' || iid; u := nullif(substring(iid from '^s(\d+)-'), '')::int; typed := k = 'wr';
      m := case k when 'tde' then 1.3 when 'ord' then 1.3 when 'gap' then 1.2 when 'wr' then 1.15 else 1.0 end;
    elsif a.mode = 'hoeren' then
      key := 'h:' || iid; hm := regexp_match(iid, '^h([1-4])-([123])-');
      typed := k = 'fill';
      u := case when hm is null then 1 else (hm[1]::int - 1) * 12 + 1 end;   -- A1.1 = 1, A1.2 = 13, A2.1 = 25, A2.2 = 37
      m := case when hm is null then 1 when hm[2] = '3' then 1.6 when hm[2] = '2' then 1.3 else 1.0 end;
    else
      key := 'v:' || iid; select vu.u into u from vocab_units vu where vu.id = (case when iid ~ '^\d+$' then iid::int end);
      typed := a.mode = 'type' or coalesce(x->>'t', '') = '1';
    end if;
    select * into pr from item_progress ip where ip.user_id = a.user_id and ip.item = key;
    if coalesce((x->>'ok')::boolean, false) then
      okn := okn + 1;
      dn := case when pr.last_day = d then pr.day_n else 0 end;
      if dn < 3 then
        rep := case coalesce(pr.ok, 0) when 0 then 1.0 when 1 then 0.8 when 2 then 0.6 else 0.4 end;
        if pr.last_day is not null and pr.last_day <= d - 3 then rep := greatest(rep, 0.7); end if;
        f := 10 * case when typed then 1.6 else 1.0 end
                 * case when a.mode not in ('saetze', 'hoeren', 'artikel') and coalesce(x->>'d', '') like '%-de' then 1.3 else 1.0 end
                 * sec * m * (1 + 0.03 * (least(greatest(coalesce(u, 1), 1), 40) - 1)) * rep;
        s := s + f;
      end if;
      insert into item_progress(user_id, item, ok, last_day, day_n) values (a.user_id, key, 1, d, 1)
      on conflict (user_id, item) do update set ok = item_progress.ok + 1, last_day = d,
        day_n = case when item_progress.last_day = d then item_progress.day_n + 1 else 1 end;
    else
      insert into item_progress(user_id, item, bad) values (a.user_id, key, 1)
      on conflict (user_id, item) do update set bad = item_progress.bad + 1;
    end if;
  end loop;
  if n >= 5 and okn >= 0.9 * n then s := s * 1.2; elsif n > 0 and okn < 0.5 * n then s := s * 0.5; end if;
  fast := case when a.mode = 'artikel' then 0.4 else 1 end;
  if coalesce(a.duration, 0) > 0 and a.duration < n * fast then s := s * 0.5; end if;
  return round(s)::int;
end $$;
revoke all on function public._score(public.attempts) from public, anon, authenticated;

create or replace function public._attempt_score_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.kind := case when new.mode in ('grammar', 'lesen', 'artikel', 'saetze', 'hoeren', 'bonus') then new.mode else 'vocab' end;
  new.points := public._score(new);
  return new;
end $$;

drop trigger if exists attempt_score on public.attempts;
create trigger attempt_score before insert on public.attempts for each row execute function public._attempt_score_trg();

-- bitta foydalanuvchining hamma ballini qaytadan hisoblash (natija o'chirilganda)
create or replace function public._rescore_user(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a attempts;
begin
  delete from item_progress where user_id = p_id;
  for a in select * from attempts where user_id = p_id and mode <> 'bonus' order by created, id loop
    update attempts set points = public._score(a), kind = case when a.mode in ('grammar', 'lesen', 'artikel', 'saetze', 'hoeren') then a.mode else 'vocab' end where id = a.id;
  end loop;
end $$;
revoke all on function public._rescore_user(uuid) from public, anon, authenticated;

create or replace function public._attempt_del_trg() returns trigger
language plpgsql security definer set search_path = public as $$
declare u uuid;
begin
  for u in select distinct user_id from old_rows where user_id is not null loop
    if exists (select 1 from auth.users where id = u) then perform public._rescore_user(u); end if;
  end loop;
  return null;
end $$;
drop trigger if exists attempt_rescore on public.attempts;
create trigger attempt_rescore after delete on public.attempts referencing old table as old_rows
  for each statement execute function public._attempt_del_trg();

-- ADMIN: hammani qaytadan hisoblash
create or replace function public.rescore_all() returns int
language plpgsql security definer set search_path = public as $$
declare u uuid; n int := 0;
begin
  if auth.uid() is not null and not is_admin() then raise exception 'not_admin'; end if;
  for u in select distinct user_id from attempts where user_id is not null loop perform public._rescore_user(u); n := n + 1; end loop;
  return n;
end $$;
revoke all on function public.rescore_all() from public, anon;
grant execute on function public.rescore_all() to authenticated;

-- ===== Arena natijalari: har o'yin, har o'yinchi =====
create or replace function public._arena(p_since timestamptz)
returns table(user_id uuid, room_id bigint, score int, win boolean, pts int, at timestamptz)
language sql stable security definer set search_path = public as $$
  with games as (
    select r.id, r.updated_at from live_rooms r
    where r.updated_at >= p_since and r.status in ('done', 'closed')
      and (select count(distinct la.user_id) from live_answers la where la.room_id = r.id) >= 2
  ), pl as (
    select p.user_id, p.room_id, p.score, g.updated_at, max(p.score) over (partition by p.room_id) mx
    from live_players p join games g on g.id = p.room_id
    where exists (select 1 from live_answers la where la.room_id = p.room_id and la.user_id = p.user_id)
  )
  select user_id, room_id, score, (score = mx and score > 0), (round(score / 100.0) + case when score = mx and score > 0 then 20 else 0 end)::int, updated_at from pl
$$;
revoke all on function public._arena(timestamptz) from public, anon, authenticated;

-- haftaning / oyning boshi (Toshkent vaqti)
create or replace function public._since(p_period text) returns timestamptz
language sql stable as $$
  select case p_period
    when 'week' then date_trunc('week', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent'
    when 'month' then date_trunc('month', now() at time zone 'Asia/Tashkent') at time zone 'Asia/Tashkent'
    else '-infinity'::timestamptz end
$$;

-- o'tgan haftaning 1-o'rni (oltin nom)
create or replace function public.gold_user() returns text
language sql stable security definer set search_path = public as $$
  with w as (select public._since('week') e), s as (select e - interval '7 days' b, e from w),
  pts as (
    select a.user_id, sum(a.points) p from attempts a, s where a.created >= s.b and a.created < s.e group by 1
    union all
    select x.user_id, sum(x.pts) from s, public._arena(s.b) x where x.at < s.e group by 1
  )
  select pr.username from pts join profiles pr on pr.id = pts.user_id where not pr.blocked
  group by pr.username having sum(pts.p) > 0 order by sum(pts.p) desc limit 1
$$;
grant execute on function public.gold_user() to authenticated;

-- ===== REYTING =====
-- p_kind: all | vocab | grammar | lesen | arena;  p_period: all | week | month;  p_scope: all | friends
-- natija: {rows:[top 10], me:{...rank} yoki null, gold:'login'}
create or replace function public.leaderboard2(p_kind text default 'all', p_period text default 'all', p_scope text default 'all')
returns json language plpgsql stable security definer set search_path = public as $$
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
    select r.rk, pr.username, pr.prefix, pr.prefix_color, pr.badge, pr.role, pr.last_active, pr.avatar_v, pr.id,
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
end $$;
revoke all on function public.leaderboard2(text, text, text) from public, anon;
grant execute on function public.leaderboard2(text, text, text) to authenticated;

-- ===== PROFIL statistikasi (sodda) =====
create or replace function public.profile_stats(p_username text) returns json
language plpgsql stable security definer set search_path = public as $$
declare uid uuid; res json;
begin
  if auth.uid() is null then raise exception 'not_auth'; end if;
  select id into uid from profiles where username = lower(p_username);
  if uid is null then return null; end if;
  with a as (select * from attempts where user_id = uid),
  sec as (select kind, sum(points) pts, count(*) tests, sum(total) q, sum(correct) c from a group by kind),
  ar as (select coalesce(sum(pts), 0) pts, count(*) games, count(*) filter (where win) wins from public._arena('-infinity') x where x.user_id = uid)
  select json_build_object(
    'points', coalesce((select sum(points) from a), 0) + (select pts from ar),
    'tests', (select count(*) from a), 'q', coalesce((select sum(total) from a), 0), 'c', coalesce((select sum(correct) from a), 0),
    'mastered', (select count(*) from item_progress where user_id = uid and item like 'v:%' and ok >= 2 and ok > bad),
    'seen', (select count(*) from item_progress where user_id = uid and item like 'v:%' and ok >= 1),
    'sections', coalesce((select json_object_agg(kind, json_build_object('pts', pts, 'tests', tests, 'q', q, 'c', c)) from sec where kind is not null), '{}'::json),
    'arena', (select row_to_json(ar) from ar),
    'gold', public.gold_user() = lower(p_username)
  ) into res;
  return res;
end $$;
revoke all on function public.profile_stats(text) from public, anon;
grant execute on function public.profile_stats(text) to authenticated;
