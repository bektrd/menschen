-- diePerspektive: Telegram obunachilar ro'yxati (faqat Bosh admin). levels.sql dan keyin, qayta ishga tushirish xavfsiz.
-- admin_tg_list() — botdagi hamma odam (qaysi akkauntga ulangani bilan) va Telegrami ulanmagan akkauntlar.
-- admin_tg_ask()  — ulanmaganlarga bot orqali «akkauntingizga kiring» eslatmasi (bir odamga 14 kunda 1 marta), nechta qo'yilganini qaytaradi.

create or replace function public._tg_ask_ids() returns setof bigint
language sql stable security definer set search_path = public as $$
  select t.tg_id from tg_users t where t.user_id is null and t.notify and not t.blocked
    and not exists (select 1 from tg_outbox o where o.tg_id = t.tg_id and o.ref = 'linkask' and o.created_at > now() - interval '14 days')
$$;

create or replace function public.admin_tg_list() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  return json_build_object(
    'subs', coalesce((select json_agg(json_build_object('n', t.first_name, 'tg', nullif(t.username, ''), 'login', p.username, 'uid', p.id, 'blk', t.blocked, 'ntf', t.notify, 'at', t.created_at,
        'ask', (select max(o.created_at) from tg_outbox o where o.tg_id = t.tg_id and o.ref = 'linkask')) order by t.created_at desc)
      from tg_users t left join profiles p on p.id = t.user_id), '[]'::json),
    'off', coalesce((select json_agg(json_build_object('login', p.username, 'uid', p.id, 'la', p.last_active, 'tests', (select count(*) from attempts a where a.user_id = p.id and a.mode <> 'bonus')) order by p.last_active desc nulls last)
      from profiles p where not exists (select 1 from tg_users t where t.user_id = p.id)), '[]'::json),
    'ask', (select count(*) from public._tg_ask_ids()));
end $$;

create or replace function public.admin_tg_ask() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if public.admin_level() < 3 then raise exception 'not_allowed'; end if;
  insert into tg_outbox(tg_id, kind, data, ref) select x, 'linkask', jsonb_build_object('go', 'me'), 'linkask' from public._tg_ask_ids() x;
  get diagnostics n = row_count;
  if n > 0 then perform public._tg_kick(); end if;
  return n;
end $$;

revoke all on function public._tg_ask_ids(), public.admin_tg_list(), public.admin_tg_ask() from public, anon, authenticated;
grant execute on function public.admin_tg_list(), public.admin_tg_ask() to authenticated;

-- Botdagi /obunachilarim buyrug'i (faqat bot chaqiradi: service_role). Buyruqni yuborgan Telegram Bosh adminga ulangan yoki unga alohida ruxsat (sees_subs) berilgan bo'lmasa null.
-- sees_subs — Bosh adminning ikkinchi Telegrami uchun, faqat bazada qo'lda yoqiladi. Parol tiklash va boshqa huquqlarga ta'sir qilmaydi.
alter table public.tg_users add column if not exists sees_subs boolean not null default false;
create or replace function public.tg_subs(p_tg bigint) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from tg_users t left join profiles p on p.id = t.user_id where t.tg_id = p_tg and (p.role = 'owner' or t.sees_subs)) then return null; end if;
  return json_build_object(
    'subs', coalesce((select json_agg(json_build_object('id', t.tg_id, 'n', t.first_name, 'tg', nullif(t.username, ''), 'login', p.username, 'la', p.last_active, 'at', t.created_at, 'blk', t.blocked, 'ntf', t.notify,
        'tests', (select count(*) from attempts a where a.user_id = p.id and a.mode <> 'bonus')) order by p.last_active desc nulls last, t.created_at desc)
      from tg_users t left join profiles p on p.id = t.user_id), '[]'::json),
    'off', coalesce((select json_agg(p.username order by p.last_active desc nulls last) from profiles p where not exists (select 1 from tg_users t where t.user_id = p.id)), '[]'::json));
end $$;
-- Bosh adminning Telegram suhbati: buyruqlar menyusida /obunachilarim faqat unga ko'rinadi
create or replace function public.tg_owner_chats() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(t.tg_id), '[]'::json) from tg_users t left join profiles p on p.id = t.user_id where (p.role = 'owner' or t.sees_subs) and not t.blocked
$$;
revoke all on function public.tg_subs(bigint), public.tg_owner_chats() from public, anon, authenticated;
grant execute on function public.tg_subs(bigint), public.tg_owner_chats() to service_role;
