-- diePerspektive: xabarlar (foydalanuvchi ↔ admin, foydalanuvchi ↔ foydalanuvchi)
-- panel.sql dan keyin ishga tushiring. Qayta ishga tushirsa ham xavfsiz.
-- Jadvalga to'g'ridan-to'g'ri kirish yopiq, hamma ish faqat quyidagi funksiyalar orqali.
-- Xavfsizlik uchun adminlar barcha suhbatlarni ko'ra oladi (saytda foydalanuvchilarga ham shunday yozilgan).

create table if not exists public.messages(
  id bigserial primary key,
  sender uuid not null references auth.users(id) on delete cascade,
  recipient uuid references auth.users(id) on delete cascade,   -- null = adminlarga (yordam)
  support boolean not null default false,                       -- true = "Adminga yozish" suhbati
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index if not exists messages_sender_idx on public.messages(sender, created_at desc);
create index if not exists messages_recipient_idx on public.messages(recipient, created_at desc);
alter table public.messages enable row level security;
revoke all on public.messages from anon, authenticated;

insert into public.site_settings(key, value) values ('report_telegram', '') on conflict (key) do nothing;

-- xabar yuborish. p_support=true: oddiy foydalanuvchi uchun p_to bo'sh (adminlarga), admin uchun p_to = kimga javob
create or replace function public.send_message(p_to text, p_body text, p_support boolean default false)
returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); rcp uuid; b text := btrim(coalesce(p_body, '')); nid bigint;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  if b = '' then raise exception 'msg_empty'; end if;
  if char_length(b) > 2000 then raise exception 'msg_long'; end if;
  if (select count(*) from messages where sender = me and created_at > now() - interval '1 minute') >= 15 then raise exception 'msg_rate'; end if;
  if coalesce(p_to, '') <> '' then
    select id into rcp from profiles where username = lower(btrim(p_to)) and not blocked;
    if rcp is null then raise exception 'user_not_found'; end if;
    if rcp = me then raise exception 'msg_self'; end if;
  end if;
  if p_support then
    if rcp is not null and not is_admin() then raise exception 'not_admin'; end if;
  elsif rcp is null then raise exception 'user_not_found';
  end if;
  insert into messages(sender, recipient, support, body) values (me, rcp, p_support, b) returning id into nid;
  return nid;
end $$;

-- mening suhbatlarim ro'yxati
create or replace function public.my_threads()
returns table(kind text, other text, prefix text, prefix_color text, role text, last_body text, last_at timestamptz, last_mine boolean, unread bigint)
language sql stable security definer set search_path = public as $$
  with me as (select auth.uid() id, public.is_admin() adm),
  dm as (
    select case when m.sender = me.id then m.recipient else m.sender end oth, m.*, (m.sender = me.id) mine
    from messages m, me where not m.support and (m.sender = me.id or m.recipient = me.id)
  ),
  dmg as (
    select 'dm'::text kind, d.oth, (array_agg(d.body order by d.created_at desc))[1] lb, max(d.created_at) la,
      (array_agg(d.mine order by d.created_at desc))[1] lm, count(*) filter (where not d.mine and d.read_at is null) un
    from dm d group by d.oth
  ),
  sup as (  -- foydalanuvchining o'z "Adminga yozish" suhbati
    select 'support'::text kind, null::uuid oth, (array_agg(m.body order by m.created_at desc))[1] lb, max(m.created_at) la,
      (array_agg(m.sender = me.id order by m.created_at desc))[1] lm, count(*) filter (where m.recipient = me.id and m.read_at is null) un
    from messages m, me where m.support and ((m.recipient is null and m.sender = me.id) or m.recipient = me.id)
    having count(*) > 0
  ),
  adm as (  -- adminlar uchun: har bir foydalanuvchining yordam suhbati
    select 'inbox'::text kind, x.uid oth, (array_agg(m.body order by m.created_at desc))[1] lb, max(m.created_at) la,
      (array_agg(m.recipient is not null order by m.created_at desc))[1] lm, count(*) filter (where m.recipient is null and m.read_at is null) un
    from messages m cross join me cross join lateral (select case when m.recipient is null then m.sender else m.recipient end uid) x
    where me.adm and m.support and x.uid <> me.id
    group by x.uid
  ),
  allx as (select * from dmg union all select * from sup union all select * from adm)
  select a.kind, p.username, p.prefix, p.prefix_color, p.role, a.lb, a.la, a.lm, a.un
  from allx a left join profiles p on p.id = a.oth
  order by a.la desc;
$$;

-- bitta suhbatni ochish (o'qilgan deb belgilaydi). p_kind: 'dm' | 'support' | 'inbox'
create or replace function public.get_thread(p_kind text, p_other text default null)
returns table(id bigint, sender_name text, mine boolean, body text, created_at timestamptz, read_at timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare me uuid := auth.uid(); oth uuid;
begin
  if me is null then raise exception 'not_signed_in'; end if;
  if p_kind in ('dm', 'inbox') then
    select p.id into oth from profiles p where p.username = lower(btrim(coalesce(p_other, '')));
    if oth is null then raise exception 'user_not_found'; end if;
  end if;
  if p_kind = 'dm' then
    update messages m set read_at = now() where not m.support and m.recipient = me and m.sender = oth and m.read_at is null;
    return query select m.id, p.username, m.sender = me, m.body, m.created_at, m.read_at
      from messages m join profiles p on p.id = m.sender
      where not m.support and ((m.sender = me and m.recipient = oth) or (m.sender = oth and m.recipient = me))
      order by m.created_at limit 500;
  elsif p_kind = 'support' then
    update messages m set read_at = now() where m.support and m.recipient = me and m.read_at is null;
    return query select m.id, p.username, m.sender = me, m.body, m.created_at, m.read_at
      from messages m join profiles p on p.id = m.sender
      where m.support and ((m.recipient is null and m.sender = me) or m.recipient = me)
      order by m.created_at limit 500;
  elsif p_kind = 'inbox' then
    if not is_admin() then raise exception 'not_admin'; end if;
    update messages m set read_at = now() where m.support and m.recipient is null and m.sender = oth and m.read_at is null;
    return query select m.id, p.username, m.sender <> oth, m.body, m.created_at, m.read_at
      from messages m join profiles p on p.id = m.sender
      where m.support and ((m.recipient is null and m.sender = oth) or m.recipient = oth)
      order by m.created_at limit 500;
  else raise exception 'bad_kind';
  end if;
end $$;

-- o'qilmagan xabarlar soni (menyudagi belgi uchun)
create or replace function public.unread_count()
returns bigint language sql stable security definer set search_path = public as $$
  select count(*) from messages m
  where (m.recipient = auth.uid() and m.read_at is null)
     or (public.is_admin() and m.support and m.recipient is null and m.sender <> auth.uid() and m.read_at is null);
$$;

-- ADMIN: barcha suhbatlar (nazorat uchun)
create or replace function public.admin_conversations()
returns table(kind text, a_id uuid, a_name text, b_id uuid, b_name text, n bigint, last_body text, last_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
#variable_conflict use_column
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query
  with c as (
    select case when m.support then 'support' else 'dm' end k,
      case when m.support then (case when m.recipient is null then m.sender else m.recipient end) else least(m.sender, m.recipient) end a,
      case when m.support then null else greatest(m.sender, m.recipient) end b, m.body, m.created_at
    from messages m
  )
  select c.k, c.a, pa.username, c.b, pb.username, count(*), (array_agg(c.body order by c.created_at desc))[1], max(c.created_at)
  from c left join profiles pa on pa.id = c.a left join profiles pb on pb.id = c.b
  group by c.k, c.a, pa.username, c.b, pb.username
  order by max(c.created_at) desc limit 500;
end $$;

-- ADMIN: bitta suhbatni o'qish (o'qilgan deb belgilamaydi). p_b null bo'lsa — p_a ning yordam suhbati
create or replace function public.admin_conversation(p_a uuid, p_b uuid default null)
returns table(id bigint, sender_id uuid, sender_name text, body text, created_at timestamptz, read_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
#variable_conflict use_column
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query select m.id, m.sender, p.username, m.body, m.created_at, m.read_at
    from messages m left join profiles p on p.id = m.sender
    where (p_b is null and m.support and ((m.recipient is null and m.sender = p_a) or m.recipient = p_a))
       or (p_b is not null and not m.support and ((m.sender = p_a and m.recipient = p_b) or (m.sender = p_b and m.recipient = p_a)))
    order by m.created_at limit 1000;
end $$;

create or replace function public.admin_delete_message(p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  delete from messages where id = p_id;
end $$;

revoke all on function public.send_message(text, text, boolean), public.my_threads(), public.get_thread(text, text), public.unread_count(),
  public.admin_conversations(), public.admin_conversation(uuid, uuid), public.admin_delete_message(bigint) from public, anon;
grant execute on function public.send_message(text, text, boolean), public.my_threads(), public.get_thread(text, text), public.unread_count(),
  public.admin_conversations(), public.admin_conversation(uuid, uuid), public.admin_delete_message(bigint) to authenticated;
