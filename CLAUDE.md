# diePerspektive — Menschen A1.1 lug'at sayti, loyiha qo'llanmasi

Foydalanuvchi: Bekzod (GitHub: `bektrd`). Javoblarni **o'zbek tilida**, qisqa va jadval bilan bering.
O'zgarishlarni bosqichma-bosqich tushuntiring (oldin/keyin solishtiring).

## Nima bu
**diePerspektive** — nemis tili A1 va A2 uchun sayt va ilova (PWA, Telegram Mini App): kunlik dars, yo'l xaritasi, lug'at (Menschen A1.1–A2.2, Momente A1), grammatika, Lesen, Hören, gaplar, imtihon variantlari, Arena.
- Sayt: https://bektrd.github.io/menschen/ (GitHub Pages, `main` branch, root)
- Oddiy HTML/JS, build yo'q. `push` qilinganda Pages o'zi yangilanadi (1–2 daqiqa).
- Ma'lumotlar: Supabase (loyiha `menschen`), login-parol va natijalar shu yerda.

## Fayllar
| Fayl | Vazifasi |
|---|---|
| `index.html` | Faqat ulanishlar: meta/OG, iPhone splash, shrift preload, mavzuni darhol qo'yadigan skript, yuklanish oynasi (`#loader`, uslubi ham shu yerda), `style.css` (`body` boshida: logo CSS kelmasdan oldin chiqadi). Skriptlar tartibi muhim: `ui, bg, config, vocab, grammar, grammar-m, grammar-a2, saetze, saetze2, exam, learn, hoeren, lesen, supabase-js (aniq versiya), kurs, mashq, marker, zeitung, wortlist, wort, mock, app` |
| `style.css` | **Butun CSS (Dizayn 3.0).** Boshida tokenlar (`:root`, `[data-theme=dark]`), keyin `/* ---- */` izohli bo'limlar. Ranglarni faqat tokenlar orqali bering |
| `app.js` | Asosiy ilova: hash-router `route()`, tepa menyu va pastki tablar, bosh sahifa, testlar, natijalar, reyting, profil, do'stlar, xabarlar, Arena, imtihon, admin, Telegram |
| `kurs.js` | Kunlik dars, boshlash savollari, yo'l xaritasi, dars sahifasi, qidiruv, ilova sahifasi, sahifa animatsiyalari. `app.js` dan **oldin** ulanadi: yuklanishda faqat `window.*` ga tegadi. Matnlari `window.T2` da |
| `mashq.js` | Gaplar (yozish mashqi), Der·Die·Das, har bo'limning o'z «Xatolar ustida ishlash»i, imtihon xatolari (pastda «Yozish mashqlari va xatolar»). `kurs.js` dan keyin, `app.js` dan **oldin** ulanadi. Matnlari ham `window.T2` da |
| `marker.js` | Rangli marker va kalit so'zlarni bo'yash (pastda «Rangli marker»). `mashq.js` dan keyin, `mock.js` dan **oldin** ulanadi |
| `mock.js` | telc B1 mock: kod, qoidalar, variant, 4 qism, natija, kodlar paneli, Sprechen'dagi jonli suhbat (pastda «telc mock»). `mashq.js` dan keyin, `app.js` dan **oldin** ulanadi, matnlari `window.T2` da. **Test matni bu faylda yo'q va bo'lmasin** |
| `ui.js` | Avtomatik yasaladi (`tools/ui/build_ui.py`): `window.ICONS` — Lucide ikonkalari, `window.PHC` — rasmli kartochka ranglari |
| `bg.js` | Kun/tun mavzusi va mavsumiy zarrachalar (qishda qor) canvasi `#fxFront`; `window.BG`. Sinash: `?season=spring\|summer\|autumn\|winter` |
| `assets/` | `ph/` — fotosuratlar (`CREDITS.md`), `f/` — shriftlar, `splash/` — iPhone ochilish ekranlari, `shots/` va `app-shot.webp` — ilova skrinshotlari, `og.jpg`, `qr.svg`, `icon-*.png`, `logo*`. `hero.jpg/webp` — eski brend rasmi (hozir sahifada yo'q, o'chirmang) |
| `android/`, `app/diePerspektive.apk` | Android ilovasi: manba va tayyor imzolangan fayl (pastda «Android ilovasi» bo'limi). `.github/workflows/android.yml` — yig'ish va emulatorda sinov |
| `vocab.js` | `window.VOCAB = [{id,u,de,uz,ru,en,e}]` — u=dars (1–12), e=emoji |
| `grammar.js` | `window.GRAMMAR` — lektionlar bo'yicha grammatika qoidalari va mashqlar (pastda "Grammatika" bo'limi) |
| `grammar-m.js` | Momente A1.1 va A1.2 grammatikasi. **Avtomatik yasaladi** (`python3 tools/momente/build.py`), qo'lda tahrirlamang: matn `tools/momente/m1–m4.txt` da (pastda «Momente grammatikasi») |
| `grammar-a2.js` | Menschen A2 grammatikasi. **Avtomatik yasaladi**, manba `tools/menschen/` (pastda «Menschen A2») |
| `zeitung.js` | Lesen: gazeta sahifalari, kartochka, test (pastda «Lesen: gazeta»). `marker.js` dan keyin, `mock.js` dan **oldin** ulanadi, matnlari `window.T2` da |
| `wort.js`, `wortlist.js` | «Yashirin so'z» kun o'yini (pastda). `zeitung.js` dan keyin, `mock.js` dan **oldin**. `wortlist.js` **avtomatik yasaladi** (`python3 tools/wort/build.py`), uni bot ham o'qiydi |
| `config.js` | `SUPABASE_URL`, `SUPABASE_KEY` (publishable — ochiq kalit, maxfiy emas) |
| `supabase.sql`, `admin.sql` | Baza sxemasi (SQL Editor'da qo'lda ishga tushirilgan) |
| `profiles.sql` | Profil, prefiks, blok, parol tiklash, avatar ombori, `site_settings`. Qayta ishga tushirish xavfsiz |
| `account.sql` | Prefiks limitini olib tashlaydi, login o'zgartirish (`change_username`, `admin_rename`). `profiles.sql` dan keyin ishga tushiriladi |
| `panel.sql` | Reyting turlari (`leaderboard(p_kind)`), `admin_set_role`, `admin_delete_user`. `account.sql` dan keyin |
| `messages.sql` | Xabarlar jadvali va funksiyalari, `report_telegram` sozlamasi. `panel.sql` dan keyin |
| `saetze.js`, `saetze2.js` | Gaplar: A1 (600 ta) va A2 (600 ta). `saetze2.js` **avtomatik yasaladi** (`python3 tools/saetze/build_a2.py`, matn `tools/saetze/a21.txt`, `a22.txt`). `saetze.js` formatini o'zgartirmang: kun so'zi misoli (sayt va bot) ham shundan olinadi |
| `lesen.js` | `window.LESEN` — 30 ta gazeta maqolasi, `window.LESEN_X` — xato variantlar ma'nosi. **Avtomatik yasaladi** (`python3 tools/lesen/build.py`, manba `tools/lesen/NN.txt`) |
| `activity.sql` | Saytdagi vaqt (`heartbeat`), kunlik/haftalik/oylik seriya (`activity_of`). `messages.sql` dan keyin |
| `live.sql` | Jonli o'yin: xonalar, takliflar, ball, chat. `activity.sql` dan keyin |
| `reyting.sql` | Reytingga Lesen qo'shadi (`leaderboard(p_kind)`: all / vocab / grammar / lesen). `live.sql` dan keyin |
| `ball.sql` | **Ball tizimi**: `attempts.points/kind` (trigger hisoblaydi), `item_progress`, `vocab_units`, `leaderboard2(kind, period, scope)`, `profile_stats`, `gold_user`, `rescore_all()`. `reyting.sql` dan keyin |
| `friends.sql` | Do'stlar: `friendships`, `friend_request/accept/remove`, `people(q)`, `friend_in_count`. `ball.sql` dan keyin |
| `tgbot.sql` | Telegram: akkaunt ulash (`tg_link_start`, `my_tg`), parol tiklash (`pw_resets`, `tg_pw_*`), bildirishnoma navbati (`tg_outbox` + triggerlar), kunlik eslatma (pg_cron 15:00 UTC). `friends.sql` dan keyin |
| `a2.sql` | Menschen A2 so'zlarining dars raqami (25–48), `build_v.py` yasaydi. `momente.sql` dan keyin |
| `plan.sql` | `profiles.plan` va `set_my_plan(p)`, seriya qoidasi (`_activity`), `admin_plan_stats()`. `levels.sql` dan keyin |
| `tglist.sql` | Telegram obunachilar ro'yxati (faqat Bosh admin): `admin_tg_list()`, ulanmaganlarga eslatma `admin_tg_ask()`. `levels.sql` va `tgbot.sql` dan keyin |
| `rol.sql` | Admin belgisi faqat adminlarga ko'rinadi: `_role_vis()` va uni ishlatadigan `get_profile`, `leaderboard`, `leaderboard2`, `people`, `my_threads`. `levels.sql` dan keyin |
| `mock.sql` | telc mock: `mocks`, `mock_codes`, `mock_parts`, `mock_tries` va hamma `mock_*` funksiyalar. `rol.sql` dan keyin |
| `mock2.sql` | telc mock: AI navbati (`ai_n`, `ai_next`, `mock_rec`, cron `mock-ai-retry`), `mock_live_ok(p_id, p_teil)`, `mock_probe`, `mock_sp_err`. `mock.sql` dan keyin |
| `wort.sql` | «Yashirin so'z»: `wort_results`, `wort_day`, `wort_save`, `admin_wort`. `friends.sql` va `levels.sql` dan keyin |
| `supabase/functions/tg-bot` | Bot (`index.ts`, matnlar `texts.ts`, obunachilar ro'yxati `subs.ts`; Supabase'da nomi **`quick-endpoint`**, webhook shu yerda): /start, /parol, /stop, /on, /help, admin tasdiqlash tugmalari, navbatni yuborish |
| `supabase/functions/mock-ai` | telc mock: Schreiben va Sprechen'ni baholash, jonli suhbat uchun vaqtinchalik kalit |
| `supabase/functions/tg-site` | Saytdan chaqiriladi: Mini App initData tekshirib akkauntni ulash (`link`), kod bilan parolni yangilash (`reset`) |

## Qoidalar
1. **`vocab.js`: yangi so'zlarni faqat OXIRIGA qo'shing, mavjud `id`larni hech qachon o'zgartirmang yoki qayta ishlatmang.** Natijalar so'zlarga `id` orqali bog'langan.
2. **3 til (uz/ru/en):** UI matnlari `app.js` dagi `T` va `kurs.js`, `mashq.js` dagi `window.T2` obyektida, format `"uzbekcha|русский|english"`. Yangi matn qo'shsangiz, uchala tilda yozing. Dars mavzulari `TT` da.
3. **Hech qachon** `service_role`/`secret` kalitini saytga yoki repoga qo'ymang. Admin huquqlari bazadagi RLS va `is_admin()` funksiyasi bilan tekshiriladi.
4. Baza sxemasini o'zgartirish kerak bo'lsa: SQL'ni alohida `.sql` faylga yozing va (Supabase ulangan bo'lsa) o'zingiz migratsiya qilib qo'llang; ulanish bo'lmasa Bekzodga SQL Editor'da ishga tushirishni ayting.
5. Tashqi skriptlar faqat aniq versiya bilan (`@2.119.2` kabi), kamida 2 hafta oldin chiqqan versiya.
6. `push` qilishdan oldin: `node --check app.js` va o'zgarishni brauzerda tekshiring (`python -m http.server` → http://localhost:8000). Bekzod ishni boshidan oxirigacha (tahrir, deploy, push) Claude o'zi qilishini xohlaydi — tekshirib, push qiling va nima o'zgarganini qisqa ayting.

## Baza (Supabase)
- `attempts(id, user_id, username, created, units, mode, direction, total, correct, answers jsonb)` — `answers`: `[{id, d:'uz-de'|'de-ru'|..., g, ok}]`
- `profiles(id, username, created, last_active, role 'user'|'admin', badge, premium_until)` — ro'yxatdan o'tganda trigger bilan yaratiladi
- `profiles` qo'shimcha ustunlari: `prefix, prefix_color, prefix_day, prefix_count, bio, telegram, avatar_v, blocked`; `attempts.duration` (soniya)
- `site_settings(key, value)` — hamma o'qiydi, faqat admin yozadi (`support_telegram`)
- RPC: `is_admin()`, `touch_active()`, `leaderboard()` (bloklanganlarsiz, vaqt bilan), `get_profile`, `set_prefix`, `update_my_profile`, `set_my_avatar`, `admin_update_profile`, `admin_set_blocked`, `admin_set_password`
- Storage: `avatars` bucket, har kim faqat `<uid>/` papkasiga, maks. 300 KB, JPEG/WebP
- Login `username@menschen.app` ko'rinishidagi soxta email bilan ishlaydi ("Confirm email" o'chirilgan).

## Profil, prefiks, blok, parol
- **Profil** (`#/me`, `#/u/<username>`): bio (≤300 belgi), Telegram (`@user` yoki `https://t.me/user`), avatar, statistika (testlar, savollar, to'g'ri javoblar, umumiy vaqt). `get_profile` parol/email qaytarmaydi; `premium_until` faqat egasi va adminga ko'rinadi.
- **Prefiks**: ≤12 belgi, rang `#rrggbb`. Limit yo'q (`account.sql` dan keyin), tekshiruv `set_prefix` da serverda. `admin`, `moderator`, `support` kabi so'zlar faqat adminga. Admin cheklovsiz o'zgartiradi.
- **Blok**: `admin_set_blocked` — `profiles.blocked` + `auth.users.banned_until = infinity`, ya'ni saytga kira olmaydi, natija saqlay olmaydi, reytingda ko'rinmaydi. Admin o'zini bloklay olmaydi.
- **Parol tiklash**: email yo'q, shuning uchun "Parolni unutdingizmi?" admin Telegram'iga yo'naltiradi (`site_settings.support_telegram`). Admin `admin_set_password` bilan yangi parol qo'yadi (≥6 belgi); eski parolni hech kim ko'ra olmaydi.

## Holat va keyingi ishlar
- Tayyor: «Yashirin so'z» kun o'yini; telc B1 mock (1–10-variantlar, kod bilan); Menschen A1.1 (357 so'z), A1.2 (452), A2.1 (466), A2.2 (474), Momente A1 (1365), grammatika (Menschen 48 dars, Momente 24 dars), 30 gazeta maqolasi (Lesen, B1–B2), 1200 gap (A1.1–A2.2), 240 audio (A1.1–A2.2), 25 imtihon varianti, 12 video dars, kunlik dars va yo'l xaritasi, Arena, bot, admin panel.
- Tarjimalar Claude tomonidan yozilgan, to'liq tekshirilmagan.
- Keyingi: Google Play (Android ilovasi tayyor, hisob kerak); A1.2 (13–24) uchun video darslar; premium nimani ochishini hal qilish; admin panelini 3 tilga o'tkazish.

## Darsliklar (Wortschatz bo'limlari)
- **Yangi so'z qo'shish tartibi:** `vocab.js` oxiriga (id, u, b, de, uz, e, ru, en, `c` — mavzu, kerak bo'lsa `g` — sinonim guruhi) → `vocab_units` ga (Supabase va `.sql` fayl) → `python3 tools/build_w.py <id…>` (ovoz) → `node tools/optcheck.js app.js new` → `index.html` dagi so'z soni va versiya.
- `vocab.js` boshida `window.BOOKS` ro'yxati bor: `{ id: 'a1.1', name: 'Menschen', level: 'A1.1' }`. `soon: true` bo'lsa, kartochka "Tez orada" bo'lib turadi va ochilmaydi.
- Yangi darslik qo'shish: `BOOKS` dagi yozuvdan `soon` ni olib tashlang, so'zlarni `VOCAB` oxiriga yangi `id` bilan va `"b": "a1.2"` bilan qo'shing. `b` yo'q so'zlar birinchi darslikka tegishli.
- Dars mavzulari (`TT`) faqat birinchi darslik uchun. Boshqa darsliklar uchun `BOOKS` yozuviga `topics: { uz: {13: '...'}, ru: {...}, en: {...} }` qo'shing (A1.2 da bor).
- A1.2 (`"b": "a1.2"`, id 358–809): darslar raqami kitobdagidek 13–24. Bir xil ma'noli ikki so'z (masalan `Rezept` — taom va shifokor retsepti) `de` qatorida qavsdagi izoh bilan ajratilgan.
- Yo'llar: `#/vocab` darsliklar ro'yxati, `#/vocab/<id>` test sozlamalari, `#/words/<id>` so'zlar ro'yxati.

## Akkaunt qoidalari (account.sql)
- Prefiksni cheklovsiz o'zgartirish mumkin (kunlik limit olib tashlangan).
- Login: user 24 soatda 1 marta (`change_username`), admin cheklovsiz (`admin_rename`). Login o'zgarganda `auth.users.email` ham `<login>@menschen.app` ga o'zgaradi.
- **Chiqish faqat shu qurilmada**: `SB.auth.signOut({ scope: 'local' })`. `scope` yozilmasa Supabase hamma qurilmadagi kirishni o'chiradi: 30-dekabrda telefonda chiqilgani uchun kompyuterdagi mock suhbati ulanmay qolgan edi.
- Parol: admin `admin_set_password` bilan vaqtinchalik parol qo'yadi, user profilida joriy parolni kiritib o'zinikiga almashtiradi (`auth.updateUser`).
- Ro'yxatdan o'tishda faqat 6+ belgili parol va 2 marta kiritish talab qilinadi. Login: 3–20 ta lotin harf, raqam, `_ . -`; ro'yxatdan o'tish va login o'zgartirishda nuqta boshida, oxirida yoki ketma-ket bo'lmaydi (`LOGIN_OK`). Kirishda eski qoida qoladi.
- Ro'yxatdan o'tish: Supabase sessiya bersa qayta kirmaydi; kirish o'xshamasa "Akkaunt ochildi" deb kirish sahifasiga o'tadi (`REGDONE`). Server xatolari `authErr()` orqali uz/ru/en matnga aylanadi (limit, internet, kuchsiz parol, server). Tekshiruv boti: `../tools/reg-bot.mjs`.

## Grammatika (grammar.js)
- `window.GRAMMAR['a1.1'] = [{ u, name, points: [{ t, x, tbl, ex, tip }], mc, fill }]`. Tushuntirish va mashqlar mustaqil yozilgan (kitobdan ko'chirilmagan).
- `t / x / tip` = `{ uz, ru, en }` (HTML: `<b>`, `<i>`, `<br>`). `ex` = `[nemischa, uz, ru, en]`. `tbl` = `{ h: [...], r: [[...]] }`.
- `mc`: `[savol_bilan_'___', [variantlar], to'g'ri_indeks]`. Mashq sahifasi variantlarni aralashtirmaydi — to'g'ri javobni har xil o'ringa qo'ying (A1.2 da 4 ta variant, o'rtadan yuqori qiyinlik). `fill`: `[savol, 'javob|muqobil_javob']` (umlaut o'rniga ae/oe/ue ham qabul qilinadi).
- Yangi darslik grammatikasi: `GRAMMAR['a1.2'] = [...]` qo'shing va `BOOKS` dagi `soon` ni olib tashlang.
- Yo'llar: `#/grammar` darsliklar, `#/grammar/<id>` lektionlar, `#/grammar/<id>/<u>` qoida + mashqlar (A: tanlash, B: to'ldirish, C: test).
- Savollar banki: har darsda 20 ta `mc` + 20 ta `fill` (`grammar.js` oxiridagi qo'shimcha blok ularni massivlar oxiriga qo'shadi). Mashq sahifasi har kirishda bankdan tasodifiy 8 + 8 savol ko'rsatadi.
- Test (`gRound`): bank foydalanuvchi + dars bo'yicha bir marta seed bilan aralashtirilib, 5 talik bo'laklarga bo'linadi. 1–3-urinish — har safar yangi bo'lak, 4-urinish — 80% yangi + 20% eski, 5+ — hammasi aralash. Urinish soni = max(bazadagi saqlangan testlar, `localStorage.mz_gtry_<login>_<kitob>_<u>`).
- Test natijasi `attempts` ga `mode: 'grammar'`, `direction: <kitob id>`, `units: 'A1.1 · L6'` bilan saqlanadi; `answers` ichida `{ d: 'g', q, a, g, ok }`.

## Reyting va admin (panel.sql)
- `leaderboard(p_kind)`: `'all' | 'vocab' | 'grammar'`. Tablar: 🔥 Umumiy, 📚 Wortschatz, ✍️ Grammatik; onlayn nuqta (`last_active` < 3 daqiqa).
- Titullar (`titlesOf`): har bir reytingning top-3 i shu reyting stikerini oladi. Umumiy tabda odamning barcha titullari, boshqa tablarda faqat shu tabniki. Sahifa uchala reytingni birga yuklaydi (`LBC`).
- Admin foydalanuvchi sahifasi (`#/admin/user/<id>`): `admin_set_role`, `admin_set_blocked`, `admin_set_password`, `admin_delete_user`, natijalarni o'chirish.

## Interfeys
- Har sahifada "← Orqaga" (`#crumb`, `route()` ichidagi `par` xaritasi), pastki tablarning bosh sahifalarida ko'rinmaydi (`crumb(href, root)`). Orqaga qaytganda sahifa oldingi joyidan ochiladi (`HST`, `HSY`). Testdan chiqishda tasdiq so'raladi.
- Foydalanuvchi menyusi: nav'dagi ism → Profilim, Xabarlar, Do'stlar, Natijalarim, Kunlik reja (`#/start`), Parolni o'zgartirish (`#/me/pw`), Admin, Fon animatsiyasi, Ilovani o'rnatish (`#/app`), Xatolik haqida xabar, Chiqish. Telefonda til va kun/tun ham shu yerda; shu havolalar Profil sahifasida ham bor (`meLinks()`). Menyu `#umMenu` `body` ichida (nav ichida emas), `position:fixed` va JS bilan tugma ostiga, ekran chegarasidan chiqmaydigan qilib joylashadi.
- Yuklanish oynasi (`#loader`, 2026-12-30): «Moment…» o'rnida logo va ostida `diePerspektive` harflari navbat bilan yorishadi. Uslubi `index.html` ichida: `style.css` kelmasdan oldin ham ko'rinadi. `.boot` — sayt endi ochilyapti (fon to'liq yopiq). `busy(on, matn, darhol)` / `withBusy(promise, matn)`: matn berilsa ("Kirilmoqda…") logo ostida chiqadi, berilmasa "Yuklanmoqda…" faqat ekran o'quvchiga (`.vh`); 7 soniyadan oshsa "Internet sekinroq…" qo'shiladi. Bo'lim pardasi (`CV`) ochiq bo'lsa, loader chiqmaydi.
- Tarjimon (`TR`): o'ng pastki burchakdagi to'q sariq tugma (`#trFab`), panel `#trPanel`. Sahifa almashmaydi, shuning uchun test/o'qish jarayoni saqlanadi. Telefonda "orqaga" panelni yopadi (`history.pushState`). Input bosilganda tugma yashirinadi. Avval `vocab.js` dan qidiradi, keyin onlayn: `translate.googleapis.com` (gtx), u ishlamasa `api.mymemory.translated.net`, ikkalasi ham bo'lmasa Google Translate havolasi.
- Xatolik haqida xabar: har sahifa pastida (`#foot`) va menyuda. Telegram havolasi `site_settings.report_telegram` (bo'sh bo'lsa `support_telegram`), `?text=` bilan sahifa manzili, login va qurilma tayyor yoziladi. Skrinshotni foydalanuvchi o'zi biriktiradi.
- Oyna (modal): `modal(html)` / `closeModal()`.
- Umlaut tugmalari (`umBar()`): yozish maydonlari ostida ä ö ü ß, bosilganda oxirgi tanlangan maydonga qo'shiladi; ostida "ae, oe, ue, ss ham bo'ladi" izohi (`umHint`). Test (yozish), grammatika B mashqi va tarjimon (nemischa tomoni) da bor.

## Xabarlar (messages.sql)
- Jadval `messages(sender, recipient, support, body, created_at, read_at)`. Jadvalga to'g'ridan-to'g'ri kirish yopiq, faqat RPC orqali.
- `support=true`, `recipient=null`: foydalanuvchi → adminlar ("Adminga yozish"). Admin javobi: `support=true`, `recipient=<foydalanuvchi>`.
- RPC: `send_message(p_to, p_body, p_support)` (2000 belgigacha, daqiqasiga 15 ta, bloklanganlar yoza olmaydi), `my_threads()`, `get_thread(p_kind 'dm'|'support'|'inbox', p_other)` (o'qilgan deb belgilaydi), `unread_count()`.
- Admin nazorati: `admin_conversations()`, `admin_conversation(p_a, p_b)` (o'qilgan deb belgilamaydi), `admin_delete_message(p_id)`.
- Yo'llar: `#/msg` ro'yxat, `#/msg/s` adminga yozish, `#/msg/u/<login>` shaxsiy suhbat, `#/msg/a/<login>` admin javobi, `#/admin/msgs[/<login>]` barcha suhbatlar, `#/admin/chat/<a>/<b>` suhbatni ko'rish.
- Foydalanuvchilarga xabarlarni admin ko'ra olishi ochiq yozilgan (`msgPriv`). Buni olib tashlamang.
- Xabardagi havola faqat o'z saytimizniki bo'lsa bosiladi (`chTxt`), begona havola oddiy matn bo'lib qoladi. Yordam suhbatida Maxsus va Bosh adminga «Mock kodi yuborish» tugmasi: yangi kod yaratib, shu odamga havolasi bilan yuboradi (`#chMk`).
- Suhbat ochiq turganda 8 soniyada, o'qilmaganlar soni 45 soniyada yangilanadi.

## Seriya va vaqt (activity.sql)
- Brauzer har soniyada faol vaqtni sanaydi (sahifa ko'rinib turgan va oxirgi 5 daqiqada harakat bo'lgan bo'lsa) va har 60 soniyada `heartbeat(p_sec)` yuboradi. Server oldingi heartbeat'dan beri haqiqatan o'tgan vaqtdan (pastga yaxlitlangan, ko'pi bilan 120 s) ortig'ini qabul qilmaydi, shuning uchun tez-tez chaqirish yoki bir nechta tab vaqtni ko'paytirmaydi.
- Kun Toshkent vaqti bilan. **Faol kun = kamida 300 soniya YOKI kamida 10 ta javob** (2026-12-26 dan, `plan.sql`). Hafta seriyasi: har haftada 3+ faol kun. Oy seriyasi: har oyda 10+ faol kun.
- Bosh sahifada: seriya paneli `streakHtml()` (`#stk`) kunlik dars kartochkasi ichida: seriya, hafta kunlari, eng uzun seriya, bugungi maqsad (javoblar soni). Haftalik/oylik seriya ko'rsatilmaydi (SQL da hisoblanadi).
- `activity.sql` ishga tushirilmagan bo'lsa, sayt eski `touch_active` ga qaytadi.
- `heartbeat`: faol bo'lmagan oyna yoki qurilma (`p_sec = 0`) `last_hb` ni yangilamaydi (2026-12-11 tuzatish) — aks holda bir nechta oyna ochiq bo'lsa, faol oynaning vaqti kesilib qolardi.
- Test vaqti (`attempts.duration`): har savolga ko'rsatilgandan "Keyingi" bosilguncha (ko'pi bilan 3 daqiqa). Test sahifasida jonli soat (`#qzT`). `next()` ikki marta saqlamaydi (`QZ.saving`).

## Lesen: gazeta (zeitung.js, 2027-01-02)
Bekzodning qarori: eski Lesen matnlari (Schritte, Menschen A2) butunlay o'chirildi. O'rniga ustozining 30 ta gazetasi: **matn PDF'dagidek aynan**, 15 ta so'z ham o'sha jadvaldan. Egasi ruxsat bergan, kanal nomini yozish shart emas. Asosiysi o'qish, keyin kartochka, keyin 4 variantli test («So'zlarni logichno topib bo'lmasin»). PDF'dagi rasmlar ishlatilmaydi (manbasi noma'lum), suratlar Unsplash'dan: `z1`–`z30`.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Yo'llar | `zRoute` | `#/lesen` — gazetaning birinchi sahifasi (`zHome`, bo'limlar `ZDE`), `#/lesen/<raqam>` — maqola (`zPage`) |
| Manba | `tools/lesen/01.txt … 30.txt`, `woerter.txt` | `@raqam\|bo'lim\|daraja`, `h: s: p: l: x: q: t:` bloklar, `{k\|so'z}` — k-so'z matnda, `= so'z\|uz\|ru\|en :: 3 xato variant :: gap ___ [:: gapdagi shakllar]`, `? savol :: to'g'ri / xato / xato / xato`. Yig'ish: `python3 tools/lesen/build.py` (tekshiradi: variant ma'nolari ustma-ust tushmasin, har so'z matnda belgilangan bo'lsin) |
| Xato variantlar | `zAsk` | Qo'lda tanlangan: so'z turkumi bir xil, yozilishi yoki ma'nosi yaqin (Betrug / Betrag / Betrieb / Beitrag). Nemischa variantlar **artiklsiz** |
| Test | `zTest(n)` | 3 ta matn savoli + 12 ta so'z (avval xato qilingan va so'ralmaganlari): yarmi gapdagi bo'sh joy, qolgani tarjima |
| So'z id | `Lz:30:<maqola>-<k>`, matn savoli `…-q<k>` | O'rtadagi 30 — bazadagi ball uchun daraja (`_score`), hamma maqolada bir xil. So'z va savol tartibini o'zgartirmang |
| Natija | `attempts` | `mode 'lesen'`, `direction 'z'`, `units 'Zeitung · Nr. 7'`. Eski matnlar natijasi bazada qolgan, ular uchun «Bu matn saytdan olib tashlangan» chiqadi |
| Tarjima | `zTaps`, `zFind`, `zOnline` | Istalgan so'z bosilsa: gazetaning o'z so'zi → sayt lug'ati (shakl moslash taxminiy) → onlayn |
| Ovoz | `tools/lesen/build_audio.py t` / `w` | `audio/t/<raqam>.mp3` (xatboshi vaqtlari `audio.json` → `lesen.js` dagi `m`), yangi so'zlar `audio/w/z<maqola>-<k>.mp3`. Ovozdan keyin `build.py` ni yana bir marta ishga tushiring |
- **Yangi gazeta qo'shish**: matnni `tools/lesen/31.txt` ga yozing (shaklini boshqa fayldan oling), surat `z31` (`tools/ui/photos.py`), `build.py` → `build_audio.py t 31` va `w` → `build.py`, versiyani oshiring. Sahifada o'zi chiqadi.
- Manbadagi xato tuzatilgan joy: 11-son, odamda «3.000 gen» emas, «20.000» (ustozning PDF'ida eski son turibdi).

## Arena · Live battle (live.sql)
- **Ikki o'yin** (2027-01-02, Bekzodning qarori): «Yashirin so'z» bellashuvi va «Test bellashuvi» (faqat vocab / grammar / artikel). Arena'dan **Lesen, Gaplar va Hören olib tashlangan**, qaytarmang. Eski sozlamalar `lvNorm` va `_live_check_settings` da tozalanadi.
- Nomi: "Arena" (katta sarlavha), ostida "Live battle". Kartochkada nechta odam onlayn (`live_online_count`, 30 s kesh).
- Yo'llar: `#/live` (ikki o'yindan birida xona ochish / kod bilan qo'shilish), `#/live/<6 xonali kod>` (lobbi, o'yin, natija). Havola orqali kirgan foydalanuvchi avtomatik qo'shiladi.
- Xona egasi chiqib ketsa (`live_leave`) yoki 45 soniya javob bermasa (`live_state`), egalik boshqa faol o'yinchiga o'tadi. Xona faqat egasi "Xonani yopish" (`live_close`) ni bossa yoki hamma chiqsa yopiladi.
- Xonadan boshqa sahifaga o'tilsa, tepada "🎮 Siz Arena xonasidasiz — Qaytish" paneli chiqadi (`roomBar`, sessionStorage `mz_room`).
- Lobbi bir marta chiziladi, keyin faqat qismlari yangilanadi (`lobbyUpd`) — telefonda bosish yo'qolmaydi. Sozlama bosilganda darhol ko'rinadi (`LV.set`), server javobi kelguncha eski holat ustidan yozilmaydi.
- Savollarni egasining brauzeri tuzadi (`liveQuestions`), to'g'ri javoblar `answers` ustunida va faqat savol vaqti tugagach (`q_reveal`) qaytariladi. Bosqichlarni `live_state` o'zi suradi.
- Taymer va sanoq `requestAnimationFrame` da, server soatiga moslab (eng tez javobdagi o'lchov, `LV.off`). Keyingi tekshiruv bosqich almashadigan aniq vaqtga rejalashtiriladi.
- Tezkor signal: Supabase Realtime broadcast kanallari `arena-<kod>` va `inv-<login>` (`rtOn`, `rtPing`). Signal faqat "hozir tekshir" degani, ichidagi ma'lumotga ishonilmaydi. Realtime ishlamasa ham hammasi oddiy so'rovlar bilan ishlaydi (takliflar 5 s da bir).
- Ball: `1000 - 500 * o'tgan_vaqt / savol_vaqti`, noto'g'ri — 0. Kamida 2 o'yinchi, ko'pi bilan 30.
- **«Yashirin so'z» bellashuvi** (`wtArena`, `wtLiveQs`): sozlama `types: ['wort']` test bo'limlari bilan aralashmaydi, `n` 1/3/5/7, `time` 60/90/120/180. Savol `{k:'w', w: so'z, h: maslahat}`, `answers` — so'z id si; `w` ni `live_state` yashiradi, ranglarni `live_guess(p_code, p_q, p_guess)` beradi, urinishlar `live_guesses` da. Raqiblar harfsiz rangli katakcha bo'lib ko'rinadi (`wtRivals`). Ball: 400 + qolgan har urinishga 60 + tezlikka 300 gacha. Natija 8 soniya turadi (testda 5).
- Sozlamalar (`_live_check_settings`): `types` — bir nechta bo'lim (vocab / grammar / artikel), `lv` — darajalar (A1.1, A1.2…), `units` — Menschen lektionlari (1–40), `type` = bitta bo'lim yoki `mix` (eski mijozlar uchun). Eski sozlamalar `lvNorm` bilan yangisiga aylanadi. Savollar bo'limlar bo'yicha navbatma-navbat olinadi (`liveQuestions`). Oxirgi sozlama qurilmada: `mz_live` (test), `mz_livew` (yashirin so'z).

## Reyting (reyting.sql)
- Tablar: 🔥 Umumiy, 📚 Wortschatz, ✍️ Grammatik, 📖 Lesen. Wortschatz tabiga grammatika va lesen testlari kirmaydi.
- Titullar: har reytingning top-3 i o'sha stikerni oladi; umumiy tabda hammasi ko'rinadi (`LBKS`, `titlesOf`).
- Reyting 60 soniya keshlanadi (`LBT`): bosh sahifaga har kirishda 4 ta so'rov yuborilmaydi. Test saqlanganda kesh tozalanadi.

## Telegram Mini App
- Bot BotFather'da ochilgan, Mini App manzili: https://bektrd.github.io/menschen/ (server kerak emas, bot xabarlarga javob bermaydi).
- `telegram-web-app.js` faqat Telegram ichida yuklanadi (`index.html` boshidagi shart: `#tgWebAppData`, `TelegramWebviewProxy`, `__telegram__initParams`). Oddiy brauzerda yuklanmaydi.
- **To'liq ekran** (Bot API 8.0+): ochilganda `requestFullscreen()`. `html` klasslari: `tg` — Telegram ichida, `tgfs` — to'liq ekran, `tgpc` — Telegram Desktop (menyu Telegram'ning ⋮ ✕ tugmalari bilan bir qatorda, o'ngda 136px joy qoldiriladi). Telefonda tepada faqat logo turadi, bo'limlar pastki tabda. Joy: `--st` (`--tg-safe-area-inset-*` + `--tg-content-safe-area-inset-*`). Foydalanuvchi o'zi kichraytirsa `mz_nofs=1` va keyingi safar to'liq ekran so'ralmaydi; menyuda «To'liq ekran» tugmasi bor (`tgFull`).
- `TG` (app.js) — Telegram ichida `Telegram.WebApp`, aks holda `null`. Hamma Telegram kodi `if (TG)` bilan o'ralgan.
- Telegram ichida: `ready()`, `expand()`, `disableVerticalSwipes()`; tepa/fon rangi mavzuga mos (`tgColors`); bizning "← Orqaga" yashirin, o'rniga Telegram BackButton (`tgBack`, u `#crumb a` ni bosadi); `confirm` o'rniga `ask()` (Telegram `showConfirm`); `hap()` — titrash; `t.me` havolalari `openTelegramLink` bilan.
- Mavzu: foydalanuvchi ☀️/🌙 ni o'zi bosmaguncha (`mz_theme_set`) Telegram mavzusiga ergashadi.
- Arena havolasi: `config.js` da `window.TG_APP_URL = "https://t.me/<bot>/<app>"` bo'lsa, ulashish havolasi `...?startapp=<kod>`; Telegram'da ochilganda `start_param` orqali xonaga olib boradi. Bo'lmasa sayt havolasi `#/live/<kod>`.
- Kirish talab qiladigan sahifaga kirilmagan holda kelinsa, manzil `sessionStorage.mz_next` ga saqlanadi va kirgandan keyin o'sha yerga qaytariladi.

## Ajraladigan fe'llar (`sp`, 2027-01-02)
`vocab.js` da so'z **nuqtasiz** yoziladi: `"de": "mitsingen", "sp": "mit"` (129 ta so'z). Oldin `mit.singen` edi, foydalanuvchiga xatodek ko'rinardi. Javobdan keyin «Ajraladigan fe'l: mit + singen» chiqadi (`sepOf`, `qzSep`), kartochkaning orqasida ham. Manba fayllarda (`tools/menschen/v21.txt`, `v22.txt`, `lesen.txt`) nuqta qoladi: `build_v.py` undan `sp` ni oladi, natijaga nuqta yozmaydi. Yangi ajraladigan fe'lga ham `sp` yozing.

## Test variantlari (app.js: CATS, pickWrong, mkOpts) — 2026-12-28 qayta yozildi
Bekzodning qoidasi: **"less guess, more think"** — javob taxmin bilan emas, bilib topilsin.
| Qoida | Qayerda |
|---|---|
| Hamma nemischa variant bir xil ko'rinishda: ko'plik, (Sg.), qavs, juftining ikkinchisi yozilmaydi. To'liq shakl (`das Gleis, -e`) javobdan keyin chiqadi | `optDe`, `optTx`, `q.full`, `qzFb` |
| Variantlar **o'zaro ham** solishtiriladi: bir so'z ikki kitobda ikki xil yozilgan bo'lsa yoki sinonim bo'lsa, birga chiqmaydi | `clash` (`wHeads`, `wMean`, `g`) |
| Variantlar o'quvchining o'z kitobidan (A1.2 da mavzusi bir xil A1.1 so'zlari ham). Boshqa kitob — faqat yetmay qolsa | `pickWrong` |
| So'z turkumi (`posW`) va jins belgisi (`mkOf`) bir xil. Ustunlik: bir mavzu, shu dars, o'tilgan darslar, yozilishi o'xshash so'z (`alike`), uzunligi va shakli yaqin | `pickWrong` → `score` |
| Xato javobda tanlangan (yozma testda yozilgan) so'zning ma'nosi ham chiqadi: «Siz tanladingiz: der Bahnsteig, -e = perron» | `qzPicked`, `q.om` |
| Nemischadan tarjimada emoji savolda **ko'rsatilmaydi**, javobdan keyin chiqadi (Arena'da umuman yo'q) | `quiz()`, `qzFb` |
- Takror so'zlarni lug'atdan **o'chirmang**: foydalanuvchilar kitob bo'yicha o'qiydi.
- Yangi savol joyi qo'shsangiz `mkOpts(w, [tanlangan, kitob, WORDS], nechta_xato, to)` ni ishlating: `{ a, full, opts, om }`. `pickWrong` ni o'zingiz chaqirsangiz, nemischa matn uchun `optDe` va oxirgi argument `false`.
- Toifa: so'zdagi `c` (A1.2), keyin `CATS`, keyin `CATS2` (Momente). Otlar artiklsiz kichik harfda, qolganlari oldidan `~`. **Yangi so'z qo'shsangiz toifasini ham yozing**, aks holda variantlari mavzusiz chiqadi. `g` — sinonim guruhi.
- Tekshirish: `node tools/optcheck.js app.js new` — "bir so'z ikki marta", "ikki sinonim", "ko'plik aralash", "kam variant" qatorlari chiqmasligi kerak.
- Tarjimalar: o'zbekchasida ruscha yoki kam tushuniladigan so'z ishlatmang (masalan "jambon", "vetchina" o'rniga "dudlangan go'sht"). Kerak bo'lsa ruscha so'zni qavsda bering. Nemischa misol yoki "—" bilan izoh yozmang.

## Bot orqali xabar (tg.sql + Edge Function tg-bot)
- Ro'yxat `tg_users`:
  - botga /start bosgan yoki yozgan har bir odamni `supabase/functions/tg-bot` (Telegram webhook) yozadi;
  - Mini App'ni ochgan foydalanuvchi esa `tgRegister` orqali sayt akkauntiga bog'lanadi. Ruxsat oynasi chiqmaydi.
- `tg-bot`:
  - /start ga salomlashuv xabari va "🚀 Ochish" (web_app) tugmasini yuboradi, tili `language_code` bo'yicha (uz/ru/en);
  - botni bloklaganlarni (`my_chat_member: kicked`) belgilaydi.
- `tg-bot` sozlamalari:
  - maxfiy qiymatlar (Supabase Secrets): `TG_BOT_TOKEN`, `TG_WEBHOOK_SECRET`;
  - "Verify JWT" O'CHIRILGAN, chunki Telegram Supabase tokenini yubormaydi; himoya `X-Telegram-Bot-Api-Secret-Token` sarlavhasi bilan.
- Webhook: `https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://<loyiha>.supabase.co/functions/v1/tg-bot&secret_token=<TG_WEBHOOK_SECRET>&allowed_updates=["message","my_chat_member"]`.
- Deploy: Supabase'da funksiya `quick-endpoint` nomi bilan deploy qilingan, webhook URL: https://vgejkqblgeolqspevods.supabase.co/functions/v1/quick-endpoint (kod esa repoda `supabase/functions/tg-bot/index.ts` da turadi). Kodni o'zgartirsangiz, Supabase'dagi `quick-endpoint` ga ham qayta deploy qiling.
- Admin panel → "📣 Bot orqali xabar": bot token faqat admin brauzerida (`sessionStorage`) turadi, saytda va bazada saqlanmaydi. Xabar brauzerdan to'g'ridan-to'g'ri `api.telegram.org/sendMessage` ga, sekundiga ~20 tadan ketadi. HTML (`<b>`, `<i>`) ishlaydi.
- Botni bloklaganlar (403) ro'yxatda belgilanadi va keyingi yuborishlarda o'tkazib yuboriladi. Qayta /start bossa, avtomatik qaytadi.
- Ma'lum cheklov: `tg_register` Mini App yuborgan Telegram ID'ni tekshirmaydi. Tuzatish uchun initData imzosini `tg-bot` da tekshirish kerak.
- Bot tokenni hech qachon kodga, config.js ga yoki repoga yozmang.

## Ball tizimi (ball.sql)
- Ball faqat to'g'ri javob uchun: 10 × usul (yozma 1.6) × yo'nalish (…→de 1.3) × bo'lim (Lesen 1.15, Grammatik 1.3) × dars (+3%/dars) × takror (1 / .8 / .6 / .4, 3+ kun tanaffusdan keyin ≥.7). Bir so'z kuniga ≤3 marta ball beradi. Aniqlik ≥90% → ×1.2, <50% → ×0.5. Arena: ochko/100 + g'olibga 20.
- Hisob `attempts` ga yozilayotganda trigger bilan bo'ladi (mijoz `points` ni o'zi qo'ya olmaydi). Natija o'chirilsa — o'sha foydalanuvchi qayta hisoblanadi. Koeffitsiyent o'zgarsa: `select rescore_all();`.
- **Yangi so'z qo'shilsa** `vocab_units` ga ham `(id, dars)` qo'shing (aks holda dars koeffitsiyenti 1.0).
- Javoblarda `t:1` — yozib javob berilgan (grammatikada `g<u>-f<n>` id lari yozma).

## Telegram bot
- Secrets: `TG_BOT_TOKEN`, `TG_WEBHOOK_SECRET`. Baza triggerlari botni Vault'dagi `notify_secret` bilan chaqiradi, bot uni `tg_notify_ok()` orqali tekshiradi.
- /start salomlashuvi va "Open" tugmasi hamma uchun ingliz tilida (Bekzodning qarori); qolgan xabarlar uz/ru/en.
- Akkaunt ulash: Profil → Sozlamalar → «Telegram'ni ulash» (`/start link_<kod>`, eski ulanishni almashtiradi) yoki Mini App ochilganda avtomatik (`tg-site`, initData imzosi tekshiriladi). Avtomatik ulanish faqat akkaunt ham, Telegram ham hali hech kimga ulanmagan bo'lsa ishlaydi (`tg_bind(..., p_force=false)`) — begona Telegram'dan kirish ulanishni tortib ololmaydi.
- /parol: Telegram shu loginga ulangan bo'lsa kod darhol; aks holda ulangan adminlarga tasdiqlash tugmasi boradi. Kod 24 soat, 5 ta xato urinish. Saytda `#/reset/<login>`.
- Bildirishnomalar: shaxsiy xabar (saytda bo'lmasa, 10 daqiqada bittadan), yordam xabari, do'stlik so'rovi/qabul, Arena taklifi; kunlik eslatma 20:00 (bugun mashq qilmaganlarga). Bot tugmalari `?go=<yo'l>` bilan kerakli sahifani ochadi.

- **Telegram obunachilar** (2027-01-02, `#/admin/tg`, `adminTg`, `tglist.sql`, faqat Bosh admin): botdagi kim qaysi akkauntga ulangan, kim ulanmagan, qaysi akkauntning Telegrami yo'q. Admin paneldagi foydalanuvchilar jadvalida «Telegram» ustuni (ulangan / ulanmagan) va ikkita filtr (`ADM.tg`, `tgMark`); test soni, aniqlik va xatolar jadvalda yo'q (Bekzodning qarori), ular «Statistika» sahifasida. Odam botga /start bosib, bot ichida akkauntiga kirmasa — ulanmagan bo'lib turadi (xato emas). «Eslatma yuborish» navbatga `linkask` qo'yadi, bir odamga 14 kunda 1 marta. **Begona Telegram'ni akkauntga qo'lda ulaydigan tugma qo'shmang**: ulangan Telegram parolni tiklay oladi.
- **/obunachilarim** (`subs.ts`, `tg_subs(p_tg)`, 2027-01-02): Bosh adminga ulangan Telegram'dan yozilsa, hamma obunachi ro'yxati xabar bo'lib keladi (4096 belgidan oshsa bo'linadi). Uning ikkinchi Telegrami @bek_sheraliyev ga ham ruxsat bor (`tg_users.sees_subs`, faqat bazada yoqiladi). Boshqalarga «buyruqni tushunmadim» javobi boradi. Menyuda faqat unga ko'rinadi (`menu()`, `select _tg_task('menu')`): Bosh adminning Telegrami almashsa, qayta chaqiring.
- `save({ id })` (403 bo'lganda) ism va username'ga tegmaydi: oldin ularni bo'sh qilib qo'yardi.

## Yangi bo'limlar (2026-12-14)
| Bo'lim | Fayl / yo'l | Qisqacha |
|---|---|---|
| **Der·Die·Das** | `#/artikel`, `#/artikel/play` (`mashq.js`) | 2026-12-29 da qayta yozildi, pastda «Yozish mashqlari va xatolar». Artikl ranglari hamma joyda: `artHtml()` (`.a-der/.a-die/.a-das`) |
| **Tarjimon** | `TR` | Tablar "Tarjimon \| Der·Die·Das". Nemischa bitta so'zda artikl, ko'plik, sinonimlar (`wordInfo`: avval `vocab.js`, keyin de.wiktionary.org) |
| **Gaplar (Sätze)** | `saetze.js`, `#/saetze` | 2026-12-29 da qayta yozildi, pastda «Yozish mashqlari va xatolar». `saetze.js`: 600 gap (24 dars × 25), qator: `de [bo'shliq] {izoh} ¦ 3 xato variant ¦ uz ¦ ru ¦ en`, id `s<u>-<n>` — faqat oxiriga qo'shing. Tekshiruv: `tools/saetze/build_s.py` |
| **Hören** | `hoeren.js`, `audio/h/*.mp3`, `#/hoeren` | 240 audio (A1.1/A1.2/A2.1/A2.2 × ⭐/⭐⭐/⭐⭐⭐ × 20), mc + so'z to'ldirish. Ovoz: Piper (thorsten M, kerstin F). Har audio Whisper bilan tekshirilgan. Yaratish: `tools/hoeren/build_h.py` (matn `a11_*.txt`, `a12_*.txt`) |
| **So'z audiosi** | `audio/w/<id>.mp3` (`tools/build_w.py`) | Har so'z 5 tagacha variantda (thorsten/kerstin) yasaladi va Whisper eng to'g'ri tanigani olinadi. 🔊 tugmalarida `data-wid` bo'lsa mp3, bo'lmasa qurilma ovozi (`sayWord`, `speak`). Yangi so'z qo'shsangiz `build_w.py` ni qayta ishga tushiring |
| **Kunlik vazifalar** | `daily.sql` | **2026-12-24 da saytdan olib tashlangan** (Bekzodning qarori). SQL funksiyalari bazada qolgan, eski `mode: 'bonus'` qatorlar statistikaga kirmaydi |
| **Kun so'zi** | app.js `dayWord/dayExample/kwCard`, bot `word()` | Toshkent sanasidan FNV-hash bilan so'z + `saetze.js` dan misol. Bot 08:00 da (pg_cron `tg-word`, 03:00 UTC) audio bilan yuboradi (`tg_word_targets`). **Sayt va botdagi funksiyalar bir xil bo'lishi kerak** |
| **Reyting** | `ball.sql` | Tablar: Umumiy, Wortschatz, Grammatik, Lesen, Sätze, Hören, Artikel, Arena. Bo'lim koeffitsiyenti: artikel 0.5, saetze 1.2, hoeren 1.4 (⭐⭐ ×1.3, ⭐⭐⭐ ×1.6) |

## Momente A1 (2026-12-19)
- `BOOKS`: `m1.1` (Momente A1.1, Lektion 1–12) va `m1.2` (Momente A1.2, Lektion 13–24), so'zlar `VOCAB` da id **810–2174**, `"b": "m1.1" | "m1.2"`. Manba: Bekzod yuborgan "Momente A1 Lernwortschatz" PDF'lari (4 tilli jadval). **Lektion 20** (59 so'z) keyinroq, 2026-12-28 da qo'shildi — id **2116–2174**, shuning uchun ro'yxat oxirida turadi.
- Fokus Beruf bo'limlari oldingi lektionga qo'shilgan (15, 18, 21, 24) — mavzu nomida "· Fokus Beruf: ..." bor.
- L1–12 va L14 PDF'larida ko'plik shakli yo'q edi; 2026-12-28 da Claude qo'shdi (412 ta ot, Menschen va L13–24 dagi shakllar bilan solishtirilgan). Sanalmaydigan otlarda `(Sg.)`, oylar va mamlakatlarda belgi yo'q.
- Bir darslik ichida takrorlangan so'z bir marta olingan. Menschen'da ham bor so'zlarning emoji va toifasi (`e`, `c`, `g`) o'shandan olingan, qolganiga emoji qo'lda qo'yilgan.
- `vocab_units` (Supabase, `momente.sql`) ga 810–2174 qo'shilgan. Audio: `audio/w/810…2174.mp3` — Menschen'da bir xil talaffuzli so'z bo'lsa nusxa, aks holda `tools/build_w.py` usulida yasalgan.
- Ikki darslikdagi bir xil so'z: Arena'da bir marta chiqadi (`liveQuestions`), Der·Die·Das o'yinida ham (`artWords`, ikki artiklli `der/die Bekannte` o'yinga kirmaydi — `ARTAMB`).
- Test natijasi `units`: Menschen — `A1.1: 1,2` (eski format), boshqa darsliklar — `Momente A1.1: 1,2` (`bookTag`). "Yangi test" tugmasi shu prefiksdan darslikni topadi.

## Momente grammatikasi (2026-12-27)
24 dars, 70 mavzu, 960 savol (har darsda 20 tanlash + 20 to'ldirish), uz/ru/en. Mavzular ro'yxati Bekzod yuborgan «Momente A1 Kursbuch» (bitta PDF, Lektion 1–24) mundarijasi va grammatika sahifalaridan; **tushuntirish, misol va savollar mustaqil yozilgan, kitobdan ko'chirilmagan** — shunday qolsin.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Manba matn | `tools/momente/m1.txt` (L1–6), `m2` (7–12), `m3` (13–18), `m4` (19–24) | `@dars|nom`, `#uz|ru|en` mavzu, `uz: ru: en:` tushuntirish, `uz!: …` maslahat, `T:`/`R:` jadval (`;`), `E:de|uz|ru|en` misol, `M:savol ___::to'g'ri / xato / xato / xato`, `F:savol ___::javob|muqobil` |
| Yig'ish | `python3 tools/momente/build.py` | Tekshiradi: 20+20 savol, bitta bo'sh joy, 4 xil variant, 3 til, jadval ustunlari, Menschen bilan takror. Variantlar aralashtiriladi, to'g'ri javob o'rni teng taqsimlanadi |
| Savol id | `g<u>-m<i>m`, `g<u>-f<i>m` (`startGrammarTest`) | Oxiridagi `m` — Momente: ball bazada id bo'yicha sanaladi, Menschen bilan aralashmasin. Savollar tartibini o'zgartirmang, faqat matnini tuzating |
| Natija | `attempts.direction` `m1.1` / `m1.2`, `units` `Momente A1.1 · L5` | |
| Misol ovozi | `audio/l/mg<u>-<k>-<j>.mp3`, `python3 tools/learn/build_audio.py 'mg*'` | Piper + Whisper. Misol o'zgarsa shu faylni qayta yasang. 🔊 grammatika va dars sahifasida: `gExs()` (Menschen: `g<u>-<k>-<j>`) |

## Menschen A2 (2027-01-02)
Bekzod yuborgan «Menschen A2.1 / A2.2 Kursbuch» asosida. Kitobdan faqat mavzular, grammatika tartibi va so'zlar ro'yxati olingan; **tushuntirish, savol, matn va audiolar mustaqil yozilgan, kitob matni ko'chirilmagan** — shunday qolsin (sayt ochiq).
| Nima | Manba → natija | Qisqacha |
|---|---|---|
| So'zlar | `tools/menschen/v21.txt`, `v22.txt` → `python3 tools/menschen/build_v.py` → `vocab.js`, `a2.sql` | id **2175–3114**, `"b": "a2.1" \| "a2.2"`, `u` kitobdagidek (1–12, 13–24). Menschen A1 da o'tilgan so'z kiritilmagan (skript ko'rsatadi). Yangi so'zni faqat dars oxiriga qo'shing: bor so'zning id si saqlanadi, yangisiga navbatdagisi beriladi. Keyin `a2.sql` ni bazada ishga tushiring va ovozini yasang |
| Grammatika | `g1–g4.txt` → `build_g.py` → `grammar-a2.js` | 24 dars, 52 mavzu, 960 savol. Format Momente bilan bir xil. Savol id oxirida **`b`**: `g5-m3b`. Misol ovozi `audio/l/bg<u>-<k>-<j>.mp3` |
| Hören | `tools/hoeren/a21_*.txt`, `a22_*.txt` → `build_h.py` | id `h3-…` (A2.1), `h4-…` (A2.2). Variantlar tartibini skript aralashtiradi |
| Gaplar | `MOMENTE_MAP['a2.1' \| 'a2.2']` (`grammar.js`) | Darsga mavzusi mos `saetze2.js` gaplari (u 25–48) |
| Rasmlar | `assets/ph/k1…k24`, `a2.1`, `a2.2`, `learn3` | Dars surati `lnPh(b, u)` |
- **Kitob oilalari** (`kurs.js`): `FAMS` — `a` Menschen A1, `b` Menschen A2, `m` Momente A1; `famOf(b)`, `lvB(b)` (m1.2 → a1.2). `b[0]` bilan ajratmang: A1 va A2 ikkalasi ham «a». Yo'llar: `#/learn/b`, `#/learn/b<n>`. Bekatlar `STN2` (Bregenz … Zürich), nomi `stn(b, u)`.
- **Kunlik dars**: A1 (Menschen ham, Momente ham) tugasa, o'zi A2 ga o'tadi (`planUnits`). Boshlash savollarida «A2 darajadaman» bor, tekshiruv testi 18 tagacha savol.
- **Dars tartibi**: A2 L1 = 25-dars. Saytda `gU(w)` (test variantlari), bazada `vocab_units` va `_score` (ball).

## Yozish mashqlari va xatolar (mashq.js, 2026-12-29)
Bekzodning qarori: Gaplar'da kitob, dars va eski topshiriq turlari yo'q, faqat **2 qism**; Der·Die·Das'da kitoblar yo'q, faqat **daraja**; umumiy «Xatolarim» sahifasi yo'q (`#/mistakes` → `#/vocab`), **har bo'limning o'z xatolari** bor. Namuna: Instagram `newslang_de` videolari.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| **Gaplar** | `tyHome`, `tyStart(xs, {r, lang, lv, part, les, url, mist})`, `#/saetze`, `#/saetze/play` | «So'zlar» — butun lug'at takrorsiz (`tyVocab`, 1560 ta), «Gaplar» — A1.1, A1.2 (`saetze.js`), A2.1, A2.2 (`saetze2.js`), har birida 300 ta. Tarjima tili uz/ru/en alohida tanlanadi (`mz_ty`) |
| 3 bosqich | `tyStep`, `tyInput`, `tyDone` | 1) xira matn ustidan yozish, 2) eshitib yozish, 3) tarjima. 3-bosqich keyingi gapdan **keyin** chiqadi (yodda qolgani tekshirilsin). Natijaga faqat 3-bosqichning birinchi urinishi yoziladi, xato bo'lgani oxirida yana bir marta chiqadi |
| Keyingi so'zga o'tish | `tyInput`, `tyTail` | So'z to'liq yozilishi bilan kursor **o'zi** keyingi so'zga o'tadi, probel shart emas (bosilsa ham bo'ladi). Maydondagi matn o'zgartirilmaydi, ortiqcha harflar keyingi so'zga beriladi. Faqat «Mein» o'rniga «Meine» yozilsa, `e` shu so'zning xato qo'shimchasi bo'lib qoladi |
| Nima xato emas | `tyMatch`, `tyFails`, `KBN` | Kichik harf, tinish belgisi, `ae/oe/ue/ss`, qo'shni tugma bosilib ketgani, birinchi so'zda boshqa to'g'ri so'z tartibi. Yordam (lampochka) olinsa — xato hisoblanadi. m/n qo'shni bo'lsa ham dem/den xatosi hisoblanadi |
| Tarjimasi bir xil so'zlar | `tyAmb` | Birinchi harf ko'rsatib qo'yiladi (Frühling / Frühjahr — farqi ko'ringuncha) |
| Navbat | `tyQueue`, `artQueue` | Avval ishlanmaganlar; ishlangan so'z yoki gap ro'yxat tugaguncha qayta chiqmaydi |
| **Der·Die·Das** | `artAll`, `artStart`, `artPlay`, `artType` | 830 ot (A1.1 434, A1.2 396: ot birinchi uchragan daraja). Usullar: `type` (artiklni yozish, `AD_SEC` = 6 soniya, birinchi so'zda +2), `blitz`, `lives`, `calm`. Vaqt faqat maydon fokusda bo'lganda ketadi, 5 ta so'zga ketma-ket javob bo'lmasa to'xtab turadi. So'z soni 10/20/30/50 (`mz_art`) |
| **Xatolar ustida ishlash** | `MIST`, `mistBox(bo'lim, kitob)`, tugma `data-mx` | Vocab, Grammatik, Lesen, Hören, Gaplar, Der·Die·Das, Imtihon. Qoida bitta: savolga **oxirgi** javob xato bo'lsa ro'yxatda, to'g'ri javob ro'yxatdan chiqaradi. `ATT`/`EXATT` dan hisoblanadi, bazada alohida jadval yo'q. Bo'limda birorta ham natija bo'lmasa kartochka chiqmaydi. Yangi bo'lim qo'shsangiz `MIST` ga ham yozing |
| Imtihon xatolari | `exMist`, `#/exam/x` | Bittalab, javob darhol tekshiriladi. `mode 'exam'`, `direction 'x'` — variant natijasiga aralashmaydi |
| Natija | `attempts` | Gaplar: `mode 'saetze'`, javob `{id, d:'s', k:'wr', q, a, g, ok, h?}`, id `s<dars>-<n>` (A2.1 = 25–36, A2.2 = 37–48) yoki `w<so'z id>`. Der·Die·Das: `mode 'artikel'`, `direction` — usul, id `a<so'z id>`. Sahifadan chiqib ketilsa ishlangan qismi o'zi saqlanadi (`mqLeave`). Ilova butunlay yopilib qolsa yoki internet uzilsa: har javob `localStorage.mz_mq_<login>` da turadi (`mqKeep`), keyingi ochilishda bazaga yoziladi (`mqFlush`, `DB.init` dan) |
| Ovoz | `audio/s/<id>.mp3`, `tools/saetze/build_audio.py` | 1200 fayl, Piper (erkak/ayol almashib) + Whisper tekshiruvi. Bittasini qayta yasash: `python3 tools/saetze/build_audio.py s25-3 's30-*'`. Chiqishdagi `LOW` qatorlarini ko'ring: sonlar — yolg'on signal, qolganini qayta yasang. `s13-11` da «Goethestraße» ovoz uchun «Göte-Straße» deb berilgan (dastur Goethe'ni xato o'qiydi) |
| A2 gap qo'shish | `tools/saetze/a21.txt`, `a22.txt` | `@<dars> mavzu`, keyin `de\|uz\|ru\|en`. **Faqat dars oxiriga qo'shing** (id tartib bo'yicha), keyin `build_a2.py` va `build_audio.py`. Gaplar va tarjimalarni Claude yozgan, o'qituvchi tekshirmagan |
- **Telefon klaviaturasi**: iPhone klaviaturani faqat bosish paytidagi fokusda ochadi. Shuning uchun bitta shaffof maydon (`#tyI`, `#adI`) butun mashq davomida turadi, sahifa almashayotganda `kbHold()` → `kbFree()` ishlatiladi. Klaviatura ochiq turganda bosiladigan har tugmaga `data-kb` qo'ying, aks holda klaviatura yopilib, tugma bosilmay qoladi. Mashq tugaganda `kbOff()` (pastki menyu qaytsin).
- Ovoz ham shunday: bitta `Audio` elementi (`TYA`) bosish paytida bir marta ochiladi, keyin iPhone ham o'zi eshittiradi.
- `mode 'saetze'` dagi eski javob turlari (`tde/fde/ord/gap`) eski natijalarda bor, `SNT(id)` ularni ham topadi.

## telc mock (mock.js, mock.sql, mock-ai — 2026-12-30)
Bekzodning qoidalari: kodni **faqat Bosh va Maxsus admin** yaratadi; 1 kod = 1 odam = **o'zi tanlagan 1 ta variant** (jami 10 ta bo'ladi, `site_settings.mock_total`); variantni istagancha qayta ishlaydi; 10 tasi ham bazada (2027-01-01); Schreiben va Sprechen **1 marta** baholanadi; kod kiritilgach qoidalar oynasi **10 soniya** ushlab turadi; mockdan chiqsa ham vaqt ketadi, qaytib davom ettiradi.
**Test matni, javoblar, audio va uning kaliti hech qachon repoga qo'yilmaydi** (repo ochiq, testni Bekzod sotib olgan): hammasi `mocks` jadvalida, RLS yopiq, faqat RPC orqali varianti ochiq odamga boradi. Javoblar kaliti bo'lim topshirilgandan keyingina keladi.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Yo'llar | `mockRoute` | `#/mock` (kod / variantlar), `#/mock/k/<kod>` (kod tayyor yozilgan havola; Telegram'da `startapp=mk_<kod>`), `#/mock/<n>`, `#/mock/<n>/<qism>` (boshlashdan oldin), `#/mock/run` (ishlash), `#/mock/r/<id>` (natija), `#/mock/codes` (admin) |
| Kod so'rash | `mkCodeBox`, `#mkAm`, `#mkAt` | Kod sahifasida ikkita tugma: «Adminga xabar» (saytdagi yordam suhbati, matni tayyor) va «Telegram» (`site_settings.support_telegram`, login bilan) |
| Kod | `mock_code_new`, `mock_redeem`, `mock_pick`, `mock_codes_list`, `mock_code_revoke` | 8 belgi, O/0/I/1/L yo'q. Soatiga 10 ta xato urinish. Ochilmagan variant qolmagan bo'lsa kod sarflanmaydi. Har yangi variantga yangi kod: tanlash sahifasida odamda bor variant «Sizda ochiq» deb turadi, bosilmaydi |
| Vaqt | `mock_parts.deadline` | Serverda: Lesen 90, Hören audio + 1, Schreiben 30, Sprechen 50 daqiqa (20 tayyorgarlik + 15 suhbat + zaxira). Bir vaqtda bitta bo'lim. Boshqa sahifada `#mkBar` eslatmasi (`mkBar`) |
| Javoblar | `mkSet` → localStorage `mz_mk_<login>` → `mock_save` | Internet uzilsa qurilmada turadi, qaytganda yuboriladi. Vaqt tugasa server oxirgi saqlangani bilan yopadi (`_mock_sweep`) |
| Ball | `_mock_score`, `mkPt` | 1–10: 5, 11–20: 2,5, 21–40: 1,5, 41–45: 5, 46–55: 2,5, 56–60: 5. Jami 300 (yozma 225, og'zaki 75), o'tish 135 va 45. Umumiy natija birinchi urinishlardan. Reyting balliga qo'shilmaydi |
| Hören | `mkAudio`, `mkAuUi` | `audio/m/<tasodifiy>.bin` — AES-GCM bilan shifrlangan mp3, kaliti `mock_audio()` dan. To'xtatib bo'lmaydi: uzilsa imtihon vaqtiga mos joydan davom etadi. `content.hoeren.marks` — Teil boshlanish soniyalari. Audio har variantda boshqa uzunlikda: sahifadagi «N daqiqa» `mock_home` dagi `hmin` dan (audio + 1), JS'ga raqam yozmang (`mkMins`) |
| Baholash navbati | `mock2.sql`, `mock-ai` (`v:2`), `mkAiRun`, `mkAiPoll` | Schreiben va Sprechen **fonda** baholanadi: funksiya ishni darhol qabul qiladi (`status: 'pending'`), sahifani yopsa ham bo'ladi. Kuchli model band bo'lsa baza har daqiqada qayta uradi (5 urinish, 9 daqiqagacha), `lite` faqat 2-urinishdan. Foydalanuvchiga «1–10 daqiqa» deb yozilgan (`mkAiT`, `mkAiW`). 14 daqiqadan keyin xato, imkoniyat yo'qolmaydi |
| Schreiben | `mock-ai` `a:'write'` | 3 mezon (A 5, B 3, C 1, D 0) × 3 = 45. Birinchi mezonni server 4 punktdan o'zi hisoblaydi. AI ishlamasa imkoniyat yo'qolmaydi, matn bo'sh bo'lsa qaytadan boshlash mumkin |
| Sprechen | `spStart`, `spOpen`, `spFeed`, `spTick` | Sherik «Elena» — Gemini Live (`GEMINI_LIVE`, standart `gemini-3.8-live`). `mock-ai` `a:'live'` har Teil uchun bir martalik kalit beradi, brauzer Google bilan to'g'ridan-to'g'ri WebSocket'da gaplashadi. Elena gapirayotganda mikrofon o'rniga jimlik ketadi (aks-sado bo'lmasin). Ovoz MP3 bo'lib (`assets/lame.js`) IndexedDB `mz-mock` da turadi va oxirida `a:'speak'` bilan baholanadi: Teil 1 — 15, 2 va 3 — 30 ball |
| Aloqa | `spProbe`, `mkFn`, `spWhy`, `spMsg`, `spErr` | «Boshlash» faqat mikrofon **va** ovozli server sinalgandan keyin ochiladi. Xato sababi aniq yoziladi: `net`, `auth` («Qayta kirish» tugmasi, keyin shu joydan davom), `busy`, `ws` (VPN yoki tarmoq to'sgan), `lives` (30 ta ulanish), `time`; bazada `mock_parts.err` ga ham tushadi. Suhbat uzilsa Teil vaqti to'xtaydi (`ans.at = 'f<soniya>'`), qayta ulanganda server umumiy vaqtni ham uzaytiradi (`mock_live_ok`, boshlangandan 2 soatgacha) |
| Vaqt chegarasi | `gemini(sys, parts, schema, t0, hedge, spareAt)`, `drain`, `mkAiRun` | Supabase funksiyani 150 soniyada uzadi: yuklanish + AI birga 130 soniyaga sig'adi. Kuchli modellar (`3.8`, `3.6`) yonma-yon so'raladi va birinchi javob olinadi, `lite` faqat zaxira (100 soniyadan keyin yoki ikkalasi o'chsa). Funksiya javob berishdan oldin yuborilgan faylni oxirigacha o'qishi shart, aks holda 300 KB dan katta yuborayotgan brauzer osilib qoladi |
| AI limiti | — | Bepul kalitda kuniga taxminan 20 ta kuchli model so'rovi (`ai-check` bilan umumiy), band bo'lsa (503) navbatdagisi. Jonli suhbat alohida hisoblanadi |
| AI sinovi | `select public._mock_ai_test('{"a":"write"\|"speak"\|"live"\|"token", …}')` | Natija `net._http_response` da. `live` — haqiqiy suhbatni o'zi sinaydi (`say`: nomzod gaplari) |
| Yozuvni qaytarish | «Mock kodlari» → ↶ yoki natija sahifasidagi «Qayta topshirishga ruxsat» | Mikrofon yoki internet aybi bilan yo'qolgan Schreiben/Sprechen imkoniyatini qaytaradi (`mock_reset`) |
| Kalit so'zlar | `answers.kw`, `mkView`, `MARK.kw` | Bekzodning qarori: **faqat topshirgandan keyin** (natija sahifasida, `mock_open` bilan keladi), ishlayotganda hech qachon. Shakli: `kw.lesen.h` — 10 ta sarlavha, `kw.<qism>.q[raqam] = [savoldagi iboralar, matndagi dalil]`. Iboralar matndagi bilan harfma-harf bir xil bo'lishi shart. Hören'da dalil bo'sh bo'lsa, «audioda gapirilmagan» deb chiqadi. Natijada «Kalit so'zlar / Belgilarim / Belgisiz» tugmalari (`mz_mkvw`) |
| Sprechen kartochkalari | `content.sprechen`, `answers.sprechen` | 10 tasini ham Claude yozgan (Bekzodning talabi: B1, o'rta qiyinlik, hammasida teng): matn 50–70 so'z, `qs` — 4 ta tayanch savol, `sit` da bitta aniq shart. O'quvchi ko'rmaydigan qism: `partner`, `own`, `ask` (Elenaning 3 savoli), `twist` (rejadagi 2 to'siq), `more` (1-qismdagi qo'shimcha mavzu) |
**Yangi variant qo'shish** (Bekzod PDF + mp3 beradi):
1. Repodan tashqaridagi papkada `content.json` va `key.json` tuzing (namuna: `select content, answers from mocks where id = 1`). Avval audio shu PDF'niki ekanini tekshiring (Whisper bilan yozib oling, uchala Teil mavzusi mos kelsin): 2-variantga birinchi yuborilgan audio boshqa testniki edi. PDF bilan so'zma-so'z solishtiring (`pdftotext -layout` bilan avtomatik), faqat terish xatolarini tuzating. **PDF'dagi kalitga ishonmang**: har javobni matn va audio bilan tekshiring, xatosi bo'lsa tuzatib, Bekzodga ayting. PDF'da to'g'ri javob qalin yoki kursiv bo'lishi mumkin, saytda oddiy yozing. `key.script` — Hören matni: `[boshlanish soniyasi, matn, tugash soniyasi]` (tugashi ixtiyoriy). Sprechen PDF'da bo'lmasa, kartochkalarni o'zingiz yozing (mavzu oldingi variantlarda bo'lmagan bo'lsin, `key.sprechen` Elena haqidagi `PARTNER` matniga mos kelsin) va Bekzodga ayting.
2. `python3 tools/mock/pack.py <papka> <raqam> <audio.mp3> [soniya]` — tekshiradi, juda baland audioni 1-variant balandligiga tushiradi, shifrlab `audio/m/` ga qo'yadi, `seed/` ni tayyorlaydi. Keyin to'rt qismni lokal bazada brauzerda sinang.
3. `seed/index.ts` va `seed.ts` ni vaqtincha `mock-ai` nomi bilan deploy qiling, `select public._mock_ai_test('{}')` — javob `201` bo'lsa, **darhol haqiqiy `mock-ai` ni qayta deploy qiling**. `md5(content::text)` ni lokal nusxa bilan solishtiring. Bir nechta variant bo'lsa: `python3 tools/mock/seed.py <chiqish> <papka>:<raqam> …` — bitta deployga 2 ta variant sig'adi. Faqat bir qismini yangilash: `seed.py --faqat content.sprechen,answers.sprechen,answers.kw <chiqish> …` (5 tagacha).
4. Audio faylni **2–3-qadamdan oldin** push qiling: variant bazaga yozilgan zahoti ro'yxatda o'zi ochiladi (`active`). `mock-ai` almashtirilayotganda `mock_parts` da `run` yoki `pending` qator bo'lmasin (suhbat yoki baholash uzilib qoladi).
5. Matn belgilari: Lesen 2 da `#` bilan boshlangan abzas — kichik sarlavha, Lesen 1 da `\n` — yangi qator; e'londa `#` — katta sarlavha, `*` — qalin. Yozuvda «30 Sekunden Zeit» deyilib, kamroq jimlik qoldirilgan bo'lsa, jimlikni 30 soniyaga to'ldiring (`script` va `marks` vaqtlari ham suriladi).

## Rangli marker (marker.js, 2027-01-01)
Namuna: Bekzod yuborgan skrinshotlar. Mock (Lesen, Hören), Lesen bo'limi matnlari va universitet imtihonida so'zlarni o'zi uchun bo'yash.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Ulash | `data-hl="<nomi>"`, `MARK.page('<hujjat>', { ro })` | Sahifa chizilgandan **keyin** chaqiriladi, har qayta chizishda ham. `ro: 1` — faqat ko'rsatish (natija). `route()` boshida `MARK.off()` |
| Hujjat nomi | `mk<bo'lim id>`, `ls-z-<maqola>`, `ex<variant>-<t0>` → `exr<attempt id>` | Mock'da har urinishda toza varaq; imtihon topshirilganda `MARK.move` |
| Saqlash | `localStorage.mz_hl_<login>` | Faqat shu qurilmada, oxirgi 40 ta hujjat. So'z tartib raqami bilan: blok matni o'zgarsa belgilar suriladi |
| Barmoq | `touch-action: pan-y` | Bosish — bitta so'z, yonga surish — oraliq, tepaga-pastga surish sahifani aylantiradi. Tugma va ro'yxatlar (`CTRL`) marker yoqiq paytda ham ishlaydi |
- Sinf nomlari faqat `mkr-` bilan (`.kw` — kun so'zi kartochkasi, band).

## Internet sekin yoki uzilganda (2026-12-26)
GitHub Pages yangilanish paytida bir lahza 503 berishi, telefon interneti uzilishi mumkin. Himoya 4 joyda, biri o'zgarsa qolganini ham ko'ring:
| Holat | Qayerda | Nima bo'ladi |
|---|---|---|
| JS yoki CSS fayl yuklanmadi | `index.html` dagi birinchi skript (`window.__bad`, `mz_rl`) | Sahifa o'zi 0,6 / 2,5 / 6 soniyadan keyin qayta ochiladi, 3 martadan keyin «Qayta urinish» tugmasi. `__bad` bo'lsa `app.js` ishga tushmaydi |
| Profil yoki natijalar so'rovi o'tmadi | `app.js`: `must()`, `soon()`, `NETX`, `dpNet()` | «0 ta test» ko'rsatilmaydi, shu tugma chiqadi; internet qaytsa sahifa o'zi ochiladi. supabase-js GET so'rovni o'zi 3 marta takrorlaydi — ustiga yana takror qo'shmang |
| Server 5xx (qayta kirgan odam) | `sw.js`: `net()` | Yarim soniyadan keyin yana so'raydi, HTML uchun keshdagi nusxa beriladi |
| Android ilovasi | `MainActivity`: `showOffline(why)` | 0 — internet yo'q, 1 — telefon sanasi noto'g'ri (sertifikat), 2 — server javob bermadi (15 soniyada o'zi qayta urinadi) |

## Yashirin so'z: kun o'yini (wort.js, 2027-01-02)
Sababi: bazada 63 oddiy foydalanuvchidan 29 tasi birorta test tugatmagan, hech kim 10 kunga yetmagan edi. O'yin — har kuni qaytishga sabab: hammaga bitta 5 harfli so'z, 6 urinish, ertaga yangisi.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| So'zlar | `tools/wort/words.txt` → `build.py` → `wortlist.js` | 226 kun (2027-08-15 gacha), keyin boshidan aylanadi. Qator raqami = kun raqami: **faqat oxiriga qo'shing**, o'rtasini o'zgartirmang. Skript kun so'zi javobni aytib qo'yadigan kunni ham ko'rsatadi |
| Taxmin lug'ati | `tools/wort/taxmin.txt` → `assets/wort5.txt` | 7367 ta so'z (npm `all-the-german-words`, MIT). O'zgarsa `wort.js` dagi `wort5.txt?v=` ni oshiring. Yuklanmasa istalgan 5 harf qabul qilinadi |
| Uch xil o'yin | `WA` — ochiq taxta, `wtBoard(s, {save, hint, alive, end, send})` | Kunlik `#/wort` (`WT`), erkin `#/wort/free` (`wortFree`, cheksiz, faqat akkaunt bilan, statistika faqat qurilmada `mz_wtf_<login>`), Arena (`LV.wb`). Kunlik so'z (bugun va 7 kun oldinga) erkin o'yin va Arena'da chiqmaydi (`wtPick`) |
| O'yin | `#/wort`: `wortPage`, `wtPress`, `wtOpen`, `wtMark` | Mehmonga ham ochiq. Rangdan tashqari shakli ham farq qiladi (boshqa joyda — dumaloq). ß katta harfga aylantirilmaydi: `wtUp` |
| Maslahat | `wtHintHtml` | 2-urinishdan keyin turkumi va mavzusi, 4-dan keyin ma'nosi. Ulashish matnida 💡 bo'lib ko'rinadi |
| Saqlash | `mz_wort_<login\|guest>` → `wort_save` | Internet uzilsa keyingi ochilishda (3 kungacha) yoziladi. Mehmon o'yini akkauntiga o'tadi (`wtAdopt`). Ball berilmaydi: javob sayt kodida bor, aldash oson |
| Do'stlar | `wort_day` | Do'st nechanchi urinishda topgani faqat o'zi tugatgandan keyin keladi |
| Kartochka | `wortCard()` | Bosh sahifada kunlik darsdan keyin, kun yakunida (`#/day`) hali o'ynamagan bo'lsa |
| Ulashish | `wtTxt`, `startapp=wort` | 🟩🟨⬜, so'zning o'zi ko'rinmaydi |
| Bot | `index.ts` `wortDay` | Ertalabki kun so'zi xabarida o'yin raqami, kechagi javob va tugma; kechki eslatmada ham tugma. «Faol bo'lmaganlarga eslatma» matni ham o'yinga chaqiradi. Hisob `wtNo`/`wtWord` bilan bir xil bo'lsin |
| Admin | `#grow` | Oxirgi 7 kun: o'ynagan / topgan |

**Birinchi 2 daqiqa** (app.js `firstQuiz`, `fqAsk`, `fqGrow`): ro'yxatdan o'tgan odam darrov 5 ta savolga tushadi, birinchisi hammaga tanish so'z (`FQ_EASY`), to'g'ri javobdan keyin qiyinroq (A1.1 → A2.2), xatodan keyin osonroq. Natijadan keyin `#/start`, topilgan pog'ona (`mz_fq`) daraja tavsiyasi bo'ladi (`obRec`). Hali test ishlamagan eski foydalanuvchi ham bosh sahifadan shu yerga tushadi (sessiyada 1 marta).

## Keshlash va versiya
- `.apk` fayliga service worker tegmaydi (aks holda bosh sahifa keshiga tushib qolardi).
- `index.html` dagi `style.css` va barcha mahalliy skriptlar `?v=YYYYMMDD<harf>` bilan ulanadi. **CSS, JS yoki lug'at o'zgarsa hamma `v=` ni birga yangilang**, `sw.js` dagi `VER` ni ham oshiring (rasm va shriftlar ham shu keshda).
- Logotip nav'da `assets/icon-192.png`. Bosh sahifa ochilganda hero rasmi `index.html` dagi kichik skript bilan oldindan yuklanadi.
- Admin → Foydalanuvchilar: qidiruv, saralash, filtr, har betda 20 ta (`UL`, `uList`).
- `t()` biror tilda matn bo'lmasa o'zbekchasini ko'rsatadi (kalit nomini emas).

## "Oldingi" tugmasi (2026-12-21)
- Wortschatz testida "← Oldingi" (`#prevQ`): oldingi savollarni ko'rish rejimi (`QZ.rv`), javob o'zgarmaydi. "Keyingi" yoki Enter oldinga qaytaradi.
- Momente tarjimalari 2026-12-21 da qo'lda tekshirildi (≈300 tuzatish: jarrang→jigarrang, olmoq→qila olmoq, zakuska→ishtaha ochar taom va h.k.).

## 2026-12-21 (2): 8 ta yangilik
| Nima | Qayerda | Qisqacha |
|---|---|---|
| **Emoji** | `vocab.js` | 2174 so'zning hammasida `e` bor (Menschen'dagi 403 tasi to'ldirildi) |
| **"Xato bormi?"** | `reports.sql`, app.js `repLink/repOpen/qzRep`, admin `#/admin/reports[/done]` | Savol ostidagi 🚩 tugma → `report_item(p_item, p_kind, p_reason, p_ctx, p_note)` (kuniga 30 ta, bir savolga bitta qator). Sabablar: tr / two / audio / other. Adminga bot xabari (`_tg_push(..., 'report')`, tugma `admin/reports`). Admin: `admin_reports`, `admin_resolve_report(p_id, p_all)`, `admin_report_count` |
| **Artikl tekshiruvi** | app.js `artFb` | Yozma javob …→DE: so'z to'g'ri, artikl xato/yo'q bo'lsa — alohida izoh. Javob baribir xato hisoblanadi |
| **Aqlli takrorlash** | app.js `srsState/srsDue/reviewPage/startReview`, `#/review` (pastki menyuda «Takrorlash») | Leitner: 6 quti, muddat 1/2/4/8/16/32 kun. Wortschatz testlaridan (`ATT`) hisoblanadi, bazada alohida jadval yo'q. To'g'ri — keyingi quti (muddatning yarmidan oldin qayta to'g'ri topilsa oshmaydi), xato — 1-quti. Natija `attempts`: `units: '🔁 Takrorlash · N'`, `mode: choice|type`, `direction: '<til>:<yo'nalish>'` |
| **Kartochkalar** | app.js `startCards/cardsPage`, `#/cards` | So'zlar ro'yxatidan (🃏) yoki Takrorlashdan. O'ngga surish — bilaman, chapga — bilmayman, bosish — aylantirish, klaviatura ← → Probel. Oxirida bilmaganlarni qayta yoki test. Natija saqlanmaydi |
| **Momente gaplari** | `grammar.js` oxiri `MOMENTE_MAP` | Kunlik dars va dars sahifasida Momente darsiga mos Menschen darsidagi gaplar olinadi (`szPick(lv, units)`). Moslik mavzu bo'yicha, rasmiy emas. Momente grammatikasi alohida (`grammar-m.js`). Dars surati ham shu jadval bo'yicha tanlanadi (`lnPh(b, u)`) |
| **PWA** | `manifest.json`, `sw.js`, `assets/icon-*.png`, app.js `canInstall/doInstall/instCard` | SW: HTML — tarmoq, keyin kesh; `?v=` skriptlar va `@versiya` CDN — kesh; `audio/` — kesh (≤1500 fayl, Range so'rovlariga 206). Telegram ichida SW ro'yxatdan o'tmaydi va o'rnatish taklifi chiqmaydi. **SW o'zgarsa `VER` ni oshiring.** Playwright testlarida `service_workers='block'` qo'ying, aks holda mock ishlamaydi |
| **Haftalik hisobot** | `weekly.sql` (`tg_weekly_targets`, `tg_users.last_weekly`), bot `weekly()` | Yakshanba 19:00 Toshkent (pg_cron `tg-weekly`, `0 14 * * 0`). Faqat ulangan va oxirgi 4 haftada mashq qilganlarga: testlar, aniqlik, ball (o'tgan hafta bilan), faol kunlar, seriya, haftalik o'rin. Tugmalar: Takrorlash, Mashq |

- `_tg_task` endi `timeout_milliseconds := 120000` bilan chaqiradi (ko'p xabar yuborilganda 5 s yetmasdi).
- Bot deploy: `texts.ts` ni fayl havolasi bilan yuborish mumkin; `index.ts` ni deploy vositasi "kalitga o'xshash" deb havola bilan qabul qilmaydi (unda faqat `Deno.env` bor) — matnini to'g'ridan-to'g'ri yuboring. Deploydan keyin `get_edge_function` bilan repodagi fayl bilan solishtiring.

## Imtihonga tayyorgarlik (2026-12-22)
Universitet yakuniy nazorati shaklida (Moodle demo varianti asosida): 60 daqiqa, 20 savol (14 grammatika + 6 Lesen) = 20 ball, Schreiben = 20 ball (AI baholaydi), jami 40.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Ma'lumot | `exam.js` (avtomatik), manba `tools/exam/*.txt`, yig'ish `python3 tools/exam/build_exam.py` | `g1–g3.txt` grammatika (290, Menschen A1.1 L1–12 + A1.2 L13–15), `l1.txt` gap (40), `l2–l3.txt` read (40), `l4–l5.txt` rf (50), `w.txt` 25 ta Schreiben vazifasi (PDF dagi 9 mavzu, vazifa matni takrorlanmaydi), `br.txt` 16 ta Brief (8 formal, 8 informal). Skript xatolarni tekshiradi (bitta to'g'ri javob, takror variant, bo'shliqlar soni) |
| Variantlar | `EXAM.v` | 1–15 — yangi savollar; 16–25 «Mix» — 8 ta (40%) savol 1–15 dan (6 grammatika + 1 gap + 1 read), qolgani yangi. Savol tartibi: `SLOTS` (build_exam.py) |
| Id | `g001…`, `l001…` | Fayldagi tartib bo'yicha. Natijalar shu id bilan saqlanadi — **chop etilgandan keyin savolni o'chirmang/surmang**, faqat matndagi xatoni tuzating yoki oxiriga qo'shing |
| Sahifalar | app.js `examRoute` | `#/exam` (variantlar), `#/exam/v/<n>` (boshlash), `#/exam/run` (imtihon, holat `localStorage.mz_exrun_<login>`, vaqt `EXR.end` — sahifa yopilsa ham davom etadi), `#/exam/r/<attempt id>` (natija, xato mavzular → grammatika darsi), `#/exam/brief[/<id>]` (xat + yordamchi iboralar `EXAM.ph`), `#/exam/my` (yozma ishlar) |
| Natija | `attempts`: `mode 'exam'`, `direction 'v<n>'`, `answers [{id, sc 0..1, g}]` | `ATT` ga kirmaydi (`EXATT` alohida). Reyting balli: `_score_exam` = 3 × test balli, variant qayta ishlansa 0.6/0.4/0.2, 5 daqiqadan tez — ×0.3 |
| Yozma ish | `exam.sql`: `writings`, `writing_save`, `writing_claim`, `writing_finish`, `ai_quota`, `my_writings` | AI limiti: 24 soatda 5 ta (faqat muvaffaqiyatli tekshiruv sanaladi), sayt bo'yicha kuniga `site_settings.ai_daily_cap` (300) |
| AI | Edge Function `ai-check` (`supabase/functions/ai-check/index.ts`, Verify JWT o'chiq, foydalanuvchi `/auth/v1/user` bilan tekshiriladi) | Google Gemini, Secret `GEMINI_API_KEY`; modellar `GEMINI_MODEL` (standart `gemini-3.8-flash,gemini-3.6-flash,gemini-3.5-flash-lite`, biri ishlamasa keyingisi). Baho 0–20 (0.5 qadam), <30 so'z — ≤8. Javob: summary, parts, errors, corrected, tips (foydalanuvchi tilida) |
| Banner | app.js `NY_BANNER`, `nyBanner()` | Bosh sahifadagi Yangi yil banneri → `#/exam`. O'chirish: `NY_BANNER = false`. Yopilgani `localStorage.mz_ny27` |
- AI ulanishini tekshirish (sayt foydalanuvchisiz): `select public._ai_selftest('{"text":"…","topic":"…","lang":"uz"}');` → bir necha soniyadan keyin `select content from net._http_response where id = <qaytgan id>;`. Limitga kirmaydi, `writings` ga yozmaydi. Model band bo'lsa (503) bir marta qayta urinadi, keyin keyingi modelga o'tadi (2026-12-22 sinovida `gemini-3.8-flash` va `3.6-flash` band edi, `3.5-flash-lite` javob berdi).

## O'sish (2026-12-22)
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Mehmon rejimi | app.js `tryPage`, `quickQuiz`, `guestPut/guestFlush`, `tryBox` | Kirish sahifasi tepasida «Ro'yxatdan o'tmasdan sinab ko'ring»: `#/try/q` (10 ta oson so'z, Menschen A1.1 L1–3), demo imtihon `#/exam/v/1`. Natija `localStorage.mz_guest`; ro'yxatdan o'tgach/kirgach `guestFlush()` bazaga yozadi, demo imtihonning Schreiben'i avtomatik AI tekshiruviga ketadi (`#/exam/r/<id>/auto`). `route()` da mehmonga faqat `try`, `quiz` (QZ.o.guest), `exam/v/1`, `exam/run`, `exam/r/g…` ochiq |
| Voronka | `growth.sql`: `admin_funnel(p_days)`; admin sahifasi `#grow` (`adminGrowth`) | Ro'yxatdan o'tgan / ≥1 test / 2+ kun / 5+ kun / haftalik faol, 21 kunlik grafik |
| Eslatma | `admin_nudge_inactive(p_days, p_send)`, bot `comeback` matni (`texts.ts`) | Admin tugmasi: Telegram ulangan, 3 kundan beri test ishlamaganlarga bot xabari, «Imtihonga tayyorlanish» tugmasi bilan; har odamga 7 kunda 1 marta. Bot `flush`: `data.go` bo'lsa umumiy tugma (`TX[<kind>Btn]`) |

## Admin darajalari (levels.sql, 2026-12-24)
Rollar: `user` · `admin` (🛡️ Admin, 1) · `super` (💎 Maxsus admin, 2) · `owner` (👑 Bosh admin, 3 — faqat **bektrd**, bazada bitta, `profiles_one_owner`).
| Imkoniyat | Admin | Maxsus | Bosh |
|---|---|---|---|
| Foydalanuvchilar, profil, natijalarni ko'rish; yordam xabarlari; «Xato bormi?» | ✅ | ✅ | ✅ |
| Oddiy foydalanuvchini bloklash (`admin_set_blocked`, faqat o'zidan past darajani) | ✅ | ✅ | ✅ |
| Barcha suhbatlar, xabar o'chirish; parol, login, natija/akkaunt o'chirish; prefiks/belgi/premium; sayt sozlamalari; O'sish voronkasi | — | ✅ | ✅ |
| telc mock: kod yaratish, kimning natijasi qanday, qayta topshirishga ruxsat | — | ✅ | ✅ |
| Admin tayinlash/olish (`admin_set_role`) | — | ✅ | ✅ |
| Maxsus admin tayinlash/olish | — | — | ✅ |
| Telegram: obunachilar ro'yxati (`admin_tg_list`, `admin_tg_ask`), bot orqali xabar (`tg_targets`, `tg_stats`, `tg_mark_blocked`), eslatma (`admin_nudge_inactive`); bot orqali parol tasdiqlash | — | — | ✅ (parol tasdiqlash: Maxsus ham) |
- SQL: `_lvl(uid)`, `admin_level()`, `is_admin()` (= daraja ≥ 1), `_adm_over(uid)` (chaqiruvchi maqsaddan yuqorimi). Hech kim o'ziga teng yoki yuqori darajaga tegolmaydi.
- Rolni faqat `admin_set_role` o'zgartiradi: `profiles_role_guard` triggeri to'g'ridan-to'g'ri jadval orqali rol o'zgarishini taqiqlaydi. `admin_update_profile` endi rolga tegmaydi.
- **Admin belgisini oddiy foydalanuvchi ko'rmaydi** (2026-12-30, Bekzodning qarori): boshqa odamning roli bazadan `'user'` bo'lib keladi (`_role_vis`), adminlar bir-birini ko'radi. Rol qaytaradigan yangi funksiya yozsangiz, uni ham shundan o'tkazing.
- Sayt: `ALV` (0–3), `lvlOf`, `roleTag` (rangli belgi), `RIGHTS` (admin paneldagi «Darajalar va huquqlar» jadvali) — **SQL bilan bir xil bo'lishi kerak**. Admin panelda «👥 Jamoa» kartochkasi.
- Mock testlari: `/home/claude/work/mock5/sb.js` (`localStorage.mockRole = owner|super|admin`), `t_lv.py`.

## Kunlik dars va yo'l xaritasi (kurs.js, 2026-12-26)
So'rovnomada eng ko'p shikoyat «nimadan boshlashni bilmadim» edi. Yechim: 3 savol → har kuni bitta tugma «Bugungi dars» → 24 bekatli yo'l xaritasi. Qolgan bo'limlar pastda erkin mashq uchun qoladi.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Boshlash savollari | `#/start`: `startPage/obDraw/obTest` | Maqsad (uni/telc/move/self) → daraja (0 dan / A1.1 / A1.2 / 12 savollik tekshiruv) → kuniga 5, 10 yoki 15+ daqiqa. Saqlanadi: `profiles.plan` (`set_my_plan`) va `mz_plan_<login>`. Birorta test ishlamagan va rejasi yo'q odam bosh sahifadan shu yerga yo'naltiriladi (sessiyada 1 marta, «Keyinroq» bor) |
| Kunlik dars | `planToday()`, `planGo(k)`, `dayCard()` | Qadamlar: `abc` alifbo, `rev` takrorlash (SRS), `vid` video, `new` yangi so'zlar (kartochka → test), `gram` grammatika testi, `sent` gaplarni yozish (`tyStart`, 3/4/6 ta gap), `hor` tinglash. Hajmi `PSZ` (5/10/15 daqiqa). **Holat alohida saqlanmaydi**: bugungacha va bugungi `attempts` solishtiriladi, shuning uchun hamma qurilmada bir xil |
| Keyingi qadam | `planNextHtml()`, `planBar()` | Natija sahifasida katta tugma; grammatika va video sahifasida pastdagi panel (`#plBar`) |
| Kun yakuni | `#/day`: `dayPage()` | Bugungi natija, ertangi reja, ulashish; hammasi tugasa konfetti |
| Yo'l xaritasi | `#/learn` (Menschen), `#/learn/m` (Momente): `learnHome()` | 24 bekat: `STN` (Berlin … Neuschwanstein); A2 — `#/learn/b`, `STN2`. Hech narsa qulflanmagan. Bekat o'tildi = so'zlarning 85%i to'g'ri topilgan + grammatika testi ≥ 80% (`stOf`) |
| Dars sahifasi | `#/learn/<n>`, `#/learn/m<n>`, `#/learn/0` (alifbo): `learnLesson`, `alphaPage` | Video faqat Menschen 1–12 da, grammatika ikkala kitobda 1–24. `chainUnits` lug'ati yo'q, lekin grammatikasi bor darsni ham oladi. Mehmonga ham ochiq |
| Qidiruv | `srOpen()`: 🔍, `/` tugmasi, bosh sahifadagi maydon | So'z (4 tilda), dars, grammatika, bo'lim, gap |
| Ilova sahifasi | `#/app[/apk]`: `appPage(sub)`, `iosGuide()`, `iosSteps(k)` | **Android** — APK yuklash tugmasi va 3 qadam (`#/app/apk` ochilsa yuklash o'zi boshlanadi), Chrome taklif qilsa PWA ham. Samsung telefonda (`SMSG`: UA yoki `userAgentData` modeli) «Avtomatik bloklovchi» haqida izoh (`samNote`): One UI 6.1.1+ da u boshidan yoqilgan va APK'ni to'sadi. **iPhone** — Safari ichida butun ekranli rasmli yo'riqnoma. **Telegram ichida** — ikkalasi ham tashqi brauzerda ochiladi (`tgOut`): Telegram'ning o'z `addToHomeScreen` oynasi ishlatilmaydi (iPhone'da yo'q tugmani ko'rsatadi, Android'da bosh ekran qulflangan bo'lsa ishlamaydi) |
| Admin | `admin_plan_stats()` | «O'sish» bo'limida: nima uchun o'rganishadi, qaysi darajadan, kuniga qancha |
| Ma'lumot | `learn.js` | `phrases` (12×8, `"de\|uz\|ru\|en"`), `alpha` (30 harf), `sounds` (12 birikma), `quiz` («Eshiting va toping», 16 ta) |
| Audio | `audio/l/*.mp3`, `tools/learn/build_audio.py` | id: `p<u>-<n>` ibora, `g<u>-<k>-<j>` grammatika misoli, `a<k>`/`ae<k>` harf/misol, `s<k>`, `q<k>`. Iboralarni o'zgartirsangiz: `python3 tools/learn/build_audio.py p3-*` |
| Video | `video/l<u>-<til>.mp4` + `.vtt`, `tools/learn/script.py`, `make_videos.py`, `slide.html`, `cbuz.py`, `de_tts.py` | Slaydlar Playwright bilan, hikoya — Bekzodning ovozi klonlanadi (Chatterbox), nemischa — Piper. `--draft` — tez qoralama. Hikoyada `{so'z}` — nemis ovozi, `[[A\|B]]` — A ko'rinadi, B o'qiladi. Ko'rilgani `mz_lv_<login>` (≥ 80% — ko'rildi). Muqova: `video/l<u>-<til>.webp` (`poster`, iPhone'da qora ko'rinmasin) |
- **iPhone'da «Ulashish» qayerda** (Safari versiyasi `Version/NN` dan, iOS raqami 26+ da muzlatilgan): 27+ — manzilning chapidagi ≡ menyu ichida, 26 — o'ngdagi •••, 18 va eski — o'rtadagi belgi, iPad — tepada o'ngda. Yangi iOS chiqsa shu joyni tekshiring (`k` tanlovi `iosGuide` da). Tugma nomlari telefon tilida (`PHL`), iPhone'da o'zbekcha yo'q — ruscha ko'rsatiladi. Oyna `position: fixed` va o'zi ichida suriladi: sahifa surilsa Safari paneli yig'ilib, kerakli tugma yo'qoladi.

## Android ilovasi (android/, 2026-12-26)
Yengil qobiq (≈0,2 MB, kutubxonasiz, bitta `MainActivity.java`): saytni WebView'da to'liq ekranda ochadi. Yangi mazmun saytdan keladi, shuning uchun sayt o'zgarsa ilovani qayta chiqarish **shart emas**.
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Mikrofon | `askMic()`, 1.1 (kod 2) dan | Faqat o'z saytimizga, faqat mikrofon. Eski ilovada (`NAT.version() < 2`) Sprechen o'rniga «ilovani yangilang» chiqadi |
| Paket | `com.dieperspektive.app`, minSdk 24, targetSdk 36 | Nomini o'zgartirmang (Google Play'da ham shu bo'ladi). Versiya: `android/version` (`kod nom`) |
| Sayt bilan bog'lanish | `window.DPApp` (Java `Bridge`), app.js `NAT`, `dpBack()` | `version()`, `ready()` — ochilish ekrani yo'qoladi, `bars(tepa, past, yorug')` — telefon panellari rangi, `speak(matn, til, tezlik)` / `hush()` — telefon ovozi (WebView'da `speechSynthesis` yo'q, kurs.js boshida o'rniga qo'yiladi), `copy`, `share` (`navigator.clipboard.writeText` va `navigator.share` ham shu yerda ularga ulanadi). «Orqaga»: `dpBack()` ochiq oynani yopadi yoki oldingi sahifaga o'tadi, 0 qaytsa ilova yopiladi |
| Tashqi havolalar | `mine()` / `open()` | Faqat o'z saytimiz ichkarida, t.me va boshqalar tashqi ilovada. `dieperspektive://open?go=live/123456` → `#/live/123456` |
| Eski WebView | `WV_MIN = 87`, `WV_GOOD = 111` | 87 dan eski — sayt ochilmaydi, «Yangilash / Brauzerda ochish» oynasi; 87–110 — ishlaydi, 3 kunda bir marta yangilash taklifi. Saytga yangiroq JS/CSS qo'shsangiz shu chegarani qayta ko'ring |
| Yig'ish | `android/build.sh` (aapt2 + javac + d8, Gradle yo'q) | `android/**` o'zgarib push bo'lsa GitHub Actions yig'adi, emulatorda (Android 10, 14, 16; `android/test.py`) sinaydi, `app/diePerspektive.apk` ni ham o'rnatib ko'radi va natijani `android-out-<api>` shoxiga qo'yadi: `unsigned.apk`, `shots/`, `result-*.json` |
| Imzolash | qo'lda, `apksigner` | Kalit repoda ham, GitHub'da ham **yo'q**: Bekzodda `dieperspektive-kalit.zip` (kalit + parol). Yangi versiyada so'rang: `apksigner sign --ks dieperspektive.p12 --out app/diePerspektive.apk unsigned.apk`. Boshqa kalit bilan imzolansa eski ilova ustiga o'rnatilmaydi |
| Yangi versiya | `android/version`, kurs.js `APK.v`, `APK.size` | Hozir 1.1 (kod 2). Ikkalasi bir xil raqam bo'lsin: eski ilovada bosh sahifada «Yangi versiya chiqdi» chiqadi |
- **Google Play va tasdiqlash (Bekzodning o'zi qiladi):** 2027-yil yanvaridan Google tasdiqlanmagan dasturchining APK'larini o'rnatishni bosqichma-bosqich qiyinlashtiradi (bir martalik sozlama va 24 soat kutish). Yechim — Play Console hisobi (bir martalik $25, shaxsni tasdiqlash). Play uchun AAB kerak (`aapt2 --proto-format` + bundletool), kalit sifatida shu kalitni bering, aks holda APK o'rnatganlar Play orqali yangilay olmaydi.

## Dizayn 3.0 (2026-12-26): Germaniya fotosuratlari, stikersiz
| Nima | Qayerda | Qisqacha |
|---|---|---|
| Uslub | `style.css` | MIRAI tuzilishi, Germaniya muhiti: bosh sahifada Neuschwanstein (kun/tun ikki surat), fotosuratli kartochkalar, nav ostida qora-qizil-oltin chiziq. **Stiker va rasmli bezak emoji ishlatilmaydi** (Bekzodning qarori) |
| Shriftlar | `assets/f/` | `--f` Manrope (lotin, kirill), `--fd` Gotisch — faqat nemischa bezak so'zlar (`<span class="de" lang="de">`), `--fe` — haqiqiy emoji. Google Fonts ulanmaydi |
| Ikonkalar | `ic('kalit')`, `UIi` shrifti | Matndagi interfeys emojilari (📚 ✅ 🔥 …) o'zi chiziqli ikonka bo'lib chiqadi: `ui-icons.woff2` `--f` boshida turadi, `unicode-range` bilan cheklangan. Lug'at so'zining emojisi `em()` bilan (yoki `--fe`). Yangi belgi: `tools/ui/icons_font.py`. `U+FE0F` yozmang — ikonka chiqmay qoladi. Shrift fayli o'zgarsa `?v=N` ni `style.css` va `index.html` (preload) da oshiring. O'lchamlari (ascent/descent) Manrope bilan bir xil bo'lishi shart: Safari qator chizig'ini ro'yxatdagi birinchi shriftdan oladi |
| Rasmlar | `ph(k)` = `assets/ph/<k>.webp`, `ph(k, 1)` = katta `-l` | Kartochka: `pt(k, sarlavha, nemischa, izoh, href, opt)`; rasm markazi `PHF`, rang `PHC`. Yangi rasm: `tools/ui/photos.py` ga yozib `build_photos.py`, keyin `build_ui.py`. Faqat Unsplash litsenziyasi, manba `photos.py` da |
| Banner | `sHead(k, de, sarlavha, izoh, side)`, `lsHead()` | Bo'lim tepasidagi surat. Bo'sh holat: `emptyBox(k, matn, href, tugma)` |
| Menyu | `nav()`, `tabbar()`, `curTab()` | ≥860px: tepada 4 bo'lim, qidiruv, til, mavzu, do'stlar, profil. <860px: tepada logo, qidiruv, profil; pastda 5 tab `#tabs` (Bosh sahifa, O'rganish, Takrorlash, Do'stlar, Profil). Klaviatura ochilsa (`body.kb`) va fokus rejimida (`body.focus`: test, imtihon, kartochka, Arena) yashirinadi |
| Natija | `result()` `.rsh` | Surat ustida foiz halqasi, ball sanog'i, ≥80% da `confetti()`, keyin «Keyingi qadam» |
| Test | `quiz()` | To'g'ri — `fx-ok`, xato — `fx-bad`; ketma-ket ≥3 — `#qzS`. Klaviatura: 1–9 variant, Enter — keyingi |
| Bo'limga kirish | kurs.js `CV`, `.cv-*` | 2026-12-30, namuna — Bekzod yuborgan MIRAI videosi. Fotosuratli kartochka (`.pt`) bosilsa butun ekranga ochiladi, ustida nemischa nom (`.de`) va bo'lim nomi chiqadi, sahifa shu parda ostida chiziladi va yuklanadi (sekin bo'lsa ostida chiziq). Chiqishda parda darhol yopiladi va kartochka kichrayib joyiga qaytadi (`CV.back(from)`, `hashchange` da). Yangi kartochka `.pt` + `.pt-ph` bilan yasalsa o'zi ishlaydi. Pastki menyu va oddiy havolalarda parda yo'q; iPhone'da barmoq bilan surib qaytilganda ham chiqmaydi |
| Telefonda qasr | `style.css` «telefonda bosh sahifa» | ≤599px: qasr to'liq ko'rinadi, kunlik dars uning ostidan boshlanadi. Balandlik suratga bog'langan (`hero-*-m.webp`, 1200×1346): surat almashsa `69vw` / `57.4vw` sonlarini ham o'zgartiring. 600px dan kompyuterdagi ko'rinish |
| Animatsiya | `reveal()` (`.rv`), kompyuterda kartochka ustiga borilsa surati xiralashadi, hero parallaks, kartochka egilishi, uchar yulduz | `prefers-reduced-motion` da hammasi o'chadi |
| Klasslar | `style.css` | `.hro` hero, `.td` bugungi dars, `.pt` kartochka, `.btg` to'r, `.bn` banner, `.rm` yo'l xaritasi, `.ls` dars, `.nx` keyingi qadam, `.dy` kun yakuni, `.ob` boshlash savollari, `#srch` qidiruv, `.ap` ilova, `.go-bar` yopishqoq boshlash paneli, `.cta` / `.ghost` tugmalar |
- Oq matnli fon uchun doim `--acc-fill`, `--ok-fill`, `--bad-fill` (kontrast ≥ 4.5); `--acc` faqat matn va chiziq uchun. Surat ustidagi matn ostida gradient bo'lsin.
- Animatsiyada faqat `transform` va `opacity`. `#app.pg` da `fill-mode: backwards` turishi shart: `both` qilinsa `transform` qolib ketadi va ichidagi `position: fixed` tugmalar ekrandan chiqib ketadi.
- `position: fixed` element `contain: paint` yoki `transform` li ota ichida ishlamaydi — `body` ga qo'shing (`modal`, `#plBar`, `#umMenu` shunday).
- Bosish maydoni ≥ 40–44px, shrift ≥ 12px, fokus halqasi `--ring`. Bir qatorli `//` izohni kod qatori o'rtasiga qo'ymang (bir marta `scrollTo` ni o'chirib qo'ygan).
- Qisqa klass nomlaridan (`.tx`, `.tw`, `.rv`, `.ok`) umumiy qoida yozmang, ota klassi bilan cheklang: 29-dekabrda `.tx` va `.tw` yozish mashqidan chiqib, pastki menyu va jadvallarni buzgan edi; `.rv` esa animatsiya klassi (boshida ko'rinmaydi).
- **`data-go` faqat kunlik dars tugmalari uchun** (`kurs.js` da butun hujjatga ulangan). Universitet imtihonida `data-eg`: 26-dekabrdan 1-yanvargacha ikkalasi bir xil bo'lib, savol almashtirgan odam imtihondan chiqib ketardi.
- Kartochka aylanishi (`.cd-in.fl`): yashirin tomon `visibility: hidden` bilan ham o'chiriladi — faqat `backface-visibility` ga ishonmang.
- iPhone (Safari) uchun WebKit'da sinash: Linux'da `apt install gir1.2-webkit2-4.1 python3-gi`, python3.12 + Gtk.OffscreenWindow (390×844). Chrome'da ko'rinmaydigan farqlar shu yerda chiqadi.
- Skrinshotlar (`assets/shots`, `app-shot.webp`, `og.jpg`) dizayn o'zgarsa qayta olinadi.
