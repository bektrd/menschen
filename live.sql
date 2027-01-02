-- diePerspektive: jonli o'yin (Live battle) — xona, taklif, savollar, ball, chat.
-- activity.sql dan keyin ishga tushiring. Qayta ishga tushirsa ham xavfsiz.
-- Jadvallarga to'g'ridan-to'g'ri kirish yopiq, hamma ish funksiyalar orqali.
-- To'g'ri javoblar alohida ustunda saqlanadi va o'yinchilarga faqat savol vaqti tugagach ko'rsatiladi.
-- Ball: to'g'ri javob darhol berilsa 1000, vaqt o'tgan sari kamayib, oxirgi soniyada 500. Noto'g'ri — 0.
-- Xona egasi chiqib ketsa yoki 45 soniya javob bermasa, egalik keyingi o'yinchiga o'tadi — xona yopilmaydi.
-- Xona faqat egasi "Xonani yopish" ni bossa yoki hamma chiqib ketsa yopiladi.

create table if not exists public.live_rooms(
  id bigserial primary key,
  code text not null,
  host uuid not null references auth.users(id) on delete cascade,
  status text not null default 'lobby' check (status in ('lobby', 'playing', 'done', 'closed')),
  settings jsonb not null default '{}'::jsonb,
  questions jsonb,
  answers int[],
  q_index int not null default -1,
  q_start timestamptz,
  q_reveal timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists live_rooms_code_active on public.live_rooms(code) where status in ('lobby', 'playing', 'done');
create table if not exists public.live_players(
  room_id bigint not null references public.live_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  score int not null default 0,
  left_room boolean not null default false,
  joined_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  primary key (room_id, user_id)
);
create table if not exists public.live_answers(
  room_id bigint not null references public.live_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  q int not null, choice int not null, ms int not null, points int not null,
  primary key (room_id, user_id, q)
);
-- «Yashirin so'z» bellashuvi (2027-01-02): har urinish va uning rangi (2 — joyida, 1 — boshqa joyda, 0 — yo'q)
create table if not exists public.live_guesses(
  room_id bigint not null references public.live_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  q int not null, i int not null check (i between 1 and 6), guess text not null, m text not null,
  primary key (room_id, user_id, q, i)
);
alter table public.live_guesses enable row level security;
revoke all on public.live_guesses from anon, authenticated;
create table if not exists public.live_invites(
  id bigserial primary key,
  room_id bigint not null references public.live_rooms(id) on delete cascade,
  from_user uuid not null references auth.users(id) on delete cascade,
  to_user uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);
create index if not exists live_invites_to_idx on public.live_invites(to_user, created_at desc);
create table if not exists public.live_chat(
  id bigserial primary key,
  room_id bigint not null references public.live_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists live_chat_room_idx on public.live_chat(room_id, id);
alter table public.live_rooms enable row level security; alter table public.live_players enable row level security;
alter table public.live_answers enable row level security; alter table public.live_invites enable row level security; alter table public.live_chat enable row level security;
revoke all on public.live_rooms, public.live_players, public.live_answers, public.live_invites, public.live_chat from anon, authenticated;

-- faol xonani kod bo'yicha topish (6 soatdan eski xonalar hisobga olinmaydi)
create or replace function public._live_room(p_code text)
returns public.live_rooms language sql stable security definer set search_path = public as $$
  select * from live_rooms where code = btrim(p_code) and status in ('lobby', 'playing', 'done') and updated_at > now() - interval '6 hours' order by id desc limit 1;
$$;
create or replace function public._live_check_settings(s jsonb)
returns jsonb language plpgsql immutable as $$
declare n int := coalesce((s->>'n')::int, 10); tm int := coalesce((s->>'time')::int, 20); ty text := coalesce(s->>'type', 'mix'); tys jsonb; lv jsonb;
begin
  -- «Yashirin so'z» alohida o'yin: test bo'limlari bilan aralashmaydi (2027-01-02)
  if ty = 'wort' or coalesce(s->'types', '[]'::jsonb) @> '["wort"]'::jsonb then
    if n not in (1, 3, 5, 7) then n := 3; end if;
    if tm not in (60, 90, 120, 180) then tm := 120; end if;
    ty := 'wort';
  else
    if n not in (5, 10, 15, 20, 30) then n := 10; end if;
    if tm not in (5, 10, 15, 20, 30, 60) then tm := 20; end if;
  end if;
  if ty not in ('mix', 'vocab', 'grammar', 'artikel', 'wort') then ty := 'mix'; end if;
  -- bo'limlar: vocab / grammar / artikel. Lesen, Gaplar va Hören 2027-01-02 da olib tashlangan (Bekzodning qarori)
  tys := (select jsonb_agg(x order by x) from (select distinct v x from jsonb_array_elements_text(case when jsonb_typeof(s->'types') = 'array' then s->'types' else '[]'::jsonb end) v where v in ('vocab', 'grammar', 'artikel')) q);
  if ty = 'wort' then tys := '["wort"]'::jsonb; end if;
  if tys is null then tys := case ty when 'mix' then '["artikel","grammar","vocab"]'::jsonb else jsonb_build_array(ty) end; end if;
  ty := case when jsonb_array_length(tys) = 1 then tys->>0 else 'mix' end;
  -- darajalar: A1.1, A1.2, ...
  lv := (select jsonb_agg(x order by x) from (select distinct v x from jsonb_array_elements_text(case when jsonb_typeof(s->'lv') = 'array' then s->'lv' else '[]'::jsonb end) v where v ~ '^[ABC][12]\.[12]$') q);
  if lv is null then lv := '["A1.1"]'::jsonb; end if;
  return jsonb_build_object('type', ty, 'types', tys, 'lv', lv, 'n', n, 'time', tm,
    'units', coalesce((select jsonb_agg(x order by x) from (select distinct (v)::int x from jsonb_array_elements_text(coalesce(s->'units', '[]'::jsonb)) v where v ~ '^[0-9]{1,2}$') u where x between 1 and 40), '[]'::jsonb));
end $$;

create or replace function public.live_create(p_settings jsonb default '{}'::jsonb)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c text; rid bigint;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  update live_rooms set status = 'closed', updated_at = now() where host = me and status <> 'closed';
  update live_players set left_room = true where user_id = me;
  loop
    c := lpad((floor(random() * 900000) + 100000)::int::text, 6, '0');
    exit when not exists (select 1 from live_rooms where code = c and status <> 'closed');
  end loop;
  insert into live_rooms(code, host, settings) values (c, me, _live_check_settings(p_settings)) returning id into rid;
  insert into live_players(room_id, user_id) values (rid, me);
  return c;
end $$;

create or replace function public.live_join(p_code text)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  r := _live_room(p_code);
  if r.id is null then raise exception 'live_no_room'; end if;
  if exists (select 1 from live_players where room_id = r.id and user_id = me and not left_room) then return r.code; end if;
  if r.status <> 'lobby' then raise exception 'live_started'; end if;
  if (select count(*) from live_players where room_id = r.id and not left_room) >= 30 then raise exception 'live_full'; end if;
  update live_players set left_room = true where user_id = me and room_id <> r.id;
  insert into live_players(room_id, user_id) values (r.id, me)
    on conflict (room_id, user_id) do update set left_room = false, last_seen = now(), score = 0;
  update live_invites set status = 'accepted' where room_id = r.id and to_user = me and status = 'pending';
  update live_rooms set updated_at = now() where id = r.id;
  return r.code;
end $$;

create or replace function public.live_leave(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms := _live_room(p_code); nh uuid;
begin
  if r.id is null then return; end if;
  update live_players set left_room = true where room_id = r.id and user_id = me;
  if r.host = me then
    select user_id into nh from live_players where room_id = r.id and not left_room order by last_seen > now() - interval '20 seconds' desc, joined_at limit 1;
    if nh is null then update live_rooms set status = 'closed', updated_at = now() where id = r.id;
    else update live_rooms set host = nh, updated_at = now() where id = r.id; end if;
  elsif not exists (select 1 from live_players where room_id = r.id and not left_room) then
    update live_rooms set status = 'closed', updated_at = now() where id = r.id;
  end if;
end $$;

-- faqat egasi xonani hamma uchun yopadi
create or replace function public.live_close(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare r live_rooms := _live_room(p_code);
begin
  if r.id is null then return; end if;
  if r.host <> auth.uid() then raise exception 'live_not_host'; end if;
  update live_rooms set status = 'closed', updated_at = now() where id = r.id;
end $$;

-- hozir saytda nechta odam bor (oxirgi 3 daqiqada faol)
create or replace function public.live_online_count()
returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from profiles where last_active > now() - interval '3 minutes' and not blocked;
$$;

create or replace function public.live_settings(p_code text, p_settings jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare r live_rooms := _live_room(p_code);
begin
  if r.id is null then raise exception 'live_no_room'; end if;
  if r.host <> auth.uid() then raise exception 'live_not_host'; end if;
  if r.status <> 'lobby' then raise exception 'live_started'; end if;
  update live_rooms set settings = _live_check_settings(p_settings), updated_at = now() where id = r.id;
end $$;

-- boshlovchi savollarni yuboradi: p_questions (javobsiz), p_answers (to'g'ri variant indekslari, 0 dan)
create or replace function public.live_start(p_code text, p_questions jsonb, p_answers int[])
returns void language plpgsql security definer set search_path = public as $$
declare r live_rooms := _live_room(p_code); n int := coalesce(jsonb_array_length(p_questions), 0);
begin
  if r.id is null then raise exception 'live_no_room'; end if;
  if r.host <> auth.uid() then raise exception 'live_not_host'; end if;
  if r.status not in ('lobby', 'done') then raise exception 'live_started'; end if;
  if (select count(*) from live_players where room_id = r.id and not left_room) < 2 then raise exception 'live_need2'; end if;
  if n < 1 or n > 30 or coalesce(array_length(p_answers, 1), 0) <> n then raise exception 'live_bad_questions'; end if;
  if r.settings->>'type' = 'wort' and exists (select 1 from jsonb_array_elements(p_questions) q where q->>'k' is distinct from 'w' or coalesce(q->>'w', '') !~ '^[a-zäöüß]{5}$') then raise exception 'live_bad_questions'; end if;
  delete from live_answers where room_id = r.id;
  delete from live_guesses where room_id = r.id;
  update live_players set score = 0 where room_id = r.id;
  update live_rooms set status = 'playing', questions = p_questions, answers = p_answers, q_index = 0,
    q_start = now() + interval '4 seconds', q_reveal = null, updated_at = now() where id = r.id;
end $$;

-- o'yin tugagach boshlovchi xonani yana lobbiga qaytaradi
create or replace function public.live_restart(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare r live_rooms := _live_room(p_code);
begin
  if r.id is null then raise exception 'live_no_room'; end if;
  if r.host <> auth.uid() then raise exception 'live_not_host'; end if;
  update live_rooms set status = 'lobby', questions = null, answers = null, q_index = -1, q_start = null, q_reveal = null, updated_at = now() where id = r.id;
end $$;

create or replace function public.live_answer(p_code text, p_q int, p_choice int)
returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms := _live_room(p_code); tm int; el numeric; ok boolean; pts int;
begin
  if r.id is null or r.status <> 'playing' then raise exception 'live_no_room'; end if;
  if not exists (select 1 from live_players where room_id = r.id and user_id = me and not left_room) then raise exception 'live_not_in_room'; end if;
  if p_q <> r.q_index or r.q_reveal is not null then raise exception 'live_too_late'; end if;
  if r.questions->p_q->>'k' = 'w' then raise exception 'live_bad_questions'; end if;   -- yashirin so'zga live_guess
  tm := (r.settings->>'time')::int; el := extract(epoch from now() - r.q_start);
  if el < 0 then raise exception 'live_too_early'; end if;
  if el > tm + 0.5 then raise exception 'live_too_late'; end if;
  ok := r.answers[p_q + 1] = p_choice;
  pts := case when ok then greatest(500, round(1000 - 500 * least(el, tm) / tm))::int else 0 end;
  insert into live_answers(room_id, user_id, q, choice, ms, points) values (r.id, me, p_q, p_choice, round(el * 1000)::int, pts)
    on conflict do nothing;
  if not found then raise exception 'live_answered'; end if;
  update live_players set score = score + pts, last_seen = now() where room_id = r.id and user_id = me;
  return json_build_object('ok', ok, 'points', pts);
end $$;

-- «Yashirin so'z»: harflarni server tekshiradi, so'zning o'zi o'yinchilarga raund tugagach boradi.
-- Ball: topganga 400 + qolgan har urinishga 60 + tezlikka 300 gacha (400–1000), topilmasa 0.
create or replace function public._wort_mark(g text, a text) returns text language plpgsql immutable as $$
declare r text[] := array['0', '0', '0', '0', '0']; u boolean[] := array[false, false, false, false, false];
begin
  for i in 1..5 loop if substr(g, i, 1) = substr(a, i, 1) then r[i] := '2'; u[i] := true; end if; end loop;
  for i in 1..5 loop
    if r[i] = '0' then for j in 1..5 loop if not u[j] and substr(g, i, 1) = substr(a, j, 1) then r[i] := '1'; u[j] := true; exit; end if; end loop; end if;
  end loop;
  return array_to_string(r, '');
end $$;
create or replace function public.live_guess(p_code text, p_q int, p_guess text)
returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms := _live_room(p_code); tm int; el numeric; a text; k int; mk text; won boolean; pts int;
begin
  if r.id is null or r.status <> 'playing' then raise exception 'live_no_room'; end if;
  perform 1 from live_players where room_id = r.id and user_id = me and not left_room for update;   -- ikki marta bosilsa navbat bilan
  if not found then raise exception 'live_not_in_room'; end if;
  if p_q <> r.q_index or r.q_reveal is not null then raise exception 'live_too_late'; end if;
  a := r.questions->p_q->>'w';
  if a is null or coalesce(p_guess, '') !~ '^[a-zäöüß]{5}$' then raise exception 'live_bad_questions'; end if;
  tm := (r.settings->>'time')::int; el := extract(epoch from now() - r.q_start);
  if el < 0 then raise exception 'live_too_early'; end if;
  if el > tm + 0.5 then raise exception 'live_too_late'; end if;
  if exists (select 1 from live_answers where room_id = r.id and user_id = me and q = p_q) then raise exception 'live_answered'; end if;
  select count(*) + 1 into k from live_guesses where room_id = r.id and user_id = me and q = p_q;
  mk := _wort_mark(p_guess, a); won := mk = '22222';
  insert into live_guesses(room_id, user_id, q, i, guess, m) values (r.id, me, p_q, k, p_guess, mk);
  if won or k >= 6 then
    pts := case when won then 400 + (6 - k) * 60 + round(300 * greatest(0, 1 - el / tm))::int else 0 end;
    insert into live_answers(room_id, user_id, q, choice, ms, points) values (r.id, me, p_q, case when won then r.answers[p_q + 1] else -1 end, round(el * 1000)::int, pts);
    update live_players set score = score + pts, last_seen = now() where room_id = r.id and user_id = me;
  else update live_players set last_seen = now() where room_id = r.id and user_id = me; end if;
  return json_build_object('m', mk, 'k', k, 'won', won, 'points', pts);
end $$;

-- xona holati: o'yin bosqichlarini ham shu yerda oldinga suradi (vaqt tugasa yoki hamma javob bersa)
create or replace function public.live_state(p_code text, p_chat_after bigint default 0)
returns json language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms; tm int; n int; act int; ans int; cur jsonb; rev int; myc int; myp int; wt boolean;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  select * into r from live_rooms where id = (_live_room(p_code)).id for update;
  if r.id is null then return json_build_object('status', 'closed'); end if;
  if not exists (select 1 from live_players where room_id = r.id and user_id = me and not left_room) then raise exception 'live_not_in_room'; end if;
  update live_players set last_seen = now() where room_id = r.id and user_id = me;
  update profiles set last_active = now() where id = me;
  -- egasi 45 soniyadan beri yo'q bo'lsa, egalik faol o'yinchiga o'tadi (o'yin to'xtab qolmasin)
  if not exists (select 1 from live_players where room_id = r.id and user_id = r.host and not left_room and last_seen > now() - interval '45 seconds') then
    update live_rooms set host = (select user_id from live_players where room_id = r.id and not left_room order by last_seen desc limit 1), updated_at = now()
      where id = r.id returning host into r.host;
  end if;
  wt := r.questions->0->>'k' = 'w';   -- «Yashirin so'z»
  tm := coalesce((r.settings->>'time')::int, 20); n := coalesce(jsonb_array_length(r.questions), 0);
  if r.status = 'playing' then
    select count(*) into act from live_players where room_id = r.id and not left_room and last_seen > now() - interval '20 seconds';
    select count(*) into ans from live_answers a join live_players p on p.room_id = a.room_id and p.user_id = a.user_id and not p.left_room where a.room_id = r.id and a.q = r.q_index;
    if r.q_reveal is null and (now() >= r.q_start + make_interval(secs => tm) or (now() >= r.q_start and ans >= greatest(act, 1))) then
      r.q_reveal := least(now(), r.q_start + make_interval(secs => tm));
      update live_rooms set q_reveal = r.q_reveal, updated_at = now() where id = r.id;
    elsif r.q_reveal is not null and now() >= r.q_reveal + make_interval(secs => case when wt then 8 else 5 end) then
      if r.q_index + 1 < n then
        r.q_index := r.q_index + 1; r.q_start := now() + interval '1 second'; r.q_reveal := null;
        update live_rooms set q_index = r.q_index, q_start = r.q_start, q_reveal = null, updated_at = now() where id = r.id;
      else
        r.status := 'done'; update live_rooms set status = 'done', updated_at = now() where id = r.id;
      end if;
    end if;
  end if;
  if r.status = 'playing' and now() >= r.q_start then cur := (r.questions -> r.q_index) - 'w'; end if;   -- w: yashirin so'z, javob faqat 'correct' (so'z id si) bilan boradi
  if r.status = 'playing' and r.q_reveal is not null then rev := r.answers[r.q_index + 1]; end if;
  select choice, points into myc, myp from live_answers where room_id = r.id and user_id = me and q = r.q_index;
  return json_build_object(
    'id', r.id, 'code', r.code, 'status', r.status, 'settings', r.settings, 'is_host', r.host = me,
    'host', (select username from profiles where id = r.host),
    'online_n', (select count(*) from profiles p where p.last_active > now() - interval '3 minutes' and not p.blocked),
    'now', now(), 'q_index', r.q_index, 'n', n, 'q_start', r.q_start, 'q_reveal', r.q_reveal,
    'question', cur, 'correct', rev, 'my_choice', myc,
    'my_g', case when wt then (select coalesce(json_agg(json_build_array(g.guess, g.m) order by g.i), '[]'::json) from live_guesses g where g.room_id = r.id and g.user_id = me and g.q = r.q_index) end,
    'words', case when wt and r.status = 'done' then to_json(r.answers) end, 'my_points', case when r.q_reveal is not null or r.status <> 'playing' then myp end,
    'players', (select coalesce(json_agg(json_build_object('name', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color, 'score', lp.score, 'host', lp.user_id = r.host,
        'me', lp.user_id = me, 'answered', exists (select 1 from live_answers a where a.room_id = r.id and a.user_id = lp.user_id and a.q = r.q_index),
        'last', case when r.q_reveal is not null or r.status = 'done' then (select a.points from live_answers a where a.room_id = r.id and a.user_id = lp.user_id and a.q = r.q_index) end,
        'g', case when wt then (select json_agg(g.m order by g.i) from live_guesses g where g.room_id = r.id and g.user_id = lp.user_id and g.q = r.q_index) end,
        'online', lp.last_seen > now() - interval '20 seconds') order by lp.score desc, lp.joined_at), '[]'::json)
      from live_players lp join profiles p on p.id = lp.user_id where lp.room_id = r.id and not lp.left_room),
    'chat', (select coalesce(json_agg(json_build_object('id', c.id, 'name', p.username, 'body', c.body, 'at', c.created_at, 'me', c.user_id = me) order by c.id), '[]'::json)
      from (select * from live_chat where room_id = r.id and id > coalesce(p_chat_after, 0) order by id desc limit 60) c join profiles p on p.id = c.user_id),
    'online', case when r.status = 'lobby' then (select coalesce(json_agg(json_build_object('name', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color) order by p.last_active desc), '[]'::json)
      from (select * from profiles p where p.last_active > now() - interval '3 minutes' and not p.blocked and p.id <> me
            and not exists (select 1 from live_players lp where lp.room_id = r.id and lp.user_id = p.id and not lp.left_room) order by p.last_active desc limit 30) p) end
  );
end $$;

create or replace function public.live_invite(p_code text, p_username text)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms := _live_room(p_code); u uuid;
begin
  if r.id is null or r.status <> 'lobby' then raise exception 'live_no_room'; end if;
  if not exists (select 1 from live_players where room_id = r.id and user_id = me and not left_room) then raise exception 'live_not_in_room'; end if;
  select id into u from profiles where username = lower(btrim(p_username)) and not blocked;
  if u is null or u = me then raise exception 'user_not_found'; end if;
  if (select count(*) from live_invites where from_user = me and created_at > now() - interval '1 minute') >= 20 then raise exception 'msg_rate'; end if;
  delete from live_invites where room_id = r.id and to_user = u and status = 'pending';
  insert into live_invites(room_id, from_user, to_user) values (r.id, me, u);
end $$;

-- menga kelgan takliflar (2 daqiqa ichida, xona hali lobbida bo'lsa)
create or replace function public.live_my_invites()
returns table(id bigint, code text, from_name text, settings jsonb, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select i.id, r.code, p.username, r.settings, i.created_at from live_invites i join live_rooms r on r.id = i.room_id join profiles p on p.id = i.from_user
  where i.to_user = auth.uid() and i.status = 'pending' and i.created_at > now() - interval '2 minutes' and r.status = 'lobby'
  order by i.created_at desc limit 5;
$$;

create or replace function public.live_respond(p_id bigint, p_accept boolean)
returns text language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c text;
begin
  select r.code into c from live_invites i join live_rooms r on r.id = i.room_id where i.id = p_id and i.to_user = me and i.status = 'pending';
  if c is null then raise exception 'live_no_room'; end if;
  if not p_accept then update live_invites set status = 'declined' where id = p_id; return null; end if;
  return public.live_join(c);
end $$;

create or replace function public.live_chat_send(p_code text, p_body text)
returns void language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r live_rooms := _live_room(p_code); b text := btrim(coalesce(p_body, ''));
begin
  if r.id is null then raise exception 'live_no_room'; end if;
  if not exists (select 1 from live_players where room_id = r.id and user_id = me and not left_room) then raise exception 'live_not_in_room'; end if;
  if b = '' then raise exception 'msg_empty'; end if;
  if char_length(b) > 500 then raise exception 'msg_long'; end if;
  if (select count(*) from live_chat where user_id = me and created_at > now() - interval '10 seconds') >= 8 then raise exception 'msg_rate'; end if;
  insert into live_chat(room_id, user_id, body) values (r.id, me, b);
end $$;

revoke all on function public.live_guess(text, int, text) from public, anon;
grant execute on function public.live_guess(text, int, text) to authenticated;
revoke all on function public._live_room(text), public._live_check_settings(jsonb), public._wort_mark(text, text) from public, anon, authenticated;
revoke all on function public.live_close(text), public.live_online_count() from public, anon;
grant execute on function public.live_close(text), public.live_online_count() to authenticated;
revoke all on function public.live_create(jsonb), public.live_join(text), public.live_leave(text), public.live_settings(text, jsonb), public.live_start(text, jsonb, int[]),
  public.live_restart(text), public.live_answer(text, int, int), public.live_state(text, bigint), public.live_invite(text, text), public.live_my_invites(),
  public.live_respond(bigint, boolean), public.live_chat_send(text, text) from public, anon;
grant execute on function public.live_create(jsonb), public.live_join(text), public.live_leave(text), public.live_settings(text, jsonb), public.live_start(text, jsonb, int[]),
  public.live_restart(text), public.live_answer(text, int, int), public.live_state(text, bigint), public.live_invite(text, text), public.live_my_invites(),
  public.live_respond(bigint, boolean), public.live_chat_send(text, text) to authenticated;
