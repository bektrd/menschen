const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WORDS = window.VOCAB, WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
const BOOKS = (window.BOOKS && window.BOOKS.length) ? window.BOOKS : [{ id: 'a1.1', name: 'Menschen', level: 'A1.1' }];
const bookOf = w => w.b || BOOKS[0].id, BMAP = Object.fromEntries(BOOKS.map(b => [b.id, b]));
const bookName = id => { const b = BMAP[id] || BOOKS[0]; return `${b.name} ${b.level}` };
// test natijasidagi qisqa nom: Menschen — faqat daraja (eski natijalar bilan bir xil), boshqa darsliklar — nomi bilan
const bookTag = id => { const b = BMAP[id] || BOOKS[0]; return b.name == BOOKS[0].name ? b.level : `${b.name} ${b.level}` };
const bookWords = id => WORDS.filter(w => bookOf(w) == id);
const unitsOf = id => [...new Set(bookWords(id).map(w => w.u))].sort((a, b) => a - b);
const UNITS = unitsOf(BOOKS[0].id);
const SB = (window.SUPABASE_URL && window.supabase) ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let GOLD = null, FRIN = 0, RSDONE = null;
let ME = null, ADMIN = false, ALV = 0, ATT = [], QZ = null, PROF = null, UID = null, ADM = null, BLOCKED = false;
/* ---------- 3 til: UZ | RU | EN ---------- */
const LANGS = ['uz', 'ru', 'en'];
let LANG = localStorage.getItem('mz_lang'); if (!LANGS.includes(LANG)) LANG = 'uz';
const T = {
  login: "Kirish|Вход|Log in", register: "Ro'yxatdan o'tish|Регистрация|Sign up", create: "Hisob yaratish|Создать аккаунт|Create account",
  loginPh: "Login (a-z, 0-9)|Логин (a-z, 0-9)|Username (a-z, 0-9)", passPh: "Parol (kamida 6 belgi)|Пароль (минимум 6 символов)|Password (min 6 characters)",
  badLogin: "Login: 3–20 ta lotin harf, raqam yoki _ . - (nuqta boshida, oxirida yoki ketma-ket bo'lmasin)|Логин: 3–20 латинских букв, цифр или _ . - (точка не в начале, не в конце и не две подряд)|Username: 3–20 Latin letters, digits or _ . - (no dot at the start, at the end or twice in a row)",
  e_rate: "Hozir juda ko'p urinish bo'ldi. 5 daqiqa kutib, qayta urinib ko'ring.|Слишком много попыток. Подождите 5 минут и попробуйте снова.|Too many attempts right now. Wait 5 minutes and try again.",
  e_net: "Internet bilan aloqa uzildi. Internetni tekshirib, qayta urinib ko'ring.|Нет связи с интернетом. Проверьте подключение и попробуйте снова.|Connection lost. Check your internet and try again.",
  e_pwWeak: "Bu parol juda oddiy. Boshqa, uzunroq parol tanlang.|Пароль слишком простой. Выберите другой, подлиннее.|This password is too simple. Choose a different, longer one.",
  e_server: "Serverda xatolik. Birozdan keyin qayta urinib ko'ring yoki adminga yozing.|Ошибка сервера. Попробуйте позже или напишите администратору.|Server error. Try again later or contact the admin.",
  regDone: "Akkaunt ochildi ✔ Endi shu login va parol bilan kiring.|Аккаунт создан ✔ Теперь войдите с этим логином и паролем.|Account created ✔ Now log in with this username and password.",
  taken: "Bu login band|Этот логин занят|This username is taken", wrong: "Login yoki parol noto'g'ri|Неверный логин или пароль|Wrong username or password",
  localNote: "Lokal rejim: hisoblar faqat shu brauzerda saqlanadi.|Локальный режим: аккаунты хранятся только в этом браузере.|Local mode: accounts are stored in this browser only.",
  logout: "Chiqish|Выйти|Log out", hello: "Salom|Привет|Hello",
  sub: "Bugun nimani o'rganamiz? Bo'limni tanlang.|Что учим сегодня? Выберите раздел.|What shall we learn today? Pick a section.",
  tTests: "testlar|тесты|tests", tAcc: "to'g'ri javob|верных ответов|accuracy", tMastered: "o'zlashtirilgan|выучено|mastered", tMist: "xatolar|ошибки|mistakes",
  vocab: "Lug'at|Словарь|Vocabulary", vocabSub: "{b} · {n} so'z|{b} · {n} слов|{b} · {n} words",
  mistCard: "Xatolar ustida ishlash|Работа над ошибками|Review mistakes", mistSub: "{n} ta xato so'z|Слов с ошибками: {n}|{n} words to review",
  results: "Natijalarim|Мои результаты|My results", nTests: "{n} ta test|Тестов: {n}|{n} tests", admin: "Admin|Админ|Admin",
  leader: "🏆 Reyting|🏆 Рейтинг|🏆 Leaderboard",
  cUser: "Login|Логин|User", cTests: "Testlar|Тесты|Tests", cQ: "Savollar|Вопросы|Questions",
  test: "✍ Test|✍ Тест|✍ Test", words: "📖 So'zlar|📖 Слова|📖 Words",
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
  qzPick: "Siz tanladingiz:|Вы выбрали:|You chose:", qzWrote: "Siz yozdingiz:|Вы написали:|You wrote:",
  right: "✔ To'g'ri!|✔ Верно!|✔ Correct!", wrongA: "✘ To'g'ri javob: |✘ Правильный ответ: |✘ Correct answer: ",
  saving: "Natija saqlanmoqda…|Сохранение результата…|Saving result…", saveErr: "Saqlashda xato: |Ошибка сохранения: |Save error: ",
  result: "Natija|Результат|Result", newTest: "Yangi test|Новый тест|New test", reviewM: "Xatolar ustida ishlash|Работа над ошибками|Review mistakes",
  mistakes: "Xatolar|Ошибки|Mistakes", correctA: "To'g'ri javoblar|Верные ответы|Correct answers",
  qCol: "Savol|Вопрос|Question", yourA: "Sizning javob|Ваш ответ|Your answer", corrA: "To'g'ri javob|Правильный ответ|Correct answer",
  allRight: "Hammasi to'g'ri! 🎉|Всё верно! 🎉|All correct! 🎉",
  noMist: "Hozircha xato so'zlar yo'q. Test ishlang!|Пока нет слов с ошибками. Пройдите тест!|No mistakes yet. Take a test!",
  practiceOnly: "Faqat shularni mashq qilish|Тренировать только их|Practice only these",
  unitProg: "Darslar bo'yicha natijangiz|Ваши результаты по урокам|Your progress by lesson",
  hLesson: "Dars|Урок|Lesson", hTopic: "Mavzu|Тема|Topic", hWords: "So'zlar|Слова|Words", hCorrect: "To'g'ri javob|Верные ответы|Correct",
  noYet: "hali yo'q|пока нет|none yet", nAns: "{n} javob|ответов: {n}|{n} answers", recent: "Oxirgi urinishlar|Последние попытки|Recent attempts",
  welcomeBack: "diePerspektive'ga qaytganingizdan xursandmiz!|С возвращением в diePerspektive!|Welcome back to diePerspektive!",
  welcomeNew: "diePerspektive'ga xush kelibsiz!|Добро пожаловать в diePerspektive!|Welcome to diePerspektive!",
  noAcc: "Hisobingiz yo'qmi?|Нет аккаунта?|No account yet?", regNow: "Ro'yxatdan o'ting|Зарегистрируйтесь|Sign up now",
  haveAcc: "Hisobingiz bormi?|Уже есть аккаунт?|Already have an account?", showPw: "Parolni ko'rsatish|Показать пароль|Show password",
  profile: "Profil|Профиль|Profile", profileSub: "Prefiks, bio, Telegram va rasm|Префикс, био, Telegram и фото|Prefix, bio, Telegram and photo",
  hTime: "Vaqt|Время|Time", tTime: "testlarda|в тестах|in tests", tSite: "saytda|на сайте|on the site",
  durHM: "{h} soat {m} daq|{h} ч {m} мин|{h}h {m}m", durM: "{m} daq|{m} мин|{m}m",
  online: "onlayn|в сети|online", agoM: "{n} daq oldin|{n} мин назад|{n}m ago", agoH: "{n} soat oldin|{n} ч назад|{n}h ago", agoD: "{n} kun oldin|{n} дн. назад|{n}d ago",
  viewProfile: "Profilni ko'rish|Открыть профиль|View profile", editProfile: "Profilni ko'rish va tahrirlash|Открыть и редактировать|View and edit profile",
  leaderSub: "Eng faol 10 ta o'quvchi: testlar soni bo'yicha|10 самых активных учеников по числу тестов|The 10 most active learners, by tests taken",
  upload: "Rasm yuklash|Загрузить фото|Upload photo", remove: "O'chirish|Удалить|Remove",
  photoNote: "Rasm faqat profilingizda ko'rinadi, reytingda emas.|Фото видно только в профиле, не в рейтинге.|Your photo shows on your profile only, not on the leaderboard.",
  prefixL: "Prefiks (loginingiz oldida turadi)|Префикс (перед логином)|Prefix (shown before your username)", prefixPh: "Masalan: Lerner|Например: Lerner|e.g. Lerner", colorL: "Rang|Цвет|Colour",
  prefixLeft: "Bugun yana {n} marta o'zgartira olasiz.|Сегодня можно изменить ещё {n} раз(а).|You can change it {n} more time(s) today.", savePrefix: "Prefiksni saqlash|Сохранить префикс|Save prefix",
  bioL: "Bio|О себе|Bio", bioPh: "O'zingiz haqingizda qisqacha|Коротко о себе|A few words about you", tgL: "Telegram|Telegram|Telegram", saveProfile: "Profilni saqlash|Сохранить профиль|Save profile", saved: "Saqlandi ✔|Сохранено ✔|Saved ✔",
  since: "A'zo|Участник с|Member since", lastSeen: "Oxirgi faollik|Последняя активность|Last active", myEdit: "Profilni tahrirlash|Редактировать профиль|Edit your profile",
  e_prefix_limit: "Bugungi 3 ta o'zgartirish tugadi. Ertaga yana urinib ko'ring.|Лимит 3 изменения на сегодня исчерпан. Попробуйте завтра.|You've used today's 3 changes. Try again tomorrow.",
  e_prefix_reserved: "Bu prefiksni faqat admin qo'ya oladi. Boshqasini tanlang.|Этот префикс доступен только админу. Выберите другой.|Only admins can use this prefix. Pick another one.",
  e_prefix_too_long: "Prefiks 12 belgidan oshmasin.|Префикс — не более 12 символов.|Keep the prefix to 12 characters.",
  e_telegram_invalid: "Telegram manzili noto'g'ri. @username yoki https://t.me/username yozing.|Неверный Telegram. Укажите @username или https://t.me/username.|That Telegram link isn't valid. Use @username or https://t.me/username.",
  e_bio_too_long: "Bio 300 belgidan oshmasin.|Био — не более 300 символов.|Keep the bio to 300 characters.",
  e_generic: "Saqlab bo'lmadi: |Не удалось сохранить: |Couldn't save: ", e_photo: "Rasm yuklanmadi: |Фото не загружено: |Photo upload failed: ",
  forgot: "Parolni unutdingizmi?|Забыли пароль?|Forgot your password?",
  forgotTxt0: "Login yoki parolingizni unutgan bo'lsangiz, adminga Telegram orqali yozing. U sizga yangi parol beradi.|Если вы забыли логин или пароль, напишите администратору в Telegram — он выдаст новый пароль.|If you've forgotten your username or password, message the admin on Telegram. They'll set a new password for you.",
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
  secH: "Bo'limlar|Разделы|Sections",
  rsT4: "Ajoyib natija!|Великолепный результат!|Excellent result!", rsS4: "Deyarli hammasi to'g'ri. Shunday davom eting!|Почти всё верно. Так держать!|Almost everything is right. Keep it up!",
  rsT3: "Juda yaxshi!|Очень хорошо!|Very good!", rsS3: "Oz qoldi — xatolarni ko'rib chiqing va yana urinib ko'ring.|Совсем немного — посмотрите ошибки и попробуйте ещё.|Almost there — check your mistakes and try again.",
  rsT2: "Yaxshi boshlanish!|Хорошее начало!|Good start!", rsS2: "Xatolarni takrorlang — keyingi safar natija oshadi.|Повторите ошибки — в следующий раз будет лучше.|Review your mistakes — next time you'll score higher.",
  rsT1: "Hech gap emas!|Ничего страшного!|No worries!", rsS1: "Xatolar — o'rganishning bir qismi. Ularni birga takrorlaymiz!|Ошибки — часть учёбы. Давайте их повторим!|Mistakes are part of learning. Let's review them together!",
  rsOk: "{n}/{m} to'g'ri|Верно: {n}/{m}|{n}/{m} correct", qzRun: "{n} ta ketma-ket to'g'ri!|{n} подряд верно!|{n} in a row!",
  gTblL: "Jadval (yonga suring)|Таблица (листайте вбок)|Table (scroll sideways)",
  umHint: "Klaviaturada umlaut yo'qmi? Tugmani bosing yoki ä → ae, ö → oe, ü → ue, ß → ss deb yozing — javob baribir to'g'ri hisoblanadi.|Нет умлаутов на клавиатуре? Нажмите кнопку или пишите ä → ae, ö → oe, ü → ue, ß → ss — ответ всё равно засчитается.|No umlaut keys? Tap a button or type ä → ae, ö → oe, ü → ue, ß → ss — your answer still counts.",
  gRound: "🔄 {n}-urinish. Bu mavzuda {b} ta savol bor: har safar boshqa savollar chiqadi.|🔄 Попытка {n}. В теме {b} вопросов: каждый раз новые.|🔄 Attempt {n}. This topic has {b} questions: you get new ones each time.",
  gFill: "B · Bo'sh joyni to'ldiring|B · Заполните пропуски|B · Fill in the gaps", gFillHint: "Qavs ichidagi fe'l yoki ko'rsatmaga qarang.|Смотрите на глагол или подсказку в скобках.|Use the verb or hint in brackets.",
  gTest: "C · Test|C · Тест|C · Test", gTestTxt: "10 ta aralash savol: tanlash va yozish. Natija saqlanadi va Grammatika reytingiga qo'shiladi.|10 смешанных вопросов: выбор и ввод. Результат сохранится и попадёт в рейтинг по грамматике.|10 mixed questions: choose and type. Your result is saved and counts for the Grammar leaderboard.",
  gStart: "Testni boshlash →|Начать тест →|Start test →", gCheck: "Tekshirish|Проверить|Check", gReset: "Qaytadan|Заново|Try again", gScore: "{n}/{m} to'g'ri|Верно: {n}/{m}|{n}/{m} correct",
  gHint: "To'g'ri shaklni tanlang yoki yozing|Выберите или введите правильную форму|Choose or type the correct form", gPrev: "← Lektion {n}|← Lektion {n}|← Lektion {n}", gNext: "Lektion {n} →|Lektion {n} →|Lektion {n} →",
  lbAll: "Umumiy|Общий|Overall", lbVocab: "Wortschatz|Wortschatz|Wortschatz", lbGram: "Grammatik|Grammatik|Grammatik", lbLesen: "Lesen|Lesen|Lesen", lbEmpty: "Hali natija yo'q.|Пока нет результатов.|No results yet.",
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
Object.assign(T, {
  liveT: "Arena|Arena|Arena", liveOnlineN: "{n} kishi onlayn|{n} онлайн|{n} online", liveShare: "Telegram'da ulashish|Поделиться в Telegram|Share on Telegram",
  liveShareTxt: "🎮 Arena'da bellashamizmi? Xona kodi: {c}|🎮 Сразимся в Arena? Код комнаты: {c}|🎮 Join my Arena battle! Room code: {c}", liveInRoom: "Siz Arena xonasidasiz ({c})|Вы в комнате Arena ({c})|You're in an Arena room ({c})", liveBack: "Qaytish|Вернуться|Go back",
  liveOnlineInfo: "Hozir saytda yana {n} kishi bor, {m} tasini taklif qila olasiz. ＋ ni bosing — taklif darhol yetib boradi.|Сейчас на сайте ещё {n} чел., пригласить можно {m}. Нажмите ＋ — приглашение придёт сразу.|{n} other people are on the site now; you can invite {m}. Press ＋ — the invite arrives instantly.", liveSub: "Do'stlar bilan bir vaqtda bellashing|Соревнуйтесь с друзьями в реальном времени|Compete with friends in real time", liveCardTag: "Kahoot uslubida|В стиле Kahoot|Kahoot style",
  liveIntro: "Do'stlarni chaqiring: hammaga bir xil savol va bir xil variantlar beriladi. To'g'ri va tez javob ko'proq ball oladi — har savolga 1000 ballgacha.|Пригласите друзей: всем достаются одинаковые вопросы и варианты. Правильный и быстрый ответ получает больше очков — до 1000 за вопрос.|Invite friends: everyone gets the same questions and the same options. Correct and fast answers score more — up to 1000 points per question.",
  liveNew: "Yangi xona ochish|Открыть новую комнату|Open a new room", liveJoinT: "Kod bilan qo'shilish|Войти по коду|Join with a code", liveJoinSub: "Do'stingiz ochgan xonaning 6 xonali kodini kiriting.|Введите 6-значный код комнаты друга.|Enter the 6-digit code of a room your friend opened.",
  liveJoin: "Qo'shilish|Войти|Join", liveCode6: "Kod 6 ta raqamdan iborat.|Код состоит из 6 цифр.|The code has 6 digits.",
  liveS1: "Xona oching|Откройте комнату|Open a room", liveS1d: "Test turi, lektionlar, savollar soni va har savol vaqtini tanlaysiz.|Выберите тип теста, уроки, число вопросов и время на вопрос.|Choose the test type, lessons, number of questions and time per question.",
  liveS2: "Do'stlarni chaqiring|Пригласите друзей|Invite friends", liveS2d: "Onlayn foydalanuvchilar ro'yxatidan ＋ bilan taklif yuboring yoki kodni ulashing.|Отправьте приглашение кнопкой ＋ из списка онлайн или поделитесь кодом.|Send invites with ＋ from the online list, or share the code.",
  liveS3: "Bellashing!|Соревнуйтесь!|Compete!", liveS3d: "Darhol to'g'ri javob — 1000 ball, vaqt o'tgan sari kamayadi (oxirida 500). Noto'g'ri — 0.|Мгновенный верный ответ — 1000, со временем меньше (в конце 500). Неверный — 0.|Instant correct answer — 1000, falling as time passes (500 at the end). Wrong — 0.",
  liveLobby: "Lobbi|Лобби|Lobby", liveRoomOf: "{n} ochgan xona|Комната {n}|{n}'s room", liveStart: "Boshlash|Начать|Start", liveClose: "Xonani yopish|Закрыть комнату|Close room", liveLeave: "Chiqish|Выйти|Leave",
  liveCloseQ: "Xona hamma uchun yopilsinmi?|Закрыть комнату для всех?|Close the room for everyone?", liveCodeL: "Xona kodi|Код комнаты|Room code", liveCodeSub: "Shu kodni bilgan har kim xonaga qo'shila oladi.|Любой, кто знает код, может войти.|Anyone with this code can join the room.",
  liveSettings: "O'yin sozlamalari|Настройки игры|Game settings", liveOnlyHost: "Sozlamalarni faqat xonani ochgan odam o'zgartiradi.|Настройки меняет только создатель комнаты.|Only the room's host can change the settings.",
  liveType: "Test turi|Тип теста|Test type", liveTy_mix: "🎲 Aralash|🎲 Смешанный|🎲 Mixed", liveTy_vocab: "📚 Wortschatz|📚 Wortschatz|📚 Vocabulary", liveTy_grammar: "✍ Grammatik|✍ Grammatik|✍ Grammar", liveTy_lesen: "📖 Lesen|📖 Lesen|📖 Reading", liveTy_saetze: "💬 Gaplar|💬 Предложения|💬 Sentences", liveTy_artikel: "🎯 Der·Die·Das|🎯 Der·Die·Das|🎯 Der·Die·Das", liveTy_hoeren: "🎧 Hören|🎧 Hören|🎧 Listening", liveArtHint: "Artiklni tanlang|Выберите артикль|Pick the article", liveHrHint: "Tinglang va javob bering|Послушайте и ответьте|Listen and answer",
  liveUnits: "Lektionlar (Menschen)|Уроки (Menschen)|Lessons (Menschen)", liveLv: "Daraja|Уровень|Level", liveMulti: "bir nechtasini tanlash mumkin|можно выбрать несколько|you can pick several", liveN: "Savollar soni|Количество вопросов|Number of questions", liveTime: "Har savolga vaqt|Время на вопрос|Time per question",
  livePts: "Ball: darhol to'g'ri javob — 1000, oxirgi soniyada — 500, noto'g'ri — 0.|Очки: мгновенный верный ответ — 1000, в последнюю секунду — 500, неверный — 0.|Points: instant correct answer — 1000, at the last second — 500, wrong — 0.",
  livePlayers: "O'yinchilar|Игроки|Players", liveNeed2: "Boshlash uchun kamida 2 o'yinchi kerak — do'stlaringizni chaqiring.|Нужно минимум 2 игрока — пригласите друзей.|You need at least 2 players — invite your friends.",
  liveOnline: "Onlayn foydalanuvchilar|Пользователи онлайн|Online users", liveOnlineSub: "＋ ni bosing — taklif darhol yetib boradi.|Нажмите ＋ — приглашение придёт сразу.|Press ＋ — the invite arrives instantly.",
  liveNoOnline: "Hozir boshqa onlayn foydalanuvchi yo'q.|Сейчас других пользователей онлайн нет.|No other users online right now.", liveInvite: "Taklif qilish|Пригласить|Invite", liveSent: "yuborildi|отправлено|sent",
  liveSentTo: "{n} ga taklif yuborildi|Приглашение отправлено: {n}|Invite sent to {n}", liveInvited: "sizni jonli o'yinga taklif qildi|приглашает вас в живую битву|invited you to a live battle",
  liveAccept: "Qo'shilish|Принять|Join", liveDecline: "Rad etish|Отклонить|Decline", liveQs: "savol|вопр.|questions", liveSec: "soniya|сек|sec",
  liveQ: "Savol {i}/{n}|Вопрос {i}/{n}|Question {i}/{n}", liveGetReady: "Tayyorlaning!|Приготовьтесь!|Get ready!", liveSending: "Yuborilmoqda…|Отправка…|Sending…", liveGot: "✔ Javob qabul qilindi|✔ Ответ принят|✔ Answer received",
  liveWait: "Boshqalar kutilmoqda… ({a}/{n} javob berdi)|Ждём остальных… (ответили {a}/{n})|Waiting for others… ({a}/{n} answered)", liveNoAns: "Vaqt tugadi — javob berilmadi|Время вышло — ответа нет|Time's up — no answer",
  liveTop: "Hozirgi natijalar|Текущие результаты|Current scores", liveDone: "O'yin tugadi!|Игра окончена!|Game over!", livePlace: "Sizning o'rningiz: {n} / {m}|Ваше место: {n} / {m}|Your place: {n} / {m}",
  liveAgain: "Yana o'ynash|Ещё раз|Play again", liveWaitHost: "Xona egasi yangi o'yin boshlashi mumkin.|Создатель комнаты может начать новую игру.|The host can start a new game.",
  liveClosed: "Xona yopilgan.|Комната закрыта.|This room is closed.", liveChat: "Xona chati|Чат комнаты|Room chat", liveChatEmpty: "Hali xabar yo'q — birinchi bo'lib yozing!|Сообщений пока нет — напишите первым!|No messages yet — be the first!",
  liveNoQ: "Tanlangan lektionlarda savol topilmadi. Boshqa lektion yoki turni tanlang.|В выбранных уроках нет вопросов. Выберите другие.|No questions found for these lessons. Pick other lessons or another type.",
  findTr: "Tarjimasini toping|Найдите перевод|Find the translation",
  e_noLive: "Jonli o'yin hali yoqilmagan (live.sql ishga tushirilmagan).|Живая битва ещё не включена (не запущен live.sql).|Live battle is not enabled yet (live.sql not run).",
  e_live_no_room: "Bunday faol xona topilmadi.|Активная комната не найдена.|No active room with this code.", e_live_started: "O'yin allaqachon boshlangan.|Игра уже началась.|The game has already started.",
  e_live_full: "Xona to'la (30 o'yinchi).|Комната заполнена (30 игроков).|The room is full (30 players).", e_live_not_host: "Buni faqat xona egasi qila oladi.|Это может только создатель комнаты.|Only the host can do this.",
  e_live_need2: "Kamida 2 o'yinchi kerak.|Нужно минимум 2 игрока.|At least 2 players are needed.", e_live_too_late: "Vaqt tugadi.|Время вышло.|Time's up.", e_live_answered: "Javob allaqachon berilgan.|Ответ уже дан.|Already answered.",
  e_live_not_in_room: "Siz bu xonada emassiz.|Вы не в этой комнате.|You're not in this room.", e_live_bad_questions: "Savollarni tuzishda xato.|Ошибка в вопросах.|Question error.",
  lesen: "O'qish|Чтение|Reading", lesenSub: "{b} · {n} ta matn, lug'at va mashqlar|{b} · текстов: {n}, слова и упражнения|{b} · {n} texts, words and exercises",
  lLessonsSub: "Lektionni tanlang: avval matnni o'qing, keyin lug'atni o'rganing va mashq qiling.|Выберите урок: сначала прочитайте текст, затем выучите слова и выполните упражнения.|Pick a lesson: read the text first, then learn the words and practise.",
  wordsN: "so'z|слов|words", lText: "Matn|Текст|Text", lListen: "Tinglash|Слушать|Listen", lTapHint: "Belgilangan so'zni bosing — tarjimasi chiqadi.|Нажмите на выделенное слово — появится перевод.|Tap a highlighted word to see its translation.",
  lWords: "Lug'at|Словарь|Words", lPractice: "Lug'atni mashq qilish|Тренировка слов|Practise the words", lPracticeSub: "Shu matndagi so'zlar bo'yicha test. Natija saqlanadi.|Тест по словам этого текста. Результат сохраняется.|A test on the words from this text. Your result is saved.",
  lCloze: "Matndagi bo'shliqlar|Пропуски в тексте|Gaps in the text", lClozeSub: "Gapdagi bo'sh joyga mos so'zni tanlang.|Выберите слово, которое подходит в пропуск.|Choose the word that fits the gap.",
  soonSub: "Tez orada qo'shiladi|Скоро появится|Coming soon",
  stkDays: "kunlik seriya|дней подряд|day streak", stkToday: "Bugun: {m}/5 daq|Сегодня: {m}/5 мин|Today: {m}/5 min", stkDone: "Bugungi kun hisoblandi ✔|Сегодня засчитано ✔|Today counts ✔",
  stkHint: "Seriyani davom ettirish uchun har kuni saytda kamida 5 daqiqa bo'ling.|Чтобы серия продолжалась, проводите на сайте не меньше 5 минут в день.|Spend at least 5 minutes on the site every day to keep your streak.",
  stkWeek: "Haftalik seriya|Недель подряд|Week streak", stkMonth: "Oylik seriya|Месяцев подряд|Month streak", stkBest: "Eng uzun seriya|Лучшая серия|Best streak",
  stkWk: "hafta|нед.|wk", stkMo: "oy|мес.|mo", stkD: "kun|дн.|d", stkRule: "hafta: 3+ faol kun · oy: 10+ faol kun|неделя: 3+ активных дня · месяц: 10+ активных дней|week: 3+ active days · month: 10+ active days",
  wdays: "Du,Se,Ch,Pa,Ju,Sh,Ya|Пн,Вт,Ср,Чт,Пт,Сб,Вс|Mo,Tu,We,Th,Fr,Sa,Su",
  creating: "Akkaunt ochilmoqda…|Создаём аккаунт…|Creating your account…", signingIn: "Kirilmoqda…|Входим…|Signing in…",
  slowNet: "Internet sekinroq. Iltimos, sahifani yopmang, kuting…|Интернет медленный. Пожалуйста, не закрывайте страницу…|Slow connection. Please keep this page open…",
  durHMs: "{h} s {m} daq|{h}ч {m}м|{h}h {m}m", durMs: "{m} daq|{m} мин|{m} min",
  titles: "Titullar|Титулы|Titles",
  // tarjimon
  trT: "Tarjimon|Переводчик|Translator", trPh: "Matn yoki so'z yozing…|Введите текст или слово…|Type a word or text…", trGo: "Tarjima qilish|Перевести|Translate",
  trSwap: "Yo'nalishni almashtirish|Поменять направление|Swap direction", trDict: "Lug'atimizdan|Из нашего словаря|From our word list", trNet: "Onlayn tarjima|Онлайн-перевод|Online translation",
  trErr: "Onlayn tarjima hozir ishlamadi. Internetni tekshiring yoki Google Translate'da oching.|Онлайн-перевод сейчас недоступен. Проверьте интернет или откройте Google Translate.|Online translation failed. Check your connection or open Google Translate.",
  trOpen: "Google Translate'da ochish|Открыть в Google Translate|Open in Google Translate", trNone: "Lug'atda topilmadi.|В словаре не найдено.|Not in our word list.",
  trListen: "Tinglash|Прослушать|Listen", trCopy: "Nusxa olish|Копировать|Copy", trCopied: "Nusxa olindi ✔|Скопировано ✔|Copied ✔", trClose: "Yopish|Закрыть|Close", trClear: "Tozalash|Очистить|Clear",
  // xatolik haqida xabar
  rpLink: "🐞 Xatolik topdingizmi? Xabar bering|🐞 Нашли ошибку? Сообщите нам|🐞 Found a bug? Let us know", rpMenu: "Xatolik haqida xabar|Сообщить об ошибке|Report a bug",
  rpT: "Xatolik haqida xabar berish|Сообщить об ошибке|Report a bug",
  rpS1: "Xatolik ko'ringan joyni <b>skrinshot</b> qiling.|Сделайте <b>скриншот</b> места, где видна ошибка.|Take a <b>screenshot</b> of where the bug appears.",
  rpS2: "Pastdagi tugmani bosing: Telegram ochiladi, xabar matni tayyor turadi.|Нажмите кнопку ниже: откроется Telegram с готовым текстом.|Tap the button below: Telegram opens with the message ready.",
  rpS3: "Skrinshotni biriktiring va nima bo'lganini qisqa yozib, yuboring.|Прикрепите скриншот, коротко опишите, что случилось, и отправьте.|Attach the screenshot, describe what happened and send.",
  rpBtn: "Telegram'da yuborish|Отправить в Telegram|Send via Telegram", rpNone: "Telegram manzili hali qo'yilmagan.|Адрес Telegram ещё не указан.|No Telegram contact has been set yet.",
  rpOr: "Yoki sayt ichida adminga yozing:|Или напишите админу на сайте:|Or message the admin on the site:", rpMsg: "Bu sahifa|Эта страница|This page",
  rpText: "Salom! diePerspektive saytida xatolik topdim.|Здравствуйте! Нашёл ошибку на сайте diePerspektive.|Hi! I found a bug on diePerspektive.", rpDesc: "Nima bo'ldi:|Что случилось:|What happened:",
  // xabarlar
  msgs: "Xabarlar|Сообщения|Messages", msgSupport: "Adminga yozish|Написать админу|Message the admin", msgSupportSub: "Savol, taklif yoki muammo bo'lsa|Вопрос, предложение или проблема|Questions, ideas or problems",
  msgNew: "Yangi suhbat|Новый диалог|New conversation", msgTo: "Kimga (login)|Кому (логин)|To (username)", msgOpen: "Ochish|Открыть|Open",
  msgPh: "Xabar yozing…|Напишите сообщение…|Write a message…", msgSend: "Yuborish|Отправить|Send", msgNone: "Hali xabarlar yo'q.|Сообщений пока нет.|No messages yet.",
  msgEmptyThread: "Suhbatni boshlang — birinchi xabarni yozing.|Начните диалог — напишите первое сообщение.|Start the conversation — write the first message.",
  msgPriv: "🔒 Xavfsizlik uchun barcha xabarlarni sayt administratori ko'ra oladi. Parol va shaxsiy ma'lumotlarni yubormang.|🔒 В целях безопасности администратор сайта может видеть все сообщения. Не отправляйте пароли и личные данные.|🔒 For safety, the site admin can see all messages. Don't send passwords or personal data.",
  msgYou: "Siz|Вы|You", msgAdmin: "Administrator|Администратор|Admin", msgWrite: "✉ Xabar yozish|✉ Написать|✉ Message", msgRead: "o'qildi|прочитано|seen",
  msgEnter: "Enter — yuborish, Shift+Enter — yangi qator|Enter — отправить, Shift+Enter — новая строка|Enter to send, Shift+Enter for a new line",
  e_msg_rate: "Juda tez yozyapsiz. Bir daqiqadan keyin urinib ko'ring.|Слишком часто. Попробуйте через минуту.|Too fast. Try again in a minute.",
  e_msg_long: "Xabar juda uzun (2000 belgigacha).|Сообщение слишком длинное (до 2000 символов).|Message is too long (up to 2000 characters).",
  e_msg_self: "O'zingizga yozib bo'lmaydi.|Нельзя писать самому себе.|You can't message yourself.", e_user_not_found: "Bunday foydalanuvchi topilmadi.|Пользователь не найден.|User not found.",
  e_noSql: "Xabarlar hali yoqilmagan (messages.sql ishga tushirilmagan).|Сообщения ещё не включены (не запущен messages.sql).|Messages are not enabled yet (messages.sql not run).",
  // --- yangi reyting / ball ---
  lbArena: "Arena|Arena|Arena", lbPAll: "Hammasi|Всё время|All time", lbPWeek: "Hafta|Неделя|Week", lbPMonth: "Oy|Месяц|Month",
  lbSAll: "Hamma|Все|Everyone", lbSFr: "👥 Do'stlar|👥 Друзья|👥 Friends",
  cPts: "Ball|Очки|Points", cAcc: "Aniqlik|Точность|Accuracy", cMast: "O'zlashtirilgan|Выучено|Mastered", cGames: "O'yinlar|Игры|Games", cWins: "G'alaba|Победы|Wins",
  lbSubAll: "Ball har bir to'g'ri javob uchun beriladi: yozma javob, nemischani topish, qiyinroq bo'lim, keyingi darslar va yangi so'zlar ko'proq ball olib keladi.|Очки начисляются за каждый верный ответ: письменный ответ, перевод на немецкий, сложный раздел, дальние уроки и новые слова дают больше.|Points come from every correct answer: typed answers, translating into German, harder sections, later lessons and new words earn more.",
  lbSubArena: "Arena: o'yindagi ochko ÷ 100 (savolga 10 ballgacha) + g'olibga 20 ball.|Arena: очки в игре ÷ 100 (до 10 за вопрос) + 20 победителю.|Arena: game score ÷ 100 (up to 10 per question) + 20 for the winner.",
  lbMeRow: "Siz|Вы|You", lbNotIn: "Siz bu ro'yxatda hali yo'qsiz — test ishlab, reytingga kiring!|Вас пока нет в списке — пройдите тест и попадите в рейтинг!|You're not on this list yet — take a test to get in!",
  lbFrEmpty: "Do'stlaringiz hali yo'q yoki bu davrda hech kim test ishlamagan.|Друзей пока нет или за этот период никто не проходил тесты.|No friends yet, or nobody took a test in this period.",
  lbGold: "Oltin nom — o'tgan haftaning 1-o'rni|Золотое имя — 1-е место прошлой недели|Golden name — last week's #1",
  lbHow: "ℹ Ball qanday hisoblanadi?|ℹ Как считаются очки?|ℹ How are points counted?",
  lbHowTxt: "<ul><li>Faqat <b>to'g'ri javob</b> ball beradi, asosiy ball — 10. Uzun test = ko'proq ball.</li><li>✍ Yozib javob berish <b>×1.6</b>, variantli ×1.0.</li><li>🇩🇪 Nemischa so'zni topish (uz→de) <b>×1.3</b>.</li><li>Bo'lim: Wortschatz ×1.0 · Lesen ×1.15 · Grammatik <b>×1.3</b>.</li><li>Har keyingi dars +3% (L1 ×1.00 … L24 ×1.69).</li><li>🆕 Yangi so'z ×1.0, keyingi takrorlar ×0.8 → ×0.6 → ×0.4. 3+ kundan keyin takrorlasangiz kamida ×0.7.</li><li>Bitta so'z bir kunda ko'pi bilan 3 marta ball beradi.</li><li>🎯 Aniqlik ≥90% → +20% bonus, 50% dan past → ×0.5.</li><li>🎮 Arena: ochko ÷ 100 + g'olibga 20.</li><li>🥇 Top-3 stiker oladi, o'tgan haftaning 1-o'rni — 👑 oltin nom.</li></ul>|<ul><li>Очки дают только <b>верные ответы</b>, база — 10. Длиннее тест = больше очков.</li><li>✍ Письменный ответ <b>×1.6</b>, выбор ×1.0.</li><li>🇩🇪 Найти немецкое слово (ru→de) <b>×1.3</b>.</li><li>Раздел: Wortschatz ×1.0 · Lesen ×1.15 · Grammatik <b>×1.3</b>.</li><li>Каждый следующий урок +3% (L1 ×1.00 … L24 ×1.69).</li><li>🆕 Новое слово ×1.0, повторы ×0.8 → ×0.6 → ×0.4. Повтор через 3+ дня — минимум ×0.7.</li><li>Одно слово даёт очки не более 3 раз в день.</li><li>🎯 Точность ≥90% → +20%, ниже 50% → ×0.5.</li><li>🎮 Arena: очки ÷ 100 + 20 победителю.</li><li>🥇 Топ-3 получают стикер, 1-е место прошлой недели — 👑 золотое имя.</li></ul>|<ul><li>Only <b>correct answers</b> score, base 10. Longer test = more points.</li><li>✍ Typed answer <b>×1.6</b>, multiple choice ×1.0.</li><li>🇩🇪 Finding the German word (en→de) <b>×1.3</b>.</li><li>Section: Wortschatz ×1.0 · Lesen ×1.15 · Grammatik <b>×1.3</b>.</li><li>Each later lesson +3% (L1 ×1.00 … L24 ×1.69).</li><li>🆕 New word ×1.0, repeats ×0.8 → ×0.6 → ×0.4. Reviewing after 3+ days gives at least ×0.7.</li><li>One word scores at most 3 times a day.</li><li>🎯 Accuracy ≥90% → +20% bonus, below 50% → ×0.5.</li><li>🎮 Arena: score ÷ 100 + 20 for the winner.</li><li>🥇 Top 3 get a sticker, last week's #1 gets a 👑 golden name.</li></ul>",
  ptsPlus: "+{n} ball|+{n} очк.|+{n} pts",
  // --- do'stlar ---
  fr: "Do'stlar|Друзья|Friends", frSub: "Do'st toping, so'rov yuboring va yozishing|Находите друзей, отправляйте заявки и общайтесь|Find friends, send requests and chat",
  frSearch: "Login yozing…|Введите логин…|Type a username…", frChats: "Chatlar|Чаты|Chats", frNoChats: "Hali chat yo'q|Чатов пока нет|No chats yet", frAllChats: "Barcha xabarlar →|Все сообщения →|All messages →",
  frMine: "Do'stlarim|Мои друзья|My friends", frNone: "Hali do'st yo'q — pastdan qidiring va qo'shing!|Друзей пока нет — найдите и добавьте ниже!|No friends yet — find and add some below!",
  frReqs: "Sizga so'rov yuborganlar|Вам отправили заявку|Sent you a request", frAll: "Barcha foydalanuvchilar|Все пользователи|All users",
  frAdd: "➕ Do'st qo'shish|➕ В друзья|➕ Add friend", frSent: "⏳ Yuborildi|⏳ Отправлено|⏳ Sent", frIs: "✓ Do'st|✓ Друг|✓ Friend", frAccept: "✓ Qabul qilish|✓ Принять|✓ Accept", frDecline: "Rad etish|Отклонить|Decline",
  frRemoveQ: "{u} do'stlar ro'yxatidan olib tashlansinmi?|Удалить {u} из друзей?|Remove {u} from your friends?", frCancelQ: "{u} ga yuborilgan so'rov bekor qilinsinmi?|Отменить заявку для {u}?|Cancel your request to {u}?",
  frMsg: "✉ Xabar|✉ Написать|✉ Message", frNoRes: "Hech kim topilmadi.|Никого не найдено.|Nobody found.", frMore: "Yana ko'rsatish|Показать ещё|Show more",
  e_friend_self: "O'zingizni do'st qila olmaysiz.|Нельзя добавить себя.|You can't add yourself.", e_friend_rate: "Bugun juda ko'p so'rov yubordingiz.|Слишком много заявок за сегодня.|Too many requests today.",
  // --- profil ---
  playInvite: "🎮 O'yinga chaqirish|🎮 Позвать в игру|🎮 Invite to a game", pTests: "test ishlangan|тестов пройдено|tests taken", pMast: "so'z o'zlashtirilgan|слов выучено|words mastered",
  pAcc: "aniqlik|точность|accuracy", pWins: "g'alaba / o'yin|победы / игры|wins / games", pSecs: "Bo'limlar bo'yicha|По разделам|By section",
  nTestsS: "{n} ta test|{n} тест(ов)|{n} tests", nGames: "{n} ta o'yin|{n} игр|{n} games", nWins: "{n} g'alaba|{n} побед|{n} wins",
  pSettings: "⚙ Sozlamalar|⚙ Настройки|⚙ Settings", pMore: "⚙ Batafsil|⚙ Подробнее|⚙ Details", streakSm: "🔥 {n} kun seriya|🔥 серия {n} дн.|🔥 {n}-day streak",
  ubLegend: "Och rang — kamida 1 marta to'g'ri topilgan, to'q rang — mustahkam (2+ marta). Raqam: topilgan / jami.|Светлый — угадано хотя бы раз, тёмный — закреплено (2+ раза). Число: угадано / всего.|Light — answered correctly at least once, dark — mastered (2+ times). Number: answered / total.",
  // --- Telegram ---
  tgCard: "✈ Telegram bot|✈ Telegram-бот|✈ Telegram bot",
  tgCardTxt: "Akkauntingizni botga ulang: yangi xabarlar, do'stlik so'rovlari va kunlik eslatma Telegram'ga keladi. Parolni unutsangiz, bot kodni darhol yuboradi.|Подключите аккаунт к боту: новые сообщения, заявки в друзья и ежедневное напоминание будут приходить в Telegram. Если забудете пароль, бот сразу пришлёт код.|Connect your account to the bot: new messages, friend requests and a daily reminder arrive in Telegram. If you forget your password, the bot sends a code right away.",
  tgLinkBtn: "✈ Telegram'ni ulash|✈ Подключить Telegram|✈ Connect Telegram", tgLinked: "✅ Ulangan: <b>{u}</b>|✅ Подключено: <b>{u}</b>|✅ Connected: <b>{u}</b>", tgUnlink: "Uzish|Отключить|Disconnect",
  tgNotif: "Bildirishnomalar (xabar, do'stlik, kunlik eslatma 20:00)|Уведомления (сообщения, друзья, напоминание в 20:00)|Notifications (messages, friends, 20:00 reminder)",
  tgWait: "Telegram'da «Start» ni bosing — bu sahifa o'zi yangilanadi.|Нажмите «Start» в Telegram — страница обновится сама.|Press “Start” in Telegram — this page updates itself.",
  tgUnlinkQ: "Telegram uzilsinmi? Bildirishnomalar kelmaydi va parolni avtomatik tiklab bo'lmaydi.|Отключить Telegram? Уведомления перестанут приходить, а пароль нельзя будет восстановить автоматически.|Disconnect Telegram? Notifications stop and password reset will need admin approval.",
  // --- parolni tiklash ---
  forgotBot: "✈ Botni ochish|✈ Открыть бота|✈ Open the bot", forgotCode: "🔑 Kodni kiritish|🔑 Ввести код|🔑 Enter the code",
  rsTitle: "🔐 Parolni tiklash|🔐 Восстановление пароля|🔐 Reset password",
  rsSteps: "<ol><li>Botni oching va <b>/parol</b> deb yozing, keyin loginingizni yuboring.</li><li>Telegram akkauntingiz shu loginga ulangan bo'lsa, kod <b>darhol</b> keladi. Ulanmagan bo'lsa — admin tasdiqlagach keladi.</li><li>Kodni va yangi parolni pastga kiriting. Natijalaringiz saqlanib qoladi.</li></ol>|<ol><li>Откройте бота, напишите <b>/parol</b> и отправьте свой логин.</li><li>Если ваш Telegram подключён к этому логину, код придёт <b>сразу</b>. Если нет — после подтверждения админом.</li><li>Введите код и новый пароль ниже. Ваши результаты сохранятся.</li></ol>|<ol><li>Open the bot, type <b>/parol</b> and send your username.</li><li>If your Telegram is connected to this username, the code arrives <b>instantly</b>. Otherwise it comes after the admin approves.</li><li>Enter the code and a new password below. Your results are kept.</li></ol>",
  rsCode: "Botdan kelgan kod|Код из бота|Code from the bot", rsBtn: "Parolni yangilash|Обновить пароль|Update password",
  rsDone: "Parol yangilandi! Endi yangi parol bilan kiring.|Пароль обновлён! Войдите с новым паролем.|Password updated! Sign in with your new password.",
  rsBad: "Login yoki kod noto'g'ri.|Неверный логин или код.|Wrong username or code.", rsExp: "Kod eskirgan yoki ko'p marta noto'g'ri kiritilgan. Botga /parol ni qayta yuboring.|Код устарел или введён неверно слишком много раз. Отправьте /parol боту ещё раз.|The code expired or was entered wrong too many times. Send /parol to the bot again.",
  // --- artikl ---
  trInfo: "So'z haqida|О слове|About the word", trSyn: "Sinonimlar|Синонимы|Synonyms", artPl: "Ko'plik|Мн. число|Plural",
  artPlSame: "birlik bilan bir xil, umlaut bo'lishi mumkin|как ед. ч., возможен умлаут|same as singular, may take an umlaut", artPlOnly: "faqat ko'plikda ishlatiladi|только во мн. числе|plural only", artSgOnly: "ko'plik shakli yo'q|нет мн. числа|no plural",
  artNotNoun: "bu ot emas — artikli yo'q|это не существительное — артикля нет|not a noun — no article", artNoInfo: "Bu so'z topilmadi. Imloni tekshiring (masalan: Tisch, Lampe).|Слово не найдено. Проверьте написание (например: Tisch, Lampe).|Word not found. Check the spelling (e.g. Tisch, Lampe).",
  artFindSub: "Nemischa otni yozing — artikli, ko'plik shakli va sinonimlari chiqadi.|Введите немецкое существительное — покажу артикль, мн. число и синонимы.|Type a German noun — you'll get its article, plural and synonyms.",
  artFindPh: "masalan: Tisch|например: Tisch|e.g. Tisch",
  artT: "Der · Die · Das|Der · Die · Das|Der · Die · Das", artGame: "Artikl o'yini|Игра с артиклями|Article game", artCardSub: "Artiklni tez toping: blits, 3 jon yoki oddiy rejim|Угадайте артикль: блиц, 3 жизни или спокойный режим|Guess the article: blitz, 3 lives or calm mode",
  artSubL: "So'z chiqadi — uning artiklini tanlang. Klaviaturada 1 · 2 · 3 tugmalari ham ishlaydi.|Появится слово — выберите артикль. Работают и клавиши 1 · 2 · 3.|A noun appears — pick its article. Keys 1 · 2 · 3 work too.",
  artM: "erkak rodi|мужской род|masculine", artF: "ayol rodi|женский род|feminine", artN: "o'rta rod|средний род|neuter",
  artLv: "Daraja|Уровень|Level", artMode: "Rejim|Режим|Mode", artBlitz: "Blits|Блиц|Blitz", artBlitzD: "60 soniyada iloji boricha ko'p|Как можно больше за 60 секунд|As many as you can in 60 seconds",
  artLives: "3 jon|3 жизни|3 lives", artLivesD: "3 ta xatogacha davom etadi|До 3 ошибок|Until 3 mistakes", artCalm: "Oddiy|Спокойный|Calm", artCalmD: "20 ta so'z, vaqt yo'q|20 слов, без времени|20 nouns, no timer",
  artShowTr: "Tarjimasini ko'rsatish|Показывать перевод|Show translation", artN2: "{n} ta ot|{n} существительных|{n} nouns", artBest: "Rekord|Рекорд|Best", artStop: "Tugatish|Закончить|Finish",
  lbArt: "Der·Die·Das|Der·Die·Das|Der·Die·Das", lbSaetze: "Gaplar|Предложения|Sentences", lbHoeren: "Hören|Hören|Hören",
  // --- Gaplar ---
  szT: "Gaplar|Предложения|Sentences", szNopt: "Variantlar soni|Количество вариантов|Number of options", szNq: "Savollar soni|Количество вопросов|Number of questions", szCard: "{n} ta gap · tarjima, tartiblash, bo'sh joy|{n} предложений · перевод, порядок слов, пропуски|{n} sentences · translate, word order, gaps",
  szSub2: "Darslar bo'yicha gaplar: tarjima qiling, so'zlarni tartiblang, bo'sh joyni to'ldiring.|Предложения по урокам: переводите, расставляйте слова, заполняйте пропуски.|Sentences by lesson: translate, put words in order, fill the gaps.",
  pMast2: "o'zlashtirilgan|выучено|mastered", szMistN: "{n} ta gapda adashgansiz|Ошибки в {n} предложениях|You got {n} sentences wrong",
  szTopics: "Mavzular|Темы|Topics", szClear: "Tozalash|Очистить|Clear", szTypes: "Topshiriq turlari|Типы заданий|Task types", szTypesM: "(bir nechtasini tanlash mumkin)|(можно выбрать несколько)|(choose several)",
  szTde: "Tarjima → nemischa|Перевод → немецкий|Translation → German", szTdeD: "Nemischa gapni variantlardan tanlang|Выберите немецкое предложение|Pick the German sentence",
  szFde: "Nemischa → tarjima|Немецкий → перевод|German → translation", szFdeD: "Ma'nosini variantlardan tanlang|Выберите перевод|Pick the meaning",
  szOrd: "So'zlarni tartiblash|Порядок слов|Word order", szOrdD: "Tayyor so'zlardan to'g'ri gap tuzing|Составьте предложение из слов|Build the sentence from the words",
  szGap: "Bo'sh joyni to'ldirish|Заполните пропуск|Fill the gap", szGapD: "Tushib qolgan so'zni toping|Найдите пропущенное слово|Find the missing word",
  szWr: "Yozib tarjima qilish|Письменный перевод|Write the translation", szWrD: "Gapni klaviaturada nemischaga tarjima qiling|Напишите перевод на немецком|Type the sentence in German",
  szSum: "{u} ta mavzu · {n} ta gap|{u} тем · {n} предложений|{u} topics · {n} sentences",
  szQtde: "Nemischa tarjimasini toping|Найдите перевод на немецкий|Find the German translation", szQfde: "Bu gapning ma'nosi qaysi?|Что означает это предложение?|What does this sentence mean?",
  szQord: "So'zlardan to'g'ri gap tuzing|Составьте правильное предложение|Build the correct sentence", szQgap: "Bo'sh joyga mos so'zni qo'ying|Вставьте подходящее слово|Put the right word in the gap",
  szQwr: "Nemischaga tarjima qiling|Переведите на немецкий|Translate into German", szOrdPh: "So'zlarni to'g'ri tartibda bosing…|Нажимайте слова в правильном порядке…|Tap the words in the right order…",
  szWrPh: "Nemischa yozing…|Пишите по-немецки…|Write in German…", szAuto: "To'g'ri bo'lsa avtomatik o'tish|Автопереход при правильном ответе|Auto-advance when correct",
  szFinish: "Yakunlash|Завершить|Finish", szWrong: "To'g'ri javob:|Правильный ответ:|Correct answer:", szMine: "✓ Mening javobim ham to'g'ri|✓ Мой ответ тоже верный|✓ My answer was also right", szMineOk: "Qabul qilindi|Принято|Accepted",
  // --- Hören ---
  hrT: "Tinglash|Аудирование|Listening", hrCard: "{n} ta audio · 3 qiyinlik darajasi|{n} аудио · 3 уровня сложности|{n} audios · 3 difficulty levels",
  hrSub: "Audio topshiriqlar: osondan qiyinga — sekin bitta gapdan tabiiy tezlikdagi dialoggacha.|Аудиозадания: от медленной фразы до диалога в естественном темпе.|Audio tasks from easy to hard — from one slow sentence to a natural-speed dialogue.",
  hrMistN: "{n} ta audioda adashgansiz|Ошибки в {n} аудио|You got {n} audios wrong", hrDiff: "Qiyinlik darajasi|Уровень сложности|Difficulty",
  hrD1: "Oson|Легко|Easy", hrD1s: "Sekin, bitta gap · cheksiz tinglash|Медленно, одна фраза · без ограничений|Slow, one sentence · unlimited plays",
  hrD2: "O'rta|Средне|Medium", hrD2s: "Odatiy tezlik, qisqa dialog · 3 marta|Обычный темп, короткий диалог · 3 раза|Normal speed, short dialogue · 3 plays",
  hrD3: "Qiyin|Сложно|Hard", hrD3s: "Tabiiy tezlik, uzun dialog · 2 marta|Естественный темп, длинный диалог · 2 раза|Natural speed, long dialogue · 2 plays",
  hrMc: "A / B / C / D|A / B / C / D|A / B / C / D", hrMcS: "Eshitganingizga mos javobni tanlang|Выберите ответ по услышанному|Pick the answer that matches",
  hrFill: "So'z to'ldirish|Вставьте слово|Fill in the word", hrFillS: "Eshitgan so'zingizni yozing|Напишите услышанное слово|Type the word you hear",
  hrCnt: "Audiolar soni|Количество аудио|Number of audios", hrPhones: "Quloqchin bilan ishlang. Audio savol ochilganda o'zi boshlanadi.|Используйте наушники. Аудио запускается автоматически.|Use headphones. The audio starts automatically.",
  hrPhonesS: "Quloqchin bilan ishlang|Используйте наушники|Use headphones", hrSel: "Tanlangan audiolar: {n}|Выбрано аудио: {n}|Selected audios: {n}",
  hrLeft: "Yana {n} marta tinglash mumkin|Можно прослушать ещё {n} раз(а)|{n} plays left", hrNoLeft: "Tinglash imkoniyati tugadi|Прослушивания закончились|No plays left", hrUnl: "Cheksiz tinglash mumkin|Можно слушать без ограничений|Unlimited plays",
  hrFillQ: "Eshitgan so'zingizni yozing:|Напишите услышанное слово:|Type the word you hear:", hrScript: "Audio matni|Текст аудио|Transcript",
  hrAudioErr: "Audio yuklanmadi. Internetni tekshiring.|Аудио не загрузилось. Проверьте интернет.|The audio didn't load. Check your connection.",
  // --- kunlik vazifalar ---
  repBtn: "Xato bormi?|Есть ошибка?|Something wrong?", repT: "Savolda xato bormi?|Ошибка в вопросе?|Report a problem",
  rep_tr: "Tarjima xato|Неверный перевод|Wrong translation", rep_two: "Ikkita to'g'ri javob bor|Два правильных ответа|Two correct answers", rep_audio: "Audio xato|Ошибка в аудио|Audio problem", rep_other: "Boshqa|Другое|Other",
  repPh: "Izoh (ixtiyoriy): to'g'risi qanday bo'lishi kerak?|Комментарий (необязательно): как правильно?|Comment (optional): what should it be?", repSend: "Yuborish|Отправить|Send",
  repThx: "Rahmat! Admin tekshirib chiqadi.|Спасибо! Админ проверит.|Thanks! An admin will check it.", e_report_rate: "Bugun juda ko'p xabar yubordingiz.|Сегодня слишком много сообщений.|Too many reports today.",
  artWrongA: "So'z to'g'ri, lekin artikl xato:|Слово верное, но артикль неверный:|The word is right, but the article is wrong:", artMissA: "So'z to'g'ri, artiklni ham yozing:|Слово верное, допишите артикль:|The word is right, add the article:",
  instT: "Ilovani o'rnatish|Установить приложение|Install the app", instSub: "Bosh ekrandan bir bosishda oching, audio internetsiz ham ishlaydi|Открывайте с главного экрана, аудио работает без интернета|Open from your home screen; audio works offline",
  instBtn: "O'rnatish|Установить|Install", instIos: "Safari'da pastdagi <b>Ulashish</b> (□↑) tugmasini bosing va <b>«Bosh ekranga qo'shish»</b> ni tanlang.|В Safari нажмите <b>Поделиться</b> (□↑) внизу и выберите <b>«На экран „Домой“»</b>.|In Safari, tap <b>Share</b> (□↑) and choose <b>“Add to Home Screen”</b>.",
  gRef: "Bu darsning grammatikasi {r} bilan bir xil — qoida va mashqlar umumiy.|Грамматика этого урока совпадает с {r} — правила и упражнения общие.|This lesson's grammar matches {r} — the rules and exercises are shared.",
  exT: "Imtihonga tayyorgarlik|Подготовка к экзамену|Exam preparation", exCard: "Universitet yakuniy nazorati: {n} ta variant, 60 daqiqa, AI Schreiben'ni tekshiradi|Итоговый контроль в университете: {n} вариантов, 60 минут, AI проверяет Schreiben|University final exam: {n} versions, 60 minutes, AI checks your Schreiben",
  exSub: "Universitet yakuniy nazorati shaklida: test, Lesen va Schreiben — 60 daqiqa.|В формате итогового контроля: тест, Lesen и Schreiben — 60 минут.|In the format of the final exam: test, Lesen and Schreiben — 60 minutes.",
  exTabV: "Variantlar|Варианты|Versions", exTabW: "Yozma ishlarim|Мои письменные работы|My writing", exBase: "Variantlar|Варианты|Versions",
  exMix: "Mix variantlar|Микс-варианты|Mixed versions", exMixSub: "Yangi savollar va avvalgi variantlardan 40% savol — takrorlash uchun.|Новые вопросы и 40% вопросов из прежних вариантов — для повторения.|New questions plus 40% from earlier versions — for review.",
  exRulesT: "Imtihon qoidalari|Правила экзамена|Exam rules", exR1: "⏱ 60 daqiqa. Vaqt tugasa, imtihon avtomatik yakunlanadi.|⏱ 60 минут. Когда время выйдет, экзамен завершится автоматически.|⏱ 60 minutes. When time runs out, the exam ends automatically.",
  exR2: "📝 20 ta savol (grammatika + Lesen), har biri 1 ball. Lesen'da ball kataklarga bo'linadi.|📝 20 вопросов (грамматика + Lesen), каждый 1 балл. В Lesen балл делится между пропусками.|📝 20 questions (grammar + Lesen), 1 point each. In Lesen the point is split between the gaps.",
  exR3: "✍ Schreiben — 20 ball: kamida 50 so'z (ideal 50–60). AI grammatika, gap tuzilishi va so'z boyligini baholaydi.|✍ Schreiben — 20 баллов: минимум 50 слов (лучше 50–60). AI оценивает грамматику, структуру предложений и лексику.|✍ Schreiben — 20 points: at least 50 words (ideally 50–60). AI grades grammar, sentence structure and vocabulary.",
  exR4: "🤖 AI tekshiruvi 24 soatda 5 marta. Javoblar har bosishda saqlanadi — sahifa yopilsa ham davom ettirasiz.|🤖 Проверка AI — 5 раз за 24 часа. Ответы сохраняются сразу — можно продолжить, даже если закрыть страницу.|🤖 AI checks: 5 per 24 hours. Answers are saved as you go — you can continue even after closing the page.",
  exBest: "Eng yaxshi: {s}/20 · {n} marta|Лучший: {s}/20 · {n} раз|Best: {s}/20 · {n} tries", exRunning: "{v} ishlanmoqda|Идёт {v}|{v} in progress", exLeftT: "Qolgan vaqt: ~{m} daqiqa|Осталось: ~{m} мин|Time left: ~{m} min",
  exCont: "Davom ettirish|Продолжить|Continue", exStart: "Imtihonni boshlash|Начать экзамен|Start the exam", exPast: "Oldingi urinishlar|Прошлые попытки|Previous attempts",
  exDrop: "{v} hali tugamagan. Uni bekor qilib, yangisini boshlaysizmi?|{v} ещё не завершён. Отменить его и начать новый?|{v} is not finished. Discard it and start a new one?",
  exQ: "Savol|Вопрос|Question", exSaved: "Javob saqlandi|Ответ сохранён|Answer saved", exNoAns: "Javob berilmagan|Нет ответа|Not answered", exPt1: "1 ball|1 балл|1 point", exPt20: "20 ball|20 баллов|20 points",
  exPrev: "Oldingi|Назад|Previous", exNext: "Keyingi|Далее|Next", exFin: "Yakunlash|Завершить|Finish", exPick: "Tanlang…|Выберите…|Choose…",
  exTr: "Topshiriq tarjimasi|Перевод задания|Task translation", exWph: "Matningizni shu yerga nemis tilida yozing…|Напишите текст на немецком здесь…|Write your text in German here…",
  exWords: "{n} ta so'z|{n} слов|{n} words", exWmin: "kamida 50, ideal 50–60|минимум 50, лучше 50–60|at least 50, ideally 50–60",
  exFinQ: "Imtihonni yakunlaysizmi?|Завершить экзамен?|Finish the exam?", exMiss: "Javob berilmagan savollar: {n} ta.|Без ответа: {n}.|Unanswered: {n}.", exWlow: "Schreiben'da {n} ta so'z — kamida 50 ta kerak.|В Schreiben {n} слов — нужно минимум 50.|Schreiben has {n} words — at least 50 are needed.",
  exSaving: "Natija saqlanmoqda…|Сохраняем результат…|Saving the result…", exTimeUp: "⏱ Vaqt tugadi — imtihon yakunlandi.|⏱ Время вышло — экзамен завершён.|⏱ Time is up — the exam has ended.",
  exWeak: "Takrorlash kerak bo'lgan mavzular|Темы для повторения|Topics to review", exWeakSub: "Grammatika savollarida xato qilingan darslar — bosing va qoidani qayta o'qing.|Уроки, где были ошибки в грамматике — нажмите и повторите правило.|Lessons where you made grammar mistakes — tap to review the rule.",
  exReview: "Javoblar tahlili|Разбор ответов|Answer review", exAgain: "Qayta ishlash|Пройти снова|Try again", exAll: "Barcha variantlar|Все варианты|All versions",
  exNoW: "Schreiben yozilmagan — 0 ball.|Schreiben не написан — 0 баллов.|No Schreiben written — 0 points.", exPartT: "Test + Lesen|Тест + Lesen|Test + Lesen", exPct: "Natija: {p}%|Результат: {p}%|Result: {p}%", exText: "Matnni ko'rish|Показать текст|Show the text",
  aiLeft: "AI tekshiruvi: {n}/{m} qoldi|Проверок AI: осталось {n}/{m}|AI checks left: {n}/{m}", aiCheck: "AI bilan tekshirish|Проверить с AI|Check with AI", aiWait: "AI tekshirmoqda… (10–30 soniya)|AI проверяет… (10–30 секунд)|AI is checking… (10–30 seconds)",
  aiLimit: "24 soatlik limit tugadi (5/5). Keyingi tekshiruv: {t}. Matningiz saqlangan.|Лимит на 24 часа исчерпан (5/5). Следующая проверка: {t}. Текст сохранён.|The 24-hour limit is used up (5/5). Next check: {t}. Your text is saved.",
  aiCap: "Bugun saytning umumiy AI limiti tugadi. Matningiz saqlandi — ertaga tekshiring.|Общий лимит AI сайта на сегодня исчерпан. Текст сохранён — проверьте завтра.|The site's AI limit for today is used up. Your text is saved — check it tomorrow.",
  aiNoKey: "AI tekshiruvi hali ulanmagan. Matningiz saqlandi — ulangach tekshirasiz.|Проверка AI ещё не подключена. Текст сохранён.|AI checking is not connected yet. Your text is saved.",
  aiFail: "AI javob bermadi. Keyinroq qayta urinib ko'ring — limit sarflanmadi.|AI не ответил. Попробуйте позже — лимит не потрачен.|The AI did not respond. Try again later — no check was used.",
  aiShort: "Matn juda qisqa — avval ko'proq yozing.|Текст слишком короткий.|The text is too short.", aiBusy: "Bu matn hozir tekshirilmoqda.|Этот текст уже проверяется.|This text is already being checked.",
  aiRes: "AI bahosi|Оценка AI|AI assessment", aiG: "Grammatika|Грамматика|Grammar", aiS: "Gap tuzilishi|Структура предложений|Sentence structure", aiV: "So'z boyligi|Лексика|Vocabulary", aiT: "Topshiriq|Задание|Task",
  aiErrs: "Xatolar ({n})|Ошибки ({n})|Mistakes ({n})", aiWrong: "Xato|Ошибка|Mistake", aiRight: "To'g'risi|Правильно|Correct", aiNoErr: "Xato topilmadi!|Ошибок не найдено!|No mistakes found!",
  aiCor: "To'g'rilangan matn|Исправленный текст|Corrected text", aiTips: "Maslahatlar|Советы|Tips", aiNote: "Bu avtomatik tekshiruv — o'qituvchi bahosi biroz farq qilishi mumkin.|Это автоматическая проверка — оценка преподавателя может немного отличаться.|This is an automatic check — a teacher's grade may differ slightly.",
  wrNone: "Hali yozma ish yo'q.|Письменных работ пока нет.|No writing yet.", wrScore: "{s}/20", wrNotChecked: "Tekshirilmagan|Не проверено|Not checked",
  brF: "Formal xat|Официальное письмо|Formal letter", brI: "Norasmiy xat|Неофициальное письмо|Informal letter",
  brFsub: "Muassasa, ofis yoki notanish odamga: Sie, «Sehr geehrte…», «Mit freundlichen Grüßen».|Учреждению или незнакомому человеку: Sie, «Sehr geehrte…», «Mit freundlichen Grüßen».|To an office or a stranger: Sie, “Sehr geehrte…”, “Mit freundlichen Grüßen”.",
  brIsub: "Do'st yoki oila a'zosiga: du, «Liebe…/Lieber…», «Viele Grüße».|Другу или родственнику: du, «Liebe…/Lieber…», «Viele Grüße».|To a friend or family member: du, “Liebe…/Lieber…”, “Viele Grüße”.",
  brBest: "Eng yaxshi: {s}/20|Лучший: {s}/20|Best: {s}/20", brSend: "Saqlash va AI bilan tekshirish|Сохранить и проверить с AI|Save and check with AI", brOld: "Oldingi urinishlar|Прошлые попытки|Previous attempts",
  phT: "Yordamchi iboralar|Полезные фразы|Useful phrases", phSub: "Bosing — ibora kursor turgan joyga qo'shiladi.|Нажмите — фраза вставится в текст.|Tap a phrase to insert it at the cursor.",
  phA: "Murojaat|Обращение|Greeting", phE: "Kirish|Начало|Opening", phH: "Asosiy qism|Основная часть|Main part", phS: "Yakun|Завершение|Closing", phG: "Xayrlashuv|Прощание|Sign-off",
  nyT: "Yangi yil muborak! 🎉|С Новым годом! 🎉|Happy New Year! 🎉", nySub: "Imtihonga tayyormisiz? Yangi bo'lim: 25 ta variant va AI bilan Schreiben tekshiruvi.|Готовы к экзамену? Новый раздел: 25 вариантов и проверка Schreiben с AI.|Ready for the exam? New section: 25 versions and AI-checked Schreiben.", nyGo: "Imtihonga tayyorgarlik|Подготовка к экзамену|Exam preparation",
  tryT: "Ro'yxatdan o'tmasdan sinab ko'ring|Попробуйте без регистрации|Try it without signing up", tryBox: "1 daqiqalik so'z testi yoki demo imtihon — hozir, akkauntsiz.|Тест на 1 минуту или демо-экзамен — прямо сейчас, без аккаунта.|A 1-minute word test or a demo exam — right now, no account needed.",
  trySub: "Saytni oldin sinab ko'ring. Natijangiz saqlanib turadi — ro'yxatdan o'tsangiz, akkauntingizga o'tadi.|Сначала попробуйте. Результат сохранится и перейдёт в ваш аккаунт после регистрации.|Try it first. Your result is kept and moves to your account when you sign up.",
  tryQuick: "1 daqiqalik test|Тест на 1 минуту|1-minute test", tryQuickSub: "10 ta so'z, Menschen A1.1 · 1–3-darslar|10 слов, Menschen A1.1 · уроки 1–3|10 words, Menschen A1.1 · lessons 1–3",
  tryExam: "Demo imtihon|Демо-экзамен|Demo exam", tryExamSub: "Universitet yakuniy nazorati shaklida: 60 daqiqa, 20 savol + Schreiben|В формате итогового контроля: 60 минут, 20 вопросов + Schreiben|In the final-exam format: 60 minutes, 20 questions + Schreiben",
  trySave: "Ro'yxatdan o'ting (30 soniya) — natijangiz saqlanadi, xatolaringiz ustida ishlaysiz va Schreiben'ni AI tekshiradi.|Зарегистрируйтесь (30 секунд) — результат сохранится, можно работать над ошибками, а AI проверит Schreiben.|Sign up (30 seconds) — your result is saved, you can work on your mistakes and AI checks your Schreiben.",
  tryGood: "Zo'r natija!|Отличный результат!|Great result!", tryOk: "Yomon emas — mashq qilsangiz, tez o'sasiz!|Неплохо — с практикой быстро вырастете!|Not bad — with practice you'll improve fast!", tryAgain: "Yana bir test|Ещё тест|Another test",
  gstExam: "Demo rejim: Schreiben'ni AI ro'yxatdan o'tganingizdan keyin tekshiradi — matningiz yo'qolmaydi.|Демо-режим: AI проверит Schreiben после регистрации — текст не потеряется.|Demo mode: AI checks your Schreiben after you sign up — your text won't be lost.",
  gstAiT: "Matningizni AI tekshirsinmi?|Проверить текст с помощью AI?|Want AI to check your text?", gstAiSub: "Ro'yxatdan o'ting — natija akkauntingizga o'tadi va Schreiben darhol tekshiriladi: ball, xatolar va to'g'rilangan matn.|Зарегистрируйтесь — результат перейдёт в аккаунт, и Schreiben сразу проверится: балл, ошибки и исправленный текст.|Sign up — the result moves to your account and your Schreiben is checked right away: score, mistakes and a corrected text.",
  firstT: "Birinchi testingiz — 1 daqiqa|Ваш первый тест — 1 минута|Your first test — 1 minute", firstSub: "5 ta oson so'z, hech qanday sozlamasiz. Bosing va boshlang!|5 простых слов, без настроек. Нажмите и начните!|5 easy words, no settings. Tap and start!",
  srsT: "Takrorlash|Повторение|Review", srsSub: "Har so'z o'z vaqtida qaytadi: yaxshi bilganlaringiz kamroq, qiynalganlaringiz tez-tez.|Каждое слово возвращается вовремя: знакомые реже, трудные чаще.|Each word comes back at the right time: known ones less often, hard ones more often.",
  srsDue: "Bugun takrorlash: {n} ta so'z|Сегодня повторить: {n} сл.|Due today: {n} words", srsNone: "Bugun hammasi takrorlangan. Ertaga: {n} ta|Сегодня всё повторено. Завтра: {n}|All done today. Tomorrow: {n}",
  srsBoxes: "So'zlaringiz qutilarda|Ваши слова по коробкам|Your words by box", srsD: " kun| дн.|d", srsHow: "To'g'ri javob — so'z keyingi qutiga o'tadi va kechroq qaytadi. Xato — 1-qutiga qaytadi.|Верно — слово переходит в следующую коробку и вернётся позже. Ошибка — обратно в 1-ю.|Correct moves a word to the next box (it comes back later). A mistake sends it back to box 1.",
  srsClear: "Bugungi takrorlash tugadi!|На сегодня всё повторено!|You're all caught up!", srsNext: "Keyingi so'zlar: {d}|Следующие слова: {d}|Next words: {d}", srsEmpty: "O'rgangan so'zlaringiz shu yerga tushadi va unutishingizdan oldin qaytadi. Birinchi so'zlarni kunlik darsdan oling.|Сюда попадут выученные слова и вернутся до того, как вы их забудете. Первые слова — в уроке на сегодня.|Words you learn land here and come back before you forget them. Get your first words from today's lesson.",
  cdT: "Kartochkalar|Карточки|Flashcards", cdKnow: "Bilaman|Знаю|Know it", cdDont: "Bilmayman|Не знаю|Don't know", cdTap: "Bosing — tarjimasi|Нажмите — перевод|Tap to see translation", cdFlip: "Kartochkani aylantirish|Перевернуть|Flip card",
  cdHint: "O'ngga suring — bilaman, chapga — bilmayman. Kompyuterda: ← → va Probel.|Вправо — знаю, влево — не знаю. На компьютере: ← → и пробел.|Swipe right — know, left — don't know. Keyboard: ← → and Space.", cdDone: "Kartochkalar tugadi|Карточки закончились|Deck finished",
  cdAgain: "Bilmaganlarimni qaytadan ({n})|Повторить незнакомые ({n})|Repeat unknown ({n})", cdTest: "Ularni test qilish|Проверить их тестом|Test them",
  qzPrev: "← Oldingi|← Назад|← Previous", qzReview: "ko'rish|просмотр|review",
  kwT: "Kun so'zi|Слово дня|Word of the day", kwEx: "Misol|Пример|Example",
  dT: "Bugungi vazifalar|Задания на сегодня|Today's tasks", dSub: "3 ta vazifani bajaring va mukofot oling|Выполните 3 задания и получите награду|Finish 3 tasks to get a reward",
  d_vocab10: "📚 Lug'atda 10 ta to'g'ri javob|📚 10 верных ответов в словах|📚 10 correct vocabulary answers", d_saetze5: "💬 5 ta gapni to'g'ri yeching|💬 5 верных предложений|💬 5 correct sentences",
  d_hoeren2: "🎧 2 ta audioni tinglang|🎧 Прослушайте 2 аудио|🎧 Listen to 2 audios", d_artikel15: "🎯 Der·Die·Das'da 15 ta to'g'ri|🎯 15 верных артиклей|🎯 15 correct articles",
  d_gram5: "✍ Grammatikada 5 ta to'g'ri javob|✍ 5 верных ответов по грамматике|✍ 5 correct grammar answers", d_type5: "⌨ 5 ta javobni yozib bering|⌨ 5 письменных ответов|⌨ 5 typed answers",
  d_arena1: "🎮 Arena'da 1 ta o'yin|🎮 1 игра в Arena|🎮 Play 1 Arena game", dClaim: "🎁 Mukofotni olish (+{n} ball)|🎁 Забрать награду (+{n} очк.)|🎁 Claim reward (+{n} pts)",
  dDone: "✓ Bugungi vazifalar bajarildi! +{n} ball. Ertaga yangi vazifalar.|✓ Задания выполнены! +{n} очк. Завтра новые.|✓ All done today! +{n} pts. New tasks tomorrow.", dStreak: "🔥 {n} kun ketma-ket|🔥 {n} дн. подряд|🔥 {n} days in a row",
  e_daily_not_done: "Hali hamma vazifa bajarilmagan.|Ещё не все задания выполнены.|Not all tasks are done yet.", e_daily_claimed: "Mukofot allaqachon olingan.|Награда уже получена.|Reward already claimed.",
  lnT: "0 dan o'rganish|Немецкий с нуля|German from zero", lnSub: "{n} ta mavzu · video darslar, grammatika va so'zlar|{n} тем · видеоуроки, грамматика и слова|{n} topics · video lessons, grammar and words",
  lnGo: "O'rganishni boshlash|Начать обучение|Start learning", lnCont: "Davom ettirish: {n}-mavzu|Продолжить: тема {n}|Continue: topic {n}", lnHead: "O'rganish|Обучение|Learning",
  lnHeadSub: "Mavzuma-mavzu: video dars, grammatika, so'zlar va iboralar — keyin mashq.|Тема за темой: видеоурок, грамматика, слова и фразы — затем практика.|Topic by topic: video lesson, grammar, words and phrases — then practice.",
  lnAlphaT: "Nemis alifbosini bilmaysizmi?|Не знаете немецкий алфавит?|New to the German alphabet?", lnAlphaSub: "Mavzulardan oldin {n} ta harf va {m} ta tovush birikmasini eshiting|Перед темами послушайте {n} букв и {m} буквосочетаний|Before the topics, listen to {n} letters and {m} letter combinations",
  lnAlphaGo: "Alifbodan boshlash|Начать с алфавита|Start with the alphabet", lnTopics: "Mavzular|Темы|Topics", lnTopicN: "{n}-mavzu|Тема {n}|Topic {n}", lnWordsN: "{n} so'z · {m}/{k} o'zlashtirilgan|{n} слов · {m}/{k} выучено|{n} words · {m}/{k} learned",
  lnVideo: "Video dars|Видеоурок|Video lesson", lnVidLang: "Video tili|Язык видео|Video language", lnSpeed: "Tezlik|Скорость|Speed", lnSubs: "Subtitr|Субтитры|Subtitles", lnNoVid: "Video tez orada qo'shiladi.|Видео скоро появится.|The video is coming soon.",
  lnGram: "Grammatika|Грамматика|Grammar", lnGramMore: "Batafsil va mashqlar|Подробнее и упражнения|More and exercises", lnVocab: "Mavzu lug'atlari|Слова темы|Topic words", lnSent: "Misol gaplar|Примеры предложений|Example sentences", lnPhr: "Foydali iboralar|Полезные фразы|Useful phrases",
  lnOpenN: "{n} ta — ochish uchun bosing|{n} — нажмите, чтобы открыть|{n} — tap to open", lnPractice: "Mashq qilish|Практика|Practice", lnWTest: "So'zlar testi|Тест по словам|Words test", lnSTest: "Gaplar testi|Тест по предложениям|Sentences test", lnGTest: "Grammatika testi|Тест по грамматике|Grammar test",
  lnCards: "Kartochkalar|Карточки|Flashcards", lnNext: "Keyingi mavzu: {n}|Следующая тема: {n}|Next topic: {n}", lnPrev: "Oldingi|Предыдущая|Previous", lnAll: "Barcha mavzular|Все темы|All topics", lnProg: "Mavzu bo'yicha natija|Прогресс по теме|Topic progress",
  lnPV: "Video ko'rildi|Видео просмотрено|Video watched", lnPW: "So'zlar|Слова|Words", lnPG: "Grammatika testi ≥ 80%|Тест по грамматике ≥ 80%|Grammar test ≥ 80%", lnDone: "Mavzu o'tildi!|Тема пройдена!|Topic completed!",
  lnGuest: "Mashq qilish va natijani saqlash uchun ro'yxatdan o'ting — bepul.|Чтобы заниматься и сохранять результаты, зарегистрируйтесь — бесплатно.|Sign up to practise and save your progress — it's free.",
  lnAlpha: "Alifbo va talaffuz|Алфавит и произношение|Alphabet and pronunciation", lnLetters: "Harflar|Буквы|Letters", lnSounds: "Tovush birikmalari|Буквосочетания|Letter combinations", lnQuiz: "Eshiting va toping|Послушайте и выберите|Listen and choose",
  lnQuizSub: "So'zni eshiting va to'g'ri yozilishini tanlang.|Послушайте слово и выберите правильное написание.|Listen to the word and pick the right spelling.", lnPlay: "🔊 Eshitish|🔊 Слушать|🔊 Listen", lnNewQ: "Keyingi|Дальше|Next",
  lnTapHint: "Harfni bosing — uning nomi va misol so'zni eshitasiz.|Нажмите на букву — услышите её название и пример.|Tap a letter to hear its name and an example word.", tryLearn: "0 dan o'rganish|Немецкий с нуля|German from zero",
  role_user: "Foydalanuvchi|Пользователь|User", role_admin: "Admin|Админ|Admin", role_super: "Maxsus admin|Суперадмин|Super admin", role_owner: "Bosh admin|Главный админ|Head admin",
  e_not_allowed: "Bu amal uchun huquqingiz yetarli emas.|Недостаточно прав для этого действия.|You don't have permission for this.", e_owner_only: "Buni faqat Bosh admin qila oladi.|Это может сделать только главный админ.|Only the head admin can do this.",
  e_role_locked: "Rolni faqat admin panel orqali o'zgartirish mumkin.|Роль меняется только через админ-панель.|Roles can only be changed in the admin panel.", e_cannot_change_self: "O'z rolingizni o'zgartira olmaysiz.|Нельзя менять свою роль.|You can't change your own role."
});
Object.assign(T, window.T2 || {});   // kurs.js matnlari
const t = (k, o) => { const p = (T[k] || k).split('|'); let s = p[LANGS.indexOf(LANG)] ?? p[0]; for (const x in o || {}) s = s.replace('{' + x + '}', o[x]); return s };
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
let REGDONE = null;   // akkaunt ochildi, lekin avtomatik kirish o'xshamadi: kirish sahifasida login to'ldiriladi
// Login qoidasi: 3–20 ta a-z 0-9 _ . -, nuqta boshida, oxirida yoki ketma-ket emas (email sifatida to'g'ri bo'lishi uchun)
const LOGIN_OK = u => /^[a-z0-9_.-]{3,20}$/.test(u) && !/^\.|\.$|\.\./.test(u);
// Supabase auth xatosini tushunarli matnga aylantiradi. Mos kelmasa null.
const authErr = e => { const m = String(e?.message || e || ''), s = e?.status;
  if (s == 429 || /rate limit|too many/i.test(m)) return t('e_rate');
  if (/fetch|network|load failed|timeout|timed out/i.test(m) || (e && s === 0)) return t('e_net');
  if (/password/i.test(m) && /should|weak|least|pwned|leaked|known/i.test(m)) return t('e_pwWeak');
  if (/email/i.test(m) && /invalid|validate/i.test(m)) return t('badLogin');
  if (/database error|unexpected_failure|internal/i.test(m) || s >= 500) return t('e_server');
  return null };
// Internet yoki server sababli o'tmagan so'rov xato beradi (net) va sahifa «Qayta urinish» ko'rsatadi: aks holda "0 ta test" chiqib, natijalar yo'qolgandek bo'lardi.
// supabase-js har so'rovni o'zi 3 marta (≈7 s) takrorlaydi; telefon "internet yo'q" desa 4 soniyadan ortiq kutilmaydi
const NETX = () => Object.assign(new Error(t('e_net')), { net: 1 }), netBad = r => !!r.error && !(r.status > 0 && r.status < 500);
const soon = p => navigator.onLine === false ? Promise.race([p, new Promise((_, no) => setTimeout(() => no(NETX()), 4000))]) : p;
const must = async q => { const r = await soon(q); if (netBad(r)) throw NETX(); return r };
const DB = {
  async init() {
    if (SB) {
      const { data, error } = await soon(SB.auth.getSession()); if (!data?.session && error && (error.name == 'AuthRetryableFetchError' || netBad({ error, status: error.status }))) throw NETX(); const u = data.session?.user; UID = u?.id || null;
      ME = u ? (u.user_metadata?.username || u.email.split('@')[0]) : null;
      if (ME) { const r = await must(SB.from('profiles').select('*').eq('id', UID).maybeSingle()); PROF = r.data || null;
        if (PROF?.blocked) { await SB.auth.signOut(); ME = null; UID = null; PROF = null; BLOCKED = true; return }
        if (PROF?.username) ME = PROF.username; ALV = lvlOf(PROF?.role); ADMIN = ALV >= 1; heartbeat() }
    } else ME = localStorage.getItem('mz_me');
    if (ME) await DB.load();
  },
  async signUp(u, p) {
    if (SB) {
      let r; try { r = await SB.auth.signUp({ email: mail(u), password: p, options: { data: { username: u } } }) } catch (x) { throw new Error(authErr(x) || t('e_net')) }
      if (r.error) throw new Error(/registered|exists/i.test(r.error.message) ? t('taken') : authErr(r.error) || r.error.message);
      if (r.data?.session) return;   // "Confirm email" o'chiq — Supabase sessiyani o'zi beradi, qayta kirish shart emas
      try { await DB.signIn(u, p) } catch { throw new Error(t('regDone')) }   // akkaunt ochildi, faqat kirish o'xshamadi
      return }
    const us = LS('mz_users', {}); if (us[u]) throw new Error(t('taken'));
    us[u] = await sha(p); localStorage.setItem('mz_users', JSON.stringify(us)); localStorage.setItem('mz_me', u); ME = u;
  },
  async signIn(u, p) {
    if (SB) { let error; try { ({ error } = await SB.auth.signInWithPassword({ email: mail(u), password: p })) } catch (x) { throw new Error(authErr(x) || t('e_net')) }
      if (error) throw new Error(/banned/i.test(error.message) ? t('blocked') : /invalid login|credentials/i.test(error.message) ? t('wrong') : authErr(error) || t('wrong'));
      await DB.init(); if (BLOCKED) throw new Error(t('blocked')); return }
    if (LS('mz_users', {})[u] !== await sha(p)) throw new Error(t('wrong'));
    localStorage.setItem('mz_me', u); ME = u;
  },
  async signOut() { if (SB) await SB.auth.signOut(); localStorage.removeItem('mz_me'); ME = null; ADMIN = false; ALV = 0; ATT = []; EXATT = []; EXR = null; WRS = null; AIQ = null; PROF = null; UID = null; ADM = null },
  async load() {
    if (SB) { const r = await must(SB.from('attempts').select('*').eq('user_id', UID).order('created', { ascending: false }).limit(2000)); const all = r.data || []; EXATT = all.filter(a => a.mode == 'exam'); ATT = all.filter(a => a.mode != 'bonus' && a.mode != 'exam') }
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
// ---- saytdagi faol vaqt: sahifa ko'rinib turgan va oxirgi 5 daqiqada harakat bo'lgan soniyalar sanaladi ----
let ACTV = null, ACC = 0, LASTIN = Date.now(), HBOK = true;
['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel', 'mousemove'].forEach(e => addEventListener(e, () => { LASTIN = Date.now() }, { passive: true }));
setInterval(() => { if (SB && ME && !document.hidden && Date.now() - LASTIN < 300000) ACC++ }, 1000);
async function heartbeat() {
  if (!SB || !ME) return; const n = ACC; ACC = 0;
  if (HBOK) { const r = await SB.rpc('heartbeat', { p_sec: n }); if (!r.error) { ACTV = r.data; const el = $('#stk'); if (el) el.outerHTML = streakHtml(); return }
    if (/heartbeat/.test(r.error.message || '')) HBOK = false; else { ACC += n; return } }
  SB.rpc('touch_active').then(() => {});   // activity.sql hali ishga tushirilmagan bo'lsa
}
setInterval(heartbeat, 60000);
document.addEventListener('visibilitychange', () => { if (document.hidden && ACC > 5) heartbeat() });
const wdn = () => t('wdays').split(',');

/* ---------- yordamchilar ---------- */
const norm = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/ё/g,'е').replace(/é/g,'e').replace(/[’'`.?!]/g,'').replace(/\s+/g,' ').trim();
function accepts(tx, lang) {
  const out = new Set([tx]);
  for (let p of (lang == 'de' ? tx.split(' / ') : tx.split(/[;\/,]/))) {
    if (lang == 'de') p = p.split(',')[0]; p = p.trim();
    out.add(p); out.add(p.replace(/\(.*?\)\s*/g, '').trim()); out.add(p.replace(/\./g, '')); if (lang == 'en') out.add(p.replace(/^to /, ''));
  } return [...out].filter(Boolean);
}
// ---- umlaut tugmalari: yozish maydoni ostida ä ö ü ß (bosilganda oxirgi tanlangan maydonga qo'shiladi) ----
let UMT = null;
document.addEventListener('focusin', e => { if (e.target.matches?.('input[type=text],textarea')) UMT = e.target });
const umBar = (left, short) => `<div class="umk${left ? ' l' : ''}">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" class="pill sm" data-um="${c}" lang="de" tabindex="-1">${c}</button>`).join('')}${short ? '' : `<small class="mute">${t('umHint')}</small>`}</div>`;
document.addEventListener('pointerdown', e => { if (e.target.closest?.('[data-um]')) e.preventDefault() });
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-um]'); if (!b) return; const box = b.closest('.card,#trPanel') || document;
  const el = UMT && document.contains(UMT) && box.contains(UMT) && !UMT.disabled ? UMT : box.querySelector('input[type=text]:not(:disabled),textarea:not(:disabled)'); if (!el) return;
  const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? s; el.value = el.value.slice(0, s) + b.dataset.um + el.value.slice(en);
  el.focus(); try { el.setSelectionRange(s + 1, s + 1) } catch { } el.dispatchEvent(new Event('input', { bubbles: true }));
});
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
function stats(att = mine()) {
  const s = {}; att.forEach(a => (a.answers || []).forEach(x => { if (!WMAP[x.id]) return; const r = s[x.id] || (s[x.id] = { w: 0, r: 0 }); x.ok ? r.r++ : r.w++ })); return s;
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
// Admin darajalari (levels.sql): admin 1 · super = Maxsus admin 2 · owner = Bosh admin 3
const ROLES = { admin: 1, super: 2, owner: 3 }, lvlOf = r => ROLES[r] || 0;
const ROLEI = { 1: '🛡', 2: '💎', 3: '👑' };
const roleName = r => t('role_' + (r in ROLES ? r : 'user'));
const roleTag = r => lvlOf(r) ? `<span class="tag r${lvlOf(r)}">${ROLEI[lvlOf(r)]} ${roleName(r)}</span>` : '';
const nameHtml = p => `${pfx(p)}${GOLD && p.username == GOLD ? `<span class="gold" title="${t('lbGold')}">👑 ${esc(p.username)}</span>` : esc(p.username)}${roleTag(p.role)}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}`;
const avatarUrl = p => SB && p?.avatar_v ? `${SUPABASE_URL}/storage/v1/object/public/avatars/${p.id}/avatar.jpg?v=${p.avatar_v}` : '';
const tgOk = u => /^https:\/\/t\.me\/[A-Za-z0-9_]{5,32}$/.test(u || '');
const errMsg = e => { const m = String(e?.message || e); const w = m.match(/username_wait:(\S+)/); if (w) return t('e_username_wait', { d: fmt(w[1]) }); if (m.includes('username_invalid')) return t('badLogin');
  for (const k of ['prefix_limit', 'prefix_reserved', 'prefix_too_long', 'telegram_invalid', 'bio_too_long', 'username_taken', 'msg_rate', 'msg_long', 'msg_self', 'user_not_found', 'report_rate', 'friend_self', 'friend_rate', 'daily_not_done', 'daily_claimed', 'not_allowed', 'owner_only', 'role_locked', 'cannot_change_self']) if (m.includes(k)) return t('e_' + k);
  if (/send_message|get_thread|my_threads|unread_count|admin_conversation/.test(m) && /not find|does not exist|schema cache/i.test(m)) return t('e_noSql'); return t('e_generic') + m };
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
const typeOf = a => a.mode == 'grammar' ? t('typeGram') : a.mode == 'lesen' ? '📖 Lesen' : a.mode == 'live' ? '🎮 ' + t('liveT') : t('typeVocab');
const histRows = att => att.slice(0, 15).map(a => `<tr><td>${fmt(a.created)}</td><td>${typeOf(a)} · ${esc(a.units)}</td><td>${resBadge(a)}</td><td class="hr-c"><a class="hr-go" href="#/result/${a.id}" aria-label="${t('view')}"><span>${t('view')}</span>${ic('right')}</a></td></tr>`).join('');

/* ---------- ko'rinishlar ---------- */
let S = { book: BOOKS[0].id, units: new Set([unitsOf(BOOKS[0].id)[0]]), lang: LANG, dir: 'mix', mode: 'choice', n: 8, cnt: 20, emo: true, onlyM: false };
const P = (txt, on, k, v, cls = '') => `<button type="button" class="pill ${cls}${on ? ' on' : ''}" data-k="${k}" data-v="${v}">${txt}</button>`;
const QT = (code, d, on, k, v) => `<button type="button" class="qt${on ? ' on' : ''}" data-k="${k}" data-v="${v}"><b>${code}</b><small>${d}</small></button>`;
const tabs = cur => `<section class="bn sm" style="--bc:${PHC[S.book] || '#24435e'}"><span class="bn-ph"><img src="${ph(PHC[S.book] ? S.book : 'vocab')}" alt="" width="660" height="440" decoding="async"></span><div class="bn-tx"><h1>${bookName(S.book)}</h1><p class="de" lang="de">Wortschatz</p></div></section>
  <p class="nv-seg tb"><a class="${cur == 'test' ? 'on' : ''}" href="#/vocab/${S.book}">${t('test')}</a><a class="${cur == 'words' ? 'on' : ''}" href="#/words/${S.book}">${t('words')}</a></p>`;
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
// ---- chiziqli ikonkalar: ui.js → window.ICONS (Lucide, ISC). Matndagi emoji belgilar esa 'UIi' shrifti bilan shu uslubda chiqadi ----
const PHC = window.PHC || {};
const ic = (k, c = '') => `<svg class="ic${c ? ' ' + c : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${(window.ICONS || {})[k] || ''}</svg>`;
const em = e => e ? `<span class="em" aria-hidden="true">${e}</span>` : '';   // so'zning rasmi: haqiqiy emoji shriftida
const fxIc = () => ic(BG.season == 'winter' ? 'snow' : 'spark');
// ---- rasmlar: assets/ph/<kalit>.webp (kartochka) va <kalit>-l.webp (banner). Rang — ui.js PHC, fokus — PHF ----
const ph = (k, l) => `assets/ph/${k}${l ? '-l' : ''}.webp`;
const PHF = { exam: '18% 50%', arena: '70% 50%', fehler: '55% 50%', saetze: '58% 50%', hoeren: '45% 50%', results: '50% 40%', friends: '50% 45%', review: '60% 50%', l3: '55% 40%', l19: '50% 40%' };
// rasmli kartochka: k — kalit, ttl — sarlavha (foydalanuvchi tilida), de — nemischa nomi
const pt = (k, ttl, de, sub, href, o = {}) => { const p = o.ph || k, f = PHF[p]?.split(' '); return `<a class="pt${o.cls ? ' ' + o.cls : ''}" href="${href}" style="--bc:${PHC[p] || '#24435e'}${f ? `;--fx:${f[0]};--fy:${f[1]}` : ''}"><span class="pt-ph"><img src="${ph(p)}" alt="" loading="lazy" decoding="async" width="660" height="440"></span>${o.badge ? `<span class="pt-b${o.hot ? ' hot' : ''}">${o.badge}</span>` : ''}<b class="pt-t"${o.deT ? ' lang="de"' : ''}>${ttl}</b>${de ? `<span class="de" lang="de">${de}</span>` : ''}${sub ? `<small>${sub}</small>` : ''}${o.pc != null ? `<span class="pt-f">${o.foot || o.pc + '%'}<span class="bar"><i style="width:${o.pc}%"></i></span></span>` : ''}</a>` };
// foydalanuvchi belgisi
const AVC = ['#b5432f', '#8a5a12', '#2f6b45', '#1f5f7a', '#3d4f8f', '#6c3f86', '#8f3560', '#4d5a68'];
const avC = n => AVC[[...String(n || '?')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % AVC.length];
const avS = p => { const u = avatarUrl(p), n = p?.username || ME || '?'; return `<span class="av" style="--avc:${avC(n)}">${u ? `<img src="${u}" alt="" onerror="this.remove()">` : ''}${esc(n[0])}</span>` };
let UNREAD = 0;
// yuqori menyu (kompyuter) va pastki menyu (telefon) bir xil bo'limlarni ochadi
const curTab = () => { const [, r = '', p] = location.hash.split('/'); if (r == 'u') return p && decodeURIComponent(p) == ME ? 'me' : 'friends'; if (r == 'cards') return CD?.o.from == 'review' ? 'review' : CD?.o.from == 'learn' ? 'learn' : ''; return { '': 'home', learn: 'learn', day: 'home', start: 'home', review: 'review', friends: 'friends', msg: 'friends', me: 'me', app: 'me', exam: 'exam' }[r] || '' };
function nav() {
  const cur = curTab(), cnt = n => n ? `<span class="dotb" aria-label="${n}">${n > 99 ? '99+' : n}</span>` : '', dk = window.BG && BG.theme == 'dark';
  const seg = c => `<span class="nv-seg ${c}" role="group" aria-label="${t('meLang')}">${LANGS.map(l => `<button type="button" class="${l == LANG ? 'on' : ''}" data-lang="${l}" aria-pressed="${l == LANG}">${l.toUpperCase()}</button>`).join('')}</span>`;
  const L = [['#/', 'home', 'home', t('navHome')], ['#/learn', 'learn', 'learn', t('navLearn')], ['#/review', 'review', 'review', t('srsT')], ['#/exam', 'exam', 'exam', t('navExam')]];
  $('#nav').classList.toggle('in', !!ME);
  $('#nav').innerHTML = `<div class="nv"><a class="nv-logo" href="#/" aria-label="diePerspektive"><img src="assets/icon-192.png" alt="" width="40" height="40"><span class="nv-w">die<b>Perspektive</b></span></a>
  ${ME ? `<div class="nv-links">${L.map(([h, k, i, n]) => `<a class="nv-l${cur == k ? ' on' : ''}" href="${h}"${cur == k ? ' aria-current="page"' : ''}>${ic(i)}${n}</a>`).join('')}</div>` : ''}<span class="sp"></span>
  ${ME ? `<button type="button" class="nv-b" data-sr title="${t('navFind')}" aria-label="${t('navFind')}">${ic('search')}</button>` : ''}${seg(ME ? 'top' : '')}
  ${window.BG ? `<button type="button" class="nv-b${ME ? ' wide' : ''}" id="tgTheme" title="${t('themeT')}" aria-label="${t('themeT')}">${ic(dk ? 'sun' : 'moon')}</button>` : ''}
  ${ME && SB ? `<a class="nv-b wide" href="#/friends" title="${t('fr')}" aria-label="${t('fr')}">${ic('users')}${cnt(FRIN)}</a>` : ''}
  ${ME ? `<button type="button" class="nv-u um" id="umBtn" aria-haspopup="true" aria-expanded="false" aria-controls="umMenu">${avS(PROF || { username: ME })}<span class="um-name">${esc(ME)}</span>${cnt(UNREAD)}</button>` : ''}</div>`;
  const m = $('#umMenu'), mi = (h, i, n, c = 0) => `<a role="menuitem" href="${h}">${ic(i)}<span>${n}</span>${c ? `<span class="nbadge">${c}</span>` : ''}</a>`, mb = (id, i, n, cl = '') => `<button type="button" role="menuitem" id="${id}"${cl ? ` class="${cl}"` : ''}>${ic(i)}<span>${n}</span></button>`; m.hidden = true;
  m.innerHTML = ME ? `<div class="um-sm um-lang">${seg('')}</div>${mi('#/me', 'user', t('myProfile'))}${SB ? mi('#/msg', 'mail', t('msgs'), UNREAD) + mi('#/friends', 'users', t('fr'), FRIN) : ''}${mi('#/results', 'chart', t('results'))}${mi('#/start', 'route', t('mePlan'))}${mi('#/me/pw', 'key', t('pwTitle'))}${ADMIN ? mi('#/admin', 'shield', t('admin')) : ''}<hr>${window.BG ? mb('umTheme', dk ? 'sun' : 'moon', t('themeT'), 'um-sm') + mb('umFx', BG.season == 'winter' ? 'snow' : 'spark', t('fxT')) : ''}${TG && tgV('8.0') ? mb('umFull', TG.isFullscreen ? 'shrink' : 'expand', t('meFull')) : ''}${STANDALONE() ? '' : mi('#/app', 'phone', t('instT'))}${mb('umRep', 'bug', t('rpMenu'))}${mb('out', 'out', t('logout'))}` : '';
  const setLang = l => { LANG = l; S.lang = LANG; document.documentElement.lang = l; localStorage.setItem('mz_lang', LANG); route(); TR.redraw() };
  document.querySelectorAll('#nav [data-lang], #umMenu [data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
  if (window.BG) {
    const th = () => { BG.toggleTheme(); try { localStorage.setItem('mz_theme_set', '1') } catch { } tgColors(); heroTheme(); nav() }, fx = () => { BG.toggleFx(); nav() };
    $('#tgTheme').onclick = th; if ($('#umTheme')) $('#umTheme').onclick = th; if ($('#umFx')) $('#umFx').onclick = fx;
  }
  if ($('#umFull')) $('#umFull').onclick = () => tgFull(!TG.isFullscreen, 1);
  if (ME) {
    const b = $('#umBtn'), close = () => { m.hidden = true; b.setAttribute('aria-expanded', 'false') };
    // menyu body ichida, tugma ostida joylashadi va ekrandan chiqib ketmaydi
    const place = () => { const r = b.getBoundingClientRect(), w = Math.min(280, innerWidth - 16); m.style.width = w + 'px'; m.style.top = (r.bottom + 8) + 'px'; m.style.left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px' };
    b.onclick = e => { e.stopPropagation(); if (m.hidden) { place(); m.hidden = false; b.setAttribute('aria-expanded', 'true'); m.querySelector('a')?.focus({ preventScroll: true }) } else close() };
    m.onclick = () => close(); document.onclick = e => { if (!e.target.closest('.um') && !e.target.closest('#umMenu')) close() };
    document.onkeydown = e => { if (e.key == 'Escape') { close(); TR.close(); closeModal() } };
    window.onresize = () => { if (!m.hidden) place() }; window.onscroll = () => { if (!m.hidden) place() };
    $('#out').onclick = async () => { await withBusy(DB.signOut()); UNREAD = 0; OB = null; location.hash = '#/login'; route() };
    $('#umRep').onclick = () => reportBug();
  } else document.onkeydown = e => { if (e.key == 'Escape') { TR.close(); closeModal() } };
  tabbar(cur); foot();
}
function tabbar(cur) {   // telefon: pastki menyu. Belgi (.pin) tanlangan bo'limga siljiydi
  const el = $('#tabs'); if (!el) return; el.hidden = !ME; document.body.classList.toggle('tabbed', !!ME); if (!ME) { el.innerHTML = ''; return }
  const L = [['#/', 'home', 'home', t('navHome')], ['#/learn', 'learn', 'learn', t('navLearn')], ['#/review', 'review', 'review', t('srsT'), srsDue().length], ['#/friends', 'friends', 'users', t('fr'), FRIN + UNREAD], ['#/me', 'me', 'user', t('navMe')]], i = L.findIndex(x => x[1] == cur);
  const sig = LANG + '|' + L.map(x => x[4] || 0).join();
  if (el.dataset.sig != sig) { el.dataset.sig = sig; el.innerHTML = L.map(([h, k, c, n, b]) => `<a href="${h}" data-t="${k}"><span class="bi">${ic(c)}${b ? `<span class="dotb">${b > 99 ? '99+' : b}</span>` : ''}</span><span class="tx">${n}</span></a>`).join('') + '<span class="pin" aria-hidden="true"></span>' }
  el.querySelectorAll('a').forEach(a => { const on = a.dataset.t == cur; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current') });
  const pin = el.querySelector('.pin'); pin.style.opacity = i < 0 ? 0 : 1; if (i >= 0) pin.style.transform = `translateX(${i * 100}%)`;
}
// telefonda klaviatura ochilganda pastki menyu yashirinadi
document.addEventListener('focusin', e => document.body.classList.toggle('kb', !!e.target.matches?.('input:not([type=checkbox]):not([type=file]):not([type=color]),textarea') && matchMedia('(max-width:859px)').matches));
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement?.matches?.('input,textarea')) document.body.classList.remove('kb') }, 60));
async function pollUnread() {
  if (!SB || !ME || document.hidden) return; const [r, f] = await Promise.all([SB.rpc('unread_count'), SB.rpc('friend_in_count')]); if (r.error) return;
  const n = +r.data || 0, fi = f.error ? 0 : +f.data || 0; if (n != UNREAD || fi != FRIN) { UNREAD = n; FRIN = fi; const open = !$('#umMenu').hidden; nav(); if (open) $('#umBtn').click() }
}
setInterval(pollUnread, 45000);
let LD = 0, LDT = null;
let LDS = null;
function busy(on, txt, now) {
  LD = Math.max(0, LD + (on ? 1 : -1)); clearTimeout(LDT); clearTimeout(LDS); const el = $('#loader'); if (!el) return;
  if (LD) { if (on) { $('#ldTxt').textContent = txt || t('loading'); $('#ldSlow').hidden = true }
    if (now) el.hidden = false; else LDT = setTimeout(() => el.hidden = false, 220); LDS = setTimeout(() => { $('#ldSlow').textContent = t('slowNet'); $('#ldSlow').hidden = false }, 7000) }
  else el.hidden = true;
}
const withBusy = async (p, txt) => { busy(1, txt); try { return await p } finally { busy(0) } };
/* ---------- TELEGRAM MINI APP ---------- */
// Sayt Telegram ichida ochilganda: to'liq ekran, Telegram "Orqaga" tugmasi, mavzu ranglari, titrash, havolalar.
// Oddiy brauzerda TG = null va bu qism hech narsa qilmaydi.
// bot tugmalari kerakli sahifani ochadi: ...?go=msg/u/ali  →  #/msg/u/ali
const GO = (() => { try { const g = new URLSearchParams(location.search).get('go') || ''; return /^[a-z0-9_\/.-]{1,80}$/i.test(g) ? g : '' } catch { return '' } })();
if (GO && !(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData)) history.replaceState(null, '', location.pathname + '#/' + GO);
const TG = (() => { const w = window.Telegram && window.Telegram.WebApp; return w && w.initData ? w : null })();
const TG_APP = window.TG_APP_URL || '';
const tgV = v => { try { return TG.isVersionAtLeast(v) } catch { return false } };
function tgColors() { if (!TG) return; const c = window.BG ? BG.bar() : '#18212d'; try { if (tgV('6.1')) { TG.setHeaderColor(c); TG.setBackgroundColor(c) } if (tgV('7.10') && TG.setBottomBarColor) TG.setBottomBarColor(c) } catch { } }
function tgFull(on, byUser) { if (!TG || !tgV('8.0')) return; try { if (byUser) { if (on) localStorage.removeItem('mz_nofs'); else localStorage.setItem('mz_nofs', '1') } on ? TG.requestFullscreen() : TG.exitFullscreen() } catch { } }
const hap = k => { try { if (!TG) { if (k != 'tap' && navigator.vibrate) navigator.vibrate(k == 'ok' ? 30 : [40, 60, 40]); return } const H = TG.HapticFeedback; k == 'ok' ? H.notificationOccurred('success') : k == 'bad' ? H.notificationOccurred('error') : k == 'warn' ? H.notificationOccurred('warning') : H.impactOccurred('light') } catch { } };
const ask = msg => TG && tgV('6.2') ? new Promise(r => { try { TG.showConfirm(msg, ok => r(!!ok)) } catch { r(confirm(msg)) } }) : Promise.resolve(confirm(msg));
if (TG) {
  document.documentElement.classList.add('tg');
  try { TG.ready(); TG.expand(); if (tgV('7.7')) TG.disableVerticalSwipes() } catch { }
  // to'liq ekran (Bot API 8.0+): telefon va kompyuterda butun oynani egallaydi. Foydalanuvchi o'zi kichraytirsa, keyingi safar ochilmaydi.
  if (tgV('8.0') && TG.requestFullscreen) {
    // tgpc — Telegram Desktop: boshqaruv tugmalari faqat o'ng burchakda, menyu ular bilan bir qatorda turadi
    const fs = () => { const on = !!TG.isFullscreen, c = document.documentElement.classList; c.toggle('tgfs', on); c.toggle('tgpc', on && TG.platform == 'tdesktop'); if (ME) nav() };
    try { TG.onEvent('fullscreenChanged', () => { fs(); if (!TG.isFullscreen && TG.platform == 'tdesktop' && !document.hidden) { try { localStorage.setItem('mz_nofs', '1') } catch { } } }); TG.onEvent('fullscreenFailed', fs) } catch { }
    if (!localStorage.getItem('mz_nofs')) tgFull(true); setTimeout(fs, 400);
  }
  // Telegram manzilga o'z ma'lumotini qo'shadi (#tgWebAppData=...) — routerimiz uchun tozalaymiz
  if (/tgWebApp/.test(location.hash) || GO) history.replaceState(null, '', location.pathname + '#/' + GO);
  // havola orqali Arena xonasiga: t.me/<bot>/<app>?startapp=123456
  const sp = (TG.initDataUnsafe && TG.initDataUnsafe.start_param) || '';
  try { if (/^\d{6}$/.test(sp) && !sessionStorage.getItem('mz_sp')) { sessionStorage.setItem('mz_sp', sp); sessionStorage.setItem('mz_next', '#/live/' + sp) } } catch { }
  try { TG.BackButton.onClick(() => { const a = $('#crumb a'); a ? a.click() : history.back() }) } catch { }
  try { TG.onEvent('themeChanged', () => { if (!localStorage.getItem('mz_theme_set') && window.BG && TG.colorScheme != BG.theme) { BG.toggleTheme(); nav() } tgColors() }) } catch { }
  if (window.BG && !localStorage.getItem('mz_theme_set') && TG.colorScheme && TG.colorScheme != BG.theme) BG.toggleTheme();
  tgColors();
  // tashqi havolalar Telegram ichida to'g'ri ochilsin
  document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a) return; const h = a.getAttribute('href');
    if (/^https:\/\/t\.me\//.test(h)) { e.preventDefault(); try { TG.openTelegramLink(h) } catch { location.href = h } }
    else if (/^https?:/.test(h) && a.target == '_blank') { e.preventDefault(); try { TG.openLink(h) } catch { open(h) } } }, true);
}
// bot xabarlari uchun: Mini App'ni ochgan foydalanuvchi ro'yxatga yoziladi va sayt akkauntiga bog'lanadi (ruxsat oynasi chiqmaydi).
// /start bosganlarni esa Supabase Edge Function "tg-bot" o'zi yozadi.
// Mini App ochilganda: Telegram ma'lumoti (initData) serverda tekshiriladi va akkaunt shu Telegram'ga ulanadi.
async function tgRegister() {
  if (!TG || !SB || !ME || !TG.initData) return; const u = TG.initDataUnsafe && TG.initDataUnsafe.user; if (!u || !u.id) return;
  const k = 'mz_tglink_' + u.id + '_' + UID; try { if (Date.now() - (+localStorage.getItem(k) || 0) < 3 * 864e5) return } catch { }
  try { const s = (await SB.auth.getSession()).data.session; if (!s) return;
    const r = await fetch(`${SUPABASE_URL}/functions/v1/tg-site`, { method: 'POST', headers: { 'content-type': 'application/json', apikey: SUPABASE_KEY, authorization: 'Bearer ' + s.access_token }, body: JSON.stringify({ action: 'link', initData: TG.initData, lang: LANG }) });
    if (r.ok) localStorage.setItem(k, Date.now()) } catch { }
}
function tgBack() { if (!TG) return; try { $('#crumb a') ? TG.BackButton.show() : TG.BackButton.hide() } catch { } }
const shareLink = c => TG_APP ? `${TG_APP}?startapp=${c}` : `${location.origin}${location.pathname}#/live/${c}`;
function shareRoom(c) { const u = `https://t.me/share/url?url=${encodeURIComponent(shareLink(c))}&text=${encodeURIComponent(t('liveShareTxt', { c: c.slice(0, 3) + ' ' + c.slice(3) }))}`;
  if (TG) { try { TG.openTelegramLink(u); return } catch { } } open(u, '_blank', 'noopener') }

/* ---------- ANDROID ILOVASI (android/ papkasi): window.DPApp ---------- */
// Telefon panellari sayt menyusi rangida, telefonning "orqaga" tugmasi saytning o'z "Orqaga"siga ulanadi. Brauzerda NAT = null.
const NAT = window.DPApp || null;
if (NAT) {
  const hex = v => { v = v.trim(); return /^#[0-9a-f]{3}$/i.test(v) ? '#' + [...v.slice(1)].map(c => c + c).join('') : v }; let last = '';
  const bars = () => { const H = document.documentElement, c = getComputedStyle(H), d = H.dataset.theme == 'dark', b = document.body.classList, top = hex(c.getPropertyValue('--solid')), bot = b.contains('tabbed') && !b.contains('focus') && !b.contains('kb') && innerWidth < 860 ? top : hex(c.getPropertyValue('--page')), k = top + bot + d; if (k != last) { last = k; NAT.bars(top, bot, !d) } };
  const mo = new MutationObserver(bars); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); addEventListener('resize', bars); bars();
}
// "orqaga": ochiq oyna yopiladi, keyin oldingi sahifa; bosh sahifada 0 qaytadi va ilova yopiladi
window.dpBack = () => {
  const on = id => { const e = $(id); return e && !e.hidden };
  if (on('#srch') && SRCLOSE) { SRCLOSE(); return 1 } if (on('#modal')) { closeModal(); return 1 } if (on('#umMenu')) { $('#umMenu').hidden = true; return 1 } if (on('#trPanel')) { TR.close(); return 1 } if (on('#lwPop')) { $('#lwPop').hidden = true; return 1 }
  const a = $('#crumb a'); if (a) { a.click(); return 1 } if (location.hash.length > 2 && location.hash != '#/login') { location.hash = ME ? '#/' : '#/login'; return 1 } return 0;
};

function crumb(href, root) {
  const c = $('#crumb'); if (!c) return; c.classList.toggle('root', !!root); if (!href) return c.innerHTML = '';
  c.innerHTML = `<a class="back" href="${href}">${ic('left')}${t('back')}</a>`;
  c.firstChild.onclick = e => { if (location.hash == '#/quiz' && QZ && QZ.i > 0) { e.preventDefault(); ask(t('leaveQuiz')).then(ok => { if (ok) { QZ = null; location.hash = href } }); return } if (location.hash == '#/quiz') QZ = null };
}
const bindEyes = () => document.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => { const i = document.getElementById(b.dataset.eye), show = i.type == 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', show) });
const ICO = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
};
function authView(reg) {
  app.innerHTML = `<div class="auth"><section class="auth-art"><img src="${ph('auth', 1)}" alt="" decoding="async" fetchpriority="high" width="1260" height="600"><div class="auth-tx"><p class="de" lang="de">Deutsch lernen. Neue Perspektiven.</p><h2>${t('lgHero')}</h2><p>${t('lgSub')}</p>${tryBox()}</div></section>
  <div class="card auth-card"><h1>${reg ? t('register') : t('login')}</h1><p class="mute">${reg ? t('welcomeNew') : t('welcomeBack')}</p>
  <form id="f" novalidate><label class="lbl" for="u">${t('lblLogin')}</label><div class="fld"><input type="text" id="u" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
  <label class="lbl" for="p">${t('lblPass')} ${reg ? `<small class="mute">${t('lblPassHint')}</small>` : ''}</label><div class="fld"><input type="password" id="p" autocomplete="${reg ? 'new' : 'current'}-password"><button type="button" class="eye" data-eye="p" aria-label="${t('showPw')}" aria-pressed="false">${ICO.eye}</button></div>
  ${reg ? `<label class="lbl" for="p2">${t('lblPass2')}</label><div class="fld"><input type="password" id="p2" autocomplete="new-password"><button type="button" class="eye" data-eye="p2" aria-label="${t('showPw')}" aria-pressed="false">${ICO.eye}</button></div>` : ''}
  ${reg ? '' : `<p class="fg-row"><a href="#" id="fg">${t('forgot')}</a></p><div id="fgBox" class="fg-box" hidden></div>`}
  <p id="err" class="bad" style="margin:0;min-height:1.2em;font-size:.9rem">${BLOCKED ? t('blocked') : ''}</p><button class="go cta">${reg ? t('create') : t('login')}${ic('right')}</button></form>
  <div class="sw"><span class="mute">${reg ? t('haveAcc') : t('noAcc')}</span> <a href="#/${reg ? 'login' : 'register'}">${reg ? t('login') : t('regNow')}</a></div>
  ${SB ? '' : `<p class="mute" style="margin:10px 0 0"><small>${t('localNote')}</small></p>`}</div></div>`;
  if ($('#fg')) $('#fg').onclick = e => {
    e.preventDefault(); const box = $('#fgBox'); if (!box.hidden) return box.hidden = true; box.hidden = false;
    const u = $('#u').value.trim().toLowerCase();
    box.innerHTML = `${t('rsSteps')}<p class="row" style="gap:8px;margin:8px 0 0"><a class="btn" href="${BOT_URL}?start=parol" target="_blank" rel="noopener">${t('forgotBot')}</a><a class="btn alt" href="#/reset/${encodeURIComponent(u)}">${t('forgotCode')}</a></p>`;
  };
  bindEyes();
  if (!reg && RSDONE) { $('#u').value = RSDONE; $('#err').className = 'ok'; $('#err').textContent = t('rsDone'); RSDONE = null; $('#p').focus() }
  if (!reg && REGDONE) { $('#u').value = REGDONE; $('#err').className = 'ok'; $('#err').textContent = t('regDone'); REGDONE = null; $('#p').focus() }
  $('#f').onsubmit = async e => {
    e.preventDefault(); const u = $('#u').value.trim().toLowerCase(), p = $('#p').value;
    if (!(reg ? LOGIN_OK(u) : /^[a-z0-9_.-]{3,20}$/.test(u))) return $('#err').textContent = t('badLogin');   // eski loginlar bilan kirish buzilmasin
    if (p.length < 6) return $('#err').textContent = t('pwShort');
    if (reg && p != $('#p2').value) return $('#err').textContent = t('pwMismatch');
    const go = $('#f .go'); go.disabled = true; $('#err').textContent = ''; busy(1, reg ? t('creating') : t('signingIn'), true);
    try { await (reg ? DB.signUp(u, p) : DB.signIn(u, p)); await DB.init(); const gx = await guestFlush().catch(() => null); busy(0); let nx = '#/'; try { nx = sessionStorage.getItem('mz_next') || '#/'; sessionStorage.removeItem('mz_next') } catch { } if (gx) nx = gx; history.replaceState(null, '', location.pathname + location.search + nx); route(); pollUnread(); tgRegister() } catch (x) { busy(0); if (x.net) ME = null; go.disabled = false;
      if (x.message == t('regDone')) { REGDONE = u; location.hash = '#/login'; return }   // kirish sahifasi xabarni ko'rsatadi
      $('#err').textContent = x.message }
  };
}
// Bo'lim sahifasi banneri: rasm o'ngda, matn chapda (k — rasm kaliti, <k>-l.webp)
const sHead = (k, de, ttl, sub = '', side = '') => `<section class="bn" style="--bc:${PHC[k] || '#24435e'}"><span class="bn-ph"><img src="${ph(k, 1)}" alt="" width="1260" height="600" decoding="async"></span><div class="bn-tx"><h1>${ttl}</h1><p class="de" lang="de">${de}</p>${sub ? `<p class="bn-s">${sub}</p>` : ''}${side ? `<div class="bn-st">${side}</div>` : ''}</div></section>`;
// Bo'sh holat: rasm + matn + bitta tugma
const emptyBox = (k, txt, href, btn) => `<div class="card empty"><img src="${ph(k)}" alt="" width="660" height="440" loading="lazy"><p>${txt}</p>${href ? `<a class="btn" href="${href}">${btn}</a>` : ''}</div>`;
// Konfetti (faqat yaxshi natijada, bir marta)
function confetti(n = 70) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'cft'; box.setAttribute('aria-hidden', 'true');
  const cs = ['#f5b915', '#d8251c', '#1b1b1b', '#f7d774', '#ff8a7a', '#ffffff'];
  for (let i = 0; i < n; i++) { const s = document.createElement('i'); const x = Math.random() * 100, dx = (Math.random() - .5) * 40, r = Math.random() * 720 - 360, d = 1.6 + Math.random() * 1.4;
    s.style.cssText = `left:${x}vw;background:${cs[i % cs.length]};--dx:${dx}vw;--r:${r}deg;animation-duration:${d}s;animation-delay:${Math.random() * .35}s;${i % 3 ? '' : 'border-radius:50%;'}`; box.appendChild(s) }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3600);
}
let FRESH = null;   // hozirgina saqlangan natija id si — natija sahifasi shunda animatsiya bilan ochiladi
const card = (de, ttl, sub, href, extra = '') => `<a class="hc" href="${href}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${de}</div><b>${ttl}</b><span class="mute">${sub}</span>${extra}</a>`;
const STK = { all: '🔥', vocab: '📚', grammar: '✍', lesen: '📖', saetze: '💬', hoeren: '🎧', artikel: '🎯', arena: '🎮' }, LBC = {}, LBKS = ['all', 'vocab', 'grammar', 'lesen', 'saetze', 'hoeren', 'artikel', 'arena'];
let LBT = 0;   // reyting keshi: 60 soniyada bir yangilanadi
let LBK = 'all', LBP = 'all', LBS = 'all';
const lbKey = (k, p = 'all', s = 'all') => k + '|' + p + '|' + s;
const NF = new Intl.NumberFormat('en-US'), fmtN = n => NF.format(+n || 0).replace(/,/g, LANG == 'en' ? ',' : '\u00a0');   // har chaqiruvda yangi formatter yasalmasin (sekin)
const onDot = d => `<span class="dot${d && Date.now() - new Date(d) < 180000 ? ' on' : ''}" aria-hidden="true"></span>`;
// titullar: kim qaysi bo'limda (hamma vaqt bo'yicha) top-3 da bo'lsa, o'sha stiker. Umumiy tabda hammasi ko'rinadi.
function titlesOf(name, kind) {
  const ks = kind == 'all' ? LBKS : [kind];
  return ks.filter(k => (LBC[lbKey(k)]?.rows || []).filter(x => x.rk <= 3).some(x => x.username == name)).map(k => STK[k]).join('');
}
function leaderboardHtml(d, kind) {
  const tab = (k, lbl) => `<button type="button" class="pill${k == kind ? ' on' : ''}" data-lb="${k}">${lbl}</button>`;
  const sp = (a, v, lbl, cur) => `<button type="button" class="pill sm${v == cur ? ' on' : ''}" data-${a}="${v}">${lbl}</button>`;
  const rows = d?.rows || [], ar = kind == 'arena', vo = kind == 'vocab', mine = d?.me, inTop = mine && rows.some(x => x.username == mine.username);
  const head = `<tr><th>#</th><th>${t('cUser')}</th><th>${t('cPts')}</th>${ar ? `<th>${t('cGames')}</th><th>${t('cWins')}</th>` : `<th>${vo ? t('cMast') : t('cQ')}</th><th>${t('cAcc')}</th>`}</tr>`;
  const cells = x => ar ? `<td>${x.games}</td><td>${x.wins}</td>` : `<td>${vo ? `${x.mastered ?? 0}<small class="mute">/${WORDS.length}</small>` : fmtN(x.q)}</td><td>${x.q ? Math.round(100 * x.c / x.q) : 0}%</td>`;
  const row = (x, me) => { const tl = titlesOf(x.username, kind); return `<tr class="lbr${x.rk == 1 ? ' top1' : ''}${me ? ' me' : ''}" tabindex="0" data-u="${esc(x.username)}"><td><span class="rank${x.rk <= 3 ? ' r' + x.rk : ''}">${x.rk}</span></td><td>${onDot(x.last_active)}${nameHtml(x)}${tl ? ` <span class="stk" title="${t('titles')}">${tl}</span>` : ''}</td><td class="nw"><b>${fmtN(x.pts)}</b></td>${cells(x)}</tr>` };
  return `<div class="card lb"><h2>${ic('trophy')}${t('leader').replace(/^\S+ /, '')} <span class="de" lang="de">Bestenliste</span></h2>
  <div class="row lbtabs">${tab('all', '🔥 ' + t('lbAll'))}${tab('vocab', '📚 ' + t('lbVocab'))}${tab('grammar', '✍ ' + t('lbGram'))}${tab('lesen', '📖 ' + t('lbLesen'))}${tab('saetze', '💬 ' + t('lbSaetze'))}${tab('hoeren', '🎧 ' + t('lbHoeren'))}${tab('artikel', '🎯 ' + t('lbArt'))}${tab('arena', '🎮 ' + t('lbArena'))}</div>
  <div class="row lbper"><span class="seg">${sp('lp', 'all', t('lbPAll'), LBP)}${sp('lp', 'week', t('lbPWeek'), LBP)}${sp('lp', 'month', t('lbPMonth'), LBP)}</span><span class="seg">${sp('ls', 'all', t('lbSAll'), LBS)}${sp('ls', 'friends', t('lbSFr'), LBS)}</span></div>
  <p class="mute lbsub">${t(ar ? 'lbSubArena' : 'lbSubAll')}</p>
  ${!d ? '<p class="mute">…</p>' : d.err ? `<p class="bad">${esc(d.err)}</p>` : rows.length ? `<div style="overflow-x:auto"><table>${head}${rows.map(x => row(x, mine && x.username == mine.username)).join('')}${mine && !inTop ? `<tr class="lbgap"><td colspan="5">⋯</td></tr>${row(mine, 1)}` : ''}</table></div>` : `<p class="mute">${LBS == 'friends' ? t('lbFrEmpty') : t('lbEmpty')}</p>`}
  ${d && !d.err && !mine ? `<p class="mute lbsub" style="margin-top:10px">${t('lbNotIn')}</p>` : ''}
  <details class="lbhow"><summary>${t('lbHow')}</summary>${t('lbHowTxt')}</details></div>`;
}
async function loadLeaderboard(kind = LBK) {
  const box = $('#lb'); if (!box || !SB) return; LBK = kind;
  if (Date.now() - LBT > 60000) { Object.keys(LBC).forEach(k => delete LBC[k]); LBT = Date.now() }
  const cur = lbKey(kind, LBP, LBS), want = [cur, ...LBKS.map(k => lbKey(k))].filter((k, i, a) => a.indexOf(k) == i && !LBC[k]);
  if (!LBC[cur]) { box.innerHTML = leaderboardHtml(null, kind); bindLeaderboard(box) }
  if (want.length) {
    const rs = await Promise.all(want.map(k => { const [a, b, c] = k.split('|'); return SB.rpc('leaderboard2', { p_kind: a, p_period: b, p_scope: c }) }));
    rs.forEach((r, i) => { if (r.error) { if (want[i] == cur) LBC[cur] = { err: errMsg(r.error) }; return } LBC[want[i]] = r.data; if (r.data && 'gold' in r.data) GOLD = r.data.gold || null });
  }
  const me0 = LBC[lbKey('all')]?.me; if (me0) { jset('mz_melb_' + ME, { p: me0.pts, r: me0.rk }); const el = $('#hroSt'); if (el) el.innerHTML = heroStats() }
  if (!$('#lb') || LBK != kind || cur != lbKey(LBK, LBP, LBS)) return; box.innerHTML = leaderboardHtml(LBC[cur] || { rows: [] }, kind); bindLeaderboard(box);
}
function bindLeaderboard(box) {
  const open = tr => {
    const next = tr.nextElementSibling, had = next?.classList.contains('act'); box.querySelectorAll('tr.act').forEach(r => r.remove()); if (had) return;
    tr.insertAdjacentHTML('afterend', `<tr class="act"><td colspan="5"><a class="btn" href="#/u/${encodeURIComponent(tr.dataset.u)}">${ADMIN ? t('editProfile') : t('viewProfile')} →</a></td></tr>`);
  };
  box.onclick = e => {
    const b = e.target.closest('[data-lb]'); if (b) return loadLeaderboard(b.dataset.lb);
    const p = e.target.closest('[data-lp]'); if (p) { LBP = p.dataset.lp; return loadLeaderboard(LBK) }
    const s = e.target.closest('[data-ls]'); if (s) { LBS = s.dataset.ls; return loadLeaderboard(LBK) }
    const tr = e.target.closest('tr.lbr'); if (tr) open(tr);
  };
  box.onkeydown = e => { const tr = e.target.closest('tr.lbr'); if (tr && (e.key == 'Enter' || e.key == ' ')) { e.preventDefault(); open(tr) } };
}


/* ---------- KUN SO'ZI ----------
   Har kuni (Toshkent sanasi) bitta so'z. Xuddi shu hisob botda ham (supabase/functions/tg-bot: dayWord, dayExample) —
   ikkalasini birga o'zgartiring, aks holda saytdagi va botdagi so'z har xil bo'ladi. */
const tashDate = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
function dayWord(date, V) {
  const pool = V.filter(w => w.de.length <= 32 && w.de.replace(/\(.*?\)/g, '').trim().length >= 4 && !/\.\.\.|…/.test(w.de));
  let h = 2166136261; for (const c of date) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return pool[h % pool.length];
}
function dayHead(w) {   // gapdan qidiriladigan so'z
  const m = w.de.match(/^(?:der|die|das) ([A-ZÄÖÜ][\wäöüß-]*)/);
  if (m) return { re: new RegExp('(^|[^\\p{L}])' + m[1] + (m[1].length >= 4 ? '(?:e|en|n|s|er|es|ern)?' : '') + '(?![\\p{L}])', 'u') };
  const x = w.de.split(/ \/ |,/)[0].replace(/\(.*?\)/g, '').trim().split(' ').pop();
  return x && x.length > 2 ? { re: new RegExp('(^|[^\\p{L}])' + x + '(?![\\p{L}])', 'iu') } : null;
}
function dayExample(w, S) {   // S: [{u, de, uz, ru, en}] — avval shu darsdan
  const h = dayHead(w); if (!h) return null;
  const xs = S.filter(s => h.re.test(s.de)); return xs.find(s => s.u == w.u) || xs[0] || null;
}
function kwCard() {
  const w = dayWord(tashDate(), WORDS); if (!w) return '';
  const ex = dayExample(w, SZL);
  return `<div class="card kw rv"><div class="kw-l"><small>${ic('cal')}${t('kwT')}</small><div class="kw-w" lang="de">${artHtml(w.de)}</div><div class="kw-tr">${esc(w[LANG] || w.uz)}</div></div>
  <div class="kw-r"><button type="button" class="say" data-wid="${w.id}" data-sayw="${esc(w.de.split(/,| \/ /)[0])}" aria-label="${esc(w.de)}">${ic('vol')}</button>${ex ? `<p><span lang="de">${esc(ex.de)}</span><small>${esc(ex[LANG] || ex.uz)}</small></p>` : ''}</div></div>`;
}
// ---- bosh sahifa: hero (kunduzi va kechasi bir xil manzara), kunlik dars, qidiruv, o'rganish banneri, bo'limlar ----
const heroPic = (m, c) => `<picture class="${c}"><source media="(max-width:859px)" srcset="assets/ph/hero-${m}-m.webp"><img src="assets/ph/hero-${m}-d.webp" alt="" decoding="async" fetchpriority="high"></picture>`;
const heroStats = () => { const l = LS('mz_melb_' + ME, null), n = ATT.length + EXATT.length; return (l ? `<span><b>${fmtN(l.p)}</b> ${t('stBall')}</span>` : '') + `<span><b>${n}</b> ${t('stTest')}</span>` + (l && l.r ? `<span><b>${t('stRank', { n: l.r })}</b></span>` : '') };
function heroHtml() {
  const dk = !window.BG || BG.theme == 'dark', nw = !ATT.length && !EXATT.length;
  return `<section class="hro" id="hro" data-h="${dk ? 'n' : 'd'}"><div class="hro-ph" aria-hidden="true">${heroPic(dk ? 'night' : 'day', dk ? 'n' : 'd')}<i class="hro-sh"></i></div><div class="hro-tx"><p class="de" lang="de">${nw ? 'Herzlich willkommen,' : 'Willkommen zurück,'}</p><h1>${esc(ME)}</h1><p class="hro-st" id="hroSt">${heroStats()}</p></div></section>`;
}
function heroTheme() {   // mavzu almashganda ikkinchi rasm yuklanadi va kun ↔ tun silliq almashadi
  const h = $('#hro'); if (!h) return; const c = BG.theme == 'dark' ? 'n' : 'd', box = h.firstElementChild, go = () => { h.dataset.h = c };
  if (box.querySelector('.' + c)) return go(); box.insertAdjacentHTML('afterbegin', heroPic(c == 'n' ? 'night' : 'day', c)); const im = box.querySelector('.' + c + ' img'); im.complete ? requestAnimationFrame(go) : im.onload = im.onerror = () => requestAnimationFrame(go);
}
const pcOf = (n, m) => m ? Math.round(100 * n / m) : 0;
function home() {
  if (!planGet() && !ATT.length && !EXATT.length && !sessionStorage.getItem('mz_oblater')) return location.replace('#/start');   // yangi foydalanuvchi: avval 3 ta savol
  const sm = summary(mine()), m = mistakeIds().length, due = srsDue().length, gl = CHAIN(planGet()?.book || 'a').flatMap(b => gLessons(b).map(l => [b, l.u])), gp = gl.filter(([b, u]) => (gBestOf(mine(), b, u) ?? 0) >= 80).length;
  const lb = LB.filter(b => !b.soon).flatMap(b => LLS(b.id).map(l => [b.id, l.u])), lp = lb.filter(([b, u]) => (lBest(mine(), b, u) ?? 0) >= 80).length;
  const ts = [pt('exam', t('tExam'), 'Prüfung', t('tExamS', { n: EX.v.length }), '#/exam'), pt('vocab', t('vocab'), 'Wortschatz', t('tVocabS', { n: fmtN(WORDS.length) }), '#/vocab', sm.mastered ? { pc: pcOf(sm.mastered, WORDS.length), foot: `${sm.mastered} ${t('tMastered')}` } : {}),
    pt('grammar', t('grammar'), 'Grammatik', t('tGramS', { n: BOOKS.reduce((n, b) => n + gLessons(b.id).length, 0) }), '#/grammar', gp ? { pc: pcOf(gp, gl.length), foot: `${gp} / ${gl.length}` } : {}), pt('lesen', t('lesen'), 'Lesen', t('tLesenS'), '#/lesen', lp ? { pc: pcOf(lp, lb.length), foot: `${lp} / ${lb.length}` } : {}),
    pt('saetze', t('szT'), 'Sätze', t('tSzS', { n: SZL.length }), '#/saetze'), pt('hoeren', t('hrT'), 'Hören', t('tHrS', { n: HRL.length }), '#/hoeren'), pt('artikel', t('tArt'), 'Der · Die · Das', t('tArtS'), '#/artikel'),
    pt('arena', 'Arena', 'Live battle', t('tArenaS'), '#/live', { badge: `<span class="dot-on"></span><span id="lvOnN">${ONLINE_N != null ? t('liveOnlineN', { n: ONLINE_N }) : '…'}</span>` }),
    pt('fehler', t('tFix'), 'Fehler', m ? t('tFixS', { n: m }) : t('tFix0'), '#/mistakes'), pt('review', t('srsT'), 'Wiederholen', due ? t('tRevS', { n: due }) : t('tRev0'), '#/review'),
    pt('friends', t('fr'), 'Freunde', t('tFrS'), '#/friends', FRIN ? { badge: '+' + FRIN, hot: 1 } : {}), pt('results', t('results'), 'Ergebnisse', t('tResS', { n: sm.tests + EXATT.length }), '#/results')];
  app.innerHTML = `${heroHtml()}${dayCard()}<button type="button" class="sr" data-sr>${ic('search')}<span>${t('srPh')}</span><kbd>/</kbd></button>${learnBanner()}
  <h2 class="sec-h">${t('secH')} <span class="de" lang="de">Alles üben</span></h2><div class="btg">${ts.map((h, i) => h.replace('class="pt', `class="pt rv`).replace('style="', `style="--i:${i % 4};`)).join('')}</div>
  ${ADMIN ? `<a class="adm-l" href="#/admin">${ic('shield')}<b>${t('admin')}</b><span>${roleName(PROF?.role)}</span>${ic('cr')}</a>` : ''}${kwCard()}${nyBanner()}${instCard()}<div id="lb"></div>`;
  if (SB) { loadLeaderboard(LBK); setTimeout(async () => { const n = await onlineCount(), el = $('#lvOnN'); if (el && n != null) el.textContent = t('liveOnlineN', { n }) }, 0) }
  reveal();
}
/* ---------- AQLLI TAKRORLASH (Leitner) ----------
   Har so'z qutida turadi (1–6). To'g'ri javob — keyingi quti (lekin muddati kelmasdan qayta to'g'ri topilsa, quti oshmaydi),
   xato — 1-quti. Qayta ko'rish muddati: 1, 2, 4, 8, 16, 32 kun. Ma'lumot foydalanuvchining Wortschatz testlaridan hisoblanadi. */
const SRS_D = [0, 1, 2, 4, 8, 16, 32], DAY = 864e5;
let SRSC = null;
function srsCalc(att) {
  const st = {}, xs = att.filter(a => !['grammar', 'lesen', 'saetze', 'hoeren', 'artikel', 'bonus', 'live'].includes(a.mode)).slice().sort((a, b) => new Date(a.created) - new Date(b.created));
  for (const a of xs) { const ts = +new Date(a.created);
    for (const r of a.answers || []) { if (typeof r.id != 'number' || !WMAP[r.id] || r.d == 'g') continue; const x = st[r.id] || (st[r.id] = { b: 0, last: 0, n: 0, w: 0 });
      x.n++; if (r.ok) { if (x.b == 0 || ts - x.last >= SRS_D[x.b] * .5 * DAY) x.b = Math.min(x.b + 1, 6) } else { x.b = 1; x.w++ } x.last = ts } }
  return st;
}
function srsState() { const att = mine(), key = ME + ':' + att.length + ':' + (att[0]?.id ?? ''); if (!SRSC || SRSC.key != key) SRSC = { key, st: srsCalc(att) }; return SRSC.st }
const srsDueAt = x => x.last + SRS_D[x.b] * DAY;
const srsDue = (now = Date.now()) => srsDueOf(srsState(), now);
function srsDueOf(st, now) { return Object.entries(st).filter(([, x]) => x.b > 0 && srsDueAt(x) <= now).sort((a, b) => (now - srsDueAt(b[1])) / SRS_D[b[1].b] - (now - srsDueAt(a[1])) / SRS_D[a[1].b] || a[1].b - b[1].b).map(([id]) => +id) }
let RV = { cnt: 20, mode: 'choice', dir: 'mix', lang: LANG };
try { Object.assign(RV, JSON.parse(localStorage.getItem('mz_rv') || '{}')) } catch { }
function reviewPage() {
  const st = srsState(), ids = Object.keys(st), due = srsDue(), L = RV.lang.toUpperCase();
  const box = [1, 2, 3, 4, 5, 6].map(b => ids.filter(id => st[id].b == b).length), mx = Math.max(1, ...box);
  const nx = Object.values(st).filter(x => x.b > 0 && srsDueAt(x) > Date.now()).map(srsDueAt).sort((a, b) => a - b)[0];
  const RP = (txt, on, k, v) => `<button type="button" class="pill${on ? ' on' : ''}" data-rk="${k}" data-v="${v}">${txt}</button>`;
  if (!ids.length) { app.innerHTML = sHead('review', 'Wiederholen', t('srsT'), t('srsSub')) + emptyBox('l1', t('srsEmpty'), '#/', t('dlK')); return }
  app.innerHTML = `${sHead('review', 'Wiederholen', t('srsT'), t('srsSub'))}
  <div class="card"><h2>${t('srsBoxes')}</h2><div class="srs-boxes">${box.map((n, i) => `<div class="srs-b"><div class="srs-bar">${n ? `<i style="height:${Math.max(4, Math.round(100 * n / mx))}%"></i>` : ''}</div><b>${n}</b><small>${i == 5 ? '★' : '#' + (i + 1)}<br>${SRS_D[i + 1]}${t('srsD')}</small></div>`).join('')}</div>
  <p class="mute" style="font-size:.88rem;margin:8px 0 0">${t('srsHow')}</p></div>
  <div class="card">${due.length ? `<h2>${t('srsDue', { n: due.length })}</h2>
  <h3>${t('s2').replace(/^\d+\.\s*/, '')}</h3><div class="row">${RP("O'zbek", RV.lang == 'uz', 'lang', 'uz')}${RP('Русский', RV.lang == 'ru', 'lang', 'ru')}${RP('English', RV.lang == 'en', 'lang', 'en')}</div>
  <h3>${t('s3').replace(/^\d+\.\s*/, '')}</h3><div class="row">${RP('DE → ' + L, RV.dir == 'a', 'dir', 'a')}${RP(L + ' → DE', RV.dir == 'b', 'dir', 'b')}${RP('DE ⇄ ' + L, RV.dir == 'mix', 'dir', 'mix')}</div>
  <h3>${t('s4').replace(/^\d+\.\s*/, '')}</h3><div class="row">${RP('🔘 ' + t('mChoice'), RV.mode == 'choice', 'mode', 'choice')}${RP('⌨ ' + t('mType'), RV.mode == 'type', 'mode', 'type')}${RP('🃏 ' + t('cdT'), RV.mode == 'cards', 'mode', 'cards')}</div>
  <h3>${t('s6').replace(/^\d+\.\s*/, '')}</h3><div class="row">${[10, 20, 30].map(n => RP(n, RV.cnt == n, 'cnt', n)).join('')}${RP(t('all') + ` (${due.length})`, RV.cnt == 0, 'cnt', 0)}</div>
  <p class="row go-bar"><span class="mute">${t('srsDue', { n: due.length })}</span><button type="button" id="rvGo">${t('start')}</button></p>`
    : `<h2>✅ ${t('srsClear')}</h2><p class="mute" style="margin:0">${nx ? t('srsNext', { d: fmt(new Date(nx).toISOString()) }) : ''}</p><p style="margin-bottom:0"><a class="btn alt" href="#/vocab">${t('vocab')}</a></p>`}</div>`;
  app.onclick = e => { const b = e.target.closest('[data-rk]'); if (!b) return; const k = b.dataset.rk; RV[k] = k == 'cnt' ? +b.dataset.v : b.dataset.v; localStorage.setItem('mz_rv', JSON.stringify(RV)); reviewPage() };
  if ($('#rvGo')) $('#rvGo').onclick = () => startReview();
}
function startReview() {
  let ids = srsDue(); if (RV.cnt) ids = ids.slice(0, RV.cnt); if (!ids.length) return;
  const ws = ids.map(id => WMAP[id]).filter(Boolean);
  if (RV.mode == 'cards') return startCards(ws, { from: 'review' });
  const L = RV.lang, qs = shuffle(ws.slice()).map(w => {
    const d = RV.dir == 'a' ? 'de-' + L : RV.dir == 'b' ? L + '-de' : (Math.random() < .5 ? 'de-' + L : L + '-de'), [f, to] = d.split('-'), a = w[to], bw = bookWords(bookOf(w));
    const it = { id: w.id, dir: d, q: w[f], a, acc: accepts(a, to), emoji: w.e };
    if (RV.mode == 'choice') Object.assign(it, mkOpts(w, [bw, WORDS], 3, to));
    return it;
  });
  QZ = { qs, o: { kind: 'review', mode: RV.mode, lang: L, dir: RV.dir, book: bookOf(ws[0]), units: new Set() }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}

/* ---------- KARTOCHKALAR: chapga/o'ngga surish ---------- */
let CD = null;
function startCards(ws, o = {}) { CD = { ws: o.keep ? ws.slice() : shuffle(ws.slice()), n0: ws.length, i: 0, know: [], dont: [], flip: false, o, lang: o.lang || (o.from == 'review' ? RV.lang : S.lang) }; location.hash = '#/cards' }
function cardsPage() {
  if (!CD) return location.hash = '#/vocab';
  const C = CD, w = C.ws[C.i], L = C.lang;
  if (!w && C.o.from == 'plan') {   // kunlik dars: yangi so'zlar ko'rildi → darhol tekshiruv
    const ws = C.ws.filter((x, i, a) => a.indexOf(x) == i);
    app.innerHTML = `<section class="nx big"><span class="nx-i">${ic('check')}</span><div><small>${t('dlK')}</small><b>${t('cdNewT')}</b><p>${t('cdNewS', { n: ws.length * 2 })}</p></div><button type="button" class="cta pulse" id="cdPl">${t('cdNewGo')}${ic('right')}</button></section>`;
    $('#cdPl').onclick = () => planQuiz(ws, null, 'new'); $('#cdPl').focus(); return;
  }
  if (!w) {
    const dont = [...new Set(C.dont)].map(id => WMAP[id]).filter(Boolean);
    app.innerHTML = `<div class="card cd-end"><h1 style="margin-top:0">🃏 ${t('cdDone')}</h1><div class="tiles">${tile('✅ ' + C.know.length, t('cdKnow'))}${tile('🤔 ' + C.dont.length, t('cdDont'))}</div>
    ${dont.length ? `<div class="tw" style="margin-top:12px"><table>${dont.map(x => `<tr><td>${em(x.e)}</td><td><b lang="de">${artHtml(x.de)}</b></td><td>${esc(x[L])}</td></tr>`).join('')}</table></div>` : ''}
    <p class="row" style="gap:8px">${dont.length ? `<button type="button" id="cdAgain">🔁 ${t('cdAgain', { n: dont.length })}</button><button type="button" class="alt" id="cdTest">✍ ${t('cdTest')}</button>` : ''}<a class="btn alt" href="${C.o.from == 'review' ? '#/review' : C.o.url || '#/words/' + S.book}">${t('back')}</a></p></div>`;
    if ($('#cdAgain')) $('#cdAgain').onclick = () => startCards(dont, C.o);
    if ($('#cdTest')) $('#cdTest').onclick = () => { const L2 = L, qs = dont.map(x => { const a = x[L2], bw = bookWords(bookOf(x)); return { id: x.id, dir: 'de-' + L2, q: x.de, a, acc: accepts(a, L2), emoji: x.e, ...mkOpts(x, [bw, WORDS], 3, L2) } });
      QZ = { qs, o: { kind: 'review', mode: 'choice', lang: L2, dir: 'a', book: bookOf(dont[0]), units: new Set() }, i: 0, res: [], done: false }; location.hash = '#/quiz' };
    return;
  }
  app.innerHTML = `<div class="sz-top"><span><b>${C.i + 1} / ${C.ws.length}</b> · 🃏 ${t('cdT')}</span><span class="row" style="gap:6px"><span class="chip ok">✅ ${C.know.length}</span><span class="chip bad">🤔 ${C.dont.length}</span></span></div>
  <div class="bar"><i style="width:${C.i / C.ws.length * 100}%"></i></div>
  <div class="cd-stage"><div class="cd" id="cd" tabindex="0" role="button" aria-label="${t('cdFlip')}"><div class="cd-in${C.flip ? ' fl' : ''}">
    <div class="cd-f cd-front"><div class="cd-e">${w.e || ''}</div><div class="cd-w" lang="de">${artHtml(w.de)}</div><button type="button" class="say" data-wid="${w.id}" data-sayw="${esc(w.de.split(/,| \/ /)[0])}" aria-label="🔊">🔊</button><small class="mute">${t('cdTap')}</small></div>
    <div class="cd-f cd-back"><div class="cd-e">${w.e || ''}</div><div class="cd-tr">${esc(w[L] || w.uz)}</div><div class="mute" lang="de">${esc(w.de)}</div><small class="mute">${bookName(bookOf(w))} · L${w.u}</small></div>
  </div><div class="cd-stamp k">${t('cdKnow')}</div><div class="cd-stamp d">${t('cdDont')}</div></div></div>
  <div class="cd-btns"><button type="button" class="alt cd-no" id="cdNo">🤔 ${t('cdDont')}</button><button type="button" class="alt" id="cdFl">↻</button><button type="button" class="cd-yes" id="cdYes">✅ ${t('cdKnow')}</button></div>
  <p class="mute" style="text-align:center;font-size:.82rem">${t('cdHint')}</p>`;
  const el = $('#cd'), go = know => { if (C.busy) return; C.busy = true; (know ? C.know : C.dont).push(w.id); if (!know && C.o.from == 'plan' && C.ws.length < C.n0 * 2 && !C.ws.slice(C.i + 1).includes(w)) C.ws.push(w); hap(know ? 'ok' : 'bad'); el.style.transition = 'transform .25s ease, opacity .25s'; el.style.transform = `translateX(${know ? 120 : -120}%) rotate(${know ? 12 : -12}deg)`; el.style.opacity = '0'; setTimeout(() => { C.i++; C.flip = false; C.busy = false; if (location.hash == '#/cards') cardsPage() }, 230) };
  const flip = () => { C.flip = !C.flip; el.querySelector('.cd-in').classList.toggle('fl', C.flip) };
  $('#cdYes').onclick = () => go(true); $('#cdNo').onclick = () => go(false); $('#cdFl').onclick = flip;
  let x0 = null, y0 = 0, dx = 0, moved = false;
  el.onpointerdown = e => { if (e.target.closest('.say')) return; x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false; el.setPointerCapture?.(e.pointerId); el.style.transition = 'none' };
  el.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; el.classList.toggle('sk', dx > 60); el.classList.toggle('sd', dx < -60) };
  el.onpointerup = el.onpointercancel = e => { if (x0 == null) return; x0 = null; el.classList.remove('sk', 'sd');
    if (Math.abs(dx) > 90) return go(dx > 0); el.style.transition = 'transform .2s'; el.style.transform = ''; if (!moved && !e.target.closest('.say')) flip() };
  document.onkeydown = e => { if (location.hash != '#/cards') return document.onkeydown = null; if (e.key == 'ArrowRight') go(true); else if (e.key == 'ArrowLeft') go(false); else if (e.key == ' ' || e.key == 'Enter') { e.preventDefault(); flip() } };
}
/* ---------- PWA: service worker va "Ilovani o'rnatish" ---------- */
let INST = null;
const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1);
const STANDALONE = () => !!window.DPApp || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const canInstall = () => !STANDALONE() && (!TG || IOS || ANDROID);   // Telegram ichida — faqat telefonda
function instCard() {   // "Telefoningizga o'rnating" banneri → #/app
  if (NAT && NAT.version() < APK.v) return `<div class="card inst rv" id="instCard"><img src="assets/icon-192.png" alt="" width="52" height="52"><div><b>${t('apUpT')}</b><small>${t('apBanS')}</small></div><a class="btn" href="#/app">${t('apUp')}</a></div>`;
  if (!canInstall()) return ''; try { if (localStorage.getItem('mz_inst_x')) return '' } catch { }
  return `<div class="card inst rv" id="instCard"><img src="assets/icon-192.png" alt="" width="52" height="52"><div><b>${t('apBan')}</b><small>${t('apBanS')}</small></div><a class="btn" href="#/app">${t('apHow')}</a><button type="button" class="x" id="instX" aria-label="${t('trClose')}">${ic('x')}</button></div>`;
}
function doInstall() {
  if (!INST) return location.hash = '#/app';
  INST.prompt(); INST.userChoice.then(r => { if (r.outcome == 'accepted') { INST = null; $('#instCard')?.remove(); nav(); if (location.hash == '#/app') appPage() } }).catch(() => { });
}
document.addEventListener('click', e => {
  if (e.target.closest('#instX')) { try { localStorage.setItem('mz_inst_x', '1') } catch { } $('#instCard')?.remove() }
});
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INST = e; if (location.hash == '#/app') appPage() });
addEventListener('appinstalled', () => { INST = null; $('#instCard')?.remove() });
if ('serviceWorker' in navigator && !TG && (location.protocol == 'https:' || location.hostname == 'localhost'))
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
function setup(err) {
  const ws = bookWords(S.book).filter(w => S.units.has(w.u)).length, L = S.lang.toUpperCase();
  app.innerHTML = `${tabs('test')}${err ? `<p class="bad">${err}</p>` : ''}
  <div class="card"><h2>${t('s1')}</h2>${unitPills()}
  <h2>${t('s2')}</h2>${langPills()}
  <h2>${t('s3')}</h2><div class="qtg">${QT('DE → ' + L, t('dA'), S.dir == 'a', 'dir', 'a')}${QT(L + ' → DE', t('dB'), S.dir == 'b', 'dir', 'b')}${QT('DE ⇄ ' + L, t('dM'), S.dir == 'mix', 'dir', 'mix')}</div>
  <h2>${t('s4')}</h2><div class="qtg">${QT('🔘 ' + t('mChoice'), t('mChoiceD'), S.mode == 'choice', 'mode', 'choice')}${QT('⌨ ' + t('mType'), t('mTypeD'), S.mode == 'type', 'mode', 'type')}</div>
  ${S.mode == 'choice' ? `<h2>${t('s5')}</h2><div class="row">${[4, 6, 8, 10, 12].map(n => P(n, S.n == n, 'n', n)).join('')}</div>` : ''}
  <h2>${t('s6')}</h2><div class="row">${[10, 20, 30, 50].map(n => P(n, S.cnt == n, 'cnt', n)).join('')}${P(t('all'), S.cnt == 0, 'cnt', 0)}</div>
  <p class="row">${P(t('emo'), S.emo, 'emo', 1)}${P(t('onlyM'), S.onlyM, 'onlyM', 1)}</p>
  <p class="row go-bar"><span class="mute">${t('summary', { u: S.units.size, w: ws })}</span><button type="button" data-act="start">${t('start')}</button></p></div>`;
  bindPick(() => setup(), () => startQuiz(S));
}
function words() {
  const ws = bookWords(S.book).filter(w => S.units.has(w.u));
  app.innerHTML = `${tabs('words')}<div class="card"><h2>${t('s1')}</h2>${unitPills()}<h2>${t('s2')}</h2>${langPills()}${ws.length ? `<p style="margin-bottom:0"><button type="button" id="cdGo">🃏 ${t('cdT')} (${ws.length})</button></p>` : ''}</div>
  <div class="card"><div class="tw"><table>${ws.map(w => `<tr><td class="mute">L${w.u}</td><td>${em(w.e)}</td><td><b lang="de">${artHtml(w.de)}</b></td><td>${esc(w[S.lang])}</td><td><button type="button" class="say" data-wid="${w.id}" data-sayw="${esc(w.de.split(/,| \/ /)[0])}" aria-label="🔊">🔊</button></td></tr>`).join('')}</table></div></div>`;
  bindPick(() => words(), () => { });
  if ($('#cdGo')) $('#cdGo').onclick = e => { e.stopPropagation(); startCards(ws, { from: 'words' }) };
}
/* ---------- so'z toifalari: variantlar bir mavzudan bo'lsin (masalan, "der Donnerstag" — 4 ta hafta kuni) ----------
   Kalit — so'zning bosh shakli (artiklsiz, kichik harf). Otlar artiklsiz, qolganlari (fe'l, sifat, ibora) "~" bilan.
   Ro'yxatda yo'q so'z uchun turkum bo'yicha guruh olinadi: ot, fe'l, ibora yoki boshqa. Yangi so'z qo'shilsa, kerak bo'lsa shu yerga ham yozing. */
const CATS = {
  weekday: 'montag,dienstag,mittwoch,donnerstag,freitag,samstag,sonntag',
  daytime: 'morgen,vormittag,mittag,nachmittag,abend,nacht',
  month: 'januar,februar,märz,april,mai,juni,juli,august,september,oktober,november,dezember',
  season: 'frühling,sommer,herbst,winter',
  timeu: 'jahr,monat,woche,tag,stunde,minute,uhr,tageszeit,jahreszeit,wochenende,zeit,viertel,~halb sechs',
  number: '~eins,~zwei,~drei,~vier,~fünf,~sechs,~sieben,~acht,~neun,~zehn,~zwanzig,~hundert,million',
  color: '~rot,~blau,~gelb,~grün,~schwarz,~weiß,~braun,~orange,~grau,~hell-,~dunkel-',
  family: 'mutter,vater,eltern,bruder,schwester,geschwister,sohn,tochter,großvater,großmutter,großeltern,onkel,tante,enkel,enkelin,oma,opa,mama,papa,ehemann,ehefrau,ehepaar,kind',
  people: 'herr,frau,mann,dame,freund,kollege,chef,kunde,geschäftspartner,junge,mädchen,deutsche,team',
  job: 'lehrer,lehrerin,student,schüler,arzt,ingenieur,journalist,schauspieler,kellner,architekt,sekretärin,friseur,verkäufer',
  country: 'deutschland,österreich,schweiz,frankreich,italien,spanien,polen,indien,~deutschland,~österreich',
  geo: 'land,hauptstadt,stadt,norden,osten,süden,westen,mitte,~süd-,~nord-',
  lang: '~deutsch,~englisch,~russisch,~französisch,~spanisch,~italienisch',
  study: 'sprache,fremdsprache,buchstabe,alphabet,fehler,beispiel,hausaufgabe,deutschkurs,perfekt,kurs,intensivkurs,test,übung,diktat,text,unterricht,schule,grundschule,klasse,mathematik,buch,brief',
  data: 'familie,beruf,name,vorname,familienname,familienstand,alter,telefonnummer,nummer,zahl,adresse,straße,postleitzahl,geburtsort,wohnort,anmeldung,formular,visitenkarte',
  status: '~verheiratet,~ledig,~geschieden,~verwitwet,~schwanger,~geboren',
  furniture: 'tisch,stuhl,schrank,bett,sofa,sessel,teppich,kühlschrank,herd,lampe,fernseher,schreibtisch,badewanne,dusche,regal',
  room: 'wohnung,zimmer,küche,bad,flur,toilette,balkon,wohnzimmer,haus,garten,garage,apartment,raum,stock,kinderzimmer',
  adj: '~gut,~groß,~klein,~lang,~schön,~hässlich,~modern,~praktisch,~teuer,~billig,~günstig,~schlecht,~leicht,~schwer,~rund,~eckig,~neu,~schnell,~einfach,~lecker,~fleißig,~langweilig,~interessant,~nett,~lustig,~alt,~hell,~dunkel,~schmal,~breit,~hoch,~richtig,~falsch,~toll,~super,~prima,~müde,~krank,~fertig,~pünktlich,~lieb,~wichtig,~angenehm,~dumm,~international,~privat,~möbliert,~geöffnet,~geschlossen,~total,~ganz',
  weather: 'wetter,sonne,wolke,regen,schnee,wind,temperatur,grad,wetterbericht,~sonnig,~warm,~windig,~kalt,~bewölkt,~heiß,~regnen,~schneien,~scheinen',
  money: 'preis,euro,cent,sonderangebot,rechnung,miete,prospekt,~kosten,~bezahlen,~kaufen,~verkaufen',
  measure: 'kilo,gramm,pfund,liter,meter,zentimeter,quadratmeter,kilometer',
  thing: 'schlüssel,tasche,brille,flasche,glas,wanduhr,feuerzeug,kugelschreiber,stift,postkarte,briefmarke,regenschirm,tasse,souvenir,handtuch,geschenk,zeitung,speisekarte,dose,würfel,foto',
  material: 'papier,metall,plastik,holz,material',
  tech: 'handy,e-mail,telefon,laptop,bildschirm,maus,drucker,radio,fotoapparat,fernsehen,computer,smartphone,internet,tv',
  place: 'büro,firma,kino,theater,museum,restaurant,disco,hotel,park,laden,supermarkt,bäckerei,geschäft,bibliothek,praxis,kita,kindergarten,schwimmbad',
  station: 'bahnhof,hauptbahnhof,bahnsteig,gleis,haltestelle,flughafen',
  transport: 'bus,u-bahn,s-bahn,straßenbahn,taxi,flugzeug,zug,auto,fahrrad',
  travel: 'gepäck,koffer,reise,dienstreise,weg,ausflug,eintritt',
  event: 'termin,einladung,absage,konzert,fest,hochzeit,neujahr,party,geburtstag,präsentation',
  food: 'brot,brötchen,butter,käse,schinken,ei,kartoffel,reis,fisch,fleisch,salat,suppe,pizza,kuchen,schokolade,salz,apfel,orange,banane,mehl,zucker,pfannkuchen,birne,tomate,joghurt,zwiebel,wurst,würstchen,hackfleisch,sahne,obst,gemüse,lebensmittel,pfeffer,hamburger,pommes frites,ketchup,eis',
  drink: 'milch,kaffee,tee,apfelsaft,saft,wein,bier,mineralwasser,wasser,cola',
  meal: 'essen,frühstück,mittagessen,abendessen,picknick,lebensmittel,obst,gemüse,speise,portion,getränk',
  leisure: 'freizeit,hobby,musik,fußball,sport,film,krimi,gitarre,klavier,ski,tennis,lied,grill,spaß,spiel',
  abstract: 'möbel,problem,idee,farbe,form,hunger,durst,durchsage,tagesablauf,pause,arbeit,kommunikation,anzeige,anruf,entschuldigung',
  hobby: '~schwimmen,~fußball spielen,~tanzen,~singen,~malen,~fotografieren,~ski fahren,~rad fahren,~schach spielen,~spazieren gehen,~kochen,~backen,~lesen,~wandern,~reiten,~grillen,~sammeln,~fernsehen,~fernsehen',
  greet: "~hallo,~guten morgen,~guten tag,~guten abend,~gute nacht,~auf wiedersehen,~danke,~bitte,~wie geht's,~tschüs,~auf wiederhören,~vielen dank,~wie bitte,~willkommen,~ja,~nein,~aha,~ach so,~na ja,~doch,~wie spät ist es,~schade",
  qword: '~wer,~was,~wie,~woher,~wann,~warum,~wie viel,~welch-,~wo',
  adv: '~nur,~oft,~manchmal,~nie,~heute,~gestern,~morgen,~täglich,~leider,~natürlich,~zu spät,~jetzt,~hier,~dort,~auch,~sehr,~noch,~schon,~erst,~gleich,~früh,~spät,~lange,~immer,~vielleicht,~überall,~zusammen,~endlich,~sofort,~wieder,~gern,~lieber,~ungefähr,~circa,~maximal,~etwas,~ein bisschen,~also,~kurz,~besonder-,~einfach,~genau,~oft',
  pron: '~ich,~du,~sie,~wir,~ihr,~mein-,~dein-,~ihr-,~ein-,~kein-,~all-,~jed-,~viel-,~nächst-,~lieblings-',
  prep: '~in,~aus,~bei,~mit,~für,~ab,~um,~am,~vor,~nach,~von bis,~aber,~oder,~nicht,~mal,~plus,~minus',
  modal: '~können,~mögen,~möchten,~wollen',
  comm: '~sprechen,~fragen,~antworten,~hören,~schreiben,~reden,~telefonieren,~buchstabieren,~heißen,~lernen,~üben,~denken,~meinen,~chatten',
  daily: '~aufstehen,~frühstücken,~schlafen,~einkaufen,~aufräumen,~arbeiten,~essen,~trinken,~wohnen,~leben,~wecken,~machen,~kommen,~gehen,~brauchen,~nehmen,~geben,~bringen,~drucken',
  social: '~einladen,~sich verabreden,~treffen,~feiern,~schenken,~lieben,~lachen,~besichtigen,~schmecken',
  travelv: '~abfahren,~ankommen,~einsteigen,~aussteigen,~umsteigen,~abholen,~mitbringen,~losgehen,~losfahren,~zurückkommen,~mitkommen,~fahren,~fliegen'
};
// Momente so'zlari (2026-12-28): mavzusi yozilmagan 640 ta so'z uchun toifalar. Yangi so'z qo'shsangiz, shu yerga ham yozing
const CATS2 = {
  job: "paketzusteller,paketzustellerin,friseurin,kellnerin,ingenieurin,kfz-mechatroniker,kfz-mechatronikerin,studentin,journalistin,architektin,ärztin,verkäuferin,schülerin,rentner,rentnerin,krankenschwester,tierarzt,tierärztin,schauspielerin,sängerin,kaufmann,kauffrau,kaufleute,versicherungskaufmann,versicherungskauffrau,versicherungskaufleute,dj,kinderarzt,kinderärztin,kursleiter,kursleiterin,anwalt,anwältin,handwerker,handwerkerin,astronaut,astronautin,polizist,polizistin,influencer,influencerin,krankenpfleger,krankenpflegerin,politikerin,chefin,koch,köchin,fahrerin,coach,trainer,trainerin",
  people: "partner,partnerin,single,mitglied,person,senioren,freundin,kollegin,besucher,besucherin,leute,profi,nachbarin,bekannte,mieter,mieterin,mitmensch",
  family: "enkelkind,verwandte",
  work: "job,stelle,praktikum,arbeitsplatz,versicherung,start-up,halbtagsstelle,teilzeit,vorstellungsgespräch,berufsleben,marketing,selbstständigkeit,abteilung,projektleitung,bürogemeinschaft,besprechung,homeoffice,teamarbeit,workshop,konferenz,erfahrung",
  workroom: "einzelbüro,zweierbüro,großraumbüro,empfang,kantine,kopierraum,teeküche",
  office: "briefumschlag,tacker,papierkorb,lautsprecher,locher,ordner,notizzettel,schere,headset,textmarker,bleistift,notiz,kalender",
  study: "satz,punkt,rätsel,wort,online-wörterbuch,studium,semester,studienplatz,note,abschluss,doktorarbeit,unterstrich,anrede,einleitung,liste,informatik,architektur",
  media: "gespräch,interview,nachricht,gruß,chat,umfrage,kommentar,forum,kompliment,small talk,video,serie,programm,roman,märchen,gedicht,witz,kinderfilm,kunst,bild",
  country: "türkei,usa,norwegen,~eritrea,~spanien,~frankreich,~polen,~italien",
  lang: "~chinesisch,~polnisch,~türkisch",
  animal: "tier,vogel,hai,kamel,katze,haustier,insekt",
  thing: "spiegel,kamera,kette,geldbeutel,taschentuch,streichholz,bürste,seife,sonnenbrille,rucksack,tüte,leine,ding",
  tech: "tablet,tastatur,wlan,passwort,akku,software,datei,netz,modell",
  house: "tür,waschmaschine,steckdose,klingel,dachgeschoss,mauer,wohngemeinschaft,mietpreis,terrasse,reparatur",
  food: "marmelade,/ das ketchup,müsli,nusskuchen,apfelkuchen,schokoladenkuchen,tomatensalat,nudel,soße,huhn,vanille,erdbeere,zitrone,zitronenkuchen,honig,grillfleisch,tofu",
  drink: "orangensaft",
  meal: "vorspeise,hauptgericht,dessert,nachtisch,menü",
  amount: "kugel,stück,menge,paar",
  money: "produkt,produktname,angebot,qualität",
  material: "kunststoff",
  timeu: "uhrzeit,wochentag,wochentage,datum,anfang,~übermorgen",
  idea: "vorschlag,tipp,ratschlag,grund,ziel,lösung,möglichkeit,situation,konflikt,bitte,wahnsinn,herkunft",
  feeling: "liebe,freude,sympathie,ruhe,albtraum,freiheit,kuss,gott,vorsicht",
  society: "kultur,religion,politik,wirtschaft,umwelt,heimat,generation,gesundheit,natur,region,grenze,recht",
  sport: "yoga,fitness,kickboxen,basketball,handball,volleyball,marathon,radtour,training,ball,frisbee,tour,spaziergang,bewegung",
  leisure: "chor,lifestyle,mode",
  place: "seniorenheim,klub,studio,fitnessstudio,bar,boutique,eiscafé,kiosk,zoo,tierpark,kaufhaus,warenhaus,lokal,billigladen,platz,kreuzung,ecke,brunnen",
  nature: "see,strand,dschungel,wüste,insel,mond,stern,luft,rauch",
  weather: "hagel,schneemann",
  event: "ausstellung,volksfest,festival,grillfest,veranstaltung,treffen,ereignis,aktion,feiertag,unfall",
  travel: "flug,abendflug,fahrt,ausgang,halt,richtung,verspätung,verkehr,lichtsignal",
  transport: "intercity,maschine,boot,roller,verkehrsmittel",
  clothes: "jeans,kleidungsstück,billigkleidung,anzug,stiefel,klamotten,sachen",
  ill: "übergewicht,krankheit,erkältung",
  med: "hustensaft",
  body: "herz,körperteil,stimme",
  rules: "hausordnung,verbot",
  modal: "~sein,~haben",
  travelv: "~abfliegen,~starten,~einfahren,~landen,~weiterfahren,~zurückfahren,~abbiegen,~umziehen,~herkommen",
  flowv: "~enden,~beginnen,~anfangen,~stattfinden,~klappen,~bestehen,~schaffen",
  comm: "~sagen,~nennen,~bitten,~anrufen,~erklären,~vorschlagen,~absagen,~zuhören,~zurückrufen,~kommunizieren,~präsentieren,~ausmachen,~wünschen,~notieren,~zeigen",
  mindv: "~glauben,~planen,~kennen,~wissen,~sehen,~schauen,~versuchen,~aussehen,~ausschauen,~bedeuten",
  social: "~besuchen,~kennenlernen,~umarmen,~mitmachen,~zusammenleben,~betreuen,~unterstützen,~stören,~zusammengehören,~anbieten",
  workv: "~studieren,~gründen,~übernehmen,~lösen,~benutzen,~nutzen,~verwenden,~bestellen,~mieten,~tauschen",
  hobby: "~surfen,~angeln,~zelten,~faulenzen,~fasten,~auflegen,~mixen,~rad",
  chore: "~abwaschen,~rausbringen,~ausräumen,~wischen,~wegwerfen,~abladen,~werfen,~öffnen,~aufmachen,~nähen",
  daily: "~anziehen",
  wear: "~zusammenpassen",
  weatherv: "~donnern,~blitzen,~hageln",
  rulesv: "~beachten,~vermeiden",
  illv: "~wehtun,~sterben",
  pron: "~mein,~dein,~kein,~man,~dir,~er,~das,~unser,~viele,~viel,~alles,~ganze,~ein,~dieser,~mancher,~eigene",
  qword: "~welche,~welcher,~wohin,~was für",
  adv: "~wirklich,~da,~so,~dann,~danach,~bald,~fast,~etwa,~ziemlich,~besonders,~überhaupt,~dabei,~damit,~sogar,~genug,~nämlich,~zweimal,~meistens,~wohl,~irgendwie,~eigentlich,~niemals,~unterwegs,~online,~dagegen,~darin,~gar nicht",
  chara: "~fit,~nervös,~sauer,~böse,~verrückt,~einsam,~witzig,~doof,~kommunikativ,~selbstständig,~intelligent,~jung,~allein",
  adj: "~perfekt,~cool,~weit,~frei,~okay,~eilig,~üblich,~mini,~unglaublich,~schwierig,~mega,~stark,~verfügbar,~still,~wunderbar,~weltweit,~geteilt,~beruflich,~halbtags,~verschieden,~inklusive,~anders",
  prep: "~zu,~seit,~bis,~durch,~pro,~von,~als",
  number: "~erste,~zweite,~dritte,~halb,~viertel",
  greet: "~entschuldigung,~tschüss,~oh,~ach,~hilfe,~achtung,~danke schön,~viele grüße,~liebe grüße,~bis dann,~bis gleich,~guten appetit,~hier bitte,~alles gute,~sehr geehrte/r,~oje",
  phq: "~wie geht's dir,~woher kommst du,~wer ist das,~wer sind sie,~wie alt seid ihr,~lebt ihr zusammen,~was macht ihr beruflich,~welche sprachen sprichst du,~wie viel kostet er denn,~wie schreibt man das,~was kann ich für sie tun,~was machst du gern,~wie viel uhr ist es,~darf man das",
  pha: "~sehr gut,~es geht,~nicht so gut,~und dir,~auch super,~ich weiß nicht,~weiß ich noch nicht,~geht so nicht,~alles klar,~oh ja,~na gut,~gute idee,~tut mir leid,~keine lust,~auf jeden fall,~noch einmal,~schau doch mal",
  pact: "~hunger haben,~telefonieren mit,~zeit haben,~in die tasche packen,~freunde treffen,~im internet surfen,~spaß machen,~tennis spielen,~gitarre spielen,~eine pause machen,~einen spaziergang machen,~hausaufgaben machen,~eine serie schauen,~zeitung lesen,~recht haben,~geld verdienen,~leise sein,~los sein,~da sein,~geschieden sein,~sich bedanken,~sich freuen,~sich kümmern,~sich halten",
  padv: "~in der freizeit,~am wochenende,~in der nacht,~zum frühstück,~schon wieder,~noch mal,~auch nicht,~alle drei,~wir alle,~ein paar,~zu wenig,~zu viel,~zum beispiel,~nach hause,~im freien,~am liebsten,~am meisten,~auf deutsch,~von beruf,~und so weiter,~keine kinder",
  popen: "~ich bin,~mein name ist,~ich glaube,~ich finde,~ist,~es gibt,~es ist,~es geht um,~lust auf,~sie lernt deutsch,~er kommt aus der schweiz"
};
const CATM = new Map(); [...Object.entries(CATS), ...Object.entries(CATS2)].forEach(([c, s]) => s.split(',').forEach(h => { h = h.trim(); if (h && !CATM.has(h)) CATM.set(h, c) }));
// "der Small Talk" — ot; "die Zeitung lesen", "das weiß ich noch nicht" — ot emas
const isNoun = de => /^\(?([Dd]er|[Dd]ie|[Dd]as)\)?(\/(der|die|das))?(\s+[A-ZÄÖÜ][^\s]*)+$/.test(String(de).split(/,| \/ /)[0].replace(/\s*\([^)]*\)$/, '').trim()) || /^der \/ das /.test(de);
const headOf = de => String(de).replace(/^\(?(der|die|das)\)?(\/(der|die|das))?\s+/i, '').replace(/\(.*?\)/g, '').split(/,| \/ /)[0].replace(/[.?!]|\.\.\./g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const posOf = de => { if (isNoun(de)) return 'n'; const h = headOf(de); return /\s/.test(h) ? 'p' : /^[a-zäöü]/.test(String(de).trim()) && /(en|ern|eln|n)$/.test(h) ? 'v' : 'o' };
const catOf = w => w._c || (w._c = w.c || CATM.get((isNoun(w.de) ? '' : '~') + headOf(w.de)) || 'pos:' + posOf(w.de));
// Test variantlari (2026-12-28 qayta yozildi): taxmin bilan emas, bilib topilsin.
//  • Hamma variant BIR XIL ko'rinishda: nemischa variantda ko'plik, (Sg.), qavs va juftining ikkinchisi yozilmaydi (optDe).
//    To'liq shakl ("das Gleis, -e") javobdan keyin ko'rsatiladi.
//  • Variantlar to'g'ri javob bilan ham, O'ZARO ham solishtiriladi (clash): bir so'z ikki kitobda ikki xil yozilgan bo'lsa ham bir marta chiqadi,
//    sinonimlar ham birga chiqmaydi (ikkalasi bir ma'noda bo'lsa, ikkalasi ham xato ekani bilinib qoladi).
//  • O'z kitobidan (A1.2 da mavzusi bir xil A1.1 so'zlari ham); yetmasa shu kitobning ikkinchi qismidan, eng oxirida boshqa kitobdan.
//  • So'z turkumi va jins belgisi bir xil. Ustunlik: bir mavzu, shu dars, o'tilgan darslar, yozilishi o'xshash so'zlar (Küche – Kuchen),
//    uzunligi va yozilish shakli (qavs, "/") javobga yaqin bo'lganlar.
const MKRE = /\((?:[^)]*\b)?(ayol|erkak|female|male|жен|муж|женщина|мужчина)\b[^)]*\)/i;
const mkOf = x => x._mk ?? (x._mk = (() => { for (const l of ['uz', 'en', 'ru']) { const m = MKRE.exec(String(x[l] || '')); if (m) return /ayol|female|жен/i.test(m[1]) ? 'f' : 'm' } return '' })());
const SMALLW = new Set('adv,adj,adjp,adjh,prep,prepL,pron,number,where,dir,timeu,chara,color,weathera,qword,state,feel'.split(','));
const posW = x => x._p || (x._p = (() => {
  const de = String(x.de || '').trim(), en = String(x.en || '').trim().toLowerCase(), uz = String(x.uz || '').trim().toLowerCase();
  if (isNoun(de)) return 'n';
  const c = catOf(x), nw = de.replace(/\(.*?\)/g, '').replace(/^sich /, '').trim().split(/\s+/).length; if (c == 'greet') return 'p';   // "Hallo" va "Guten Tag" bir guruhda
  if (SMALLW.has(c) && !/[.?!]$/.test(de) && nw <= 3 && !/^to\s/.test(en)) return 'o';   // "ein bisschen" ~ "sehr", "oft"
  if (/[.?!]$|\.\.\.|…/.test(de) || nw >= 3) return 'p';
  if (/^to\s/.test(en) || /(moq|mak)(\s*\(|$|\s*\/)/.test(uz)) return 'v';
  return posOf(de) == 'p' ? 'p' : 'o';
})());
const TOKRE = /[^\p{L}'ʼ‘’-]+/u;
const STOPT = new Set("qilmoq bo'lmoq etmoq olmoq bermoq kelmoq ketmoq kerak bilan uchun yoki emas juda biror narsa make have with from that this what быть делать очень что-то который with your take the and для или как она они".split(' '));
const toks = s => new Set(String(s || '').toLowerCase().replace(/\(.*?\)/g, ' ').split(TOKRE).filter(t => t.length >= 3 && t[0] != '-' && !STOPT.has(t)));
const subset = (a, b) => { const [x, y] = a.size <= b.size ? [a, b] : [b, a]; if (!x.size) return false; for (const t of x) if (!y.has(t)) return false; return true };
// nemischa so'zning variantdagi ko'rinishi: "der Arzt, ¨-e / die Ärztin, -nen" → "der Arzt", "kommen (aus)" → "kommen", "auf.hängen (die Wäsche)" → "aufhängen"
const optDe = de => {
  let x = String(de || '').trim(); const p = x.split(' / ')[0];
  if (isNoun(p)) x = p.split(',')[0].replace(/^\((der|die|das)\)\s+/i, '');
  return x.replace(/\s*\([^)]*\)$/, '').replace(/([a-zäöüß])\.(?=[a-zäöüß])/g, '$1').trim() || String(de);
};
const optTx = (w, to) => to == 'de' ? optDe(w.de) : String(w[to] || '');
// so'zning hamma bosh shakllari va ma'nolari (3 tilda, qavssiz, "/" va "," bo'yicha bo'lingan) — ikki so'z "bir xil"mi, shu bilan tekshiriladi
const wHeads = w => w._h || (w._h = [...new Set(String(w.de).replace(/\(.*?\)/g, ' ').split(' / ').map(p => norm(headOf(p.trim())).replace(/^sich /, '')).filter(h => h && !/^(der|die|das)$/.test(h)))]);
const wMean = w => w._mn || (w._mn = new Set(['uz', 'ru', 'en'].flatMap(l => String(w[l] || '').replace(/\(.*?\)/g, ' ').split(/[\/;,]/).map(x => norm(x)).filter(x => x.length > 1).map(x => l + x))));
const clash = (x, y) => { if (x.id === y.id || (x.g && x.g == y.g)) return true; const h = wHeads(y); if (wHeads(x).some(k => h.includes(k))) return true; const m = wMean(y); for (const k of wMean(x)) if (m.has(k)) return true; return false };
const foldW = w => w._f || (w._f = (h => posW(w) == 'v' ? h.replace(/e?n$/, '') : h)(headOf(w.de).replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')));
const alike = (a, b) => { const m = Math.min(a.length, b.length); let i = 0, j = 0; while (i < m && a[i] == b[i]) i++; while (j < m - i && a[a.length - 1 - j] == b[b.length - 1 - j]) j++; return i + j < 3 ? 0 : (i + j) / Math.max(a.length, b.length) };
const shapeOf = s => (/\(/.test(s) ? 1 : 0) + (/ \/ |[;,]/.test(s) ? 2 : 0) + (/[.?!…]$/.test(s) ? 4 : 0);
// pools: tordan kengga ([tanlangan darslar, kitob, hamma so'zlar]); key(x) — variant matni; tr — matn tarjima tilida (nemischa emas)
function pickWrong(w, pools, n, key, tr = true) {
  const a = String(key(w)), an = norm(a), al = a.length || 1, at = tr ? toks(a) : null, sh = shapeOf(a), c = catOf(w), rc = !c.startsWith('pos:'), p = posW(w), m = mkOf(w), f = foldW(w), out = [], seen = new Set([an]);
  const near = pools.length > 1 ? new Set(pools[0]) : null, own = pools.length > 1 ? pools[pools.length - 2] : pools[0], wide = pools[pools.length - 1], fam = typeof w.id == 'number' ? bookOf(w)[0] : '';
  const score = (x, k) => { const r = k.length / al, lk = alike(f, foldW(x));
    return (rc && catOf(x) == c ? 3.8 : 0) + (x.u == w.u && x.b == w.b ? 1.5 : 0) + (near?.has(x) ? 1 : 0) + (x.u <= w.u ? .7 : 0) + (lk >= .4 ? 2.4 * lk : 0) + 1.6 * (r < 1 ? r : 1 / r) + (shapeOf(k) == sh ? 1.4 : 0) + Math.random() * 2.4 };
  const add = (list, ok) => {
    if (out.length >= n) return; const xs = [];
    for (const x of list) { if (!ok(x) || x.id === w.id) continue; const k = String(key(x) || ''); if (!k || clash(x, w) || (at && subset(toks(k), at))) continue; xs.push([score(x, k), x, norm(k)]) }
    xs.sort((x, y) => y[0] - x[0]);
    for (const [, x, k] of xs) { if (out.length >= n) return; if (seen.has(k) || out.some(y => clash(x, y))) continue; seen.add(k); out.push(x) }
  };
  const same = x => posW(x) == p && mkOf(x) == m;
  // o'z kitobi + shu kitobning oldingi qismidagi mavzusi bir xil so'zlar (A1.2 o'quvchisi A1.1 so'zlarini o'tgan)
  add(fam && rc ? own.concat(WORDS.filter(x => x.u < w.u && catOf(x) == c && bookOf(x)[0] == fam && bookOf(x) != bookOf(w))) : own, same);
  if (fam) add(WORDS, x => bookOf(x)[0] == fam && same(x));
  add(wide, same); add(own, x => mkOf(x) == m); add(wide, x => mkOf(x) == m); add(wide, () => true);
  return out;
}
// tanlash savoli: a — variantdagi to'g'ri javob, full — to'liq shakli (javobdan keyin ko'rsatiladi)
// om — variant matni → so'z: xato tanlansa, tanlangan so'zning ma'nosi ham ko'rsatiladi
const mkOpts = (w, pools, n, to) => { const a = optTx(w, to), ws = pickWrong(w, pools, n, x => optTx(x, to), to != 'de'); return { a, full: w[to], opts: shuffle([a, ...ws.map(x => optTx(x, to))]), om: new Map(ws.map(x => [optTx(x, to), x])) } };
const allLesenWords = () => LB.flatMap(b => LLS(b.id).flatMap(l => lWords(b.id, l.u)));
function startQuiz(o) {
  const un = [...o.units], bw = bookWords(o.book); let ws = bw.filter(w => un.includes(w.u));
  if (o.onlyM) { const m = new Set(mistakeIds()); ws = ws.filter(w => m.has(w.id)) }
  if (!ws.length) return setup(t('noWords'));
  ws = shuffle(ws.slice()); if (o.cnt) ws = ws.slice(0, o.cnt);
  let pool = bw.filter(w => un.includes(w.u)); if (pool.length < o.n) pool = bw.length >= o.n ? bw : WORDS;
  const L = o.lang, qs = ws.map(w => {
    const d = o.dir == 'a' ? 'de-' + L : o.dir == 'b' ? L + '-de' : (Math.random() < .5 ? 'de-' + L : L + '-de'), [f, to] = d.split('-'), a = w[to];
    const it = { id: w.id, dir: d, q: w[f], a, acc: accepts(a, to), emoji: o.emo ? w.e : '' };
    if (o.mode == 'choice') Object.assign(it, mkOpts(w, [pool, bw, WORDS], o.n - 1, to));
    return it;
  });
  QZ = { qs, o: { ...o }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}
function quiz() {
  if (!QZ) return location.hash = '#/vocab';
  // QZ.rv — oldingi (javob berilgan) savolni ko'rish rejimi: javoblar o'zgarmaydi, faqat ko'rsatiladi
  const rv = QZ.rv != null && QZ.res[QZ.rv] ? QZ.rv : null; if (rv == null) QZ.rv = null;
  const qi = rv ?? QZ.i, q = QZ.qs[qi], o = QZ.o, to = q.dir.split('-')[1], g = q.dir == 'g', r0 = rv != null ? QZ.res[rv] : null;
  app.innerHTML = `<div class="card qz" style="text-align:center"><div class="mute row qz-h" style="justify-content:space-between"><span>${qi + 1} / ${QZ.qs.length}${r0 ? ` · <b>${t('qzReview')}</b>` : ''}</span>${(n => `<span id="qzS" class="qz-st"${!r0 && n >= 3 ? '' : ' hidden'}>🔥 ${n}</span>`)(qzRun())}<span id="qzT">⏱ ${mmss(Math.round((QZ.ms || 0) / 1000))}</span></div><div class="bar"><i style="width:${QZ.i / QZ.qs.length * 100}%"></i></div>
  ${q.emoji && !q.dir.startsWith('de-') ? `<div class="qz-e">${em(q.emoji)}</div>` : '<div class="qz-e no"></div>'}<div class="qz-q${g ? ' qg' : ''}" lang="${g ? 'de' : ''}">${g ? esc(q.q).replace('___', '<span class="gap">___</span>') : q.dir.startsWith('de-') ? artHtml(q.q) + ` <button type="button" class="say"${typeof q.id == 'number' ? ` data-wid="${q.id}"` : ''} data-sayw="${esc(String(q.q).split(/,| \/ /)[0])}" aria-label="🔊">🔊</button>` : esc(q.q)}</div><div class="mute">${g ? t('gHint') : to == 'de' ? t('findDe') : t('findTr')}</div>
  ${q.opts ? `<div class="opts" id="opts">${q.opts.map(x => `<button class="alt">${to == 'de' ? artHtml(x) : esc(x)}</button>`).join('')}</div>` : `<form id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false"${to == 'de' ? ' lang="de"' : ''} placeholder="${t('typePh')}"><button>${t('check')}</button></form>${to == 'de' ? umBar() : ''}`}
  <p id="fb" style="min-height:2em;font-size:1.1rem"></p><div class="row qz-nav" style="justify-content:center">${qi > 0 ? `<button type="button" class="alt" id="prevQ">${t('qzPrev')}</button>` : ''}<button id="next" style="display:none">${t('next')}</button></div></div>`;
  if ($('#prevQ')) $('#prevQ').onclick = () => { QZ.rv = qi - 1; quiz() };
  if (r0) {   // ko'rish rejimi: o'sha savoldagi javobni qayta chizish
    if (q.opts) document.querySelectorAll('#opts button').forEach(b => { b.disabled = true; if (b.textContent == q.a) { b.style.background = 'var(--ok-fill)'; b.style.color = '#fff' } else if (!r0.ok && b.textContent == r0.g) { b.style.background = 'var(--bad-fill)'; b.style.color = '#fff' } });
    else { $('#ti').value = r0.g ?? ''; $('#ti').disabled = true; $('#tf button').disabled = true }
    $('#fb').className = r0.ok ? 'ok' : 'bad'; $('#fb').innerHTML = qzFb(q, r0.ok, r0.g); qzRep(q, r0.g); if (!r0.ok && !q.opts && to == 'de') artFb(q, r0.g ?? '');
    const nx = $('#next'); nx.style.display = 'inline-block'; nx.focus();
    nx.onclick = () => { if (rv < QZ.i) { QZ.rv = rv + 1; if (QZ.rv == QZ.i && !QZ.res[QZ.i]) QZ.rv = null; quiz() } else { QZ.rv = null; next() } };
    return;
  }
  QZ.done = false; if (QZ.tsI !== QZ.i) { QZ.ts = Date.now(); QZ.tsI = QZ.i }   // orqaga qaytib kelganda vaqt qaytadan boshlanmaydi
  const answer = (g, ok, btn) => {
    if (QZ.done) return; QZ.done = true; hap(ok ? 'ok' : 'bad'); QZ.res.push(q.dir == 'g' ? { id: q.id, d: 'g', g, ok, q: q.q, a: q.a } : { id: q.id, d: q.dir, g, ok, ...(q.opts ? {} : { t: 1 }) });
    if (q.opts) document.querySelectorAll('#opts button').forEach(b => { b.disabled = true; if (b.textContent == q.a) { b.style.background = 'var(--ok-fill)'; b.style.color = '#fff' } });
    if (btn && !ok) { btn.style.background = 'var(--bad-fill)'; btn.style.color = '#fff' }
    (btn || $('#ti'))?.classList.add(ok ? 'fx-ok' : 'fx-bad');
    $('#fb').className = ok ? 'ok' : 'bad'; $('#fb').innerHTML = qzFb(q, ok, g);
    const run = qzRun(), sEl = $('#qzS'); if (sEl) { sEl.hidden = run < 3; sEl.textContent = '🔥 ' + run; sEl.classList.remove('bump'); void sEl.offsetWidth; if (run >= 3) sEl.classList.add('bump') }
    if (ok && run >= 5 && run % 5 == 0) $('#fb').insertAdjacentHTML('beforeend', ` <span class="qz-run">🔥 ${t('qzRun', { n: run })}</span>`);
    qzRep(q, g);
    if ($('#ti')) $('#ti').disabled = true; $('#next').style.display = 'inline-block'; $('#next').focus();
  };
  if (q.opts) document.querySelectorAll('#opts button').forEach(b => b.onclick = () => answer(b.textContent, b.textContent == q.a, b));
  else { $('#tf').onsubmit = e => { e.preventDefault(); const g = $('#ti').value; if (!g.trim()) return; const ok = q.acc.some(a => norm(a) == norm(g)); answer(g, ok); if (!ok && to == 'de') artFb(q, g) }; $('#ti').focus() }
  $('#next').onclick = next;
}
// yozma javob: so'z to'g'ri, faqat artikl xato yoki tushib qolgan bo'lsa — alohida aytamiz (javob baribir xato hisoblanadi)
// xato javobda: tanlangan (yoki yozilgan) so'z aslida nimani bildiradi — "der Bahnsteig, -e = perron"
function qzPicked(q, g) {
  if (!g || q.dir == 'g') return ''; const [f, to] = q.dir.split('-'), L = to == 'de' ? f : to; let x = q.om?.get(g);
  if (!x && !q.opts && to == 'de') { const n = norm(g), b = QZ.o.book, hit = w => w.id !== q.id && norm(optDe(w.de)) == n; x = WORDS.find(w => bookOf(w) == b && hit(w)) || WORDS.find(hit) }
  return x && x[L] ? `<span class="fb-x">${t(q.opts ? 'qzPick' : 'qzWrote')} <b lang="de">${artHtml(x.de)}</b> = ${esc(x[L])}</span>` : '';
}
// javobdan keyingi matn. Nemischadan tarjimada rasm (emoji) faqat shu yerda chiqadi: savolda tursa, so'zni bilmasdan ham topsa bo'ladi
const qzFb = (q, ok, g) => (q.emoji && q.dir.startsWith('de-') ? em(q.emoji) + ' ' : '') + (ok ? esc(t('right')) + (q.full && q.full != q.a ? ` <b lang="de">${artHtml(q.full)}</b>` : '') : esc(t('wrongA')) + (q.dir.endsWith('-de') ? `<b lang="de">${artHtml(q.full || q.a)}</b>` : esc(q.full || q.a)) + (ok ? '' : qzPicked(q, g)));
const qzRun = () => { let n = 0; for (let i = (QZ?.res || []).length - 1; i >= 0 && QZ.res[i].ok; i--) n++; return n };
function artFb(q, g) {
  const gm = norm(g).match(/^(der|die|das|den|dem|des) (.+)$/), gn = gm ? gm[2] : norm(g);
  for (const a of q.acc) { const m = norm(a).match(/^(der|die|das) (.+)$/); if (!m || m[2] != gn) continue;
    $('#fb').innerHTML = `<span class="bad">${gm ? t('artWrongA') : t('artMissA')}</span> <b lang="de">${artHtml(a)}</b>`; return }
}
function qzRep(q, g) {   // test savoli ostida "Xato bormi?"
  const kind = QZ.o.kind == 'grammar' ? 'grammar' : QZ.o.kind == 'lesen' ? 'lesen' : 'vocab';
  $('#fb').insertAdjacentHTML('afterend', `<div class="rep-wrap">${repLink(q.id, kind, { q: String(q.q).slice(0, 300), a: String(q.a).slice(0, 300), g: String(g ?? '').slice(0, 200), dir: q.dir, opts: q.opts || null })}</div>`);
}
// klaviatura: 1–9 — variant tanlash (kompyuterda)
document.addEventListener('keydown', e => { if (location.hash != '#/quiz' || !QZ || QZ.done || e.ctrlKey || e.metaKey || e.target.matches?.('input,textarea')) return; const n = +e.key; if (n >= 1 && n <= 9) document.querySelectorAll('#opts button')[n - 1]?.click() });
setInterval(() => { const el = document.getElementById('qzT'); if (el && QZ && QZ.ts) el.textContent = '⏱ ' + mmss(Math.round(((QZ.ms || 0) + Math.min(Date.now() - QZ.ts, 180000)) / 1000)) }, 1000);
async function next() {
  if (QZ && QZ.rv != null) return $('#next')?.click();   // ko'rish rejimida Enter — oldinga
  if (!QZ?.done || QZ.saving) return; QZ.ms = (QZ.ms || 0) + Math.min(Date.now() - QZ.ts, 180000); QZ.i++; if (QZ.i < QZ.qs.length) return quiz();
  QZ.saving = true; $('#next').disabled = true; $('#fb').textContent = t('saving');
  const o = QZ.o, a = o.kind == 'review' ? { units: '🔁 ' + t('srsT') + ' · ' + QZ.res.length, mode: o.mode, direction: o.lang + ':' + o.dir } : o.kind == 'grammar' ? { units: `${bookTag(o.book)} · L${o.u}`, mode: 'grammar', direction: o.book } : o.kind == 'lesen' ? { units: `${lbName(o.book)} · L${o.u}`, mode: 'lesen', direction: o.book } : { units: bookTag(o.book) + ': ' + [...o.units].sort((x, y) => x - y).join(','), mode: o.mode, direction: o.lang + ':' + o.dir };
  Object.assign(a, { total: QZ.res.length, correct: QZ.res.filter(r => r.ok).length, answers: QZ.res, duration: Math.round((QZ.ms || 0) / 1000) });
  if (o.guest && !ME) { a.id = 'g' + Date.now(); a.created = new Date().toISOString(); guestPut('q', a); QZ = null; location.hash = '#/try/r'; return }
  QZ = null; try { const s = await withBusy(DB.save(a)); Object.keys(LBC).forEach(k => delete LBC[k]); FRESH = String(s.id); location.hash = '#/result/' + s.id } catch (e) { $('#fb').textContent = t('saveErr') + e.message }
}
function result(id) {
  const a = [...ATT, ...(ADM?.attempts || [])].find(x => String(x.id) == id); if (!a) return location.hash = '#/';
  const row = (x, c) => { if (x.d == 'g' || x.q != null) return `<tr><td lang="de">${esc(x.q)}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(x.a)}</td></tr>`; const w = WMAP[x.id] || LWMAP[x.id] || {}, [f, to] = (x.d || 'uz-de').split('-'); return `<tr><td>${em(w.e)} ${esc(w[f])}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(w[to])}</td></tr>` };
  const gm = a.mode == 'grammar' && (a.units || '').match(/L(\d+)/), lm = a.mode == 'lesen' && (a.units || '').match(/L(\d+)$/), xm = ['artikel', 'saetze', 'hoeren'].includes(a.mode), again = gm ? `#/grammar/${a.direction}/${gm[1]}` : lm ? `#/lesen/${a.direction}/${lm[1]}` : xm ? '#/' + a.mode : (a.units || '').startsWith('🔁') ? '#/review' : (bk => bk ? '#/vocab/' + bk.id : '#/vocab')(BOOKS.find(b => (a.units || '').startsWith(bookTag(b.id) + ':')));
  const wr = a.answers.filter(x => !x.ok), rt = a.answers.filter(x => x.ok);
  const p = pct(a), tr = p >= 90 ? 4 : p >= 70 ? 3 : p >= 50 ? 2 : 1, fresh = FRESH == String(id); FRESH = null;
  const de = ['', 'Weiter so!', 'Gut gemacht!', 'Sehr gut!', 'Super gemacht!'][tr], rp = ['', 'l7', 'l10', 'results', 'day'][tr];
  app.innerHTML = `<section class="rsh rs-${tr}${fresh ? ' play' : ''}" style="--bc:${PHC[rp]}"><img class="rs-ph" src="${ph(rp, rp == 'results' || rp == 'day')}" alt="" decoding="async"><div class="rs-ring" style="--p:${fresh ? 0 : p}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" class="rs-bg"/><circle cx="50" cy="50" r="42" class="rs-fg" pathLength="100"/></svg><div class="rs-v"><b id="rsN">${fresh ? 0 : p}</b><small>%</small></div></div>
  <div class="rs-tx"><p class="de" lang="de">${de}</p><h1>${t('rsT' + tr)}</h1><p>${t('rsS' + tr)}</p><div class="rs-chips"><span>✔ ${t('rsOk', { n: a.correct, m: a.total })}</span>${a.duration ? `<span>⏱ ${mmss(a.duration)}</span>` : ''}${a.points != null ? `<span class="rs-pt">⭐ ${t('ptsPlus', { n: fmtN(a.points) })}</span>` : ''}</div>
  <div class="rs-btns"><a class="btn" href="${again}">${t('newTest')}</a>${wr.length && !gm && !lm && !xm ? `<a class="btn alt" href="#/mistakes">${t('reviewM')}</a>` : ''}</div></div></section>${a.user_id && UID && a.user_id != UID ? '' : planNextHtml()}
  ${wr.length ? `<div class="card"><h2 class="bad">${t('mistakes')} (${wr.length})</h2><div class="tw"><table><tr><th>${t('qCol')}</th><th>${t('yourA')}</th><th>${t('corrA')}</th></tr>${wr.map(x => row(x, 1)).join('')}</table></div></div>` : `<div class="card">${t('allRight')}</div>`}
  ${rt.length ? `<div class="card"><h2 class="ok">${t('correctA')} (${rt.length})</h2><div class="tw"><table>${rt.map(x => row(x, 0)).join('')}</table></div></div>` : ''}`;
  if (fresh) {   // ball sanog'i va halqa to'lishi; yaxshi natijada konfetti
    const ring = $('.rs-ring'), num = $('#rsN'), t0 = performance.now(), D = 1100;
    requestAnimationFrame(() => requestAnimationFrame(() => ring && ring.style.setProperty('--p', p)));
    const step = now => { const k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); if (num) num.textContent = Math.round(p * e); if (k < 1) requestAnimationFrame(step) };
    requestAnimationFrame(step); if (p >= 80) { setTimeout(() => confetti(p >= 95 ? 110 : 70), 500); hap('ok') }
    setTimeout(() => $('.rsh')?.classList.remove('play'), 2800);
  }
}
function mistakes() {
  const ids = new Set(mistakeIds()), parts = BOOKS.filter(b => !b.soon).map(b => {
    const ws = bookWords(b.id).filter(w => ids.has(w.id)).sort((x, y) => x.u - y.u); if (!ws.length) return '';
    return `<div class="card"><h2>${bookName(b.id)}</h2><div class="tw"><table>${ws.map(w => `<tr><td>L${w.u}</td><td>${em(w.e)} ${esc(w.de)}</td><td>${esc(w[LANG])}</td></tr>`).join('')}</table></div><p><a class="btn" href="#/vocab/${b.id}/m">${t('practiceOnly')}</a></p></div>`;
  }).join('');
  app.innerHTML = sHead('fehler', 'Fehler', t('mistCard'), parts ? t('mistSub', { n: ids.size }) : '') + (parts || emptyBox('results', t('noMist'), '#/vocab', t('start')));
}
function results() {
  const st = stats(mine()), bs = BOOKS.filter(b => !b.soon && bookWords(b.id).some(w => st[w.id]));   // faqat ishlangan darsliklar
  app.innerHTML = `${sHead('results', 'Ergebnisse', t('results'), t('nTests', { n: mine().length + EXATT.length }))}
  ${mine().length ? `<div class="card"><h2>${t('recent')}</h2><div class="tw"><table><tr><th>${t('hDate')}</th><th>${t('hType')}</th><th>${t('hRes')}</th><th></th></tr>${histRows(mine())}</table></div></div>` : emptyBox('l7', t('noTests0'), '#/', t('navHome'))}
  ${bs.map(b => `<div class="card"><h2>${bookName(b.id)} — ${t('unitProg')}</h2><div class="tw"><table>${UHf()}${unitRows(mine(), b.id)}</table></div></div>`).join('')}`;
}
// darslik va dars kartochkalari (Wortschatz, Grammatik, Lesen bo'limlarida bir xil)
const soonT = (k, n, de) => `<div class="pt soon" aria-disabled="true" style="--bc:${PHC[k] || '#24435e'}"><span class="pt-ph"><img src="${ph(PHC[k] ? k : 'auth')}" alt="" loading="lazy" width="660" height="440"></span><span class="pt-b">${t('soon')}</span><b class="pt-t">${esc(n)}</b><span class="de" lang="de">${de}</span></div>`;
function books() {
  const s = stats(mine());
  app.innerHTML = `${sHead('vocab', 'Wortschatz', t('vocab'), t('booksSub'))}<div class="btg two">${BOOKS.map(b => {
    const ws = bookWords(b.id), us = unitsOf(b.id), m = ws.filter(w => { const r = s[w.id]; return r && r.r >= 2 && r.r > r.w }).length;
    return b.soon ? soonT(b.id, `${b.name} ${b.level}`, 'Wortschatz') : pt(b.id, `${esc(b.name)} ${esc(b.level)}`, 'Wortschatz', us.length ? t('lessonsN', { a: us[0], b: us[us.length - 1], w: ws.length }) : '', '#/vocab/' + b.id, { pc: pcOf(m, ws.length), foot: `${m} / ${ws.length} ${t('tMastered')}` });
  }).join('')}</div>`;
}

/* ---------- grammatika ---------- */
const GR = window.GRAMMAR || {};
const gLessons = b => GR[b] || [];
const gAtt = (att, b, u) => att.filter(a => a.mode == 'grammar' && a.direction == b && new RegExp('L' + u + '$').test(a.units || ''));
const gBestOf = (att, b, u) => { const xs = gAtt(att, b, u); return xs.length ? Math.max(...xs.map(pct)) : null };
const gPassed = (att, b) => gLessons(b).filter(l => (gBestOf(att, b, l.u) ?? 0) >= 80).length;
const lx = o => o ? (o[LANG] || o.uz || '') : '';
function grammarBooks() {
  app.innerHTML = `${sHead('grammar', 'Grammatik', t('grammar'), t('booksSub'))}<div class="btg two">${BOOKS.map(b => {
    const ls = gLessons(b.id); if (b.soon || !ls.length) return soonT(b.id, `${b.name} ${b.level}`, 'Grammatik');
    const p = gPassed(mine(), b.id); return pt(b.id, `${esc(b.name)} ${esc(b.level)}`, 'Grammatik', `Lektion ${ls[0].u}–${ls[ls.length - 1].u}`, '#/grammar/' + b.id, { pc: pcOf(p, ls.length), foot: t('gPassed', { n: p, m: ls.length }) });
  }).join('')}</div>`;
}
function grammarLessons(b) {
  app.innerHTML = `${sHead('grammar', 'Grammatik', esc(bookName(b)), t('gLessonsSub'))}<div class="btg three">${gLessons(b).map((l, i) => {
    const best = gBestOf(mine(), b, l.u), o = { ph: lnPh(b, l.u), cls: 'rv', deT: 1 }; if (best != null) { o.pc = best; o.foot = t('gBest', { p: best }) } if (best >= 80) { o.badge = ic('check'); o.cls += ' okb' }
    return pt('l' + l.u, esc(l.name), 'Lektion ' + l.u, l.points.map(p => lx(p.t)).join(' · '), `#/grammar/${b}/${l.u}`, o).replace('style="', `style="--i:${i % 3};`);
  }).join('')}</div>`; reveal();
}
const lsHead = (p, ttl, sub, k = '') => `<section class="bn sm" style="--bc:${PHC[p] || '#24435e'}"><span class="bn-ph"><img src="${ph(p)}" alt="" width="660" height="440" decoding="async"></span><div class="bn-tx">${k ? `<p class="bn-k">${k}</p>` : ''}<h1>${ttl}</h1><p lang="de" class="bn-s">${sub}</p></div></section>`;
function grammarLesson(b, u) {
  const ls = gLessons(b), i = ls.findIndex(l => l.u == u), l = ls[i]; if (!l) return grammarLessons(b);
  const tbl = gTable;
  const exs = (x, k) => x?.length ? `<h3>${t('gExamples')}</h3>${gExs(b, u, x, k)}` : '';
  const gap = q => esc(q).replace('___', '<span class="gap">___</span>');
  const best = gBestOf(mine(), b, u), MI = shuffle([...l.mc.keys()]).slice(0, 8), FI = shuffle([...l.fill.keys()]).slice(0, 8), tryN = gTries(b, u).n + 1;
  app.innerHTML = `${lsHead(lnPh(b, u), `<span lang="de">Lektion ${l.u}</span>`, esc(l.name), `${esc(bookName(b))} · Grammatik`)}${l.ref ? `<p class="mute" style="font-size:.85rem">ℹ ${t('gRef', { r: l.ref.map(([rb, ru]) => bookName(rb) + ' · L' + ru).join(', ') })}</p>` : ''}
  ${l.points.map((p, k) => `<div class="card gpt"><h2><span class="gnum">${k + 1}</span><span>${lx(p.t)}</span></h2><p class="gx">${lx(p.x)}</p>${tbl(p.tbl)}${exs(p.ex, k)}${p.tip ? `<div class="gtip">${ic('bulb')}<span>${lx(p.tip)}</span></div>` : ''}</div>`).join('')}
  <h2 class="gsec">${t('gExercises')}</h2>
  <div class="card" id="gMC"><h2>${t('gMC')}</h2>${MI.map((k, n) => { const q = l.mc[k]; return `<div class="gq" data-k="${k}"><p lang="de"><span class="gn">${n + 1}.</span> ${gap(q[0])}</p><div class="row">${q[1].map((o, j) => `<button type="button" class="pill" data-j="${j}" lang="de">${esc(o)}</button>`).join('')}</div></div>` }).join('')}
  <p class="row" style="justify-content:space-between;margin-top:14px"><b id="mcScore"></b><button type="button" class="alt" id="mcReset">${t('gReset')}</button></p></div>
  <div class="card" id="gFill"><h2>${t('gFill')}</h2><p class="mute" style="margin-top:-6px;font-size:.88rem">${t('gFillHint')}</p>${umBar(true)}${FI.map((k, n) => { const [a, z] = l.fill[k][0].split('___'); return `<div class="gq fq" data-k="${k}"><p lang="de"><span class="gn">${n + 1}.</span> ${esc(a)}<input type="text" class="gin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${n + 1}">${esc(z || '')}</p><small class="gsol"></small></div>` }).join('')}
  <p class="row" style="justify-content:space-between;margin-top:14px"><span class="row" style="gap:8px"><button type="button" id="fCheck">${t('gCheck')}</button><button type="button" class="alt" id="fReset">${t('gReset')}</button></span><b id="fScore"></b></p></div>
  <div class="card gtest"><h2>${t('gTest')}</h2><p>${t('gTestTxt')}</p><p class="mute" style="font-size:.9rem">${t('gRound', { n: tryN, b: l.mc.length + l.fill.length })}</p>${best != null ? `<p class="${best >= 80 ? 'ok' : 'mute'}">${t('gBest', { p: best })}</p>` : ''}<button type="button" id="gStart">${t('gStart')}</button></div>
  <p class="row" style="justify-content:space-between">${i > 0 ? `<a class="btn alt" href="#/grammar/${b}/${ls[i - 1].u}">${t('gPrev', { n: ls[i - 1].u })}</a>` : '<span></span>'}${i < ls.length - 1 ? `<a class="btn alt" href="#/grammar/${b}/${ls[i + 1].u}">${t('gNext', { n: ls[i + 1].u })}</a>` : ''}</p>`;
  const mcDone = {}, mcShow = () => { const v = Object.values(mcDone); $('#mcScore').textContent = v.length ? t('gScore', { n: v.filter(Boolean).length, m: MI.length }) : '' };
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
    }); $('#fScore').textContent = t('gScore', { n, m: FI.length });
  };
  $('#fReset').onclick = () => { document.querySelectorAll('#gFill .fq').forEach(box => { const inp = box.querySelector('input'); inp.value = ''; inp.className = 'gin'; box.querySelector('.gsol').textContent = '' }); $('#fScore').textContent = '' };
  $('#gFill').onkeydown = e => { if (e.key == 'Enter' && e.target.matches('.gin')) { e.preventDefault(); const all = [...document.querySelectorAll('#gFill .gin')], j = all.indexOf(e.target); (all[j + 1] || $('#fCheck')).focus() } };
  $('#gStart').onclick = () => startGrammarTest(b, l); planBar();
}
// grammatika testi: savollar to'plami foydalanuvchi va dars bo'yicha bir marta (seed bilan) aralashtiriladi va 5 talik bo'laklarga bo'linadi
const gRng = s => { let h = 1779033703 ^ s.length; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 } };
const sShuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
// k = nechanchi urinish (0 dan): 0–2 — har safar yangi bo'lak, 3 — 80% yangi + 20% eski, 4+ — hammasi aralash
function gRound(len, n, k, seed) {
  const ord = sShuffle([...Array(len).keys()], gRng(seed)), ch = [];
  for (let i = 0; i + n <= ord.length; i += n) ch.push(ord.slice(i, i + n));
  if (k < 3 && ch[k]) return ch[k];
  if (k == 3 && ch.length > 3) { const fresh = shuffle(ch.slice(3).flat()).slice(0, Math.round(n * .8)); return [...fresh, ...shuffle(ch.slice(0, 3).flat()).slice(0, n - fresh.length)] }
  return shuffle(ord).slice(0, n);
}
const gTries = (b, u) => { const k = `mz_gtry_${ME}_${b}_${u}`; return { n: Math.max(gAtt(mine(), b, u).length, +LS(k, 0) || 0), inc() { try { localStorage.setItem(k, this.n + 1) } catch { } } } };
function startGrammarTest(b, l) {
  const tr = gTries(b, l.u), k = tr.n, seed = `${ME}|${b}|${l.u}`, fx = b[0] == 'm' ? 'm' : ''; tr.inc();   // fx: Momente savollari id si "m" bilan tugaydi (ball bazada id bo'yicha sanaladi, Menschen bilan aralashmasin)
  const mc = gRound(l.mc.length, 5, k, seed + '|m').map(i => { const q = l.mc[i]; return { id: `g${l.u}-m${i}${fx}`, dir: 'g', q: q[0], a: q[1][q[2]], acc: [q[1][q[2]]], opts: shuffle(q[1].slice()), emoji: '' } });
  const fl = gRound(l.fill.length, 5, k, seed + '|f').map(i => { const q = l.fill[i]; return { id: `g${l.u}-f${i}${fx}`, dir: 'g', q: q[0], a: q[1].split('|')[0], acc: q[1].split('|'), emoji: '' } });
  QZ = { qs: shuffle([...mc, ...fl]), o: { kind: 'grammar', book: b, u: l.u, round: k + 1 }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}

/* ---------- LESEN (o'qish) ---------- */
const LB = window.LESEN_BOOKS || [], LBM = Object.fromEntries(LB.map(b => [b.id, b])), LLS = b => (window.LESEN || {})[b] || [];
const lbName = b => LBM[b] ? `${LBM[b].name} ${LBM[b].level}` : b;
// lesen so'zlari: id = "L<kitob>:<u>:<k>", WMAP ga qo'shilmaydi (Wortschatz statistikasi aralashmasin)
const LWMAP = {};
const lWords = (b, u) => { const l = LLS(b).find(x => x.u == u); return (l?.words || []).map((s, k) => { const [de, uz, ru, en] = s.split('|'), id = `L${b}:${u}:${k}`; return LWMAP[id] || (LWMAP[id] = { id, u, de, uz, ru, en, e: '' }) }) };
LB.forEach(b => LLS(b.id).forEach(l => lWords(b.id, l.u)));
const lAtt = (att, b) => att.filter(a => a.mode == 'lesen' && a.direction == b);
const lBest = (att, b, u) => { const xs = lAtt(att, b).filter(a => (a.units || '').match(/L(\d+)$/)?.[1] == u); return xs.length ? Math.max(...xs.map(pct)) : null };
// so'z shakllari: matnda so'zni topish uchun (taxminiy: artikl, ko'plik va fe'l qo'shimchalari)
function lForms(de) {
  const out = { forms: new Set(), pre: [], ph: [] };
  for (let alt of de.split(' / ')) {
    alt = alt.replace(/\(.*?\)/g, '').split(',')[0].trim().replace(/^(der\/das|der\/die|der|die|das)\s+/i, '').replace(/[?!.]/g, '').trim(); if (!alt) continue;
    const lo = alt.toLowerCase();
    if (/\s/.test(lo)) { const tk = lo.split(/\s+/).filter(x => x && x != '...'); if (tk.length > 1 && !lo.includes('...')) out.ph.push(tk); else if (tk.length) out.forms.add(tk[0]); continue }
    if (lo.endsWith('-')) { out.pre.push([lo.slice(0, -1), /^[A-ZÄÖÜ]/.test(alt) ? 9 : 3]); continue }
    out.forms.add(lo); if (lo.length < 3) continue;
    ['e', 'en', 'er', 'es', 'em', 'n', 's'].forEach(x => out.forms.add(lo + x));
    if (/en$/.test(lo)) { const st = lo.slice(0, -2); ['e', 'st', 't', 'est', 'et', 'te'].forEach(x => out.forms.add(st + x)); out.forms.add('ge' + st + 't') }
    else if (/n$/.test(lo)) { const st = lo.slice(0, -1); ['e', 'st', 't'].forEach(x => out.forms.add(st + x)) }
  }
  return out;
}
function lIndex(ws) {
  const one = new Map(), pre = [], ph = [];
  ws.forEach(w => { const f = lForms(w.de); f.forms.forEach(x => { if (!one.has(x)) one.set(x, w) }); f.pre.forEach(([p, n]) => pre.push([p, n, w])); f.ph.forEach(tk => ph.push([tk, w])) });
  ph.sort((a, b) => b[0].length - a[0].length); return { one, pre, ph };
}
function lTextHtml(text, ws) {
  const ix = lIndex(ws);
  return text.split(/\n\n+/).map(par => {
    const tk = par.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*|[^A-Za-zÄÖÜäöüß]+/g) || [], isW = s => /^[A-Za-zÄÖÜäöüß]/.test(s); let h = '';
    for (let i = 0; i < tk.length; i++) {
      const s = tk[i]; if (!isW(s)) { h += esc(s); continue }
      let hit = null;
      for (const [p, w] of ix.ph) { let j = i, ok = true, end = i; for (const x of p) { while (j < tk.length && !isW(tk[j])) j++; if (j >= tk.length || tk[j].toLowerCase() != x) { ok = false; break } end = j; j++ } if (ok) { hit = [w, end]; break } }
      if (hit) { h += `<span class="lw" tabindex="0" data-w="${hit[0].id}">${esc(tk.slice(i, hit[1] + 1).join(''))}</span>`; i = hit[1]; continue }
      const lo = s.toLowerCase(); let w = ix.one.get(lo); if (!w) { const p = ix.pre.find(([p, n]) => lo.startsWith(p) && lo.length <= p.length + n); if (p) w = p[2] }
      h += w ? `<span class="lw" tabindex="0" data-w="${w.id}">${esc(s)}</span>` : esc(s);
    }
    return `<p>${h}</p>`;
  }).join('');
}
const sayDe = s => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = 'de-DE'; u.rate = .92; speechSynthesis.speak(u) } catch { } };
function lesenBooks() {
  app.innerHTML = `${sHead('lesen', 'Lesen', t('lesen'), t('booksSub'))}<div class="btg two">${LB.map((b, i) => {
    const ls = LLS(b.id), k = ['a1.1', 'a1.2', 'm1.1', 'm1.2'][i % 4]; if (b.soon || !ls.length) return soonT(k, `${b.name} ${b.level}`, 'Lesen');
    const done = ls.filter(l => (lBest(mine(), b.id, l.u) ?? 0) >= 80).length;
    return pt(k, `${esc(b.name)} ${esc(b.level)}`, 'Lesen', `Lektion ${ls[0].u}–${ls[ls.length - 1].u} · ${ls.reduce((n, l) => n + l.words.length, 0)} ${t('wordsN')}`, '#/lesen/' + b.id, { pc: pcOf(done, ls.length), foot: t('gPassed', { n: done, m: ls.length }) });
  }).join('')}</div>`;
}
function lesenLessons(b) {
  app.innerHTML = `${sHead('lesen', 'Lesen', esc(lbName(b)), t('lLessonsSub'))}<div class="btg three">${LLS(b).map((l, i) => {
    const best = lBest(mine(), b, l.u), o = { ph: 'l' + l.u, cls: 'rv', deT: 1 }; if (best != null) { o.pc = best; o.foot = t('gBest', { p: best }) } if (best >= 80) { o.badge = ic('check'); o.cls += ' okb' }
    return pt('l' + l.u, esc(l.title), 'Lektion ' + l.u, `<span lang="de">„${esc(cut(l.text.split(/[.!?]/)[0], 60))}…“</span> · ${l.words.length} ${t('wordsN')}`, `#/lesen/${b}/${l.u}`, o).replace('style="', `style="--i:${i % 3};`);
  }).join('')}</div>`; reveal();
}
const LS_ = { dir: 'a', mode: 'choice', cnt: 20 };
function lesenLesson(b, u) {
  const ls = LLS(b), i = ls.findIndex(l => l.u == u), l = ls[i]; if (!l) return lesenLessons(b);
  const ws = lWords(b, u), best = lBest(mine(), b, u), L = LANG.toUpperCase();
  const P2 = (lbl, on, k, v) => `<button type="button" class="pill${on ? ' on' : ''}" data-k="${k}" data-v="${v}">${lbl}</button>`;
  // bo'shliqli gaplar: lug'at so'zi uchraydigan gaplardan 8 tasi
  const ix = lIndex(ws), sents = l.text.replace(/\n+/g, ' ').match(/[^.!?]+[.!?]/g) || [], cloze = [];
  for (const s of shuffle(sents.slice())) { if (cloze.length >= 8) break; const tk = s.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g) || [];
    const cand = shuffle(tk.filter(x => x.length > 3 && ix.one.get(x.toLowerCase()))); if (!cand.length) continue; const ans = cand[0], w = ix.one.get(ans.toLowerCase());
    const form = x => { const f = x.de.split(',')[0].replace(/^(der|die|das)\s+/, '').split(' / ')[0].trim(); return f && !/\s/.test(f) && !f.endsWith('-') && f.toLowerCase() != ans.toLowerCase() ? f : '' };
    const wrong = pickWrong(w, [ws], 3, form, false).map(form);
    cloze.push({ q: s.trim().replace(new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${ans}(?![A-Za-zÄÖÜäöüß])`), `$1___`), a: ans, o: shuffle([ans, ...wrong]), w }) }
  app.innerHTML = `${lsHead('l' + u, `<span lang="de">Lektion ${l.u}</span>`, esc(l.title), `${esc(lbName(b))} · Lesen`)}
  <div class="card ltext"><div class="row" style="justify-content:space-between;gap:8px;align-items:center"><h2 style="margin:0">📖 ${t('lText')}</h2><span class="row" style="gap:6px"><button type="button" class="pill sm" id="lSay">🔊 ${t('lListen')}</button><button type="button" class="pill sm" id="lFs" title="A+">A⁺</button><button type="button" class="pill sm" id="lHl" aria-pressed="true">🖍</button></span></div>
  <p class="mute" style="font-size:.86rem;margin:6px 0 4px">${t('lTapHint')}</p><div class="lbody" lang="de" id="lBody">${lTextHtml(l.text, ws)}</div></div>
  <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">📚 ${t('lWords')} <span class="mute" style="font-weight:500">(${ws.length})</span></h2><span class="row" style="gap:6px">${LANGS.map(x => `<button type="button" class="pill sm${x == LANG ? ' on' : ''}" data-wl="${x}">${x.toUpperCase()}</button>`).join('')}</span></div>
  <div class="lwl" id="lWl">${ws.map(w => `<div class="lwr"><b lang="de">${esc(w.de)}</b><span data-tr>${esc(w[LANG])}</span><button type="button" class="linkish" data-say="${esc(w.de.split(',')[0])}" aria-label="${t('lListen')}">🔊</button></div>`).join('')}</div></div>
  <h2 class="gsec">${t('gExercises')}</h2>
  <div class="card" id="lQz"><h2>A · ${t('lPractice')}</h2><p class="mute" style="margin-top:-6px;font-size:.9rem">${t('lPracticeSub')}</p>
  <div class="row">${P2('DE → ' + L, LS_.dir == 'a', 'dir', 'a')}${P2(L + ' → DE', LS_.dir == 'b', 'dir', 'b')}${P2('DE ⇄ ' + L, LS_.dir == 'mix', 'dir', 'mix')}</div>
  <div class="row">${P2('🔘 ' + t('mChoice'), LS_.mode == 'choice', 'mode', 'choice')}${P2('⌨ ' + t('mType'), LS_.mode == 'type', 'mode', 'type')}</div>
  <div class="row">${[10, 20, 30].map(n => P2(n, LS_.cnt == n, 'cnt', n)).join('')}${P2(t('all'), LS_.cnt == 0, 'cnt', 0)}</div>
  ${best != null ? `<p class="${best >= 80 ? 'ok' : 'mute'}" style="margin:8px 0">${t('gBest', { p: best })}</p>` : ''}<p style="margin:10px 0 0"><button type="button" id="lStart">▶ ${t('start')}</button></p></div>
  ${cloze.length ? `<div class="card" id="lCz"><h2>B · ${t('lCloze')}</h2><p class="mute" style="margin-top:-6px;font-size:.9rem">${t('lClozeSub')}</p>${cloze.map((c, k) => `<div class="gq" data-k="${k}"><p lang="de"><span class="gn">${k + 1}.</span> ${esc(c.q).replace('___', '<span class="gap">___</span>')}</p><div class="row">${c.o.map(o => `<button type="button" class="pill" data-o="${esc(o)}" lang="de">${esc(o)}</button>`).join('')}</div></div>`).join('')}
  <p class="row" style="justify-content:space-between;margin-top:14px"><b id="czScore"></b><button type="button" class="alt" id="czReset">${t('gReset')}</button></p></div>` : ''}
  <p class="row" style="justify-content:space-between">${i > 0 ? `<a class="btn alt" href="#/lesen/${b}/${ls[i - 1].u}">${t('gPrev', { n: ls[i - 1].u })}</a>` : '<span></span>'}${i < ls.length - 1 ? `<a class="btn alt" href="#/lesen/${b}/${ls[i + 1].u}">${t('gNext', { n: ls[i + 1].u })}</a>` : ''}</p>`;
  // so'zni bosganda tarjima
  const pop = () => { let p = $('#lwPop'); if (!p) { p = document.createElement('div'); p.id = 'lwPop'; p.setAttribute('role', 'tooltip'); document.body.appendChild(p) } return p };
  const show = el => { const w = LWMAP[el.dataset.w]; if (!w) return; const p = pop(), r = el.getBoundingClientRect();
    p.innerHTML = `<b lang="de">${esc(w.de)}</b><div>${esc(w[LANG])}</div><small class="mute">${LANGS.filter(x => x != LANG).map(x => `${x.toUpperCase()}: ${esc(w[x])}`).join(' · ')}</small><button type="button" class="linkish" id="lwSay">🔊</button>`;
    p.hidden = false; const pw = Math.min(300, innerWidth - 16); p.style.width = pw + 'px'; p.style.left = Math.max(8, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 8)) + 'px';
    const below = r.bottom + 8 + p.offsetHeight < innerHeight; p.style.top = (below ? r.bottom + 8 : r.top - p.offsetHeight - 8) + 'px';
    $('#lwSay').onclick = e => { e.stopPropagation(); sayDe(w.de.split(',')[0]) }; document.querySelectorAll('.lw.act').forEach(x => x.classList.remove('act')); el.classList.add('act') };
  const hide = () => { const p = $('#lwPop'); if (p) p.hidden = true; document.querySelectorAll('.lw.act').forEach(x => x.classList.remove('act')) };
  $('#lBody').onclick = e => { const el = e.target.closest('.lw'); if (el) { e.stopPropagation(); show(el) } };
  $('#lBody').onkeydown = e => { if ((e.key == 'Enter' || e.key == ' ') && e.target.matches('.lw')) { e.preventDefault(); show(e.target) } };
  app.onclick = e => { if (!e.target.closest('#lwPop') && !e.target.closest('.lw')) hide() }; addEventListener('scroll', hide, { passive: true, once: true }); addEventListener('hashchange', hide, { once: true });
  $('#lSay').onclick = () => { if (speechSynthesis.speaking) { speechSynthesis.cancel(); return } sayDe(l.text.replace(/\n+/g, ' ')) };
  $('#lFs').onclick = () => $('#lBody').classList.toggle('big');
  $('#lHl').onclick = () => { const on = $('#lBody').classList.toggle('nohl'); $('#lHl').setAttribute('aria-pressed', String(!on)) };
  document.querySelectorAll('[data-wl]').forEach(x => x.onclick = () => { document.querySelectorAll('[data-wl]').forEach(y => y.classList.toggle('on', y == x)); document.querySelectorAll('#lWl [data-tr]').forEach((s, k) => s.textContent = ws[k][x.dataset.wl]) });
  $('#lWl').onclick = e => { const s = e.target.closest('[data-say]'); if (s) sayDe(s.dataset.say) };
  $('#lQz').onclick = e => { const x = e.target.closest('[data-k]'); if (!x) return; LS_[x.dataset.k] = x.dataset.k == 'cnt' ? +x.dataset.v : x.dataset.v; x.parentNode.querySelectorAll('[data-k]').forEach(y => y.classList.toggle('on', y == x)) };
  $('#lStart').onclick = () => startLesenQuiz(b, u);
  if ($('#lCz')) {
    const done = {}, sc = () => { const v = Object.values(done); $('#czScore').textContent = v.length ? t('gScore', { n: v.filter(Boolean).length, m: cloze.length }) : '' };
    $('#lCz').onclick = e => { const bt = e.target.closest('[data-o]'); if (!bt) return; const box = bt.closest('.gq'), k = +box.dataset.k; if (k in done) return; const ok = bt.dataset.o == cloze[k].a; done[k] = ok;
      box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o == cloze[k].a) x.classList.add('ok-b') }); if (!ok) bt.classList.add('bad-b');
      box.querySelector('.gap').textContent = cloze[k].a; box.querySelector('.gap').classList.add(ok ? 'ok' : 'bad'); sc() };
    $('#czReset').onclick = () => lesenLesson(b, u);
  }
}
function startLesenQuiz(b, u) {
  const all = lWords(b, u), L = LANG; let ws = shuffle(all.slice()); if (LS_.cnt) ws = ws.slice(0, LS_.cnt);
  const qs = ws.map(w => {
    const d = LS_.dir == 'a' ? 'de-' + L : LS_.dir == 'b' ? L + '-de' : (Math.random() < .5 ? 'de-' + L : L + '-de'), [f, to] = d.split('-'), a = w[to];
    const it = { id: w.id, dir: d, q: w[f], a, acc: accepts(a, to), emoji: '' };
    if (LS_.mode == 'choice') Object.assign(it, mkOpts(w, [all, allLesenWords(), WORDS], 5, to));
    return it;
  });
  QZ = { qs, o: { kind: 'lesen', book: b, u, mode: LS_.mode, lang: L, dir: LS_.dir }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}

/* ---------- JONLI O'YIN (Live battle) ---------- */
let LIVEOK = true, LV = null;
const LCOL = [['#e21b3c', '▲'], ['#1368ce', '◆'], ['#c98a00', '●'], ['#26890c', '■']];
const ltx = x => x == null ? '' : typeof x == 'string' ? x : (x[LANG] || x.uz || '');
const liveErr = e => { const m = String(e?.message || e || ''); if (/live_|function .*live|schema cache/.test(m) && /not find|does not exist|schema cache/i.test(m)) { LIVEOK = false; return t('e_noLive') } const k = (m.match(/live_[a-z0-9_]+/) || [])[0]; return k && T['e_' + k] ? t('e_' + k) : errMsg(e) };
function liveHome() {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  app.innerHTML = `${sHead('arena', 'Live battle', 'Arena', t('liveIntro'))}
  <p><button type="button" id="lvNew" class="big">🎮 ${t('liveNew')}</button></p>
  <div class="card lv-join"><div><h2 style="margin:0">🔑 ${t('liveJoinT')}</h2><p class="mute" style="margin:4px 0 0;font-size:.9rem">${t('liveJoinSub')}</p></div>
  <form id="lvJ" class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="lvCode" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="123456" class="lv-code-in"><button>${t('liveJoin')}</button></form><p id="lvE" class="bad" style="grid-column:1/-1;margin:0;min-height:1em"></p></div>
  <div class="cards lv-steps">${[['1', t('liveS1'), t('liveS1d')], ['2', t('liveS2'), t('liveS2d')], ['3', t('liveS3'), t('liveS3d')]].map(([n, a, b]) => `<div class="card" style="margin:0"><span class="gnum">${n}</span><h2>${a}</h2><p class="mute" style="margin:0">${b}</p></div>`).join('')}</div>`;
  $('#lvNew').onclick = async () => { const r = await withBusy(SB.rpc('live_create', { p_settings: lvNorm(LS('mz_live', { types: LV_TYPES, lv: ['A1.1'], n: 10, time: 20, units: [] })) })); if (r.error) return $('#lvE').textContent = liveErr(r.error); location.hash = '#/live/' + r.data };
  $('#lvCode').oninput = e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6) };
  $('#lvJ').onsubmit = async e => { e.preventDefault(); const c = $('#lvCode').value; if (!/^\d{6}$/.test(c)) return $('#lvE').textContent = t('liveCode6');
    const r = await withBusy(SB.rpc('live_join', { p_code: c })); if (r.error) return $('#lvE').textContent = liveErr(r.error); location.hash = '#/live/' + r.data };
}
// savollar: boshlovchi tuzadi (hamma uchun bir xil savol va variantlar)
// Arena sozlamalari: types — bir nechta bo'lim (vocab/grammar/lesen), lv — darajalar (A1.1, A1.2…), units — Menschen lektionlari
const LV_TYPES = ['vocab', 'grammar', 'lesen', 'saetze', 'artikel', 'hoeren'];
const lvNorm = x => ({ ...x, types: x.types?.length ? x.types.slice() : x.type && x.type != 'mix' ? [x.type] : LV_TYPES.slice(), lv: x.lv?.length ? x.lv.slice() : ['A1.1'], units: (x.units || []).slice() });
const lvLevels = () => [...new Set([...BOOKS.filter(b => !b.soon).map(b => b.level), ...LB.filter(b => !b.soon).map(b => b.level)])].sort();
const lvUnits = lv => [...new Set(BOOKS.filter(b => !b.soon && lv.includes(b.level)).flatMap(b => [...unitsOf(b.id), ...gLessons(b.id).map(l => l.u)]))].sort((a, b) => a - b);
function liveQuestions(s0) {
  const s = lvNorm(s0), U = new Set(s.units), inU = u => !U.size || U.has(+u), G = { vocab: [], grammar: [], lesen: [], saetze: [], artikel: [], hoeren: [] };
  const mb = BOOKS.filter(b => !b.soon && s.lv.includes(b.level)), lbs = LB.filter(b => !b.soon && s.lv.includes(b.level));
  if (s.types.includes('vocab')) { const seen = new Set(); mb.forEach(b => { const all = bookWords(b.id), ws = all.filter(w => inU(w.u)); ws.forEach(w => { const k = wHeads(w)[0]; if (seen.has(k)) return; seen.add(k); G.vocab.push({ k: 'v', w, pool: ws.length >= 4 ? ws : all, bw: all }) }) }) }   // ikki darslikdagi bir xil so'z bir marta
  if (s.types.includes('lesen')) lbs.forEach(b => LLS(b.id).forEach(l => { const ws = lWords(b.id, l.u); ws.forEach(w => G.lesen.push({ k: 'v', w, pool: ws, bw: ws })) }));
  if (s.types.includes('grammar')) mb.forEach(b => gLessons(b.id).filter(l => !l.ref && inU(l.u)).forEach(l => l.mc.forEach(m => G.grammar.push({ k: 'g', m }))));
  const mbi = new Set(mb.map(b => b.id));
  if (s.types.includes('artikel')) { artWords(''); const seen = new Set(); WORDS.forEach(w => { const n = nounOf(w); if (n && n.only != 'Pl' && !ARTAMB.has(n.noun) && !seen.has(n.noun) && mbi.has(bookOf(w)) && inU(w.u)) { seen.add(n.noun); G.artikel.push({ k: 'a', n }) } }) }
  if (s.types.includes('saetze')) SZL.forEach(x => { if (mbi.has(x.lv) && inU(x.u)) G.saetze.push({ k: 's', x }) });
  if (s.types.includes('hoeren')) HRL.forEach(h => { if (mbi.has(h.lv) && h.d <= 2) h.q.forEach(q => { if (q.t == 'mc') G.hoeren.push({ k: 'h', h, q }) }) });
  // bo'limlar navbatma-navbat olinadi: lug'at ko'p bo'lsa ham grammatika va lesen savollari chetda qolmasin
  const gs = s.types.map(k => shuffle(G[k])).filter(x => x.length), pick = [];
  for (let r = 0; pick.length < s.n && gs.some(x => r < x.length); r++) for (const x of shuffle(gs.slice())) if (r < x.length && pick.length < s.n) pick.push(x[r]);
  const qs = [], ans = [], allL = allLesenWords();
  for (const it of shuffle(pick)) {
    if (it.k == 'a') { qs.push({ k: 'a', p: it.n.noun, o: ['der', 'die', 'das'] }); ans.push(['der', 'die', 'das'].indexOf(it.n.art)); continue }
    if (it.k == 's') { const x = it.x, o = shuffle([x.de, ...x.ds.map(d => x.raw.replace(/\[[^\]]+\]/, d))]); qs.push({ k: 's', p: { uz: x.uz, ru: x.ru, en: x.en }, o }); ans.push(o.indexOf(x.de)); continue }
    if (it.k == 'h') { const ord = shuffle([0, 1, 2, 3]); qs.push({ k: 'h', au: it.h.id, p: it.q.q, o: ord.map(j => it.q.o[j]) }); ans.push(ord.indexOf(it.q.a)); continue }
    if (it.k == 'g') { const o = shuffle(it.m[1].map((x, j) => [x, j])).slice(0, 4); if (!o.some(x => x[1] == it.m[2])) o[0] = [it.m[1][it.m[2]], it.m[2]]; const oo = shuffle(o); qs.push({ k: 'g', p: it.m[0], o: oo.map(x => x[0]) }); ans.push(oo.findIndex(x => x[1] == it.m[2])); continue }
    const w = it.w, de2x = Math.random() < .5, key = x => de2x ? x.uz : optDe(x.de), wr = pickWrong(w, [it.pool, it.bw, allL], 3, key, de2x);
    const all = shuffle([w, ...wr]), tr = x => ({ uz: x.uz, ru: x.ru, en: x.en });
    qs.push({ k: de2x ? 'd' : 'x', p: de2x ? w.de : tr(w), o: all.map(x => de2x ? tr(x) : optDe(x.de)), e: de2x ? '' : w.e || '' }); ans.push(all.indexOf(w));
  }
  return { qs, ans };
}
// ---- realtime "turtki": tezkor yangilanish uchun (ishlamasa ham sayt oddiy so'rovlar bilan ishlayveradi) ----
// Xabar ichidagi ma'lumotga ishonilmaydi: u faqat "hozir tekshir" degan signal.
const RT = {};
function rtOn(name, fn) {
  try { if (!SB?.channel) return; rtOff(name); const c = SB.channel(name, { config: { broadcast: { self: false } } }); c.on('broadcast', { event: 'n' }, () => { try { fn() } catch { } }); c.subscribe(); RT[name] = c } catch { }
}
function rtOff(name) { try { if (RT[name]) { SB.removeChannel(RT[name]); delete RT[name] } } catch { } }
function rtPing(name) {
  try { if (!SB?.channel) return; if (RT[name]) { RT[name].send({ type: 'broadcast', event: 'n', payload: {} }); return }
    const c = SB.channel(name); let done = false; c.subscribe(st => { if (st == 'SUBSCRIBED' && !done) { done = true; c.send({ type: 'broadcast', event: 'n', payload: {} }); setTimeout(() => { try { SB.removeChannel(c) } catch { } }, 1500) } });
    setTimeout(() => { if (!done) try { SB.removeChannel(c) } catch { } }, 6000) } catch { }
}
let ONLINE_N = null, ONLINE_T = 0;
async function onlineCount() { if (!SB || !LIVEOK) return null; if (Date.now() - ONLINE_T < 30000) return ONLINE_N; ONLINE_T = Date.now(); const r = await SB.rpc('live_online_count'); if (!r.error) ONLINE_N = r.data; return ONLINE_N }
const roomGet = () => { try { return sessionStorage.getItem('mz_room') || '' } catch { return '' } }, roomSet = c => { try { c ? sessionStorage.setItem('mz_room', c) : sessionStorage.removeItem('mz_room') } catch { } };
function roomBar() { const c = roomGet(), b = $('#roomBar'); if (b) b.remove(); if (!c || !ME || location.hash == '#/live/' + c) return;
  const d = document.createElement('a'); d.id = 'roomBar'; d.href = '#/live/' + c; d.innerHTML = `🎮 ${t('liveInRoom', { c: c.slice(0, 3) + ' ' + c.slice(3) })} <b>${t('liveBack')} →</b>`; $('#main').prepend(d) }
function liveRoom(code) {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  if (!/^\d{6}$/.test(code)) return location.hash = '#/live';
  const h0 = location.hash; LV = { code, st: null, off: null, rtt: 1e9, after: 0, chat: [], key: '', answering: false, joined: false, unseen: 0, sent: {}, chatOpen: innerWidth > 980, tok: 0, pend: 0, set: null };
  roomSet(code);
  app.innerHTML = `<div class="lv-wrap${LV.chatOpen ? ' chat-on' : ''}" id="lvW"><div class="lv-main" id="lvM"><p class="mute">…</p></div>
  <aside class="lv-chat card" id="lvC" aria-label="${t('liveChat')}"><div class="ch-h" style="justify-content:space-between"><b>💬 ${t('liveChat')}</b><button type="button" class="tr-x" id="lvCx" aria-label="${t('trClose')}">✕</button></div>
  <div class="ch-l" id="lvCl"><p class="mute ch-empty" style="font-size:.88rem">${t('liveChatEmpty')}</p></div><form class="ch-f" id="lvCf"><textarea id="lvCt" rows="1" maxlength="500" placeholder="${t('msgPh')}"></textarea><button aria-label="${t('msgSend')}">➤</button></form></aside>
  <button type="button" class="lv-chat-fab" id="lvCb" aria-label="${t('liveChat')}">💬<span class="nbadge" id="lvCn" hidden></span></button></div>`;
  const W = $('#lvW'), M = $('#lvM'), setChat = on => { LV.chatOpen = on; W.classList.toggle('chat-on', on); if (on) { LV.unseen = 0; $('#lvCn').hidden = true; const l = $('#lvCl'); l.scrollTop = l.scrollHeight } };
  $('#lvCb').onclick = () => setChat(!LV.chatOpen); $('#lvCx').onclick = () => setChat(false);
  const ct = $('#lvCt'); ct.onkeydown = e => { if (e.key == 'Enter' && !e.shiftKey) { e.preventDefault(); $('#lvCf').requestSubmit() } };
  const ping = () => rtPing('arena-' + code);
  $('#lvCf').onsubmit = async e => { e.preventDefault(); const b = ct.value.trim(); if (!b) return; ct.value = ''; const r = await SB.rpc('live_chat_send', { p_code: code, p_body: b }); if (r.error) { ct.value = b; return toast(liveErr(r.error)) } ping(); tick() };
  const now = () => Date.now() + (LV.off || 0);
  const pl = p => `<div class="lv-p${p.me ? ' me' : ''}"><span class="mav">${esc(p.name[0].toUpperCase())}</span><span class="nm">${nameHtml({ username: p.name, prefix: p.prefix, prefix_color: p.prefix_color })}${p.host ? ' 👑' : ''}${p.me ? ` <small class="mute">(${t('msgYou').toLowerCase()})</small>` : ''}</span>`;
  const players = (s, mini) => `<div class="lv-pl">${s.players.map(p => `${pl(p)}${s.status == 'lobby' ? `<span class="dot${p.online ? ' on' : ''}"></span>` : `<span class="sc">${mini && p.last != null ? `<small class="${p.last ? 'ok' : 'mute'}">+${p.last}</small> ` : ''}<b>${p.score}</b></span>`}</div>`).join('')}</div>`;
  // ---- lobbi: bir marta chiziladi, keyin faqat kerakli qismlari yangilanadi (telefonda bosish yo'qolmasin) ----
  const setHtml = (x0, host) => { const x = lvNorm(x0), P = (lbl, on, k, v) => `<button type="button" class="pill${on ? ' on' : ''}" data-k="${k}" data-v="${v}"${host ? '' : ' disabled'}>${lbl}</button>`, us = lvUnits(x.lv);
    return `<h3>${t('liveType')} <small class="mute" style="font-weight:500">· ${t('liveMulti')}</small></h3><div class="row">${LV_TYPES.map(k => P(t('liveTy_' + k), x.types.includes(k), 'ty', k)).join('')}</div>
      <h3>${t('liveLv')} <small class="mute" style="font-weight:500">· ${t('liveMulti')}</small></h3><div class="row">${lvLevels().map(l => P(l, x.lv.includes(l), 'lv', l)).join('')}</div>
      <h3>${t('liveUnits')}</h3><div class="row">${us.map(u => P(u, x.units.includes(u), 'unit', u)).join('')}${P(t('all'), !x.units.length, 'unit', 0)}</div>
      <h3>${t('liveN')}</h3><div class="row">${[5, 10, 15, 20, 30].map(v => P(v, x.n == v, 'n', v)).join('')}</div>
      <h3>${t('liveTime')}</h3><div class="row">${[5, 10, 15, 20, 30, 60].map(v => P(v + 's', x.time == v, 'time', v)).join('')}</div>` };
  function lobby(s) {
    M.innerHTML = `<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><div><h1 style="margin:0">🎮 Arena · ${t('liveLobby')}</h1><p class="mute" style="margin:2px 0 0" id="lvHost"></p></div>
    <span class="row" style="gap:8px" id="lvBtns"></span></div>
    <div class="lv-codebox"><span>${t('liveCodeL')}</span><b>${s.code.slice(0, 3)} ${s.code.slice(3)}</b><button type="button" class="pill sm" id="lvCopy">📋 ${t('trCopy')}</button><button type="button" class="pill sm tgshare" id="lvShare">✈ ${t('liveShare')}</button><small class="mute">${t('liveCodeSub')}</small></div>
    <p id="lvMsg" class="bad" style="margin:4px 0;min-height:1em"></p>
    <div class="lv-grid"><div class="card" id="lvSetC"><h2>⚙ ${t('liveSettings')}</h2><p class="mute" id="lvSetNote" style="margin-top:-6px;font-size:.85rem"></p><div id="lvSet"></div><p class="mute" style="font-size:.82rem;margin:10px 0 0">${t('livePts')}</p></div>
    <div class="card"><h2>👥 ${t('livePlayers')} (<span id="lvPn"></span>)</h2><div id="lvPl"></div><p class="mute" id="lvNeed" style="font-size:.86rem"></p></div>
    <div class="card"><h2>🟢 ${t('liveOnline')}</h2><p class="mute" style="margin-top:-6px;font-size:.85rem" id="lvOnInfo"></p><div id="lvOn"></div>
      <form id="lvInv" class="row" style="gap:6px;flex-wrap:nowrap;margin-top:8px"><input type="text" id="lvInvU" placeholder="${t('msgTo')}" autocapitalize="off" style="margin:0"><button class="alt" style="white-space:nowrap">＋</button></form></div></div>`;
    $('#lvShare').onclick = () => shareRoom(s.code);
    $('#lvCopy').onclick = async () => { try { await navigator.clipboard.writeText(s.code); $('#lvCopy').textContent = t('trCopied') } catch { } };
    $('#lvSet').onclick = async e => { const b = e.target.closest('[data-k]'); if (!b || b.disabled || !LV.st?.is_host) return;
      const ns = lvNorm(LV.set || LV.st.settings), k = b.dataset.k, v = k == 'ty' || k == 'lv' ? b.dataset.v : +b.dataset.v;
      const tog = (arr, v) => arr.includes(v) ? (arr.length > 1 ? arr.filter(z => z != v) : arr) : [...arr, v];   // kamida bittasi tanlangan qoladi
      if (k == 'unit') { if (!v) ns.units = []; else ns.units = ns.units.includes(v) ? ns.units.filter(u => u != v) : [...ns.units, v].sort((a, b) => a - b) }
      else if (k == 'ty') ns.types = LV_TYPES.filter(z => tog(ns.types, v).includes(z));
      else if (k == 'lv') { ns.lv = tog(ns.lv, v).sort(); const ok = lvUnits(ns.lv); ns.units = ns.units.filter(u => ok.includes(u)) }
      else ns[k] = v;
      ns.type = ns.types.length == 1 ? ns.types[0] : 'mix';
      LV.set = ns; LV.pend = Date.now(); $('#lvSet').innerHTML = setHtml(ns, true);   // darhol ko'rinadi
      localStorage.setItem('mz_live', JSON.stringify(ns)); const r = await SB.rpc('live_settings', { p_code: code, p_settings: ns });
      if (r.error) { $('#lvMsg').textContent = liveErr(r.error); LV.set = null } else { LV.pend = Date.now(); ping() } };
    $('#lvOn').onclick = e => { const b = e.target.closest('[data-inv]'); if (b) { b.disabled = true; invite(b.dataset.inv) } };
    $('#lvInv').onsubmit = e => { e.preventDefault(); const u = $('#lvInvU').value.trim().toLowerCase().replace(/^@/, ''); if (u) { invite(u); $('#lvInvU').value = '' } };
    $('#lvBtns').onclick = async e => { const b = e.target.closest('button'); if (!b) return;
      if (b.id == 'lvStart') { const x = LV.set || LV.st.settings, q = liveQuestions(x); if (q.qs.length < 1) return $('#lvMsg').textContent = t('liveNoQ');
        b.disabled = true; const r = await withBusy(SB.rpc('live_start', { p_code: code, p_questions: q.qs, p_answers: q.ans })); if (r.error) { b.disabled = false; return $('#lvMsg').textContent = liveErr(r.error) } ping(); tick() }
      if (b.id == 'lvClose') { if (!(await ask(t('liveCloseQ')))) return; await withBusy(SB.rpc('live_close', { p_code: code })); ping(); roomSet(''); location.hash = '#/live' }
      if (b.id == 'lvLeave') { await withBusy(SB.rpc('live_leave', { p_code: code })); ping(); roomSet(''); location.hash = '#/live' } };
    lobbyUpd(s);
  }
  function lobbyUpd(s) {
    const host = s.is_host, n2 = s.players.length;
    // server sozlamalari faqat biz hozir o'zgartirmayotgan bo'lsak qo'yiladi
    if (LV.set && (Date.now() - LV.pend > 4000 || JSON.stringify(LV.set) == JSON.stringify(s.settings))) LV.set = null;
    const x = LV.set || s.settings, sk = JSON.stringify(x) + host;
    if ($('#lvSet').dataset.k != sk) { $('#lvSet').innerHTML = setHtml(x, host); $('#lvSet').dataset.k = sk }
    $('#lvSetNote').textContent = host ? '' : t('liveOnlyHost'); $('#lvHost').textContent = t('liveRoomOf', { n: s.host });
    const bk = host + '|' + n2; if ($('#lvBtns').dataset.k != bk) { $('#lvBtns').dataset.k = bk;
      $('#lvBtns').innerHTML = (host ? `<button type="button" id="lvStart"${n2 < 2 ? ' disabled' : ''}>▶ ${t('liveStart')}</button><button type="button" class="alt" id="lvClose">${t('liveClose')}</button>` : '') + `<button type="button" class="alt" id="lvLeave">${t('liveLeave')}</button>` }
    $('#lvPn').textContent = n2; const ph = s.players.map(p => `${pl(p)}<span class="dot${p.online ? ' on' : ''}"></span></div>`).join('');
    if ($('#lvPl').dataset.h != ph) { $('#lvPl').innerHTML = `<div class="lv-pl">${ph}</div>`; $('#lvPl').dataset.h = ph }
    $('#lvNeed').textContent = n2 < 2 ? t('liveNeed2') : '';
    const on = s.online || []; $('#lvOnInfo').textContent = t('liveOnlineInfo', { n: Math.max(0, (s.online_n || 1) - 1), m: on.length });
    const oh = onlineHtml(s); if ($('#lvOn').dataset.h != oh) { $('#lvOn').innerHTML = oh; $('#lvOn').dataset.h = oh }
  }
  const onlineHtml = s => (s.online || []).length ? (s.online || []).map(u => `<div class="lv-p"><span class="mav">${esc(u.name[0].toUpperCase())}</span><span class="nm">${nameHtml({ username: u.name, prefix: u.prefix, prefix_color: u.prefix_color })}</span>${LV.sent[u.name] && Date.now() - LV.sent[u.name] < 120000 ? `<small class="ok">✓ ${t('liveSent')}</small>` : `<button type="button" class="pill sm" data-inv="${esc(u.name)}" aria-label="${t('liveInvite')} ${esc(u.name)}">＋</button>`}</div>`).join('') : `<p class="mute" style="font-size:.9rem">${t('liveNoOnline')}</p>`;
  const invite = async name => { const r = await SB.rpc('live_invite', { p_code: code, p_username: name }); if (r.error) return $('#lvMsg') && ($('#lvMsg').textContent = liveErr(r.error)); LV.sent[name] = Date.now(); rtPing('inv-' + name); if ($('#lvOn') && LV.st) { $('#lvOn').dataset.h = ''; lobbyUpd(LV.st) } toast('✓ ' + t('liveSentTo', { n: name }), 'ok') };
  // ---- o'yin: taymer va sanoq har kadrda (rAF) server soatiga qarab chiziladi ----
  function game(s) {
    const q = s.question, qn = s.q_index + 1, my = s.players.find(p => p.me), T0 = new Date(s.q_start).getTime(), tm = s.settings.time, tok = ++LV.tok;
    if (!q) { M.innerHTML = `<div class="lv-count"><small class="mute">${t('liveQ', { i: qn, n: s.n })}</small><b id="lvCd"></b><span>${t('liveGetReady')}</span></div>`;
      const cd = () => { if (LV.tok != tok || !$('#lvCd')) return; const left = (T0 - now()) / 1000; $('#lvCd').textContent = Math.max(1, Math.ceil(left)); if (left > 0) requestAnimationFrame(cd); else tick() }; cd(); return }
    const rev = s.correct != null, picked = s.my_choice, hint = q.k == 'g' ? t('gHint') : q.k == 'd' ? t('findTr') : q.k == 'a' ? t('liveArtHint') : q.k == 's' ? t('szQtde') : q.k == 'h' ? t('liveHrHint') : t('findDe');
    M.innerHTML = `<div class="lv-top"><span class="tag">${t('liveQ', { i: qn, n: s.n })}</span><span class="lv-score">⭐ <b>${my?.score ?? 0}</b></span></div>
    <div class="lv-timer"><i id="lvBar"></i></div><div class="lv-q card"><div class="lv-qt" lang="${['x', 's', 'h'].includes(q.k) ? '' : 'de'}">${q.e ? `<span style="font-size:2rem">${q.e}</span><br>` : ''}${q.k == 'h' ? `<button type="button" class="hr-play lv-au" data-au="${esc(q.au)}" aria-label="🔊"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>` : ''}${q.k == 'g' ? esc(q.p).replace('___', '<span class="gap">___</span>') : esc(ltx(q.p))}</div><div class="mute" style="font-size:.9rem">${hint}</div><b class="lv-sec" id="lvSec"></b></div>
    <div class="lv-opts" id="lvO">${q.o.map((o, j) => `<button type="button" data-j="${j}" style="--c:${LCOL[j][0]}" class="${rev ? (j == s.correct ? 'right' : j == picked ? 'wrong' : 'dim') : picked != null ? (j == picked ? 'pick' : 'dim') : ''}"${picked != null || rev ? ' disabled' : ''}><i aria-hidden="true">${LCOL[j][1]}</i><span lang="${q.k == 'd' ? '' : 'de'}">${esc(ltx(o))}</span></button>`).join('')}</div>
    <div id="lvFb" class="lv-fb">${rev ? (picked == null ? `<span class="mute">${t('liveNoAns')}</span>` : s.my_points ? `<span class="ok">✔ +${s.my_points}</span>` : `<span class="bad">✘ 0</span>`) : picked != null ? `<span class="mute">${t('liveWait', { a: s.players.filter(p => p.answered).length, n: s.players.length })}</span>` : ''}</div>
    ${rev ? `<div class="card"><h2>🏆 ${t('liveTop')}</h2>${players({ ...s, players: s.players.slice(0, 6) }, 1)}</div>` : ''}`;
    if (rev && picked != null) hap(s.my_points ? 'ok' : 'bad');
    if (q.k == 'h') { const k = code + ':' + s.q_index, playAu = () => { if (HRA) HRA.pause(); HRA = new Audio(`audio/h/${q.au}.mp3?v=1`); HRA.play().catch(() => { }) };
      if (!rev && LV.au != k) { LV.au = k; playAu() } const b = M.querySelector('.lv-au'); if (b) b.onclick = playAu }
    if (!rev && picked == null) $('#lvO').onclick = async e => { const b = e.target.closest('[data-j]'); if (!b || LV.answering) return; LV.answering = true;
      document.querySelectorAll('#lvO button').forEach(x => { x.disabled = true; x.classList.add(x == b ? 'pick' : 'dim') }); $('#lvFb').innerHTML = `<span class="mute">${t('liveSending')}</span>`;
      const r = await SB.rpc('live_answer', { p_code: code, p_q: s.q_index, p_choice: +b.dataset.j }); LV.answering = false;
      if (r.error) $('#lvFb').innerHTML = `<span class="bad">${esc(liveErr(r.error))}</span>`; else { if (LV.st) LV.st.my_choice = +b.dataset.j; $('#lvFb').innerHTML = `<span class="mute">${t('liveGot')}</span>` } ping(); tick() };
    const bar = $('#lvBar'), sec = $('#lvSec'); let lastS = -1;
    const anim = () => { if (LV.tok != tok || !bar.isConnected) return; const left = Math.max(0, (T0 + tm * 1000 - now()) / 1000), p = rev ? 0 : left / tm;
      bar.style.transform = `scaleX(${p.toFixed(4)})`; const sc = rev ? '' : Math.ceil(left); if (sc !== lastS) { sec.textContent = sc; bar.classList.toggle('low', p < .25); lastS = sc }
      if (!rev && left > 0) requestAnimationFrame(anim); else if (!rev) tick() };
    anim();
  }
  function done(s) {
    const pd = s.players.slice(0, 3), me = s.players.findIndex(p => p.me) + 1;
    M.innerHTML = `<h1 style="text-align:center">🏁 ${t('liveDone')}</h1><div class="lv-podium">${[1, 0, 2].map(i => pd[i] ? `<div class="pd p${i + 1}"><span class="mav">${esc(pd[i].name[0].toUpperCase())}</span><b>${esc(pd[i].name)}</b><span>${pd[i].score}</span><div class="st">${i + 1}</div></div>` : '').join('')}</div>
    <p style="text-align:center" class="mute">${t('livePlace', { n: me, m: s.players.length })}</p><div class="card">${players(s)}</div>
    <p class="row" style="justify-content:center;gap:8px">${s.is_host ? `<button type="button" id="lvAgain">🔁 ${t('liveAgain')}</button>` : `<span class="mute">${t('liveWaitHost')}</span>`}<button type="button" class="alt" id="lvOut">${t('liveLeave')}</button></p>`;
    if ($('#lvAgain')) $('#lvAgain').onclick = async () => { const r = await withBusy(SB.rpc('live_restart', { p_code: code })); if (r.error) return toast(liveErr(r.error)); ping(); LV.key = ''; tick() };
    $('#lvOut').onclick = async () => { await withBusy(SB.rpc('live_leave', { p_code: code })); ping(); roomSet(''); location.hash = '#/live' };
  }
  function chat(s) {
    if (!s.chat?.length) return; const l = $('#lvCl'), near = l.scrollHeight - l.scrollTop - l.clientHeight < 60; if (!LV.chat.length) l.innerHTML = '';
    for (const c of s.chat) { if (c.id <= LV.after) continue; LV.after = c.id; LV.chat.push(c);
      l.insertAdjacentHTML('beforeend', `<div class="bb${c.me ? ' me' : ''}"><div class="bt">${esc(c.body)}</div><small>${c.me ? '' : esc(c.name) + ' · '}${when(c.at)}</small></div>`); if (!c.me && !LV.chatOpen) LV.unseen++ }
    if (near || s.chat.some(c => c.me)) l.scrollTop = l.scrollHeight; if (LV.unseen && !LV.chatOpen) { $('#lvCn').hidden = false; $('#lvCn').textContent = LV.unseen }
  }
  const closed = msg => { roomSet(''); rtOff('arena-' + code); M.innerHTML = `<div class="card"><h2>${msg}</h2><a class="btn" href="#/live">← Arena</a></div>` };
  let busyTick = false, again = false, timer = null;
  async function tick(first) {
    if (location.hash != h0) return rtOff('arena-' + code);
    if (busyTick) { again = true; return } busyTick = true; clearTimeout(timer);
    const t0 = Date.now(), req = SB.rpc('live_state', { p_code: code, p_chat_after: LV.after });
    const r = await (first ? withBusy(req) : req), t1 = Date.now(); busyTick = false;
    if (location.hash != h0) return rtOff('arena-' + code);
    if (r.error && /live_not_in_room/.test(r.error.message) && !LV.joined) { LV.joined = true; const j = await SB.rpc('live_join', { p_code: code }); if (j.error) return closed(esc(liveErr(j.error))); return tick() }
    if (r.error) { if (!LIVEOK || /not_in_room/.test(r.error.message)) return closed(esc(liveErr(r.error))); timer = setTimeout(tick, 2500); return }
    const s = r.data; if (s.status == 'closed') return closed(t('liveClosed'));
    // soat farqi: eng tez javobdagi o'lchov olinadi (taymer sakramasligi uchun)
    const rtt = t1 - t0, off = new Date(s.now).getTime() + rtt / 2 - t1; if (LV.off == null || rtt < LV.rtt * 1.3) { LV.off = LV.off == null ? off : (LV.off * .6 + off * .4); LV.rtt = Math.min(LV.rtt, rtt) }
    LV.st = s; chat(s);
    const ph = s.status == 'playing' ? (s.question ? (s.correct != null ? 'r' : s.my_choice != null ? 'a' : 'q') : 'c') : s.status;
    const key = [s.status, s.q_index, ph, s.status == 'done' ? s.players.map(p => p.score).join() : '', s.status == 'lobby' ? s.is_host : ''].join('|');
    if (key != LV.key) { LV.key = key; s.status == 'lobby' ? lobby(s) : s.status == 'playing' ? game(s) : done(s) }
    else if (s.status == 'lobby') lobbyUpd(s);
    else if (ph == 'a' && $('#lvFb')) $('#lvFb').innerHTML = `<span class="mute">${t('liveWait', { a: s.players.filter(p => p.answered).length, n: s.players.length })}</span>`;
    // keyingi tekshiruv: bosqich almashadigan aniq vaqtga yoki odatiy oraliqqa
    let wait = s.status == 'playing' ? 1200 : s.status == 'lobby' ? 2500 : 4000;
    if (s.status == 'playing') { const T0 = new Date(s.q_start).getTime(), nx = ph == 'c' ? T0 : ph == 'r' ? new Date(s.q_reveal).getTime() + 5000 : T0 + s.settings.time * 1000; wait = Math.max(150, Math.min(wait, nx - now() + 120)) }
    if (again) { again = false; wait = 50 }
    timer = setTimeout(tick, wait);
  }
  rtOn('arena-' + code, () => { clearTimeout(timer); timer = setTimeout(tick, 30) });
  tick(true);
}
// takliflar: har qanday sahifada o'ng yuqorida chiqadi
const INVSEEN = new Set();
function toast(html, cls = 'bad', ms = 3500) { let b = $('#toasts'); if (!b) { b = document.createElement('div'); b.id = 'toasts'; b.setAttribute('aria-live', 'polite'); document.body.appendChild(b) }
  const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = html; b.appendChild(d); if (ms) setTimeout(() => d.remove(), ms); return d }
let INVBUSY = false;
async function pollInvites() {
  if (!SB || !ME || !LIVEOK || INVBUSY) return; INVBUSY = true; const r = await SB.rpc('live_my_invites'); INVBUSY = false;
  if (r.error) { if (/not find|does not exist|schema cache/i.test(r.error.message)) LIVEOK = false; return }
  for (const x of r.data || []) { if (INVSEEN.has(x.id) || location.hash == '#/live/' + x.code) continue; INVSEEN.add(x.id);
    const s = x.settings || {}, d = toast(`<div>🎮 <b>${esc(x.from_name)}</b> ${t('liveInvited')}</div><small class="mute">${lvNorm(s).types.map(k => t('liveTy_' + k)).join(' + ')} · ${lvNorm(s).lv.join(', ')} · ${s.n} ${t('liveQs')} · ${s.time} ${t('liveSec')}</small><div class="row" style="gap:6px;margin-top:8px"><button type="button" data-a="1">✔ ${t('liveAccept')}</button><button type="button" class="alt" data-a="0">✕ ${t('liveDecline')}</button></div>`, 'inv', 0);
    hap('warn');
    const exp = setTimeout(() => d.remove(), Math.max(5000, 120000 - (Date.now() - new Date(x.created_at).getTime())));
    d.onclick = async e => { const b = e.target.closest('[data-a]'); if (!b) return; clearTimeout(exp); d.remove(); const a = b.dataset.a == '1'; const rr = await (a ? withBusy(SB.rpc('live_respond', { p_id: x.id, p_accept: true })) : SB.rpc('live_respond', { p_id: x.id, p_accept: false }));
      if (rr.error) return toast(liveErr(rr.error)); if (a) { rtPing('arena-' + rr.data); location.hash = '#/live/' + rr.data } } }
}
// har 5 soniyada (sahifa yashirin bo'lsa 20 soniyada) + realtime signal kelganda darhol
let INVN = 0; setInterval(() => { INVN++; if (!document.hidden || INVN % 4 == 0) pollInvites() }, 5000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) pollInvites() });
let INVCH = ''; function invListen() { const n = ME ? 'inv-' + ME : ''; if (n == INVCH) return; if (INVCH) rtOff(INVCH); INVCH = n; if (n) rtOn(n, () => pollInvites()) }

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
const meLinks = () => { const L = (h, i, n, c = 0) => `<a href="${h}">${ic(i)}<span>${n}</span>${c ? `<b class="dotb">${c}</b>` : ''}</a>`, B = (a, i, n) => `<button type="button" data-me="${a}">${ic(i)}<span>${n}</span></button>`;
  return `<section class="me-q" aria-label="${t('meQ')}">${L('#/start', 'route', t('mePlan'))}${L('#/results', 'chart', t('results'))}${L('#/mistakes', 'fix', t('tFix'))}${SB ? L('#/msg', 'mail', t('msgs'), UNREAD) : ''}${L('#/exam', 'exam', t('navExam'))}${STANDALONE() ? '' : L('#/app', 'phone', t('instT'))}${B('theme', BG.theme == 'dark' ? 'sun' : 'moon', t('meTheme'))}${B('snow', 'snow', t('meSnow'))}${B('lang', 'lang', `${t('meLang')}: ${LANG.toUpperCase()}`)}${ADMIN ? L('#/admin', 'shield', t('admin')) : ''}${B('bug', 'bug', t('rpMenu'))}${B('out', 'out', t('logout'))}</section>` };
document.addEventListener('click', e => { const b = e.target.closest?.('[data-me]'); if (!b) return; const k = b.dataset.me;
  if (k == 'theme') { $('#tgTheme').click(); b.querySelector('svg').outerHTML = ic(BG.theme == 'dark' ? 'sun' : 'moon') } else if (k == 'snow') { BG.toggleFx(); nav() } else if (k == 'lang') document.querySelector(`#umMenu [data-lang="${LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length]}"]`)?.click(); else if (k == 'bug') reportBug(); else if (k == 'out') $('#out').click() });
async function profile(name, goPw) {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  app.innerHTML = '<p class="mute">…</p>';
  const nm = decodeURIComponent(name || ME).toLowerCase(), self = nm == ME;
  const [r, ra, rs, rp] = await withBusy(Promise.all([SB.rpc('get_profile', { p_username: nm }), SB.rpc('activity_of', { p_username: nm }), SB.rpc('profile_stats', { p_username: nm }), self ? Promise.resolve({}) : SB.rpc('people', { p_q: nm })])), p = r.data, av = ra.error ? null : ra.data;
  if (r.error || !p) return app.innerHTML = `<div class="card">${t('notFound')}</div>`;
  const own = p.id == UID, st = rs.error ? null : rs.data, rel = (rp.data || []).find(x => x.username == p.username)?.rel || null;
  const aEdit = ALV >= 2 && (own || ALV > lvlOf(p.role));   // admin boshqaruvi: Maxsus/Bosh admin, o'zidan past darajadagilarga
  if (st && st.gold) GOLD = p.username;
  const S0 = st || { points: 0, tests: p.tests, q: p.questions, c: p.correct, mastered: 0, sections: {}, arena: { pts: 0, games: 0, wins: 0 } };
  const acc = S0.q ? Math.round(100 * S0.c / S0.q) : 0, sc = S0.sections || {}, arn = S0.arena || { pts: 0, games: 0, wins: 0 };
  const sec = (ico, de, x) => `<div class="sec"><span class="se" aria-hidden="true">${ico}</span><b lang="de">${de}</b><strong>${fmtN(x?.pts)} ${t('cPts').toLowerCase()}</strong><small class="mute">${t('nTestsS', { n: x?.tests || 0 })}</small><small class="mute">${x?.q ? Math.round(100 * x.c / x.q) + '% ' + t('pAcc') : '—'}</small></div>`;
  let h = `<div class="card prof-head">${avatarHtml(p)}<div class="ph-main"><h1 style="margin:0">${nameHtml(p)}${p.blocked ? `<span class="tag" style="background:var(--bad-fill)">${t('bannedLabel')}</span>` : ''}</h1>
  <div class="mute ph-sub">${t('lastSeen')}: ${ago(p.last_active)}${av?.streak ? ` · ${t('streakSm', { n: av.streak })}` : ''}</div>
  ${p.bio ? `<p class="ph-bio">${esc(p.bio)}</p>` : ''}<div class="mute ph-since">${t('since')}: ${fmtD(p.created)}</div></div>
  <div class="ph-acts">${own ? `<button type="button" class="alt" id="pSet" aria-expanded="false">${t('pSettings')}</button>` : ME ? `<button type="button" id="pPlay">${t('playInvite')}</button>${frBtn(rel, p.username)}<a class="btn alt" href="#/msg/u/${encodeURIComponent(p.username)}">${t('frMsg')}</a>` : ''}${tgOk(p.telegram) ? `<a class="btn alt" href="${esc(p.telegram)}" target="_blank" rel="noopener">✈ Telegram</a>` : ''}${ADMIN ? `<a class="btn alt" href="#/admin/user/${p.id}">${t('pMore')}</a>${aEdit ? '<button type="button" class="alt" id="pAdm" aria-expanded="false">🛠 Admin</button>' : ''}` : ''}</div></div>
  <div class="tiles ptiles">${tile(fmtN(S0.points), '⭐ ' + t('cPts'))}${tile(S0.tests, t('pTests'))}${tile(`${S0.mastered}<small>/${WORDS.length}</small>`, t('pMast'))}${tile(acc + '%', t('pAcc'))}${tile(`${arn.wins}<small>/${arn.games}</small>`, t('pWins'))}</div>
  <div class="card"><h2>${t('pSecs')}</h2><div class="secs">${sec('📚', 'Wortschatz', sc.vocab)}${sec('✍', 'Grammatik', sc.grammar)}${sec('📖', 'Lesen', sc.lesen)}${sec('💬', 'Sätze', sc.saetze)}${sec('🎧', 'Hören', sc.hoeren)}${sec('🎯', 'Der·Die·Das', sc.artikel)}<div class="sec"><span class="se" aria-hidden="true">🎮</span><b lang="de">Arena</b><strong>${fmtN(arn.pts)} ${t('cPts').toLowerCase()}</strong><small class="mute">${t('nGames', { n: arn.games })}</small><small class="mute">${t('nWins', { n: arn.wins })}</small></div></div></div>`;
  if (own) h = h.replace('<div class="card"><h2>' + t('pSecs'), meLinks() + '<div class="card"><h2>' + t('pSecs'));
  if (own) h += `<div id="pEdit" hidden><div class="card"><h2>${t('tgCard')}</h2><div id="tgBox"><p class="mute">…</p></div></div>`;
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
  <p class="row" style="gap:10px"><button id="pwSave">${t('pwChange')}</button><span id="pwMsg"></span></p></div></div>`;
  if (aEdit) h += `<div class="card adm" id="pAdmBox" hidden><h2>⚙ Admin boshqaruvi</h2><p class="mute" style="margin-top:-6px"><a href="#/admin/user/${p.id}">Batafsil statistika →</a></p>
  <label>Login (cheklovsiz o'zgartirish mumkin)</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="aUn" value="${esc(p.username)}" autocapitalize="off" spellcheck="false" style="margin:0"><button type="button" id="aUnSave" style="white-space:nowrap">Loginni o'zgartirish</button></div><p id="aUnMsg" style="margin:.4em 0 10px"></p>
  <div class="grid2"><label>Prefiks<input type="text" id="aPf" maxlength="12" value="${esc(p.prefix || '')}"></label><label>Prefiks rangi<input type="color" id="aPc" value="${okHex(p.prefix_color)}"></label>
  <label>Belgi (masalan VIP)<input type="text" id="aBd" maxlength="12" value="${esc(p.badge || '')}"></label><label>Daraja<span style="display:block;padding:8px 0">${roleTag(p.role) || roleName('user')} <a href="#/admin/user/${p.id}" style="font-size:.85rem">o'zgartirish →</a></span></label>
  <label>Premium muddati<input type="date" id="aPr" value="${p.premium_until ? p.premium_until.slice(0, 10) : ''}"></label><label>Telegram<input type="text" id="aTg" value="${esc(p.telegram || '')}"></label></div>
  <label>Bio<textarea id="aBio" maxlength="300" rows="2">${esc(p.bio || '')}</textarea></label>
  <p class="row" style="gap:10px"><button id="aSave">Saqlash</button><span id="aMsg"></span></p>
  <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
  <p class="row" style="gap:8px"><a class="btn alt" href="#/admin/user/${p.id}">⚙ Admin sahifasi: blok, parol, rol, o'chirish →</a>${p.avatar_v ? '<button type="button" class="alt" id="aAvDel">Rasmni o\'chirish</button>' : ''}<span id="aMsg2"></span></p></div>`;
  app.innerHTML = h;
  const tog = (b, box, after) => { if (!b || !box) return; b.onclick = () => { box.hidden = !box.hidden; b.setAttribute('aria-expanded', !box.hidden); if (!box.hidden) { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); after?.() } } };
  let tgDone = false; const tgGo = () => { if (!tgDone) { tgDone = true; tgCard($('#tgBox')) } };
  tog($('#pSet'), $('#pEdit'), tgGo); tog($('#pAdm'), $('#pAdmBox'));
  if (!own && $('.ph-acts [data-fr]')) $('.ph-acts').addEventListener('click', async e => { const b = e.target.closest('[data-fr]'); if (b && await frAct(b)) profile(p.username) });
  if ($('#pPlay')) $('#pPlay').onclick = async () => {
    const r = await withBusy(SB.rpc('live_create', { p_settings: lvNorm(LS('mz_live', { types: LV_TYPES, lv: ['A1.1'], n: 10, time: 20, units: [] })) })); if (r.error) return toast(esc(liveErr(r.error)));
    const v = await SB.rpc('live_invite', { p_code: r.data, p_username: p.username }); if (!v.error) rtPing('inv-' + p.username); location.hash = '#/live/' + r.data;
  };
  if (goPw && $('#pEdit')) { $('#pEdit').hidden = false; tgGo() }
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
      const v = $('#unNew').value.trim().toLowerCase(); if (v == p.username) return; if (!LOGIN_OK(v)) return say('#unMsg', t('badLogin'));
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
  if (aEdit) {
    $('#aUnSave').onclick = async () => {
      const v = $('#aUn').value.trim().toLowerCase(); if (v == p.username) return;
      const r = await SB.rpc('admin_rename', { p_id: p.id, p_new: v }); if (r.error) return say('#aUnMsg', errMsg(r.error));
      ADM = null; if (p.id == UID) { ME = v; if (PROF) PROF.username = v; nav() } location.hash = '#/u/' + encodeURIComponent(v);
    };
    $('#aSave').onclick = async () => {
      const r = await SB.rpc('admin_update_profile', { p_id: p.id, p_prefix: $('#aPf').value, p_prefix_color: $('#aPc').value, p_bio: $('#aBio').value, p_telegram: $('#aTg').value, p_badge: $('#aBd').value, p_role: p.role, p_premium: $('#aPr').value ? $('#aPr').value + 'T23:59:59Z' : null });
      r.error ? say('#aMsg', errMsg(r.error)) : (say('#aMsg', 'Saqlandi ✔', 1), ADM = null);
    };
    if ($('#aAvDel')) $('#aAvDel').onclick = async () => { const r = await SB.storage.from('avatars').remove([p.id + '/avatar.jpg']); r.error ? say('#aMsg2', 'Xato: ' + r.error.message) : profile(p.username) };
  }
}
async function loadAdm() {
  const [p, a] = await Promise.all([SB.from('profiles').select('*').order('created', { ascending: false }), SB.from('attempts').select('*').order('created', { ascending: false }).limit(5000)]);
  if (p.error || a.error) throw new Error((p.error || a.error).message);
  ADM = { profiles: p.data, attempts: (a.data || []).filter(x => x.mode != 'bonus' && x.mode != 'exam') };
}
const byUser = () => { const g = {}; ADM.attempts.forEach(a => (g[a.user_id] || (g[a.user_id] = [])).push(a)); return g };
// Admin: foydalanuvchilar ro'yxati — qidiruv, saralash, filtr va betlar (har betda UL_N ta). Holat UL da saqlanadi:
// foydalanuvchi sahifasidan orqaga qaytilganda o'sha bet ochiladi.
const UL = { q: '', sort: 'act', f: 'all', pg: 0 }, UL_N = 20;
function uList(rows) {
  const now = Date.now(), q = UL.q.trim().toLowerCase(), t0 = new Date(); t0.setHours(0, 0, 0, 0);
  let xs = rows.filter(r => (!q || r.p.username.includes(q)) && (UL.f == 'all' || UL.f == 'on' && now - new Date(r.p.last_active) < 180000 || UL.f == 'day' && new Date(r.p.last_active) >= t0 || UL.f == 'blk' && r.p.blocked || UL.f == 'adm' && lvlOf(r.p.role) > 0));
  const T = x => new Date(x || 0).getTime();
  xs.sort(UL.sort == 'new' ? (a, b) => T(b.p.created) - T(a.p.created) : UL.sort == 'old' ? (a, b) => T(a.p.created) - T(b.p.created) : UL.sort == 'tests' ? (a, b) => b.sm.tests - a.sm.tests || T(b.p.last_active) - T(a.p.last_active) : UL.sort == 'name' ? (a, b) => a.p.username.localeCompare(b.p.username) : (a, b) => T(b.p.last_active) - T(a.p.last_active));
  const pages = Math.max(1, Math.ceil(xs.length / UL_N)); UL.pg = Math.min(Math.max(0, UL.pg), pages - 1);
  const from = UL.pg * UL_N, part = xs.slice(from, from + UL_N);
  const pb = (i, l = i + 1) => `<button type="button" class="pill sm${i == UL.pg ? ' on' : ''}" data-pg="${i}"${i == UL.pg ? ' aria-current="page"' : ''}>${l}</button>`;
  const nums = [...new Set([0, UL.pg - 2, UL.pg - 1, UL.pg, UL.pg + 1, UL.pg + 2, pages - 1])].filter(i => i >= 0 && i < pages).sort((a, b) => a - b);
  const pager = pages < 2 ? '' : `<nav class="pager" aria-label="Betlar">${UL.pg ? `<button type="button" class="pill sm" data-pg="${UL.pg - 1}" aria-label="Oldingi bet">‹</button>` : ''}${nums.map((i, k) => (k && i - nums[k - 1] > 1 ? '<span class="mute">…</span>' : '') + pb(i)).join('')}${UL.pg < pages - 1 ? `<button type="button" class="pill sm" data-pg="${UL.pg + 1}" aria-label="Keyingi bet">›</button>` : ''}</nav>`;
  $('#uList').innerHTML = `<p class="mute" style="font-size:.88rem;margin:8px 0">${xs.length ? `${from + 1}–${from + part.length} / ${xs.length} ta` : 'Hech kim topilmadi'}</p>
  <div style="overflow-x:auto"><table id="ut"><tr><th>Login</th><th>Oxirgi faollik</th><th>Ro'yxatdan o'tgan</th><th>Test</th><th>Vaqt</th><th>Aniqlik</th><th>Xato</th><th></th></tr>
  ${part.map(({ p, sm, sec }) => `<tr><td>${onDot(p.last_active)}<a href="#/admin/user/${p.id}" style="color:var(--ink)">${nameHtml(p)}</a>${p.blocked ? '<span class="tag" style="background:var(--bad-fill)">bloklangan</span>' : ''}</td><td>${ago(p.last_active)}</td><td>${fmtD(p.created)}</td><td>${sm.tests}</td><td>${dur(sec)}</td><td>${sm.acc}%</td><td>${sm.mistakes}</td><td style="white-space:nowrap"><a href="#/u/${encodeURIComponent(p.username)}">Profil</a> · <a href="#/admin/user/${p.id}">Statistika</a></td></tr>`).join('')}</table></div>${pager}`;
}
let REPC = 0;
const REPR = { tr: 'Tarjima xato', two: "Ikkita to'g'ri javob", audio: 'Audio xato', other: 'Boshqa' };
const repItemInfo = (kind, item) => {   // xabar qilingan savolning hozirgi holati (tuzatish uchun)
  if (kind == 'vocab' && WMAP[item]) { const w = WMAP[item]; return `<b lang="de">${esc(w.de)}</b> · ${esc(w.uz)} · ${esc(w.ru)} · ${esc(w.en)} <span class="mute">(id ${w.id}, ${esc(bookName(bookOf(w)))} L${w.u})</span>` }
  if (kind == 'saetze' && SZM[item]) { const x = SZM[item]; return `<b lang="de">${esc(x.de)}</b> · ${esc(x.uz)} <span class="mute">(${esc(item)})</span>` }
  return `<span class="mute">${esc(kind)} · ${esc(item)}</span>`;
};
async function adminReports(done) {
  if (!ADMIN) return location.hash = '#/';
  app.innerHTML = `<h1>🚩 Savollardagi xatolar</h1><div class="row" style="gap:8px"><a class="pill${done ? '' : ' on'}" href="#/admin/reports">Ochiq</a><a class="pill${done ? ' on' : ''}" href="#/admin/reports/done">Hal qilingan</a></div><div id="repL"><p class="mute">…</p></div>`;
  const { data, error } = await SB.rpc('admin_reports', { p_open: !done }); if (!$('#repL')) return;
  if (error) return $('#repL').innerHTML = `<p class="bad">${esc(error.message)}</p>`;
  if (!data.length) return $('#repL').innerHTML = `<div class="card"><p class="mute" style="margin:0">${done ? "Hali hech narsa hal qilinmagan." : "Ochiq xabar yo'q 🎉"}</p></div>`;
  const grp = new Map(); data.forEach(r => { const k = r.kind + ':' + r.item; if (!grp.has(k)) grp.set(k, []); grp.get(k).push(r) });
  $('#repL').innerHTML = [...grp.values()].map(rs => { const r = rs[0], c = r.ctx || {};
    return `<div class="card rep-card"><div class="row" style="justify-content:space-between;gap:8px"><span class="chip">${esc(r.kind)}</span><span class="mute" style="font-size:.85rem">${rs.length} ta xabar · ${fmt(r.created)}</span></div>
    <p style="margin:8px 0">${repItemInfo(r.kind, r.item)}</p>
    ${c.q ? `<p class="mute" style="margin:4px 0;font-size:.9rem">Savol: <span lang="de">${esc(c.q)}</span>${c.a ? ` → to'g'ri: <b>${esc(c.a)}</b>` : ''}${c.g ? ` · javobi: ${esc(c.g)}` : ''}</p>` : ''}
    ${c.opts ? `<p class="mute" style="margin:4px 0;font-size:.85rem">Variantlar: ${c.opts.map(esc).join(' · ')}</p>` : ''}
    <ul class="rep-ul">${rs.map(x => `<li><b>${esc(REPR[x.reason] || x.reason)}</b> — <a href="#/u/${encodeURIComponent(x.username || '')}">${esc(x.username || '?')}</a>${x.note ? `: “${esc(x.note)}”` : ''} <span class="mute" style="font-size:.8rem">${fmt(x.created)}</span></li>`).join('')}</ul>
    ${done ? '' : `<p style="margin:8px 0 0"><button type="button" class="alt sm" data-res="${r.id}">✓ Hal qilindi</button></p>`}</div>` }).join('');
  $('#repL').onclick = async e => { const b = e.target.closest('[data-res]'); if (!b) return; b.disabled = true; const { error } = await SB.rpc('admin_resolve_report', { p_id: +b.dataset.res, p_all: true }); if (error) { b.disabled = false; return toast(esc(error.message)) } b.closest('.rep-card').remove(); toast('✓', 'ok') };
}
async function admin() {
  if (!ADMIN) return location.hash = '#/';
  if (ALV >= 2) setTimeout(() => adminGrowth().catch(() => { }), 0);
  SB.rpc('admin_report_count').then(({ data }) => { REPC = data || 0; const e = $('#repCnt'); if (e) { e.textContent = REPC || ''; e.hidden = !REPC } });
  app.innerHTML = '<p class="mute">Yuklanmoqda…</p>';
  try { await withBusy(loadAdm()) } catch (e) { return app.innerHTML = `<div class="card bad">Xato: ${esc(e.message)}. profiles.sql ishga tushirilganmi?</div>` }
  const g = byUser(), all = summary(ADM.attempts), now = Date.now();
  const on = ADM.profiles.filter(p => now - new Date(p.last_active) < 180000).length;
  const rows = ADM.profiles.map(p => { const at = g[p.id] || []; return { p, at, sm: summary(at), sec: totalSec(at) } });
  const st0 = await withBusy(SB.from('site_settings').select('key,value').in('key', ['support_telegram', 'report_telegram'])), stv = Object.fromEntries((st0.data || []).map(x => [x.key, x.value]));
  const ur = await SB.rpc('unread_count'), un = ur.error ? 0 : +ur.data;
  const team = ADM.profiles.filter(p => lvlOf(p.role)).sort((a, b) => lvlOf(b.role) - lvlOf(a.role) || a.username.localeCompare(b.username));
  app.innerHTML = `<h1>Admin panel ${roleTag(PROF?.role)}</h1><p class="row" style="gap:8px"><a class="btn" href="#/msg">🛟 Yordam so'rovlari${un ? ` <span class="nbadge">${un}</span>` : ''}</a>${ALV >= 2 ? '<a class="btn alt" href="#/admin/msgs">💬 Barcha xabarlar</a>' : ''}<a class="btn alt" href="#/admin/reports">🚩 Savollardagi xatolar <span class="nbadge" id="repCnt"${REPC ? '' : ' hidden'}>${REPC || ''}</span></a></p><div class="tiles">${tile(ADM.profiles.length, 'foydalanuvchi')}${tile(on, 'hozir onlayn')}${tile(all.tests, 'test')}${tile(dur(totalSec(ADM.attempts)), "umumiy vaqt")}${tile(all.acc + '%', "o'rtacha aniqlik")}${tile(ADM.profiles.filter(p => p.blocked).length, 'bloklangan')}</div>
  <div class="card"><h2>👥 Jamoa</h2><div class="team">${team.map(p => `<a href="#/admin/user/${p.id}">${onDot(p.last_active)}${esc(p.username)}${roleTag(p.role)}</a>`).join('')}</div>
  <details style="margin-top:10px"><summary class="mute" style="cursor:pointer">Darajalar va huquqlar</summary>${rightsTable()}</details></div>
  ${ALV >= 2 ? '<div class="card" id="grow"><p class="mute">📈 …</p></div>' : ''}
  <div class="card" id="uCard"><h2>Foydalanuvchilar</h2><div class="row ufl"><input type="text" id="q" placeholder="🔎 Login bo'yicha qidirish" value="${esc(UL.q)}">
  <select id="uSort" aria-label="Saralash">${[['act', 'Oxirgi faollik'], ['new', "Yangi ro'yxatdan o'tganlar"], ['old', "Eski ro'yxatdan o'tganlar"], ['tests', "Eng ko'p test"], ['name', 'Login (A–Z)']].map(([k, l]) => `<option value="${k}"${UL.sort == k ? ' selected' : ''}>${l}</option>`).join('')}</select>
  <select id="uFlt" aria-label="Filtr">${[['all', 'Hammasi'], ['on', 'Hozir onlayn'], ['day', 'Bugun faol'], ['blk', 'Bloklanganlar'], ['adm', 'Adminlar']].map(([k, l]) => `<option value="${k}"${UL.f == k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
  <div id="uList"></div></div>
  ${ALV >= 2 ? `<div class="card"><h2>Sozlamalar</h2><label>"Parolni unutdingizmi?" tugmasi uchun Telegram manzili<input type="text" id="sTg" placeholder="https://t.me/username yoki @username" value="${esc(stv.support_telegram || '')}"></label>
  <label>"🐞 Xatolik haqida xabar" uchun Telegram manzili <small class="mute">(bo'sh qolsa, yuqoridagisi ishlatiladi)</small><input type="text" id="sRp" placeholder="https://t.me/username yoki @username" value="${esc(stv.report_telegram || '')}"></label>
  <p class="row" style="gap:10px"><button id="sSave">Saqlash</button><span id="sMsg"></span></p></div>` : ''}
  ${ALV >= 3 ? `<div class="card" id="bc"><h2>📣 Bot orqali xabar</h2><p class="mute" style="margin-top:-6px;font-size:.9rem">Botga /start bosgan yoki Mini App'ni ochgan hamma foydalanuvchiga bot nomidan xabar yuboriladi. <span id="bcN"></span></p>
  <label>Bot token <small class="mute">(BotFather → /mybots → bot → API Token). Faqat shu brauzer oynasida vaqtincha turadi, oyna yopilganda o'chadi. Bazaga va saytga saqlanmaydi.</small><input type="password" id="bcTok" autocomplete="off" placeholder="123456789:AA..." spellcheck="false"></label>
  <label>Xabar matni <small class="mute">(&lt;b&gt;qalin&lt;/b&gt;, &lt;i&gt;qiya&lt;/i&gt; ishlatsa bo'ladi)</small><textarea id="bcTxt" rows="5" maxlength="4000" placeholder="🎉 Bot yangilandi! ..."></textarea></label>
  <p class="row" style="gap:10px"><button type="button" class="alt" id="bcTest">🧪 O'zimga sinash</button><button type="button" id="bcAll">📣 Hammaga yuborish</button></p>
  <div class="bar" id="bcBar" hidden><i style="width:0%"></i></div><p id="bcMsg" style="margin:6px 0 0"></p></div>` : ''}`;
  const draw = () => uList(rows);
  $('#q').oninput = e => { UL.q = e.target.value; UL.pg = 0; draw() };
  $('#uSort').onchange = e => { UL.sort = e.target.value; UL.pg = 0; draw() };
  $('#uFlt').onchange = e => { UL.f = e.target.value; UL.pg = 0; draw() };
  $('#uList').onclick = e => { const b = e.target.closest('[data-pg]'); if (!b) return; UL.pg = +b.dataset.pg; draw(); $('#uCard').scrollIntoView({ block: 'start', behavior: 'smooth' }) };
  draw();
  if (ALV >= 3) bindBroadcast();
  if ($('#sSave')) $('#sSave').onclick = async () => {
    const fix = v => { v = v.trim(); return /^@?[A-Za-z0-9_]{5,32}$/.test(v) ? 'https://t.me/' + v.replace('@', '') : v };
    const a = fix($('#sTg').value), b = fix($('#sRp').value), m = $('#sMsg');
    if ((a && !tgOk(a)) || (b && !tgOk(b))) { m.className = 'bad'; return m.textContent = 'Manzil noto\'g\'ri: https://t.me/username yoki @username yozing.' }
    const r = await withBusy(SB.from('site_settings').upsert([{ key: 'support_telegram', value: a }, { key: 'report_telegram', value: b }])); m.className = r.error ? 'bad' : 'ok'; m.textContent = r.error ? 'Xato: ' + r.error.message : 'Saqlandi ✔'; $('#sTg').value = a; $('#sRp').value = b;
  };
}
// Darajalar va huquqlar (levels.sql bilan bir xil bo'lishi kerak)
const RIGHTS = [["Foydalanuvchilar, profil va natijalarni ko'rish", 1], ["Yordam xabarlariga javob, «Xato bormi?» xabarlari", 1], ['Oddiy foydalanuvchini bloklash', 1],
  ["Barcha suhbatlarni ko'rish, xabar o'chirish", 2], ["Parol tiklash, login o'zgartirish, natija va akkaunt o'chirish", 2], ['Prefiks, belgi, premium; sayt sozlamalari; O\'sish voronkasi', 2],
  ['Admin tayinlash va olish', 2], ['Maxsus admin tayinlash va olish', 3], ['Telegram: bot orqali xabar, eslatma', 3]];
const rightsTable = () => `<div style="overflow-x:auto"><table><tr><th></th>${[1, 2, 3].map(l => `<th>${roleTag(Object.keys(ROLES)[l - 1])}</th>`).join('')}</tr>${RIGHTS.map(([n, l]) => `<tr><td>${n}</td>${[1, 2, 3].map(x => `<td style="text-align:center">${x >= l ? '✅' : '—'}</td>`).join('')}</tr>`).join('')}</table></div>`;
function unitBars(att, book) {
  const s = stats(att);
  return unitsOf(book).map(u => {
    const ws = bookWords(book).filter(w => w.u == u); let n = 0, ok = 0, m = 0, sn = 0;
    ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r; if (r.r >= 1) sn++; if (r.r >= 2 && r.r > r.w) m++ } });
    return `<div class="ubar"><b>L${u}</b><div class="bar bar2" title="${sn} / ${m} / ${ws.length}"><i class="sn" style="width:${Math.round(100 * sn / ws.length)}%"></i><i style="width:${Math.round(100 * m / ws.length)}%"></i></div><span>${sn}/${ws.length}</span><span class="mute acc">${n ? Math.round(100 * ok / n) + '% aniqlik' : 'boshlanmagan'}</span></div>`;
  }).join('');
}
const mmss = s => { s = Math.round(s || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` };
const kindOf = a => a.mode == 'grammar' ? 'Grammatika testi' : a.mode == 'lesen' ? 'Lesen · lug\'at' : `${a.mode == 'type' ? 'Yozma' : 'Variantli'} · ${esc((a.direction || '').split(':')[0].toUpperCase())}`;
// --- bot orqali xabar yuborish (token faqat admin brauzerida) ---
function bindBroadcast() {
  const tok = $('#bcTok'), txt = $('#bcTxt'), msg = (h, c = '') => { $('#bcMsg').className = c; $('#bcMsg').innerHTML = h };
  try { tok.value = sessionStorage.getItem('mz_bctok') || '' } catch { } tok.oninput = () => { try { sessionStorage.setItem('mz_bctok', tok.value.trim()) } catch { } };
  SB.rpc('tg_stats').then(r => { if (!r.error && r.data && $('#bcN')) $('#bcN').textContent = `Ro'yxatda: ${r.data.active} kishi` + (r.data.blocked ? ` (${r.data.blocked} tasi botni bloklagan)` : '') + '.'; else if (r.error && $('#bcN')) $('#bcN').textContent = '⚠ tg.sql hali ishga tushirilmagan.' });
  const send = async (id, text) => { const body = new URLSearchParams({ chat_id: id, text, parse_mode: 'HTML', disable_web_page_preview: 'true' });
    try { const r = await fetch(`https://api.telegram.org/bot${tok.value.trim()}/sendMessage`, { method: 'POST', body }); const j = await r.json(); return j.ok ? 'ok' : (j.error_code == 403 ? 'blocked' : j.error_code == 401 || j.error_code == 404 ? 'token' : j.error_code == 400 && /parse/i.test(j.description) ? 'html' : j.error_code == 429 ? 'wait:' + ((j.parameters && j.parameters.retry_after) || 3) : 'err:' + j.description) }
    catch { return 'net' } };
  const check = () => { if (!/^\d{6,}:[\w-]{30,}$/.test(tok.value.trim())) { msg("Bot token noto'g'ri ko'rinishda. BotFather'dan to'liq nusxa oling.", 'bad'); return false } if (!txt.value.trim()) { msg('Xabar matnini yozing.', 'bad'); return false } return true };
  const why = r => r == 'token' ? "Bot token noto'g'ri." : r == 'html' ? "Matndagi HTML belgilarida xato bor (masalan, yopilmagan &lt;b&gt;)." : r == 'net' ? "Telegram'ga ulanib bo'lmadi. Internetni tekshiring." : r == 'blocked' ? 'Siz botni bloklagansiz yoki unga /start bosmagansiz.' : esc(r.replace(/^err:/, ''));
  $('#bcTest').onclick = async () => { if (!check()) return; const me = await SB.rpc('tg_my_id'); if (me.error || !me.data) return msg("Sizning Telegram akkauntingiz hali ro'yxatda yo'q: telefoningizda botdagi Mini App'ni oching va xabarlarga ruxsat bering.", 'bad');
    const r = await withBusy(send(me.data, txt.value.trim())); r == 'ok' ? msg('✔ Sinov xabari sizga yuborildi. Telegram\'ni tekshiring.', 'ok') : msg('Xato: ' + why(r), 'bad') };
  $('#bcAll').onclick = async () => { if (!check()) return; const L = await SB.rpc('tg_targets'); if (L.error) return msg('Xato: ' + esc(L.error.message), 'bad'); const xs = L.data || [];
    if (!xs.length) return msg("Ro'yxat hali bo'sh.", 'bad'); if (!(await ask(`Xabar ${xs.length} kishiga yuborilsinmi?`))) return;
    const btn = $('#bcAll'), bar = $('#bcBar'); btn.disabled = $('#bcTest').disabled = true; bar.hidden = false; let ok = 0, fail = 0; const blk = [];
    for (let i = 0; i < xs.length; i++) {
      let r = await send(xs[i].tg_id, txt.value.trim());
      if (r.startsWith('wait:')) { await new Promise(z => setTimeout(z, (+r.slice(5) + 1) * 1000)); r = await send(xs[i].tg_id, txt.value.trim()) }
      if (r == 'token' || r == 'html') { msg('Xato: ' + why(r) + ` Yuborish to'xtatildi (${ok} ta yuborilgan edi).`, 'bad'); break }
      r == 'ok' ? ok++ : (fail++, r == 'blocked' && blk.push(xs[i].tg_id));
      bar.querySelector('i').style.width = Math.round(100 * (i + 1) / xs.length) + '%'; msg(`Yuborilmoqda… ${i + 1} / ${xs.length}`);
      await new Promise(z => setTimeout(z, 45));   // Telegram cheklovi: sekundiga ~30 ta xabar
    }
    if (blk.length) await SB.rpc('tg_mark_blocked', { p_ids: blk });
    btn.disabled = $('#bcTest').disabled = false; if (!/to'xtatildi/.test($('#bcMsg').textContent)) msg(`✔ Tayyor: ${ok} kishiga yuborildi` + (fail ? `, ${fail} tasiga yetmadi` + (blk.length ? ` (${blk.length} tasi botni bloklagan — ro'yxatdan chiqarildi)` : '') : '') + '.', 'ok') };
}
async function adminUser(id) {
  if (!ADMIN) return location.hash = '#/';
  if (!ADM) try { await withBusy(loadAdm()) } catch (e) { return location.hash = '#/admin' }
  const p = ADM.profiles.find(x => x.id == id); if (!p) return location.hash = '#/admin';
  const ra = await withBusy(SB.rpc('activity_of', { p_username: p.username })), av = ra.error ? null : ra.data;
  const att = ADM.attempts.filter(a => a.user_id == id), va = att.filter(a => a.mode != 'grammar'), ga = att.filter(a => a.mode == 'grammar');
  const sm = summary(att), vs = summary(va), gs = summary(ga), st = stats(va), own = p.id == UID;
  const tl = lvlOf(p.role), over = ALV > tl, pow = ALV >= 2 && over;
  const roles = !own && ALV >= 2 && tl < 3 && (ALV == 3 || tl < 2) ? (ALV == 3 ? ['user', 'admin', 'super'] : ['user', 'admin']) : [];
  const missed = Object.entries(st).filter(([, v]) => v.w > 0).sort((a, b) => b[1].w - a[1].w || a[1].r - b[1].r).slice(0, 15);
  const mist = mistakeIds(va).map(i => WMAP[i]).filter(Boolean);
  const gl = BOOKS.flatMap(b => gLessons(b.id).map(l => ({ b: b.id, u: l.u, best: gBestOf(ga, b.id, l.u) }))).filter(x => x.best != null);
  app.innerHTML = `<div class="card"><h1 style="margin:0">${nameHtml(p)}${p.blocked ? '<span class="tag" style="background:var(--bad-fill)">bloklangan</span>' : ''}</h1>
  <p class="mute" style="margin:.3em 0 0">Ro'yxatdan o'tgan: ${fmt(p.created)} · Oxirgi faollik: ${ago(p.last_active)}${p.telegram ? ` · <a href="${esc(p.telegram)}" target="_blank" rel="noopener">Telegram</a>` : ''}</p>
  <div class="acts">${!own && over ? `<button type="button" class="${p.blocked ? 'alt' : 'danger'}" id="xBlk">${p.blocked ? '🔓 Blokdan chiqarish' : '🚫 Bloklash'}</button>` : ''}
  ${own ? '' : `<a class="btn alt" href="#/msg/u/${encodeURIComponent(p.username)}">✉ Xabar yozish</a>${ALV >= 2 ? `<a class="btn alt" href="#/admin/msgs/${encodeURIComponent(p.username)}">💬 Suhbatlari</a>` : ''}`}${pow ? '<button type="button" class="alt" id="xPw">🔑 Parolni tiklash</button>' : ''}<a class="btn alt" href="#/u/${encodeURIComponent(p.username)}">👤 ${ALV >= 2 && (own || over) ? 'Profilni tahrirlash' : 'Profil'}</a>${ALV >= 2 && (own || over) ? '<button type="button" class="alt" id="xRst">🧹 Natijalarni o\'chirish</button>' : ''}${!own && pow ? '<button type="button" class="danger" id="xDel">🗑 O\'chirish</button>' : ''}</div>
  ${roles.length ? `<div style="margin-top:12px"><b>Daraja:</b> ${roleTag(p.role) || roleName('user')}<div class="rolepick">${roles.map(r => `<button type="button" class="alt sm${r == p.role ? ' on' : ''}" data-role="${r}"${r == p.role ? ' disabled' : ''}>${ROLEI[lvlOf(r)] || '👤'} ${roleName(r)}</button>`).join('')}</div></div>` : !own && tl ? `<p class="mute" style="margin:10px 0 0;font-size:.88rem">${ALV > tl ? '' : 'Bu foydalanuvchining darajasi sizniki bilan teng yoki yuqori: uni boshqara olmaysiz.'}</p>` : ''}
  ${pow ? `<div id="pwBox" hidden style="margin-top:12px"><p class="mute" style="margin:0 0 6px;font-size:.9rem">Eski parolni hech kim ko'ra olmaydi. Yangi parol qo'ying va foydalanuvchiga yuboring — u keyin profilida o'z parolini qo'yadi.</p>
  <div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="xPwIn" placeholder="Yangi parol (kamida 6 belgi)" style="margin:0"><button type="button" class="alt" id="xGen" style="white-space:nowrap">🎲</button><button type="button" id="xPwSet" style="white-space:nowrap">Qo'yish</button></div></div>` : ''}
  <p id="xMsg" style="margin:.6em 0 0"></p></div>
  <div class="tiles">${tile(sm.tests, 'test')}${tile(sm.acc + '%', 'umumiy aniqlik')}${tile(sm.q, 'javoblar')}${tile(vs.mastered + '/' + WORDS.length, "so'z o'zlashtirilgan")}${tile(dur(totalSec(att)), '⏱ testlarda')}${av ? tile(dur(av.site_seconds), '🌐 saytda') + tile('🔥 ' + av.streak + ' kun', 'seriya (eng uzun: ' + av.best + ')') + tile(av.month_days, "shu oy faol kunlar") : ''}${tile(gl.filter(x => x.best >= 80).length + '/' + BOOKS.reduce((n, b) => n + gLessons(b.id).length, 0), 'grammatika o\'tildi')}</div>
  <div class="grid2c"><div class="card"><h2>Wortschatz</h2><p><b>${vs.mastered}</b> o'zlashtirilgan · aniqlik <b>${vs.acc}%</b> · ${vs.q} javob · ${vs.tests} test</p>
  ${mist.length ? `<p class="mute" style="margin:0">Xatolar ro'yxatida: ${mist.length}</p><div class="chips">${mist.slice(0, 12).map(w => `<span class="chip2" lang="de">${esc(w.de)}</span>`).join('')}</div>` : '<p class="mute">Xato yo\'q.</p>'}</div>
  <div class="card"><h2>Grammatik</h2><p><b>${gs.tests}</b> test · o'rtacha <b>${gs.acc}%</b></p>${gl.length ? `<div class="chips">${gl.map(x => `<span class="chip2">${bookTag(x.b)} · L${x.u}: ${x.best}%</span>`).join('')}</div>` : '<p class="mute">Hali grammatika testi yo\'q.</p>'}</div></div>
  ${BOOKS.filter(b => !b.soon).map(b => `<div class="card"><h2>${bookName(b.id)} — darslar bo'yicha</h2><p class="mute" style="font-size:.85rem;margin:-4px 0 8px">${t('ubLegend')}</p>${unitBars(va, b.id)}</div>`).join('')}
  <div class="card"><h2>Ko'p xato qilingan so'zlar</h2>${missed.length ? `<div style="overflow-x:auto"><table><tr><th>Nemischa</th><th>Tarjima</th><th>✔</th><th>✘</th></tr>${missed.map(([k, v]) => { const w = WMAP[k]; return `<tr><td lang="de"><b>${esc(w.de)}</b></td><td>${esc(w[LANG])}</td><td class="ok">${v.r}</td><td class="bad">${v.w}</td></tr>` }).join('')}</table></div>` : '<p class="mute">Ma\'lumot yo\'q.</p>'}</div>
  <div class="card"><h2>Test tarixi</h2>${att.length ? `<div style="overflow-x:auto"><table><tr><th>Sana</th><th>Bo'lim</th><th>Turi</th><th>Vaqt</th><th>Natija</th></tr>${att.map(a => `<tr><td><a href="#/result/${a.id}">${fmt(a.created)}</a></td><td>${typeOf(a)} · ${esc(a.units)}</td><td>${kindOf(a)}</td><td>${mmss(a.duration)}</td><td>${resBadge(a)}</td></tr>`).join('')}</table></div>` : '<p class="mute">Hali test yo\'q.</p>'}</div>`;
  const say = (txt, ok) => { const e = $('#xMsg'); e.textContent = txt; e.className = ok ? 'ok' : 'bad' };
  const act = async (fn, okMsg) => { const r = await withBusy(fn()); if (r?.error) return say(errMsg(r.error)); ADM = null; await adminUser(id); if (okMsg) say(okMsg, 1) };
  document.querySelectorAll('[data-role]').forEach(b => b.onclick = async () => { const r = b.dataset.role; if (await ask(`${p.username} — «${roleName(r)}» darajasiga o'tkazilsinmi?`)) act(() => SB.rpc('admin_set_role', { p_id: id, p_role: r }), 'Daraja o\'zgartirildi ✔') });
  if ($('#xBlk')) $('#xBlk').onclick = async () => { if (await ask(p.blocked ? `${p.username} blokdan chiqarilsinmi?` : `${p.username} bloklansinmi? U saytga kira olmaydi.`)) act(() => SB.rpc('admin_set_blocked', { p_id: id, p_blocked: !p.blocked }), p.blocked ? 'Blokdan chiqarildi ✔' : 'Bloklandi ✔') };
  if ($('#xPw')) $('#xPw').onclick = () => { $('#pwBox').hidden = !$('#pwBox').hidden; if (!$('#pwBox').hidden) $('#xPwIn').focus() };
  if ($('#xGen')) $('#xGen').onclick = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789'; $('#xPwIn').value = Array.from(crypto.getRandomValues(new Uint32Array(8)), n => a[n % a.length]).join('') };
  if ($('#xPwSet')) $('#xPwSet').onclick = async () => {
    const pw = $('#xPwIn').value.trim(); if (pw.length < 6) return say('Parol kamida 6 belgi bo\'lsin.');
    const r = await withBusy(SB.rpc('admin_set_password', { p_id: id, p_password: pw })); r.error ? say('Xato: ' + r.error.message) : say(`✔ Yangi parol qo'yildi. Foydalanuvchiga yuboring — login: ${p.username}, parol: ${pw}`, 1);
  };
  if ($('#xRst')) $('#xRst').onclick = async () => { if (await ask(p.username + ' ning barcha natijalari o\'chiriladi. Davom etasizmi?')) act(() => SB.from('attempts').delete().eq('user_id', id), 'Natijalar o\'chirildi ✔') };
  if ($('#xDel')) $('#xDel').onclick = async () => {
    if (!(await ask(`${p.username} akkaunti butunlay o'chiriladi: profil, natijalar va kirish. Bu amalni qaytarib bo'lmaydi. Davom etasizmi?`))) return;
    const r = await withBusy(SB.rpc('admin_delete_user', { p_id: id })); if (r.error) return say('Xato: ' + r.error.message); ADM = null; location.hash = '#/admin';
  };
}
/* ---------- oyna (modal) ---------- */
/* ---------- "Xato bormi?" — savoldagi xatoni adminga bildirish (reports.sql) ---------- */
const REP = new Map(); let REPN = 0;
const repLink = (item, kind, ctx) => { if (!SB || !ME) return ''; const k = ++REPN; REP.set(String(k), { item: String(item), kind, ctx }); if (REP.size > 200) REP.delete(REP.keys().next().value); return `<button type="button" class="rep" data-rep="${k}">🚩 ${t('repBtn')}</button>` };
function repOpen(r) {
  if (!r) return; let reason = r.kind == 'hoeren' ? 'audio' : 'tr';
  const rs = ['tr', 'two', ...(r.kind == 'hoeren' || r.kind == 'vocab' ? ['audio'] : []), 'other'];
  modal(`<h2 style="margin-top:0">🚩 ${t('repT')}</h2><div class="rep-q"><span lang="de">${esc(r.ctx.q || '')}</span>${r.ctx.a ? ` → <b>${esc(r.ctx.a)}</b>` : ''}</div>
  <div class="row" id="repR" style="gap:6px;margin:10px 0">${rs.map(x => `<button type="button" class="pill${x == reason ? ' on' : ''}" data-r="${x}">${t('rep_' + x)}</button>`).join('')}</div>
  <textarea id="repN" rows="3" maxlength="500" placeholder="${t('repPh')}" style="width:100%"></textarea>
  <p class="row" style="gap:8px;margin-bottom:0"><button type="button" id="repGo">${t('repSend')}</button></p>`);
  $('#repR').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; reason = b.dataset.r; $('#repR').querySelectorAll('[data-r]').forEach(x => x.classList.toggle('on', x == b)) };
  $('#repGo').onclick = async () => { $('#repGo').disabled = true; const { error } = await SB.rpc('report_item', { p_item: r.item, p_kind: r.kind, p_reason: reason, p_ctx: r.ctx, p_note: $('#repN').value.trim() });
    if (error) { $('#repGo').disabled = false; return toast(esc(errMsg(error))) } closeModal(); toast(t('repThx'), 'ok'); hap('ok') };
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-rep]'); if (b) { e.preventDefault(); repOpen(REP.get(b.dataset.rep)) } });
function modal(html) {
  let m = $('#modal'); if (!m) { m = document.createElement('div'); m.id = 'modal'; document.body.appendChild(m) }
  m.innerHTML = `<div class="md-bg" data-x></div><div class="md card" role="dialog" aria-modal="true">${html}<button type="button" class="md-x" data-x aria-label="${t('trClose')}">✕</button></div>`;
  m.hidden = false; m.onclick = e => { if (e.target.closest('[data-x]')) closeModal() }; m.querySelector('.md').focus?.();
}
function closeModal() { const m = $('#modal'); if (m) m.hidden = true }

/* ---------- xatolik haqida xabar (Telegram) ---------- */
let MSGPRE = '';
function foot() { const f = $('#foot'); if (!f) return; f.innerHTML = `<button type="button" class="linkish" id="rpBtn">${t('rpLink')}</button><span class="mute">diePerspektive · ${new Date().getFullYear()}</span>`; $('#rpBtn').onclick = () => reportBug() }
async function reportBug() {
  modal(`<h2 style="margin-top:0">🐞 ${t('rpT')}</h2><p class="mute">…</p>`);
  let link = '';
  if (SB) { const r = await SB.from('site_settings').select('key,value').in('key', ['report_telegram', 'support_telegram']); const v = Object.fromEntries((r.data || []).map(x => [x.key, x.value])); link = tgOk(v.report_telegram) ? v.report_telegram : tgOk(v.support_telegram) ? v.support_telegram : '' }
  const dev = innerWidth < 760 ? '📱' : '💻', info = `${t('rpMsg')}: ${location.href}\nLogin: ${ME || '—'} · ${dev} ${innerWidth}×${innerHeight} · ${LANG.toUpperCase()} · ${fmt(new Date())}`;
  const text = `${t('rpText')}\n${info}\n\n${t('rpDesc')} `;
  modal(`<h2 style="margin-top:0">🐞 ${t('rpT')}</h2><ol class="steps"><li>📸 ${t('rpS1')}</li><li>✈ ${t('rpS2')}</li><li>📎 ${t('rpS3')}</li></ol>
  ${link ? `<a class="btn tgb" href="${esc(link)}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">✈ ${t('rpBtn')}</a>` : `<p class="mute">${t('rpNone')}</p>`}
  ${SB && ME && !ADMIN ? `<p class="mute" style="margin:16px 0 6px;font-size:.9rem">${t('rpOr')}</p><a class="btn alt" href="#/msg/s" id="rpIn">✉ ${t('msgSupport')}</a>` : ''}`);
  if ($('#rpIn')) $('#rpIn').onclick = () => { MSGPRE = `🐞 ${info}\n${t('rpDesc')} `; closeModal() };
}

/* ---------- tarjimon (har sahifa burchagida) ---------- */
/* ---------- ARTIKL: der / die / das ----------
   nounOf(w): lug'atdagi otni ajratadi ("der Name, -n" → {art:'der', noun:'Name', pl:'-n'}). Faqat birlik/ko'plik belgili otlar ham bor: (Sg.) / (Pl.).
   wikiWord(q): Wiktionary'dan (de.wiktionary.org) artikl, ko'plik va sinonimlarni oladi — lug'atda yo'q so'zlar uchun. */
const ART_RE = /^(der|die|das) ([A-ZÄÖÜ][^,(]*?)\s*(?:\((Sg|Pl)\.\))?(?:,\s*(.+))?$/;
function nounOf(w) {
  if (w._n !== undefined) return w._n;
  const m = String(w.de).split(' / ')[0].trim().match(ART_RE);
  return w._n = m ? { art: m[1], noun: m[2].trim(), only: m[3] || '', pl: (m[4] || '').trim() } : null;
}
const artHtml = s => esc(s).replace(/(^|\/ |\()(der|die|das)\b/g, (x, p, a) => `${p}<span class="a-${a}">${a}</span>`);
// Bir xil ot bir necha darslikda takrorlanadi — o'yinda bir marta chiqadi. Ikki artiklli otlar (der/die Bekannte) o'yinga kirmaydi.
let ARTAMB = null;
const artWords = lv => {
  if (!ARTAMB) { const m = {}; WORDS.forEach(w => { const n = nounOf(w); if (n) (m[n.noun] = m[n.noun] || new Set()).add(n.art) }); ARTAMB = new Set(Object.keys(m).filter(k => m[k].size > 1)) }
  const seen = new Set();
  return WORDS.filter(w => { const n = nounOf(w); if (!n || n.only == 'Pl' || ARTAMB.has(n.noun) || (lv && bookOf(w) != lv) || seen.has(n.noun)) return false; seen.add(n.noun); return true });
};
// ko'plik: lug'atdagi belgi (masalan "-n", "-e") o'zgarishsiz ko'rsatiladi — umlaut (Arzt → Ärzte) lug'atda yozilmagan, shuning uchun
// to'liq shaklni o'zimiz yasamaymiz. To'liq shakl Wiktionary'dan kelsa, o'sha ko'rsatiladi (wordInfo).
function plText(n) {
  if (!n) return ''; if (n.only == 'Pl') return t('artPlOnly'); if (n.only == 'Sg') return t('artSgOnly');
  return n.pl ? n.pl.replace(/^-$/, '— (' + t('artPlSame') + ')') : '';
}
const vocabNoun = q => { q = norm(q).replace(/^(der|die|das) /, ''); if (!q) return null; for (const w of WORDS) { const n = nounOf(w); if (n && norm(n.noun) == q) return { w, n } } return null };
const vocabSyn = w => w && w.g ? WORDS.filter(x => x.g == w.g && x.id != w.id).map(x => x.de.split(',')[0]) : [];
const WK = new Map();
function wikiParse(txt, title) {
  const de = ('\n' + txt).split(/\n== /).find(s => /\(\{\{Sprache\|Deutsch\}\}\)/.test(s)); if (!de) return null;
  const isN = /\{\{Wortart\|Substantiv\|Deutsch\}\}/.test(de);
  const gm = de.match(/\|Genus(?: 1)?=([mfn])\b/) || de.match(/\{\{Wortart\|Substantiv\|Deutsch\}\},?\s*\{\{([mfn])\}\}/);
  const pm = de.match(/\|Nominativ Plural(?: 1)?=([^\n|}]*)/); let pl = pm ? pm[1].trim() : ''; if (/^[—–-]?$/.test(pl)) pl = '';
  const syn = [], sm = de.match(/\{\{Synonyme\}\}\n([\s\S]*?)(?=\n\{\{|\n\n|$)/);
  if (sm) for (const x of sm[1].matchAll(/\[\[([^\]|#]+)(?:\|[^\]]*)?\]\]/g)) { const s = x[1].trim(); if (s && s != title && !syn.includes(s) && !/:/.test(s)) syn.push(s) }
  return { title, isN, art: isN && gm ? { m: 'der', f: 'die', n: 'das' }[gm[1]] : null, pl, syn: syn.slice(0, 8) };
}
function wikiWord(q) {
  q = String(q || '').trim().replace(/^(der|die|das)\s+/i, ''); if (!q || q.length > 40 || /[\s,.;!?]/.test(q)) return Promise.resolve(null);
  const ts = [...new Set([q[0].toUpperCase() + q.slice(1), q])], k = ts.join('|'); if (WK.has(k)) return WK.get(k);
  const p = (async () => {
    const c = new AbortController(), tm = setTimeout(() => c.abort(), 8000);
    try {
      const r = await fetch(`https://de.wiktionary.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&origin=*&redirects=1&titles=${encodeURIComponent(ts.join('|'))}`, { signal: c.signal });
      const j = await r.json(), pages = j?.query?.pages || [];
      for (const ti of ts) { const pg = pages.find(x => x.title == ti && !x.missing && x.revisions); if (pg) { const o = wikiParse(pg.revisions[0].slots.main.content, pg.title); if (o) return o } }
      return null;
    } catch { return null } finally { clearTimeout(tm) }
  })();
  WK.set(k, p); return p;
}
// so'z haqida jamlangan ma'lumot: avval lug'at, keyin Wiktionary
async function wordInfo(q) {
  const v = vocabNoun(q), wk = await wikiWord(v ? v.n.noun : q);
  if (v) return { noun: v.n.noun, art: v.n.art, pl: wk?.pl && v.n.only != 'Sg' ? 'die ' + wk.pl : plText(v.n), only: v.n.only, w: v.w, syn: [...new Set([...vocabSyn(v.w), ...(wk?.syn || [])])].slice(0, 8), src: 'dict' };
  if (!wk) return null;
  return { noun: wk.title, art: wk.art, pl: wk.pl ? 'die ' + wk.pl : '', syn: wk.syn, isN: wk.isN, src: 'wiki' };
}
const artBig = (art, noun) => `<span class="art-big a-${art}">${art}</span> <b class="art-noun" lang="de">${esc(noun)}</b>`;
function infoHtml(o, ol) {
  if (!o) return '';
  const tr = o.w ? `<div class="mute" style="margin-top:4px">${esc(o.w[ol] || '')}</div>` : '';
  return `<div class="tr-sec tr-info"><small class="mute">📌 ${t('trInfo')}</small>
    ${o.art ? `<div class="art-line">${artBig(o.art, o.noun)}<button type="button" class="pill sm" data-sayw="${esc(o.art + ' ' + o.noun)}" aria-label="🔊">🔊</button></div>${o.pl ? `<div><small class="mute">${t('artPl')}:</small> <span lang="de">${esc(o.pl)}</span></div>` : ''}` : `<div><b lang="de">${esc(o.noun)}</b> <small class="mute">${o.isN === false ? t('artNotNoun') : ''}</small></div>`}${tr}
    ${o.syn?.length ? `<div style="margin-top:6px"><small class="mute">${t('trSyn')}:</small> ${o.syn.map(s => `<button type="button" class="syn" data-syn="${esc(s)}" lang="de">${esc(s)}</button>`).join(' ')}</div>` : ''}
    ${o.src == 'wiki' ? `<small class="mute" style="display:block;margin-top:6px">Wiktionary</small>` : ''}</div>`;
}
// nemischa ovoz (qurilma ovozi). Hören uchun alohida mp3 fayllar ishlatiladi.
function speak(s, rate = 0.95) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(s)); u.lang = 'de-DE'; u.rate = rate; const v = speechSynthesis.getVoices().find(x => /^de(-|_)/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u) } catch { } }
// So'z audiosi: audio/w/<id>.mp3 (tools/build_w.py, Piper TTS). Yuklanmasa — qurilmaning ovozi (speak)
let WAU = null;
function sayWord(id, txt) {
  try { speechSynthesis.cancel() } catch { }
  if (!id) return speak(txt);
  if (WAU) WAU.pause();
  const a = WAU = new Audio('audio/w/' + id + '.mp3'); let fb = false; const f = () => { if (!fb) { fb = true; speak(txt) } };
  a.onerror = f; a.play().catch(f);
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-sayw]'); if (b) { e.preventDefault(); sayWord(b.dataset.wid, b.dataset.sayw) } });

/* ---------- Der · Die · Das o'yini (#/artikel) ---------- */
let ART = null;
const ARTS = () => LS('mz_art', { lv: '', mode: 'blitz', tr: true });
const artBest = (m) => LS('mz_artbest_' + ME + '_' + m, 0);
function artikelHome() {
  const o = ARTS(), P2 = (k, v, l) => `<button type="button" class="pill${o[k] == v ? ' on' : ''}" data-ao="${k}" data-v="${v}">${l}</button>`;
  const M = (m, ico, l, d) => `<button type="button" class="qt${o.mode == m ? ' on' : ''}" data-ao="mode" data-v="${m}"><b>${ico} ${l}</b><small>${d}</small>${artBest(m) ? `<small class="mute">🏆 ${t('artBest')}: ${artBest(m)}</small>` : ''}</button>`;
  const n = artWords(o.lv).length;
  app.innerHTML = `${sHead('artikel', 'Der · Die · Das', t('artGame'), t('artSubL'))}
  <div class="card art-legend"><span class="a-der">der</span> ${t('artM')} · <span class="a-die">die</span> ${t('artF')} · <span class="a-das">das</span> ${t('artN')}</div>
  <div class="card"><h2>${t('artLv')}</h2><div class="row">${P2('lv', '', t('all'))}${BOOKS.filter(b => !b.soon).map(b => P2('lv', b.id, bookName(b.id))).join('')}</div>
  <h2>${t('artMode')}</h2><div class="qtg">${M('blitz', '⏱', t('artBlitz'), t('artBlitzD'))}${M('lives', '❤', t('artLives'), t('artLivesD'))}${M('calm', '📝', t('artCalm'), t('artCalmD'))}</div>
  <p class="row"><button type="button" class="pill${o.tr ? ' on' : ''}" data-ao="tr" data-v="${o.tr ? '' : '1'}">${t('artShowTr')}</button></p>
  <p class="row go-bar"><span class="mute">${t('artN2', { n })}</span><button type="button" id="artGo">${t('start')}</button></p></div>`;
  app.onclick = e => { const b = e.target.closest('[data-ao]'); if (!b) return; const s = ARTS(); s[b.dataset.ao] = b.dataset.ao == 'tr' ? !!b.dataset.v : b.dataset.v; localStorage.setItem('mz_art', JSON.stringify(s)); artikelHome() };
  $('#artGo').onclick = () => artStart();
}
function artStart() {
  const o = ARTS(), pool = shuffle(artWords(o.lv).slice()); if (!pool.length) return;
  ART = { o, pool, i: 0, res: [], score: 0, lives: 3, combo: 0, t0: Date.now(), end: o.mode == 'blitz' ? Date.now() + 60000 : 0, max: o.mode == 'calm' ? 20 : 999, lock: false };
  app.onclick = null; location.hash = '#/artikel/play';
}
function artPlay() {
  if (!ART) return location.hash = '#/artikel';
  const A = ART, w = A.pool[A.i % A.pool.length], n = nounOf(w), L = LANG;
  app.innerHTML = `<div class="card art-game"><div class="art-top"><span>${A.o.mode == 'blitz' ? `⏱ <b id="artT">60</b>` : A.o.mode == 'lives' ? `<b id="artL">${'❤'.repeat(A.lives)}${'🤍'.repeat(3 - A.lives)}</b>` : `<b>${A.i + 1}</b> / ${A.max}`}</span><span>⭐ <b id="artS">${A.score}</b>${A.combo > 2 ? ` <span class="art-combo">🔥×${A.combo}</span>` : ''}</span></div>
  <div class="art-word" lang="de">${esc(n.noun)}</div>${A.o.tr ? `<div class="mute art-tr">${esc(w[LANG] || w.uz)}</div>` : '<div class="art-tr"></div>'}
  <div class="art-btns">${['der', 'die', 'das'].map((a, i) => `<button type="button" class="art-b b-${a}" data-a="${a}"><small>${i + 1}</small>${a}</button>`).join('')}</div>
  <p id="artFb" class="art-fb"></p><p style="text-align:center;margin:0"><button type="button" class="alt sm" id="artStop">${t('artStop')}</button></p></div>`;
  const pick = a => {
    if (A.lock) return; A.lock = true; const ok = a == n.art; hap(ok ? 'ok' : 'bad');
    A.res.push({ id: 'a' + w.id, d: 'art', q: n.noun, a: n.art + ' ' + n.noun, g: a, ok });
    if (ok) { A.combo++; A.score += 1 } else { A.combo = 0; if (A.o.mode == 'lives') A.lives-- }
    document.querySelectorAll('.art-b').forEach(b => { b.disabled = true; if (b.dataset.a == n.art) b.classList.add('right'); else if (b.dataset.a == a) b.classList.add('wrong') });
    $('#artFb').innerHTML = ok ? `<span class="ok">✓</span> ${artHtml(n.art + ' ' + n.noun)}` : `<span class="bad">✗</span> ${artHtml(n.art + ' ' + n.noun)}`;
    setTimeout(() => { if (ART !== A) return; A.lock = false; A.i++; if (artOver()) return artEnd(); if (location.hash == '#/artikel/play') artPlay() }, ok ? 450 : 1300);
  };
  document.querySelectorAll('.art-b').forEach(b => b.onclick = () => pick(b.dataset.a));
  document.onkeydown = e => { if (location.hash != '#/artikel/play') return document.onkeydown = null; const k = { 1: 'der', 2: 'die', 3: 'das' }[e.key]; if (k) pick(k) };
  $('#artStop').onclick = () => artEnd();
  if (A.o.mode == 'blitz') { clearInterval(A.tm); A.tm = setInterval(() => { const left = Math.max(0, Math.ceil((A.end - Date.now()) / 1000)), el = $('#artT'); if (el) el.textContent = left; if (!left) { clearInterval(A.tm); if (!A.lock) artEnd(); else A.end = 0 } }, 250) }
}
const artOver = () => { const A = ART; return A.o.mode == 'blitz' ? Date.now() >= A.end : A.o.mode == 'lives' ? A.lives <= 0 : A.i >= A.max };
async function artEnd() {
  const A = ART; if (!A || A.saving) return; A.saving = true; clearInterval(A.tm); document.onkeydown = null;
  if (!A.res.length) { ART = null; return location.hash = '#/artikel' }
  const k = 'mz_artbest_' + ME + '_' + A.o.mode; if (A.score > artBest(A.o.mode)) localStorage.setItem(k, A.score);
  const a = { units: (A.o.lv ? bookTag(A.o.lv) : 'A1') + ' · Der·Die·Das', mode: 'artikel', direction: A.o.mode, total: A.res.length, correct: A.res.filter(r => r.ok).length, answers: A.res, duration: Math.round((Date.now() - A.t0) / 1000) };
  ART = null; try { const s = await withBusy(DB.save(a)); Object.keys(LBC).forEach(x => delete LBC[x]); FRESH = String(s.id); location.hash = '#/result/' + s.id } catch (e) { toast(t('saveErr') + e.message); location.hash = '#/artikel' }
}

/* ---------- GAPLAR (Sätze) — saetze.js ----------
   Har gap: id s<dars>-<n>, de (bo'shliq bilan), gap (to'g'ri so'z), ds (3 ta noto'g'ri), hint, uz/ru/en.
   Topshiriq turlari: tde (tarjima → nemischa), fde (nemischa → tarjima), ord (so'zlarni tartiblash), gap (bo'sh joy), wr (yozib tarjima). */
const SZL = (() => { const out = []; const src = window.SAETZE || {};
  for (const lv of Object.keys(src)) for (const u of Object.keys(src[lv])) src[lv][u].forEach((line, i) => {
    const [de0, ds, uz, ru, en] = line.split('¦').map(x => x.trim()), hint = (de0.match(/\{([^}]*)\}/) || [])[1] || '';
    const raw = de0.replace(/\s*\{[^}]*\}/, ''), gap = (raw.match(/\[([^\]]+)\]/) || [])[1] || '';
    out.push({ id: `s${u}-${i + 1}`, lv, u: +u, raw, de: raw.replace(/\[|\]/g, ''), gap, ds: ds.split(',').map(x => x.trim()), hint, uz, ru, en });
  }); return out })();
const SZM = Object.fromEntries(SZL.map(s => [s.id, s]));
const SZ_TYPES = ['tde', 'fde', 'ord', 'gap', 'wr'];
const szOpt = () => LS('mz_sz', { lv: 'a1.1', units: [1], types: ['tde', 'fde', 'ord', 'gap'], n: 4, cnt: 10, auto: true });
const SZMAP = window.MOMENTE_MAP || {};   // Momente darsi → mos Menschen darslari (grammar.js)
const szUnits = lv => SZMAP[lv] ? Object.keys(SZMAP[lv]).map(Number).filter(u => szPick(lv, [u]).length) : [...new Set(SZL.filter(s => s.lv == lv).map(s => s.u))];
function szPick(lv, units) {   // tanlangan darslardagi gaplar (Momente uchun — mos Menschen darslaridan, takrorsiz)
  if (!SZMAP[lv]) return SZL.filter(s => s.lv == lv && units.includes(s.u));
  const ids = new Set(); units.forEach(u => (SZMAP[lv][u] || []).forEach(([b, n]) => SZL.forEach(s => { if (s.lv == b && s.u == n) ids.add(s.id + '|' + b) })));
  return SZL.filter(s => ids.has(s.id + '|' + s.lv));
}
const szTopic = (lv, u) => (lv == 'a1.1' ? (TT[LANG] || TT.uz)[u] : BMAP[lv]?.topics?.[LANG]?.[u] || BMAP[lv]?.topics?.uz?.[u]) || '';
// natijalardan: har gap bo'yicha to'g'ri/xato soni
function szStats() {
  const st = {}; [...mine()].reverse().forEach(a => { if (a.mode != 'saetze') return; (a.answers || []).forEach(x => { const r = st[x.id] || (st[x.id] = { r: 0, w: 0, last: null }); x.ok ? r.r++ : r.w++; r.last = x.ok }) });
  return st;
}
const szNorm = s => norm(String(s)).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[.,!?;:"„“«»–—()-]/g, ' ').replace(/\s+/g, ' ').trim();
function saetzeHome() {
  const o = szOpt(), st = szStats(), all = SZL.length, mastered = SZL.filter(s => st[s.id] && st[s.id].r >= 2 && st[s.id].r > st[s.id].w).length;
  let rr = 0, ww = 0; Object.values(st).forEach(x => { rr += x.r; ww += x.w }); const acc = rr + ww ? Math.round(100 * rr / (rr + ww)) : 0;
  const mist = SZL.filter(s => st[s.id] && st[s.id].last === false), us = szUnits(o.lv), sel = new Set(o.units.filter(u => us.includes(u)));
  const T2 = (k, ico, l, d) => `<button type="button" class="qt${o.types.includes(k) ? ' on' : ''}" data-szt="${k}"><b>${ico} ${l}</b><small>${d}</small></button>`;
  const seg = (k, vals, lbl) => `<div class="seg2">${vals.map(v => `<button type="button" class="${o[k] == v ? 'on' : ''}" data-szk="${k}" data-v="${v}">${lbl ? lbl(v) : v}</button>`).join('')}</div>`;
  const nS = szPick(o.lv, [...sel]).length;
  app.innerHTML = `${sHead('saetze', 'Sätze', t('szT'), t('szSub2'), `${tile(`${mastered}<small>/${all}</small>`, t('pMast2'))}${tile(acc + '%', t('pAcc'))}`)}
  ${mist.length ? `<div class="card sz-mist"><div><b>${t('mistCard')}</b><div class="mute">${t('szMistN', { n: mist.length })}</div></div><button type="button" id="szM">${t('start')}</button></div>` : ''}
  <div class="card"><h2>1. ${t('artLv')}</h2><div class="row">${BOOKS.filter(b => !b.soon && szUnits(b.id).length).map(b => `<button type="button" class="pill${o.lv == b.id ? ' on' : ''}" data-szlv="${b.id}">${b.name} ${b.level}</button>`).join('')}</div>
  <h2 class="row" style="justify-content:space-between">2. ${t('szTopics')}<span><button type="button" class="pill sm" data-szall="1">${t('all')}</button> <button type="button" class="pill sm" data-szall="0">${t('szClear')}</button></span></h2>
  <div class="row sz-units">${us.map(u => `<button type="button" class="pill${sel.has(u) ? ' on' : ''}" data-szu="${u}" title="${esc(szTopic(o.lv, u))}">L${u}<small class="mute"> · ${esc(szTopic(o.lv, u))}</small></button>`).join('')}</div>
  <h2>3. ${t('szTypes')} <small class="mute">${t('szTypesM')}</small></h2>
  <div class="qtg sz-types">${T2('tde', '🇩🇪', t('szTde'), t('szTdeD'))}${T2('fde', '🔤', t('szFde'), t('szFdeD'))}${T2('ord', '🧩', t('szOrd'), t('szOrdD'))}${T2('gap', '✏', t('szGap'), t('szGapD'))}${T2('wr', '⌨', t('szWr'), t('szWrD'))}</div>
  <div class="sz-2col"><div><h2>4. ${t('szNopt')}</h2>${seg('n', [4, 5, 6, 8])}</div><div><h2>5. ${t('szNq')}</h2>${seg('cnt', [10, 20, 30, 0], v => v || t('all'))}</div></div>
  <p class="row go-bar"><span class="mute">${t('szSum', { u: sel.size, n: nS })}</span><button type="button" id="szGo"${nS && o.types.length ? '' : ' disabled'}>${t('start')}</button></p></div>`;
  const save = x => { localStorage.setItem('mz_sz', JSON.stringify(x)); saetzeHome() };
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const s = szOpt();
    if (b.dataset.szlv) { s.lv = b.dataset.szlv; s.units = [szUnits(s.lv)[0]]; return save(s) }
    if (b.dataset.szu) { const u = +b.dataset.szu, set = new Set(s.units.filter(x => szUnits(s.lv).includes(x))); set.has(u) ? set.delete(u) : set.add(u); s.units = [...set]; return save(s) }
    if (b.dataset.szall) { s.units = b.dataset.szall == '1' ? szUnits(s.lv) : []; return save(s) }
    if (b.dataset.szt) { const k = b.dataset.szt, set = new Set(s.types); set.has(k) ? set.delete(k) : set.add(k); s.types = SZ_TYPES.filter(x => set.has(x)); return save(s) }
    if (b.dataset.szk) { s[b.dataset.szk] = +b.dataset.v; return save(s) }
  };
  $('#szGo').onclick = () => { const s = szOpt(); szStart(szPick(s.lv, s.units), s) };
  if ($('#szM')) $('#szM').onclick = () => { const s = szOpt(); szStart(mist, { ...s, types: s.types.length ? s.types : ['tde', 'gap'], cnt: 0, mist: true }) };
}
function szMake(s, k, o) {
  const L = LANG, tr = s[L] || s.uz, same = SZL.filter(x => x.u == s.u && x.id != s.id), lvl = SZL.filter(x => x.lv == s.lv && x.id != s.id);
  const pick = (list, n, f, avoid) => { const out = [], seen = new Set(avoid.map(szNorm)); for (const x of shuffle(list.slice())) { const v = f(x); if (out.length >= n) break; if (!v || seen.has(szNorm(v))) continue; seen.add(szNorm(v)); out.push(v) } return out };
  const toks = s.de.split(/\s+/);
  if (k == 'ord' && (toks.length < 3 || toks.length > 9)) k = 'tde';
  if (k == 'wr' && toks.length > 8) k = 'tde';
  const q = { id: s.id, k, s };
  if (k == 'tde') { const wrong = s.ds.map(d => s.raw.replace(/\[[^\]]+\]/, d)); const ex = pick([...same, ...lvl], Math.max(0, o.n - 1 - wrong.length), x => x.de, [s.de, ...wrong]); q.prompt = tr; q.a = s.de; q.opts = shuffle([s.de, ...wrong.slice(0, o.n - 1), ...ex]) }
  else if (k == 'fde') { q.prompt = s.de; q.a = tr; q.opts = shuffle([tr, ...pick(same.length >= o.n - 1 ? same : [...same, ...lvl], o.n - 1, x => x[L] || x.uz, [tr])]) }
  else if (k == 'gap') { q.prompt = s.raw.replace(/\[[^\]]+\]/, '___'); q.sub = tr + (s.hint ? ` · (${s.hint})` : ''); q.a = s.gap; q.opts = shuffle([s.gap, ...s.ds]) }
  else if (k == 'ord') { q.prompt = tr; q.a = s.de; let sh = shuffle(toks.slice()), n = 0; while (sh.join(' ') == toks.join(' ') && n++ < 10) sh = shuffle(toks.slice()); q.tiles = sh }
  else if (k == 'wr') { q.prompt = tr; q.a = s.de }
  return q;
}
let SZ = null;
function szStart(list, o) {
  if (!list.length || !o.types.length) return;
  let qs = shuffle(list.slice()); if (o.cnt) qs = qs.slice(0, o.cnt);
  SZ = { o, qs: qs.map((s, i) => szMake(s, o.types[i % o.types.length], o)), i: 0, res: [], t0: Date.now(), done: false };
  SZ.qs = shuffle(SZ.qs); app.onclick = null; location.hash = '#/saetze/play';
}
const szTitle = k => t({ tde: 'szQtde', fde: 'szQfde', ord: 'szQord', gap: 'szQgap', wr: 'szQwr' }[k]);
function szPlay() {
  if (!SZ) return location.hash = '#/saetze';
  const Z = SZ, q = Z.qs[Z.i], ok = Z.res.filter(r => r.ok).length, bad = Z.res.length - ok, auto = szOpt().auto;
  const isDe = q.k == 'fde' || q.k == 'gap';
  app.innerHTML = `<div class="sz-top"><span><b>${Z.i + 1} / ${Z.qs.length}</b> · Gaplar${SZMAP[Z.o.lv] ? '' : ' · L' + q.s.u}</span><span class="row" style="gap:6px"><span class="chip ok">✓ ${ok}</span><span class="chip bad">✗ ${bad}</span><span class="chip" id="szT">0:00</span></span></div>
  <div class="bar"><i style="width:${Z.i / Z.qs.length * 100}%"></i></div>
  <div class="card sz-card"><div class="sz-kind">${szTitle(q.k)}</div>
  <div class="sz-prompt"${isDe ? ' lang="de"' : ''}>${q.k == 'gap' ? esc(q.prompt).replace('___', '<span class="sz-gap">?</span>') : esc(q.prompt)}${isDe ? ` <button type="button" class="say" data-sayw="${esc(q.s.de)}" aria-label="🔊">🔊</button>` : ''}</div>
  ${q.sub ? `<div class="mute sz-sub">${esc(q.sub)}</div>` : ''}
  ${q.opts ? `<div class="sz-opts${q.opts.length > 4 || q.k == 'tde' ? ' one' : ''}">${q.opts.map((x, i) => `<button type="button" class="sz-o" data-i="${i}"${q.k == 'tde' || q.k == 'gap' ? ' lang="de"' : ''}><small>${i + 1}</small>${esc(x)}</button>`).join('')}</div>` : ''}
  ${q.k == 'ord' ? `<div class="sz-ans" id="szA"><span class="mute">${t('szOrdPh')}</span></div><div class="sz-tiles" id="szTl">${q.tiles.map((w, i) => `<button type="button" class="sz-tile" data-ti="${i}" lang="de">${esc(w)}</button>`).join('')}</div><p class="row" style="justify-content:center;gap:8px"><button type="button" class="alt" id="szClr">${t('trClear')}</button><button type="button" id="szChk">${t('check')}</button></p>` : ''}
  ${q.k == 'wr' ? `<form id="szWf"><input type="text" id="szW" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t('szWrPh')}"><button>${t('check')}</button></form>${umBar()}` : ''}
  <div id="szFb" class="sz-fb"></div>
  <div class="sz-foot"><label class="chk"><input type="checkbox" id="szAuto"${auto ? ' checked' : ''}> ${t('szAuto')}</label><span class="row" style="gap:8px"><button type="button" class="alt" id="szEnd">${t('szFinish')}</button><button type="button" id="szNext" disabled>${t('next')}</button></span></div></div>`;
  Z.done = false; Z.ts = Date.now();
  const fin = (g, good, extra = '') => {
    if (Z.done) return; Z.done = true; hap(good ? 'ok' : 'bad');
    Z.res.push({ id: q.id, d: 's', k: q.k, q: q.prompt, a: q.a, g, ok: good });
    const deLine = `<div class="sz-de" lang="de">${esc(q.s.de)} <button type="button" class="say" data-sayw="${esc(q.s.de)}" aria-label="🔊">🔊</button></div>`;
    $('#szFb').innerHTML = (good ? `<div class="ok"><b>✓ ${t('right')}</b></div>` : `<div class="bad"><b>✗ ${t('szWrong')}</b> <span lang="${q.k == 'fde' ? '' : 'de'}">${esc(q.a)}</span></div>`) + (q.k == 'fde' || good ? '' : '') + (q.k != 'tde' && q.k != 'ord' && q.k != 'wr' ? deLine : '') + extra + `<div class="rep-wrap">${repLink(q.id, 'saetze', { q: q.prompt, a: q.a, g: String(g).slice(0, 200), de: q.s.de, k: q.k })}</div>`;
    $('#szNext').disabled = false; $('#szNext').focus();
    if (good && $('#szAuto').checked) setTimeout(() => { if (SZ === Z && Z.done && location.hash == '#/saetze/play') szNext() }, 900);
  };
  if (q.opts) app.querySelectorAll('.sz-o').forEach(b => b.onclick = () => { if (Z.done) return; const v = q.opts[+b.dataset.i], good = v == q.a; app.querySelectorAll('.sz-o').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.i] == q.a) x.classList.add('right') }); if (!good) b.classList.add('wrong'); fin(v, good) });
  if (q.k == 'ord') {
    const picked = []; const draw = () => { $('#szA').innerHTML = picked.length ? picked.map((i, j) => `<button type="button" class="sz-tile in" data-pj="${j}" lang="de">${esc(q.tiles[i])}</button>`).join('') : `<span class="mute">${t('szOrdPh')}</span>`; app.querySelectorAll('[data-ti]').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.ti))) };
    $('#szTl').onclick = e => { const b = e.target.closest('[data-ti]'); if (!b || Z.done || picked.includes(+b.dataset.ti)) return; picked.push(+b.dataset.ti); draw() };
    $('#szA').onclick = e => { const b = e.target.closest('[data-pj]'); if (!b || Z.done) return; picked.splice(+b.dataset.pj, 1); draw() };
    $('#szClr').onclick = () => { if (Z.done) return; picked.length = 0; draw() };
    $('#szChk').onclick = () => { if (Z.done || picked.length < q.tiles.length) return; const g = picked.map(i => q.tiles[i]).join(' '); $('#szChk').disabled = true; $('#szClr').disabled = true; fin(g, g == q.a) };
  }
  if (q.k == 'wr') {
    $('#szW').focus(); $('#szWf').onsubmit = e => { e.preventDefault(); if (Z.done) return; const g = $('#szW').value.trim(); if (!g) return; $('#szW').disabled = true; const good = szNorm(g) == szNorm(q.a);
      fin(g, good, good ? '' : `<p style="margin:8px 0 0"><button type="button" class="alt sm" id="szMine">${t('szMine')}</button></p>`);
      if ($('#szMine')) $('#szMine').onclick = () => { const r = Z.res[Z.res.length - 1]; r.ok = true; r.self = 1; $('#szFb').innerHTML = `<div class="ok"><b>✓ ${t('szMineOk')}</b></div>`; hap('ok') } };
  }
  $('#szAuto').onchange = e => { const s = szOpt(); s.auto = e.target.checked; localStorage.setItem('mz_sz', JSON.stringify(s)) };
  $('#szNext').onclick = szNext; $('#szEnd').onclick = () => szSave();
  document.onkeydown = e => { if (location.hash != '#/saetze/play') return document.onkeydown = null; if (e.target.matches('input')) return; const n = +e.key; if (q.opts && n >= 1 && n <= q.opts.length && !Z.done) app.querySelectorAll('.sz-o')[n - 1].click(); else if (e.key == 'Enter' && Z.done) szNext() };
}
setInterval(() => { const el = document.getElementById('szT'); if (el && SZ) { const s = Math.round((Date.now() - SZ.t0) / 1000); el.textContent = mmss(s) } }, 1000);
function szNext() { const Z = SZ; if (!Z || !Z.done) return; Z.i++; if (Z.i >= Z.qs.length) return szSave(); szPlay() }
async function szSave() {
  const Z = SZ; if (!Z || Z.saving) return; Z.saving = true; document.onkeydown = null;
  if (!Z.res.length) { SZ = null; return location.hash = '#/saetze' }
  const us = SZMAP[Z.o.lv] ? Z.o.units.slice().sort((a, b) => a - b) : [...new Set(Z.res.map(r => SZM[r.id].u))].sort((a, b) => a - b);
  const a = { units: `${SZMAP[Z.o.lv] ? BMAP[Z.o.lv].name + ' ' : ''}${BMAP[Z.o.lv]?.level || ''} · ${Z.o.mist ? t('mistCard') : 'L' + us.join(',')}`, mode: 'saetze', direction: Z.o.lv, total: Z.res.length, correct: Z.res.filter(r => r.ok).length, answers: Z.res, duration: Math.round((Date.now() - Z.t0) / 1000) };
  SZ = null; try { const s = await withBusy(DB.save(a)); Object.keys(LBC).forEach(x => delete LBC[x]); FRESH = String(s.id); location.hash = '#/result/' + s.id } catch (e) { toast(t('saveErr') + e.message); location.hash = '#/saetze' }
}

/* ---------- HÖREN (tinglash) — hoeren.js + audio/h/<id>.mp3 ----------
   Har audio: d=1 ⭐ (cheksiz tinglash), d=2 ⭐⭐ (3 marta), d=3 ⭐⭐⭐ (2 marta). Savollar: mc (A/B/C/D) va fill (so'z yozish). */
const HRL = window.HOEREN || [], HRM = Object.fromEntries(HRL.map(h => [h.id, h]));
const HR_PLAYS = { 1: 0, 2: 3, 3: 2 };
const hrOpt = () => LS('mz_hr', { lv: 'a1.1', d: [1, 2, 3], types: ['mc', 'fill'], cnt: 5 });
function hrStats() {   // savol bo'yicha oxirgi natija
  const st = {}; [...mine()].reverse().forEach(a => { if (a.mode != 'hoeren') return; (a.answers || []).forEach(x => { const r = st[x.id] || (st[x.id] = { r: 0, w: 0, last: null }); x.ok ? r.r++ : r.w++; r.last = x.ok }) });
  return st;
}
const hrQid = (h, i) => h.id + 'q' + (i + 1);
function hoerenHome() {
  const o = hrOpt(), st = hrStats();
  const done = h => h.q.every((q, i) => st[hrQid(h, i)]?.last === true), bad = h => h.q.some((q, i) => st[hrQid(h, i)]?.last === false);
  let rr = 0, ww = 0; Object.entries(st).forEach(([k, x]) => { if (HRM[k.split('q')[0]]) { rr += x.r; ww += x.w } }); const acc = rr + ww ? Math.round(100 * rr / (rr + ww)) : 0;
  const mist = HRL.filter(bad), pool = hrPool(o);
  const D = (d, l, s) => `<button type="button" class="qt${o.d.includes(d) ? ' on' : ''}" data-hd="${d}"><b class="hr-stars">${'★'.repeat(d)}<span>${'★'.repeat(3 - d)}</span></b><b>${l}</b><small>${s}</small></button>`;
  const K = (k, ico, l, s) => `<button type="button" class="qt${o.types.includes(k) ? ' on' : ''}" data-hk="${k}"><b>${ico} ${l}</b><small>${s}</small></button>`;
  app.innerHTML = `${sHead('hoeren', 'Hören', t('hrT'), t('hrSub'), `${tile(`${HRL.filter(done).length}<small>/${HRL.length}</small>`, t('pMast2'))}${tile(acc + '%', t('pAcc'))}`)}
  ${mist.length ? `<div class="card sz-mist"><div><b>${t('mistCard')}</b><div class="mute">${t('hrMistN', { n: mist.length })}</div></div><button type="button" id="hrM">${t('start')}</button></div>` : ''}
  <div class="card"><h2>1. ${t('artLv')}</h2><div class="row">${BOOKS.filter(b => !b.soon && HRL.some(h => h.lv == b.id)).map(b => `<button type="button" class="pill${o.lv == b.id ? ' on' : ''}" data-hlv="${b.id}">${b.level}</button>`).join('')}</div>
  <h2>2. ${t('hrDiff')}</h2><div class="qtg hr-diff">${D(1, t('hrD1'), t('hrD1s'))}${D(2, t('hrD2'), t('hrD2s'))}${D(3, t('hrD3'), t('hrD3s'))}</div>
  <h2>3. ${t('szTypes')} <small class="mute">${t('szTypesM')}</small></h2><div class="qtg hr-diff">${K('mc', '🔘', t('hrMc'), t('hrMcS'))}${K('fill', '⌨', t('hrFill'), t('hrFillS'))}</div>
  <h2>4. ${t('hrCnt')}</h2><div class="seg2">${[5, 10, 20, 0].map(v => `<button type="button" class="${o.cnt == v ? 'on' : ''}" data-hc="${v}">${v || t('all')}</button>`).join('')}</div>
  <p class="mute" style="margin:12px 0 0;font-size:.88rem">🎧 ${t('hrPhones')}</p>
  <p class="row go-bar"><span class="mute">${t('hrSel', { n: pool.length })}</span><button type="button" id="hrGo"${pool.length ? '' : ' disabled'}>${t('start')}</button></p></div>`;
  const save = x => { localStorage.setItem('mz_hr', JSON.stringify(x)); hoerenHome() };
  app.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const s = hrOpt();
    if (b.dataset.hlv) { s.lv = b.dataset.hlv; return save(s) }
    if (b.dataset.hd) { const d = +b.dataset.hd, set = new Set(s.d); set.has(d) ? set.delete(d) : set.add(d); s.d = [1, 2, 3].filter(x => set.has(x)); return save(s) }
    if (b.dataset.hk) { const k = b.dataset.hk, set = new Set(s.types); set.has(k) ? set.delete(k) : set.add(k); s.types = ['mc', 'fill'].filter(x => set.has(x)); return save(s) }
    if (b.dataset.hc) { s.cnt = +b.dataset.hc; return save(s) }
  };
  $('#hrGo').onclick = () => hrStart(hrPool(hrOpt()), hrOpt());
  if ($('#hrM')) $('#hrM').onclick = () => hrStart(mist.filter(h => h.q.some(q => hrOpt().types.includes(q.t))), { ...hrOpt(), cnt: 0, mist: true });
}
const hrPool = o => HRL.filter(h => h.lv == o.lv && o.d.includes(h.d) && h.q.some(q => o.types.includes(q.t)));
let HR = null, HRA = null;
function hrStart(list, o) {
  if (!list.length) return; let xs = shuffle(list.slice()); if (o.cnt) xs = xs.slice(0, o.cnt);
  xs.sort((a, b) => a.d - b.d);   // osondan qiyinga
  HR = { o, xs, i: 0, res: [], t0: Date.now() }; app.onclick = null; location.hash = '#/hoeren/play';
}
const hrNorm = s => szNorm(s).replace(/ /g, '');
function hrPlay() {
  if (!HR) return location.hash = '#/hoeren';
  const Z = HR, h = Z.xs[Z.i], L = LANG, max = HR_PLAYS[h.d]; let plays = 0;
  const qs = h.q.map((q, i) => ({ ...q, i })).filter(q => Z.o.types.includes(q.t));
  const ok = Z.res.filter(r => r.ok).length, bad = Z.res.length - ok;
  app.innerHTML = `<div class="sz-top"><span><b>${Z.i + 1} / ${Z.xs.length}</b> · Hören · <span class="hr-stars sm">${'★'.repeat(h.d)}<span>${'★'.repeat(3 - h.d)}</span></span></span><span class="row" style="gap:6px"><span class="chip ok">✓ ${ok}</span><span class="chip bad">✗ ${bad}</span><span class="chip" id="hrTm">0:00</span></span></div>
  <div class="bar"><i style="width:${Z.i / Z.xs.length * 100}%"></i></div>
  <div class="card hr-card"><div class="hr-player"><button type="button" class="hr-play" id="hrPl" aria-label="▶"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>
  <div class="hr-pinfo"><div class="hr-prog"><i id="hrPr"></i></div><small class="mute" id="hrLeft">${max ? t('hrLeft', { n: max }) : t('hrUnl')}</small></div></div>
  <div class="hr-qs">${qs.map((q, j) => q.t == 'mc' ? `<div class="hr-q" data-q="${j}"><div class="hr-qt"><span class="hr-n">${j + 1}</span>${esc(q.q[L] || q.q.uz)}</div><div class="hr-opts">${q.o.map((x, k) => `<button type="button" class="sz-o" data-k="${k}" lang="de"><small>${'ABCD'[k]}</small>${esc(x)}</button>`).join('')}</div></div>`
    : `<div class="hr-q" data-q="${j}"><div class="hr-qt"><span class="hr-n">${j + 1}</span>${t('hrFillQ')}</div><form class="hr-fill" lang="de">${esc(q.s).replace('___', `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('hrFill')}">`)}<button>${t('check')}</button></form></div>`).join('')}</div>
  ${qs.some(q => q.t == 'fill') ? umBar() : ''}
  <div id="hrTx" class="hr-tx" hidden></div>
  <div class="sz-foot"><span class="mute" style="font-size:.85rem">🎧 ${t('hrPhonesS')}</span><span class="row" style="gap:8px"><button type="button" class="alt" id="hrEnd">${t('szFinish')}</button><button type="button" id="hrNext" disabled>${t('next')}</button></span></div></div>`;
  if (HRA) { HRA.pause(); HRA = null }
  const au = HRA = new Audio(`audio/h/${h.id}.mp3?v=1`), pl = $('#hrPl'), pr = $('#hrPr');
  const ui = () => { if (!pl.isConnected) return; pl.classList.toggle('on', !au.paused); pl.innerHTML = au.paused ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>'; const left = max ? max - plays : null;
    $('#hrLeft').textContent = Z.answered ? t('hrUnl') : max ? (left > 0 || !au.paused ? t('hrLeft', { n: Math.max(left, 0) }) : t('hrNoLeft')) : t('hrUnl'); pl.disabled = !Z.answered && max && left <= 0 && au.paused };
  const play = () => { if (!au.paused) { au.pause(); return ui() } if (!Z.answered && max && plays >= max) return; if (au.ended || au.currentTime == 0) { au.currentTime = 0; plays++ } au.play().catch(() => { }); ui() };
  au.ontimeupdate = () => { if (pr.isConnected) pr.style.width = (au.duration ? 100 * au.currentTime / au.duration : 0) + '%' };
  au.onended = () => { au.currentTime = 0; pr.style.width = '0%'; ui() }; au.onpause = ui; au.onplay = ui;
  au.onerror = () => { if ($('#hrLeft')) $('#hrLeft').textContent = t('hrAudioErr') };
  pl.onclick = play; Z.answered = false;
  setTimeout(() => { if (HRA === au && location.hash == '#/hoeren/play') play() }, 350);
  const left = new Set(qs.map((_, j) => j));
  const finish = () => {
    Z.answered = true; ui(); $('#hrNext').disabled = false;
    $('#hrTx').hidden = false; $('#hrTx').innerHTML = `<small class="mute">${t('hrScript')}</small>${h.lines.map(([k, s]) => `<div class="hr-line"><b class="hr-sp ${k}">${k == 'M' ? '👨' : '👩'}</b><span lang="de">${esc(s)}</span></div>`).join('')}<div class="rep-wrap">${repLink(h.id, 'hoeren', { q: h.lines.map(x => x[1]).join(' ').slice(0, 300), a: '' })}</div>`;
    $('#hrNext').focus();
  };
  const record = (q, g, good) => { Z.res.push({ id: hrQid(h, q.i), d: 'h', k: q.t, q: q.t == 'mc' ? (q.q[L] || q.q.uz) : q.s, a: q.t == 'mc' ? q.o[q.a] : q.a[0], g, ok: good }); hap(good ? 'ok' : 'bad') };
  app.querySelectorAll('.hr-q').forEach(box => {
    const j = +box.dataset.q, q = qs[j];
    if (q.t == 'mc') box.querySelectorAll('.sz-o').forEach(b => b.onclick = () => { if (!left.has(j)) return; left.delete(j); const k = +b.dataset.k, good = k == q.a;
      box.querySelectorAll('.sz-o').forEach(x => { x.disabled = true; if (+x.dataset.k == q.a) x.classList.add('right') }); if (!good) b.classList.add('wrong'); record(q, q.o[k], good); if (!left.size) finish() });
    else box.querySelector('form').onsubmit = e => { e.preventDefault(); if (!left.has(j)) return; const inp = box.querySelector('input'), g = inp.value.trim(); if (!g) return; left.delete(j);
      const good = q.a.some(a => hrNorm(a) == hrNorm(g)); inp.disabled = true; box.querySelector('button').disabled = true; inp.classList.add(good ? 'ok-in' : 'bad-in');
      if (!good) box.insertAdjacentHTML('beforeend', `<div class="bad" style="margin-top:6px">✗ ${t('szWrong')} <b lang="de">${esc(q.a[0])}</b></div>`); record(q, g, good); if (!left.size) finish() };
  });
  $('#hrNext').onclick = () => { if (!Z.answered) return; if (HRA) HRA.pause(); Z.i++; if (Z.i >= Z.xs.length) return hrSave(); hrPlay() };
  $('#hrEnd').onclick = () => hrSave();
}
setInterval(() => { const el = document.getElementById('hrTm'); if (el && HR) el.textContent = mmss(Math.round((Date.now() - HR.t0) / 1000)) }, 1000);
async function hrSave() {
  const Z = HR; if (!Z || Z.saving) return; Z.saving = true; if (HRA) { HRA.pause(); HRA = null }
  if (!Z.res.length) { HR = null; return location.hash = '#/hoeren' }
  const ds = [...new Set(Z.res.map(r => HRM[r.id.split('q')[0]].d))].sort();
  const a = { units: `${BMAP[Z.o.lv]?.level || ''} · Hören ${Z.o.mist ? '· ' + t('mistCard') : ds.map(d => '★'.repeat(d)).join(' ')}`, mode: 'hoeren', direction: Z.o.lv, total: Z.res.length, correct: Z.res.filter(r => r.ok).length, answers: Z.res, duration: Math.round((Date.now() - Z.t0) / 1000) };
  HR = null; try { const s = await withBusy(DB.save(a)); Object.keys(LBC).forEach(x => delete LBC[x]); FRESH = String(s.id); location.hash = '#/result/' + s.id } catch (e) { toast(t('saveErr') + e.message); location.hash = '#/hoeren' }
}

const TR = (() => {
  const L = { de: 'Deutsch', uz: "O'zbek", ru: 'Русский', en: 'English' };
  let from = 'de', to = LS('mz_trl', 'uz'), last = '', out = '', info = '', pushed = false, fab, pan, tab = 'tr', aq = '', aout = '';
  const other = () => from == 'de' ? to : from;
  const strip = s => norm(s).replace(/^(der|die|das|ein|eine) /, '');
  function dict(q) {
    q = norm(q); if (!q || q.length > 40) return []; const ol = other(), sc = [];
    for (const w of WORDS) { const src = from == 'de' ? strip(w.de) : norm(w[ol] || ''); let k = -1;
      if (src == q || (from == 'de' && norm(w.de) == q)) k = 0; else if (src.split(/[,;/]\s*/).some(x => x.trim() == q)) k = 1; else if (q.length > 2 && src.startsWith(q)) k = 2; else if (q.length > 3 && src.includes(q)) k = 3;
      if (k >= 0) sc.push([k, w]) }
    return sc.sort((a, b) => a[0] - b[0]).slice(0, 6).map(x => x[1]);
  }
  async function online(q) {
    const go = async u => { const c = new AbortController(), tm = setTimeout(() => c.abort(), 9000); try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw 0; return await r.json() } finally { clearTimeout(tm) } };
    try { const j = await go(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to2()}&dt=t&q=${encodeURIComponent(q)}`); const s = (j[0] || []).map(x => x[0]).join(''); if (s) return s } catch { }
    const j = await go(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${from}|${to2()}`); const s = j?.responseData?.translatedText; if (s && +j.responseStatus == 200) return s; throw 0;
  }
  const to2 = () => from == 'de' ? to : 'de';
  const gUrl = q => `https://translate.google.com/?sl=${from}&tl=${to2()}&text=${encodeURIComponent(q)}&op=translate`;
  const say = (s, l) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.lang = l == 'de' ? 'de-DE' : l == 'ru' ? 'ru-RU' : l == 'en' ? 'en-US' : 'uz-UZ'; speechSynthesis.speak(u) } catch { } };
  function dictHtml(q) {
    const ws = dict(q), ol = other(); if (!q.trim()) return '';
    return `<div class="tr-sec"><small class="mute">📘 ${t('trDict')}</small>${ws.length ? ws.map(w => `<div class="tr-w"><span lang="de"><b>${artHtml(w.de)}</b></span><span>${esc(w[ol] || '')}</span><small class="mute">L${w.u}</small></div>`).join('') : `<div class="mute" style="font-size:.88rem">${t('trNone')}</div>`}</div>`;
  }
  const tabsHtml = () => `<div class="tr-h"><div class="tr-tabs" role="tablist"><button type="button" role="tab" class="${tab == 'tr' ? 'on' : ''}" data-tab="tr" aria-selected="${tab == 'tr'}">🔤 ${t('trT')}</button><button type="button" role="tab" class="${tab == 'art' ? 'on' : ''}" data-tab="art" aria-selected="${tab == 'art'}">🎯 Der·Die·Das</button></div><button type="button" class="tr-x" aria-label="${t('trClose')}">✕</button></div>`;
  function bindHead() {
    pan.querySelector('.tr-x').onclick = () => close();
    pan.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); setTimeout(() => (tab == 'art' ? $('#trA') : $('#trIn'))?.focus({ preventScroll: true }), 30) });
  }
  function drawArt() {
    pan.innerHTML = `${tabsHtml()}<p class="mute" style="margin:0 0 8px;font-size:.88rem">${t('artFindSub')}</p>
    <form id="trAF" class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="trA" value="${esc(aq)}" placeholder="${t('artFindPh')}" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin:0"><button>🔍</button></form>${umBar(true, true)}
    <div id="trAO">${aout}</div>`;
    bindHead(); bindSyn();
    $('#trAF').onsubmit = async e => { e.preventDefault(); aq = $('#trA').value.trim(); if (!aq) return; $('#trAO').innerHTML = `<div class="tr-sec"><div class="ld-bar"><i></i></div></div>`;
      const o = await wordInfo(aq); aout = o && o.art ? infoHtml(o, other()) : `<div class="tr-sec"><p class="mute" style="margin:0">${o ? t('artNotNoun') : t('artNoInfo')}</p></div>`;
      if ($('#trAO')) { $('#trAO').innerHTML = aout; bindSyn() } };
  }
  function bindSyn() { pan.querySelectorAll('[data-syn]').forEach(b => b.onclick = () => { const v = b.dataset.syn; if (tab == 'art') { $('#trA').value = v; $('#trAF').requestSubmit() } else { from = 'de'; last = v; out = ''; info = ''; draw(); run() } }) }
  function draw() {
    if (!pan) return; if (tab == 'art') return drawArt(); const val = $('#trIn')?.value ?? last;
    pan.innerHTML = `${tabsHtml()}
    <div class="tr-dir"><span>${L[from]}</span><button type="button" class="tr-sw" title="${t('trSwap')}" aria-label="${t('trSwap')}">⇄</button><span>${L[from == 'de' ? to : 'de']}</span></div>
    <div class="tr-ol">${['uz', 'ru', 'en'].map(l => `<button type="button" class="pill sm${other() == l ? ' on' : ''}" data-tl="${l}">${l.toUpperCase()}</button>`).join('')}</div>
    <textarea id="trIn" rows="3" maxlength="500" placeholder="${t('trPh')}" lang="${from}">${esc(val)}</textarea>${from == 'de' ? umBar(true, true) : ''}
    <div class="row" style="gap:8px;margin:6px 0 4px"><button type="button" id="trGo">${t('trGo')}</button><button type="button" class="alt" id="trClr">${t('trClear')}</button></div>
    <div id="trOut">${out}</div><div id="trI">${info}</div><div id="trD">${dictHtml(val)}</div>`;
    const inp = $('#trIn'); bindHead(); bindSyn();
    pan.querySelector('.tr-sw').onclick = () => { const o = $('#trOut .tr-res')?.dataset.v; from = from == 'de' ? to : 'de'; if (o) { $('#trIn').value = o } out = ''; info = ''; draw(); $('#trIn').focus() };
    pan.querySelectorAll('[data-tl]').forEach(b => b.onclick = () => { if (from == 'de') to = b.dataset.tl; else { from = b.dataset.tl; to = b.dataset.tl } localStorage.setItem('mz_trl', JSON.stringify(to)); out = ''; draw() });
    inp.oninput = () => { last = inp.value; $('#trD').innerHTML = dictHtml(inp.value) };
    inp.onkeydown = e => { if (e.key == 'Enter' && !e.shiftKey) { e.preventDefault(); run() } };
    $('#trGo').onclick = run; $('#trClr').onclick = () => { last = ''; out = ''; info = ''; draw(); $('#trIn').focus() };
    bindOut();
  }
  function bindOut() {
    const r = $('#trOut .tr-res'); if (!r) return;
    $('#trOut [data-say]')?.addEventListener('click', () => say(r.dataset.v, to2()));
    $('#trOut [data-cp]')?.addEventListener('click', async e => { try { await navigator.clipboard.writeText(r.dataset.v); e.target.textContent = t('trCopied') } catch { } });
  }
  async function run() {
    const q = $('#trIn').value.trim(); last = $('#trIn').value; if (!q) return;
    $('#trOut').innerHTML = `<div class="tr-sec"><div class="ld-bar"><i></i></div></div>`; $('#trGo').disabled = true; info = ''; $('#trI').innerHTML = '';
    const one = s => /^(der |die |das )?[A-Za-zÄÖÜäöüß-]{2,30}$/i.test(String(s).trim()) ? String(s).trim() : null;
    const ask = from == 'de' ? one(q) : null; if (ask) wordInfo(ask).then(o => { if (o && $('#trI') && last == $('#trIn')?.value) { info = infoHtml(o, other()); $('#trI').innerHTML = info; bindSyn() } });
    try { const s = await online(q); out = `<div class="tr-sec"><small class="mute">🌐 ${t('trNet')} · ${L[to2()]}</small><div class="tr-res" data-v="${esc(s)}" lang="${to2()}">${esc(s)}</div><div class="row" style="gap:6px">${to2() == 'de' ? `<button type="button" class="pill sm" data-say>🔊 ${t('trListen')}</button>` : ''}<button type="button" class="pill sm" data-cp>📋 ${t('trCopy')}</button></div></div>` }
    catch { out = `<div class="tr-sec"><p class="bad" style="margin:0 0 8px;font-size:.9rem">${t('trErr')}</p><a class="btn alt" href="${gUrl(q)}" target="_blank" rel="noopener">${t('trOpen')} ↗</a></div>` }
    if ($('#trOut')) { $('#trOut').innerHTML = out; bindOut(); $('#trGo').disabled = false }
    if (from != 'de') { const v = $('#trOut .tr-res')?.dataset.v, w1 = v && one(v); if (w1) { const o = await wordInfo(w1); if (o && $('#trI')) { info = infoHtml(o, from); $('#trI').innerHTML = info; bindSyn() } } }
  }
  function open() { pan.hidden = false; fab.setAttribute('aria-expanded', 'true'); document.body.classList.add('tr-on'); draw(); if (!pushed) { history.pushState({ tr: 1 }, ''); pushed = true } setTimeout(() => $('#trIn')?.focus({ preventScroll: true }), 50) }
  function close(fromPop) { if (!pan || pan.hidden) return; pan.hidden = true; fab.setAttribute('aria-expanded', 'false'); document.body.classList.remove('tr-on'); fab.focus({ preventScroll: true }); if (pushed && !fromPop) { pushed = false; history.back() } pushed = false }
  function init() {
    fab = document.createElement('button'); fab.id = 'trFab'; fab.type = 'button'; fab.setAttribute('aria-controls', 'trPanel'); fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c.6 3.2 2.6 5.8 5.5 7.2M11 5c-.7 3.6-3.1 6.5-6.5 8"/><path d="M12.5 21l4-10 4 10M14 17.5h5"/></svg>`;
    fab.title = fab.ariaLabel = 'Tarjimon · DE ⇄ UZ'; fab.onclick = () => pan.hidden ? open() : close();
    pan = document.createElement('div'); pan.id = 'trPanel'; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Tarjimon'); pan.hidden = true;
    const bg = document.createElement('div'); bg.className = 'tr-bg'; bg.onclick = () => close();
    document.body.append(bg, pan, fab);
    addEventListener('popstate', () => { if (pushed && !pan.hidden) close(true) });
    // telefonda klaviatura ochilganda (input bosilganda) tugma yashirinadi — hech narsaga xalaqit bermasin
    document.addEventListener('focusin', e => { if (e.target.matches('input,textarea,select') && !pan.contains(e.target)) fab.classList.add('away') });
    document.addEventListener('focusout', () => fab.classList.remove('away'));
    // pastga aylantirilganda tugma yashirinadi (kontentni yopmasin), yuqoriga aylantirganda yoki to'xtaganda qaytadi
    let sy = scrollY, st = 0; addEventListener('scroll', () => { const y = scrollY, d = y - sy; sy = y; if (Math.abs(d) < 4) return; fab.classList.toggle('hid', d > 0 && y > 80); clearTimeout(st); st = setTimeout(() => fab.classList.remove('hid'), 1400) }, { passive: true });
  }
  return { init, open, close, redraw: () => { if (pan && !pan.hidden) { fab.title = t('trT'); draw() } } };
})();

/* ---------- xabarlar ---------- */
let MSGT = null;
const avL = n => `<span class="mav" aria-hidden="true">${esc((n || '?')[0].toUpperCase())}</span>`;
const when = d => { const x = new Date(d), n = new Date(); return x.toDateString() == n.toDateString() ? `${p2(x.getHours())}:${p2(x.getMinutes())}` : fmtD(x) };
const cut = (s, n = 70) => { s = String(s || '').replace(/\s+/g, ' '); return s.length > n ? s.slice(0, n) + '…' : s };
async function msgInbox() {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  app.innerHTML = '<p class="mute">…</p>';
  const r = await withBusy(SB.rpc('my_threads')); if (r.error) return app.innerHTML = `<div class="card bad">${esc(errMsg(r.error))}</div>`;
  const xs = r.data || [], sup = xs.find(x => x.kind == 'support'), inb = xs.filter(x => x.kind == 'inbox'), dms = xs.filter(x => x.kind == 'dm');
  const row = (x, href, name) => `<a class="thr${+x.unread ? ' un' : ''}" href="${href}">${avL(x.other || 'A')}<span class="tb"><b>${name}</b><small class="mute">${x.last_mine ? t('msgYou') + ': ' : ''}${esc(cut(x.last_body))}</small></span><span class="tm"><small class="mute">${when(x.last_at)}</small>${+x.unread ? `<span class="nbadge">${x.unread}</span>` : ''}</span></a>`;
  app.innerHTML = `<h1>✉ ${t('msgs')}</h1><p class="mute" style="font-size:.88rem">${t('msgPriv')}</p>
  ${ADMIN ? '' : `<a class="hc thr-sup" href="#/msg/s"><span class="arr" aria-hidden="true">→</span><b>🛟 ${t('msgSupport')}</b><span class="mute">${sup ? esc(cut(sup.last_body, 90)) : t('msgSupportSub')}</span>${+sup?.unread ? `<span class="nbadge" style="position:absolute;top:16px;right:46px">${sup.unread}</span>` : ''}</a>`}
  ${ADMIN ? `<div class="card"><h2>🛟 Yordam so'rovlari</h2>${inb.length ? `<div class="thl">${inb.map(x => row(x, '#/msg/a/' + encodeURIComponent(x.other), nameHtml({ username: x.other, prefix: x.prefix, prefix_color: x.prefix_color }))).join('')}</div>` : `<p class="mute">${t('msgNone')}</p>`}${ALV >= 2 ? '<p style="margin:10px 0 0"><a href="#/admin/msgs">💬 Barcha suhbatlar (nazorat) →</a></p>' : ''}</div>` : ''}
  <div class="card"><h2>${t('msgNew')}</h2><form id="nf" class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="nfU" placeholder="${t('msgTo')}" autocapitalize="off" spellcheck="false" style="margin:0"><button style="white-space:nowrap">${t('msgOpen')}</button></form><p id="nfE" class="bad" style="margin:6px 0 0;min-height:1em;font-size:.9rem"></p></div>
  <div class="card"><h2>💬 ${t('msgs')}</h2>${dms.length ? `<div class="thl">${dms.map(x => row(x, '#/msg/u/' + encodeURIComponent(x.other), x.other ? nameHtml({ username: x.other, prefix: x.prefix, prefix_color: x.prefix_color, role: x.role }) : '—')).join('')}</div>` : `<p class="mute">${t('msgNone')}</p>`}</div>`;
  $('#nf').onsubmit = e => { e.preventDefault(); const u = $('#nfU').value.trim().toLowerCase().replace(/^@/, ''); if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return $('#nfE').textContent = t('badLogin'); if (u == ME) return $('#nfE').textContent = t('e_msg_self'); location.hash = '#/msg/u/' + encodeURIComponent(u) };
}
async function msgThread(kind, other) {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  other = other ? decodeURIComponent(other) : null; const h0 = location.hash;
  const head = kind == 'support' ? `🛟 ${t('msgAdmin')}` : `<a href="#/u/${encodeURIComponent(other)}" style="color:var(--ink)">${esc(other)}</a>${kind == 'inbox' ? ' <span class="tag">yordam</span>' : ''}`;
  app.innerHTML = `<div class="card chat"><div class="ch-h">${avL(kind == 'support' ? 'A' : other)}<h2 style="margin:0">${head}</h2></div><div id="chL" class="ch-l"><p class="mute">…</p></div>
  <form id="chF" class="ch-f"><textarea id="chT" rows="1" maxlength="2000" placeholder="${t('msgPh')}"></textarea><button aria-label="${t('msgSend')}">➤</button></form>
  <p id="chE" class="bad" style="margin:4px 0 0;font-size:.88rem;min-height:1em"></p><p class="mute" style="font-size:.8rem;margin:0">${innerWidth > 760 ? t('msgEnter') + ' · ' : ''}${t('msgPriv')}</p></div>`;
  const L = $('#chL'), ta = $('#chT'); let sig = '';
  if (kind == 'support' && MSGPRE) { ta.value = MSGPRE; MSGPRE = '' }
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 160) + 'px' }; ta.oninput = grow; grow();
  const load = async first => {
    const r = await (first ? withBusy(SB.rpc('get_thread', { p_kind: kind, p_other: other })) : SB.rpc('get_thread', { p_kind: kind, p_other: other }));
    if (location.hash != h0) return; if (r.error) { if (first) L.innerHTML = `<p class="bad">${esc(errMsg(r.error))}</p>`; return }
    const xs = r.data || [], s = xs.map(x => x.id + (x.read_at ? 'r' : '')).join(); if (s == sig) return; sig = s;
    const nearEnd = L.scrollHeight - L.scrollTop - L.clientHeight < 80; let day = '';
    L.innerHTML = xs.length ? xs.map(x => { const d = fmtD(x.created_at), sep = d != day ? `<div class="ch-day"><span>${d}</span></div>` : ''; day = d;
      const who = x.mine ? '' : kind == 'support' ? t('msgAdmin') : esc(x.sender_name);
      return `${sep}<div class="bb${x.mine ? ' me' : ''}"><div class="bt">${esc(x.body)}</div><small>${who ? who + ' · ' : ''}${p2(new Date(x.created_at).getHours())}:${p2(new Date(x.created_at).getMinutes())}${x.mine && kind != 'inbox' ? ` <span title="${x.read_at ? t('msgRead') : ''}">${x.read_at ? '✓✓' : '✓'}</span>` : ''}</small></div>` }).join('') : `<p class="mute ch-empty">${t('msgEmptyThread')}</p>`;
    if (first || nearEnd) L.scrollTop = L.scrollHeight; if (first) pollUnread();
  };
  const send = async () => {
    const b = ta.value.trim(); if (!b) return; const btn = $('#chF button'); btn.disabled = true; $('#chE').textContent = '';
    const r = await SB.rpc('send_message', { p_to: kind == 'support' ? null : other, p_body: b, p_support: kind != 'dm' }); btn.disabled = false;
    if (r.error) return $('#chE').textContent = errMsg(r.error); ta.value = ''; grow(); await load(); L.scrollTop = L.scrollHeight; ta.focus();
  };
  $('#chF').onsubmit = e => { e.preventDefault(); send() };
  ta.onkeydown = e => { if (e.key == 'Enter' && !e.shiftKey && innerWidth > 760) { e.preventDefault(); send() } };
  await load(true); clearInterval(MSGT); MSGT = setInterval(() => { if (location.hash != h0) return clearInterval(MSGT); if (!document.hidden) load() }, 8000);
}

/* ---------- admin: barcha suhbatlar (nazorat) ---------- */
async function adminMsgs(filter) {
  if (ALV < 2) return location.hash = '#/';
  app.innerHTML = '<p class="mute">…</p>';
  const r = await withBusy(SB.rpc('admin_conversations')); if (r.error) return app.innerHTML = `<div class="card bad">${esc(errMsg(r.error))}</div>`;
  const xs = r.data || [];
  app.innerHTML = `<h1>💬 Xabarlar nazorati</h1><p class="mute" style="font-size:.9rem">Saytdagi barcha suhbatlar. Foydalanuvchilarga bu haqida xabarlar sahifasida yozib qo'yilgan.</p>
  <div class="card"><input type="text" id="mq" placeholder="🔎 Login bo'yicha qidirish" value="${esc(filter ? decodeURIComponent(filter) : '')}" style="max-width:320px">
  ${xs.length ? `<div style="overflow-x:auto"><table id="mt"><tr><th>Turi</th><th>Ishtirokchilar</th><th>Xabar</th><th>Oxirgi xabar</th><th>Sana</th></tr>
  ${xs.map(x => `<tr data-n="${esc((x.a_name || '') + ' ' + (x.b_name || ''))}"><td>${x.kind == 'support' ? '<span class="tag">yordam</span>' : 'shaxsiy'}</td><td class="nw"><a href="#/admin/chat/${x.a_id}${x.b_id ? '/' + x.b_id : ''}">${esc(x.a_name || '—')}${x.kind == 'support' ? ' ↔ Admin' : ' ↔ ' + esc(x.b_name || '—')}</a></td><td>${x.n}</td><td class="mute">${esc(cut(x.last_body, 60))}</td><td class="nw">${fmt(x.last_at)}</td></tr>`).join('')}</table></div>` : `<p class="mute">${t('msgNone')}</p>`}</div>`;
  const f = () => { const v = $('#mq').value.trim().toLowerCase(); document.querySelectorAll('#mt tr[data-n]').forEach(r => r.hidden = v && !r.dataset.n.includes(v)) }; $('#mq').oninput = f; f();
}
async function adminChat(a, b) {
  if (ALV < 2) return location.hash = '#/';
  app.innerHTML = '<p class="mute">…</p>';
  const r = await withBusy(SB.rpc('admin_conversation', { p_a: a, p_b: b || null })); if (r.error) return app.innerHTML = `<div class="card bad">${esc(errMsg(r.error))}</div>`;
  const xs = r.data || [], names = [...new Set(xs.map(x => x.sender_name).filter(Boolean))];
  const uA = ADM?.profiles?.find(p => p.id == a)?.username || xs.find(x => x.sender_id == a)?.sender_name || '';
  app.innerHTML = `<div class="card chat"><div class="ch-h"><h2 style="margin:0">${b ? esc(names.join(' ↔ ')) : `🛟 ${esc(uA)} ↔ Admin`}</h2></div>
  <p class="mute" style="font-size:.85rem;margin:0 0 8px">Faqat ko'rish rejimi. Xabarni o'chirish uchun 🗑 tugmasini bosing.${!b && uA ? ` <a href="#/msg/a/${encodeURIComponent(uA)}">Javob yozish →</a>` : ''}</p>
  <div class="ch-l" id="chL" style="max-height:none">${xs.length ? xs.map(x => `<div class="bb${x.sender_id == a ? '' : ' me'}" data-id="${x.id}"><div class="bt">${esc(x.body)}</div><small>${esc(x.sender_name || '—')} · ${fmt(x.created_at)}${x.read_at ? ' · ✓✓' : ''} <button type="button" class="linkish del" data-del="${x.id}" title="O'chirish">🗑</button></small></div>`).join('') : `<p class="mute">${t('msgNone')}</p>`}</div></div>`;
  $('#chL').onclick = async e => { const d = e.target.closest('[data-del]'); if (!d || !(await ask("Bu xabar butunlay o'chirilsinmi?"))) return; const x = await withBusy(SB.rpc('admin_delete_message', { p_id: +d.dataset.del })); if (x.error) return alert(errMsg(x.error)); d.closest('.bb').remove() };
}
/* ---------- DO'STLAR ---------- */
const BOT_URL = (TG_APP || 'https://t.me/diePerspektive_bot/app').replace(/\/[^/]+$/, '');
const FN_URL = n => `${SUPABASE_URL}/functions/v1/${n}`;
const avMini = p => { const u = avatarUrl(p), L = esc((p.username || '?')[0].toUpperCase()); return u ? `<img class="mav" src="${u}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'mav',textContent:'${L}'}))">` : avL(p.username) };
const frBtn = (rel, u) => { const d = `data-u="${esc(u)}"`;
  return rel == 'friend' ? `<button type="button" class="alt sm" data-fr="rm" ${d}>${t('frIs')}</button>`
    : rel == 'out' ? `<button type="button" class="alt sm" data-fr="cancel" ${d}>${t('frSent')}</button>`
    : rel == 'in' ? `<button type="button" class="sm" data-fr="ok" ${d}>${t('frAccept')}</button><button type="button" class="alt sm" data-fr="no" ${d}>${t('frDecline')}</button>`
    : `<button type="button" class="alt sm" data-fr="add" ${d}>${t('frAdd')}</button>` };
// do'stlik tugmalari (hamma sahifada bitta ishlovchi). Muvaffaqiyatli bo'lsa true.
async function frAct(btn) {
  const k = btn.dataset.fr, u = btn.dataset.u;
  if (k == 'rm' && !(await ask(t('frRemoveQ', { u })))) return false;
  if (k == 'cancel' && !(await ask(t('frCancelQ', { u })))) return false;
  btn.disabled = true;
  const r = await SB.rpc(k == 'add' ? 'friend_request' : k == 'ok' ? 'friend_accept' : 'friend_remove', { p_username: u });
  btn.disabled = false; if (r.error) { toast(esc(errMsg(r.error))); return false }
  hap('ok'); if (LBS == 'friends') Object.keys(LBC).forEach(x => delete LBC[x]); pollUnread(); return true;
}
async function friendsPage() {
  if (!SB) return app.innerHTML = `<div class="card">${t('localOnly')}</div>`;
  const h0 = location.hash; let PPL = [], TH = [], q = '', lim = 60;
  app.innerHTML = `${sHead('friends', 'Freunde', t('fr'), t('frSub'))}<label class="sr fr-q">${ic('search')}<input type="text" inputmode="search" id="frQ" placeholder="${t('frSearch')}" aria-label="${t('frSearch')}" autocapitalize="off" spellcheck="false" autocomplete="off"></label>
  <div class="grid2c"><div class="card"><h2>${t('frChats')}</h2><div id="frC"><p class="mute">…</p></div></div><div class="card"><h2>${t('frMine')} <small class="mute" id="frN"></small></h2><div id="frF" class="cmp"><p class="mute">…</p></div></div></div>
  <div class="card"><h2>${t('frAll')}</h2><div id="frL"><p class="mute">…</p></div></div>`;
  const row = x => `<div class="fr-row"><a class="fr-who" href="#/u/${encodeURIComponent(x.username)}">${avMini(x)}<span class="fr-nm"><b>${nameHtml(x)}</b><small class="mute">${ago(x.last_active)}${+x.points ? ` · ⭐ ${fmtN(x.points)}` : ''}</small></span></a><span class="fr-acts">${frBtn(x.rel, x.username)}<a class="btn sm" href="#/msg/u/${encodeURIComponent(x.username)}">${t('frMsg')}</a></span></div>`;
  const draw = () => {
    if (location.hash != h0) return;
    const dms = TH.filter(x => x.kind == 'dm' && x.other).slice(0, 5);
    $('#frC').innerHTML = (dms.length ? `<div class="thl">${dms.map(x => `<a class="thr${+x.unread ? ' un' : ''}" href="#/msg/u/${encodeURIComponent(x.other)}">${avL(x.other)}<span class="tb"><b>${nameHtml({ username: x.other, prefix: x.prefix, prefix_color: x.prefix_color })}</b><small class="mute">${x.last_mine ? t('msgYou') + ': ' : ''}${esc(cut(x.last_body, 50))}</small></span><span class="tm"><small class="mute">${when(x.last_at)}</small>${+x.unread ? `<span class="nbadge">${x.unread}</span>` : ''}</span></a>`).join('')}</div>` : `<p class="mute">${t('frNoChats')}</p>`) + `<p style="margin:8px 0 0"><a href="#/msg">${t('frAllChats')}</a></p>`;
    const inc = PPL.filter(x => x.rel == 'in'), fr = PPL.filter(x => x.rel == 'friend');
    $('#frN').textContent = fr.length;
    $('#frF').innerHTML = (inc.length ? `<p class="mute fr-sub">${t('frReqs')}</p>${inc.map(row).join('')}` : '') + (fr.length ? fr.map(row).join('') : inc.length ? '' : `<p class="mute">${t('frNone')}</p>`);
    const ql = q.trim().toLowerCase().replace(/^@/, ''), all = PPL.filter(x => !ql || x.username.includes(ql)).sort((a, b) => ql ? (b.username.startsWith(ql) - a.username.startsWith(ql)) : 0);
    $('#frL').innerHTML = all.length ? all.slice(0, lim).map(row).join('') + (all.length > lim ? `<p style="text-align:center;margin:10px 0 0"><button type="button" class="alt" id="frMore">${t('frMore')}</button></p>` : '') : `<p class="mute">${t('frNoRes')}</p>`;
    if ($('#frMore')) $('#frMore').onclick = () => { lim += 60; draw() };
  };
  const load = async first => {
    const [pr, th] = await (first ? withBusy(Promise.all([SB.rpc('people', { p_q: '' }), SB.rpc('my_threads')])) : Promise.all([SB.rpc('people', { p_q: '' }), SB.rpc('my_threads')]));
    if (location.hash != h0) return; if (pr.error) return $('#frL').innerHTML = `<p class="bad">${esc(errMsg(pr.error))}</p>`;
    PPL = pr.data || []; TH = th.data || []; draw();
  };
  $('#frQ').oninput = e => { q = e.target.value; lim = 60; draw() };
  app.onclick = async e => { const b = e.target.closest('[data-fr]'); if (b && await frAct(b)) load() };
  await load(true);
}

/* ---------- PAROLNI TIKLASH (bot kodi bilan) ---------- */
function resetPage(u0) {
  crumb(ME ? '#/' : '#/login');
  app.innerHTML = `<div class="card rs-card"><h1>${t('rsTitle')}</h1>${t('rsSteps')}
  <p><a class="btn alt" href="${BOT_URL}?start=parol" target="_blank" rel="noopener">${t('forgotBot')}</a></p>
  <form id="rsF" novalidate><label class="lbl" for="rsU">${t('lblLogin')}</label><input type="text" id="rsU" value="${esc(decodeURIComponent(u0 || ''))}" autocapitalize="off" spellcheck="false" autocomplete="username">
  <label class="lbl" for="rsC">${t('rsCode')}</label><input type="text" id="rsC" placeholder="XXXX-XXXX" autocapitalize="characters" spellcheck="false" autocomplete="one-time-code">
  <label class="lbl" for="rsP">${t('pwNew')} <small class="mute">${t('lblPassHint')}</small></label><input type="password" id="rsP" autocomplete="new-password">
  <label class="lbl" for="rsP2">${t('lblPass2')}</label><input type="password" id="rsP2" autocomplete="new-password">
  <p id="rsE" class="bad" style="min-height:1.2em;margin:6px 0"></p><button class="go">${t('rsBtn')} →</button></form></div>`;
  $('#rsF').onsubmit = async e => {
    e.preventDefault(); const u = $('#rsU').value.trim().toLowerCase(), c = $('#rsC').value.trim(), p = $('#rsP').value, E = $('#rsE');
    if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return E.textContent = t('badLogin'); if (!c) return E.textContent = t('rsBad');
    if (p.length < 6) return E.textContent = t('pwShort'); if (p != $('#rsP2').value) return E.textContent = t('pwMismatch');
    const btn = $('#rsF .go'); btn.disabled = true; E.textContent = '';
    try {
      const r = await withBusy(fetch(FN_URL('tg-site'), { method: 'POST', headers: { 'content-type': 'application/json', apikey: SUPABASE_KEY }, body: JSON.stringify({ action: 'reset', login: u, code: c, password: p }) }));
      const j = await r.json().catch(() => ({})); btn.disabled = false;
      if (!j.ok) return E.textContent = j.error == 'expired' ? t('rsExp') : j.error == 'bad' ? t('rsBad') : t('e_generic') + (j.error || r.status);
      hap('ok'); if (ME) await DB.signOut(); RSDONE = u; location.hash = '#/login';
    } catch (x) { btn.disabled = false; E.textContent = t('e_generic') + x.message }
  };
}

/* ---------- PROFILDA: Telegram'ni ulash ---------- */
async function tgCard(box) {
  if (!box || !SB) return; let poll = null;
  const draw = async () => {
    const r = await SB.rpc('my_tg'); if (!document.contains(box)) return clearInterval(poll); const d = r.data;
    if (r.error) return box.innerHTML = `<p class="bad">${esc(errMsg(r.error))}</p>`;
    if (d) { clearInterval(poll);
      box.innerHTML = `<p style="margin:0 0 10px">${t('tgLinked', { u: d.username ? '@' + esc(d.username) : esc(d.first_name || 'Telegram') })}</p>
      <label class="chk"><input type="checkbox" id="tgN"${d.notify ? ' checked' : ''}> ${t('tgNotif')}</label>
      <p class="row" style="gap:8px;margin:10px 0 0"><a class="btn alt" href="${BOT_URL}" target="_blank" rel="noopener">${t('forgotBot')}</a><button type="button" class="alt" id="tgU">${t('tgUnlink')}</button></p>`;
      $('#tgN').onchange = e => SB.rpc('tg_set_notify', { p_on: e.target.checked });
      $('#tgU').onclick = async () => { if (!(await ask(t('tgUnlinkQ')))) return; await SB.rpc('tg_unlink'); draw() };
    } else {
      box.innerHTML = `<p class="mute" style="margin:0 0 10px">${t('tgCardTxt')}</p><button type="button" id="tgL">${t('tgLinkBtn')}</button><p id="tgW" class="mute" hidden style="margin:8px 0 0">${t('tgWait')}</p>`;
      $('#tgL').onclick = async () => {
        const c = await SB.rpc('tg_link_start'); if (c.error) return toast(esc(errMsg(c.error)));
        const url = `${BOT_URL}?start=link_${c.data}`; if (TG) { try { TG.openTelegramLink(url) } catch { location.href = url } } else open(url, '_blank', 'noopener');
        $('#tgW').hidden = false; let n = 0; clearInterval(poll); poll = setInterval(async () => { if (++n > 60 || !document.contains(box)) return clearInterval(poll); const r = await SB.rpc('my_tg'); if (r.data) draw() }, 3000);
      };
    }
  };
  await draw();
}

/* ---------- IMTIHONGA TAYYORGARLIK (#/exam) ----------
   Ma'lumot: exam.js (window.EXAM): v — variantlar [{n, mix, q: [20 ta savol id], w: yozma vazifa id}], it — savollar, w — yozma vazifalar,
   br — Brief mavzulari, ph — Brief iboralari. 60 daqiqa: 20 ball (test + Lesen) + 20 ball (Schreiben, AI baholaydi).
   Natija: attempts (mode 'exam', direction 'v<n>'), yozma ish: writings (writing_save) + Edge Function ai-check (24 soatda 5 ta). */
const EX = window.EXAM || { min: 60, v: [], it: {}, w: {}, br: [], ph: {} };
const EXV = n => EX.v.find(v => v.n == n);
const exName = n => n > 15 ? 'Mix ' + (n - 15) : 'Variant ' + n;
let EXATT = [], EXR = null, EXTM = null, WRS = null, AIQ = null;
const EXK = () => 'mz_exrun_' + (ME || '');
const exGet = () => { if (!EXR) EXR = LS(EXK(), null); if (EXR && !EXV(EXR.n)) EXR = null; return EXR };
const exPut = () => { try { EXR ? localStorage.setItem(EXK(), JSON.stringify(EXR)) : localStorage.removeItem(EXK()) } catch { } };
const exWords = s => (String(s || '').match(/\p{L}[\p{L}'’-]*/gu) || []).length;
const exR1 = x => Math.round(x * 10) / 10;
const exInstr = { mc: 'Finden Sie die richtige Antwort.', gap: 'Ergänzen Sie den Text. Welches Wort passt?', read: 'Lesen Sie den Text und finden Sie die richtige Antwort.', rf: 'Lesen Sie den Text. Richtig oder falsch?' };
const exKeys = it => it.k == 'gap' ? it.a : it.k == 'read' ? it.q.map(q => q[2]) : it.k == 'rf' ? it.s.map(s => s[1]) : [it.a];
function exScore(it, a) {
  if (it.k == 'mc') return a === it.a ? 1 : 0;
  const ks = exKeys(it); let ok = 0; ks.forEach((c, i) => { if (a && a[i] != null && a[i] !== '' && a[i] === c) ok++ });
  return Math.round(ok / ks.length * 100) / 100;
}
const exDone = (it, a) => it.k == 'mc' ? a != null : Array.isArray(a) && exKeys(it).every((_, i) => a[i] != null && a[i] !== '');
const exPart = (it, a) => it.k != 'mc' && Array.isArray(a) && a.some(x => x != null && x !== '');
const exTest = a => exR1((a.answers || []).reduce((s, x) => s + (+x.sc || 0), 0));
async function exAIq() { if (!SB) return null; const r = await SB.rpc('ai_quota'); AIQ = r.data || null; return AIQ }
async function exWrs(force) { if (!SB) return WRS = WRS || []; if (WRS && !force) return WRS; const r = await SB.rpc('my_writings'); WRS = (r.data || []).map(x => x.my_writings || x); return WRS }
const aiLeft = () => AIQ ? Math.max(0, (AIQ.limit || 5) - (AIQ.used || 0)) : null;
const aiChip = () => AIQ ? `<span class="chip${aiLeft() ? '' : ' bad'}">🤖 ${t('aiLeft', { n: aiLeft(), m: AIQ.limit || 5 })}</span>` : '';
function exExpired() { const R = exGet(); if (R && Date.now() >= R.end) { exFinish(true); return true } return false }

function examRoute(p, q) {
  clearInterval(EXTM);
  if (p != 'run' && exExpired()) return;
  if (p == 'v') return examIntro(+q);
  if (p == 'run') return examRun();
  if (p == 'r') return examResult(q);
  if (p == 'brief') return q ? briefPage(q) : examHome('b');
  if (p == 'my') return examHome('w');
  examHome('v');
}
async function examHome(tab = 'v') {
  if (tab == 'b' && SB && WRS == null) { app.innerHTML = '<p class="mute">…</p>'; await exWrs(true).catch(() => { }); if (location.hash != '#/exam/brief') return }
  const R = exGet(), best = {}, cnt = {};
  EXATT.forEach(a => { const n = +(a.direction || '').slice(1); cnt[n] = (cnt[n] || 0) + 1; const s = exTest(a); if (best[n] == null || s > best[n]) best[n] = s });
  const vs = n => { const v = EXV(n); if (!v) return ''; const b = best[n];
    return `<a class="hc exv${v.mix ? ' mix' : ''}" href="#/exam/v/${n}"><span class="arr" aria-hidden="true">→</span><div class="de">${v.mix ? '🔀 ' : ''}${exName(n)}</div><b>${EX.w[v.w] ? esc(EX.w[v.w].t) : ''}</b>
      ${b == null ? `<small class="mute">${t('gNot')}</small>` : `<div class="bar" style="margin-top:8px"><i style="width:${b / 20 * 100}%"></i></div><small class="${b >= 15 ? 'ok' : 'mute'}">${t('exBest', { s: b, n: cnt[n] })}</small>`}</a>` };
  const tabs = `<div class="row extabs">${[['v', '📝 ' + t('exTabV')], ['b', '✉ Brief'], ['w', '🗂 ' + t('exTabW')]].map(([k, l]) => `<a class="pill${tab == k ? ' on' : ''}" href="#/exam${k == 'v' ? '' : k == 'b' ? '/brief' : '/my'}">${l}</a>`).join('')}</div>`;
  const head = sHead('exam', 'Prüfung', t('exT'), t('exSub'), `<span class="row" id="exQ">${aiChip()}</span>`);
  const run = R ? `<div class="card ex-run"><div><b>⏳ ${t('exRunning', { v: exName(R.n) })}</b><div class="mute">${t('exLeftT', { m: Math.max(0, Math.ceil((R.end - Date.now()) / 60e3)) })}</div></div><a class="btn" href="#/exam/run">${t('exCont')}</a></div>` : '';
  let body = '';
  if (tab == 'v') body = `<div class="card ex-rules"><b>${t('exRulesT')}</b><ul>${['exR1', 'exR2', 'exR3', 'exR4'].map(k => `<li>${t(k)}</li>`).join('')}</ul></div>
    <h2>${t('exBase')}</h2><div class="cards">${EX.v.filter(v => !v.mix).map(v => vs(v.n)).join('')}</div>
    <h2>🔀 ${t('exMix')}</h2><p class="mute" style="margin-top:-6px">${t('exMixSub')}</p><div class="cards">${EX.v.filter(v => v.mix).map(v => vs(v.n)).join('')}</div>`;
  else if (tab == 'b') body = ['f', 'i'].map(k => `<h2>${k == 'f' ? '🎩 ' + t('brF') : '👋 ' + t('brI')}</h2><p class="mute" style="margin-top:-6px">${t(k == 'f' ? 'brFsub' : 'brIsub')}</p>
    <div class="cards">${EX.br.filter(b => b.id[0] == k).map(b => { const ws = (WRS || []).filter(w => w.kind == 'brief' && w.ref == b.id && w.status == 'done'), bs = ws.length ? Math.max(...ws.map(w => +w.score)) : null;
      return `<a class="hc" href="#/exam/brief/${b.id}"><span class="arr" aria-hidden="true">→</span><div class="de" lang="de">${esc(b.t)}</div><b>${esc((b[LANG] || b.uz).split(/[.:]/)[0])}</b>${bs != null ? `<small class="ok">${t('brBest', { s: bs })}</small>` : ''}</a>` }).join('')}</div>`).join('');
  else body = `<div id="wrList"><p class="mute">…</p></div>`;
  app.innerHTML = head + run + tabs + body;
  if (SB) { exAIq().then(() => { const q = $('#exQ'); if (q) q.innerHTML = aiChip() }).catch(() => { }) }
  if (tab == 'w') { await exWrs(true).catch(() => { }); if (location.hash == '#/exam/my') wrList() }
}
function wrList() {
  const box = $('#wrList'); if (!box) return;
  if (!WRS || !WRS.length) { box.innerHTML = `<div class="card mute">${t('wrNone')}</div>`; return }
  box.innerHTML = WRS.map(w => { const v = w.kind == 'exam' ? exName(+(w.ref || '').slice(1)) : 'Brief · ' + esc((EX.br.find(b => b.id == w.ref) || {})[LANG] || w.ref);
    return `<details class="card wr"><summary><span><b>${v}</b> <small class="mute">${fmt(w.created)} · ${t('exWords', { n: w.words })}</small></span>${wrBadge(w)}</summary>
      <p class="mute" lang="de" style="white-space:pre-wrap">${esc(w.topic || '')}</p><div class="wr-body" lang="de">${esc(w.body)}</div>${w.status == 'done' ? aiFeedback(w.result, w.score) : wrCheckBtn(w)}</details>` }).join('');
}
const wrBadge = w => w.status == 'done' ? `<span class="chip ${+w.score >= 14 ? 'ok' : +w.score >= 10 ? '' : 'bad'}">${t('wrScore', { s: +w.score })}</span>` : w.status == 'pending' ? `<span class="chip">⏳ ${t('aiWait')}</span>` : `<span class="chip">${t('wrNotChecked')}</span>`;
const wrCheckBtn = w => `<p class="row" style="gap:8px;margin-bottom:0"><button type="button" data-aichk="${w.id}"${aiLeft() === 0 ? ' disabled' : ''}>🤖 ${t('aiCheck')}</button>${aiChip()}</p><div class="ai-msg" data-aimsg="${w.id}"></div>`;
document.addEventListener('click', e => { const b = e.target.closest?.('[data-aichk]'); if (b) aiRun(+b.dataset.aichk, b) });

/* ---------- AI tekshiruvi ---------- */
const aiErr = (c, q) => c == 'ai_limit' ? t('aiLimit', { t: q?.next_at ? fmt(q.next_at) : '—' }) : t({ ai_cap: 'aiCap', no_key: 'aiNoKey', ai_fail: 'aiFail', too_short: 'aiShort', busy: 'aiBusy' }[c] || 'aiFail');
async function aiRun(id, btn) {
  const msg = document.querySelector(`[data-aimsg="${id}"]`) || $('#aiOut');
  if (btn) btn.disabled = true; if (msg) msg.innerHTML = `<p class="mute">⏳ ${t('aiWait')}</p>`;
  let r; try { r = await SB.functions.invoke('ai-check', { body: { id, lang: LANG } }) } catch (x) { r = { error: x } }
  const d = r?.data || {}; if (r?.error && !d.error) d.error = 'ai_fail';
  await exAIq().catch(() => { });
  if (d.error) { if (msg) msg.innerHTML = `<p class="bad">${aiErr(d.error, AIQ)}</p>`; if (btn) btn.disabled = aiLeft() === 0; return null }
  hap('ok'); const w = (WRS || []).find(x => x.id == id); if (w) Object.assign(w, { status: 'done', score: d.score, result: d.result });
  if (msg) msg.innerHTML = aiFeedback(d.result, d.score); if (btn) btn.closest('p')?.remove();
  const q = $('#exQ'); if (q) q.innerHTML = aiChip();
  if (location.hash.startsWith('#/exam/r/')) exResSum();
  return d;
}
function aiFeedback(r, sc) {
  if (!r) return '';
  const p = r.parts || {}, row = (ico, k, v) => v ? `<tr><td>${ico} ${t(k)}</td><td>${esc(v)}</td></tr>` : '';
  return `<div class="aifb"><div class="aifb-h"><span class="ai-score">${+sc}<small>/20</small></span><div><b>🤖 ${t('aiRes')}</b><p style="margin:4px 0 0">${esc(r.summary)}</p></div></div>
  <div class="tw"><table class="aitbl">${row('🧩', 'aiG', p.grammar)}${row('🏗', 'aiS', p.structure)}${row('📚', 'aiV', p.vocabulary)}${row('🎯', 'aiT', p.task)}</table></div>
  ${r.errors?.length ? `<h3>${t('aiErrs', { n: r.errors.length })}</h3><div class="tw"><table class="aierr"><tr><th>${t('aiWrong')}</th><th>${t('aiRight')}</th><th></th></tr>${r.errors.map(e => `<tr><td lang="de"><s>${esc(e.wrong)}</s></td><td lang="de"><b>${esc(e.right)}</b></td><td class="mute">${esc(e.why)}</td></tr>`).join('')}</table></div>` : `<p class="ok">✅ ${t('aiNoErr')}</p>`}
  ${r.corrected ? `<details class="aicor"><summary>✍ ${t('aiCor')}</summary><div class="wr-body" lang="de">${esc(r.corrected)}</div></details>` : ''}
  ${r.tips?.length ? `<h3>💡 ${t('aiTips')}</h3><ul>${r.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
  <p class="mute" style="font-size:.8rem;margin-bottom:0">${t('aiNote')}</p></div>`;
}

/* ---------- imtihon: boshlash va ishlash ---------- */
function examIntro(n) {
  const v = EXV(n); if (!v) return examHome();
  const R = exGet(), past = EXATT.filter(a => a.direction == 'v' + n);
  app.innerHTML = `<p class="mute" style="margin:0">🎓 ${t('exT')}</p><h1>${v.mix ? '🔀 ' : ''}${exName(n)}</h1>
  <div class="card ex-rules"><b>${t('exRulesT')}</b><ul>${['exR1', 'exR2', 'exR3', 'exR4'].map(k => `<li>${t(k)}</li>`).join('')}</ul>
  <p class="mute" style="margin-bottom:0">✍ Schreiben: <b lang="de">${esc(EX.w[v.w]?.t || '')}</b></p></div>
  ${past.length ? `<div class="card"><h2>${t('exPast')}</h2><div class="tw"><table>${past.slice(0, 5).map(a => `<tr><td>${fmt(a.created)}</td><td><b>${exTest(a)}</b>/20</td><td><a href="#/exam/r/${a.id}">${t('view')}</a></td></tr>`).join('')}</table></div></div>` : ''}
  <p class="row" style="gap:8px">${R && R.n == n ? `<a class="btn" href="#/exam/run">${t('exCont')}</a>` : `<button type="button" id="exGo">▶ ${t('exStart')}</button>`}<a class="btn alt" href="${ME ? '#/exam' : '#/try'}">${t('back')}</a></p>${ME ? '' : `<p class="mute" style="font-size:.9rem">ℹ ${t('gstExam')}</p>`}`;
  if ($('#exGo')) $('#exGo').onclick = async () => {
    if (R && R.n != n && !(await ask(t('exDrop', { v: exName(R.n) })))) return;
    EXR = { n, t0: Date.now(), end: Date.now() + (EX.min || 60) * 60e3, ans: {}, w: '', cur: 0 }; exPut(); location.hash = '#/exam/run';
  };
}
function exTimer() {
  const R = EXR; if (!R) return; const s = Math.max(0, Math.round((R.end - Date.now()) / 1000)), el = $('#exT');
  if (el) { el.textContent = `${Math.floor(s / 60)}:${p2(s % 60)}`; el.classList.toggle('bad', s < 300) }
  if (s <= 0) { clearInterval(EXTM); exFinish(true) }
}
function examRun() {
  const R = exGet(); if (!R) return location.hash = '#/exam';
  if (Date.now() >= R.end) return exFinish(true);
  const v = EXV(R.n), N = v.q.length, cur = Math.min(Math.max(R.cur | 0, 0), N);
  const navB = (i, lbl, on, cls) => `<button type="button" class="exn${i == cur ? ' cur' : ''}${on ? ' on' : ''}${cls || ''}" data-go="${i}">${lbl}</button>`;
  const nav = v.q.map((id, i) => { const it = EX.it[id], a = R.ans[id]; return navB(i, i + 1, exDone(it, a), exPart(it, a) && !exDone(it, a) ? ' half' : '') }).join('') + navB(N, '✍', exWords(R.w) >= 50, exWords(R.w) && exWords(R.w) < 50 ? ' half' : '');
  let main;
  if (cur < N) { const id = v.q[cur], it = EX.it[id];
    main = `<div class="card exq"><div class="exq-h"><b>${t('exQ')} ${cur + 1}</b><span class="chip${exDone(it, R.ans[id]) ? ' ok' : ''}">${exDone(it, R.ans[id]) ? t('exSaved') : t('exNoAns')}</span><small class="mute">${t('exPt1')}</small></div>
      <p class="exq-i" lang="de">${exInstr[it.k]}</p>${exItem(it, R.ans[id], id)}</div>` }
  else { const w = EX.w[v.w] || {};
    main = `<div class="card exq"><div class="exq-h"><b>✍ Schreiben</b><small class="mute">${t('exPt20')}</small></div>
      <div class="ex-task" lang="de"><b>${esc(w.t)}</b><div style="white-space:pre-wrap;margin-top:6px">${esc(w.de)}</div></div>
      ${w[LANG] ? `<details class="mute"><summary>${t('exTr')}</summary><p style="white-space:pre-wrap">${esc(w[LANG])}</p></details>` : ''}
      <textarea id="exW" rows="10" lang="de" spellcheck="false" autocapitalize="sentences" placeholder="${t('exWph')}">${esc(R.w)}</textarea>${umBar(true)}
      <p class="row" style="justify-content:space-between"><span id="exWc"></span><button type="button" id="exFin2">🏁 ${t('exFin')}</button></p></div>` }
  app.innerHTML = `<div class="ex-top"><span><b>${exName(R.n)}</b></span><span class="row" style="gap:8px"><span class="chip ex-time">⏱ <b id="exT">--:--</b></span><button type="button" class="alt sm" id="exFin">🏁 ${t('exFin')}</button></span></div>
  <div class="exnav">${nav}</div>${main}
  <p class="row" style="justify-content:space-between"><button type="button" class="alt" data-go="${cur - 1}"${cur == 0 ? ' disabled' : ''}>← ${t('exPrev')}</button>${cur < N ? `<button type="button" data-go="${cur + 1}">${t('exNext')} →</button>` : ''}</p>`;
  const wc = () => { const n = exWords(R.w), el = $('#exWc'); if (el) el.innerHTML = `<b class="${n >= 50 ? 'ok' : 'bad'}">${t('exWords', { n })}</b> <small class="mute">· ${t('exWmin')}</small>` };
  if (cur == N) { wc(); let tm; $('#exW').oninput = e => { R.w = e.target.value; wc(); clearTimeout(tm); tm = setTimeout(exPut, 400) }; $('#exFin2').onclick = () => exAskFin() }
  app.onclick = e => { const g = e.target.closest('[data-go]'); if (g && !g.disabled) { R.cur = +g.dataset.go; exPut(); examRun(); scrollTo(0, 0); return }
    const o = e.target.closest('[data-mc]'); if (o) { R.ans[o.dataset.id] = +o.dataset.mc; exPut(); examRun(); return }
    const rf = e.target.closest('[data-rf]'); if (rf) { const id = rf.dataset.id, a = R.ans[id] || []; a[+rf.dataset.i] = +rf.dataset.rf; R.ans[id] = a; exPut(); examRun(); return } };
  app.onchange = e => { const s = e.target.closest('select[data-sel]'); if (!s) return; const id = s.dataset.id, a = R.ans[id] || [], it = EX.it[id];
    a[+s.dataset.sel] = s.value === '' ? null : it.k == 'read' ? +s.value : s.value; R.ans[id] = a; exPut(); const y = scrollY; examRun(); scrollTo(0, y) };
  $('#exFin').onclick = () => exAskFin();
  clearInterval(EXTM); exTimer(); EXTM = setInterval(() => { if (!location.hash.startsWith('#/exam/run')) return clearInterval(EXTM); exTimer() }, 1000);
}
const exOpt = (i, txt) => `${String.fromCharCode(97 + i)}) ${txt}`;
function exItem(it, a, id) {
  if (it.k == 'mc') return `<p class="exq-q" lang="de">${esc(it.q).replace(/_{2,}/g, '<span class="gap">___</span>')}</p><div class="exopts">${it.o.map((o, i) => `<button type="button" class="exo${a === i ? ' on' : ''}" data-mc="${i}" data-id="${id}" lang="de"><span class="rad"></span>${esc(exOpt(i, o))}</button>`).join('')}</div>`;
  if (it.k == 'gap') { const bank = it.b.slice().sort((x, y) => x.localeCompare(y, 'de'));
    return `${it.h ? `<h3 lang="de">${esc(it.h)}</h3>` : ''}<div class="exbank">${bank.map(w => `<span class="exw${(a || []).includes(w) ? ' used' : ''}" lang="de">${esc(w)}</span>`).join('')}</div>
      <p class="extext" lang="de">${esc(it.x).replace(/\{(\d+)\}/g, (_, k) => { const i = +k - 1, s = (a || [])[i];
        return `<select data-sel="${i}" data-id="${id}" aria-label="${i + 1}"><option value="">${i + 1}. …</option>${bank.map(w => `<option value="${esc(w)}"${s === w ? ' selected' : ''}>${esc(w)}</option>`).join('')}</select>` })}</p>` }
  if (it.k == 'read') return `${it.h ? `<h3 lang="de">${esc(it.h)}</h3>` : ''}<p class="extext" lang="de">${esc(it.x)}</p>${it.q.map((q, i) => { const s = (a || [])[i];
    return `<div class="exrq" lang="de"><b>${esc(q[0])}</b><select data-sel="${i}" data-id="${id}"><option value="">${t('exPick')}</option>${q[1].map((o, j) => `<option value="${j}"${s === j ? ' selected' : ''}>${esc(exOpt(j, o))}</option>`).join('')}</select></div>` }).join('')}`;
  if (it.k == 'rf') return `${it.h ? `<h3 lang="de">${esc(it.h)}</h3>` : ''}<p class="extext" lang="de">${esc(it.x)}</p><div class="tw"><table class="exrf"><tr><th></th><th>Richtig</th><th>Falsch</th></tr>${it.s.map((s, i) => { const v = (a || [])[i];
    return `<tr><td lang="de">${esc(s[0])}</td>${[1, 0].map(x => `<td><button type="button" class="exo rb${v === x ? ' on' : ''}" data-rf="${x}" data-i="${i}" data-id="${id}" aria-label="${x ? 'Richtig' : 'Falsch'}"><span class="rad"></span></button></td>`).join('')}</tr>` }).join('')}</table></div>`;
  return '';
}
async function exAskFin() {
  const R = EXR, v = EXV(R.n), miss = v.q.filter(id => !exDone(EX.it[id], R.ans[id])).length, wn = exWords(R.w);
  const msg = [t('exFinQ'), miss ? t('exMiss', { n: miss }) : '', wn < 50 ? t('exWlow', { n: wn }) : ''].filter(Boolean).join('\n');
  if (await ask(msg)) exFinish(false);
}
async function exFinish(auto) {
  const R = exGet(); if (!R || R.saving) return; R.saving = true; clearInterval(EXTM);
  const v = EXV(R.n), ans = v.q.map(id => { const it = EX.it[id]; return { id, sc: exScore(it, R.ans[id]), g: R.ans[id] ?? null } });
  const sc = exR1(ans.reduce((s, x) => s + x.sc, 0)), du = Math.round((Math.min(Date.now(), R.end) - R.t0) / 1000);
  const a = { username: ME, units: `🎓 ${exName(R.n)}`, mode: 'exam', direction: 'v' + R.n, total: 20, correct: Math.round(sc), answers: ans, duration: du };
  busy(1, t('exSaving'), true);
  try {
    let row = a;
    if (!ME) { const w = EX.w[v.w] || {}; row = { ...a, id: 'g' + Date.now(), created: new Date().toISOString(), guest: 1, w: R.w, wt: `${w.t}\n${w.de}` }; guestPut('ex', row) }
    else if (SB) { const r = await SB.from('attempts').insert(a).select().single(); if (r.error) throw r.error; row = r.data }
    else { row = { ...a, id: Date.now(), created: new Date().toISOString() } }
    EXATT.unshift(row); LBT = 0;
    let wid = null;
    if (SB && ME && R.w.trim()) { const w = EX.w[v.w] || {}, r = await SB.rpc('writing_save', { p_kind: 'exam', p_ref: 'v' + R.n, p_topic: `${w.t}\n${w.de}`, p_body: R.w, p_attempt: row.id }); if (r.error) throw r.error; wid = r.data; WRS = null }
    EXR = null; exPut(); busy(0);
    if (auto) toast(t('exTimeUp'), 'ok', 5000);
    location.hash = '#/exam/r/' + row.id + (wid ? '/auto' : '');
  } catch (x) { busy(0); R.saving = false; toast(errMsg ? errMsg(x) : String(x?.message || x)) }
}

/* ---------- natija ---------- */
async function examResult(id) {
  const a = EXATT.find(x => x.id == id); if (!a) return examHome();
  const n = +(a.direction || '').slice(1), v = EXV(n); if (!v) return examHome();
  const G = {}; (a.answers || []).forEach(x => G[x.id] = x);
  app.innerHTML = `<p class="mute" style="margin:0">🎓 ${t('exT')} · ${fmt(a.created)}</p><h1>${v.mix ? '🔀 ' : ''}${exName(n)}</h1>
  <div class="card" id="exSum"></div>${exWeak(v, G)}
  <div class="card"><h2>✍ Schreiben</h2><p class="mute" lang="de" style="white-space:pre-wrap">${esc(EX.w[v.w]?.t || '')}</p><div id="exWr"><p class="mute">…</p></div></div>
  <h2>${t('exReview')}</h2>${v.q.map((qid, i) => exRev(EX.it[qid], G[qid], i)).join('')}
  <p class="row" style="gap:8px"><a class="btn" href="#/exam/v/${n}">🔁 ${t('exAgain')}</a><a class="btn alt" href="${ME ? '#/exam' : '#/try'}">${t('exAll')}</a></p>`;
  exResSum();
  if (a.guest) { $('#exWr').innerHTML = (a.w || '').trim() ? `<div class="wr-body" lang="de">${esc(a.w)}</div><p class="mute">${t('exWords', { n: exWords(a.w) })}</p><div class="try-cta card" style="margin:0"><b>🤖 ${t('gstAiT')}</b><p>${t('gstAiSub')}</p><p class="row" style="gap:8px;margin-bottom:0"><a class="btn" href="#/register">${t('regNow')} →</a><a class="btn alt" href="#/login">${t('login')}</a></p></div>` : `<p class="bad">${t('exNoW')}</p>`; return }
  await Promise.all([exWrs(true), exAIq()]).catch(() => { });
  if (!location.hash.startsWith('#/exam/r/' + id)) return;
  const w = (WRS || []).find(x => x.attempt_id == a.id), box = $('#exWr');
  if (!w) box.innerHTML = `<p class="bad">${t('exNoW')}</p>`;
  else { box.innerHTML = `<div class="wr-body" lang="de">${esc(w.body)}</div><p class="mute">${t('exWords', { n: w.words })}</p>` + (w.status == 'done' ? aiFeedback(w.result, w.score) : `<div id="aiOut" data-aimsg="${w.id}"></div>` + wrCheckBtn(w).replace(`<div class="ai-msg" data-aimsg="${w.id}"></div>`, ''));
    if (w.status != 'done' && location.hash.endsWith('/auto') && aiLeft() !== 0) { history.replaceState(null, '', '#/exam/r/' + a.id); aiRun(w.id, $(`[data-aichk="${w.id}"]`)) } }
  exResSum();
}
// grammatikada xato qilingan mavzular → grammatika darsiga havola
function exWeak(v, G) {
  const bad = {}; v.q.forEach(id => { const it = EX.it[id]; if (it && it.k == 'mc' && !(G[id] && +G[id].sc >= 1)) bad[it.u] = (bad[it.u] || 0) + 1 });
  const us = Object.keys(bad).map(Number).sort((a, b) => bad[b] - bad[a] || a - b); if (!us.length) return '';
  const lk = u => { const b = u <= 12 ? 'a1.1' : 'a1.2', l = gLessons(b).find(x => x.u == u); return l ? `<a class="pill" href="#/grammar/${b}/${u}" lang="de">L${u} · ${esc(l.name)}${bad[u] > 1 ? ` <b>×${bad[u]}</b>` : ''}</a>` : '' };
  return `<div class="card"><h2>📌 ${t('exWeak')}</h2><p class="mute" style="margin-top:-6px">${t('exWeakSub')}</p><div class="row exweak">${us.map(lk).join('')}</div></div>`;
}
function exResSum() {
  const id = (location.hash.split('/')[3] || ''), a = EXATT.find(x => x.id == id), box = $('#exSum'); if (!a || !box) return;
  const tp = exTest(a), w = a.guest ? null : (WRS || []).find(x => x.attempt_id == a.id), ws = w && w.status == 'done' ? +w.score : null, tot = exR1(tp + (ws || 0));
  box.innerHTML = `<div class="ex-sum"><div class="ex-big">${ws == null ? tp : tot}<small>/${ws == null ? 20 : 40}</small></div><div>
    <div>📝 ${t('exPartT')}: <b>${tp}</b>/20</div><div>✍ Schreiben: <b>${ws == null ? (w || (a.guest && (a.w || '').trim()) ? t('wrNotChecked') : '0') : ws}</b>${ws == null ? '' : '/20'}</div>
    ${ws != null ? `<div class="mute">${t('exPct', { p: Math.round(tot / 40 * 100) })}</div>` : ''}<div class="mute">⏱ ${dur(a.duration)}</div></div></div>`;
}
function exRev(it, x, i) {
  if (!it) return ''; const g = x ? x.g : null, sc = x ? +x.sc : 0, cls = sc >= 1 ? 'ok' : sc > 0 ? '' : 'bad';
  let body = '';
  if (it.k == 'mc') body = `<p lang="de">${esc(it.q).replace(/_{2,}/g, '<span class="gap">___</span>')}</p><div class="exopts">${it.o.map((o, j) => `<div class="exo rv${j === it.a ? ' good' : ''}${j === g && j !== it.a ? ' wrong' : ''}" lang="de">${esc(exOpt(j, o))}${j === it.a ? ' ✓' : j === g ? ' ✗' : ''}</div>`).join('')}</div>`;
  else if (it.k == 'gap') body = `<p class="extext" lang="de">${esc(it.x).replace(/\{(\d+)\}/g, (_, k) => { const j = +k - 1, u = (g || [])[j], ok = u === it.a[j];
    return `<span class="exfill ${ok ? 'ok' : 'bad'}">${ok ? esc(u) : `${u ? `<s>${esc(u)}</s> ` : ''}${esc(it.a[j])}`}</span>` })}</p>`;
  else if (it.k == 'read') body = `<details><summary class="mute">${t('exText')}</summary><p class="extext" lang="de">${esc(it.x)}</p></details>${it.q.map((q, j) => { const u = (g || [])[j], ok = u === q[2];
    return `<div class="exrq" lang="de"><b>${esc(q[0])}</b><span class="${ok ? 'ok' : 'bad'}">${ok ? '✓ ' + esc(q[1][q[2]]) : `${u != null ? `<s>${esc(q[1][u])}</s> → ` : ''}${esc(q[1][q[2]])}`}</span></div>` }).join('')}`;
  else if (it.k == 'rf') body = `<details><summary class="mute">${t('exText')}</summary><p class="extext" lang="de">${esc(it.x)}</p></details><div class="tw"><table class="exrf">${it.s.map((s, j) => { const u = (g || [])[j], ok = u === s[1];
    return `<tr><td lang="de">${esc(s[0])}</td><td class="${ok ? 'ok' : 'bad'}">${s[1] ? 'Richtig' : 'Falsch'}${ok ? ' ✓' : u == null ? '' : ' ✗'}</td></tr>` }).join('')}</table></div>`;
  return `<div class="card exq rvw"><div class="exq-h"><b>${t('exQ')} ${i + 1}</b><span class="chip ${cls}">${sc}/1</span></div>${body}</div>`;
}

/* ---------- Brief (formal / informal xat) ---------- */
function briefPage(id) {
  const b = EX.br.find(x => x.id == id); if (!b) return examHome('b');
  const k = id[0], key = 'mz_brief_' + (ME || '') + '_' + id, draft = LS(key, '');
  const ph = (EX.ph[k] || []).map(([g, xs]) => `<div class="phg"><b>${esc(t(g) || g)}</b><div class="row">${xs.map(x => `<button type="button" class="pill sm ph" data-ph="${esc(x)}" lang="de">${esc(x)}</button>`).join('')}</div></div>`).join('');
  app.innerHTML = `<p class="mute" style="margin:0">🎓 ${t('exT')} · Brief</p><h1>${k == 'f' ? '🎩 ' + t('brF') : '👋 ' + t('brI')}</h1>
  <div class="card"><div class="ex-task" lang="de"><b>${esc(b.t)}</b><div style="white-space:pre-wrap;margin-top:6px">${esc(b.de)}</div></div><p class="mute" style="white-space:pre-wrap;margin-bottom:0">${esc(b[LANG] || b.uz)}</p></div>
  <div class="card"><textarea id="brW" rows="12" lang="de" spellcheck="false" autocapitalize="sentences" placeholder="${t('exWph')}">${esc(draft)}</textarea>${umBar(true)}
  <p class="row" style="justify-content:space-between"><span id="brWc"></span><button type="button" id="brGo">🤖 ${t('brSend')}</button></p>${aiChip() ? `<p style="margin:0">${aiChip()}</p>` : ''}<div id="aiOut"></div></div>
  <div class="card"><h2>🧰 ${t('phT')}</h2><p class="mute" style="margin-top:-6px">${t('phSub')}</p>${ph}</div>
  <div id="brOld"></div>`;
  const ta = $('#brW'), wc = () => { const n = exWords(ta.value); $('#brWc').innerHTML = `<b class="${n >= 50 ? 'ok' : 'bad'}">${t('exWords', { n })}</b> <small class="mute">· ${t('exWmin')}</small>` };
  let tm; ta.oninput = () => { wc(); clearTimeout(tm); tm = setTimeout(() => { try { localStorage.setItem(key, JSON.stringify(ta.value)) } catch { } }, 400) }; wc();
  app.onclick = e => { const p = e.target.closest('[data-ph]'); if (!p) return; const s = p.dataset.ph, a = ta.selectionStart ?? ta.value.length, z = ta.selectionEnd ?? a;
    const pre = ta.value.slice(0, a), sep = !pre || /[\s\n]$/.test(pre) ? '' : ' '; ta.value = pre + sep + s + ta.value.slice(z); const c = (pre + sep + s).length; ta.focus(); ta.setSelectionRange(c, c); ta.oninput() };
  $('#brGo').onclick = async () => {
    const txt = ta.value.trim(); if (!txt) return ta.focus(); if (!SB) return;
    if (exWords(txt) < 50 && !(await ask(t('exWlow', { n: exWords(txt) })))) return;
    const btn = $('#brGo'); btn.disabled = true;
    const r = await SB.rpc('writing_save', { p_kind: 'brief', p_ref: id, p_topic: b.de, p_body: txt, p_attempt: null });
    if (r.error) { btn.disabled = false; return toast(errMsg ? errMsg(r.error) : r.error.message) }
    WRS = null; $('#aiOut').dataset.aimsg = r.data; await aiRun(r.data, null); btn.disabled = false; brOld(id);
  };
  if (SB) { exAIq().then(() => { }).catch(() => { }); brOld(id) }
}
async function brOld(id) {
  await exWrs(true).catch(() => { }); const box = $('#brOld'); if (!box) return;
  const ws = (WRS || []).filter(w => w.kind == 'brief' && w.ref == id); if (!ws.length) return box.innerHTML = '';
  box.innerHTML = `<h2>${t('brOld')}</h2>` + ws.map(w => `<details class="card wr"><summary><span>${fmt(w.created)} <small class="mute">· ${t('exWords', { n: w.words })}</small></span>${wrBadge(w)}</summary><div class="wr-body" lang="de">${esc(w.body)}</div>${w.status == 'done' ? aiFeedback(w.result, w.score) : wrCheckBtn(w)}</details>`).join('');
}

/* ---------- MEHMON (ro'yxatdan o'tmasdan sinab ko'rish) va birinchi test ----------
   #/try — tanlov, #/try/q — tezkor test (mehmonga 10 ta, yangi foydalanuvchiga 5 ta oson so'z), #/try/r — mehmon natijasi.
   Mehmon demo imtihon ham ishlay oladi (#/exam/v/1). Natijalar localStorage 'mz_guest' da; ro'yxatdan o'tgach/kirgach guestFlush() bazaga yozadi
   va demo imtihon bo'lsa, Schreiben avtomatik AI tekshiruviga yuboriladi. */
const GST = 'mz_guest';
const guestGet = () => { const g = LS(GST, null) || {}; return { q: g.q || [], ex: g.ex || [] } };
function guestPut(k, a) { const g = guestGet(); g[k].push(a); g[k] = g[k].slice(-5); try { localStorage.setItem(GST, JSON.stringify(g)) } catch { } }
async function guestFlush() {
  if (!SB || !ME) return null; const g = guestGet(); if (!g.q.length && !g.ex.length) return null;
  try { localStorage.removeItem(GST) } catch { }
  let go = null;
  for (const a of g.q) { const x = { ...a }; delete x.id; delete x.created; delete x.guest; try { await DB.save(x) } catch { } }
  for (const a of g.ex) {
    const x = { ...a }, w = x.w, wt = x.wt; ['id', 'created', 'guest', 'w', 'wt'].forEach(k => delete x[k]); x.username = ME;
    const r = await SB.from('attempts').insert(x).select().single(); if (r.error) continue; EXATT.unshift(r.data); go = '#/exam/r/' + r.data.id;
    if (w && w.trim()) { const s2 = await SB.rpc('writing_save', { p_kind: 'exam', p_ref: x.direction, p_topic: wt || '', p_body: w, p_attempt: r.data.id }); if (!s2.error) { WRS = null; go += '/auto' } }
  }
  LBT = 0; return go;
}
function quickQuiz(n) {
  const L = LANG, pool = WORDS.filter(w => !w.b && w.u <= 3 && w[L] && w.de.length < 26), bw = bookWords('a1.1');
  const qs = shuffle(pool.slice()).slice(0, n).map(w => ({ id: w.id, dir: 'de-' + L, q: w.de, a: w[L], acc: accepts(w[L], L), emoji: w.e, ...mkOpts(w, [pool, bw, WORDS], 3, L) }));
  QZ = { qs, o: { kind: 'quick', guest: !ME, mode: 'choice', lang: L, dir: 'a', book: 'a1.1', units: new Set([1, 2, 3]) }, i: 0, res: [], done: false };
  location.hash = '#/quiz';
}
function tryPage(p) {
  if (p == 'q') return quickQuiz(ME ? 5 : 10);
  if (p == 'r') {
    const a = guestGet().q.slice(-1)[0]; if (!a) return location.hash = '#/try';
    const wr = a.answers.filter(x => !x.ok), pc = Math.round(a.correct / a.total * 100);
    app.innerHTML = `<h1>${t('result')}: ${a.correct} / ${a.total} (${pc}%)</h1>
    <div class="card try-cta"><h2>${pc >= 70 ? t('tryGood') : t('tryOk')}</h2><p>${t('trySave')}</p><p class="row" style="gap:8px;margin-bottom:0"><a class="btn" href="#/register">${t('regNow')} →</a><a class="btn alt" href="#/login">${t('login')}</a></p></div>
    ${wr.length ? `<div class="card"><h2 class="bad">${t('mistakes')} (${wr.length})</h2><div class="tw"><table>${wr.map(x => { const w = WMAP[x.id] || {}; return `<tr><td>${em(w.e)} <b lang="de">${esc(w.de)}</b></td><td class="bad">${esc(x.g) || '—'}</td><td class="ok">${esc(w[LANG])}</td></tr>` }).join('')}</table></div></div>` : ''}
    <p class="row" style="gap:8px"><a class="btn alt" href="#/try/q">🔁 ${t('tryAgain')}</a><a class="btn alt" href="#/exam/v/1">🎓 ${t('tryExam')}</a></p>`;
    return;
  }
  app.innerHTML = `${sHead('exam', 'Probieren Sie es aus', t('tryT'), t('trySub'))}
  <div class="btg two">${pt('vocab', t('tryQuick'), 'Schnelltest', t('tryQuickSub'), '#/try/q')}${pt('exam', t('tryExam'), 'Probeprüfung', t('tryExamSub'), '#/exam/v/1')}</div>
  <div class="card try-cta"><p style="margin-top:0">${t('trySave')}</p><p class="row" style="gap:8px;margin-bottom:0"><a class="btn" href="#/register">${t('regNow')} →</a><a class="btn alt" href="#/login">${t('login')}</a></p></div>`;
}
const tryBox = () => `<div class="try-b"><small>${t('tryBox')}</small><div><a href="#/try/q">${ic('zap')}${t('tryQuick')}</a><a href="#/exam/v/1">${ic('exam')}${t('tryExam')}</a>${LRN ? `<a href="#/learn">${ic('route')}${t('rmGo')}</a>` : ''}</div></div>`;

/* ---------- admin: o'sish voronkasi va eslatma ---------- */
async function adminGrowth() {
  const box = $('#grow'); if (!box || !SB) return;
  const r = await SB.rpc('admin_funnel', { p_days: 21 }); if (r.error || !r.data) { box.innerHTML = `<p class="bad">${esc(r.error?.message || 'xato')}</p>`; return }
  const f = r.data, pc = n => f.users ? Math.round(n / f.users * 100) + '%' : '—', mx = Math.max(1, ...f.daily.map(d => Math.max(d.reg, d.act)));
  box.innerHTML = `<h2>📈 O'sish</h2><div class="tiles">${tile(f.users, "ro'yxatdan o'tgan")}${tile(f.activated + ' · ' + pc(f.activated), 'kamida 1 test')}${tile(f.returned + ' · ' + pc(f.returned), '2+ kun kelgan')}${tile(f.regular + ' · ' + pc(f.regular), '5+ kun kelgan')}${tile(f.wau, 'oxirgi 7 kunda faol')}</div>
  <div class="gchart" role="img" aria-label="Oxirgi 21 kun">${f.daily.map(d => `<div class="gcol" title="${d.d}: ro'yxat ${d.reg}, birinchi test ${d.first}, faol ${d.act}"><div class="gbars"><i class="gr" style="height:${d.reg / mx * 100}%"></i><i class="ga" style="height:${d.act / mx * 100}%"></i></div><small>${d.d.slice(8)}</small></div>`).join('')}</div>
  <p class="mute" style="font-size:.85rem"><span class="gkey gr"></span> ro'yxatdan o'tgan &nbsp; <span class="gkey ga"></span> test ishlagan (kunlik faol)</p>
  ${ALV >= 3 ? `<p class="row" style="gap:8px;align-items:center;margin-bottom:0"><button type="button" id="nudgeGo">📣 Faol bo'lmaganlarga eslatma</button><span class="mute" style="font-size:.85rem">Telegram ulangan, 3 kundan beri test ishlamaganlarga bot xabari (har kishiga 7 kunda 1 marta). Bot ulanganlar: ${f.tg}</span></p>` : ''}`;
  // «3 ta savol» javoblari: odamlar nima uchun keladi (plan.sql: admin_plan_stats)
  SB.rpc('admin_plan_stats').then(x => { const p = x.data, el = $('#grow'); if (!p?.n || !el) return; const C = (o, m) => Object.entries(o || {}).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<span class="chip2">${m[k] || k}: <b>${n}</b></span>`).join('');
    el.insertAdjacentHTML('beforeend', `<h3 style="margin-bottom:0">Kunlik reja tuzganlar: ${p.n}</h3><div class="chips">${C(p.why, { uni: 'Universitet imtihoni', telc: 'TELC / Goethe', move: 'Germaniyaga borish', self: "O'zi uchun", '-': 'aytmagan' })}</div><div class="chips">${C(p.book, { 'a1.1': 'Menschen A1.1', 'a1.2': 'Menschen A1.2', 'm1.1': 'Momente A1.1', 'm1.2': 'Momente A1.2' })}<span class="chip2">Noldan: <b>${p.zero}</b></span></div><div class="chips">${C(p.goal, { 5: '5 daqiqa', 10: '10 daqiqa', 15: '15+ daqiqa' })}</div>`) });
  if ($('#nudgeGo')) $('#nudgeGo').onclick = async () => {
    const c = await SB.rpc('admin_nudge_inactive', { p_days: 3, p_send: false }); if (c.error) return toast(c.error.message);
    if (!c.data) return toast("Hozir yuboradigan odam yo'q (hammasi faol yoki yaqinda eslatma olgan)", 'ok', 4000);
    if (!(await ask(`${c.data} kishiga eslatma yuboriladi. Yuboraymi?`))) return;
    const s2 = await SB.rpc('admin_nudge_inactive', { p_days: 3, p_send: true }); if (s2.error) return toast(s2.error.message);
    toast(`✅ ${s2.data} kishiga navbatga qo'yildi — bot bir necha soniyada yuboradi`, 'ok', 5000);
  };
}

/* ---------- Yangi yil banneri (o'chirish: NY_BANNER = false) ---------- */
const NY_BANNER = true;
function nyBanner() {
  if (!NY_BANNER) return ''; try { if (localStorage.getItem('mz_ny27')) return '' } catch { }
  return `<section class="pt lb2 ny rv" id="nyb" style="--bc:${PHC.ny}"><span class="pt-ph"><img src="${ph('ny', 1)}" alt="" loading="lazy" decoding="async" width="1260" height="600"></span><h2>${t('nyT').replace(/ \S+$/, x => /[a-zа-я]/i.test(x) ? x : '')} <span class="de" lang="de">Frohes neues Jahr!</span></h2><p>${t('nySub')}</p><a class="cta" href="#/exam">${t('nyGo')}${ic('right')}</a><button type="button" class="x" id="nybX" aria-label="${t('trClose')}">${ic('x')}</button></section>`;
}
document.addEventListener('click', e => { if (e.target.closest?.('#nybX')) { try { localStorage.setItem('mz_ny27', '1') } catch { } $('#nyb')?.remove() } });

function route() {
  const [, r, p, q, q2] = (location.hash || '#/').split('/');
  SRCLOSE?.(); SRCLOSE = null; $('#plBar')?.remove(); if (r != 'grammar' && r != 'learn') PLRUN = null;
  document.body.classList.toggle('focus', r == 'quiz' || r == 'cards' || (r == 'exam' && p == 'run') || (['artikel', 'saetze', 'hoeren'].includes(r) && p == 'play') || (r == 'live' && !!p));   // test paytida qor to'xtaydi, pastki menyu yashirinadi
  document.body.classList.remove('igo'); document.body.classList.toggle('nofab', ['', 'start', 'day', 'app', 'login', 'register', 'reset'].includes(r || '')); app.classList.remove('pg'); void app.offsetWidth; app.classList.add('pg'); app.onclick = null; app.onchange = null; if (r != 'exam') clearInterval(EXTM); clearInterval(MSGT); if (HRA && r != 'hoeren') { HRA.pause(); HRA = null } if (ART && !ART.saving && !(r == 'artikel' && p == 'play')) { clearInterval(ART.tm); document.onkeydown = null; ART = null } closeModal(); if (r != 'start') OB = null; $('#main').className = ME && (['quiz', 'cards', 'result', 'msg', 'try'].includes(r) || p == 'play' || ((r == 'grammar' || r == 'lesen' || r == 'exam') && q)  || (r == 'exam' && p == 'run')) ? '' : 'wide'; nav(); window.scrollTo(0, 0);
  invListen(); if (r == 'reset') { tgBack(); return resetPage(p) } if (!ME && (r == 'try' || (r == 'quiz' && QZ?.o.guest) || (r == 'exam' && ((p == 'v' && q == '1') || p == 'run' || (p == 'r' && String(q).startsWith('g')))))) {
    crumb(r == 'try' ? (p ? '#/try' : '#/login') : r == 'quiz' ? '#/try' : '#/try'); tgBack(); if (r == 'exam') { EXATT = guestGet().ex.slice().reverse(); return examRoute(p, q) } return r == 'try' ? tryPage(p) : quiz() }
  if (!ME && r == 'learn') { crumb(p ? '#/learn' : '#/login'); tgBack(); return learnRoute(p) }
  if (!ME && r == 'app') { crumb('#/login'); tgBack(); return appPage(p) }
  if (!ME) { crumb(null); tgBack(); try { if (r && r != 'login' && r != 'register') sessionStorage.setItem('mz_next', location.hash) } catch { } return authView(r == 'register') }
  setTimeout(() => { roomBar(); tgBack() }, 0);
  const par = { vocab: p ? (q == 'm' ? '#/vocab/' + p : '#/vocab') : '#/', words: '#/vocab/' + (p || S.book), grammar: q ? '#/grammar/' + p : p ? '#/grammar' : '#/',
    lesen: q ? '#/lesen/' + p : p ? '#/lesen' : '#/', live: p ? '#/live' : '#/',
    exam: p ? (p == 'brief' && q ? '#/exam/brief' : '#/exam') : '#/', try: '#/', learn: p ? '#/learn' : '#/', app: '#/', day: '#/', start: '#/', review: '#/', cards: CD?.o.from == 'review' ? '#/review' : CD?.o.from == 'plan' ? '#/' : CD?.o.url || '#/words/' + S.book,
    quiz: QZ?.o.plan ? '#/' : QZ?.o.url ? QZ.o.url : QZ?.o.kind == 'review' ? '#/review' : QZ?.o.kind == 'grammar' ? `#/grammar/${QZ.o.book}/${QZ.o.u}` : QZ?.o.kind == 'lesen' ? `#/lesen/${QZ.o.book}/${QZ.o.u}` : '#/vocab/' + S.book, result: '#/results', results: '#/', mistakes: '#/', me: '#/', u: '#/', msg: p ? '#/msg' : '#/', friends: '#/', artikel: p ? '#/artikel' : '#/', saetze: p ? '#/saetze' : '#/', hoeren: p ? '#/hoeren' : '#/', admin: p == 'user' || p == 'msgs' ? '#/admin' : p == 'chat' ? '#/admin/msgs' : '#/' };
  crumb(par[r] || null, (r == 'learn' && !p) || (r == 'review') || r == 'friends' || (r == 'me' && !p) || r == 'start' || r == 'day' || (r == 'exam' && !p));
  const pickBook = (id, m) => { if (!BMAP[id] || BMAP[id].soon) return false; if (S.book != id) { S.book = id; S.units = new Set([unitsOf(id)[0]]) } S.onlyM = !!m; if (m) S.units = new Set(unitsOf(id)); return true };
  if (r == 'quiz') quiz(); else if (r == 'vocab') { if (p == 'm') location.hash = '#/vocab/' + BOOKS[0].id + '/m'; else if (p && pickBook(p, q == 'm')) setup(); else books() }
  else if (r == 'words') { pickBook(p || S.book) ? words() : books() } else if (r == 'results') results(); else if (r == 'result') result(p); else if (r == 'mistakes') mistakes();
  else if (r == 'lesen') { const ok = p && LBM[p] && !LBM[p].soon && LLS(p).length; if (ok && q) lesenLesson(p, +q); else if (ok) lesenLessons(p); else lesenBooks() }
  else if (r == 'live') (p ? liveRoom(p) : liveHome());
  else if (r == 'artikel') (p == 'play' ? artPlay() : artikelHome());
  else if (r == 'saetze') (p == 'play' ? szPlay() : saetzeHome());
  else if (r == 'learn') learnRoute(p); else if (r == 'start') startPage(); else if (r == 'day') dayPage(); else if (r == 'app') appPage(p); else if (r == 'review') reviewPage(); else if (r == 'cards') cardsPage(); else if (r == 'exam') examRoute(p, q); else if (r == 'try') tryPage(p);
  else if (r == 'hoeren') (p == 'play' ? hrPlay() : hoerenHome());
  else if (r == 'grammar') { const ok = p && BMAP[p] && !BMAP[p].soon && gLessons(p).length; if (ok && q) grammarLesson(p, +q); else if (ok) grammarLessons(p); else grammarBooks() }
  else if (r == 'admin') (p == 'user' ? adminUser(q) : p == 'msgs' ? adminMsgs(q) : p == 'chat' ? adminChat(q, q2) : p == 'reports' ? adminReports(q == 'done') : admin());
  else if (r == 'msg') (p == 's' ? msgThread('support') : p == 'u' && q ? msgThread('dm', q) : p == 'a' && q && ADMIN ? msgThread('inbox', q) : msgInbox()); else if (r == 'u') profile(p); else if (r == 'friends') friendsPage(); else if (r == 'me') profile(ME, p == 'pw'); else home();
}
// orqaga qaytilganda sahifa o'sha joyida ochiladi (masalan, bosh sahifadagi kartochkalar)
const HST = []; let HNOW = location.hash; const HSY = {};
window.addEventListener('hashchange', () => {
  const to = location.hash, back = HST.length && HST[HST.length - 1] == to; HSY[HNOW] = scrollY; if (back) HST.pop(); else { HST.push(HNOW); if (HST.length > 30) HST.shift() } HNOW = to;
  route(); if (back && HSY[to] > 200 && !document.body.classList.contains('focus')) requestAnimationFrame(() => { if (location.hash == to) window.scrollTo(0, HSY[to]) });
});
// window.__bad: biror fayl yuklanmadi, index.html sahifani o'zi qayta ochadi
if (!window.__bad) TR.init(), busy(1), DB.init().then(() => { busy(0); try { const nx = ME && sessionStorage.getItem('mz_next'); if (nx) { sessionStorage.removeItem('mz_next'); history.replaceState(null, '', location.pathname + location.search + nx) } } catch { } route(); NAT?.ready(); pollUnread(); tgRegister() }).catch(e => { busy(0); NAT?.ready(); throw e }).catch(e => e.net && window.dpNet ? dpNet() : app.innerHTML = '<div class="card bad">Xato: ' + esc(e.message) + '</div>');
