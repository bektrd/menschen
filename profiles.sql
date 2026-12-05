-- diePerspektive: profillar, prefiks, bio, Telegram, avatar, vaqt, blok, parolni tiklash, sozlamalar
-- Supabase → SQL Editor → New query → hammasini qo'yib Run. Qayta ishga tushirish xavfsiz.

-- 1) Yangi ustunlar
alter table public.profiles
  add column if not exists prefix text,
  add column if not exists prefix_color text,
  add column if not exists prefix_day date,
  add column if not exists prefix_count int not null default 0,
  add column if not exists bio text,
  add column if not exists telegram text,
  add column if not exists avatar_v int not null default 0,
  add column if not exists blocked boolean not null default false;
alter table public.attempts add column if not exists duration int not null default 0;

-- 2) Bloklangan foydalanuvchi natija saqlay olmaydi
drop policy if exists "own insert" on public.attempts;
create policy "own insert" on public.attempts for insert to authenticated
  with check (user_id = auth.uid() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.blocked));

-- 3) Sayt sozlamalari (masalan, "Parolni unutdingizmi?" uchun Telegram havolasi)
create table if not exists public.site_settings(key text primary key, value text);
alter table public.site_settings enable row level security;
drop policy if exists "settings read" on public.site_settings;
drop policy if exists "settings admin write" on public.site_settings;
create policy "settings read" on public.site_settings for select to anon, authenticated using (true);
create policy "settings admin write" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;
insert into public.site_settings(key, value) values ('support_telegram', '') on conflict (key) do nothing;

-- 4) Yordamchi: Telegram manzilini tekshirish (@username yoki https://t.me/username)
create or replace function public.clean_telegram(v text) returns text
language plpgsql immutable set search_path = public as $$
begin
  v := btrim(coalesce(v, ''));
  if v = '' then return null; end if;
  if v ~ '^@?[A-Za-z0-9_]{5,32}$' then return 'https://t.me/' || ltrim(v, '@'); end if;
  if v ~ '^https://t\.me/[A-Za-z0-9_]{5,32}/?$' then return rtrim(v, '/'); end if;
  raise exception 'telegram_invalid';
end $$;

-- 5) O'z prefiksini o'zgartirish: kuniga 3 marta (Toshkent vaqti bo'yicha), oraliq kutish shart emas
create or replace function public.set_prefix(p_text text, p_color text) returns int
language plpgsql security definer set search_path = public as $$
declare today date := (now() at time zone 'Asia/Tashkent')::date; pr public.profiles%rowtype; used int;
begin
  select * into pr from public.profiles where id = auth.uid() for update;
  if not found or pr.blocked then raise exception 'not_allowed'; end if;
  p_text := nullif(btrim(coalesce(p_text, '')), '');
  if p_text is not null and char_length(p_text) > 12 then raise exception 'prefix_too_long'; end if;
  if p_text is not null and lower(p_text) in ('admin', 'админ', 'moderator', 'moderatör', 'tester', 'support') and not public.is_admin() then raise exception 'prefix_reserved'; end if;
  if p_color is not null and p_color !~ '^#[0-9a-fA-F]{6}$' then raise exception 'bad_color'; end if;
  used := case when pr.prefix_day = today then pr.prefix_count else 0 end;
  if used >= 3 then raise exception 'prefix_limit'; end if;
  update public.profiles set prefix = p_text, prefix_color = coalesce(p_color, prefix_color, '#3f6593'), prefix_day = today, prefix_count = used + 1 where id = auth.uid();
  return 2 - used; -- bugun qolgan o'zgartirishlar soni
end $$;

-- 6) O'z bio va Telegram manzilini saqlash
create or replace function public.update_my_profile(p_bio text, p_telegram text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and blocked) then raise exception 'not_allowed'; end if;
  p_bio := nullif(btrim(coalesce(p_bio, '')), '');
  if p_bio is not null and char_length(p_bio) > 300 then raise exception 'bio_too_long'; end if;
  update public.profiles set bio = p_bio, telegram = public.clean_telegram(p_telegram) where id = auth.uid();
end $$;

-- 7) Avatar versiyasi (rasm yuklangach yoki o'chirilgach chaqiriladi)
create or replace function public.set_my_avatar(p_has boolean) returns int
language sql security definer set search_path = public as $$
  update public.profiles set avatar_v = case when p_has then avatar_v + 1 else 0 end where id = auth.uid() returning avatar_v $$;

-- 8) Har kim ko'ra oladigan profil (parol, email kabi narsalar qaytarilmaydi)
create or replace function public.get_profile(p_username text) returns json
language sql security definer stable set search_path = public as $$
  select json_build_object(
    'id', p.id, 'username', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color, 'badge', p.badge,
    'role', p.role, 'bio', p.bio, 'telegram', p.telegram, 'avatar_v', p.avatar_v, 'created', p.created,
    'last_active', p.last_active, 'blocked', p.blocked,
    'premium_until', case when public.is_admin() or p.id = auth.uid() then p.premium_until end,
    'prefix_left', case when p.id = auth.uid() then 3 - (case when p.prefix_day = (now() at time zone 'Asia/Tashkent')::date then p.prefix_count else 0 end) end,
    'tests', (select count(*) from public.attempts a where a.user_id = p.id),
    'questions', (select coalesce(sum(total), 0) from public.attempts a where a.user_id = p.id),
    'correct', (select coalesce(sum(correct), 0) from public.attempts a where a.user_id = p.id),
    'seconds', (select coalesce(sum(duration), 0) from public.attempts a where a.user_id = p.id))
  from public.profiles p where p.username = lower(p_username) $$;

-- 9) Reyting: prefiks, belgi va umumiy vaqt bilan (bloklanganlar ko'rinmaydi)
drop function if exists public.leaderboard();
create or replace function public.leaderboard()
returns table(username text, prefix text, prefix_color text, badge text, role text, tests bigint, questions bigint, seconds bigint)
language sql security definer stable set search_path = public as $$
  select p.username, p.prefix, p.prefix_color, p.badge, p.role, count(a.id), coalesce(sum(a.total), 0)::bigint, coalesce(sum(a.duration), 0)::bigint
  from public.profiles p join public.attempts a on a.user_id = p.id
  where not p.blocked group by p.id order by 6 desc, 8 desc limit 10 $$;

-- 10) Admin: profilni to'liq tahrirlash (cheklovlarsiz)
create or replace function public.admin_update_profile(p_id uuid, p_prefix text, p_prefix_color text, p_bio text, p_telegram text, p_badge text, p_role text, p_premium timestamptz) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if p_role not in ('user', 'admin') then raise exception 'bad_role'; end if;
  if p_id = auth.uid() and p_role <> 'admin' then raise exception 'cannot_demote_self'; end if;
  if p_prefix_color is not null and p_prefix_color !~ '^#[0-9a-fA-F]{6}$' then raise exception 'bad_color'; end if;
  update public.profiles set
    prefix = left(nullif(btrim(coalesce(p_prefix, '')), ''), 12), prefix_color = coalesce(p_prefix_color, prefix_color),
    bio = left(nullif(btrim(coalesce(p_bio, '')), ''), 300), telegram = public.clean_telegram(p_telegram),
    badge = left(nullif(btrim(coalesce(p_badge, '')), ''), 12), role = p_role, premium_until = p_premium
  where id = p_id;
end $$;

-- 11) Admin: bloklash / blokdan chiqarish (bloklangan foydalanuvchi saytga kira olmaydi)
create or replace function public.admin_set_blocked(p_id uuid, p_blocked boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if p_id = auth.uid() then raise exception 'cannot_block_self'; end if;
  update public.profiles set blocked = p_blocked where id = p_id;
  update auth.users set banned_until = case when p_blocked then 'infinity'::timestamptz else null end where id = p_id;
end $$;

-- 12) Admin: foydalanuvchiga yangi parol qo'yish (eski parolni hech kim ko'ra olmaydi — u shifrlangan)
create or replace function public.admin_set_password(p_id uuid, p_password text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.is_admin() then raise exception 'not_admin'; end if;
  if char_length(coalesce(p_password, '')) < 6 then raise exception 'password_too_short'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')), updated_at = now() where id = p_id;
end $$;

-- 13) Ruxsatlar
revoke all on function public.set_prefix(text, text), public.update_my_profile(text, text), public.set_my_avatar(boolean),
  public.get_profile(text), public.leaderboard(), public.admin_update_profile(uuid, text, text, text, text, text, text, timestamptz),
  public.admin_set_blocked(uuid, boolean), public.admin_set_password(uuid, text) from public, anon;
grant execute on function public.set_prefix(text, text), public.update_my_profile(text, text), public.set_my_avatar(boolean),
  public.get_profile(text), public.leaderboard(), public.admin_update_profile(uuid, text, text, text, text, text, text, timestamptz),
  public.admin_set_blocked(uuid, boolean), public.admin_set_password(uuid, text) to authenticated;

-- 14) Avatar rasmlari uchun ombor: har kim faqat o'z papkasiga (maks. 300 KB, JPEG/WebP)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 307200, array['image/jpeg', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 307200, allowed_mime_types = array['image/jpeg', 'image/webp'];
drop policy if exists "avatar read" on storage.objects;
drop policy if exists "avatar own insert" on storage.objects;
drop policy if exists "avatar own update" on storage.objects;
drop policy if exists "avatar own delete" on storage.objects;
create policy "avatar read" on storage.objects for select to authenticated using (bucket_id = 'avatars');
create policy "avatar own insert" on storage.objects for insert to authenticated with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatar own update" on storage.objects for update to authenticated using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text) with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "avatar own delete" on storage.objects for delete to authenticated using (bucket_id = 'avatars' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
