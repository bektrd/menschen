const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WORDS = window.VOCAB, WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
const UNITS = [...new Set(WORDS.map(w => w.u))].sort((a, b) => a - b);
const SB = (window.SUPABASE_URL && window.supabase) ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let ME = null, ADMIN = false, ATT = [], QZ = null, PROF = null, UID = null, ADM = null;
document.head.insertAdjacentHTML('beforeend', `<style>
.tag{display:inline-block;font-size:.7rem;padding:1px 7px;margin-left:6px;border-radius:6px;background:var(--slate);color:#fff;vertical-align:middle}
.tiles{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.tile{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 16px;min-width:110px}.tile b{display:block;font-size:1.4rem}.tile span{color:var(--mute);font-size:.8rem}
.pill{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:7px 14px;margin:3px 4px 3px 0;font:inherit;cursor:pointer}
.pill.on{background:var(--sage);color:var(--on-acc);border-color:var(--sage)}.pill.sm{padding:3px 10px;font-size:.85rem}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:2px}.seg{display:inline-flex;gap:2px}.seg .pill{margin:0}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:14px 0}
.qtg{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}
.qt{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:12px;text-align:left;cursor:pointer;font:inherit;display:flex;flex-direction:column;gap:4px;margin:0}
.qt.on{border-color:var(--sage);background:color-mix(in srgb,var(--sage) 18%,var(--card))}.qt b{font-size:1.1rem}.qt small{color:var(--mute)}
</style>`);

/* ---------- 3 til: UZ | RU | EN ---------- */
const LANGS = ['uz', 'ru', 'en'];
let LANG = localStorage.getItem('mz_lang'); if (!LANGS.includes(LANG)) LANG = 'uz';
const T = {
  login: "Kirish|Вход|Log in", register: "Ro'yxatdan o'tish|Регистрация|Sign up", create: "Hisob yaratish|Создать аккаунт|Create account",
  loginPh: "Login (a-z, 0-9)|Логин (a-z, 0-9)|Username (a-z, 0-9)", passPh: "Parol (kamida 6 belgi)|Пароль (минимум 6 символов)|Password (min 6 characters)",
  badLogin: "Login: 3–20 ta lotin harf, raqam yoki _ . -|Логин: 3–20 латинских букв, цифр или _ . -|Username: 3–20 Latin letters, digits or _ . -",
  taken: "Bu login band|Этот логин занят|This username is taken", wrong: "Login yoki parol noto'g'ri|Неверный логин или пароль|Wrong username or password",
  localNote: "Lokal rejim: hisoblar faqat shu brauzerda saqlanadi.|Локальный режим: аккаунты хранятся только в этом браузере.|Local mode: accounts are stored in this browser only.",
  logout: "Chiqish|Выйти|Log out", hello: "Salom|Привет|Hello",
  sub: "Bugun nimani o'rganamiz? Bo'limni tanlang.|Что учим сегодня? Выберите раздел.|What shall we learn today? Pick a section.",
  tTests: "testlar|тесты|tests", tAcc: "to'g'ri javob|верных ответов|accuracy", tMastered: "o'zlashtirilgan|выучено|mastered", tMist: "xatolar|ошибки|mistakes",
  vocab: "Lug'at|Словарь|Vocabulary", vocabSub: "{n} so'z · Lektion 1–12|{n} слов · Lektion 1–12|{n} words · Lektion 1–12",
  mistCard: "Xatolar ustida ishlash|Работа над ошибками|Review mistakes", mistSub: "{n} ta xato so'z|Слов с ошибками: {n}|{n} words to review",
  results: "Natijalarim|Мои результаты|My results", nTests: "{n} ta test|Тестов: {n}|{n} tests", admin: "Admin|Админ|Admin",
  leader: "🏆 Reyting (eng faol 10 ta)|🏆 Рейтинг (10 самых активных)|🏆 Leaderboard (10 most active)",
  cUser: "Login|Логин|User", cTests: "Testlar|Тесты|Tests", cQ: "Savollar|Вопросы|Questions",
  test: "✍️ Test|✍️ Тест|✍️ Test", words: "📖 So'zlar|📖 Слова|📖 Words",
  s1: "1. Darslar (Lektion)|1. Уроки (Lektion)|1. Lessons (Lektion)", s2: "2. Tarjima tili|2. Язык перевода|2. Translation language",
  s3: "3. Savol yo'nalishi|3. Направление вопросов|3. Question direction", s4: "4. Javob turi|4. Тип ответа|4. Answer type",
  s5: "5. Variantlar soni|5. Количество вариантов|5. Number of options", s6: "6. Savollar soni|6. Количество вопросов|6. Number of questions",
  all: "Hammasi|Все|All", clear: "Tozalash|Очистить|Clear",
  dA: "Nemischa so'z, tarjimasini toping|Немецкое слово — найдите перевод|German word — find the translation",
  dB: "Tarjima, nemischasini toping|Перевод — найдите немецкое слово|Translation — find the German word",
  dM: "Hammasi aralash|Всё вперемешку|Everything mixed",
  mChoice: "Variantlardan tanlash|Выбор из вариантов|Multiple choice", mChoiceD: "Javobni ro'yxatdan tanlang|Выберите ответ из списка|Pick the answer from a list",
  mType: "O'zim yozaman|Ввод ответа|Type the answer", mTypeD: "Taxmin qilib bo'lmaydi|Угадать нельзя|No guessing",
  emo: "Rasm (emoji)|Картинки (emoji)|Pictures (emoji)", onlyM: "Faqat xatolarim|Только мои ошибки|Only my mistakes",
  start: "Testni boshlash →|Начать тест →|Start test →", summary: "Darslar: {u} · so'zlar: {w}|Уроки: {u} · слов: {w}|Lessons: {u} · words: {w}",
  noWords: "Tanlangan shartlarga mos so'z topilmadi.|Нет слов по выбранным условиям.|No words match your selection.",
  findDe: "Nemischasini toping|Найдите немецкий вариант|Find the German word", findTr: "Tarjimasini toping|Найдите перевод|Find the translation",
  typePh: "Javobni yozing…|Введите ответ…|Type your answer…", check: "Tekshirish|Проверить|Check", next: "Keyingi ↵|Далее ↵|Next ↵",
  right: "✔ To'g'ri!|✔ Верно!|✔ Correct!", wrongA: "✘ To'g'ri javob: |✘ Правильный ответ: |✘ Correct answer: ",
  saving: "Natija saqlanmoqda…|Сохранение результата…|Saving result…", saveErr: "Saqlashda xato: |Ошибка сохранения: |Save error: ",
  result: "Natija|Результат|Result", newTest: "Yangi test|Новый тест|New test", reviewM: "Xatolar ustida ishlash|Работа над ошибками|Review mistakes",
  mistakes: "Xatolar|Ошибки|Mistakes", correctA: "To'g'ri javoblar|Верные ответы|Correct answers",
  qCol: "Savol|Вопрос|Question", yourA: "Sizning javob|Ваш ответ|Your answer", corrA: "To'g'ri javob|Правильный ответ|Correct answer",
  allRight: "Hammasi to'g'ri! 🎉|Всё верно! 🎉|All correct! 🎉",
  noMist: "Hozircha xato so'zlar yo'q. Test ishlang! 🙂|Пока нет слов с ошибками. Пройдите тест! 🙂|No mistakes yet. Take a test! 🙂",
  practiceOnly: "Faqat shularni mashq qilish|Тренировать только их|Practice only these",
  unitProg: "Darslar bo'yicha natijangiz|Ваши результаты по урокам|Your progress by lesson",
  hLesson: "Dars|Урок|Lesson", hTopic: "Mavzu|Тема|Topic", hWords: "So'zlar|Слова|Words", hCorrect: "To'g'ri javob|Верные ответы|Correct",
  noYet: "hali yo'q|пока нет|none yet", nAns: "{n} javob|ответов: {n}|{n} answers", recent: "Oxirgi urinishlar|Последние попытки|Recent attempts",
  welcomeBack: "diePerspektive'ga qaytganingizdan xursandmiz!|С возвращением в diePerspektive!|Welcome back to diePerspektive!",
  welcomeNew: "diePerspektive'ga xush kelibsiz!|Добро пожаловать в diePerspektive!|Welcome to diePerspektive!",
  noAcc: "Hisobingiz yo'qmi?|Нет аккаунта?|No account yet?", regNow: "Ro'yxatdan o'ting|Зарегистрируйтесь|Sign up now",
  haveAcc: "Hisobingiz bormi?|Уже есть аккаунт?|Already have an account?", showPw: "Parolni ko'rsatish|Показать пароль|Show password",
  themeT: "Kun / tun rejimi|Дневной / ночной режим|Day / night mode", fxT: "Fon animatsiyasi|Анимация фона|Background animation",
  hDate: "Sana|Дата|Date", hRes: "Natija|Результат|Result", view: "ko'rish|смотреть|view"
};
const t = (k, o) => { let s = (T[k] || k).split('|')[LANGS.indexOf(LANG)] ?? k; for (const x in o || {}) s = s.replace('{' + x + '}', o[x]); return s };
const TT = {
  uz: {1:"Salomlashish, davlatlar, alifbo",2:"Kasblar, oilaviy holat, raqamlar",3:"Oila va tillar",4:"Mebel, sifatlar, narxlar",5:"Ranglar, buyumlar, materiallar",6:"Ofis va kompyuter",7:"Bo'sh vaqt, hobbi",8:"Hafta kunlari, kun vaqti, soat",9:"Ovqat va ichimliklar",10:"Transport va sayohat",11:"Kundalik ishlar",12:"Fasllar, oylar, bayramlar"},
  ru: {1:"Приветствия, страны, алфавит",2:"Профессии, семейное положение, числа",3:"Семья и языки",4:"Мебель, прилагательные, цены",5:"Цвета, предметы, материалы",6:"Офис и компьютер",7:"Досуг, хобби",8:"Дни недели, время суток, часы",9:"Еда и напитки",10:"Транспорт и путешествия",11:"Повседневные дела",12:"Времена года, месяцы, праздники"},
  en: {1:"Greetings, countries, alphabet",2:"Jobs, marital status, numbers",3:"Family and languages",4:"Furniture, adjectives, prices",5:"Colours, objects, materials",6:"Office and computer",7:"Free time, hobbies",8:"Weekdays, times of day, clock",9:"Food and drinks",10:"Transport and travel",11:"Daily routines",12:"Seasons, months, holidays"}
};
const title = u => TT[LANG][u] || '';

/* ---------- ma'lumotlar qatlami: Supabase yoki lokal ---------- */
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mz:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const mail = u => u + '@menschen.app';
const DB = {
  async init() {
    if (SB) {
      const { data } = await SB.auth.getSession(); const u = data.session?.user; UID = u?.id || null;
      ME = u ? (u.user_metadata?.username || u.email.split('@')[0]) : null;
      if (ME) { const r = await SB.from('profiles').select('*').eq('id', UID).maybeSingle(); PROF = r.data || null; ADMIN = PROF?.role == 'admin'; SB.rpc('touch_active').then(() => {}) }
    } else ME = localStorage.getItem('mz_me');
    if (ME) await DB.load();
  },
  async signUp(u, p) {
    if (SB) { const { error } = await SB.auth.signUp({ email: mail(u), password: p, options: { data: { username: u } } }); if (error) throw error; return DB.signIn(u, p) }
    const us = LS('mz_users', {}); if (us[u]) throw new Error(t('taken'));
    us[u] = await sha(p); localStorage.setItem('mz_users', JSON.stringify(us)); localStorage.setItem('mz_me', u); ME = u;
  },
  async signIn(u, p) {
    if (SB) { const { error } = await SB.auth.signInWithPassword({ email: mail(u), password: p }); if (error) throw new Error(t('wrong')); await DB.init(); return }
    if (LS('mz_users', {})[u] !== await sha(p)) throw new Error(t('wrong'));
    localStorage.setItem('mz_me', u); ME = u;
  },
  async signOut() { if (SB) await SB.auth.signOut(); localStorage.removeItem('mz_me'); ME = null; ADMIN = false; ATT = []; PROF = null; UID = null; ADM = null },
  async load() {
    if (SB) { const r = await SB.from('attempts').select('*').eq('user_id', UID).order('created', { ascending: false }).limit(2000); ATT = r.data || [] }
    else ATT = LS('mz_att', []).filter(a => a.username === ME).reverse();
  },
  async save(a) {
    a.username = ME;
    if (SB) { const r = await SB.from('attempts').insert(a).select().single(); if (r.error) throw r.error; ATT.unshift(r.data); return r.data }
    a.id = Date.now(); a.created = new Date().toISOString();
    const all = LS('mz_att', []); all.push(a); localStorage.setItem('mz_att', JSON.stringify(all)); ATT.unshift(a); return a;
  }
};
const mine = () => ATT;

/* ---------- yordamchilar ---------- */
const norm = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/ё/g,'е').replace(/[’'`.?!]/g,'').replace(/\s+/g,' ').trim();
function accepts(tx, lang) {
  const out = new Set([tx]);
  for (let p of (lang == 'de' ? tx.split(' / ') : tx.split(/[;\/,]/))) {
    if (lang == 'de') p = p.split(',')[0]; p = p.trim();
    out.add(p); out.add(p.replace(/\(.*?\)\s*/g, '').trim()); out.add(p.replace(/\./g, '')); if (lang == 'en') out.add(p.replace(/^to /, ''));
  } return [...out].filter(Boolean);
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
function stats(att = mine()) {
  const s = {}; att.forEach(a => (a.answers || []).forEach(x => { if (!WMAP[x.id]) return; const r = s[x.id] ??= { w: 0, r: 0 }; x.ok ? r.r++ : r.w++ })); return s;
}
const mistakeIds = att => Object.entries(stats(att)).filter(([, v]) => v.w > v.r).map(([k]) => +k);
const fmt = d => new Date(d).toLocaleString(LANG, { dateStyle: 'short', timeStyle: 'short' });
const pct = a => a.total ? Math.round(100 * a.correct / a.total) : 0;
const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
const UHf = () => `<tr><th>${t('hLesson')}</th><th>${t('hTopic')}</th><th>${t('hWords')}</th><th>${t('hCorrect')}</th></tr>`;
function unitRows(att) {
  const s = stats(att);
  return UNITS.map(u => {
    const ws = WORDS.filter(w => w.u == u); let n = 0, ok = 0; ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r } });
    return `<tr><td>L${u}</td><td>${title(u)}</td><td>${ws.length}</td><td>${n ? `<div class="bar"><i style="width:${Math.round(100 * ok / n)}%"></i></div><small>${Math.round(100 * ok / n)}% (${t('nAns', { n })})</small>` : `<span class="mute">${t('noYet')}</span>`}</td></tr>`;
  }).join('');
}
function summary(att) {
  const s = stats(att); let m = 0, x = 0, n = 0, ok = 0;
  Object.values(s).forEach(v => { if (v.r >= 2 && v.r > v.w) m++; if (v.w > v.r) x++ }); att.forEach(a => { n += a.total; ok += a.correct });
  return { tests: att.length, q: n, acc: n ? Math.round(100 * ok / n) : 0, mastered: m, mistakes: x };
}
const histRows = att => att.slice(0, 15).map(a => `<tr><td>${fmt(a.created)}</td><td>${esc(a.units)}</td><td>${a.correct}/${a.total} (${pct(a)}%)</td><td><a href="#/result/${a.id}">${t('view')}</a></td></tr>`).join('');

/* ---------- ko'rinishlar ---------- */
let S = { units: new Set([1]), lang: LANG, dir: 'mix', mode: 'choice', n: 8, cnt: 20, emo: true, onlyM: false };
const P = (txt, on, k, v, cls = '') => `<button type="button" class="pill ${cls}${on ? ' on' : ''}" data-k="${k}" data-v="${v}">${txt}</button>`;
const QT = (code, d, on, k, v) => `<button type="button" class="qt${on ? ' on' : ''}" data-k="${k}" data-v="${v}"><b>${code}</b><small>${d}</small></button>`;
const tabs = cur => `<p class="row"><a class="btn${cur == 'test' ? '' : ' alt'}" href="#/vocab">${t('test')}</a> <a class="btn${cur == 'words' ? '' : ' alt'}" href="#/words">${t('words')}</a></p>`;
const unitPills = () => `<div class="row"><button type="button" class="pill sm" data-act="all">${t('all')}</button><button type="button" class="pill sm" data-act="none">${t('clear')}</button></div><div class="row">${UNITS.map(u => P('Lektion ' + u, S.units.has(u), 'u', u)).join('')}</div>`;
const langPills = () => `<div class="row">${P("O'zbek", S.lang == 'uz', 'lang', 'uz')}${P('Русский', S.lang == 'ru', 'lang', 'ru')}${P('English', S.lang == 'en', 'lang', 'en')}</div>`;
function bindPick(redraw, start) {
  app.onclick = e => {
    const b = e.target.closest('[data-k],[data-act]'); if (!b) return; const d = b.dataset;
    if (d.act == 'all') S.units = new Set(UNITS); else if (d.act == 'none') S.units = new Set(); else if (d.act == 'start') return start();
    else if (d.k == 'u') { const u = +d.v; S.units.has(u) ? S.units.delete(u) : S.units.add(u) }
    else if (d.k == 'emo' || d.k == 'onlyM') S[d.k] = !S[d.k]; else S[d.k] = ['n', 'cnt'].includes(d.k) ? +d.v : d.v;
    redraw();
  };
}
function nav() {
  const lg = LANGS.map(l => `<button class="pill sm${l == LANG ? ' on' : ''}" data-lang="${l}">${l.toUpperCase()}</button>`).join('');
  $('#nav').innerHTML = `<a href="#/" aria-label="diePerspektive"><img class="logo" src="assets/logo.png" alt="diePerspektive" width="602" height="132"></a><span class="seg">${lg}</span><span class="sp"></span>${window.BG ? `<button class="pill sm" id="tgTheme" title="${t('themeT')}" aria-label="${t('themeT')}">${BG.theme == 'dark' ? '🌙' : '☀️'}</button><button class="pill sm${BG.fx ? ' on' : ''}" id="tgFx" title="${t('fxT')}" aria-label="${t('fxT')}" aria-pressed="${BG.fx}">${BG.icon}</button>` : ''}` + (ME ? `<span class="mute">${esc(ME)}${PROF?.badge ? `<span class="tag">${esc(PROF.badge)}</span>` : ''}${SB ? '' : ' (lokal)'}</span><button class="alt" id="out" style="padding:5px 12px">${t('logout')}</button>` : '');
  $('#nav').querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; S.lang = LANG; localStorage.setItem('mz_lang', LANG); route() });
  if (window.BG) { $('#tgTheme').onclick = () => { BG.toggleTheme(); nav() }; $('#tgFx').onclick = () => { BG.toggleFx(); nav() } }
  if (ME) $('#out').onclick = async () => { await DB.signOut(); location.hash = '#/login'; route() };
}
const ICO = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
};
function authView(reg) {
  app.innerHTML = `<div class="auth"><div class="auth-art"><img src="assets/hero.jpg" alt="diePerspektive — Deutsch lernen. Neue Perspektiven." width="1462" height="1090"></div>
  <div class="card auth-card"><span class="acc-bar"></span><h1>${reg ? t('register') : t('login')}</h1><p class="mute">${reg ? t('welcomeNew') : t('welcomeBack')}</p>
  <form id="f"><label class="fld">${ICO.user}<input type="text" id="u" placeholder="${t('loginPh')}" autocomplete="username" autocapitalize="off" required></label>
  <label class="fld">${ICO.lock}<input type="password" id="p" placeholder="${t('passPh')}" autocomplete="${reg ? 'new' : 'current'}-password" required minlength="6"><button type="button" class="eye" id="eye" aria-label="${t('showPw')}" aria-pressed="false">${ICO.eye}</button></label>
  <p id="err" class="bad" style="margin:0;min-height:1.2em;font-size:.9rem"></p><button class="go">${reg ? t('create') : t('login')} →</button></form>
  <div class="sw"><span class="mute">${reg ? t('haveAcc') : t('noAcc')}</span> <a href="#/${reg ? 'login' : 'register'}">${reg ? t('login') : t('regNow')}</a></div>
  ${SB ? '' : `<p class="mute" style="margin:10px 0 0"><small>${t('localNote')}</small></p>`}</div></div>`;
  $('#eye').onclick = () => { const p = $('#p'), show = p.type == 'password'; p.type = show ? 'text' : 'password'; $('#eye').setAttribute('aria-pressed', show) };
  $('#f').onsubmit = async e => {
    e.preventDefault(); const u = $('#u').value.trim().toLowerCase(), p = $('#p').value;
    if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return $('#err').textContent = t('badLogin');
    try { await (reg ? DB.signUp(u, p) : DB.signIn(u, p)); await DB.init(); location.hash = '#/'; route() } catch (x) { $('#err').textContent = x.message }
  };
}
const card = (de, ttl, sub, href, extra = '') => `<a class="hc" href="${href}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${de}</div><b>${ttl}</b><span class="mute">${sub}</span>${extra}</a>`;
function home() {
  const sm = summary(mine()), m = mistakeIds().length, pc = Math.round(100 * sm.mastered / WORDS.length);
  app.innerHTML = `<h1>${t('hello')}, ${esc(ME)}!</h1><p class="mute">${t('sub')}</p>
  <div class="tiles">${tile(sm.tests, t('tTests'))}${tile(sm.acc + '%', t('tAcc'))}${tile(sm.mastered + '/' + WORDS.length, t('tMastered'))}${tile(sm.mistakes, t('tMist'))}</div>
  <div class="cards">${card('Wortschatz', t('vocab'), t('vocabSub', { n: WORDS.length }), '#/vocab', `<div class="bar" style="margin-top:8px"><i style="width:${pc}%"></i></div><small class="mute">${sm.mastered}/${WORDS.length} ${t('tMastered')}</small>`)}
  ${card('Fehler', t('mistCard'), t('mistSub', { n: m }), '#/mistakes')}${card('Ergebnisse', t('results'), t('nTests', { n: sm.tests }), '#/results')}${ADMIN ? card('Verwaltung', t('admin'), 'Foydalanuvchilar va natijalar', '#/admin') : ''}</div><div id="lb"></div>`;
  if (SB) SB.rpc('leaderboard').then(r => { if (r.data?.length && $('#lb')) $('#lb').innerHTML = `<div class="card"><h2>${t('leader')}</h2><table><tr><th>#</th><th>${t('cUser')}</th><th>${t('cTests')}</th><th>${t('cQ')}</th></tr>${r.data.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.username)}${x.badge ? `<span class="tag">${esc(x.badge)}</span>` : ''}</td><td>${x.tests}</td><td>${x.questions}</td></tr>`).join('')}</table></div>` });
}
function setup(err) {
  const ws = WORDS.filter(w => S.units.has(w.u)).length, L = S.lang.toUpperCase();
  app.innerHTML = `${tabs('test')}<h1>${t('vocab')} · Wortschatz</h1>${err ? `<p class="bad">${err}</p>` : ''}
  <div class="card"><h2>${t('s1')}</h2>${unitPills()}
  <h2>${t('s2')}</h2>${langPills()}
  <h2>${t('s3')}</h2><div class="qtg">${QT('DE → ' + L, t('dA'), S.dir == 'a', 'dir', 'a')}${QT(L + ' → DE', t('dB'), S.dir == 'b', 'dir', 'b')}${QT('DE ⇄ ' + L, t('dM'), S.dir == 'mix', 'dir', 'mix')}</div>
  <h2>${t('s4')}</h2><div class="qtg">${QT('🔘 ' + t('mChoice'), t('mChoiceD'), S.mode == 'choice', 'mode', 'choice')}${QT('⌨️ ' + t('mType'), t('mTypeD'), S.mode == 'type', 'mode', 'type')}</div>
  ${S.mode == 'choice' ? `<h2>${t('s5')}</h2><div class="row">${[4, 6, 8, 10, 12].map(n => P(n, S.n == n, 'n', n)).join('')}</div>` : ''}
  <h2>${t('s6')}</h2><div class="row">${[10, 20, 30, 50].map(n => P(n, S.cnt == n, 'cnt', n)).join('')}${P(t('all'), S.cnt == 0, 'cnt', 0)}</div>
  <p class="row">${P(t('emo'), S.emo, 'emo', 1)}${P(t('onlyM'), S.onlyM, 'onlyM', 1)}</p>
  <p class="row" style="justify-content:space-between"><span class="mute">${t('summary', { u: S.units.size, w: ws })}</span><button type="button" data-act="start">${t('start')}</button></p></div>`;
  bindPick(() => setup(), () => startQuiz(S));
}
function words() {
  const ws = WORDS.filter(w => S.units.has(w.u));
  app.innerHTML = `${tabs('words')}<h1>${t('words')}</h1><div class="card"><h2>${t('s2')}</h2>${langPills()}<h2>${t('s1')}</h2>${unitPills()}</div>
  <div class="card"><table>${ws.map(w => `<tr><td class="mute">L${w.u}</td><td>${w.e}</td><td><b>${esc(w.de)}</b></td><td>${esc(w[S.lang])}</td></tr>`).join('')}</table></div>`;
  bindPick(() => words(), () => { });
}
function startQuiz(o) {
  const un = [...o.units]; let ws = WORDS.filter(w => un.includes(w.u));
  if (o.onlyM) { const m = new Set(mistakeIds()); ws = ws.filter(w => m.has(w.id)) }
  if (!ws.length) return setup(t('noWords'));
  ws = shuffle(ws.slice()); if (o.cnt) ws = ws.slice(0, o.cnt);
  let pool = WORDS.filter(w => un.includes(w.u)); if (pool.length < o.n) pool = WORDS;
  const L = o.lang, qs = ws.map(w => {
    const d = o.dir == 'a' ? 'de-' + L : o.dir == 'b' ? L + '-de' : (Math.random() < .5 ? 'de-' + L : L + '-de'), [f, to] = d.split('-'), a = w[to];
    const it = { id: w.id, dir: d, q: w[f], a, acc: accepts(a, to), emoji: o.emo ? w.e : '' };
    if (o.mode == 'choice') { const wr = []; for (const x of shuffle(pool.slice())) { const tx = x[to]; if (x.id != w.id && tx != a && !wr.includes(tx)) wr.push(tx); if (wr.length >= o.n - 1) break } it.opts = shuffle([...wr, a]) }
    return it;
  });
  QZ = { qs, o: { ...o }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}
function quiz() {
  if (!QZ) return location.hash = '#/vocab';
  const q = QZ.qs[QZ.i], o = QZ.o, to = q.dir.split('-')[1];
  app.innerHTML = `<div class="card" style="text-align:center"><div class="mute">${QZ.i + 1} / ${QZ.qs.length}</div><div class="bar"><i style="width:${QZ.i / QZ.qs.length * 100}%"></i></div>
  <div style="font-size:3rem;margin-top:14px">${q.emoji}</div><div style="font-size:1.6rem;margin:8px 0 18px">${esc(q.q)}</div><div class="mute">${to == 'de' ? t('findDe') : t('findTr')}</div>
  ${o.mode == 'choice' ? `<div class="opts" id="opts">${q.opts.map(x => `<button class="alt">${esc(x)}</button>`).join('')}</div>` : `<form id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" placeholder="${t('typePh')}"><button>${t('check')}</button></form>`}
  <p id="fb" style="min-height:2em;font-size:1.1rem"></p><button id="next" style="display:none">${t('next')}</button></div>`;
  QZ.done = false;
  const answer = (g, ok, btn) => {
    if (QZ.done) return; QZ.done = true; QZ.res.push({ id: q.id, d: q.dir, g, ok });
    if (o.mode == 'choice') document.querySelectorAll('#opts button').forEach(b => { b.disabled = true; if (b.textContent == q.a) { b.style.background = 'var(--ok)'; b.style.color = '#fff' } });
    if (btn && !ok) { btn.style.background = 'var(--bad)'; btn.style.color = '#fff' }
    $('#fb').className = ok ? 'ok' : 'bad'; $('#fb').textContent = ok ? t('right') : t('wrongA') + q.a;
    if ($('#ti')) $('#ti').disabled = true; $('#next').style.display = 'inline-block'; $('#next').focus();
  };
  if (o.mode == 'choice') document.querySelectorAll('#opts button').forEach(b => b.onclick = () => answer(b.textContent, b.textContent == q.a, b));
  else { $('#tf').onsubmit = e => { e.preventDefault(); const g = $('#ti').value; answer(g, q.acc.some(a => norm(a) == norm(g))) }; $('#ti').focus() }
  $('#next').onclick = next;
}
async function next() {
  if (!QZ?.done) return; QZ.i++; if (QZ.i < QZ.qs.length) return quiz();
  $('#next').disabled = true; $('#fb').textContent = t('saving');
  const o = QZ.o, a = { units: [...o.units].sort((x, y) => x - y).join(','), mode: o.mode, direction: o.lang + ':' + o.dir, total: QZ.res.length, correct: QZ.res.filter(r => r.ok).length, answers: QZ.res };
  QZ = null; try { const s = await DB.save(a); location.hash = '#/result/' + s.id } catch (e) { $('#fb').textContent = t('saveErr') + e.message }
}
function result(id) {
  const a = [...ATT, ...(ADM?.attempts || [])].find(x => String(x.id) == id); if (!a) return location.hash = '#/';
  const row = (x, c) => { const w = WMAP[x.id] || {}, [f, to] = (x.d || 'uz-de').split('-'); return `<tr><td>${w.e || ''} ${esc(w[f])}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(w[to])}</td></tr>` };
  const wr = a.answers.filter(x => !x.ok), rt = a.answers.filter(x => x.ok);
  app.innerHTML = `<h1>${t('result')}: ${a.correct} / ${a.total} (${pct(a)}%)</h1><p><a class="btn" href="#/vocab">${t('newTest')}</a> ${wr.length ? `<a class="btn alt" href="#/vocab/m">${t('reviewM')}</a>` : ''}</p>
  ${wr.length ? `<div class="card"><h2 class="bad">${t('mistakes')} (${wr.length})</h2><table><tr><th>${t('qCol')}</th><th>${t('yourA')}</th><th>${t('corrA')}</th></tr>${wr.map(x => row(x, 1)).join('')}</table></div>` : `<div class="card">${t('allRight')}</div>`}
  ${rt.length ? `<div class="card"><h2 class="ok">${t('correctA')} (${rt.length})</h2><table>${rt.map(x => row(x, 0)).join('')}</table></div>` : ''}`;
}
function mistakes() {
  const ws = mistakeIds().map(i => WMAP[i]).filter(Boolean).sort((a, b) => a.u - b.u);
  app.innerHTML = `<h1>${t('mistCard')}</h1>` + (ws.length ? `<div class="card"><table>${ws.map(w => `<tr><td>L${w.u}</td><td>${w.e} ${esc(w.de)}</td><td>${esc(w[LANG])}</td></tr>`).join('')}</table><p><a class="btn" href="#/vocab/m">${t('practiceOnly')}</a></p></div>` : `<div class="card">${t('noMist')}</div>`);
}
function results() {
  app.innerHTML = `<h1>${t('results')}</h1><div class="card"><h2>${t('unitProg')}</h2><table>${UHf()}${unitRows(mine())}</table></div>
  ${mine().length ? `<div class="card"><h2>${t('recent')}</h2><table><tr><th>${t('hDate')}</th><th>${t('hLesson')}</th><th>${t('hRes')}</th><th></th></tr>${histRows(mine())}</table></div>` : ''}`;
}
async function loadAdm() {
  const [p, a] = await Promise.all([SB.from('profiles').select('*').order('created', { ascending: false }), SB.from('attempts').select('*').order('created', { ascending: false }).limit(5000)]);
  if (p.error || a.error) throw new Error((p.error || a.error).message);
  ADM = { profiles: p.data, attempts: a.data };
}
const byUser = () => { const g = {}; ADM.attempts.forEach(a => (g[a.user_id] ??= []).push(a)); return g };
async function admin() {
  if (!ADMIN) return location.hash = '#/';
  app.innerHTML = '<p class="mute">Yuklanmoqda…</p>';
  try { await loadAdm() } catch (e) { return app.innerHTML = `<div class="card bad">Xato: ${esc(e.message)}. admin.sql ishga tushirilganmi?</div>` }
  const g = byUser(), all = summary(ADM.attempts);
  app.innerHTML = `<h1>Admin panel</h1><div class="tiles">${tile(ADM.profiles.length, 'foydalanuvchi')}${tile(all.tests, 'test')}${tile(all.q, 'javob')}${tile(all.acc + '%', "o'rtacha aniqlik")}</div>
  <div class="card"><h2>Foydalanuvchilar</h2><div style="overflow-x:auto"><table><tr><th>Login</th><th>Ro'yxatdan o'tgan</th><th>Oxirgi faollik</th><th>Test</th><th>Aniqlik</th><th>O'zlashtirgan</th><th>Xato</th><th></th></tr>
  ${ADM.profiles.map(p => { const sm = summary(g[p.id] || []); return `<tr><td>${esc(p.username)}${p.role == 'admin' ? '<span class="tag">admin</span>' : ''}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}</td><td>${fmt(p.created)}</td><td>${fmt(p.last_active)}</td><td>${sm.tests}</td><td>${sm.acc}%</td><td>${sm.mastered}/${WORDS.length}</td><td>${sm.mistakes}</td><td><a href="#/admin/user/${p.id}">Batafsil</a></td></tr>` }).join('')}</table></div></div>`;
}
async function adminUser(id) {
  if (!ADMIN) return location.hash = '#/';
  if (!ADM) try { await loadAdm() } catch (e) { return location.hash = '#/admin' }
  const p = ADM.profiles.find(x => x.id == id); if (!p) return location.hash = '#/admin';
  const att = ADM.attempts.filter(a => a.user_id == id), sm = summary(att), ws = mistakeIds(att).map(i => WMAP[i]).filter(Boolean);
  app.innerHTML = `<p><a href="#/admin">← Admin</a></p><h1>${esc(p.username)}${p.role == 'admin' ? '<span class="tag">admin</span>' : ''}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}</h1>
  <div class="tiles">${tile(sm.tests, 'testlar')}${tile(sm.acc + '%', "to'g'ri javob")}${tile(sm.mastered + '/' + WORDS.length, "o'zlashtirilgan")}${tile(sm.mistakes, 'xatolar')}</div>
  <div class="card"><h2>Boshqaruv</h2><label>Rol <select id="role"><option value="user">user</option><option value="admin">admin</option></select></label>
  <label>Belgi (masalan VIP) <input type="text" id="bdg" maxlength="12" value="${esc(p.badge || '')}"></label>
  <label>Premium muddati <input type="date" id="prem" value="${p.premium_until ? p.premium_until.slice(0, 10) : ''}"></label>
  <p><button id="sv">Saqlash</button> <button class="alt" id="rst">Natijalarini o'chirish</button> <span id="msg"></span></p></div>
  <div class="card"><h2>Darslar bo'yicha</h2><table>${UHf()}${unitRows(att)}</table></div>
  <div class="card"><h2>Xato so'zlar (${ws.length})</h2>${ws.length ? `<table>${ws.map(w => `<tr><td>L${w.u}</td><td>${w.e} ${esc(w.de)}</td><td>${esc(w.uz)}</td></tr>`).join('')}</table>` : '<span class="mute">Xato yo\'q</span>'}</div>
  <div class="card"><h2>Test tarixi</h2>${att.length ? `<table><tr><th>Sana</th><th>Darslar</th><th>Natija</th><th></th></tr>${histRows(att)}</table>` : '<span class="mute">Hali test yo\'q</span>'}</div>`;
  $('#role').value = p.role;
  const say = (t, c) => { $('#msg').textContent = t; $('#msg').className = c };
  $('#sv').onclick = async () => {
    const r = await SB.from('profiles').update({ role: $('#role').value, badge: $('#bdg').value.trim() || null, premium_until: $('#prem').value ? $('#prem').value + 'T23:59:59Z' : null }).eq('id', id).select().single();
    if (r.error) say('Xato: ' + r.error.message, 'bad'); else { Object.assign(p, r.data); say('Saqlandi ✔', 'ok') }
  };
  $('#rst').onclick = async () => {
    if (!confirm(p.username + ' ning barcha natijalari o\'chiriladi. Davom etasizmi?')) return;
    const r = await SB.from('attempts').delete().eq('user_id', id);
    if (r.error) return say('Xato: ' + r.error.message, 'bad'); ADM.attempts = ADM.attempts.filter(a => a.user_id != id); adminUser(id);
  };
}
function route() {
  const [, r, p, q] = (location.hash || '#/').split('/'); app.onclick = null; app.classList.toggle('wide', !ME); nav();
  if (!ME) return authView(r == 'register');
  if (r == 'quiz') quiz(); else if (r == 'vocab') { S.onlyM = p == 'm'; if (p == 'm') S.units = new Set(UNITS); setup() }
  else if (r == 'words') words(); else if (r == 'results') results(); else if (r == 'result') result(p); else if (r == 'mistakes') mistakes();
  else if (r == 'admin') (p == 'user' ? adminUser(q) : admin()); else home();
}
window.addEventListener('hashchange', route);
DB.init().then(route).catch(e => app.innerHTML = '<div class="card bad">Xato: ' + esc(e.message) + '</div>');
