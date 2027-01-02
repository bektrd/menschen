-- ===== «Yashirin so'z» — kun o'yini (2027-01-02) =====
-- friends.sql dan keyin. Qayta ishga tushirish xavfsiz. Har odam kuniga bitta natija: birinchi yozilgani qoladi.
-- So'zning o'zi bazada yo'q (sayt va bot wortlist.js dan oladi). Ball berilmaydi, shuning uchun aldashdan foyda ham yo'q.
create table if not exists public.wort_results(
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  n smallint not null check (n between 1 and 7),        -- nechanchi urinishda topildi, 7 — topilmadi
  hints smallint not null default 0 check (hints between 0 and 2),
  guesses text[] not null,
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);
create index if not exists wort_results_day on public.wort_results(day);
alter table public.wort_results enable row level security;
revoke all on public.wort_results from anon, authenticated;

-- mening natijalarim, bugun hamma qanday o'ynadi va do'stlarim. Do'stlarning urinishlari soni o'zim tugatmagunimcha kelmaydi
create or replace function public.wort_day(p_day date default (now() at time zone 'Asia/Tashkent')::date) returns jsonb
language sql stable security definer set search_path = public as $$
  with me as (select * from wort_results where user_id = auth.uid()),
  dn as (select exists (select 1 from me where day = p_day) ok),
  fr as (select case when f.a = auth.uid() then f.b else f.a end id from friendships f where f.status = 'accepted' and auth.uid() in (f.a, f.b)),
  al as (select w.* from wort_results w join profiles p on p.id = w.user_id where w.day = p_day and not coalesce(p.blocked, false))
  select case when auth.uid() is null then null else jsonb_build_object(
    'hist', coalesce((select jsonb_object_agg(x.day, jsonb_build_array(x.n, x.hints)) from (select * from me order by day desc limit 400) x), '{}'::jsonb),
    'g', (select to_jsonb(guesses) from me where day = p_day),
    'all', (select jsonb_build_object('n', count(*), 'won', count(*) filter (where n < 7), 'avg', round(avg(n) filter (where n < 7), 1)) from al),
    'friends', coalesce((select jsonb_agg(jsonb_build_object('username', p.username, 'prefix', p.prefix, 'prefix_color', p.prefix_color, 'id', p.id, 'avatar_v', p.avatar_v,
        'n', case when dn.ok then al.n end, 'h', case when dn.ok then al.hints end) order by case when dn.ok then al.n end, al.created_at)
      from al join fr on fr.id = al.user_id join profiles p on p.id = al.user_id, dn), '[]'::jsonb)) end
$$;

create or replace function public.wort_save(p_day date, p_guesses text[], p_won boolean, p_hints int default 0) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); td date := (now() at time zone 'Asia/Tashkent')::date; k int := coalesce(array_length(p_guesses, 1), 0); g text;
begin
  if me is null then raise exception 'not_auth'; end if;
  if exists (select 1 from profiles where id = me and blocked) then raise exception 'blocked'; end if;
  if p_day is null or p_day > td or p_day < td - 3 then raise exception 'bad_day'; end if;   -- internet uzilgan bo'lsa, 3 kungacha keyin yozish mumkin
  if k < 1 or k > 6 or (not coalesce(p_won, false) and k < 6) then raise exception 'bad_guesses'; end if;
  foreach g in array p_guesses loop if g is null or g !~ '^[a-zäöüß]{5}$' then raise exception 'bad_guesses'; end if; end loop;
  insert into wort_results(user_id, day, n, hints, guesses) values (me, p_day, case when p_won then k else 7 end, least(2, greatest(0, coalesce(p_hints, 0))), p_guesses) on conflict do nothing;
  return public.wort_day(p_day);
end $$;

-- Admin («O'sish»): oxirgi kunlarda nechta odam o'ynadi
create or replace function public.admin_wort(p_days int default 14) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public.admin_level() < 2 then raise exception 'not_admin'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('d', x.day, 'n', x.n, 'w', x.w) order by x.day desc), '[]'::jsonb)
    from (select day, count(*) n, count(*) filter (where n < 7) w from wort_results group by day order by day desc limit least(60, greatest(1, p_days))) x);
end $$;

revoke all on function public.wort_day(date), public.wort_save(date, text[], boolean, int), public.admin_wort(int) from public, anon;
grant execute on function public.wort_day(date), public.wort_save(date, text[], boolean, int), public.admin_wort(int) to authenticated;
