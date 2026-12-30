-- diePerspektive — telc mock, 2-qism (2026-12-30). mock.sql dan KEYIN ishga tushiriladi. Qayta ishga tushirish xavfsiz.
-- 1) AI tekshiruvi serverda, navbat bilan: kuchli model band bo'lsa, baza har daqiqada o'zi qayta urinadi (10 daqiqagacha). Foydalanuvchi sahifani yopsa ham bo'ladi.
-- 2) Sprechen: ulanolmay o'tgan vaqt suhbatdan olinmaydi (muddat uzayadi), ulanish xatolari yozib boriladi, aloqa vaqt boshlanishidan oldin sinaladi.

alter table public.mock_parts add column if not exists ai_n int not null default 0;        -- nechanchi urinish
alter table public.mock_parts add column if not exists ai_next timestamptz;                -- keyingi urinish vaqti
alter table public.mock_parts add column if not exists ai_lang text;
create index if not exists mock_parts_ai_idx on public.mock_parts(ai_next) where status = 'pending';

-- Sprechen yozuvi (mp3, base64). Baho chiqishi bilan o'chiriladi, chiqmasa 2 kundan keyin
create table if not exists public.mock_rec (
  part_id bigint not null references public.mock_parts(id) on delete cascade,
  teil int not null check (teil between 1 and 3),
  data text not null check (length(data) < 7000000),
  at timestamptz not null default now(),
  primary key (part_id, teil)
);
alter table public.mock_rec enable row level security;
revoke all on public.mock_rec from anon, authenticated;

create or replace function public._mock_row(p public.mock_parts) returns jsonb
language sql stable set search_path = public as $$
  select jsonb_build_object('id', p.id, 'mock', p.mock_id, 'part', p.part, 'n', p.n, 'started', p.started, 'finished', p.finished,
    'left', case when p.finished is null then greatest(0, round(extract(epoch from p.deadline - now())::numeric, 1)) end,
    'score', p.score, 'max', p.max, 'status', case when p.status = 'pending' and p.claimed_at < now() - interval '14 minutes' then 'error' else p.status end,
    'wait', case when p.status = 'pending' then round(extract(epoch from now() - p.claimed_at)) end)
$$;

-- ---------- AI navbati ----------
drop function if exists public.mock_ai_claim(bigint, text);
create or replace function public.mock_ai_claim(p_id bigint, p_part text, p_lang text default 'uz') returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts; m mocks;
begin
  if me is null then raise exception 'auth'; end if;
  select * into r from mock_parts where id = p_id and user_id = me and part = p_part for update;
  if r.id is null then raise exception 'not_found'; end if;
  if r.finished is null then raise exception 'running'; end if;
  if r.status = 'done' or r.status = 'empty' then return jsonb_build_object('status', r.status, 'score', r.score, 'detail', r.detail); end if;
  if r.status = 'pending' and r.claimed_at > now() - interval '14 minutes' then raise exception 'busy'; end if;
  select * into m from mocks where id = r.mock_id;
  update mock_parts set status = 'pending', claimed_at = now(), ai_n = 1, ai_next = now() + interval '170 seconds', ai_lang = case when p_lang in ('uz', 'ru', 'en') then p_lang else 'uz' end where id = r.id;
  return jsonb_build_object('status', 'claimed', 'level', m.level, 'task', m.content->r.part, 'answers', r.answers);
end $$;

-- yozuvlarni vaqtincha saqlash: [{"t":1,"d":"base64"}]
create or replace function public.mock_ai_put(p_id bigint, p_rec jsonb) returns void
language sql security definer set search_path = public as $$
  insert into mock_rec(part_id, teil, data) select p_id, (x->>'t')::int, x->>'d' from jsonb_array_elements(p_rec) x where length(coalesce(x->>'d', '')) > 100
  on conflict (part_id, teil) do update set data = excluded.data, at = now()
$$;

-- qayta urinish uchun hamma kerakli narsa
create or replace function public.mock_ai_job(p_id bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('part', p.part, 'task', m.content->p.part, 'answers', p.answers, 'lang', p.ai_lang, 'n', p.ai_n,
    'rec', (select coalesce(jsonb_object_agg(r.teil, r.data), '{}') from mock_rec r where r.part_id = p.id))
  from mock_parts p join mocks m on m.id = p.mock_id where p.id = p_id and p.status = 'pending'
$$;

create or replace function public.mock_ai_finish(p_id bigint, p_ok boolean, p_score numeric, p_detail jsonb, p_err text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_ok then
    update mock_parts set status = 'done', score = least(greatest(p_score, 0), max), detail = p_detail, err = null, ai_next = null where id = p_id and status <> 'done';
    delete from mock_rec where part_id = p_id;
  else   -- 10 daqiqagacha navbatda qoladi, keyin foydalanuvchi tugmani o'zi bosadi
    update mock_parts set err = left(p_err, 300), status = case when claimed_at > now() - interval '9 minutes' and ai_n < 5 then 'pending' else 'error' end,
      ai_next = now() + interval '25 seconds' where id = p_id and status = 'pending';
  end if;
end $$;

-- har daqiqada (pg_cron): vaqti kelganlarni qayta tekshirishga yuborish
create or replace function public._mock_ai_retry() returns void
language plpgsql security definer set search_path = public as $$
declare s text; r record;
begin
  delete from mock_rec where at < now() - interval '2 days';
  if not exists (select 1 from mock_parts where status = 'pending' and ai_next < now()) then return; end if;
  select decrypted_secret into s from vault.decrypted_secrets where name = 'notify_secret'; if s is null then return; end if;
  for r in select id, ai_n, claimed_at from mock_parts where status = 'pending' and ai_next < now() order by ai_next limit 6 for update skip locked loop
    if r.ai_n >= 5 or r.claimed_at < now() - interval '12 minutes' then update mock_parts set status = 'error', ai_next = null where id = r.id; continue; end if;
    update mock_parts set ai_n = ai_n + 1, ai_next = now() + interval '170 seconds' where id = r.id;
    perform net.http_post(url := 'https://vgejkqblgeolqspevods.supabase.co/functions/v1/mock-ai', body := jsonb_build_object('a', 'retry', 'id', r.id),
      headers := jsonb_build_object('content-type', 'application/json', 'x-notify-secret', s), timeout_milliseconds := 20000);
  end loop;
end $$;

-- ---------- Sprechen: jonli suhbat ----------
drop function if exists public.mock_live_ok(bigint);
create or replace function public.mock_live_ok(p_id bigint, p_teil int default 1) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r mock_parts; m mocks; need int; d timestamptz;
begin
  if me is null then raise exception 'auth'; end if;
  select * into r from mock_parts where id = p_id and user_id = me and part = 'sprechen' for update;
  if r.id is null then raise exception 'not_found'; end if;
  if r.finished is not null or now() > r.deadline then raise exception 'time'; end if;
  if r.lives >= 30 then raise exception 'lives'; end if;
  select * into m from mocks where id = r.mock_id;
  -- qolgan Teil'larga kerakli vaqt + 3 daqiqa doim qoladi: ulanolmay o'tgan vaqt suhbatdan olinmaydi (boshlangandan 2 soatdan oshmaydi)
  select coalesce(sum((x.v->>'sec')::int), 900) + 180 into need from jsonb_array_elements(m.content->'sprechen'->'parts') with ordinality x(v, i) where x.i >= greatest(1, least(3, coalesce(p_teil, 1)));
  d := greatest(r.deadline, least(now() + make_interval(secs => need), r.started + interval '2 hours'));
  update mock_parts set lives = lives + 1, deadline = d where id = r.id;
  return jsonb_build_object('level', m.level, 'task', m.content->'sprechen', 'extra', m.answers->'sprechen', 'left', extract(epoch from d - now()));
end $$;

-- boshlashdan oldin aloqani sinash: varianti ochiq odammi
create or replace function public.mock_probe(p_mock int) returns boolean
language sql stable security definer set search_path = public as $$ select auth.uid() is not null and public._mock_ok(auth.uid(), p_mock) $$;

-- ulanish xatosi sababi (keyin tekshirish uchun): "02:16:05 auth · 02:16:12 ws 1006"
create or replace function public.mock_sp_err(p_id bigint, p_msg text) returns void
language sql security definer set search_path = public as $$
  update mock_parts set err = right(coalesce(err || ' · ', '') || to_char(now() at time zone 'Asia/Tashkent', 'HH24:MI:SS ') || left(regexp_replace(coalesce(p_msg, ''), '[^[:alnum:] .:,_()/-]', '', 'g'), 80), 600)
  where id = p_id and user_id = auth.uid() and part = 'sprechen' and finished is null
$$;

revoke all on function public._mock_row(public.mock_parts), public.mock_ai_claim(bigint, text, text), public.mock_ai_put(bigint, jsonb), public.mock_ai_job(bigint), public.mock_ai_finish(bigint, boolean, numeric, jsonb, text),
  public._mock_ai_retry(), public.mock_live_ok(bigint, int), public.mock_probe(int), public.mock_sp_err(bigint, text) from public, anon, authenticated;
grant execute on function public.mock_ai_claim(bigint, text, text), public.mock_live_ok(bigint, int), public.mock_probe(int), public.mock_sp_err(bigint, text) to authenticated;
grant execute on function public.mock_ai_put(bigint, jsonb), public.mock_ai_job(bigint), public.mock_ai_finish(bigint, boolean, numeric, jsonb, text) to service_role;

do $$ begin
  if exists (select 1 from pg_namespace where nspname = 'cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'mock-ai-retry';
    perform cron.schedule('mock-ai-retry', '* * * * *', 'select public._mock_ai_retry()');
  end if;
end $$;
