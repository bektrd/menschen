-- ===== Imtihonga tayyorgarlik (2026-12-22) =====
-- 1) Imtihon natijasi: attempts ga mode = 'exam', direction = 'v<variant>', total = 20, correct = test balli (butun),
--    answers = [{id, sc (0..1), ok}] — sc: savol bo'yicha olingan ball (Lesen'da kataklarga bo'linadi).
--    Ball (reyting uchun): 3 × test balli (≤ 60), bir variantni qayta ishlasa kamayadi, 5 daqiqadan tez tugatilsa × 0.3.
-- 2) Yozma ishlar (Schreiben, Brief): writings jadvali. AI tekshiruvi Edge Function "ai-check" orqali,
--    har foydalanuvchiga 24 soatda 5 ta, butun sayt uchun kuniga site_settings.ai_daily_cap (standart 300).
-- ishga tushirish: ball.sql, tgbot.sql dan keyin. Qayta ishga tushirish xavfsiz.

create or replace function public._score_exam(a public.attempts) returns int
language plpgsql security definer set search_path = public as $$
declare x jsonb; s numeric := 0; n int := 0; key text; pr item_progress; rep numeric;
  d date := (coalesce(a.created, now()) at time zone 'Asia/Tashkent')::date;
begin
  if a.user_id is null or a.answers is null or jsonb_typeof(a.answers) <> 'array' then return 0; end if;
  for x in select v from jsonb_array_elements(a.answers) v limit 40 loop
    n := n + 1;
    s := s + least(greatest(coalesce(nullif(x->>'sc', '')::numeric, case when (x->>'ok')::boolean then 1 else 0 end), 0), 1);
  end loop;
  s := least(s, 20);
  key := 'x:' || coalesce(a.direction, '?');
  select * into pr from item_progress ip where ip.user_id = a.user_id and ip.item = key;
  rep := case coalesce(pr.ok, 0) when 0 then 1.0 when 1 then 0.6 when 2 then 0.4 else 0.2 end;
  insert into item_progress(user_id, item, ok, last_day, day_n) values (a.user_id, key, 1, d, 1)
  on conflict (user_id, item) do update set ok = item_progress.ok + 1, last_day = d,
    day_n = case when item_progress.last_day = d then item_progress.day_n + 1 else 1 end;
  if coalesce(a.duration, 0) > 0 and a.duration < 300 then rep := rep * 0.3; end if;
  return round(3 * s * rep)::int;
end $$;
revoke all on function public._score_exam(public.attempts) from public, anon, authenticated;

create or replace function public._attempt_score_trg() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.kind := case when new.mode in ('grammar', 'lesen', 'artikel', 'saetze', 'hoeren', 'bonus', 'exam') then new.mode else 'vocab' end;
  new.points := case when new.mode = 'exam' then public._score_exam(new) else public._score(new) end;
  return new;
end $$;

create or replace function public._rescore_user(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a attempts;
begin
  delete from item_progress where user_id = p_id;
  for a in select * from attempts where user_id = p_id and mode <> 'bonus' order by created, id loop
    update attempts set points = case when a.mode = 'exam' then public._score_exam(a) else public._score(a) end,
      kind = case when a.mode in ('grammar', 'lesen', 'artikel', 'saetze', 'hoeren', 'exam') then a.mode else 'vocab' end where id = a.id;
  end loop;
end $$;
revoke all on function public._rescore_user(uuid) from public, anon, authenticated;

-- ---------- yozma ishlar ----------
create table if not exists public.writings (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created timestamptz not null default now(),
  kind text not null check (kind in ('exam', 'brief')),
  ref text,                 -- imtihon: 'v3', brief: 'f2' / 'i5'
  topic text,               -- vazifa matni (AI ga beriladi)
  body text not null,
  words int not null default 0,
  attempt_id bigint,        -- imtihon natijasi (attempts.id)
  status text not null default 'saved' check (status in ('saved', 'pending', 'done', 'error')),
  claimed_at timestamptz,
  checked_at timestamptz,
  score numeric(4,1),
  result jsonb,
  err text
);
create index if not exists writings_user_idx on public.writings(user_id, created desc);
create index if not exists writings_claim_idx on public.writings(claimed_at) where status in ('pending', 'done');
alter table public.writings enable row level security;
revoke all on public.writings from anon, authenticated;

insert into public.site_settings(key, value) values ('ai_daily_cap', '300') on conflict (key) do nothing;

-- shu foydalanuvchining 24 soatlik AI limiti
create or replace function public._ai_used(p_uid uuid) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from writings w where w.user_id = p_uid and (
    (w.status = 'done' and w.claimed_at > now() - interval '24 hours') or
    (w.status = 'pending' and w.claimed_at > now() - interval '10 minutes'))
$$;
revoke all on function public._ai_used(uuid) from public, anon, authenticated;

create or replace function public.ai_quota() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('used', public._ai_used(auth.uid()), 'limit', 5,
    'next_at', (select min(w.claimed_at) + interval '24 hours' from writings w where w.user_id = auth.uid() and w.status = 'done' and w.claimed_at > now() - interval '24 hours'))
$$;

-- matnni saqlash (AI ga yuborilmaydi). Kuniga ko'pi bilan 40 ta.
create or replace function public.writing_save(p_kind text, p_ref text, p_topic text, p_body text, p_attempt bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); new_id bigint; b text := btrim(coalesce(p_body, ''));
begin
  if uid is null then raise exception 'auth'; end if;
  if exists (select 1 from profiles where id = uid and blocked) then raise exception 'blocked'; end if;
  if p_kind not in ('exam', 'brief') then raise exception 'kind'; end if;
  if length(b) < 1 then raise exception 'empty'; end if;
  if length(b) > 2500 then raise exception 'too_long'; end if;
  if (select count(*) from writings where user_id = uid and created > now() - interval '24 hours') >= 40 then raise exception 'save_rate'; end if;
  if p_attempt is not null and not exists (select 1 from attempts where id = p_attempt and user_id = uid) then p_attempt := null; end if;
  insert into writings(user_id, kind, ref, topic, body, words, attempt_id)
  values (uid, p_kind, left(p_ref, 20), left(p_topic, 1200), b, coalesce(array_length(regexp_split_to_array(b, '\s+'), 1), 0), p_attempt)
  returning id into new_id;
  return new_id;
end $$;

-- AI tekshiruvini boshlash (Edge Function foydalanuvchi tokeni bilan chaqiradi): limitni tekshiradi va matnni qaytaradi
create or replace function public.writing_claim(p_id bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); w writings; cap int;
begin
  if uid is null then raise exception 'auth'; end if;
  select * into w from writings where id = p_id and user_id = uid for update;
  if w.id is null then raise exception 'not_found'; end if;
  if w.status = 'done' then return jsonb_build_object('status', 'done', 'score', w.score, 'result', w.result); end if;
  if w.status = 'pending' and w.claimed_at > now() - interval '10 minutes' then raise exception 'busy'; end if;
  if public._ai_used(uid) >= 5 then raise exception 'ai_limit'; end if;
  cap := coalesce((select nullif(value, '')::int from site_settings where key = 'ai_daily_cap'), 300);
  if (select count(*) from writings where status in ('pending', 'done') and claimed_at > now() - interval '24 hours') >= cap then raise exception 'ai_cap'; end if;
  update writings set status = 'pending', claimed_at = now(), err = null where id = p_id;
  return jsonb_build_object('status', 'claimed', 'id', w.id, 'kind', w.kind, 'ref', w.ref, 'topic', w.topic, 'body', w.body, 'words', w.words);
end $$;

-- natijani yozish (faqat Edge Function, service_role)
create or replace function public.writing_finish(p_id bigint, p_ok boolean, p_score numeric, p_result jsonb, p_err text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_ok then
    update writings set status = 'done', checked_at = now(), score = least(greatest(p_score, 0), 20), result = p_result, err = null where id = p_id;
  else
    update writings set status = 'error', err = left(p_err, 300) where id = p_id;
  end if;
end $$;
revoke all on function public.writing_finish(bigint, boolean, numeric, jsonb, text) from public, anon, authenticated;
grant execute on function public.writing_finish(bigint, boolean, numeric, jsonb, text) to service_role;

-- o'z yozma ishlarim (oxirgi 60 ta)
create or replace function public.my_writings() returns setof jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'created', created, 'kind', kind, 'ref', ref, 'topic', topic, 'body', body, 'words', words,
    'attempt_id', attempt_id, 'status', case when status = 'pending' and claimed_at < now() - interval '10 minutes' then 'error' else status end,
    'score', score, 'result', result, 'checked_at', checked_at)
  from writings where user_id = auth.uid() order by created desc limit 60
$$;

revoke all on function public.ai_quota(), public.writing_save(text, text, text, text, bigint), public.writing_claim(bigint), public.my_writings() from public, anon;
grant execute on function public.ai_quota(), public.writing_save(text, text, text, text, bigint), public.writing_claim(bigint), public.my_writings() to authenticated;

-- AI ulanishini tekshirish (faqat baza egasi): select public._ai_selftest('{"text":"...","topic":"...","lang":"uz"}');
-- natija: select status_code, content from net._http_response order by id desc limit 1;
create or replace function public._ai_selftest(p_body jsonb) returns bigint
language plpgsql security definer set search_path = public as $$
declare s text; rid bigint;
begin
  select decrypted_secret into s from vault.decrypted_secrets where name = 'notify_secret';
  if s is null then raise exception 'no notify_secret'; end if;
  select net.http_post(url := 'https://vgejkqblgeolqspevods.supabase.co/functions/v1/ai-check', body := p_body,
    headers := jsonb_build_object('content-type', 'application/json', 'x-notify-secret', s), timeout_milliseconds := 90000) into rid;
  return rid;
end $$;
revoke all on function public._ai_selftest(jsonb) from public, anon, authenticated;
