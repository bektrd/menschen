-- diePerspektive: "Bu savolda xato bor" — foydalanuvchilar savol/tarjimadagi xatoni belgilaydi, admin ko'radi.
-- tgbot.sql dan keyin (adminlarga bot orqali xabar boradi). Qayta ishga tushirish xavfsiz.

create table if not exists public.item_reports(
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  item text not null,              -- so'z id (810), 'g13-f2', 's5-3', 'h1-2-07', 'L…'
  kind text not null,              -- vocab | grammar | lesen | saetze | hoeren | artikel
  reason text not null,            -- tr | two | audio | other
  ctx jsonb not null default '{}', -- savol, to'g'ri javob, foydalanuvchi javobi, variantlar
  note text not null default '',
  created timestamptz not null default now(),
  resolved_at timestamptz,
  resolved_by uuid
);
create index if not exists item_reports_open on public.item_reports(created desc) where resolved_at is null;
alter table public.item_reports enable row level security;
revoke all on public.item_reports from anon, authenticated;

create or replace function public.report_item(p_item text, p_kind text, p_reason text, p_ctx jsonb, p_note text)
returns bigint language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); rid bigint; un text;
begin
  if me is null then raise exception 'not_auth'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  if coalesce(p_item, '') = '' or length(p_item) > 40 then raise exception 'bad_item'; end if;
  if p_kind not in ('vocab', 'grammar', 'lesen', 'saetze', 'hoeren', 'artikel') then raise exception 'bad_kind'; end if;
  if p_reason not in ('tr', 'two', 'audio', 'other') then raise exception 'bad_reason'; end if;
  if (select count(*) from item_reports where user_id = me and created > now() - interval '1 day') >= 30 then raise exception 'report_rate'; end if;
  -- bir odam bitta savolga bir xil sababni qayta-qayta yubormasin
  select id into rid from item_reports where user_id = me and item = p_item and kind = p_kind and resolved_at is null;
  if rid is not null then
    update item_reports set reason = p_reason, note = left(coalesce(p_note, ''), 500), ctx = coalesce(p_ctx, '{}'), created = now() where id = rid;
    return rid;
  end if;
  insert into item_reports(user_id, item, kind, reason, ctx, note)
  values (me, p_item, p_kind, p_reason, coalesce(p_ctx, '{}'::jsonb), left(coalesce(p_note, ''), 500)) returning id into rid;
  -- adminlarga bot orqali qisqa xabar (bot ulangan bo'lsa)
  select username into un from profiles where id = me;
  begin
    perform public._tg_push(a.id, 'report', jsonb_build_object('from', un, 'item', p_item, 'q', left(coalesce(p_ctx->>'q', ''), 120), 'note', left(coalesce(p_note, ''), 200)), 'report', interval '30 minutes')
    from profiles a where a.role = 'admin' and a.id <> me;
  exception when others then null;   -- bot bo'lmasa ham xabar saqlanadi
  end;
  return rid;
end $$;

create or replace function public.admin_reports(p_open boolean default true)
returns table(id bigint, username text, item text, kind text, reason text, ctx jsonb, note text, created timestamptz, resolved_at timestamptz, same int)
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  return query
    select r.id, p.username, r.item, r.kind, r.reason, r.ctx, r.note, r.created, r.resolved_at,
      (select count(*)::int from item_reports r2 where r2.item = r.item and r2.kind = r.kind and r2.resolved_at is null)
    from item_reports r left join profiles p on p.id = r.user_id
    where (p_open and r.resolved_at is null) or (not p_open and r.resolved_at is not null)
    order by r.created desc limit 300;
end $$;

create or replace function public.admin_resolve_report(p_id bigint, p_all boolean default false)
returns int language plpgsql security definer set search_path = public as $$
declare n int; it text; k text;
begin
  if not is_admin() then raise exception 'not_admin'; end if;
  select item, kind into it, k from item_reports where id = p_id;
  update item_reports set resolved_at = now(), resolved_by = auth.uid()
  where resolved_at is null and (id = p_id or (p_all and item = it and kind = k));
  get diagnostics n = row_count; return n;
end $$;

create or replace function public.admin_report_count() returns int
language sql stable security definer set search_path = public as $$
  select case when is_admin() then (select count(*)::int from item_reports where resolved_at is null) else 0 end
$$;

revoke all on function public.report_item(text, text, text, jsonb, text), public.admin_reports(boolean),
  public.admin_resolve_report(bigint, boolean), public.admin_report_count() from public, anon;
grant execute on function public.report_item(text, text, text, jsonb, text), public.admin_reports(boolean),
  public.admin_resolve_report(bigint, boolean), public.admin_report_count() to authenticated;
