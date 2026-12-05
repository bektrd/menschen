# Menschen A1.1 lug'at sayti (oddiy HTML/JS)

Fayllar: `index.html`, `app.js`, `vocab.js` (so'zlar), `config.js` (Supabase kalitlari), `supabase.sql`.

## GitHub Pages'da ishga tushirish
1. github.com → New repository (masalan `menschen`), Public.
2. "uploading an existing file" orqali shu papkadagi hamma fayllarni yuklang → Commit.
3. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, `/ (root)` → Save.
4. 1–2 daqiqadan keyin sayt: `https://LOGINGIZ.github.io/menschen/`
5. Yangilanish: fayl o'zgarib `push` bo'lsa, sayt o'zi yangilanadi.

## Haqiqiy login-parol va admin (Supabase, bepul)
Kalitlarsiz sayt "lokal rejim"da ishlaydi: hisoblar faqat shu brauzerda, admin paneli yo'q.
1. supabase.com → New project.
2. Authentication → Providers → Email → "Confirm email" ni o'chiring.
3. SQL Editor → `supabase.sql` mazmunini qo'yib Run.
4. Project Settings → API: `Project URL` va `anon public` kalitni `config.js` ga yozing, push qiling.
5. Saytda ro'yxatdan o'ting, so'ng `supabase.sql` oxiridagi `insert into admins ...` qatorini (login nomingiz bilan) ishga tushiring → "Admin" bo'limi chiqadi.

## So'z qo'shish
`vocab.js` ning OXIRIGA yangi `{id:358,u:1,de:"...",uz:"...",e:"emoji"}` qo'shing. Eski id'larni o'zgartirmang.
