-- diePerspektive: DO'STLAR. ball.sql dan keyin ishga tushiring. Qayta ishga tushirish xavfsiz.
-- Juftlik bitta qatorda saqlanadi: a < b. status: pending (so'rov) | accepted (do'st).

create table if not exists public.friendships(
  a uuid not null references auth.users(id) on delete cascade,
  b uuid not null references auth.users(id) on delete cascade,
  requester uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (a, b),
  check (a < b)
);
create index if not exists friendships_b on public.friendships(b);
alter table public.friendships enable row level security;
revoke all on public.friendships from anon, authenticated;

create or replace function public._uid_of(p_username text) returns uuid
language sql stable security definer set search_path = public as $$
  select id from profiles where username = lower(trim(both '@' from coalesce(p_username, ''))) and not blocked
$$;
revoke all on function public._uid_of(text) from public, anon, authenticated;

-- so'rov yuborish (agar u sizga allaqachon so'rov yuborgan bo'lsa — darhol do'st bo'lasiz)
create or replace function public.friend_request(p_username text) returns text
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); o uuid := public._uid_of(p_username); f friendships;
begin
  if me is null then raise exception 'not_auth'; end if;
  if o is null then raise exception 'user_not_found'; end if;
  if o = me then raise exception 'friend_self'; end if;
  select * into f from friendships where a = least(me, o) and b = greatest(me, o);
  if f.a is null then
    if (select count(*) from friendships where requester = me and status = 'pending' and created_at > now() - interval '1 day') >= 30 then raise exception 'friend_rate'; end if;
    insert into friendships(a, b, requester) values (least(me, o), greatest(me, o), me); return 'out';
  elsif f.status = 'pending' and f.requester <> me then
    update friendships set status = 'accepted' where a = f.a and b = f.b; return 'friend';
  end if;
  return case when f.status = 'accepted' then 'friend' else 'out' end;
end $$;

create or replace function public.friend_accept(p_username text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); o uuid := public._uid_of(p_username);
begin
  update friendships set status = 'accepted' where a = least(me, o) and b = greatest(me, o) and status = 'pending' and requester = o;
end $$;

-- rad etish / so'rovni bekor qilish / do'stlikdan chiqarish
create or replace function public.friend_remove(p_username text) returns void
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); o uuid;
begin
  select id into o from profiles where username = lower(trim(both '@' from coalesce(p_username, '')));
  delete from friendships where a = least(me, o) and b = greatest(me, o);
end $$;

-- foydalanuvchilar ro'yxati (Do'stlar sahifasi uchun). rel: friend | in (sizga so'rov) | out (siz yuborgansiz) | null
create or replace function public.people(p_q text default '') returns table(
  username text, prefix text, prefix_color text, badge text, role text, last_active timestamptz, avatar_v int, id uuid, rel text, points bigint)
language sql stable security definer set search_path = public as $$
  select p.username, p.prefix, p.prefix_color, p.badge, p.role, p.last_active, p.avatar_v, p.id,
    case when f.status = 'accepted' then 'friend' when f.status = 'pending' and f.requester = auth.uid() then 'out' when f.status = 'pending' then 'in' end,
    coalesce((select sum(a.points) from attempts a where a.user_id = p.id), 0)
  from profiles p
  left join friendships f on f.a = least(auth.uid(), p.id) and f.b = greatest(auth.uid(), p.id)
  where auth.uid() is not null and not p.blocked and p.id <> auth.uid()
    and (coalesce(p_q, '') = '' or p.username like lower(trim(p_q)) || '%' or p.username like '%' || lower(trim(p_q)) || '%')
  order by (f.status is not null and f.requester <> auth.uid() and f.status = 'pending') desc, (f.status = 'accepted') desc nulls last, p.last_active desc nulls last
  limit 200
$$;

create or replace function public.friend_in_count() returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from friendships where status = 'pending' and requester <> auth.uid() and (a = auth.uid() or b = auth.uid())
$$;

revoke all on function public.friend_request(text), public.friend_accept(text), public.friend_remove(text), public.people(text), public.friend_in_count() from public, anon;
grant execute on function public.friend_request(text), public.friend_accept(text), public.friend_remove(text), public.people(text), public.friend_in_count() to authenticated;
