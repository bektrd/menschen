-- diePerspektive: prefiks limiti olib tashlanadi, login (username) o'zgartirish qo'shiladi.
-- Supabase → SQL Editor → New query → hammasini qo'yib Run. Qayta ishga tushirish xavfsiz.

alter table public.profiles add column if not exists username_changed_at timestamptz;

-- 1) Prefiks: endi kunlik limit yo'q (uzunlik, rang va band so'zlar tekshiruvi qoladi)
create or replace function public.set_prefix(p_text text, p_color text) returns int
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and blocked) then raise exception 'not_allowed'; end if;
  p_text := nullif(btrim(coalesce(p_text, '')), '');
  if p_text is not null and char_length(p_text) > 12 then raise exception 'prefix_too_long'; end if;
  if p_text is not null and lower(p_text) in ('admin', 'админ', 'moderator', 'tester', 'support') and not public.is_admin() then raise exception 'prefix_reserved'; end if;
  if p_color is not null and p_color !~ '^#[0-9a-fA-F]{6}$' then raise exception 'bad_color'; end if;
  update public.profiles set prefix = p_text, prefix_color = coalesce(p_color, prefix_color, '#3f6593') where id = auth.uid();
  return null;
end $$;

-- 2) Loginni o'zgartirish (ichki funksiya: profil, kirish manzili, natijalar bir vaqtda yangilanadi)
create or replace function public._rename_user(p_id uuid, p_new text) returns void
language plpgsql security definer set search_path = public as $$
declare v_email text;
begin
  p_new := lower(btrim(coalesce(p_new, '')));
  if p_new !~ '^[a-z0-9_.-]{3,20}$' then raise exception 'username_invalid'; end if;
  if exists (select 1 from public.profiles where username = p_new and id <> p_id) then raise exception 'username_taken'; end if;
  v_email := p_new || '@menschen.app';
  if exists (select 1 from auth.users where lower(email) = v_email and id <> p_id) then raise exception 'username_taken'; end if;
  update public.profiles set username = p_new, username_changed_at = now() where id = p_id;
  update public.attempts set username = p_new where user_id = p_id;
  update auth.users set email = v_email, raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('username', p_new), updated_at = now() where id = p_id;
  update auth.identities set identity_data = identity_data || jsonb_build_object('email', v_email), updated_at = now() where user_id = p_id and provider = 'email';
end $$;
revoke all on function public._rename_user(uuid, text) from public, anon, authenticated;

-- 3) Foydalanuvchi o'z loginini 24 soatda 1 marta o'zgartiradi
create or replace function public.change_username(p_new text) returns timestamptz
language plpgsql security definer set search_path = public as $$
declare pr public.profiles%rowtype;
begin
  select * into pr from public.profiles where id = auth.uid() for update;
  if not found or pr.blocked then raise exception 'not_allowed'; end if;
  if lower(btrim(coalesce(p_new, ''))) = pr.username then return pr.username_changed_at + interval '24 hours'; end if;
  if pr.username_changed_at is not null and pr.username_changed_at > now() - interval '24 hours' then
    raise exception 'username_wait:%', to_char(pr.username_changed_at + interval '24 hours', 'YYYY-MM-DD"T"HH24:MI:SS"Z"');
  end if;
  perform public._rename_user(auth.uid(), p_new);
  return now() + interval '24 hours'; -- keyingi o'zgartirish mumkin bo'lgan vaqt
end $$;

-- 4) Admin istalgan foydalanuvchi loginini cheklovsiz o'zgartiradi
create or replace function public.admin_rename(p_id uuid, p_new text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  perform public._rename_user(p_id, p_new);
end $$;

-- 5) Profil: "keyingi login o'zgartirish vaqti" qo'shildi
create or replace function public.get_profile(p_username text) returns json
language sql security definer stable set search_path = public as $$
  select json_build_object(
    'id', p.id, 'username', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color, 'badge', p.badge,
    'role', p.role, 'bio', p.bio, 'telegram', p.telegram, 'avatar_v', p.avatar_v, 'created', p.created,
    'last_active', p.last_active, 'blocked', p.blocked,
    'premium_until', case when public.is_admin() or p.id = auth.uid() then p.premium_until end,
    'rename_after', case when p.id = auth.uid() and p.username_changed_at > now() - interval '24 hours' then p.username_changed_at + interval '24 hours' end,
    'tests', (select count(*) from public.attempts a where a.user_id = p.id),
    'questions', (select coalesce(sum(total), 0) from public.attempts a where a.user_id = p.id),
    'correct', (select coalesce(sum(correct), 0) from public.attempts a where a.user_id = p.id),
    'seconds', (select coalesce(sum(duration), 0) from public.attempts a where a.user_id = p.id))
  from public.profiles p where p.username = lower(p_username) $$;

revoke all on function public.change_username(text), public.admin_rename(uuid, text), public.get_profile(text), public.set_prefix(text, text) from public, anon;
grant execute on function public.change_username(text), public.admin_rename(uuid, text), public.get_profile(text), public.set_prefix(text, text) to authenticated;
