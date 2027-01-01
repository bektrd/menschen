-- diePerspektive — telc mock (B1), 2026-12-30. levels.sql va rol.sql dan keyin ishga tushiriladi. Qayta ishga tushirish xavfsiz.
-- Test matni, javoblar va audio kaliti FAQAT bazada (mocks jadvali) turadi: repo ochiq, bu yerga test yozilmaydi.
-- Qoidalar (Bekzod): kodni Bosh va Maxsus admin yaratadi; 1 kod = 1 odam = o'zi tanlagan 1 ta variant; variantni istagancha qayta ishlaydi;
-- Schreiben va Sprechen AI bilan 1 marta baholanadi; sahifadan chiqsa ham vaqt ketaveradi, qaytib davom ettiradi.
-- Vaqt ham, ball ham serverda hisoblanadi. Javoblar kaliti bo'lim topshirilgandan keyingina brauzerga boradi.

create table if not exists public.mocks (
  id int primary key check (id between 1 and 99),   -- variant raqami
  level text not null default 'B1',
  active boolean not null default false,
  content jsonb not null,                            -- {lesen, hoeren, schreiben, sprechen}
  answers jsonb not null,                            -- {lesen:{"1":"b"…}, hoeren:{"41":"r"…}, script:{…}}
  audio jsonb,                                       -- {u: fayl, k: AES kaliti, iv, dur}
  updated timestamptz not null default now()
);
create table if not exists public.mock_codes (
  id bigserial primary key,
  code text not null unique,                         -- 8 belgi, chiziqchasiz
  note text,
  created_by uuid references auth.users(id) on delete set null,
  created timestamptz not null default now(),
  used_by uuid references auth.users(id) on delete set null,
  used_at timestamptz,
  mock_id int references public.mocks(id),           -- user tanlagan variant
  picked_at timestamptz,
  revoked_at timestamptz
);
create index if not exists mock_codes_user_idx on public.mock_codes(used_by) where used_by is not null;
create unique index if not exists mock_codes_one_idx on public.mock_codes(used_by, mock_id) where mock_id is not null and revoked_at is null;
create table if not exists public.mock_parts (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  mock_id int not null references public.mocks(id),
  part text not null check (part in ('lesen', 'hoeren', 'schreiben', 'sprechen')),
  n int not null default 1,                          -- nechanchi urinish
  started timestamptz not null default now(),
  deadline timestamptz not null,
  finished timestamptz,
  answers jsonb not null default '{}',
  score numeric(5,1),
  max numeric(5,1) not null,
  status text not null default 'run' check (status in ('run', 'saved', 'pending', 'done', 'error', 'empty')),
  claimed_at timestamptz,
  detail jsonb,                                      -- AI xulosasi
  err text,
  lives int not null default 0,                      -- Sprechen: nechta jonli ulanish ochilgan
  unique (user_id, mock_id, part, n)
);
create index if not exists mock_parts_open_idx on public.mock_parts(user_id) where finished is null;
create table if not exists public.mock_tries (user_id uuid not null references auth.users(id) on delete cascade, at timestamptz not null default now());
create index if not exists mock_tries_idx on public.mock_tries(user_id, at);

alter table public.mocks enable row level security;
alter table public.mock_codes enable row level security;
alter table public.mock_parts enable row level security;
alter table public.mock_tries enable row level security;
revoke all on public.mocks, public.mock_codes, public.mock_parts, public.mock_tries from anon, authenticated;
grant select, insert, update on public.mocks to service_role;   -- yangi variant ichki funksiya orqali yoziladi (CLAUDE.md, «telc mock»)
insert into public.site_settings(key, value) values ('mock_total', '10') on conflict (key) do nothing;

-- ---------- ichki funksiyalar ----------
create or replace function public._mock_ok(p_uid uuid, p_mock int) returns boolean
language sql stable security definer set search_path = public as $$
  select not exists (select 1 from profiles where id = p_uid and blocked)
    and (public._lvl(p_uid) >= 2 or exists (select 1 from mock_codes c join mocks m on m.id = c.mock_id
      where c.used_by = p_uid and c.mock_id = p_mock and c.revoked_at is null and m.active))
$$;

create or replace function public._mock_max(p_part text) returns numeric
language sql immutable as $$ select case p_part when 'lesen' then 105 when 'hoeren' then 75 when 'schreiben' then 45 else 75 end::numeric $$;

-- telc ballari: 1–10 → 5, 11–20 → 2,5, 21–40 → 1,5, 41–45 → 5, 46–55 → 2,5, 56–60 → 5
create or replace function public._mock_score(p_mock int, p_part text, p_ans jsonb) returns numeric
language sql stable security definer set search_path = public as $$
  select coalesce(sum(case when p_ans->>e.k = e.v then case when e.k::int <= 10 then 5 when e.k::int <= 20 then 2.5 when e.k::int <= 40 then 1.5
    when e.k::int <= 45 then 5 when e.k::int <= 55 then 2.5 else 5 end else 0 end), 0)
  from mocks m, jsonb_each_text(m.answers->p_part) as e(k, v) where m.id = p_mock
$$;

create or replace function public._mock_clean(p_part text, p_ans jsonb) returns jsonb
language sql immutable set search_path = public as $$
  select case
    when p_part in ('lesen', 'hoeren') then coalesce((select jsonb_object_agg(e.k, e.v) from jsonb_each_text(p_ans) as e(k, v) where e.k ~ '^[0-9]{1,2}$' and e.v ~ '^[a-oxr]$'), '{}'::jsonb)
    when p_part = 'schreiben' then jsonb_build_object('text', left(coalesce(p_ans->>'text', ''), 5000))
    else jsonb_build_object('step', left(coalesce(p_ans->>'step', '0'), 4), 'at', left(coalesce(p_ans->>'at', '0'), 16), 'note', left(coalesce(p_ans->>'note', ''), 3000), 'log', case when jsonb_typeof(p_ans->'log') = 'array' and length((p_ans->'log')::text) < 60000 then p_ans->'log' else '[]'::jsonb end)
  end
$$;

create or replace function public._mock_row(p public.mock_parts) returns jsonb
language sql stable set search_path = public as $$
  select jsonb_build_object('id', p.id, 'mock', p.mock_id, 'part', p.part, 'n', p.n, 'started', p.started, 'finished', p.finished,
    'left', case when p.finished is null then greatest(0, round(extract(epoch from p.deadline - now())::numeric, 1)) end,
    'score', p.score, 'max', p.max, 'status', case when p.status = 'pending' and p.claimed_at < now() - interval '6 minutes' then 'error' else p.status end)
$$;

-- bo'limni yopish: vaqt tugagan bo'lsa oxirgi saqlangan javoblar bilan
create or replace function public._mock_close(p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare r mock_parts;
begin
  select * into r from mock_parts where id = p_id and finished is null for update;
  if r.id is null then return; end if;
  if r.part in ('lesen', 'hoeren') then
    update mock_parts set finished = least(now(), deadline), status = 'done', score = public._mock_score(r.mock_id, r.part, r.answers) where id = r.id;
  else
    update mock_parts set finished = least(now(), deadline),
      status = case when (r.part = 'schreiben' and btrim(coalesce(r.answers->>'text', '')) = '') or (r.part = 'sprechen' and jsonb_array_length(coalesce(r.answers->'log', '[]')) = 0) then 'empty' else 'saved' end,
      score = null
    where id = r.id;
  end if;
end $$;

create or replace function public._mock_sweep(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare x bigint;
begin
  for x in select id from mock_parts where user_id = p_uid and finished is null and deadline < now() - interval '5 seconds' loop perform public._mock_close(x); end loop;
end $$;

-- davom etayotgan bo'lim: savollar (javobsiz), saqlangan javoblar, qolgan vaqt
create or replace function public._mock_state(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select public._mock_row(p) || jsonb_build_object('el', round(extract(epoch from now() - p.started)::numeric, 1), 'answers', p.answers, 'content', m.content->p.part, 'level', m.level,
    'dur', case when p.part = 'hoeren' then (m.audio->>'dur')::numeric end)
  from mock_parts p join mocks m on m.id = p.mock_id where p.id = p_id
$$;

create or replace function public._mock_result(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select public._mock_row(p) || jsonb_build_object('answers', p.answers, 'content', m.content->p.part, 'level', m.level, 'detail', p.detail,
    'key', m.answers->p.part, 'script', case when p.part = 'hoeren' then m.answers->'script' end, 'kw', m.answers->'kw'->p.part)
  from mock_parts p join mocks m on m.id = p.mock_id where p.id = p_id
$$;
revoke all on function public._mock_ok(uuid, int), public._mock_max(text), public._mock_score(int, text, jsonb), public._mock_clean(text, jsonb), public._mock_row(public.mock_parts),
  public._mock_close(bigint), public._mock_sweep(uuid), public._mock_state(bigint), public._mock_result(bigint) from public, anon, authenticated;

-- ---------- foydalanuvchi ----------
create or replace function public.mock_home() returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); lv int; w mock_codes;
begin
  if me is null then raise exception 'auth'; end if;
  lv := public._lvl(me); perform public._mock_sweep(me);
  select * into w from mock_codes where used_by = me and mock_id is null and revoked_at is null order by used_at limit 1;
  return jsonb_build_object('lvl', lv,
    'total', greatest(coalesce((select nullif(value, '')::int from site_settings where key = 'mock_total'), 10), (select count(*) from mocks where active)::int),
    'mocks', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'level', m.level, 'active', m.active, 'open', public._mock_ok(me, m.id),
      'hmin', ceil((m.audio->>'dur')::numeric / 60 + 1)) order by m.id), '[]') from mocks m where m.active or lv >= 2),
    'pick', case when w.id is not null then jsonb_build_object('left', greatest(0, ceil(10 - extract(epoch from now() - w.used_at)))) end,
    'parts', (select coalesce(jsonb_agg(public._mock_row(p) order by p.id), '[]') from mock_parts p where p.user_id = me));
end $$;

-- kodni kiritish. 1 soatda 10 ta xato urinishdan keyin to'xtaydi
create or replace function public.mock_redeem(p_code text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); k text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')); c mock_codes;
begin
  if me is null then raise exception 'auth'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  delete from mock_tries where at < now() - interval '1 day';
  if (select count(*) from mock_tries where user_id = me and at > now() - interval '1 hour') >= 10 then return jsonb_build_object('err', 'rate'); end if;
  select * into c from mock_codes where code = k for update;
  if c.id is null or c.revoked_at is not null then insert into mock_tries(user_id) values (me); return jsonb_build_object('err', 'bad'); end if;
  if c.used_at is not null then
    if c.used_by = me then return jsonb_build_object('ok', true, 'mine', true); end if;
    insert into mock_tries(user_id) values (me); return jsonb_build_object('err', 'used');
  end if;
  if (select count(*) from mocks m where m.active and not exists (select 1 from mock_codes x where x.used_by = me and x.mock_id = m.id and x.revoked_at is null))
     <= (select count(*) from mock_codes x where x.used_by = me and x.mock_id is null and x.revoked_at is null) then return jsonb_build_object('err', 'none'); end if;
  update mock_codes set used_by = me, used_at = now() where id = c.id;
  return jsonb_build_object('ok', true);
end $$;

-- variantni tanlash (qoidalar oynasi 10 soniya turadi, server ham tekshiradi)
create or replace function public.mock_pick(p_mock int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); c mock_codes;
begin
  if me is null then raise exception 'auth'; end if;
  select * into c from mock_codes where used_by = me and mock_id is null and revoked_at is null order by used_at limit 1 for update;
  if c.id is null then return jsonb_build_object('err', 'nocode'); end if;
  if now() < c.used_at + interval '9 seconds' then return jsonb_build_object('err', 'wait'); end if;
  if not exists (select 1 from mocks where id = p_mock and active) then return jsonb_build_object('err', 'soon'); end if;
  if exists (select 1 from mock_codes where used_by = me and mock_id = p_mock and revoked_at is null) then return jsonb_build_object('err', 'have'); end if;
  update mock_codes set mock_id = p_mock, picked_at = now() where id = c.id;
  return jsonb_build_object('ok', true);
end $$;

-- Hören audiosi: fayl shifrlangan, kaliti faqat varianti ochiq odamga
create or replace function public.mock_audio(p_mock int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null or not public._mock_ok(auth.uid(), p_mock) then raise exception 'mock_denied'; end if;
  return (select audio from mocks where id = p_mock);
end $$;

create or replace function public.mock_start(p_mock int, p_part text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts; k int; secs int; a jsonb; pid bigint;
begin
  if me is null or not public._mock_ok(me, p_mock) then raise exception 'mock_denied'; end if;
  if p_part not in ('lesen', 'hoeren', 'schreiben', 'sprechen') then raise exception 'part'; end if;
  perform pg_advisory_xact_lock(hashtext('mock' || me::text)); perform public._mock_sweep(me);
  select * into r from mock_parts where user_id = me and finished is null order by id desc limit 1;
  if r.id is not null then
    if r.mock_id = p_mock and r.part = p_part then return public._mock_state(r.id); end if;
    return jsonb_build_object('err', 'busy', 'row', public._mock_row(r));
  end if;
  if (select content->p_part from mocks where id = p_mock) is null then return jsonb_build_object('err', 'soon'); end if;
  -- hech narsa yozilmagan yoki gapirilmagan urinish imkoniyatni kuydirmaydi
  delete from mock_parts where user_id = me and mock_id = p_mock and part = p_part and p_part in ('schreiben', 'sprechen') and status = 'empty';
  select coalesce(max(n), 0) + 1 into k from mock_parts where user_id = me and mock_id = p_mock and part = p_part;
  if k > 1 and p_part in ('schreiben', 'sprechen') then return jsonb_build_object('err', 'once'); end if;
  select audio into a from mocks where id = p_mock;
  secs := case p_part when 'lesen' then 5400 when 'hoeren' then ceil(coalesce((a->>'dur')::numeric, 1500))::int + 60 when 'schreiben' then 1800 else 3000 end;
  insert into mock_parts(user_id, mock_id, part, n, deadline, max) values (me, p_mock, p_part, k, now() + make_interval(secs => secs), public._mock_max(p_part)) returning id into pid;
  return public._mock_state(pid);
end $$;

create or replace function public.mock_open(p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts;
begin
  if me is null then raise exception 'auth'; end if;
  perform public._mock_sweep(me);
  select * into r from mock_parts where id = p_id;
  if r.id is null or (r.user_id <> me and public._lvl(me) < 2) then raise exception 'not_found'; end if;
  if r.user_id = me and not public._mock_ok(me, r.mock_id) then raise exception 'mock_denied'; end if;
  if r.finished is not null then return public._mock_result(r.id); end if;
  if r.user_id <> me then return public._mock_row(r); end if;
  return public._mock_state(r.id);
end $$;

create or replace function public.mock_save(p_id bigint, p_ans jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts;
begin
  select * into r from mock_parts where id = p_id and user_id = me for update;
  if r.id is null then raise exception 'not_found'; end if;
  if r.finished is not null then return jsonb_build_object('err', 'done'); end if;
  if now() > r.deadline + interval '4 seconds' then perform public._mock_close(r.id); return jsonb_build_object('err', 'time'); end if;
  if pg_column_size(p_ans) > 70000 then raise exception 'too_big'; end if;
  update mock_parts set answers = public._mock_clean(r.part, r.answers || coalesce(p_ans, '{}'::jsonb)) where id = r.id;
  return jsonb_build_object('ok', true, 'left', greatest(0, round(extract(epoch from r.deadline - now())::numeric, 1)));
end $$;

create or replace function public.mock_finish(p_id bigint, p_ans jsonb default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid();
begin
  if not exists (select 1 from mock_parts where id = p_id and user_id = me) then raise exception 'not_found'; end if;
  if p_ans is not null then perform public.mock_save(p_id, p_ans); end if;
  perform public._mock_close(p_id);
  return public._mock_result(p_id);
end $$;

-- ---------- AI (Edge Function mock-ai) ----------
-- tekshiruvni boshlash: foydalanuvchi tokeni bilan. 1 marta: tayyor bo'lsa qayta tekshirilmaydi
create or replace function public.mock_ai_claim(p_id bigint, p_part text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts; m mocks;
begin
  if me is null then raise exception 'auth'; end if;
  select * into r from mock_parts where id = p_id and user_id = me and part = p_part for update;
  if r.id is null then raise exception 'not_found'; end if;
  if r.finished is null then raise exception 'running'; end if;
  if r.status = 'done' or r.status = 'empty' then return jsonb_build_object('status', r.status, 'score', r.score, 'detail', r.detail); end if;
  if r.status = 'pending' and r.claimed_at > now() - interval '3 minutes' then raise exception 'busy'; end if;
  select * into m from mocks where id = r.mock_id;
  update mock_parts set status = 'pending', claimed_at = now(), err = null where id = r.id;
  return jsonb_build_object('status', 'claimed', 'level', m.level, 'task', m.content->r.part, 'answers', r.answers);
end $$;

-- jonli suhbat (Sprechen): vaqtinchalik kalit berishdan oldin. Bir urinishda ko'pi bilan 12 ta ulanish (3 ta Teil + internet uzilishlari)
create or replace function public.mock_live_ok(p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts;
begin
  select * into r from mock_parts where id = p_id and user_id = me and part = 'sprechen' for update;
  if r.id is null then raise exception 'not_found'; end if;
  if r.finished is not null or now() > r.deadline then raise exception 'time'; end if;
  if r.lives >= 12 then raise exception 'lives'; end if;
  update mock_parts set lives = lives + 1 where id = r.id;
  return (select jsonb_build_object('level', m.level, 'task', m.content->'sprechen', 'extra', m.answers->'sprechen', 'left', extract(epoch from r.deadline - now())) from mocks m where m.id = r.mock_id);
end $$;

create or replace function public.mock_ai_finish(p_id bigint, p_ok boolean, p_score numeric, p_detail jsonb, p_err text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_ok then update mock_parts set status = 'done', score = least(greatest(p_score, 0), max), detail = p_detail, err = null where id = p_id;
  else update mock_parts set status = 'error', err = left(p_err, 300) where id = p_id; end if;
end $$;

-- ---------- Bosh va Maxsus admin ----------
create or replace function public.mock_code_new(p_note text default null) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare me uuid := auth.uid(); abc text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; k text; b bytea; i int; c mock_codes;
begin
  if public._lvl(me) < 2 then raise exception 'forbidden'; end if;
  if (select count(*) from mock_codes where created_by = me and created > now() - interval '1 hour') >= 100 then raise exception 'rate'; end if;
  loop
    k := ''; b := gen_random_bytes(16);
    for i in 0..15 loop exit when length(k) = 8; if get_byte(b, i) < 248 then k := k || substr(abc, get_byte(b, i) % 31 + 1, 1); end if; end loop;
    continue when length(k) < 8;
    insert into mock_codes(code, note, created_by) values (k, nullif(left(btrim(coalesce(p_note, '')), 60), ''), me) on conflict (code) do nothing returning * into c;
    exit when c.id is not null;
  end loop;
  return jsonb_build_object('id', c.id, 'code', c.code);
end $$;

create or replace function public.mock_codes_list(p_f text default 'all', p_off int default 0) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public._lvl(auth.uid()) < 2 then raise exception 'forbidden'; end if;
  return (with x as (
      select c.*, u.username un, b.username bn from mock_codes c left join profiles u on u.id = c.used_by left join profiles b on b.id = c.created_by
      where case p_f when 'free' then c.used_at is null and c.revoked_at is null when 'used' then c.used_at is not null and c.revoked_at is null when 'off' then c.revoked_at is not null else true end)
    select jsonb_build_object(
      'n', jsonb_build_object('all', (select count(*) from mock_codes), 'free', (select count(*) from mock_codes where used_at is null and revoked_at is null),
        'used', (select count(*) from mock_codes where used_at is not null and revoked_at is null), 'off', (select count(*) from mock_codes where revoked_at is not null)),
      'cnt', (select count(*) from x),
      'rows', (select coalesce(jsonb_agg(jsonb_build_object('id', y.id, 'code', y.code, 'note', y.note, 'by', y.bn, 'created', y.created, 'user', y.un, 'used_at', y.used_at, 'mock', y.mock_id, 'off', y.revoked_at is not null,
          'parts', (select coalesce(jsonb_agg(public._mock_row(p) order by p.id), '[]') from mock_parts p where p.user_id = y.used_by and p.mock_id = y.mock_id)) order by y.id desc), '[]')
        from (select * from x order by id desc limit 20 offset greatest(p_off, 0)) y)));
end $$;

create or replace function public.mock_code_revoke(p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public._lvl(auth.uid()) < 2 then raise exception 'forbidden'; end if;
  update mock_codes set revoked_at = now() where id = p_id and revoked_at is null;
end $$;

-- mikrofon yoki internet aybi bilan yo'qolgan imkoniyatni qaytarish (Schreiben / Sprechen)
create or replace function public.mock_reset(p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public._lvl(auth.uid()) < 2 then raise exception 'forbidden'; end if;
  delete from mock_parts where id = p_id and part in ('schreiben', 'sprechen');
end $$;

revoke all on function public.mock_home(), public.mock_redeem(text), public.mock_pick(int), public.mock_audio(int), public.mock_start(int, text), public.mock_open(bigint), public.mock_save(bigint, jsonb),
  public.mock_finish(bigint, jsonb), public.mock_ai_claim(bigint, text), public.mock_live_ok(bigint), public.mock_ai_finish(bigint, boolean, numeric, jsonb, text), public.mock_code_new(text),
  public.mock_codes_list(text, int), public.mock_code_revoke(bigint), public.mock_reset(bigint) from public, anon, authenticated;
grant execute on function public.mock_home(), public.mock_redeem(text), public.mock_pick(int), public.mock_audio(int), public.mock_start(int, text), public.mock_open(bigint), public.mock_save(bigint, jsonb),
  public.mock_finish(bigint, jsonb), public.mock_ai_claim(bigint, text), public.mock_live_ok(bigint), public.mock_code_new(text), public.mock_codes_list(text, int), public.mock_code_revoke(bigint), public.mock_reset(bigint) to authenticated;
grant execute on function public.mock_ai_finish(bigint, boolean, numeric, jsonb, text) to service_role;

-- AI ulanishini sinash (faqat baza egasi): select public._mock_ai_test('{"a":"write","text":"…","task":{…},"lang":"uz"}');
-- natija: select status_code, content from net._http_response where id = <qaytgan id>;
create or replace function public._mock_ai_test(p_body jsonb) returns bigint
language plpgsql security definer set search_path = public as $$
declare s text; rid bigint;
begin
  select decrypted_secret into s from vault.decrypted_secrets where name = 'notify_secret';
  if s is null then raise exception 'no notify_secret'; end if;
  select net.http_post(url := 'https://vgejkqblgeolqspevods.supabase.co/functions/v1/mock-ai', body := p_body,
    headers := jsonb_build_object('content-type', 'application/json', 'x-notify-secret', s), timeout_milliseconds := 140000) into rid;
  return rid;
end $$;
revoke all on function public._mock_ai_test(jsonb) from public, anon, authenticated;
