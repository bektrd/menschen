# Menschen A1.1 lug'at sayti — loyiha qo'llanmasi

Foydalanuvchi: Bekzod (GitHub: `bektrd`). Javoblarni **o'zbek tilida**, qisqa va jadval bilan bering.
O'zgarishlarni bosqichma-bosqich tushuntiring (oldin/keyin solishtiring).

## Nima bu
Menschen A1.1 (Kursbuch) darsligining so'zlarini yodlash uchun test sayti.
- Sayt: https://bektrd.github.io/menschen/ (GitHub Pages, `main` branch, root)
- Oddiy HTML/JS, build yo'q. `push` qilinganda Pages o'zi yangilanadi (1–2 daqiqa).
- Ma'lumotlar: Supabase (loyiha `menschen`), login-parol va natijalar shu yerda.

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `index.html` | Asosiy CSS (sokin, muted ranglar, dark mode), skriptlarni ulaydi. supabase-js UMD versiyasi aniq pin qilingan |
| `app.js` | Butun ilova: hash-router (`#/`, `#/vocab`, `#/vocab/m`, `#/words`, `#/quiz`, `#/result/<id>`, `#/results`, `#/mistakes`, `#/admin`, `#/admin/user/<id>`) |
| `bg.js` | Jonli fon (Alp tog'lari, qal'a, archazor): fasllar (qish/bahor/yoz/kuz zarrachalari va urg'u rangi), Rojdestvo bozori sanasi (`MARKET_FROM`/`MARKET_TO`, hozir 1-dekabr – 1-yanvar), kun/tun rejimi va animatsiya tugmasi uchun `window.BG`. Sinash: `?season=winter\|spring\|summer\|autumn`, `?market=1\|0` |
| `vocab.js` | `window.VOCAB = [{id,u,de,uz,ru,en,e}]` — u=dars (1–12), e=emoji |
| `config.js` | `SUPABASE_URL`, `SUPABASE_KEY` (publishable — ochiq kalit, maxfiy emas) |
| `supabase.sql`, `admin.sql` | Baza sxemasi (SQL Editor'da qo'lda ishga tushirilgan) |

## Qoidalar
1. **`vocab.js`: yangi so'zlarni faqat OXIRIGA qo'shing, mavjud `id`larni hech qachon o'zgartirmang yoki qayta ishlatmang.** Natijalar so'zlarga `id` orqali bog'langan.
2. **3 til (uz/ru/en):** UI matnlari `app.js` dagi `T` obyektida, format `"uzbekcha|русский|english"`. Yangi matn qo'shsangiz, uchala tilda yozing. Dars mavzulari `TT` da.
3. **Hech qachon** `service_role`/`secret` kalitini saytga yoki repoga qo'ymang. Admin huquqlari bazadagi RLS va `is_admin()` funksiyasi bilan tekshiriladi.
4. Baza sxemasini o'zgartirish kerak bo'lsa: SQL'ni alohida `.sql` faylga yozing va Bekzodga Supabase → SQL Editor'da ishga tushirishni ayting (bu yerdan bazaga ulanish yo'q).
5. Tashqi skriptlar faqat aniq versiya bilan (`@2.119.2` kabi), kamida 2 hafta oldin chiqqan versiya.
6. `push` qilishdan oldin: `node --check app.js` va o'zgarishni brauzerda tekshiring (`python -m http.server` → http://localhost:8000). Keyin Bekzodga nima o'zgarganini aytib, `push` uchun ruxsat so'rang.

## Baza (Supabase)
- `attempts(id, user_id, username, created, units, mode, direction, total, correct, answers jsonb)` — `answers`: `[{id, d:'uz-de'|'de-ru'|..., g, ok}]`
- `profiles(id, username, created, last_active, role 'user'|'admin', badge, premium_until)` — ro'yxatdan o'tganda trigger bilan yaratiladi
- RPC: `is_admin()`, `touch_active()`, `leaderboard()`
- Login `username@menschen.app` ko'rinishidagi soxta email bilan ishlaydi ("Confirm email" o'chirilgan).

## Holat va keyingi ishlar
- Tayyor: 357 so'z (12 dars, uz/ru/en tarjimalar), 3 tilli UI, test sozlamalari, xatolar ustida ishlash, natijalar, reyting, admin panel (rol, belgi, premium muddati, natijalarni o'chirish).
- Tarjimalar Claude tomonidan yozilgan, to'liq tekshirilmagan.
- Keyingi: premium nimani ochishini hal qilish; Arbeitsbuch so'zlarini qo'shish; admin panelini 3 tilga o'tkazish; foydalanuvchini o'chirish/parol tiklash (Edge Function kerak).
