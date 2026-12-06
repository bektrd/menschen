const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WORDS = window.VOCAB, WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
const BOOKS = (window.BOOKS && window.BOOKS.length) ? window.BOOKS : [{ id: 'a1.1', name: 'Menschen', level: 'A1.1' }];
const bookOf = w => w.b || BOOKS[0].id, BMAP = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const bookName = id => { const b = BMAP[id] || BOOKS[0]; return `${b.name} ${b.level}` };
const bookWords = id => WORDS.filter(w => bookOf(w) == id);
const unitsOf = id => [...new Set(bookWords(id).map(w => w.u))].sort((a, b) => a - b);
const UNITS = unitsOf(BOOKS[0].id);
const SB = (window.SUPABASE_URL && window.supabase) ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let ME = null, ADMIN = false, ATT = [], QZ = null, PROF = null, UID = null, ADM = null, BLOCKED = false;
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
  vocab: "Lug'at|Словарь|Vocabulary", vocabSub: "Menschen {b} · {n} so'z|Menschen {b} · {n} слов|Menschen {b} · {n} words",
  mistCard: "Xatolar ustida ishlash|Работа над ошибками|Review mistakes", mistSub: "{n} ta xato so'z|Слов с ошибками: {n}|{n} words to review",
  results: "Natijalarim|Мои результаты|My results", nTests: "{n} ta test|Тестов: {n}|{n} tests", admin: "Admin|Админ|Admin",
  leader: "🏆 Reyting|🏆 Рейтинг|🏆 Leaderboard",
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
  profile: "Profil|Профиль|Profile", profileSub: "Prefiks, bio, Telegram va rasm|Префикс, био, Telegram и фото|Prefix, bio, Telegram and photo",
  hTime: "Vaqt|Время|Time", tTime: "o'qish vaqti|время учёбы|study time",
  durHM: "{h} soat {m} daq|{h} ч {m} мин|{h}h {m}m", durM: "{m} daq|{m} мин|{m}m",
  online: "onlayn|в сети|online", agoM: "{n} daq oldin|{n} мин назад|{n}m ago", agoH: "{n} soat oldin|{n} ч назад|{n}h ago", agoD: "{n} kun oldin|{n} дн. назад|{n}d ago",
  viewProfile: "Profilni ko'rish|Открыть профиль|View profile", editProfile: "Profilni ko'rish va tahrirlash|Открыть и редактировать|View and edit profile",
  leaderSub: "Eng faol 10 ta o'quvchi: testlar soni bo'yicha|10 самых активных учеников по числу тестов|The 10 most active learners, by tests taken",
  upload: "Rasm yuklash|Загрузить фото|Upload photo", remove: "O'chirish|Удалить|Remove",
  photoNote: "Rasm faqat profilingizda ko'rinadi, reytingda emas.|Фото видно только в профиле, не в рейтинге.|Your photo shows on your profile only, not on the leaderboard.",
  prefixL: "Prefiks (loginingiz oldida turadi)|Префикс (перед логином)|Prefix (shown before your username)", prefixPh: "Masalan: Lerner|Например: Lerner|e.g. Lerner", colorL: "Rang|Цвет|Colour",
  prefixLeft: "Bugun yana {n} marta o'zgartira olasiz.|Сегодня можно изменить ещё {n} раз(а).|You can change it {n} more time(s) today.", savePrefix: "Prefiksni saqlash|Сохранить префикс|Save prefix",
  bioL: "Bio|О себе|Bio", bioPh: "O'zingiz haqingizda qisqacha|Коротко о себе|A few words about you", tgL: "Telegram", saveProfile: "Profilni saqlash|Сохранить профиль|Save profile", saved: "Saqlandi ✔|Сохранено ✔|Saved ✔",
  since: "A'zo|Участник с|Member since", lastSeen: "Oxirgi faollik|Последняя активность|Last active", myEdit: "Profilni tahrirlash|Редактировать профиль|Edit your profile",
  e_prefix_limit: "Bugungi 3 ta o'zgartirish tugadi. Ertaga yana urinib ko'ring.|Лимит 3 изменения на сегодня исчерпан. Попробуйте завтра.|You've used today's 3 changes. Try again tomorrow.",
  e_prefix_reserved: "Bu prefiksni faqat admin qo'ya oladi. Boshqasini tanlang.|Этот префикс доступен только админу. Выберите другой.|Only admins can use this prefix. Pick another one.",
  e_prefix_too_long: "Prefiks 12 belgidan oshmasin.|Префикс — не более 12 символов.|Keep the prefix to 12 characters.",
  e_telegram_invalid: "Telegram manzili noto'g'ri. @username yoki https://t.me/username yozing.|Неверный Telegram. Укажите @username или https://t.me/username.|That Telegram link isn't valid. Use @username or https://t.me/username.",
  e_bio_too_long: "Bio 300 belgidan oshmasin.|Био — не более 300 символов.|Keep the bio to 300 characters.",
  e_generic: "Saqlab bo'lmadi: |Не удалось сохранить: |Couldn't save: ", e_photo: "Rasm yuklanmadi: |Фото не загружено: |Photo upload failed: ",
  forgot: "Parolni unutdingizmi?|Забыли пароль?|Forgot your password?",
  forgotTxt: "Login yoki parolingizni unutgan bo'lsangiz, adminga Telegram orqali yozing. U sizga yangi parol beradi.|Если вы забыли логин или пароль, напишите администратору в Telegram — он выдаст новый пароль.|If you've forgotten your username or password, message the admin on Telegram. They'll set a new password for you.",
  forgotBtn: "Telegram'da yozish|Написать в Telegram|Message on Telegram", forgotNone: "Admin hali Telegram manzilini qo'shmagan.|Администратор пока не добавил Telegram.|The admin hasn't added a Telegram contact yet.",
  blocked: "Hisobingiz bloklangan. Savollar bo'lsa, adminga murojaat qiling.|Ваш аккаунт заблокирован. По вопросам обратитесь к администратору.|Your account is blocked. Contact the admin if you have questions.",
  notFound: "Profil topilmadi.|Профиль не найден.|Profile not found.", localOnly: "Profil Supabase ulanganda ishlaydi.|Профиль работает при подключённом Supabase.|Profiles need Supabase to be connected.",
  bannedLabel: "bloklangan|заблокирован|blocked",
  back: "Orqaga|Назад|Back", loading: "Yuklanmoqda…|Загрузка…|Loading…", leaveQuiz: "Testdan chiqasizmi? Javoblar saqlanmaydi.|Выйти из теста? Ответы не сохранятся.|Leave the test? Your answers won't be saved.",
  myProfile: "Profilim|Мой профиль|My profile", menu: "Menyu|Меню|Menu",
  grammar: "Grammatika|Грамматика|Grammar", grammarSub: "{b} · {n} ta mavzu, mashqlar bilan|{b} · тем: {n}, с упражнениями|{b} · {n} topics with exercises",
  gLessonsSub: "Lektionni tanlang: qoidani o'qing, keyin mashqlarni bajaring.|Выберите урок: прочитайте правило и выполните упражнения.|Pick a lesson: read the rule, then do the exercises.",
  gPassed: "{n}/{m} lektion o'tildi|Пройдено уроков: {n}/{m}|{n}/{m} lessons passed", gBest: "Eng yaxshi test: {p}%|Лучший тест: {p}%|Best test: {p}%", gNot: "Test hali ishlanmagan|Тест ещё не пройден|Test not taken yet",
  gExamples: "Misollar|Примеры|Examples", gExercises: "Mashqlar|Упражнения|Exercises",
  gMC: "A · To'g'ri variantni tanlang|A · Выберите правильный вариант|A · Choose the correct option",
  gFill: "B · Bo'sh joyni to'ldiring|B · Заполните пропуски|B · Fill in the gaps", gFillHint: "Qavs ichidagi fe'l yoki ko'rsatmaga qarang. Umlaut o'rniga ae, oe, ue yozsangiz ham bo'ladi.|Смотрите на глагол или подсказку в скобках. Вместо умлаута можно писать ae, oe, ue.|Use the verb or hint in brackets. You can type ae, oe, ue instead of umlauts.",
  gTest: "C · Test|C · Тест|C · Test", gTestTxt: "10 ta aralash savol: tanlash va yozish. Natija saqlanadi va Grammatika reytingiga qo'shiladi.|10 смешанных вопросов: выбор и ввод. Результат сохранится и попадёт в рейтинг по грамматике.|10 mixed questions: choose and type. Your result is saved and counts for the Grammar leaderboard.",
  gStart: "Testni boshlash →|Начать тест →|Start test →", gCheck: "Tekshirish|Проверить|Check", gReset: "Qaytadan|Заново|Try again", gScore: "{n}/{m} to'g'ri|Верно: {n}/{m}|{n}/{m} correct",
  gHint: "To'g'ri shaklni tanlang yoki yozing|Выберите или введите правильную форму|Choose or type the correct form", gPrev: "← Lektion {n}|← Lektion {n}|← Lektion {n}", gNext: "Lektion {n} →|Lektion {n} →|Lektion {n} →",
  lbAll: "Umumiy|Общий|Overall", lbVocab: "Wortschatz|Wortschatz|Wortschatz", lbGram: "Grammatik|Grammatik|Grammatik", lbEmpty: "Hali natija yo'q.|Пока нет результатов.|No results yet.",
  typeVocab: "Lug'at|Словарь|Vocabulary", typeGram: "Grammatika|Грамматика|Grammar", hType: "Bo'lim|Раздел|Section",
  booksSub: "Darslikni tanlang|Выберите учебник|Choose a textbook", soon: "Tez orada|Скоро|Coming soon", backBooks: "← Darsliklar|← Учебники|← Textbooks",
  lessonsN: "Lektion {a}–{b} · {w} so'z|Lektion {a}–{b} · {w} слов|Lektion {a}–{b} · {w} words",
  lblLogin: "Login|Логин|Username", lblPass: "Parol|Пароль|Password", lblPassHint: "(kamida 6 belgi)|(минимум 6 символов)|(at least 6 characters)", lblPass2: "Parolni takrorlang|Повторите пароль|Repeat password",
  pwMismatch: "Parollar bir xil emas.|Пароли не совпадают.|The passwords don't match.", pwShort: "Parol kamida 6 belgi bo'lsin.|Пароль — минимум 6 символов.|Use at least 6 characters.",
  pwTitle: "Parolni o'zgartirish|Смена пароля|Change password", pwHint: "Admin sizga vaqtinchalik parol bergan bo'lsa, uni shu yerda o'zingiznikiga almashtiring.|Если админ выдал временный пароль, смените его здесь на свой.|If the admin gave you a temporary password, replace it with your own here.",
  pwChange: "Parolni o'zgartirish|Изменить пароль|Change password",
  pwCur: "Joriy parol|Текущий пароль|Current password", pwNew: "Yangi parol|Новый пароль|New password", pwWrongCur: "Joriy parol noto'g'ri.|Текущий пароль неверный.|The current password is wrong.", pwDone: "Parol o'zgartirildi ✔|Пароль изменён ✔|Password changed ✔",
  loginChange: "Loginni o'zgartirish|Сменить логин|Change username", loginRule: "Loginni 24 soatda 1 marta o'zgartirish mumkin. Keyin saytga yangi login bilan kirasiz.|Логин можно менять раз в 24 часа. Затем входите с новым логином.|You can change your username once every 24 hours. You'll log in with the new one afterwards.",
  loginNext: "Keyingi o'zgartirish: {d}|Следующая смена: {d}|Next change: {d}", loginDone: "Login o'zgartirildi ✔ Endi {u} bilan kirasiz.|Логин изменён ✔ Теперь входите как {u}.|Username changed ✔ Log in as {u} from now on.",
  e_username_wait: "Loginni {d} dan keyin o'zgartira olasiz.|Сменить логин можно после {d}.|You can change your username after {d}.", e_username_taken: "Bu login band.|Этот логин занят.|That username is taken.",
  themeT: "Kun / tun rejimi|Дневной / ночной режим|Day / night mode", fxT: "Fon animatsiyasi|Анимация фона|Background animation",
  hDate: "Sana|Дата|Date", hRes: "Natija|Результат|Result", view: "ko'rish|смотреть|view"
};
const t = (k, o) => { let s = (T[k] || k).split('|')[LANGS.indexOf(LANG)] ?? k; for (const x in o || {}) s = s.replace('{' + x + '}', o[x]); return s };
const TT = {
  uz: {1:"Salomlashish, davlatlar, alifbo",2:"Kasblar, oilaviy holat, raqamlar",3:"Oila va tillar",4:"Mebel, sifatlar, narxlar",5:"Ranglar, buyumlar, materiallar",6:"Ofis va kompyuter",7:"Bo'sh vaqt, hobbi",8:"Hafta kunlari, kun vaqti, soat",9:"Ovqat va ichimliklar",10:"Transport va sayohat",11:"Kundalik ishlar",12:"Fasllar, oylar, bayramlar"},
  ru: {1:"Приветствия, страны, алфавит",2:"Профессии, семейное положение, числа",3:"Семья и языки",4:"Мебель, прилагательные, цены",5:"Цвета, предметы, материалы",6:"Офис и компьютер",7:"Досуг, хобби",8:"Дни недели, время суток, часы",9:"Еда и напитки",10:"Транспорт и путешествия",11:"Повседневные дела",12:"Времена года, месяцы, праздники"},
  en: {1:"Greetings, countries, alphabet",2:"Jobs, marital status, numbers",3:"Family and languages",4:"Furniture, adjectives, prices",5:"Colours, objects, materials",6:"Office and computer",7:"Free time, hobbies",8:"Weekdays, times of day, clock",9:"Food and drinks",10:"Transport and travel",11:"Daily routines",12:"Seasons, months, holidays"}
};
const title = (u, b = BOOKS[0].id) => BMAP[b]?.topics?.[LANG]?.[u] || (b == BOOKS[0].id ? TT[LANG][u] : '') || '';

/* ---------- ma'lumotlar qatlami: Supabase yoki lokal ---------- */
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mz:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const mail = u => u + '@menschen.app';
const DB = {
  async init() {
    if (SB) {
      const { data } = await SB.auth.getSession(); const u = data.session?.user; UID = u?.id || null;
      ME = u ? (u.user_metadata?.username || u.email.split('@')[0]) : null;
      if (ME) { const r = await SB.from('profiles').select('*').eq('id', UID).maybeSingle(); PROF = r.data || null;
        if (PROF?.blocked) { await SB.auth.signOut(); ME = null; UID = null; PROF = null; BLOCKED = true; return }
        if (PROF?.username) ME = PROF.username; ADMIN = PROF?.role == 'admin'; SB.rpc('touch_active').then(() => {}) }
    } else ME = localStorage.getItem('mz_me');
    if (ME) await DB.load();
  },
  async signUp(u, p) {
    if (SB) { const { error } = await SB.auth.signUp({ email: mail(u), password: p, options: { data: { username: u } } }); if (error) throw new Error(/registered|exists/i.test(error.message) ? t('taken') : error.message); return DB.signIn(u, p) }
    const us = LS('mz_users', {}); if (us[u]) throw new Error(t('taken'));
    us[u] = await sha(p); localStorage.setItem('mz_users', JSON.stringify(us)); localStorage.setItem('mz_me', u); ME = u;
  },
  async signIn(u, p) {
    if (SB) { const { error } = await SB.auth.signInWithPassword({ email: mail(u), password: p }); if (error) throw new Error(/banned/i.test(error.message) ? t('blocked') : t('wrong')); await DB.init(); if (BLOCKED) throw new Error(t('blocked')); return }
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
setInterval(() => { if (SB && ME && !document.hidden) SB.rpc('touch_active').then(() => {}) }, 120000);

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
const p2 = n => String(n).padStart(2, '0'), fmtD = d => { d = new Date(d); return `${p2(d.getDate())}.${p2(d.getMonth() + 1)}.${d.getFullYear()}` };
const fmt = d => { const x = new Date(d); return `${fmtD(x)} ${p2(x.getHours())}:${p2(x.getMinutes())}` };
const pct = a => a.total ? Math.round(100 * a.correct / a.total) : 0;
const dur = s => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? t('durHM', { h, m }) : t('durM', { m }) };
const ago = d => { if (!d) return '—'; const m = (Date.now() - new Date(d)) / 60000; if (m < 3) return `<span class="ok">● ${t('online')}</span>`; if (m < 60) return t('agoM', { n: Math.max(1, Math.round(m)) }); if (m < 1440) return t('agoH', { n: Math.round(m / 60) }); return t('agoD', { n: Math.round(m / 1440) }) };
const okHex = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#3f6593';
const txtOn = c => { const n = parseInt(okHex(c).slice(1), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 > 150 ? '#1b2333' : '#ffffff' };
const pfx = p => p?.prefix ? `<span class="pfx" style="background:${okHex(p.prefix_color)};color:${txtOn(p.prefix_color)}">${esc(p.prefix)}</span>` : '';
const nameHtml = p => `${pfx(p)}${esc(p.username)}${p.role == 'admin' ? '<span class="tag">admin</span>' : ''}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}`;
const avatarUrl = p => SB && p?.avatar_v ? `${SUPABASE_URL}/storage/v1/object/public/avatars/${p.id}/avatar.jpg?v=${p.avatar_v}` : '';
const tgOk = u => /^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}$/.test(u || '');
const errMsg = e => { const m = String(e?.message || e); const w = m.match(/username_wait:(\S+)/); if (w) return t('e_username_wait', { d: fmt(w[1]) }); if (m.includes('username_invalid')) return t('badLogin');
  for (const k of ['prefix_limit', 'prefix_reserved', 'prefix_too_long', 'telegram_invalid', 'bio_too_long', 'username_taken']) if (m.includes(k)) return t('e_' + k); return t('e_generic') + m };
const totalSec = att => att.reduce((n, a) => n + (a.duration || 0), 0);
const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
const UHf = () => `<tr><th>${t('hLesson')}</th><th>${t('hTopic')}</th><th>${t('hWords')}</th><th>${t('hCorrect')}</th></tr>`;
function unitRows(att, book = BOOKS[0].id) {
  const s = stats(att);
  return unitsOf(book).map(u => {
    const ws = bookWords(book).filter(w => w.u == u); let n = 0, ok = 0; ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r } });
    return `<tr><td>L${u}</td><td>${title(u, book)}</td><td>${ws.length}</td><td>${n ? `<div class="bar"><i style="width:${Math.round(100 * ok / n)}%"></i></div><small>${Math.round(100 * ok / n)}% (${t('nAns', { n })})</small>` : `<span class="mute">${t('noYet')}</span>`}</td></tr>`;
  }).join('');
}
function summary(att) {
  const s = stats(att); let m = 0, x = 0, n = 0, ok = 0;
  Object.values(s).forEach(v => { if (v.r >= 2 && v.r > v.w) m++; if (v.w > v.r) x++ }); att.forEach(a => { n += a.total; ok += a.correct });
  return { tests: att.length, q: n, acc: n ? Math.round(100 * ok / n) : 0, mastered: m, mistakes: x };
}
const resBadge = a => { const p = pct(a); return `<span class="rb ${p >= 80 ? 'g' : p >= 50 ? 'y' : 'r'}">${a.correct}/${a.total} · ${p}%</span>` };
const typeOf = a => a.mode == 'grammar' ? t('typeGram') : t('typeVocab');
const histRows = att => att.slice(0, 15).map(a => `<tr><td>${fmt(a.created)}</td><td>${typeOf(a)} · ${esc(a.units)}</td><td>${resBadge(a)}</td><td><a href="#/result/${a.id}">${t('view')}</a></td></tr>`).join('');

/* ---------- ko'rinishlar ---------- */
let S = { book: BOOKS[0].id, units: new Set([unitsOf(BOOKS[0].id)[0]]), lang: LANG, dir: 'mix', mode: 'choice', n: 8, cnt: 20, emo: true, onlyM: false };
const P = (txt, on, k, v, cls = '') => `<button type="button" class="pill ${cls}${on ? ' on' : ''}" data-k="${k}" data-v="${v}">${txt}</button>`;
const QT = (code, d, on, k, v) => `<button type="button" class="qt${on ? ' on' : ''}" data-k="${k}" data-v="${v}"><b>${code}</b><small>${d}</small></button>`;
const tabs = cur => `<p class="row"><a class="btn alt" href="#/vocab">${t('backBooks')}</a> <a class="btn${cur == 'test' ? '' : ' alt'}" href="#/vocab/${S.book}">${t('test')}</a> <a class="btn${cur == 'words' ? '' : ' alt'}" href="#/words/${S.book}">${t('words')}</a></p>`;
const unitPills = () => `<div class="row"><button type="button" class="pill sm" data-act="all">${t('all')}</button><button type="button" class="pill sm" data-act="none">${t('clear')}</button></div><div class="row">${unitsOf(S.book).map(u => P('Lektion ' + u, S.units.has(u), 'u', u)).join('')}</div>`;
const langPills = () => `<div class="row">${P("O'zbek", S.lang == 'uz', 'lang', 'uz')}${P('Русский', S.lang == 'ru', 'lang', 'ru')}${P('English', S.lang == 'en', 'lang', 'en')}</div>`;
function bindPick(redraw, start) {
  app.onclick = e => {
    const b = e.target.closest('[data-k],[data-act]'); if (!b) return; const d = b.dataset;
    if (d.act == 'all') S.units = new Set(unitsOf(S.book)); else if (d.act == 'none') S.units = new Set(); else if (d.act == 'start') return start();
    else if (d.k == 'u') { const u = +d.v; S.units.has(u) ? S.units.delete(u) : S.units.add(u) }
    else if (d.k == 'emo' || d.k == 'onlyM') S[d.k] = !S[d.k]; else S[d.k] = ['n', 'cnt'].includes(d.k) ? +d.v : d.v;
    redraw();
  };
}
function nav() {
  const lg = LANGS.map(l => `<button class="pill sm${l == LANG ? ' on' : ''}" data-lang="${l}">${l.toUpperCase()}</button>`).join('');
  $('#nav').innerHTML = `<a href="#/" aria-label="diePerspektive"><img class="logo" src="assets/logo.png" alt="diePerspektive" width="602" height="132"></a><span class="seg">${lg}</span><span class="sp"></span>${window.BG ? `<button class="pill sm" id="tgTheme" title="${t('themeT')}" aria-label="${t('themeT')}">${BG.theme == 'dark' ? '🌙' : '☀️'}</button><button class="pill sm${BG.fx ? ' on' : ''}" id="tgFx" title="${t('fxT')}" aria-label="${t('fxT')}" aria-pressed="${BG.fx}">${BG.icon}</button>` : ''}` + (ME ? `<div class="um"><button type="button" class="um-btn" id="umBtn" aria-haspopup="true" aria-expanded="false">${pfx(PROF)}<span class="um-name">${esc(ME)}</span>${SB ? '' : ' (lokal)'} <span aria-hidden="true">▾</span></button>
  <div class="um-menu" id="umMenu" role="menu" hidden><a role="menuitem" href="#/me">👤 ${t('myProfile')}</a><a role="menuitem" href="#/results">📊 ${t('results')}</a><a role="menuitem" href="#/me/pw">🔑 ${t('pwTitle')}</a>${ADMIN ? `<a role="menuitem" href="#/admin">⚙️ ${t('admin')}</a>` : ''}<button type="button" role="menuitem" id="out">🚪 ${t('logout')}</button></div></div>` : '');
  $('#nav').querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { LANG = b.dataset.lang; S.lang = LANG; localStorage.setItem('mz_lang', LANG); route() });
  if (window.BG) { $('#tgTheme').onclick = () => { BG.toggleTheme(); nav() }; $('#tgFx').onclick = () => { BG.toggleFx(); nav() } }
  if (ME) {
    const b = $('#umBtn'), m = $('#umMenu'), close = () => { m.hidden = true; b.setAttribute('aria-expanded', 'false') };
    b.onclick = e => { e.stopPropagation(); m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden)) };
    m.onclick = () => close(); document.onclick = e => { if (!e.target.closest('.um')) close() }; document.onkeydown = e => { if (e.key == 'Escape') close() };
    $('#out').onclick = async () => { await withBusy(DB.signOut()); location.hash = '#/login'; route() };
  }
}
let LD = 0, LDT = null;
function busy(on) { LD = Math.max(0, LD + (on ? 1 : -1)); clearTimeout(LDT); const el = $('#loader'); if (!el) return; if (LD) { $('#ldTxt').textContent = t('loading'); LDT = setTimeout(() => el.hidden = false, 220) } else el.hidden = true }
const withBusy = async p => { busy(1); try { return await p } finally { busy(0) } };
function crumb(href) {
  const c = $('#crumb'); if (!c) return; if (!href) return c.innerHTML = '';
  c.innerHTML = `<a class="back" href="${href}"><span aria-hidden="true">←</span> ${t('back')}</a>`;
  c.firstChild.onclick = e => { if (location.hash == '#/quiz' && QZ && QZ.i > 0 && !confirm(t('leaveQuiz'))) { e.preventDefault(); return } if (location.hash == '#/quiz') QZ = null };
}
const bindEyes = () => document.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { const i = document.getElementById(b.dataset.eye), show = i.type == 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', show) });
const ICO = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
};
function authView(reg) {
  app.innerHTML = `<div class="auth"><div class="auth-art"><img src="assets/hero.jpg" alt="diePerspektive — Deutsch lernen. Neue Perspektiven." width="1462" height="1090"></div>
  <div class="card auth-card"><span class="acc-bar"></span><h1>${reg ? t('register') : t('login')}</h1><p class="mute">${reg ? t('welcomeNew') : t('welcomeBack')}</p>
  <form id="f" novalidate><label class="lbl" for="u">${t('lblLogin')}</label><div class="fld"><input type="text" id="u" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
  <label class="lbl" for="p">${t('lblPass')} ${reg ? `<small class="mute">${t('lblPassHint')}</small>` : ''}</label><div class="fld"><input type="password" id="p" autocomplete="${reg ? 'new' : 'current'}-password"><button type="button" class="eye" data-eye="p" aria-label="${t('showPw')}" aria-pressed="false">${ICO.eye}</button></div>
  ${reg ? `<label class="lbl" for="p2">${t('lblPass2')}</label><div class="fld"><input type="password" id="p2" autocomplete="new-password"><button type="button" class="eye" data-eye="p2" aria-label="${t('showPw')}" aria-pressed="false">${ICO.eye}</button></div>` : ''}
  ${reg ? '' : `<p class="fg-row"><a href="#" id="fg">${t('forgot')}</a></p><div id="fgBox" class="fg-box" hidden></div>`}
  <p id="err" class="bad" style="margin:0;min-height:1.2em;font-size:.9rem">${BLOCKED ? t('blocked') : ''}</p><button class="go">${reg ? t('create') : t('login')} →</button></form>
  <div class="sw"><span class="mute">${reg ? t('haveAcc') : t('noAcc')}</span> <a href="#/${reg ? 'login' : 'register'}">${reg ? t('login') : t('regNow')}</a></div>
  ${SB ? '' : `<p class="mute" style="margin:10px 0 0"><small>${t('localNote')}</small></p>`}</div></div>`;
  if ($('#fg')) $('#fg').onclick = async e => {
    e.preventDefault(); const box = $('#fgBox'); if (!box.hidden) return box.hidden = true; box.hidden = false; box.textContent = '…';
    let link = ''; if (SB) { const r = await SB.from('site_settings').select('value').eq('key', 'support_telegram').maybeSingle(); link = r.data?.value || '' }
    box.innerHTML = `<p style="margin:0 0 10px">${t('forgotTxt')}</p>` + (tgOk(link) ? `<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">✈️ ${t('forgotBtn')}</a>` : `<span class="mute">${t('forgotNone')}</span>`);
  };
  bindEyes();
  $('#f').onsubmit = async e => {
    e.preventDefault(); const u = $('#u').value.trim().toLowerCase(), p = $('#p').value;
    if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return $('#err').textContent = t('badLogin');
    if (p.length < 6) return $('#err').textContent = t('pwShort');
    if (reg && p != $('#p2').value) return $('#err').textContent = t('pwMismatch');
    try { await (reg ? DB.signUp(u, p) : DB.signIn(u, p)); await DB.init(); location.hash = '#/'; route() } catch (x) { $('#err').textContent = x.message }
  };
}
const card = (de, ttl, sub, href, extra = '') => `<a class="hc" href="${href}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${de}</div><b>${ttl}</b><span class="mute">${sub}</span>${extra}</a>`;
const MED = ['🥇', '🥈', '🥉'], STK = { all: '🔥', vocab: '📚', grammar: '✍️' }, LBC = {};
let LBK = 'all';
const onDot = d => `<span class="dot${d && Date.now() - new Date(d) < 180000 ? ' on' : ''}" aria-hidden="true"></span>`;
function leaderboardHtml(rows, kind) {
  const tab = (k, lbl) => `<button type="button" class="pill${k == kind ? ' on' : ''}" data-lb="${k}">${lbl}</button>`;
  return `<div class="card lb"><h2>${t('leader')}</h2><div class="row lbtabs">${tab('all', '🔥 ' + t('lbAll'))}${tab('vocab', '📚 ' + t('lbVocab'))}${tab('grammar', '✍️ ' + t('lbGram'))}</div><p class="mute" style="margin:6px 0 8px;font-size:.9rem">${t('leaderSub')}</p>
  ${rows.length ? `<div style="overflow-x:auto"><table><tr><th>#</th><th>${t('cUser')}</th><th>${t('cTests')}</th><th>${t('cQ')}</th><th>${t('hTime')}</th></tr>
  ${rows.map((x, i) => `<tr class="lbr${i == 0 ? ' top1' : ''}" tabindex="0" data-u="${esc(x.username)}"><td>${i < 3 ? `<span class="medal" aria-label="${i + 1}">${MED[i]}</span>` : `<span class="rank">${i + 1}</span>`}</td><td>${onDot(x.last_active)}${nameHtml(x)}${i < 3 ? ` <span class="stk" aria-hidden="true">${STK[kind]}</span>` : ''}</td><td><b>${x.tests}</b></td><td>${x.questions}</td><td>${dur(x.seconds)}</td></tr>`).join('')}</table></div>` : `<p class="mute">${t('lbEmpty')}</p>`}</div>`;
}
async function loadLeaderboard(kind) {
  const box = $('#lb'); if (!box || !SB) return; LBK = kind;
  if (!LBC[kind]) { const r = await SB.rpc('leaderboard', { p_kind: kind }); if (r.error) return; LBC[kind] = r.data || [] }
  if (!$('#lb')) return; box.innerHTML = leaderboardHtml(LBC[kind], kind); bindLeaderboard(box);
}
function bindLeaderboard(box) {
  const open = tr => {
    const next = tr.nextElementSibling, had = next?.classList.contains('act'); box.querySelectorAll('tr.act').forEach(r => r.remove()); if (had) return;
    tr.insertAdjacentHTML('afterend', `<tr class="act"><td colspan="5"><a class="btn" href="#/u/${encodeURIComponent(tr.dataset.u)}">${ADMIN ? t('editProfile') : t('viewProfile')} →</a></td></tr>`);
  };
  box.onclick = e => { const b = e.target.closest('[data-lb]'); if (b) return loadLeaderboard(b.dataset.lb); const tr = e.target.closest('tr.lbr'); if (tr) open(tr) };
  box.onkeydown = e => { const tr = e.target.closest('tr.lbr'); if (tr && (e.key == 'Enter' || e.key == ' ')) { e.preventDefault(); open(tr) } };
}
function home() {
  const sm = summary(mine()), m = mistakeIds().length, pc = Math.round(100 * sm.mastered / WORDS.length);
  app.innerHTML = `<h1>${t('hello')}, ${esc(ME)}!</h1><p class="mute">${t('sub')}</p>
  <div class="tiles">${tile(sm.tests, t('tTests'))}${tile(sm.acc + '%', t('tAcc'))}${tile(sm.mastered + '/' + WORDS.length, t('tMastered'))}${tile(dur(totalSec(mine())), t('tTime'))}</div>
  <div class="cards">${card('Wortschatz', t('vocab'), t('vocabSub', { n: WORDS.length, b: BOOKS.filter(b => !b.soon).map(b => b.level).join(', ') }), '#/vocab', `<div class="bar" style="margin-top:8px"><i style="width:${pc}%"></i></div><small class="mute">${sm.mastered}/${WORDS.length} ${t('tMastered')}</small>`)}
  ${gramCard()}${card('Fehler', t('mistCard'), t('mistSub', { n: m }), '#/mistakes')}${card('Ergebnisse', t('results'), t('nTests', { n: sm.tests }), '#/results')}${ADMIN ? card('Verwaltung', t('admin'), 'Foydalanuvchilar, bloklash, parollar', '#/admin') : ''}</div><div id="lb"></div>`;
  Object.keys(LBC).forEach(k => delete LBC[k]); if (SB) loadLeaderboard(LBK);
}
function setup(err) {
  const ws = bookWords(S.book).filter(w => S.units.has(w.u)).length, L = S.lang.toUpperCase();
  app.innerHTML = `${tabs('test')}<h1>${bookName(S.book)} · Wortschatz</h1>${err ? `<p class="bad">${err}</p>` : ''}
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
  const ws = bookWords(S.book).filter(w => S.units.has(w.u));
  app.innerHTML = `${tabs('words')}<h1>${bookName(S.book)} · ${t('words').replace(/^\S+ /, '')}</h1><div class="card"><h2>${t('s2')}</h2>${langPills()}<h2>${t('s1')}</h2>${unitPills()}</div>
  <div class="card"><table>${ws.map(w => `<tr><td class="mute">L${w.u}</td><td>${w.e}</td><td><b>${esc(w.de)}</b></td><td>${esc(w[S.lang])}</td></tr>`).join('')}</table></div>`;
  bindPick(() => words(), () => { });
}
function startQuiz(o) {
  const un = [...o.units], bw = bookWords(o.book); let ws = bw.filter(w => un.includes(w.u));
  if (o.onlyM) { const m = new Set(mistakeIds()); ws = ws.filter(w => m.has(w.id)) }
  if (!ws.length) return setup(t('noWords'));
  ws = shuffle(ws.slice()); if (o.cnt) ws = ws.slice(0, o.cnt);
  let pool = bw.filter(w => un.includes(w.u)); if (pool.length < o.n) pool = bw.length >= o.n ? bw : WORDS;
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
  const q = QZ.qs[QZ.i], o = QZ.o, to = q.dir.split('-')[1], g = q.dir == 'g';
  app.innerHTML = `<div class="card" style="text-align:center"><div class="mute">${QZ.i + 1} / ${QZ.qs.length}</div><div class="bar"><i style="width:${QZ.i / QZ.qs.length * 100}%"></i></div>
  <div style="font-size:3rem;margin-top:14px">${q.emoji}</div><div class="${g ? 'qg' : ''}" style="font-size:${g ? '1.35rem' : '1.6rem'};margin:8px 0 18px" lang="${g ? 'de' : ''}">${g ? esc(q.q).replace('___', '<span class="gap">___</span>') : esc(q.q)}</div><div class="mute">${g ? t('gHint') : to == 'de' ? t('findDe') : t('findTr')}</div>
  ${q.opts ? `<div class="opts" id="opts">${q.opts.map(x => `<button class="alt">${esc(x)}</button>`).join('')}</div>` : `<form id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" placeholder="${t('typePh')}"><button>${t('check')}</button></form>`}
  <p id="fb" style="min-height:2em;font-size:1.1rem"></p><button id="next" style="display:none">${t('next')}</button></div>`;
  QZ.done = false; QZ.ts = Date.now();
  const answer = (g, ok, btn) => {
    if (QZ.done) return; QZ.done = true; QZ.res.push(q.dir == 'g' ? { id: q.id, d: 'g', g, ok, q: q.q, a: q.a } : { id: q.id, d: q.dir, g, ok }); QZ.ms = (QZ.ms || 0) + Math.min(Date.now() - QZ.ts, 120000);
    if (q.opts) document.querySelectorAll('#opts button').forEach(b => { b.disabled = true; if (b.textContent == q.a) { b.style.background = 'var(--ok)'; b.style.color = '#fff' } });
    if (btn && !ok) { btn.style.background = 'var(--bad)'; btn.style.color = '#fff' }
    $('#fb').className = ok ? 'ok' : 'bad'; $('#fb').textContent = ok ? t('right') : t('wrongA') + q.a;
    if ($('#ti')) $('#ti').disabled = true; $('#next').style.display = 'inline-block'; $('#next').focus();
  };
  if (q.opts) document.querySelectorAll('#opts button').forEach(b => b.onclick = () => answer(b.textContent, b.textContent == q.a, b));
  else { $('#tf').onsubmit = e => { e.preventDefault(); const g = $('#ti').value; answer(g, q.acc.some(a => norm(a) == norm(g))) }; $('#ti').focus() }
  $('#next').onclick = next;
}
async function next() {
  if (!QZ?.done) return; QZ.i++; if (QZ.i < QZ.qs.length) return quiz();
  $('#next').disabled = true; $('#fb').textContent = t('saving');
  const o = QZ.o, a = o.kind == 'grammar' ? { units: `${BMAP[o.book].level} · L${o.u}`, mode: 'grammar', direction: o.book } : { units: BMAP[o.book].level + ': ' + [...o.units].sort((x, y) => x - y).join(','), mode: o.mode, direction: o.lang + ':' + o.dir };
  Object.assign(a, { total: QZ.res.length, correct: QZ.res.filter(r => r.ok).length, answers: QZ.res, duration: Math.round((QZ.ms || 0) / 1000) });
  QZ = null; try { const s = await withBusy(DB.save(a)); LBC.all = LBC.vocab = LBC.grammar = null; location.hash = '#/result/' + s.id } catch (e) { $('#fb').textContent = t('saveErr') + e.message }
}
function result(id) {
  const a = [...ATT, ...(ADM?.attempts || [])].find(x => String(x.id) == id); if (!a) return location.hash = '#/';
  const row = (x, c) => { if (x.d == 'g') return `<tr><td lang="de">${esc(x.q)}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(x.a)}</td></tr>`; const w = WMAP[x.id] || {}, [f, to] = (x.d || 'uz-de').split('-'); return `<tr><td>${w.e || ''} ${esc(w[f])}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(w[to])}</td></tr>` };
  const gm = a.mode == 'grammar' && (a.units || '').match(/L(\d+)/), again = gm ? `#/grammar/${a.direction}/${gm[1]}` : '#/vocab';
  const wr = a.answers.filter(x => !x.ok), rt = a.answers.filter(x => x.ok);
  app.innerHTML = `<h1>${t('result')}: ${a.correct} / ${a.total} (${pct(a)}%)</h1><p><a class="btn" href="${again}">${t('newTest')}</a> ${wr.length && !gm ? `<a class="btn alt" href="#/mistakes">${t('reviewM')}</a>` : ''}</p>
  ${wr.length ? `<div class="card"><h2 class="bad">${t('mistakes')} (${wr.length})</h2><table><tr><th>${t('qCol')}</th><th>${t('yourA')}</th><th>${t('corrA')}</th></tr>${wr.map(x => row(x, 1)).join('')}</table></div>` : `<div class="card">${t('allRight')}</div>`}
  ${rt.length ? `<div class="card"><h2 class="ok">${t('correctA')} (${rt.length})</h2><table>${rt.map(x => row(x, 0)).join('')}</table></div>` : ''}`;
}
function mistakes() {
  const ids = new Set(mistakeIds()), parts = BOOKS.filter(b => !b.soon).map(b => {
    const ws = bookWords(b.id).filter(w => ids.has(w.id)).sort((x, y) => x.u - y.u); if (!ws.length) return '';
    return `<div class="card"><h2>${bookName(b.id)}</h2><table>${ws.map(w => `<tr><td>L${w.u}</td><td>${w.e} ${esc(w.de)}</td><td>${esc(w[LANG])}</td></tr>`).join('')}</table><p><a class="btn" href="#/vocab/${b.id}/m">${t('practiceOnly')}</a></p></div>`;
  }).join('');
  app.innerHTML = `<h1>${t('mistCard')}</h1>` + (parts || `<div class="card">${t('noMist')}</div>`);
}
function results() {
  app.innerHTML = `<h1>${t('results')}</h1>${BOOKS.filter(b => !b.soon).map(b => `<div class="card"><h2>${bookName(b.id)} — ${t('unitProg')}</h2><table>${UHf()}${unitRows(mine(), b.id)}</table></div>`).join('')}
  ${mine().length ? `<div class="card"><h2>${t('recent')}</h2><table><tr><th>${t('hDate')}</th><th>${t('hType')}</th><th>${t('hRes')}</th><th></th></tr>${histRows(mine())}</table></div>` : ''}`;
}
function books() {
  const s = stats(mine());
  app.innerHTML = `<h1>Wortschatz</h1><p class="mute">${t('booksSub')}</p><div class="cards">${BOOKS.map(b => {
    const ws = bookWords(b.id), us = unitsOf(b.id), m = ws.filter(w => { const r = s[w.id]; return r && r.r >= 2 && r.r > r.w }).length, pc = ws.length ? Math.round(100 * m / ws.length) : 0;
    const range = us.length ? t('lessonsN', { a: us[0], b: us[us.length - 1], w: ws.length }) : '';
    return b.soon ? `<div class="hc soon" aria-disabled="true"><span class="tag" style="position:absolute;top:14px;right:16px">${t('soon')}</span><div class="de" lang="de">${esc(b.name)} ${esc(b.level)}</div><b>Wortschatz</b><span class="mute">${t('soon')}</span></div>`
      : `<a class="hc" href="#/vocab/${b.id}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${esc(b.name)} ${esc(b.level)}</div><b>Wortschatz</b><span class="mute">${range}</span><div class="bar" style="margin-top:8px"><i style="width:${pc}%"></i></div><small class="mute">${m}/${ws.length} ${t('tMastered')}</small></a>`;
  }).join('')}</div>`;
}

/* ---------- grammatika ---------- */
const GR = window.GRAMMAR || {};
const gLessons = b => GR[b] || [];
const gAtt = (att, b, u) => att.filter(a => a.mode == 'grammar' && a.direction == b && new RegExp('L' + u + '$').test(a.units || ''));
const gBestOf = (att, b, u) => { const xs = gAtt(att, b, u); return xs.length ? Math.max(...xs.map(pct)) : null };
const gPassed = (att, b) => gLessons(b).filter(l => (gBestOf(att, b, l.u) ?? 0) >= 80).length;
const lx = o => o ? (o[LANG] || o.uz || '') : '';
function gramCard() {
  const b = BOOKS.find(x => !x.soon && gLessons(x.id).length); if (!b) return '';
  const n = gLessons(b.id).reduce((k, l) => k + l.points.length, 0), p = gPassed(mine(), b.id), m = gLessons(b.id).length;
  return card('Grammatik', t('grammar'), t('grammarSub', { b: bookName(b.id), n }), '#/grammar', `<div class="bar" style="margin-top:8px"><i style="width:${Math.round(100 * p / m)}%"></i></div><small class="mute">${t('gPassed', { n: p, m })}</small>`);
}
function grammarBooks() {
  app.innerHTML = `<h1>Grammatik</h1><p class="mute">${t('booksSub')}</p><div class="cards">${BOOKS.map(b => {
    const ls = gLessons(b.id);
    if (b.soon || !ls.length) return `<div class="hc soon" aria-disabled="true"><span class="tag" style="position:absolute;top:14px;right:16px">${t('soon')}</span><div class="de" lang="de">${esc(b.name)} ${esc(b.level)}</div><b>Grammatik</b><span class="mute">${t('soon')}</span></div>`;
    const p = gPassed(mine(), b.id);
    return `<a class="hc" href="#/grammar/${b.id}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${esc(b.name)} ${esc(b.level)}</div><b>Grammatik</b><span class="mute">Lektion ${ls[0].u}–${ls[ls.length - 1].u}</span><div class="bar" style="margin-top:8px"><i style="width:${Math.round(100 * p / ls.length)}%"></i></div><small class="mute">${t('gPassed', { n: p, m: ls.length })}</small></a>`;
  }).join('')}</div>`;
}
function grammarLessons(b) {
  app.innerHTML = `<h1>${bookName(b)} · Grammatik</h1><p class="mute">${t('gLessonsSub')}</p><div class="cards">${gLessons(b).map(l => {
    const best = gBestOf(mine(), b, l.u);
    return `<a class="hc" href="#/grammar/${b}/${l.u}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">Lektion ${l.u}</div><b lang="de">${esc(l.name)}</b><span class="mute">${l.points.map(p => lx(p.t)).join(' · ')}</span>
    ${best == null ? `<small class="mute" style="margin-top:8px">${t('gNot')}</small>` : `<div class="bar" style="margin-top:8px"><i style="width:${best}%"></i></div><small class="${best >= 80 ? 'ok' : 'mute'}">${t('gBest', { p: best })}</small>`}</a>`;
  }).join('')}</div>`;
}
function grammarLesson(b, u) {
  const ls = gLessons(b), i = ls.findIndex(l => l.u == u), l = ls[i]; if (!l) return grammarLessons(b);
  const tbl = x => x ? `<div class="gtw"><table class="gtbl"><tr>${x.h.map(c => `<th>${c}</th>`).join('')}</tr>${x.r.map(r => `<tr>${r.map((c, j) => `<td${j == 0 ? ' class="g0"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table></div>` : '';
  const exs = x => x?.length ? `<h3>${t('gExamples')}</h3><ul class="gex">${x.map(e => `<li><b lang="de">${esc(e[0])}</b><span class="mute">${esc(e[1 + LANGS.indexOf(LANG)])}</span></li>`).join('')}</ul>` : '';
  const gap = q => esc(q).replace('___', '<span class="gap">___</span>');
  const best = gBestOf(mine(), b, u);
  app.innerHTML = `<p class="mute" style="margin:0">${bookName(b)} · Grammatik</p><h1>Lektion ${l.u}</h1><p class="mute" lang="de" style="margin-top:0">${esc(l.name)}</p>
  ${l.points.map((p, k) => `<div class="card gpt"><h2><span class="gnum">${k + 1}</span><span>${lx(p.t)}</span></h2><p class="gx">${lx(p.x)}</p>${tbl(p.tbl)}${exs(p.ex)}${p.tip ? `<div class="gtip">💡 ${lx(p.tip)}</div>` : ''}</div>`).join('')}
  <h2 class="gsec">${t('gExercises')}</h2>
  <div class="card" id="gMC"><h2>${t('gMC')}</h2>${l.mc.map((q, k) => `<div class="gq" data-k="${k}"><p lang="de"><span class="gn">${k + 1}.</span> ${gap(q[0])}</p><div class="row">${q[1].map((o, j) => `<button type="button" class="pill" data-j="${j}" lang="de">${esc(o)}</button>`).join('')}</div></div>`).join('')}
  <p class="row" style="justify-content:space-between;margin-top:14px"><b id="mcScore"></b><button type="button" class="alt" id="mcReset">${t('gReset')}</button></p></div>
  <div class="card" id="gFill"><h2>${t('gFill')}</h2><p class="mute" style="margin-top:-6px;font-size:.88rem">${t('gFillHint')}</p>${l.fill.map((q, k) => { const [a, z] = q[0].split('___'); return `<div class="gq fq" data-k="${k}"><p lang="de"><span class="gn">${k + 1}.</span> ${esc(a)}<input type="text" class="gin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${k + 1}">${esc(z || '')}</p><small class="gsol"></small></div>` }).join('')}
  <p class="row" style="justify-content:space-between;margin-top:14px"><span class="row" style="gap:8px"><button type="button" id="fCheck">${t('gCheck')}</button><button type="button" class="alt" id="fReset">${t('gReset')}</button></span><b id="fScore"></b></p></div>
  <div class="card gtest"><h2>${t('gTest')}</h2><p>${t('gTestTxt')}</p>${best != null ? `<p class="${best >= 80 ? 'ok' : 'mute'}">${t('gBest', { p: best })}</p>` : ''}<button type="button" id="gStart">${t('gStart')}</button></div>
  <p class="row" style="justify-content:space-between">${i > 0 ? `<a class="btn alt" href="#/grammar/${b}/${ls[i - 1].u}">${t('gPrev', { n: ls[i - 1].u })}</a>` : '<span></span>'}${i < ls.length - 1 ? `<a class="btn alt" href="#/grammar/${b}/${ls[i + 1].u}">${t('gNext', { n: ls[i + 1].u })}</a>` : ''}</p>`;
  const mcDone = {}, mcShow = () => { const v = Object.values(mcDone); $('#mcScore').textContent = v.length ? t('gScore', { n: v.filter(Boolean).length, m: l.mc.length }) : '' };
  $('#gMC').onclick = e => {
    const bt = e.target.closest('[data-j]'); if (!bt) return; const box = bt.closest('.gq'), k = +box.dataset.k; if (k in mcDone) return;
    const ok = +bt.dataset.j == l.mc[k][2]; mcDone[k] = ok; box.querySelectorAll('[data-j]').forEach(x => { x.disabled = true; if (+x.dataset.j == l.mc[k][2]) x.classList.add('ok-b') }); if (!ok) bt.classList.add('bad-b'); mcShow();
  };
  $('#mcReset').onclick = () => grammarLesson(b, u);
  const accs = k => l.fill[k][1].split('|');
  $('#fCheck').onclick = () => {
    let n = 0; document.querySelectorAll('#gFill .fq').forEach(box => {
      const k = +box.dataset.k, inp = box.querySelector('input'), v = inp.value.trim(), ok = v && accs(k).some(a => norm(a) == norm(v)); n += ok ? 1 : 0;
      inp.classList.toggle('ok-i', !!ok); inp.classList.toggle('bad-i', !ok); box.querySelector('.gsol').textContent = ok ? '' : '→ ' + accs(k)[0];
    }); $('#fScore').textContent = t('gScore', { n, m: l.fill.length });
  };
  $('#fReset').onclick = () => { document.querySelectorAll('#gFill .fq').forEach(box => { const inp = box.querySelector('input'); inp.value = ''; inp.className = 'gin'; box.querySelector('.gsol').textContent = '' }); $('#fScore').textContent = '' };
  $('#gFill').onkeydown = e => { if (e.key == 'Enter' && e.target.matches('.gin')) { e.preventDefault(); const all = [...document.querySelectorAll('#gFill .gin')], j = all.indexOf(e.target); (all[j + 1] || $('#fCheck')).focus() } };
  $('#gStart').onclick = () => startGrammarTest(b, l);
}
function startGrammarTest(b, l) {
  const mc = shuffle(l.mc.map((q, k) => ({ id: `g${l.u}-m${k}`, dir: 'g', q: q[0], a: q[1][q[2]], acc: [q[1][q[2]]], opts: shuffle(q[1].slice()), emoji: '' }))).slice(0, 5);
  const fl = shuffle(l.fill.map((q, k) => ({ id: `g${l.u}-f${k}`, dir: 'g', q: q[0], a: q[1].split('|')[0], acc: q[1].split('|'), emoji: '' }))).slice(0, 5);
  QZ = { qs: shuffle([...mc, ...fl]), o: { kind: 'grammar', book: b, u: l.u }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}

/* ---------- profil ---------- */
const SW = ['#3f6593', '#2f7d6b', '#a8557a', '#b8352f', '#d4a017', '#7a5cc4', '#1b2333', '#e07b39'];
async function resizeImg(file) {
  const img = await createImageBitmap(file), s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 256;
  c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .86));
}
function avatarHtml(p) {
  const u = avatarUrl(p); return u ? `<img class="avatar" src="${u}" alt="" id="avImg">` : `<div class="avatar">${esc((p.username || '?')[0].toUpperCase())}</div>`;
}
async function profile(name, goPw) {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  app.innerHTML = '<p class="mute">…</p>';
  const r = await withBusy(SB.rpc('get_profile', { p_username: decodeURIComponent(name || ME) })), p = r.data;
  if (r.error || !p) return app.innerHTML = `<div class="card">${t('notFound')}</div>`;
  const own = p.id == UID, acc = p.questions ? Math.round(100 * p.correct / p.questions) : 0;
  let h = `<div class="card prof-head">${avatarHtml(p)}<div style="min-width:0;flex:1"><h1 style="margin:0">${nameHtml(p)}${p.blocked ? `<span class="tag" style="background:var(--bad)">${t('bannedLabel')}</span>` : ''}</h1>
  <div class="mute" style="font-size:.9rem">${t('since')}: ${fmtD(p.created)} · ${t('lastSeen')}: ${ago(p.last_active)}</div>
  ${p.bio ? `<p style="margin:.6em 0 0;white-space:pre-wrap">${esc(p.bio)}</p>` : ''}
  ${tgOk(p.telegram) ? `<p style="margin:.7em 0 0"><a class="btn alt" href="${esc(p.telegram)}" target="_blank" rel="noopener">✈️ Telegram</a></p>` : ''}</div></div>
  <div class="tiles">${tile(p.tests, t('tTests'))}${tile(acc + '%', t('tAcc'))}${tile(p.questions, t('cQ'))}${tile(dur(p.seconds), t('tTime'))}</div>`;
  if (own) h += `<div class="card"><h2>${t('myEdit')}</h2>
  <div class="row" style="gap:8px"><label class="btn alt" style="margin:0">${t('upload')}<input type="file" id="avIn" accept="image/jpeg,image/png,image/webp" hidden></label>${p.avatar_v ? `<button class="alt" id="avDel">${t('remove')}</button>` : ''}<span id="avMsg"></span></div>
  <p class="mute" style="font-size:.85rem;margin:.4em 0 1em">${t('photoNote')}</p>
  <label>${t('prefixL')}<input type="text" id="pfT" maxlength="12" placeholder="${t('prefixPh')}" value="${esc(p.prefix || '')}"></label>
  <label>${t('colorL')}</label><div class="row sw">${SW.map(c => `<button type="button" class="swb" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<input type="color" id="pfC" value="${okHex(p.prefix_color)}"></div>
  <p style="margin:.6em 0">${t('prefixL').split(' (')[0]}: <span id="pfPrev"></span>${esc(p.username)}</p>
  <p class="row" style="gap:10px"><button id="pfSave">${t('savePrefix')}</button><span id="pfMsg"></span></p>
  <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
  <label>${t('bioL')} <small class="mute" id="bioN"></small><textarea id="bio" maxlength="300" rows="3" placeholder="${t('bioPh')}">${esc(p.bio || '')}</textarea></label>
  <label>${t('tgL')}<input type="text" id="tg" placeholder="@username" value="${esc(p.telegram || '')}"></label>
  <p class="row" style="gap:10px"><button id="bioSave">${t('saveProfile')}</button><span id="bioMsg"></span></p></div>
  <div class="card"><h2>${t('lblLogin')}</h2><p class="mute" style="margin-top:-6px;font-size:.9rem">${t('loginRule')}${p.rename_after ? ' ' + t('loginNext', { d: fmt(p.rename_after) }) : ''}</p>
  <div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="unNew" value="${esc(p.username)}" autocapitalize="off" spellcheck="false" style="margin:0"><button id="unSave" style="white-space:nowrap">${t('loginChange')}</button></div><p id="unMsg" style="margin:.4em 0 0"></p></div>
  <div class="card" id="pwCard"><h2>${t('pwTitle')}</h2><p class="mute" style="margin-top:-6px;font-size:.9rem">${t('pwHint')}</p>
  <div class="grid2"><label>${t('pwCur')}<input type="password" id="pwC" autocomplete="current-password"></label><span></span>
  <label>${t('pwNew')} <small class="mute">${t('lblPassHint')}</small><input type="password" id="pwN" autocomplete="new-password"></label><label>${t('lblPass2')}<input type="password" id="pwN2" autocomplete="new-password"></label></div>
  <p class="row" style="gap:10px"><button id="pwSave">${t('pwChange')}</button><span id="pwMsg"></span></p></div>`;
  if (ADMIN) h += `<div class="card adm"><h2>⚙️ Admin boshqaruvi</h2><p class="mute" style="margin-top:-6px"><a href="#/admin/user/${p.id}">Batafsil statistika →</a></p>
  <label>Login (cheklovsiz o'zgartirish mumkin)</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="aUn" value="${esc(p.username)}" autocapitalize="off" spellcheck="false" style="margin:0"><button type="button" id="aUnSave" style="white-space:nowrap">Loginni o'zgartirish</button></div><p id="aUnMsg" style="margin:.4em 0 10px"></p>
  <div class="grid2"><label>Prefiks<input type="text" id="aPf" maxlength="12" value="${esc(p.prefix || '')}"></label><label>Prefiks rangi<input type="color" id="aPc" value="${okHex(p.prefix_color)}"></label>
  <label>Belgi (masalan VIP)<input type="text" id="aBd" maxlength="12" value="${esc(p.badge || '')}"></label><label>Rol<select id="aRl"><option value="user">user</option><option value="admin">admin</option></select></label>
  <label>Premium muddati<input type="date" id="aPr" value="${p.premium_until ? p.premium_until.slice(0, 10) : ''}"></label><label>Telegram<input type="text" id="aTg" value="${esc(p.telegram || '')}"></label></div>
  <label>Bio<textarea id="aBio" maxlength="300" rows="2">${esc(p.bio || '')}</textarea></label>
  <p class="row" style="gap:10px"><button id="aSave">Saqlash</button><span id="aMsg"></span></p>
  <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
  <p class="row" style="gap:8px"><a class="btn alt" href="#/admin/user/${p.id}">⚙️ Admin sahifasi: blok, parol, rol, o'chirish →</a>${p.avatar_v ? '<button type="button" class="alt" id="aAvDel">Rasmni o\'chirish</button>' : ''}<span id="aMsg2"></span></p></div>`;
  app.innerHTML = h;
  if (goPw && $('#pwCard')) { $('#pwCard').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => $('#pwC')?.focus(), 400) }
  const img = $('#avImg'); if (img) img.onerror = () => img.replaceWith(Object.assign(document.createElement('div'), { className: 'avatar', textContent: p.username[0].toUpperCase() }));
  const say = (id, txt, ok) => { const e = $(id); if (e) { e.textContent = txt; e.className = ok ? 'ok' : 'bad' } };
  if (own) {
    const prev = () => { $('#pfPrev').innerHTML = pfx({ prefix: $('#pfT').value.trim(), prefix_color: $('#pfC').value }) }; prev();
    $('#pfT').oninput = prev; $('#pfC').oninput = prev;
    document.querySelectorAll('.swb').forEach(b => b.onclick = () => { $('#pfC').value = b.dataset.c; prev() });
    $('#pfSave').onclick = async () => { const r = await SB.rpc('set_prefix', { p_text: $('#pfT').value, p_color: $('#pfC').value }); if (r.error) return say('#pfMsg', errMsg(r.error)); say('#pfMsg', t('saved'), 1); PROF = Object.assign(PROF || {}, { prefix: $('#pfT').value.trim() || null, prefix_color: $('#pfC').value }); nav() };
    const cnt = () => $('#bioN').textContent = $('#bio').value.length + '/300'; cnt(); $('#bio').oninput = cnt;
    $('#unSave').onclick = async () => {
      const v = $('#unNew').value.trim().toLowerCase(); if (v == p.username) return; if (!/^[a-z0-9_.-]{3,20}$/.test(v)) return say('#unMsg', t('badLogin'));
      const r = await SB.rpc('change_username', { p_new: v }); if (r.error) return say('#unMsg', errMsg(r.error));
      ME = v; if (PROF) PROF.username = v; nav(); location.hash = '#/u/' + encodeURIComponent(v); setTimeout(() => say('#unMsg', t('loginDone', { u: v }), 1), 400);
    };
    $('#pwSave').onclick = async () => {
      const c = $('#pwC').value, n = $('#pwN').value; if (n.length < 6) return say('#pwMsg', t('pwShort')); if (n != $('#pwN2').value) return say('#pwMsg', t('pwMismatch'));
      const chk = await SB.auth.signInWithPassword({ email: mail(p.username), password: c }); if (chk.error) return say('#pwMsg', t('pwWrongCur'));
      const r = await SB.auth.updateUser({ password: n }); if (r.error) return say('#pwMsg', t('e_generic') + r.error.message);
      ['#pwC', '#pwN', '#pwN2'].forEach(i => $(i).value = ''); say('#pwMsg', t('pwDone'), 1);
    };
    $('#bioSave').onclick = async () => { const r = await SB.rpc('update_my_profile', { p_bio: $('#bio').value, p_telegram: $('#tg').value }); r.error ? say('#bioMsg', errMsg(r.error)) : say('#bioMsg', t('saved'), 1) };
    $('#avIn').onchange = async e => {
      const f = e.target.files[0]; if (!f) return; say('#avMsg', '…', 1);
      try { const blob = await resizeImg(f), up = await SB.storage.from('avatars').upload(UID + '/avatar.jpg', blob, { upsert: true, contentType: 'image/jpeg' }); if (up.error) throw up.error; const r = await SB.rpc('set_my_avatar', { p_has: true }); if (r.error) throw r.error; profile(p.username) }
      catch (x) { say('#avMsg', t('e_photo') + (x.message || x)) }
    };
    if ($('#avDel')) $('#avDel').onclick = async () => { await SB.storage.from('avatars').remove([UID + '/avatar.jpg']); await SB.rpc('set_my_avatar', { p_has: false }); profile(p.username) };
  }
  if (ADMIN) {
    $('#aRl').value = p.role;
    $('#aUnSave').onclick = async () => {
      const v = $('#aUn').value.trim().toLowerCase(); if (v == p.username) return;
      const r = await SB.rpc('admin_rename', { p_id: p.id, p_new: v }); if (r.error) return say('#aUnMsg', errMsg(r.error));
      ADM = null; if (p.id == UID) { ME = v; if (PROF) PROF.username = v; nav() } location.hash = '#/u/' + encodeURIComponent(v);
    };
    $('#aSave').onclick = async () => {
      const r = await SB.rpc('admin_update_profile', { p_id: p.id, p_prefix: $('#aPf').value, p_prefix_color: $('#aPc').value, p_bio: $('#aBio').value, p_telegram: $('#aTg').value, p_badge: $('#aBd').value, p_role: $('#aRl').value, p_premium: $('#aPr').value ? $('#aPr').value + 'T23:59:59Z' : null });
      r.error ? say('#aMsg', errMsg(r.error)) : (say('#aMsg', 'Saqlandi ✔', 1), ADM = null);
    };
    if ($('#aAvDel')) $('#aAvDel').onclick = async () => { const r = await SB.storage.from('avatars').remove([p.id + '/avatar.jpg']); r.error ? say('#aMsg2', 'Xato: ' + r.error.message) : profile(p.username) };
  }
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
  try { await withBusy(loadAdm()) } catch (e) { return app.innerHTML = `<div class="card bad">Xato: ${esc(e.message)}. profiles.sql ishga tushirilganmi?</div>` }
  const g = byUser(), all = summary(ADM.attempts), now = Date.now();
  const on = ADM.profiles.filter(p => now - new Date(p.last_active) < 180000).length;
  const list = ADM.profiles.slice().sort((a, b) => new Date(b.last_active) - new Date(a.last_active));
  const st = await withBusy(SB.from('site_settings').select('value').eq('key', 'support_telegram').maybeSingle());
  app.innerHTML = `<h1>Admin panel</h1><div class="tiles">${tile(ADM.profiles.length, 'foydalanuvchi')}${tile(on, 'hozir onlayn')}${tile(all.tests, 'test')}${tile(dur(totalSec(ADM.attempts)), "umumiy vaqt")}${tile(all.acc + '%', "o'rtacha aniqlik")}${tile(ADM.profiles.filter(p => p.blocked).length, 'bloklangan')}</div>
  <div class="card"><h2>Foydalanuvchilar</h2><input type="text" id="q" placeholder="🔎 Login bo'yicha qidirish" style="max-width:320px">
  <div style="overflow-x:auto"><table id="ut"><tr><th>Login</th><th>Oxirgi faollik</th><th>Ro'yxatdan o'tgan</th><th>Test</th><th>Vaqt</th><th>Aniqlik</th><th>Xato</th><th></th></tr>
  ${list.map(p => { const at = g[p.id] || [], sm = summary(at); return `<tr data-n="${esc(p.username)}"><td>${onDot(p.last_active)}<a href="#/admin/user/${p.id}" style="color:var(--ink)">${nameHtml(p)}</a>${p.blocked ? '<span class="tag" style="background:var(--bad)">bloklangan</span>' : ''}</td><td>${ago(p.last_active)}</td><td>${fmtD(p.created)}</td><td>${sm.tests}</td><td>${dur(totalSec(at))}</td><td>${sm.acc}%</td><td>${sm.mistakes}</td><td style="white-space:nowrap"><a href="#/u/${encodeURIComponent(p.username)}">Profil</a> · <a href="#/admin/user/${p.id}">Statistika</a></td></tr>` }).join('')}</table></div></div>
  <div class="card"><h2>Sozlamalar</h2><label>"Parolni unutdingizmi?" tugmasi uchun Telegram manzili<input type="text" id="sTg" placeholder="https://t.me/username yoki @username" value="${esc(st.data?.value || '')}"></label>
  <p class="row" style="gap:10px"><button id="sSave">Saqlash</button><span id="sMsg"></span></p></div>`;
  $('#q').oninput = e => { const v = e.target.value.trim().toLowerCase(); document.querySelectorAll('#ut tr[data-n]').forEach(r => r.hidden = v && !r.dataset.n.includes(v)) };
  $('#sSave').onclick = async () => {
    let v = $('#sTg').value.trim(); if (/^@?[A-Za-z0-9_]{5,32}$/.test(v)) v = 'https://t.me/' + v.replace('@', '');
    const m = $('#sMsg'); if (v && !tgOk(v)) { m.className = 'bad'; return m.textContent = 'Manzil noto\'g\'ri: https://t.me/username yoki @username yozing.' }
    const r = await SB.from('site_settings').upsert({ key: 'support_telegram', value: v }); m.className = r.error ? 'bad' : 'ok'; m.textContent = r.error ? 'Xato: ' + r.error.message : 'Saqlandi ✔'; $('#sTg').value = v;
  };
}
function unitBars(att, book) {
  const s = stats(att);
  return unitsOf(book).map(u => {
    const ws = bookWords(book).filter(w => w.u == u); let n = 0, ok = 0, m = 0;
    ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r; if (r.r >= 2 && r.r > r.w) m++ } });
    return `<div class="ubar"><b>L${u}</b><div class="bar"><i style="width:${Math.round(100 * m / ws.length)}%"></i></div><span>${m}/${ws.length}</span><span class="mute acc">${n ? Math.round(100 * ok / n) + '% aniqlik' : 'boshlanmagan'}</span></div>`;
  }).join('');
}
const mmss = s => { s = Math.round(s || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` };
const kindOf = a => a.mode == 'grammar' ? 'Grammatika testi' : `${a.mode == 'type' ? 'Yozma' : 'Variantli'} · ${esc((a.direction || '').split(':')[0].toUpperCase())}`;
async function adminUser(id) {
  if (!ADMIN) return location.hash = '#/';
  if (!ADM) try { await withBusy(loadAdm()) } catch (e) { return location.hash = '#/admin' }
  const p = ADM.profiles.find(x => x.id == id); if (!p) return location.hash = '#/admin';
  const att = ADM.attempts.filter(a => a.user_id == id), va = att.filter(a => a.mode != 'grammar'), ga = att.filter(a => a.mode == 'grammar');
  const sm = summary(att), vs = summary(va), gs = summary(ga), st = stats(va), own = p.id == UID;
  const missed = Object.entries(st).filter(([, v]) => v.w > 0).sort((a, b) => b[1].w - a[1].w || a[1].r - b[1].r).slice(0, 15);
  const mist = mistakeIds(va).map(i => WMAP[i]).filter(Boolean);
  const gl = BOOKS.flatMap(b => gLessons(b.id).map(l => ({ b: b.id, u: l.u, best: gBestOf(ga, b.id, l.u) }))).filter(x => x.best != null);
  app.innerHTML = `<div class="card"><h1 style="margin:0">${nameHtml(p)}${p.blocked ? '<span class="tag" style="background:var(--bad)">bloklangan</span>' : ''}</h1>
  <p class="mute" style="margin:.3em 0 0">Ro'yxatdan o'tgan: ${fmt(p.created)} · Oxirgi faollik: ${onDot(p.last_active)}${ago(p.last_active)}${p.telegram ? ` · <a href="${esc(p.telegram)}" target="_blank" rel="noopener">Telegram</a>` : ''}</p>
  <div class="acts">${own ? '' : `<button type="button" class="alt" id="xRole">${p.role == 'admin' ? '⬇️ Adminlikdan olish' : '⭐ Admin qilish'}</button><button type="button" class="${p.blocked ? 'alt' : 'danger'}" id="xBlk">${p.blocked ? '🔓 Blokdan chiqarish' : '🚫 Bloklash'}</button>`}
  <button type="button" class="alt" id="xPw">🔑 Parolni tiklash</button><a class="btn alt" href="#/u/${encodeURIComponent(p.username)}">👤 Profilni tahrirlash</a><button type="button" class="alt" id="xRst">🧹 Natijalarni o'chirish</button>${own ? '' : '<button type="button" class="danger" id="xDel">🗑 O\'chirish</button>'}</div>
  <div id="pwBox" hidden style="margin-top:12px"><p class="mute" style="margin:0 0 6px;font-size:.9rem">Eski parolni hech kim ko'ra olmaydi. Yangi parol qo'ying va foydalanuvchiga yuboring — u keyin profilida o'z parolini qo'yadi.</p>
  <div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="xPwIn" placeholder="Yangi parol (kamida 6 belgi)" style="margin:0"><button type="button" class="alt" id="xGen" style="white-space:nowrap">🎲</button><button type="button" id="xPwSet" style="white-space:nowrap">Qo'yish</button></div></div>
  <p id="xMsg" style="margin:.6em 0 0"></p></div>
  <div class="tiles">${tile(sm.tests, 'test')}${tile(sm.acc + '%', 'umumiy aniqlik')}${tile(sm.q, 'javoblar')}${tile(vs.mastered + '/' + WORDS.length, "so'z o'zlashtirilgan")}${tile(dur(totalSec(att)), 'vaqt')}${tile(gl.filter(x => x.best >= 80).length + '/' + BOOKS.reduce((n, b) => n + gLessons(b.id).length, 0), 'grammatika o\'tildi')}</div>
  <div class="grid2c"><div class="card"><h2>Wortschatz</h2><p><b>${vs.mastered}</b> o'zlashtirilgan · aniqlik <b>${vs.acc}%</b> · ${vs.q} javob · ${vs.tests} test</p>
  ${mist.length ? `<p class="mute" style="margin:0">Xatolar ro'yxatida: ${mist.length}</p><div class="chips">${mist.slice(0, 12).map(w => `<span class="chip2" lang="de">${esc(w.de)}</span>`).join('')}</div>` : '<p class="mute">Xato yo\'q.</p>'}</div>
  <div class="card"><h2>Grammatik</h2><p><b>${gs.tests}</b> test · o'rtacha <b>${gs.acc}%</b></p>${gl.length ? `<div class="chips">${gl.map(x => `<span class="chip2">${BMAP[x.b].level} · L${x.u}: ${x.best}%</span>`).join('')}</div>` : '<p class="mute">Hali grammatika testi yo\'q.</p>'}</div></div>
  ${BOOKS.filter(b => !b.soon).map(b => `<div class="card"><h2>${bookName(b.id)} — darslar bo'yicha</h2>${unitBars(va, b.id)}</div>`).join('')}
  <div class="card"><h2>Ko'p xato qilingan so'zlar</h2>${missed.length ? `<div style="overflow-x:auto"><table><tr><th>Nemischa</th><th>Tarjima</th><th>✔</th><th>✘</th></tr>${missed.map(([k, v]) => { const w = WMAP[k]; return `<tr><td lang="de"><b>${esc(w.de)}</b></td><td>${esc(w[LANG])}</td><td class="ok">${v.r}</td><td class="bad">${v.w}</td></tr>` }).join('')}</table></div>` : '<p class="mute">Ma\'lumot yo\'q.</p>'}</div>
  <div class="card"><h2>Test tarixi</h2>${att.length ? `<div style="overflow-x:auto"><table><tr><th>Sana</th><th>Bo'lim</th><th>Turi</th><th>Vaqt</th><th>Natija</th></tr>${att.map(a => `<tr><td><a href="#/result/${a.id}">${fmt(a.created)}</a></td><td>${typeOf(a)} · ${esc(a.units)}</td><td>${kindOf(a)}</td><td>${mmss(a.duration)}</td><td>${resBadge(a)}</td></tr>`).join('')}</table></div>` : '<p class="mute">Hali test yo\'q.</p>'}</div>`;
  const say = (txt, ok) => { const e = $('#xMsg'); e.textContent = txt; e.className = ok ? 'ok' : 'bad' };
  const act = async (fn, okMsg) => { const r = await withBusy(fn()); if (r?.error) return say('Xato: ' + r.error.message); ADM = null; await adminUser(id); if (okMsg) say(okMsg, 1) };
  if ($('#xRole')) $('#xRole').onclick = () => act(() => SB.rpc('admin_set_role', { p_id: id, p_role: p.role == 'admin' ? 'user' : 'admin' }), 'Rol o\'zgartirildi ✔');
  if ($('#xBlk')) $('#xBlk').onclick = () => { if (confirm(p.blocked ? `${p.username} blokdan chiqarilsinmi?` : `${p.username} bloklansinmi? U saytga kira olmaydi.`)) act(() => SB.rpc('admin_set_blocked', { p_id: id, p_blocked: !p.blocked }), p.blocked ? 'Blokdan chiqarildi ✔' : 'Bloklandi ✔') };
  $('#xPw').onclick = () => { $('#pwBox').hidden = !$('#pwBox').hidden; if (!$('#pwBox').hidden) $('#xPwIn').focus() };
  $('#xGen').onclick = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; $('#xPwIn').value = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => a[n % a.length]).join('') };
  $('#xPwSet').onclick = async () => {
    const pw = $('#xPwIn').value.trim(); if (pw.length < 6) return say('Parol kamida 6 belgi bo\'lsin.');
    const r = await withBusy(SB.rpc('admin_set_password', { p_id: id, p_password: pw })); r.error ? say('Xato: ' + r.error.message) : say(`✔ Yangi parol qo'yildi. Foydalanuvchiga yuboring — login: ${p.username}, parol: ${pw}`, 1);
  };
  $('#xRst').onclick = () => { if (confirm(p.username + ' ning barcha natijalari o\'chiriladi. Davom etasizmi?')) act(() => SB.from('attempts').delete().eq('user_id', id), 'Natijalar o\'chirildi ✔') };
  if ($('#xDel')) $('#xDel').onclick = async () => {
    if (!confirm(`${p.username} akkaunti butunlay o'chiriladi: profil, natijalar va kirish. Bu amalni qaytarib bo'lmaydi. Davom etasizmi?`)) return;
    const r = await withBusy(SB.rpc('admin_delete_user', { p_id: id })); if (r.error) return say('Xato: ' + r.error.message); ADM = null; location.hash = '#/admin';
  };
}
function route() {
  const [, r, p, q] = (location.hash || '#/').split('/'); app.onclick = null; $('#main').classList.toggle('wide', !ME); nav(); window.scrollTo(0, 0);
  if (!ME) { crumb(null); return authView(r == 'register') }
  const par = { vocab: p ? (q == 'm' ? '#/vocab/' + p : '#/vocab') : '#/', words: '#/vocab/' + (p || S.book), grammar: q ? '#/grammar/' + p : p ? '#/grammar' : '#/',
    quiz: QZ?.o.kind == 'grammar' ? `#/grammar/${QZ.o.book}/${QZ.o.u}` : '#/vocab/' + S.book, result: '#/results', results: '#/', mistakes: '#/', me: '#/', u: '#/', admin: p == 'user' ? '#/admin' : '#/' };
  crumb(par[r] || null);
  const pickBook = (id, m) => { if (!BMAP[id] || BMAP[id].soon) return false; if (S.book != id) { S.book = id; S.units = new Set([unitsOf(id)[0]]) } S.onlyM = !!m; if (m) S.units = new Set(unitsOf(id)); return true };
  if (r == 'quiz') quiz(); else if (r == 'vocab') { if (p == 'm') location.hash = '#/vocab/' + BOOKS[0].id + '/m'; else if (p && pickBook(p, q == 'm')) setup(); else books() }
  else if (r == 'words') { pickBook(p || S.book) ? words() : books() } else if (r == 'results') results(); else if (r == 'result') result(p); else if (r == 'mistakes') mistakes();
  else if (r == 'grammar') { const ok = p && BMAP[p] && !BMAP[p].soon && gLessons(p).length; if (ok && q) grammarLesson(p, +q); else if (ok) grammarLessons(p); else grammarBooks() }
  else if (r == 'admin') (p == 'user' ? adminUser(q) : admin()); else if (r == 'u') profile(p); else if (r == 'me') profile(ME, p == 'pw'); else home();
}
window.addEventListener('hashchange', route);
busy(1); DB.init().then(() => { busy(0); route() }).catch(e => { busy(0); throw e }).catch(e => app.innerHTML = '<div class="card bad">Xato: ' + esc(e.message) + '</div>');
