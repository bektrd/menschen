-- diePerspektive: reytingga Lesen qo'shiladi.
-- live.sql dan keyin ishga tushiring. Qayta ishga tushirish xavfsiz.
-- p_kind = 'all' | 'vocab' | 'grammar' | 'lesen'
--   vocab   — Wortschatz testlari (grammatika va lesen kirmaydi)
--   grammar — attempts.mode = 'grammar'
--   lesen   — attempts.mode = 'lesen'
create or replace function public.leaderboard(p_kind text default 'all')
returns table(username text, prefix text, prefix_color text, badge text, role text, last_active timestamptz, tests bigint, questions bigint, seconds bigint)
language sql security definer stable set search_path = public as $$
  select p.username, p.prefix, p.prefix_color, p.badge, p.role, p.last_active,
         count(a.id), coalesce(sum(a.total), 0)::bigint, coalesce(sum(a.duration), 0)::bigint
  from public.profiles p join public.attempts a on a.user_id = p.id
  where not p.blocked
    and (coalesce(p_kind, 'all') = 'all'
         or (p_kind = 'grammar' and a.mode = 'grammar')
         or (p_kind = 'lesen' and a.mode = 'lesen')
         or (p_kind = 'vocab' and a.mode not in ('grammar', 'lesen')))
  group by p.id order by 7 desc, 9 desc limit 10 $$;
revoke all on function public.leaderboard(text) from public, anon;
grant execute on function public.leaderboard(text) to authenticated;
