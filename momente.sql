-- diePerspektive: Momente A1.1 / A1.2 so'zlari (id 810–2174; Lektion 20 — 2116–2174, 2026-12-28 da qo'shilgan) uchun dars raqami — ball tizimidagi dars koeffitsiyenti shundan olinadi.
-- ball.sql dan keyin. Qayta ishga tushirish xavfsiz.
insert into public.vocab_units(id, u)
select g, r.u from (values
  (810,866,1),
  (867,954,2),
  (955,1004,3),
  (1005,1050,4),
  (1051,1125,5),
  (1126,1174,6),
  (1175,1239,7),
  (1240,1297,8),
  (1298,1378,9),
  (1379,1447,10),
  (1448,1501,11),
  (1502,1541,12),
  (1542,1591,13),
  (1592,1635,14),
  (1636,1704,15),
  (1705,1746,16),
  (1747,1800,17),
  (1801,1869,18),
  (1870,1906,19),
  (1907,1972,21),
  (1973,2014,22),
  (2015,2058,23),
  (2059,2115,24),
  (2116,2174,20)
) r(a, b, u), generate_series(r.a, r.b) g
on conflict (id) do update set u = excluded.u;
