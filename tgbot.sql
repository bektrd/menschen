-- diePerspektive: Telegram bot — akkauntni ulash, parolni tiklash (/parol), bildirishnomalar, kunlik eslatma.
-- tg.sql, friends.sql dan keyin. Qayta ishga tushirish xavfsiz.
-- Bot (Edge Function "quick-endpoint") va sayt yordamchisi ("tg-site") bu funksiyalarni service_role bilan chaqiradi.
-- Ichki chaqiruv kaliti: Vault'dagi "notify_secret". Bot uni tg_notify_ok() bilan tekshiradi (kalit hech qayerga ko'chirilmaydi).

create extension if not exists pg_net;
create extension if not exists pg_cron;

alter table public.tg_users add column if not exists lang text;
alter table public.tg_users add column if not exists notify boolean not null default true;
alter table public.tg_users add column if not exists state text;
alter table public.tg_users add column if not exists last_remind date;
create index if not exists tg_users_user on public.tg_users(user_id);

-- eski funksiya Telegram ID ni tekshirmasdan bog'lardi. Endi bog'lash faqat tasdiqlangan yo'l bilan
-- (botdagi havola yoki tekshirilgan Mini App ma'lumoti). Bu funksiya faqat ro'yxatga yozadi.
create or replace function public.tg_register(p_id bigint, p_username text, p_first text, p_allowed boolean)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or p_id is null or p_id <= 0 then return; end if;
  insert into tg_users(tg_id, username, first_name, allowed) values (p_id, left(p_username, 64), left(p_first, 64), true)
  on conflict (tg_id) do nothing;
end $$;

-- ===== akkauntni ulash =====
create table if not exists public.tg_link_codes(
  code text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null default now() + interval '15 minutes'
);
alter table public.tg_link_codes enable row level security;
revoke all on public.tg_link_codes from anon, authenticated;

create or replace function public.tg_link_start() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare me uuid := auth.uid(); c text;
begin
  if me is null then raise exception 'not_auth'; end if;
  delete from tg_link_codes where user_id = me or expires_at < now();
  c := translate(encode(gen_random_bytes(9), 'base64'), '+/=', 'xyz');
  insert into tg_link_codes(code, user_id) values (c, me);
  return c;
end $$;

create or replace function public.my_tg() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('username', username, 'first_name', first_name, 'notify', notify and not blocked)
  from tg_users where user_id = auth.uid() order by updated_at desc limit 1
$$;

create or replace function public.tg_unlink() returns void
language sql security definer set search_path = public as $$
  update tg_users set user_id = null, updated_at = now() where user_id = auth.uid()
$$;

create or replace function public.tg_set_notify(p_on boolean) returns void
language sql security definer set search_path = public as $$
  update tg_users set notify = coalesce(p_on, true), updated_at = now() where user_id = auth.uid()
$$;

revoke all on function public.tg_link_start(), public.my_tg(), public.tg_unlink(), public.tg_set_notify(boolean) from public, anon;
grant execute on function public.tg_link_start(), public.my_tg(), public.tg_unlink(), public.tg_set_notify(boolean) to authenticated;

-- (service) bog'lash: bitta sayt akkauntiga bitta Telegram.
-- p_force = true: egasi o'zi ulayapti (Profil → "Telegram'ni ulash" havolasi) — eski ulanish almashtiriladi.
-- p_force = false: Mini App ochilganda avtomatik — faqat akkaunt ham, Telegram ham hali hech kimga ulanmagan bo'lsa.
drop function if exists public.tg_bind(bigint, uuid, text, text, text);
create or replace function public.tg_bind(p_tg bigint, p_user uuid, p_username text, p_first text, p_lang text, p_force boolean default false)
returns text language plpgsql security definer set search_path = public as $$
begin
  if p_tg is null or p_user is null then return null; end if;
  if not p_force then
    if exists (select 1 from tg_users where user_id = p_user and tg_id <> p_tg) then return null; end if;
    if exists (select 1 from tg_users where tg_id = p_tg and user_id is not null and user_id <> p_user) then return null; end if;
  end if;
  update tg_users set user_id = null where user_id = p_user and tg_id <> p_tg;
  insert into tg_users(tg_id, user_id, username, first_name, lang, allowed, blocked)
  values (p_tg, p_user, left(p_username, 64), left(p_first, 64), p_lang, true, false)
  on conflict (tg_id) do update set user_id = p_user, username = excluded.username, first_name = excluded.first_name,
    lang = coalesce(excluded.lang, tg_users.lang), blocked = false, updated_at = now();
  return (select username from profiles where id = p_user);
end $$;

create or replace function public.tg_link_consume(p_code text, p_tg bigint, p_username text, p_first text, p_lang text)
returns text language plpgsql security definer set search_path = public as $$
declare uid uuid;
begin
  delete from tg_link_codes where code = p_code and expires_at > now() returning user_id into uid;
  if uid is null then return null; end if;
  return public.tg_bind(p_tg, uid, p_username, p_first, p_lang, true);
end $$;

-- ===== parolni tiklash =====
create table if not exists public.pw_resets(
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  tg_id bigint not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'used', 'expired')),
  code_hash text,
  tries int not null default 0,
  created_at timestamptz not null default now(),
  expires_at timestamptz
);
alter table public.pw_resets enable row level security;
revoke all on public.pw_resets from anon, authenticated;

create or replace function public._pw_code() returns text
language plpgsql volatile set search_path = public, extensions as $$
declare al text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; b bytea := gen_random_bytes(8); s text := ''; i int;
begin
  for i in 0..7 loop s := s || substr(al, 1 + get_byte(b, i) % length(al), 1); end loop;
  return substr(s, 1, 4) || '-' || substr(s, 5, 4);
end $$;
create or replace function public._pw_hash(c text) returns text
language sql immutable set search_path = public, extensions as $$
  select encode(digest('pw:' || upper(regexp_replace(coalesce(c, ''), '[^A-Za-z0-9]', '', 'g')), 'sha256'), 'hex')
$$;

-- /parol: login yozildi. Telegram shu akkauntga ulangan bo'lsa — kod darhol, aks holda admin tasdiqlaydi.
create or replace function public.tg_pw_request(p_tg bigint, p_login text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid; un text; c text; rid bigint;
begin
  if (select count(*) from pw_resets where tg_id = p_tg and created_at > now() - interval '1 day') >= 5 then return json_build_object('status', 'rate'); end if;
  select id, username into uid, un from profiles where username = lower(trim(both '@' from coalesce(p_login, '')));
  if uid is null then return json_build_object('status', 'notfound'); end if;
  update pw_resets set status = 'expired' where user_id = uid and status in ('pending', 'approved');
  if exists (select 1 from tg_users where tg_id = p_tg and user_id = uid) then
    c := public._pw_code();
    insert into pw_resets(user_id, tg_id, status, code_hash, expires_at) values (uid, p_tg, 'approved', public._pw_hash(c), now() + interval '24 hours');
    return json_build_object('status', 'auto', 'code', c, 'username', un);
  end if;
  insert into pw_resets(user_id, tg_id) values (uid, p_tg) returning id into rid;
  return json_build_object('status', 'pending', 'id', rid, 'username', un,
    'linked', (select tu.username from tg_users tu where tu.user_id = uid limit 1),
    'admins', coalesce((select json_agg(t.tg_id) from tg_users t join profiles p on p.id = t.user_id where p.role = 'admin' and not t.blocked), '[]'::json));
end $$;

-- admin tugmani bosdi
create or replace function public.tg_pw_decide(p_id bigint, p_admin_tg bigint, p_ok boolean) returns json
language plpgsql security definer set search_path = public as $$
declare r pw_resets; c text; un text;
begin
  if not exists (select 1 from tg_users t join profiles p on p.id = t.user_id where t.tg_id = p_admin_tg and p.role = 'admin') then
    return json_build_object('status', 'not_admin'); end if;
  select * into r from pw_resets where id = p_id;
  select username into un from profiles where id = r.user_id;
  if r.id is null or r.status <> 'pending' then return json_build_object('status', 'done', 'username', un, 'was', r.status); end if;
  if p_ok then
    c := public._pw_code();
    update pw_resets set status = 'approved', code_hash = public._pw_hash(c), expires_at = now() + interval '24 hours' where id = p_id;
    return json_build_object('status', 'approved', 'tg_id', r.tg_id, 'code', c, 'username', un);
  end if;
  update pw_resets set status = 'rejected' where id = p_id;
  return json_build_object('status', 'rejected', 'tg_id', r.tg_id, 'username', un);
end $$;

-- saytda kod kiritildi: to'g'ri bo'lsa {id, user_id, tg_id}
create or replace function public.tg_pw_check(p_login text, p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare uid uuid; r pw_resets;
begin
  select id into uid from profiles where username = lower(trim(both '@' from coalesce(p_login, '')));
  if uid is null then return json_build_object('error', 'bad'); end if;
  select * into r from pw_resets where user_id = uid and status = 'approved' order by id desc limit 1;
  if r.id is null then return json_build_object('error', 'bad'); end if;
  if r.expires_at < now() or r.tries >= 5 then update pw_resets set status = 'expired' where id = r.id; return json_build_object('error', 'expired'); end if;
  if r.code_hash <> public._pw_hash(p_code) then update pw_resets set tries = tries + 1 where id = r.id; return json_build_object('error', 'bad'); end if;
  return json_build_object('id', r.id, 'user_id', uid, 'tg_id', r.tg_id, 'username', (select username from profiles where id = uid));
end $$;
create or replace function public.tg_pw_used(p_id bigint) returns void
language sql security definer set search_path = public as $$ update pw_resets set status = 'used' where id = p_id $$;

-- ===== bildirishnomalar navbati =====
create table if not exists public.tg_outbox(
  id bigserial primary key,
  tg_id bigint not null,
  kind text not null,
  data jsonb not null default '{}'::jsonb,
  ref text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
create index if not exists tg_outbox_unsent on public.tg_outbox(id) where sent_at is null;
alter table public.tg_outbox enable row level security;
revoke all on public.tg_outbox from anon, authenticated;

-- botni chaqirish (navbatni darhol yuborsin)
create or replace function public._tg_kick() returns void
language plpgsql security definer set search_path = public as $$
declare s text;
begin
  select decrypted_secret into s from vault.decrypted_secrets where name = 'notify_secret';
  if s is null then return; end if;
  perform net.http_post(url := 'https://vgejkqblgeolqspevods.supabase.co/functions/v1/quick-endpoint',
    body := '{"task":"flush"}'::jsonb, headers := jsonb_build_object('content-type', 'application/json', 'x-notify-secret', s));
exception when others then null;
end $$;

-- foydalanuvchiga navbatga qo'yish (ulangan, bildirishnoma yoqilgan bo'lsa)
create or replace function public._tg_push(p_user uuid, p_kind text, p_data jsonb, p_ref text default null, p_quiet interval default null)
returns void language plpgsql security definer set search_path = public as $$
declare t record; n int := 0;
begin
  for t in select tg_id from tg_users where user_id = p_user and notify and not blocked loop
    if p_ref is not null and p_quiet is not null and exists (select 1 from tg_outbox where tg_id = t.tg_id and ref = p_ref and created_at > now() - p_quiet) then continue; end if;
    insert into tg_outbox(tg_id, kind, data, ref) values (t.tg_id, p_kind, p_data, p_ref); n := n + 1;
  end loop;
  if n > 0 then perform public._tg_kick(); end if;
end $$;

create or replace function public._tg_msg_trg() returns trigger
language plpgsql security definer set search_path = public as $$
declare sn text; a record;
begin
  select username into sn from profiles where id = new.sender;
  if new.support and new.recipient is null then
    for a in select id from profiles where role = 'admin' and id <> new.sender loop
      perform public._tg_push(a.id, 'support', jsonb_build_object('from', sn, 'body', left(new.body, 300)), 'sup:' || new.sender, interval '10 minutes');
    end loop;
  elsif new.recipient is not null then
    -- saytda hozir bo'lsa yubormaymiz; bitta odamdan 10 daqiqada bittadan ko'p emas
    if exists (select 1 from profiles where id = new.recipient and last_active > now() - interval '2 minutes') then return new; end if;
    perform public._tg_push(new.recipient, case when new.support then 'support_reply' else 'msg' end,
      jsonb_build_object('from', sn, 'body', left(new.body, 300)), 'msg:' || new.sender, interval '10 minutes');
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists tg_msg on public.messages;
create trigger tg_msg after insert on public.messages for each row execute function public._tg_msg_trg();

create or replace function public._tg_friend_trg() returns trigger
language plpgsql security definer set search_path = public as $$
declare other uuid; rn text; on_ text;
begin
  other := case when new.requester = new.a then new.b else new.a end;
  select username into rn from profiles where id = new.requester;
  select username into on_ from profiles where id = other;
  if tg_op = 'INSERT' and new.status = 'pending' then
    perform public._tg_push(other, 'friend_req', jsonb_build_object('from', rn), 'fr:' || new.requester, interval '1 day');
  elsif tg_op = 'UPDATE' and new.status = 'accepted' and old.status = 'pending' then
    perform public._tg_push(new.requester, 'friend_ok', jsonb_build_object('from', on_));
  end if;
  return new;
exception when others then return new;
end $$;
drop trigger if exists tg_friend on public.friendships;
create trigger tg_friend after insert or update on public.friendships for each row execute function public._tg_friend_trg();

create or replace function public._tg_invite_trg() returns trigger
language plpgsql security definer set search_path = public as $$
declare fn text; c text;
begin
  select username into fn from profiles where id = new.from_user;
  select code into c from live_rooms where id = new.room_id;
  if exists (select 1 from profiles where id = new.to_user and last_active > now() - interval '2 minutes') then return new; end if;
  perform public._tg_push(new.to_user, 'invite', jsonb_build_object('from', fn, 'code', c), 'inv:' || new.room_id, interval '30 minutes');
  return new;
exception when others then return new;
end $$;
drop trigger if exists tg_invite on public.live_invites;
create trigger tg_invite after insert on public.live_invites for each row execute function public._tg_invite_trg();

-- (service) yuborilmaganlarni olish
create or replace function public.tg_outbox_take(p_max int default 50) returns table(id bigint, tg_id bigint, kind text, data jsonb, lang text)
language sql security definer set search_path = public as $$
  update tg_outbox o set sent_at = now() from (
    select x.id from tg_outbox x where x.sent_at is null and x.created_at > now() - interval '1 day' order by x.id limit p_max for update skip locked) s
  where o.id = s.id
  returning o.id, o.tg_id, o.kind, o.data, (select tu.lang from tg_users tu where tu.tg_id = o.tg_id)
$$;

-- (service) kunlik eslatma: bugun mashq qilmaganlar (20:00 Toshkent)
create or replace function public.tg_remind_targets() returns table(tg_id bigint, lang text, username text, streak int)
language sql security definer set search_path = public as $$
  with today as (select (now() at time zone 'Asia/Tashkent')::date d),
  t as (
    select tu.tg_id, tu.lang, p.username, p.id from tg_users tu join profiles p on p.id = tu.user_id, today
    where tu.notify and not tu.blocked and not p.blocked and tu.last_remind is distinct from today.d
      and not exists (select 1 from attempts a where a.user_id = p.id and a.created >= today.d::timestamp at time zone 'Asia/Tashkent')
      and coalesce((select seconds from daily_activity da where da.user_id = p.id and da.day = today.d), 0) < 300
  ), upd as (update tg_users u set last_remind = (select d from today) from t where u.tg_id = t.tg_id returning u.tg_id)
  select t.tg_id, t.lang, t.username, coalesce((public._activity(t.id)->>'streak')::int, 0) from t where t.tg_id in (select tg_id from upd)
$$;

create or replace function public.tg_state(p_tg bigint, p_state text) returns void
language sql security definer set search_path = public as $$ update tg_users set state = p_state, updated_at = now() where tg_id = p_tg $$;
create or replace function public.tg_set_notify_bot(p_tg bigint, p_on boolean) returns void
language sql security definer set search_path = public as $$ update tg_users set notify = p_on, updated_at = now() where tg_id = p_tg $$;

revoke all on function public.tg_bind(bigint, uuid, text, text, text, boolean), public.tg_link_consume(text, bigint, text, text, text),
  public.tg_pw_request(bigint, text), public.tg_pw_decide(bigint, bigint, boolean), public.tg_pw_check(text, text), public.tg_pw_used(bigint),
  public.tg_outbox_take(int), public.tg_remind_targets(), public.tg_state(bigint, text), public.tg_set_notify_bot(bigint, boolean),
  public._tg_kick(), public._tg_push(uuid, text, jsonb, text, interval), public._pw_code(), public._pw_hash(text) from public, anon, authenticated;
grant execute on function public.tg_bind(bigint, uuid, text, text, text, boolean), public.tg_link_consume(text, bigint, text, text, text),
  public.tg_pw_request(bigint, text), public.tg_pw_decide(bigint, bigint, boolean), public.tg_pw_check(text, text), public.tg_pw_used(bigint),
  public.tg_outbox_take(int), public.tg_remind_targets(), public.tg_state(bigint, text), public.tg_set_notify_bot(bigint, boolean) to service_role;

-- ===== jadval: kunlik eslatma 20:00 (Toshkent = 15:00 UTC) va navbatni har 10 daqiqada tekshirish =====
create or replace function public._tg_task(p_task text) returns void
language plpgsql security definer set search_path = public as $$
declare s text;
begin
  select decrypted_secret into s from vault.decrypted_secrets where name = 'notify_secret';
  if s is null then return; end if;
  perform net.http_post(url := 'https://vgejkqblgeolqspevods.supabase.co/functions/v1/quick-endpoint',
    body := jsonb_build_object('task', p_task), headers := jsonb_build_object('content-type', 'application/json', 'x-notify-secret', s),
    timeout_milliseconds := 120000);   -- ko'p xabar yuborilganda 5 s lik standart muddat yetmaydi
end $$;
revoke all on function public._tg_task(text) from public, anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname in ('tg-remind', 'tg-flush');
select cron.schedule('tg-remind', '0 15 * * *', $$select public._tg_task('remind')$$);
select cron.schedule('tg-flush', '*/10 * * * *', $$select public._tg_task('flush')$$);

-- ichki kalit (bir marta yaratiladi) va uni tekshirish
select vault.create_secret(encode(extensions.gen_random_bytes(24), 'hex'), 'notify_secret')
where not exists (select 1 from vault.secrets where name = 'notify_secret');
create or replace function public.tg_notify_ok(p_s text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from vault.decrypted_secrets where name = 'notify_secret' and decrypted_secret = p_s and length(coalesce(p_s, '')) >= 32)
$$;
revoke all on function public.tg_notify_ok(text) from public, anon, authenticated;
grant execute on function public.tg_notify_ok(text) to service_role;

-- ===== kun so'zi: har kuni 08:00 (Toshkent = 03:00 UTC), bildirishnomasi yoqilgan hammaga (akkaunt ulanmagan bo'lsa ham) =====
alter table public.tg_users add column if not exists last_word date;
create or replace function public.tg_word_targets() returns table(tg_id bigint, lang text)
language sql security definer set search_path = public as $$
  with today as (select (now() at time zone 'Asia/Tashkent')::date d),
  t as (
    select tu.tg_id, tu.lang from tg_users tu left join profiles p on p.id = tu.user_id, today
    where tu.notify and not coalesce(tu.blocked, false) and coalesce(tu.allowed, true) and not coalesce(p.blocked, false)
      and tu.last_word is distinct from today.d
  ), upd as (update tg_users u set last_word = (select d from today) from t where u.tg_id = t.tg_id returning u.tg_id)
  select t.tg_id, t.lang from t where t.tg_id in (select tg_id from upd)
$$;
revoke all on function public.tg_word_targets() from public, anon, authenticated;
grant execute on function public.tg_word_targets() to service_role;
select cron.unschedule(jobid) from cron.job where jobname = 'tg-word';
select cron.schedule('tg-word', '0 3 * * *', $$select public._tg_task('word')$$);
