/* diePerspektive — KURS (2026-12-26): kunlik dars, boshlash savollari, yo'l xaritasi, dars sahifasi, qidiruv, ilova sahifasi.
   Bu fayl app.js dan OLDIN ulanadi: yuklanish paytida faqat window.* ga tegadi, app.js funksiyalarini esa ishlash paytida chaqiradi.
   Matnlar (3 til) — window.T2, app.js ularni T ga qo'shadi. */
window.T2 = {
  navHome: "Bosh sahifa|Главная|Home", navLearn: "O'rganish|Обучение|Learn", navExam: "Imtihon|Экзамен|Exam", navMe: "Profil|Профиль|Profile", navFind: "Qidirish|Поиск|Search",
  // bo'lim kartochkalari (qisqa)
  tExam: "Imtihon|Экзамен|Exam", tExamS: "{n} variant, yozma ishni AI tekshiradi|{n} вариантов, письмо проверит AI|{n} versions, AI checks your writing",
  tVocabS: "{n} so'z, testlar va kartochkalar|{n} слов, тесты и карточки|{n} words, tests and flashcards",
  tGramS: "{n} mavzu: qoida va mashqlar|{n} тем: правила и упражнения|{n} topics: rules and practice",
  tSzS: "So'z va gaplarni nemischa yozing|Пишите слова и фразы по-немецки|Write words and sentences in German", tHrS: "{n} audio, 3 daraja|{n} аудио, 3 уровня|{n} audios, 3 levels",
  tArt: "Artikllar|Артикли|Articles", tArtS: "Yozish, blits, 3 jon va oddiy|Письмо, блиц, 3 жизни и обычный|Type it, blitz, 3 lives or calm", tArenaS: "Do'stlar bilan jonli bellashuv|Живая битва с друзьями|Live battle with friends",
  tRevS: "Bugun {n} ta so'z kutmoqda|Сегодня ждут: {n} сл.|{n} words waiting today", tRev0: "So'zlar esdan chiqmasin|Чтобы слова не забывались|So words don't fade",
  tFrS: "Bellashing va yozishing|Соревнуйтесь и общайтесь|Compete and chat", tResS: "{n} ta test ishladingiz|Пройдено тестов: {n}|{n} tests taken",
  stBall: "ball|баллов|points", stTest: "test|тестов|tests", stRank: "{n}-o'rin|{n} место|#{n}",
  srPh: "So'z, mavzu yoki bo'lim qidiring|Найдите слово, тему или раздел|Search a word, topic or section",
  srPh2: "Masalan: Haus, uy, oila, Perfekt|Например: Haus, дом, семья, Perfekt|For example: Haus, family, Perfekt",
  srSec: "Bo'limlar|Разделы|Sections", srWords: "So'zlar|Слова|Words", srLes: "Darslar|Уроки|Lessons", srGram: "Grammatika|Грамматика|Grammar", srSent: "Gaplar|Предложения|Sentences",
  srNone: "Hech narsa topilmadi. Boshqacha yozib ko'ring.|Ничего не найдено. Попробуйте иначе.|Nothing found. Try another spelling.", srHot: "Tez o'tish|Быстрый переход|Quick links", srTr: "Tarjimon|Переводчик|Translator", srTrS: "Nemischa ↔ o'zbekcha|Немецкий ↔ русский|German ↔ English",
  // o'rganish banneri va yo'l xaritasi
  rmT: "O'rganish|Обучение|Learn", rmSub: "Berlindan Neuschwanstein qasrigacha 24 bekat. Har birida qoida, so'z va mashq.|От Берлина до замка Neuschwanstein: 24 станции. На каждой правило, слова и практика.|24 stops from Berlin to Neuschwanstein Castle, each with a rule, words and practice.", rmSub2: "A2 yo'li: Bregenzdan Alp tog'lari orqali Sürixgacha 24 bekat. Har birida qoida, so'z va mashq.|Маршрут A2: 24 станции от Брегенца через Альпы до Цюриха. На каждой правило, слова и практика.|The A2 route: 24 stops from Bregenz across the Alps to Zürich, each with a rule, words and practice.",
  rmGo: "Yo'l xaritasi|Карта пути|Open the map", rmDone: "{n} / {m} bekat o'tildi|Пройдено станций: {n} из {m}|{n} of {m} stops done",
  rmStop: "{n}-bekat|Станция {n}|Stop {n}", rmHere: "Siz shu yerdasiz|Вы здесь|You are here", rmPass: "O'tildi|Пройдена|Done", rmStart: "Boshlash|Начать|Start", rmCont: "Davom ettirish|Продолжить|Continue",
  rmAbc: "Alifbo va tovushlar|Алфавит и звуки|Alphabet and sounds", rmAbcS: "30 harf, 12 tovush birikmasi va kichik o'yin|30 букв, 12 сочетаний и мини-игра|30 letters, 12 sound pairs and a mini game", rmDep: "Jo'nash joyi|Отправление|Departure",
  rmWords: "{m} / {n} so'z|{m} / {n} слов|{m} / {n} words", rmGram: "test {p}%|тест {p}%|test {p}%", rmNote: "Hech bir bekat qulflanmagan: istaganingizdan boshlang.|Все станции открыты: начинайте с любой.|Every stop is open: start anywhere.",
  rmLoad: "Yana mashq qiling|Ещё практика|More practice",
  // kunlik dars
  dlK: "Bugungi dars|Урок на сегодня|Today's lesson", dlMin: "{n} daqiqa|{n} минут|{n} min", dlSub: "{c} bekati · {m} qadamdan {n} tasi tayyor|Станция {c} · готово шагов: {n} из {m}|{c} stop · {n} of {m} steps done",
  dlSub0: "{c} bekati · {m} ta qisqa qadam|Станция {c} · {m} коротких шага|{c} stop · {m} short steps", dlGo: "Darsni boshlash|Начать урок|Start the lesson", dlNext: "Davom ettirish|Продолжить|Continue",
  dlDoneK: "Bajarildi|Выполнено|Done", dlDoneT: "Bugungi dars tugadi, barakalla!|Урок на сегодня готов!|Today's lesson is done!", dlDoneS: "Ertaga yangi dars tayyor bo'ladi. Xohlasangiz, yana mashq qiling.|Завтра будет новый урок. Хотите, позанимайтесь ещё.|A new lesson is ready tomorrow. Want a bit more?",
  dlSee: "Bugungi natija|Итоги дня|Today's result", dlNoK: "Boshlash|Начало|Start here", dlNoT: "Nimadan boshlashni aytamiz|Подскажем, с чего начать|We'll show you where to start",
  dlNoS: "3 ta savoldan keyin darsingiz tayyor.|3 вопроса, и ежедневный урок готов.|3 questions, then your lesson is ready.", dlNoGo: "Rejamni tuzish|Составить план|Make my plan", dlSec: "20 soniya|20 секунд|20 seconds",
  pAbc: "Alifbo|Алфавит|Alphabet", pRev: "Takrorlash|Повторение|Review", pVid: "Video dars|Видеоурок|Video", pNew: "Yangi so'zlar|Новые слова|New words", pGram: "Grammatika|Грамматика|Grammar", pSent: "Gaplar|Предложения|Sentences", pHor: "Tinglash|Аудирование|Listening",
  pNW: "{n} ta so'z|{n} слов|{n} words", pNQ: "{n} ta gap|{n} предл.|{n} sentences", pNA: "{n} ta audio|{n} аудио|{n} audios", pNL: "30 harf|30 букв|30 letters", pNV: "3 daqiqa|3 минуты|3 minutes",
  pStep: "{n}-qadam|Шаг {n}|Step {n}", pNextT: "Keyingi qadam|Следующий шаг|Next step", pBarG: "Qoidani o'qing, keyin testni ishlang|Прочитайте правило, затем тест|Read the rule, then take the test", pBarGo: "Testni boshlash|Начать тест|Start the test",
  pBarV: "Videoni ko'ring, keyin davom eting|Посмотрите видео и продолжите|Watch the video, then continue", pBarVGo: "Keyingi qadam|Дальше|Next step", pBarA: "Harflarni tinglang va o'yinni o'ynang|Послушайте буквы и сыграйте|Hear the letters, then play",
  pAllT: "Bugungi dars tugadi!|Урок на сегодня пройден!|Today's lesson is complete!", pAllGo: "Natijani ko'rish|Смотреть итоги|See the result",
  cdNewT: "Yangi so'zlar tanishtirildi|С новыми словами познакомились|You've met the new words", cdNewS: "Endi ularni eslab qolganingizni tekshiramiz: {n} ta savol.|Теперь проверим, что запомнилось: вопросов {n}.|Now let's check what stuck: {n} questions.", cdNewGo: "Tekshirish|Проверить|Check",
  // seriya paneli
  skN: "{n} kun ketma-ket|{n} дн. подряд|{n}-day streak", sk0: "Seriyani bugun boshlang|Начните серию сегодня|Start your streak today", skBest: "Eng uzun: {n} kun|Рекорд: {n} дн.|Best: {n} days", skRule: "Kuniga 5 daqiqa yoki 10 ta javob|5 минут или 10 ответов в день|5 minutes or 10 answers a day",
  skGoal: "Bugun: {n} / {m} javob|Сегодня: {n} / {m} ответов|Today: {n} / {m} answers", skGoalOk: "Bugungi maqsad bajarildi|Цель на сегодня выполнена|Today's goal reached", skEdit: "Rejani o'zgartirish|Изменить план|Edit plan",
  // boshlash savollari
  fqT: "5 ta savoldan boshlaymiz|Начнём с 5 вопросов|Let's start with 5 questions", fqS: "1 daqiqa. Birinchisi oson, keyin sizga moslashadi.|1 минута. Первый лёгкий, дальше вопросы подстроятся под вас.|1 minute. The first is easy, then they adapt to you.", fqU: "Birinchi 5 ta savol|Первые 5 вопросов|First 5 questions", fqK: "Keyingi qadam|Следующий шаг|Next step", fqN: "Endi sizga mos kunlik dars tuzamiz|Теперь составим урок на каждый день|Now let's build your daily lesson", fqGo: "3 ta savol|3 вопроса|3 questions",
  onT: "Rejangizni tuzamiz|Составим ваш план|Let's make your plan", onQ: "{n}-savol, jami 3 ta|Вопрос {n} из 3|Question {n} of 3", onLater: "Keyinroq|Позже|Later", onBack: "Orqaga|Назад|Back",
  onQ1: "Nemis tili sizga nima uchun kerak?|Зачем вам немецкий?|Why are you learning German?", onUni: "Universitet imtihoni|Экзамен в университете|University exam", onUniS: "Yakuniy va oraliq nazorat|Итоговый и промежуточный контроль|Finals and midterms",
  onTelc: "TELC / Goethe sertifikati|Сертификат TELC / Goethe|TELC / Goethe certificate", onTelcS: "Rasmiy imtihonga tayyorgarlik|Подготовка к официальному экзамену|Getting ready for the official exam", onMove: "Germaniyaga borish|Переезд в Германию|Moving to Germany", onMoveS: "O'qish, ish yoki Ausbildung|Учёба, работа или Ausbildung|Study, work or Ausbildung", onSelf: "O'zim uchun|Для себя|For myself", onSelfS: "Qiziqish va sayohat|Интерес и путешествия|Interest and travel",
  onQ2: "Hozir qayerdasiz?|Где вы сейчас?|Where are you now?", onZero: "Noldan boshlayman|Начинаю с нуля|Starting from zero", onZeroS: "Alifbodan birinchi gapgacha|От алфавита до первой фразы|From the alphabet to a first sentence", onA1: "A1.1 darajadaman|Мой уровень A1.1|I'm at A1.1", onA1S: "Darslikning 1–12-darslari|Уроки 1–12 учебника|Lessons 1–12 of the book", onA2: "A1.2 darajadaman|Мой уровень A1.2|I'm at A1.2", onA2S: "Darslikning 13–24-darslari|Уроки 13–24 учебника|Lessons 13–24 of the book",
  onTest: "Bilmayman, tekshirib bering|Не знаю, проверьте меня|Not sure, test me", onB2: "A2 darajadaman|Мой уровень A2|I'm at A2", onB2S: "Menschen A2.1 va A2.2, 1–24-darslar|Menschen A2.1 и A2.2, уроки 1–24|Menschen A2.1 and A2.2, lessons 1–24", onTestS: "18 tagacha savol, 3 daqiqa|До 18 вопросов, 3 минуты|Up to 18 questions, 3 minutes", onBook: "Darslik|Учебник|Textbook",
  onQ2b: "Qaysi Lektiondan boshlaymiz?|С какого урока начнём?|Which lesson do we start from?", onQ2bS: "Hozir guruhda o'tayotgan darsingizni tanlang.|Выберите урок, который проходите сейчас.|Pick the lesson you're on right now.",
  onQ3: "Kuniga qancha vaqt ajratasiz?|Сколько времени в день?|How much time per day?", onM5: "5 daqiqa|5 минут|5 minutes", onM5S: "Band kunlar uchun|Для занятых дней|For busy days", onM10: "10 daqiqa|10 минут|10 minutes", onM10S: "Ko'pchilikka shu mos|Подходит большинству|Right for most people", onM15: "15 daqiqadan ko'p|Больше 15 минут|More than 15 minutes", onM15S: "Tezroq natija uchun|Для быстрого результата|For faster results",
  onRec: "Tavsiya|Советуем|Best pick", onOk: "Rejangiz tayyor!|Ваш план готов!|Your plan is ready!", onOkS: "Har kuni saytni oching va bitta tugmani bosing. Qolganini biz tanlaymiz.|Открывайте сайт каждый день и жмите одну кнопку. Остальное выберем мы.|Open the site every day and press one button. We choose the rest.", onFirst: "Birinchi darsni boshlash|Начать первый урок|Start the first lesson", onSum: "{b} · Lektion {u} dan · kuniga {m} daqiqa|{b} · с Lektion {u} · {m} минут в день|{b} · from Lektion {u} · {m} min a day",
  onTg: "Telegram eslatmasini yoqish|Включить напоминания в Telegram|Turn on Telegram reminders", onSave: "Saqlash|Сохранить|Save",
  plQ: "Savol {n}|Вопрос {n}|Question {n}", plSkip: "Bilmayman|Не знаю|I don't know", plRes: "Sizga Lektion {u} dan boshlash mos keladi|Вам подойдёт начать с Lektion {u}|Lektion {u} is a good place to start", plResS: "{n} ta to'g'ri javob. Istasangiz, boshqa darsni tanlang.|Правильных ответов: {n}. Можно выбрать другой урок.|{n} correct answers. You can pick another lesson.", plNext: "Davom etish|Дальше|Continue",
  // kun yakuni
  dyT: "Bugungi dars tugadi!|Урок на сегодня пройден!|Today's lesson is complete!", dyS: "Ertaga shu yerdan davom etamiz.|Завтра продолжим отсюда.|We'll pick up here tomorrow.", dyAns: "javob|ответов|answers", dyAcc: "to'g'ri|верно|correct", dyNew: "yangi so'z|новых слов|new words", dyPts: "ball|баллов|points", dyTom: "Ertaga|Завтра|Tomorrow", dyTomS: "{r} ta so'zni takrorlash, keyin Lektion {u} davomi|Повторить слов: {r}, затем Lektion {u}|Review {r} words, then Lektion {u}",
  dyTomS0: "Lektion {u} davomi: yangi so'zlar va mashq|Продолжение Lektion {u}: новые слова и практика|More of Lektion {u}: new words and practice",
  dyMore: "Yana mashq qilaman|Хочу ещё|Practise more", dyHome: "Bosh sahifaga|На главную|Home", dyShare: "Do'stlarga ulashish|Поделиться|Share", dyShareT: "Bugungi nemis tili darsim tugadi: {n} ta javob, {s} kun ketma-ket! Sen ham qo'shil:|Сегодняшний урок немецкого готов: {n} ответов, {s} дн. подряд! Присоединяйся:|Today's German lesson is done: {n} answers, a {s}-day streak! Join me:",
  // dars sahifasi
  lsBack: "Yo'l xaritasi|Карта пути|Map", lsGram: "Qoida|Правило|Rule", lsPract: "Mashqlar|Практика|Practice", lsState: "Bu bekat holati|Прогресс станции|This stop's progress", lsW: "So'zlar testi|Тест по словам|Word test", lsS: "Gaplarni yozish|Пишем предложения|Write sentences", lsG: "Grammatika testi|Тест по грамматике|Grammar test", lsC: "Kartochkalar|Карточки|Flashcards", lsA: "der · die · das|der · die · das|der · die · das",
  lsNoG: "Bu darslik uchun grammatika tez orada qo'shiladi.|Грамматика для этого учебника скоро появится.|Grammar for this textbook is coming soon.",
  // ilova sahifasi
  apT: "Telefoningizga o'rnating|Установите на телефон|Install on your phone", apBan: "Telefoningizga o'rnating|Установите на телефон|Get it on your phone", apBanS: "Bir bosishda, to'liq ekranda ochiladi|Одно касание, весь экран|One tap, full screen", apHow: "O'rnatish|Установить|Install",
  apBtn: "Ilovani o'rnatish|Установить приложение|Install the app", apDone: "Ilova o'rnatilgan|Приложение установлено|The app is installed", apDoneS: "Siz hozir ilovaning o'zidasiz.|Вы сейчас в приложении.|You're using the app right now.", apVer: "Versiya {v}|Версия {v}|Version {v}",
  apUpT: "Yangi versiya chiqdi|Вышла новая версия|A new version is out", apUpS: "Yuklab oling va eskisining ustidan o'rnating. Hammasi saqlanib qoladi.|Скачайте и установите поверх старой. Всё сохранится.|Download it and install over the old one. Everything stays.", apUp: "Yangilash|Обновить|Update",
  apAT: "Android ilovasi|Приложение для Android|Android app", apAS: "Bitta kichik fayl, {s}. Yuklab oling, oching, tayyor.|Один маленький файл, {s}. Скачайте, откройте, готово.|One small file, {s}. Download it, open it, done.", apGet: "Yuklab olish|Скачать|Download", apGetN: "Yuklanmoqda. Endi 2‑qadam|Скачивается. Теперь шаг 2|Downloading. Now step 2",
  apA1: "Tugmani bosing. Chrome ogohlantirsa, baribir yuklab oling|Нажмите кнопку. Если Chrome предупредит, всё равно скачайте|Tap the button. If Chrome warns you, download anyway", apA2: "Fayl yuklangach <b>«{o}»</b> ni bosing|Когда файл скачается, нажмите <b>«{o}»</b>|When the file is ready, tap <b>“{o}”</b>", apA2b: "Telefon ruxsat so'rasa: <b>«{s}»</b> → ruxsatni yoqing → orqaga qayting|Если телефон спросит разрешение: <b>«{s}»</b> → включите → вернитесь назад|If the phone asks for permission: <b>“{s}”</b> → turn it on → go back", apA3: "<b>«{i}»</b> ni bosing. Tayyor!|Нажмите <b>«{i}»</b>. Готово!|Tap <b>“{i}”</b>. Done!",
  apSam: "Samsung o'rnatishni to'xtatsa: <b>{p}</b> ni vaqtincha o'chiring, ilovani o'rnating va uni qayta yoqing.|Если Samsung не даёт установить: временно отключите <b>{p}</b>, установите приложение и включите обратно.|If Samsung blocks the install: turn off <b>{p}</b> for a moment, install the app, then turn it back on.",
  apWarn: "Telefon «begona fayl» deb ogohlantirishi mumkin: ilova hali Google Play'da emas. Faylni faqat shu saytdan yuklab oling.|Телефон может предупредить о «неизвестном файле»: приложения пока нет в Google Play. Скачивайте файл только с этого сайта.|Your phone may warn about an “unknown file” because the app isn't on Google Play yet. Only download it from this site.",
  apOr: "Fayl yuklashni xohlamasangiz, Chrome orqali o'rnating:|Не хотите скачивать файл? Установите через Chrome:|Prefer not to download a file? Install with Chrome:", apOrG: "Chrome orqali o'rnatish|Установить через Chrome|Install with Chrome",
  apIT: "iPhone'ga o'rnatish|Установка на iPhone|Install on iPhone", apIS: "{n} marta bosasiz, xolos.|Всего нажатий: {n}.|Just {n} taps.", apTgI: "Safari'da ochish|Открыть в Safari|Open in Safari", apTgIS: "Safari ochiladi va qaysi tugmani bosishni rasmda ko'rsatadi. 4 marta bosasiz, xolos.|Откроется Safari и покажет на картинках, что нажать. Всего 4 нажатия.|Safari opens and shows you what to tap, with pictures. Just 4 taps.",
  apI27: "Pastda, manzilning <b>chap</b> tomonidagi shu belgini bosing|Внизу, <b>слева</b> от адреса, нажмите этот значок|At the bottom, tap this icon to the <b>left</b> of the address", apI26: "Pastda, <b>o'ng</b> burchakdagi uch nuqtani bosing|Внизу <b>справа</b> нажмите три точки|Tap the three dots at the bottom <b>right</b>", apI18: "Pastda, <b>o'rtadagi</b> shu belgini bosing|Внизу <b>по центру</b> нажмите этот значок|Tap this icon at the bottom <b>centre</b>", apIPad: "<b>O'ng yuqoridagi</b> shu belgini bosing|Нажмите этот значок <b>справа вверху</b>|Tap this icon at the <b>top right</b>", apICh: "Manzil qatoridagi shu belgini bosing|Нажмите этот значок в адресной строке|Tap this icon in the address bar",
  apI2: "Menyuda:|В меню:|In the menu:", apI3: "Keyin:|Затем:|Then:", apI3s: "Yo'qmi? «{m}»|Нет? «{m}»|No? “{m}”", apI3d: "Pastga suring|Прокрутите вниз|Scroll down", apI4: "Tepada, o'ngda:|Вверху справа:|At the top right:", apI5: "Tayyor!|Готово!|Done!",
  apPtr: "1. Shu yerni bosing|1. Нажмите сюда|1. Tap here", apLog: "Ilova birinchi ochilganda login va parolingizni bir marta kiritasiz.|При первом запуске один раз введите логин и пароль.|The first time you open the app, sign in once.", apInB: "Bu sahifani Safari'da ochish kerak|Эту страницу нужно открыть в Safari|Open this page in Safari",
  apQr: "Telefoningiz kamerasini shu kodga tuting|Наведите камеру телефона на код|Point your phone camera at the code", apTg: "Telegram ichida ochish|Открыть в Telegram|Open in Telegram", apCopy: "Havolani nusxalash|Скопировать ссылку|Copy the link", apCopied: "Havola nusxalandi|Ссылка скопирована|Link copied",
  // profil havolalari
  meQ: "Tezkor havolalar|Быстрые ссылки|Quick links", meLang: "Til|Язык|Language", meTheme: "Kun / tun|День / ночь|Day / night", meSnow: "Qor|Снег|Snow", meFull: "To'liq ekran|Во весь экран|Full screen", mePlan: "Kunlik reja|План на день|Daily plan",
  noTests0: "Hali test ishlamadingiz. Bugungi darsdan boshlang!|Тестов пока нет. Начните с урока на сегодня!|No tests yet. Start with today's lesson!",
  lgHero: "Nemis tilini yangicha o'rganing|Учите немецкий по-новому|A new way to learn German", lgSub: "Kunlik dars, imtihon variantlari va do'stlar bilan jonli o'yin. Bepul.|Ежедневный урок, варианты экзамена и живая игра с друзьями. Бесплатно.|A daily lesson, exam versions and live games with friends. Free."
};

/* ---------- umumiy yordamchilar ---------- */
// Android ilovasida (WebView) brauzer ovozi, «Ulashish» oynasi va nusxalash yo'q: telefonning o'ziniki ishlatiladi
if (window.DPApp) {
  if (!window.speechSynthesis) {
    window.SpeechSynthesisUtterance = function (x) { this.text = x };
    window.speechSynthesis = { speaking: false, cancel() { DPApp.hush() }, speak(u) { DPApp.speak(String(u.text), u.lang || 'de-DE', u.rate || .95) }, getVoices: () => [] };
  }
  if (!navigator.share) navigator.share = async d => DPApp.share([d.text, d.url].filter(Boolean).join('\n'));
  try { navigator.clipboard.writeText = async s => DPApp.copy(String(s)) } catch { }
}
const KS_TZ = 5 * 3600e3, KS_DAY = 864e5;
const dayStart = () => Date.parse(tashDate() + 'T00:00:00+05:00');
const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } };
// bekatlar: Lektion 1–24 (nemischa yozilishi, vokzal lavhasidek)
const STN = ['', 'Berlin', 'Potsdam', 'Rostock', 'Lübeck', 'Hamburg', 'Bremen', 'Hannover', 'Dortmund', 'Düsseldorf', 'Köln', 'Bonn', 'Koblenz', 'Frankfurt', 'Heidelberg', 'Stuttgart', 'Tübingen', 'Freiburg', 'Ulm', 'Nürnberg', 'Rothenburg', 'Regensburg', 'München', 'Garmisch', 'Neuschwanstein'];
// Menschen A2 yo'li: Avstriya, Lixtenshteyn, Shveytsariya
const STN2 = ['', 'Bregenz', 'Feldkirch', 'Innsbruck', 'Kitzbühel', 'Salzburg', 'Hallstatt', 'Linz', 'Melk', 'Krems', 'Wien', 'Graz', 'Klagenfurt', 'Villach', 'Lienz', 'Vaduz', 'Chur', 'St. Moritz', 'Lugano', 'Zermatt', 'Genf', 'Bern', 'Interlaken', 'Luzern', 'Zürich'];
const stn = (b, u) => (famOf(b) == 'b' ? STN2 : STN)[u] || '';
// kitob oilalari: a — Menschen A1, b — Menschen A2, m — Momente A1. CHAIN: A1.1 tugasa A1.2 davom etadi. A1 (Menschen ham, Momente ham) tugasa, kunlik dars A2 ga o'tadi (planUnits)
const FAMS = { a: ['a1.1', 'a1.2'], b: ['a2.1', 'a2.2'], m: ['m1.1', 'm1.2'] }, famOf = b => b.startsWith('a2') ? 'b' : b[0], CHAIN = b => FAMS[famOf(b)] || FAMS.a;
const lvB = b => 'a' + b.slice(1);   // kitobning darajasi: m1.2 → a1.2 (Gaplar, Hören, Der·Die·Das darajalari)
const bookOfU = (fam, u) => CHAIN(fam)[u > 12 ? 1 : 0];
// dars surati: suratlar Menschen mavzulari bo'yicha tanlangan, Momente darsiga mavzusi mos kelgani olinadi (MOMENTE_MAP)
const lnPh = (b, u) => famOf(b) == 'b' ? 'k' + u : 'l' + (window.MOMENTE_MAP?.[b]?.[u]?.[0]?.[1] || u);
const lnUrl = (b, u) => '#/learn/' + (famOf(b) == 'a' ? '' : famOf(b)) + u;
// lug'ati yo'q, lekin grammatikasi bor dars ham kiradi (Momente Lektion 20)
const chainUnits = fam => CHAIN(fam).filter(b => BMAP[b] && !BMAP[b].soon).flatMap(b => [...new Set([...unitsOf(b), ...(window.GRAMMAR?.[b] || []).map(l => l.u)])].sort((x, y) => x - y).map(u => ({ b, u })));

// kunlik dars yo'li: tanlangan darsdan kitob oxirigacha, keyin A2
const planUnits = P => { const xs = chainUnits(P.book).filter(x => x.u >= (P.u || 1)); return famOf(P.book) == 'b' ? xs : xs.concat(chainUnits('b')) };

/* ---------- 0 DAN O'RGANISH ma'lumoti (learn.js) ---------- */
const LRN = window.LEARN || null, LRNB = 'a1.1';
const lnWords = (b, u) => bookWords(b).filter(w => w.u == u);
const lnG = (b, u) => (window.GRAMMAR?.[b] || []).find(l => l.u == u);
const lnKey = () => 'mz_lv_' + (ME || 'guest');
const lnSeen = () => LS(lnKey(), {});
// bekat holati: l — to'g'ri topilgan so'zlar, g — grammatika testining eng yaxshi natijasi
function stOf(b, u, st) {
  const ws = lnWords(b, u), s = st || stats(); let l = 0, seen = 0;
  for (const w of ws) { const r = s[w.id]; if (r) { seen++; if (r.r > 0 && r.r >= r.w) l++ } }
  const hasG = !!lnG(b, u), g = hasG ? gBestOf(mine(), b, u) : null, n = ws.length, gk = hasG ? Math.min(1, (g || 0) / 80) : 0;
  const pc = Math.round(100 * (n ? hasG ? .6 * l / n + .4 * gk : l / n : gk)), done = (n > 0 || hasG) && l >= n * .85 && (!hasG || (g || 0) >= 80);
  return { n, l, seen, g, hasG, pc: done ? 100 : Math.min(pc, 99), done };
}

/* ---------- KUNLIK REJA ----------
   profiles.plan (jsonb, plan.sql): { why, book, u, zero, goal: 5|10|15 (daqiqa), abc: 'YYYY-MM-DD', at }.
   Dars foydalanuvchining testlaridan hisoblanadi: "bugungacha" va "bugun" ishlangan savollar solishtiriladi,
   shuning uchun telefon va kompyuterda bir xil ko'rinadi. Hech narsa alohida saqlanmaydi. */
const planKey = () => 'mz_plan_' + ME;
const planGet = () => { const p = PROF?.plan || LS(planKey(), null); return p && p.book && BMAP[p.book] ? p : null };
async function planSet(p) {
  p = { ...p, at: p.at || Date.now() }; jset(planKey(), p); if (PROF) PROF.plan = p; PLC = null;
  if (SB) { try { await SB.rpc('set_my_plan', { p }) } catch { } } return p;
}
const PSZ = { 5: { rev: 8, nw: 5, sent: 3, hor: 2 }, 10: { rev: 10, nw: 8, sent: 4, hor: 4 }, 15: { rev: 15, nw: 12, sent: 6, hor: 6 } };   // sent: har gap 3 bosqichda yoziladi
const numIds = xs => { const s = new Set(); xs.forEach(a => (a.answers || []).forEach(x => { if (typeof x.id == 'number' && WMAP[x.id]) s.add(x.id) })); return s };
const skipKey = () => 'mz_skip_' + ME;
const skipGet = () => { const s = LS(skipKey(), {}); return s.d == tashDate() ? s : { d: tashDate() } };
const planSkip = k => { const s = skipGet(); s[k] = 1; jset(skipKey(), s); PLC = null };
let PLC = null;
const todayAtt = () => { const t0 = dayStart(); return [...ATT, ...EXATT].filter(a => +new Date(a.created) >= t0) };
const todayAns = () => todayAtt().reduce((n, a) => n + (a.mode == 'live' ? (a.answers || []).length : a.total || 0), 0);
function planToday() {
  const P = planGet(); if (!P) return null;
  const t0 = dayStart(), att = mine(), vs = lnSeen(), sk = skipGet(), key = [ME, P.at, P.book, P.u, P.goal, P.abc, t0, att.length, att[0]?.id, JSON.stringify(vs), JSON.stringify(sk), LANG].join('|');
  if (PLC && PLC.key == key) return PLC.v;
  const old = att.filter(a => +new Date(a.created) < t0), now = att.filter(a => +new Date(a.created) >= t0), Z = PSZ[P.goal] || PSZ[10];
  const seen0 = numIds(old), seen1 = numIds(now), units = planUnits(P), par = Math.floor((t0 + KS_TZ) / KS_DAY) % 2;
  // yangi so'zlar: hali ko'rilmagan so'zi bor birinchi dars
  const cur = units.find(x => lnWords(x.b, x.u).some(w => !seen0.has(w.id))) || units[units.length - 1] || { b: P.book, u: P.u || 1 };
  const fresh = lnWords(cur.b, cur.u).filter(w => !seen0.has(w.id)), nw = fresh.length - Z.nw < 3 ? fresh : fresh.slice(0, Z.nw);
  // takrorlash: muddati bugun tugaguncha keladigan so'zlar
  const due = srsDueOf(srsCalc(old), t0 + KS_DAY - 1).slice(0, Z.rev);
  // grammatika: shu darsgacha testi hali 80% bo'lmagan birinchi mavzu
  const g = units.slice(0, units.indexOf(cur) + 1).find(x => lnG(x.b, x.u) && (gBestOf(old, x.b, x.u) ?? 0) < 80);
  const steps = [], isIn = (ids, k = .8) => ids.length && ids.filter(i => seen1.has(i)).length >= Math.ceil(ids.length * k);
  if (P.zero && LRN && (!P.abc || P.abc == tashDate())) steps.push({ k: 'abc', ic: 'art', t: t('pAbc'), s: t('pNL'), q: 0, ok: P.abc == tashDate() || !!sk.abc });
  if (due.length >= 3) steps.push({ k: 'rev', ic: 'review', t: t('pRev'), s: t('pNW', { n: due.length }), q: due.length, ids: due, ok: isIn(due) });
  const firstDay = !lnWords(cur.b, cur.u).some(w => seen0.has(w.id));
  if (cur.b == LRNB && LRN && firstDay && P.goal > 5 && steps.length < 2) steps.push({ k: 'vid', ic: 'video', t: t('pVid'), s: t('pNV'), q: 0, ok: (vs[cur.u] || 0) >= .8 || !!sk.vid });
  if (nw.length) steps.push({ k: 'new', ic: 'words', t: t('pNew'), s: t('pNW', { n: nw.length }), q: nw.length * 2, ids: nw.map(w => w.id), ok: isIn(nw.map(w => w.id)) });
  if (g && (P.goal > 5 || par == 0 || !steps.length)) steps.push({ k: 'gram', ic: 'gram', t: t('pGram'), s: lx(lnG(g.b, g.u).points[0]?.t).replace(/<[^>]+>/g, ''), q: 10, b: g.b, u: g.u, ok: now.some(a => a.mode == 'grammar' && a.direction == g.b && (a.units || '').endsWith('L' + g.u)) });
  const wantP = steps.length < (P.goal > 5 ? 4 : 3) || steps.length < 2;
  if (wantP) {
    const lv = lvB(cur.b), hor = HRL.filter(h => h.lv == lv && h.d <= ((cur.u - 1) % 12 < 4 ? 1 : (cur.u - 1) % 12 < 8 ? 2 : 3)), sen = szPick(cur.b, [cur.u]);
    const useH = P.goal > 5 && par == 1 && hor.length;
    if (useH) steps.push({ k: 'hor', ic: 'listen', t: t('pHor'), s: t('pNA', { n: Math.min(Z.hor, hor.length) }), q: Z.hor * ((cur.u - 1) % 12 < 4 ? 1 : 2), lv, ok: now.some(a => a.mode == 'hoeren') });
    else if (sen.length && (P.goal > 5 || !g || par == 1)) steps.push({ k: 'sent', ic: 'sent', t: t('pSent'), s: t('pNQ', { n: Math.min(Z.sent, sen.length) }), q: Math.min(Z.sent, sen.length), ok: now.some(a => a.mode == 'saetze') });
  }
  const left = steps.filter(s => !s.ok), v = { P, b: cur.b, u: cur.u, nw, steps, n: steps.length - left.length, m: steps.length, next: left[0] || null, all: !left.length, goal: Math.max(10, steps.reduce((n, s) => n + s.q, 0)) };
  PLC = { key, v }; return v;
}
// qadamni ishga tushirish
function planGo(k) {
  const D = planToday(); if (!D) return location.hash = '#/start'; const s = k ? D.steps.find(x => x.k == k) : D.next; if (!s) return location.hash = '#/day';
  const L = LANG, Z = PSZ[D.P.goal] || PSZ[10]; S.lang = LANG;
  if (s.k == 'abc') return location.hash = '#/learn/0';
  if (s.k == 'vid') { PLRUN = 'vid'; return location.hash = lnUrl(D.b, D.u) }
  if (s.k == 'gram') { PLRUN = 'gram'; return location.hash = `#/grammar/${s.b}/${s.u}` }
  if (s.k == 'rev') return planQuiz(s.ids.map(i => WMAP[i]), i => i % 2 ? L + '-de' : 'de-' + L, 'review');
  if (s.k == 'new') return startCards(D.nw, { from: 'plan', lang: L, keep: 1 });
  if (s.k == 'sent') return tyStart(tyQueue(szPick(D.b, [D.u]), Z.sent), { r: 3, lv: lvB(D.b), les: D.u, url: '#/' });
  if (s.k == 'hor') { const st = hrStats(), dn = h => h.q.every((q, i) => st[hrQid(h, i)]?.last === true), mx = (D.u - 1) % 12 < 4 ? 1 : (D.u - 1) % 12 < 8 ? 2 : 3, pool = HRL.filter(h => h.lv == s.lv && h.d <= mx), nd = pool.filter(h => !dn(h)); return hrStart((nd.length ? nd : pool), { lv: s.lv, d: [1, 2, 3], types: ['mc', 'fill'], cnt: Z.hor }) }
}
let PLRUN = null;   // qaysi qadam sahifasi ochiq (grammatika / video) — pastdagi yordamchi panel uchun
function planQuiz(ws, dirOf, kind) {   // so'zlar testi (tanlash, 4 ta variant)
  const L = LANG, mk = (w, d) => { const [f, to] = d.split('-'), a = w[to]; return { id: w.id, dir: d, q: w[f], a, acc: accepts(a, to), emoji: w.e, ...mkOpts(w, [bookWords(bookOf(w)), WORDS], 3, to) } };
  const qs = kind == 'new' ? [...shuffle(ws.slice()).map(w => mk(w, 'de-' + L)), ...shuffle(ws.slice()).map(w => mk(w, L + '-de'))] : shuffle(ws.slice()).map((w, i) => mk(w, dirOf(i)));
  const b = bookOf(ws[0]); QZ = { qs, o: { kind: kind == 'review' ? 'review' : 'plan', mode: 'choice', lang: L, dir: 'mix', book: b, units: new Set(ws.map(w => w.u)), plan: 1 }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-go]'); if (b) { e.preventDefault(); hap('tap'); planGo(b.dataset.go || '') } });
// test natijasi sahifasida: keyingi qadam
function planNextHtml() {
  const D = planToday(); if (!D) return ME ? `<section class="nx fst"><span class="nx-i">${ic('route')}</span><div><small>${t('fqK')}</small><b>${t('fqN')}</b></div><a class="cta" href="#/start">${t('fqGo')}${ic('right')}</a></section>` : '';
  if (D.all) return `<section class="nx all"><span class="nx-i">${ic('check')}</span><div><small>${t('dlK')}</small><b>${t('pAllT')}</b></div><a class="cta" href="#/day">${t('pAllGo')}${ic('right')}</a></section>`;
  if (!D.n && !todayAtt().length) return '';
  return `<section class="nx"><span class="nx-i">${ic(D.next.ic)}</span><div><small>${t('dlK')} · ${D.n} / ${D.m}</small><b>${D.next.t}</b></div><button type="button" class="cta" data-go="">${t('pNextT')}${ic('right')}</button></section>`;
}
// grammatika va video sahifasida pastda turadigan panel
function planBar() {
  $('#plBar')?.remove(); const D = ME && PLRUN ? planToday() : null, [, r, p, q] = location.hash.split('/'); if (!D) return;
  const s = D.steps.find(x => x.k == PLRUN); if (!s || s.ok) return;
  const here = (PLRUN == 'gram' && r == 'grammar' && p == s.b && +q == s.u) || (PLRUN == 'vid' && r == 'learn' && '#/learn/' + p == lnUrl(D.b, D.u)); if (!here) return;
  const n = D.steps.indexOf(s) + 1, el = document.createElement('div'); el.id = 'plBar';
  el.innerHTML = `<div><small>${t('pStep', { n })} / ${D.m}</small><b>${t(PLRUN == 'gram' ? 'pBarG' : 'pBarV')}</b></div><button type="button" class="cta">${t(PLRUN == 'gram' ? 'pBarGo' : 'pBarVGo')}${ic('right')}</button>`;
  el.querySelector('button').onclick = () => { const k = PLRUN; PLRUN = null; el.remove(); if (k == 'gram') startGrammarTest(s.b, lnG(s.b, s.u)); else { planSkip('vid'); planGo('') } };
  document.body.appendChild(el);
}

/* ---------- bosh sahifa: bugungi dars + seriya ---------- */
const stepsHtml = D => `<ol class="td-l">${D.steps.map(s => `<li class="${s.ok ? 'ok' : s == D.next ? 'now' : ''}${s.s.length > 13 ? ' lg' : ''}"><button type="button" data-go="${s.k}"><i>${ic(s.ok ? 'check' : s.ic)}</i><b>${s.t}</b><small>${esc(s.s)}</small></button></li>`).join('')}</ol>`;
function dayCard() {
  const D = planToday(); let h;
  if (!D) h = `<p class="td-k">${ic('route')}${t('dlNoK')} <span>· ${t('dlSec')}</span></p><h2>${t('dlNoT')}</h2><p class="td-s">${t('dlNoS')}</p><p class="td-b"><a class="cta pulse" href="#/start">${t('dlNoGo')}${ic('right')}</a></p>`;
  else if (D.all) h = `<p class="td-k ok">${ic('ok')}${t('dlDoneK')}</p><h2>${t('dlDoneT')}</h2><p class="td-s">${t('dlDoneS')}</p>${stepsHtml(D)}<p class="td-b"><a class="cta" href="#/day">${t('dlSee')}${ic('right')}</a><button type="button" class="ghost" data-more>${t('dyMore')}</button></p>`;
  else h = `<p class="td-k">${ic('train')}${t('dlK')} <span>· ${t('dlMin', { n: D.P.goal == 15 ? '15+' : D.P.goal })}</span></p><h2><span lang="de">Lektion ${D.u}</span> · ${esc(title(D.u, D.b))}</h2><p class="td-s">${t(D.n ? 'dlSub' : 'dlSub0', { c: stn(D.b, D.u) || '', n: D.n, m: D.m })}</p>${stepsHtml(D)}<p class="td-b"><button type="button" class="cta pulse" data-go="">${t(D.n ? 'dlNext' : 'dlGo')}${ic('right')}</button></p>`;
  return `<section class="td" id="dayCard"><div class="td-m">${h}</div>${streakHtml()}</section>`;
}
function streakHtml() {
  const a = ACTV || { streak: 0, best: 0, week: [0, 0, 0, 0, 0, 0, 0], today_sec: 0 }, wd = wdn(), D = planToday(), n = todayAns(), m = D ? D.goal : 10, ok = n >= m || !!D?.all, today = (new Date(Date.now() + KS_TZ).getUTCDay() + 6) % 7;
  const lit = a.today_sec >= 300 || n >= 10, st = Math.max(a.streak || 0, lit && !a.streak ? 1 : 0);
  return `<div class="td-r" id="stk"><div class="fir${lit ? ' lit' : ''}"><span class="fir-i">${ic('flame')}</span><div><b>${st ? t('skN', { n: st }) : t('sk0')}</b><small>${a.best > 1 ? t('skBest', { n: a.best }) : t('skRule')}</small></div></div>
  <div class="wk" aria-hidden="true">${(a.week || []).map((on, i) => { const y = on || (i == today && lit); return `<span class="${y ? 'on' : ''}${i == today ? ' nowd' : ''}"><i>${y ? ic('check') : ''}</i>${wd[i]}</span>` }).join('')}</div>
  <div class="gl"><div><span>${ok ? t('skGoalOk') : t('skGoal', { n, m })}</span><a href="#/start" title="${t('skEdit')}" aria-label="${t('skEdit')}">${ic('gear')}</a></div><div class="bar${ok ? ' ok' : ''}"><i style="width:${ok ? 100 : Math.min(100, Math.round(100 * n / m))}%"></i></div></div></div>`;
}
const moreGo = () => { const P = planGet(), w = P?.why, due = srsDue().length; if (due > 2) return location.hash = '#/review'; location.hash = w == 'uni' || w == 'telc' ? '#/exam' : ['#/saetze', '#/hoeren', '#/artikel', '#/live'][Math.random() * 4 | 0] };
document.addEventListener('click', e => { if (e.target.closest?.('[data-more]')) moreGo() });
const learnBanner = () => { const D = planToday(); return `<a class="pt lb2" href="#/learn" style="--bc:${PHC.learn}"><span class="pt-ph"><img src="${ph('learn', 1)}" alt="" loading="lazy" decoding="async" width="1260" height="600"></span><h2>${t('rmT')} <span class="de" lang="de">Lernreise</span></h2><p>${t('rmSub')}</p><span class="cta">${t('rmGo')}${ic('right')}</span></a>` };

/* ---------- KUN YAKUNI (#/day) ---------- */
function dayPage() {
  const D = planToday(); if (!D) return location.hash = '#/start';
  const xs = todayAtt(), n = todayAns(), c = xs.reduce((k, a) => k + (a.correct || 0), 0), q = xs.reduce((k, a) => k + (a.total || 0), 0), t0 = dayStart();
  const seen0 = numIds(mine().filter(a => +new Date(a.created) < t0)), nw = [...numIds(mine().filter(a => +new Date(a.created) >= t0))].filter(i => !seen0.has(i)).length, pts = xs.reduce((k, a) => k + (+a.points || 0), 0);
  const tom = Math.min(srsDueOf(srsState(), t0 + 2 * KS_DAY - 1).length, (PSZ[D.P.goal] || PSZ[10]).rev), left = lnWords(D.b, D.u).filter(w => !seen0.has(w.id) && !numIds(mine()).has(w.id)).length;
  const us = planUnits(D.P).filter(x => lnWords(x.b, x.u).length), i = us.findIndex(x => x.b == D.b && x.u == D.u), nx = left ? us[i] : us[i + 1] || us[i], st = Math.max(ACTV?.streak || 0, 1), f = k => `<div><b>${k[0]}</b><small>${k[1]}</small></div>`;
  app.innerHTML = `<section class="dy"><img class="dy-ph" src="${ph('day', 1)}" alt="" width="1260" height="600"><div class="dy-tx"><p class="de" lang="de">${D.all ? 'Geschafft!' : 'Bis jetzt'}</p><h1>${D.all ? t('dyT') : t('dlSee')}</h1><p>${t('dyS')}</p><div class="dy-st">${[[n, t('dyAns')], [q ? Math.round(100 * c / q) + '%' : '—', t('dyAcc')], [nw, t('dyNew')], [fmtN(pts), t('dyPts')]].map(f).join('')}</div></div></section>
  <section class="td"><div class="td-m"><p class="td-k">${ic('cal')}${t('dyTom')}</p><h2><span lang="de">Lektion ${nx.u}</span> · ${esc(title(nx.u, nx.b))}</h2><p class="td-s">${t(tom > 2 ? 'dyTomS' : 'dyTomS0', { r: tom, u: nx.u })}</p><p class="td-b" style="margin-top:18px"><a class="cta" href="#/">${t('dyHome')}${ic('right')}</a><button type="button" class="ghost" data-more>${t('dyMore')}</button><button type="button" class="ghost" id="dyShr">${ic('share')}${t('dyShare')}</button></p></div>${streakHtml()}</section>${wtDone(wtState()) ? '' : wortCard().replace(' rv', '')}`;
  $('#dyShr').onclick = () => { const url = TG_APP || location.origin + location.pathname, txt = t('dyShareT', { n, s: st }), u = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(txt)}`; if (TG) { try { return TG.openTelegramLink(u) } catch { } } if (navigator.share && innerWidth < 860) return navigator.share({ text: txt, url }).catch(() => { }); open(u, '_blank', 'noopener') };
  if (D.all && sessionStorage.getItem('mz_cft') != tashDate()) { try { sessionStorage.setItem('mz_cft', tashDate()) } catch { } setTimeout(() => confetti(120), 350); hap('ok') }
}

/* ---------- BOSHLASH SAVOLLARI (#/start): maqsad → daraja (yoki 12 savollik tekshiruv) → vaqt → reja ---------- */
let OB = null;
function startPage() {
  const P = planGet(), last = mine().map(a => (a.units || '').match(/^(A1\.\d): (\d+)$/)).find(Boolean);
  if (!OB) OB = { i: 0, why: P?.why || '', fam: P && famOf(P.book) == 'm' ? 'm' : 'a', book: P?.book || '', u: P?.u || (last ? +last[2] : 1), zero: P?.zero, goal: P?.goal || 0, abc: P?.abc };
  obDraw();
}
// birinchi 5 savoldan keyin daraja tavsiyasi (app.js: fqGrow)
const obRec = () => { try { const k = sessionStorage.getItem('mz_fq'); return k == null ? '' : ['zero', 'a', 'b', 'b', 'c'][+k] || '' } catch { return '' } };
const obOpt = (k, v, icn, ttl, sub, on, tag) => `<button type="button" class="ob-o${on ? ' on' : ''}" data-ob="${k}" data-v="${v}"><span class="ob-i">${ic(icn)}</span><span><b>${ttl}</b><small>${sub}</small></span>${tag ? `<em>${tag}</em>` : ''}</button>`;
function obDraw() {
  const O = OB, wrap = (n, h1, body, sub = '') => `<div class="ob"><div class="ob-ph" style="background-image:url(${ph(['learn2', 'saetze', 'review', 'day'][Math.min(n, 3)], 1)})"><p class="de" lang="de">${['Los geht’s!', 'Wo sind Sie?', 'Jeden Tag ein bisschen', 'Alles bereit!'][Math.min(n, 3)]}</p></div>
  <div class="ob-c"><div class="ob-h"><span class="ob-p" aria-hidden="true">${[0, 1, 2].map(j => `<i class="${j < n ? 'ok' : j == n ? 'now' : ''}"></i>`).join('')}</span>${n < 3 ? `<small>${t('onQ', { n: n + 1 })}</small>` : ''}<span class="sp"></span>${n < 3 ? `<a href="#/" id="obLater">${t('onLater')}</a>` : ''}</div><h1>${h1}</h1>${sub ? `<p class="mute">${sub}</p>` : ''}${body}${O.i && n < 3 ? `<p class="ob-bk"><button type="button" class="ghost" data-ob="back">${ic('left')}${t('onBack')}</button></p>` : ''}</div></div>`;
  let h = '';
  if (O.i == 0) h = wrap(0, t('onQ1'), `<div class="ob-l">${obOpt('why', 'uni', 'school', t('onUni'), t('onUniS'), O.why == 'uni')}${obOpt('why', 'telc', 'award', t('onTelc'), t('onTelcS'), O.why == 'telc')}${obOpt('why', 'move', 'plane', t('onMove'), t('onMoveS'), O.why == 'move')}${obOpt('why', 'self', 'heart', t('onSelf'), t('onSelfS'), O.why == 'self')}</div>`);
  else if (O.i == 1) h = wrap(1, t('onQ2'), `<div class="ob-l">${[['zero', 'flag', 'onZero'], ['a', 'book', 'onA1'], ['b', 'words', 'onA2'], ['c', 'award', 'onB2']].map(([v, i, k]) => obOpt('lv', v, i, t(k), t(k + 'S'), false, obRec() == v ? t('onRec') : '')).join('')}${obOpt('lv', 'test', 'target', t('onTest'), t('onTestS'))}</div><p class="ob-bs"><span>${t('onBook')}</span><span class="nv-seg">${[['a', 'Menschen'], ['m', 'Momente']].map(([f, n]) => `<button type="button" class="${O.fam == f ? 'on' : ''}" data-ob="fam" data-v="${f}">${n}</button>`).join('')}</span></p>`);
  else if (O.i == 1.5) { const us = obUs(O.book), bk = u => famOf(O.book) == 'b' ? bookOfU('b', u) : O.book; if (!us.includes(O.u)) O.u = us[0];
    h = wrap(1, O.res != null ? t('plRes', { u: O.u }) : t('onQ2b'), `<div class="ob-u">${us.map(u => `<button type="button" class="${u == O.u ? 'on' : ''}" data-ob="u" data-v="${u}"><b>${u}</b><small>${esc(title(u, bk(u)))}</small></button>`).join('')}</div><p class="ob-f"><button type="button" class="cta" data-ob="next">${t('plNext')}${ic('right')}</button></p>`, O.res != null ? t('plResS', { n: O.res }) : t('onQ2bS')) }
  else if (O.i == 1.2) { const q = O.pq[O.pi]; h = wrap(1, `<span lang="${q.de ? 'de' : ''}">${q.de ? esc(q.q).replace('___', '<span class="gap">___</span>') : esc(q.q)}</span>`, `<div class="ob-q">${q.o.map((x, j) => `<button type="button" data-ob="ans" data-v="${j}" lang="de">${esc(x)}</button>`).join('')}<button type="button" class="ob-dk" data-ob="ans" data-v="-1">${t('plSkip')}</button></div><div class="bar"><i style="width:${Math.round(100 * O.pi / O.pq.length)}%"></i></div>`, t('plQ', { n: O.pi + 1 })) }
  else if (O.i == 2) h = wrap(2, t('onQ3'), `<div class="ob-l">${obOpt('goal', 5, 'timer', t('onM5'), t('onM5S'), O.goal == 5)}${obOpt('goal', 10, 'zap', t('onM10'), t('onM10S'), O.goal == 10, t('onRec'))}${obOpt('goal', 15, 'flame', t('onM15'), t('onM15S'), O.goal == 15)}</div>`);
  else { const D = planToday(); h = wrap(3, t('onOk'), `<p class="ob-sum">${ic('route')}<b>${t('onSum', { b: bookName(D.P.book), u: D.P.u, m: D.P.goal == 15 ? '15+' : D.P.goal })}</b></p>${stepsHtml(D)}<p class="ob-f"><button type="button" class="cta pulse" data-go="">${t('onFirst')}${ic('right')}</button><a class="ghost" href="#/">${t('dyHome')}</a></p>${SB && !TG ? `<p class="ob-tg"><a href="#/me/pw">${ic('send')}${t('onTg')}</a></p>` : ''}`, t('onOkS')) }
  app.innerHTML = h; if (scrollY > 8) window.scrollTo(0, 0); const c = app.querySelector('.ob-c'); c && c.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches && c.animate([{ opacity: 0, transform: 'translateX(18px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.75,.25,1)' });
  if ($('#obLater')) $('#obLater').onclick = () => { OB = null; try { sessionStorage.setItem('mz_oblater', '1') } catch { } };
  app.onclick = async e => {
    const b = e.target.closest('[data-ob]'); if (!b) return; const k = b.dataset.ob, v = b.dataset.v; hap('tap');
    if (k == 'back') { O.i = O.i == 2 ? (O.zero ? 1 : 1.5) : O.i == 1 ? 0 : 1; O.res = null; return obDraw() }
    if (k == 'why') { O.why = v; O.i = 1; return obDraw() }
    if (k == 'fam') { O.fam = v; return obDraw() }
    if (k == 'lv') {
      O.zero = v == 'zero'; O.res = null; const [b1, b2] = CHAIN(O.fam);
      if (v == 'zero') { O.book = b1; O.u = 1; O.i = 2 } else if (v == 'test') { O.pq = obTest(O.fam); O.pi = 0; O.pr = []; O.i = 1.2 } else { const nb = v == 'a' ? b1 : v == 'b' ? b2 : FAMS.b[0]; if (!(v == 'c' ? famOf(O.book || 'a') == 'b' : O.book == nb) || !obUs(nb).includes(O.u)) { O.u = obUs(nb)[0]; O.book = nb } O.i = 1.5 } return obDraw() }
    if (k == 'u') { O.u = +v; if (famOf(O.book) == 'b') O.book = bookOfU('b', O.u); app.querySelectorAll('.ob-u button').forEach(x => x.classList.toggle('on', x == b)); return }
    if (k == 'next') { O.i = 2; return obDraw() }
    if (k == 'ans') {
      const q = O.pq[O.pi], ok = +v == q.a; O.pr.push(ok); O.pi++;
      const wrong = O.pr.filter(x => !x).length; if (O.pi < O.pq.length && wrong < 3) return obDraw();
      // boshlash darsi: ikkinchi xatodan oldingi zona (bitta tasodifiy xato hisobga olinmaydi)
      let miss = 0, at = O.pq[O.pq.length - 1].u; for (let j = 0; j < O.pr.length; j++) if (!O.pr[j] && ++miss == 2) { at = O.pq[O.pr.indexOf(false)].u; break }
      O.res = O.pr.filter(Boolean).length; const bk = obBk(O.fam, at), us = unitsOf(bk), lu = at > 24 ? at - 24 : at; O.book = bk; O.u = us.reduce((m, x) => x <= lu ? x : m, us[0]); O.zero = O.res < 2 && O.u == 1; O.i = 1.5; return obDraw() }
    if (k == 'goal') { O.goal = +v; const zero = O.zero && !O.abc; await withBusy(planSet({ why: O.why, book: O.book, u: O.u, zero: !!zero, goal: O.goal, abc: O.abc || null })); O.i = 3; hap('ok'); return obDraw() }
  };
}
// tekshiruv savollari: A1 da har ikki darsdan bittadan, A2 dan 6 ta; osondan qiyinga (navbat bilan grammatika va so'z), 3-xatoda to'xtaydi
// u 24 dan katta — Menschen A2 darsi (25 = A2 Lektion 1)
const obUs = b => famOf(b) == 'b' ? chainUnits('b').map(x => x.u) : unitsOf(b), obBk = (fam, gu) => gu > 24 ? bookOfU('b', gu - 24) : bookOfU(fam, gu);
function obTest(fam) {
  const out = [], L = LANG; for (const gu of [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 26, 29, 33, 36, 40, 45]) {
    const wb = obBk(fam, gu), lu = gu > 24 ? gu - 24 : gu, g = lnG(wb, lu);
    if (out.length % 2 == 0 && g) { const q = g.mc[Math.random() * Math.min(20, g.mc.length) | 0], ord = shuffle(q[1].map((_, i) => i)); out.push({ u: gu, de: 1, q: q[0], o: ord.map(i => q[1][i]), a: ord.indexOf(q[2]) }) }
    else { const ws = lnWords(wb, lu).filter(w => w.de.length < 26 && w[L]); if (!ws.length) continue; const w = ws[Math.random() * ws.length | 0], m = mkOpts(w, [bookWords(wb), WORDS], 3, 'de'); out.push({ u: gu, q: w[L], o: m.opts, a: m.opts.indexOf(m.a) }) }
  } return out;
}

/* ---------- YO'L XARITASI (#/learn) ---------- */
function learnRoute(p) {
  if (p == null || p === '') return learnHome(); if (p == '0') return LRN ? alphaPage() : learnHome(); if (p == 'm' || p == 'b') return learnHome(p);
  const m = /^([mb]?)(\d+)$/.exec(p); if (!m) return learnHome(); const u = +m[2], b = bookOfU(m[1] || 'a', u); lnWords(b, u).length || lnG(b, u) ? learnLesson(b, u) : learnHome(m[1] || 'a');
}
function learnHome(fam) {
  const P = ME ? planGet() : null, D = ME ? planToday() : null; fam = fam || LS('mz_fam', D ? famOf(D.b) : 'a'); jset('mz_fam', fam); const A2 = fam == 'b';
  const st = stats(), us = chainUnits(fam), xs = us.map(x => ({ ...x, s: stOf(x.b, x.u, st) })), dn = xs.filter(x => x.s.done).length;
  let cur = D && famOf(D.b) == fam ? xs.findIndex(x => x.b == D.b && x.u == D.u) : -1; if (cur < 0) cur = Math.max(0, xs.findIndex(x => !x.s.done));
  const item = (x, i) => { const s = x.s, on = i == cur, cls = s.done ? 'done' : on ? 'here' : s.pc ? 'part' : '';
    return `${i == 0 || xs[i - 1].b != x.b ? `<li class="rm-lv"><span>${esc(bookName(x.b))}</span></li>` : ''}<li class="rm-i ${cls} ${i % 2 ? 'r' : 'l'} rv"${on ? ' id="rmHere"' : ''}><a class="pt rm-c" href="${lnUrl(x.b, x.u)}" style="--bc:${PHC[lnPh(x.b, x.u)] || '#24435e'}"><span class="pt-ph"><img src="${ph(lnPh(x.b, x.u))}" alt="" loading="lazy" decoding="async" width="660" height="440"></span>
    ${s.done ? `<span class="pt-b ok">${ic('check')}${t('rmPass')}</span>` : on ? `<span class="pt-b hot">${t('rmHere')}</span>` : ''}<span class="rm-k" lang="de">Lektion ${x.u}</span><b class="pt-t">${esc(title(x.u, x.b))}</b><small>${[s.n ? t('rmWords', { m: s.l, n: s.n }) : t('grammar'), s.g != null ? t('rmGram', { p: s.g }) : ''].filter(Boolean).join(' · ')}</small><span class="pt-f">${s.pc}%<span class="bar"><i style="width:${s.pc}%"></i></span></span></a>
    <span class="rm-n" aria-hidden="true">${on ? ic('train') : s.done ? ic('check') : `<b>${x.u}</b>`}</span><span class="rm-s"><b lang="de">${stn(x.b, x.u)}</b><small>${t('rmStop', { n: x.u })}</small></span></li>` };
  const c = xs[cur];
  app.innerHTML = `${sHead(A2 ? 'learn3' : 'learn2', A2 ? 'Von Bregenz bis Zürich' : 'Von Berlin bis Neuschwanstein', t('rmT'), t(A2 ? 'rmSub2' : 'rmSub'), `<span class="bn-pg"><b>${t('rmDone', { n: dn, m: xs.length })}</b><span class="bar"><i style="width:${Math.round(100 * dn / xs.length)}%"></i></span></span>`)}
  <div class="rm-top"><span class="nv-seg">${[['a', 'Menschen A1'], ['b', 'Menschen A2'], ['m', 'Momente A1']].filter(([f]) => chainUnits(f).length).map(([f, n]) => `<button type="button" class="${fam == f ? 'on' : ''}" data-fam="${f}">${n}</button>`).join('')}</span><span class="mute">${t('rmNote')}</span>${c ? `<a class="cta sm" href="${lnUrl(c.b, c.u)}">${c.s.pc ? t('rmCont') : t('rmStart')}: Lektion ${c.u}${ic('right')}</a>` : ''}</div>
  <ol class="rm" style="--done:${cur}">${LRN && !A2 ? `<li class="rm-i l abc rv${LS('mz_abc_' + (ME || 'g'), 0) || P?.abc ? ' done' : ''}"><a class="pt rm-c" href="#/learn/0" style="--bc:${PHC.alpha}"><span class="pt-ph"><img src="${ph('alpha')}" alt="" loading="lazy" decoding="async" width="660" height="440"></span><span class="rm-k" lang="de">Das Alphabet</span><b class="pt-t">${t('rmAbc')}</b><small>${t('rmAbcS')}</small></a><span class="rm-n" aria-hidden="true"><b class="ab0">Ä</b></span><span class="rm-s dep"><b>A · B · C</b><small>${t('rmDep')}</small></span></li>` : ''}${xs.map(item).join('')}</ol>`;
  app.onclick = e => { const b = e.target.closest('[data-fam]'); if (b) { jset('mz_fam', b.dataset.fam); learnHome(b.dataset.fam) } };
  reveal();
}

/* ---------- DARS SAHIFASI (#/learn/<n>, Momente: #/learn/m<n>) ---------- */
function lnVideo(u) {
  const vl = LS('mz_vlang', LANG), langs = LANGS;
  return `<div class="card ln-vid"><div class="ln-vw"><video id="lnV" controls playsinline preload="metadata" crossorigin="anonymous" poster="video/l${u}-${vl}.webp" src="video/l${u}-${vl}.mp4"><track kind="subtitles" srclang="${vl}" src="video/l${u}-${vl}.vtt" label="${vl.toUpperCase()}" default></video><p class="mute ln-novid" hidden>${t('lnNoVid')}</p></div>
  <div class="ln-ctl"><span class="mute">${t('lnVidLang')}:</span>${langs.map(l => `<button type="button" class="pill sm${l == vl ? ' on' : ''}" data-vl="${l}">${l.toUpperCase()}</button>`).join('')}
  <span class="mute" style="margin-left:8px">${t('lnSpeed')}:</span>${[0.75, 1, 1.25, 1.5].map(r => `<button type="button" class="pill sm${r == LS('mz_vrate', 1) ? ' on' : ''}" data-vr="${r}">${r}×</button>`).join('')}
  <button type="button" class="pill sm${LS('mz_vcc', true) ? ' on' : ''}" id="lnCC" aria-pressed="${LS('mz_vcc', true)}">CC ${t('lnSubs')}</button></div></div>`;
}
function lnBindVideo(u) {
  const v = $('#lnV'); if (!v) return;
  const cc = () => { const tr = v.textTracks[0]; if (tr) tr.mode = LS('mz_vcc', true) ? 'showing' : 'hidden' };
  v.playbackRate = LS('mz_vrate', 1); v.addEventListener('loadedmetadata', () => { v.playbackRate = LS('mz_vrate', 1); cc() }); cc();
  v.addEventListener('error', () => { v.hidden = true; $('.ln-novid').hidden = false }, true);
  let last = 0; v.addEventListener('timeupdate', () => { if (!v.duration || Date.now() - last < 2000) return; last = Date.now(); const s = lnSeen(), f = v.currentTime / v.duration; if (f > (s[u] || 0)) { s[u] = Math.min(1, +f.toFixed(2)); jset(lnKey(), s) } });
  v.addEventListener('ended', () => { const s = lnSeen(); s[u] = 1; jset(lnKey(), s) });
  $('.ln-ctl').onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.vl) { jset('mz_vlang', b.dataset.vl); const tm = v.currentTime; $('.ln-vid').outerHTML = lnVideo(u); lnBindVideo(u); const v2 = $('#lnV'); v2.addEventListener('loadedmetadata', () => { v2.currentTime = tm }, { once: true }) }
    else if (b.dataset.vr) { jset('mz_vrate', +b.dataset.vr); v.playbackRate = +b.dataset.vr; b.parentNode.querySelectorAll('[data-vr]').forEach(x => x.classList.toggle('on', x == b)) }
    else if (b.id == 'lnCC') { const on = !LS('mz_vcc', true); jset('mz_vcc', on); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); cc() } };
}
// audio: audio/l/<id>.mp3; bo'lmasa — qurilma ovozi
let LNA = null;
function lnSay(id, txt) { try { speechSynthesis.cancel() } catch { } if (LNA) LNA.pause(); if (!id) return speak(txt); const a = LNA = new Audio('audio/l/' + id + '.mp3'); let fb = false; const f = () => { if (!fb) { fb = true; speak(txt) } }; a.onerror = f; a.play().catch(f) }
document.addEventListener('click', e => { const b = e.target.closest?.('[data-lsay]'); if (b) { e.preventDefault(); lnSay(b.dataset.lid, b.dataset.lsay) } });
const lnBtn = (id, de) => `<button type="button" class="ln-say" data-lid="${id || ''}" data-lsay="${esc(de)}" aria-label="${esc(de)}">${ic('vol')}</button>`;
const gTable = x => x ? `<div class="gtw" tabindex="0" role="region" aria-label="${esc(t('gTblL'))}"><table class="gtbl"><tr>${x.h.map(c => `<th>${c}</th>`).join('')}</tr>${x.r.map(r => `<tr>${r.map((c, j) => `<td${j == 0 ? ' class="g0"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table></div>` : '';
// grammatika misollari 🔊 bilan: audio/l/g<u>-<k>-<j>.mp3 (Menschen A1), bg… (Menschen A2), mg… (Momente)
const gExs = (b, u, x, k) => { const li = LANGS.indexOf(LANG), pre = { a: 'g', b: 'bg', m: 'mg' }[famOf(b)]; return x?.length ? `<ul class="gex">${x.map((e, j) => `<li>${lnBtn(`${pre}${u}-${k}-${j}`, e[0])}<b lang="de">${esc(e[0])}</b><span class="mute">${esc(e[1 + li] || e[1])}</span></li>`).join('')}</ul>` : '' };
function learnLesson(b, u) {
  const g = lnG(b, u), us = chainUnits(b), i = us.findIndex(x => x.b == b && x.u == u), ws = lnWords(b, u), ss = szPick(b, [u]), phr = b == LRNB && LRN ? (LRN.phrases[u] || []).map(x => x.split('|')) : [], li = LANGS.indexOf(LANG), s = ME ? stOf(b, u) : null, own = b == LRNB, prev = us[i - 1] || (famOf(b) == 'b' ? chainUnits('a').pop() : null), nx = us[i + 1] || (famOf(b) == 'b' ? null : chainUnits('b')[0]);
  const sec = (icn, ttl, n, body, open) => n ? `<details class="card ln-det"${open ? ' open' : ''}><summary><span class="ln-di">${ic(icn)}</span><b>${ttl}</b><span class="mute">${n}</span>${ic('chev', 'chev')}</summary>${body}</details>` : '';
  const ring = s ? `<span class="ln-ring" style="--p:${s.pc}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" class="a"/><circle cx="22" cy="22" r="18" class="b" pathLength="100"/></svg><b>${s.pc}%</b></span>` : '';
  app.innerHTML = `<section class="bn ls-h" style="--bc:${PHC[lnPh(b, u)] || '#24435e'}"><span class="bn-ph"><img src="${ph(lnPh(b, u))}" alt="" width="660" height="440" decoding="async"></span><div class="bn-tx"><span class="rm-s in"><b lang="de">${stn(b, u)}</b><small>${t('rmStop', { n: u })}</small></span><h1>${esc(title(u, b))}</h1><p><span lang="de">Lektion ${u}${g ? ' · ' + esc(g.name) : ''}</span> · ${esc(bookName(b))}</p>${s ? `<div class="ls-st">${ring}<span>${[s.n ? t('rmWords', { m: s.l, n: s.n }) : '', s.hasG ? `${t('pGram')}: ${s.g != null ? s.g + '%' : '—'}` : ''].filter(Boolean).join('<br>')}</span></div>` : ''}</div></section>
  ${ME ? `<div class="ls-b">${ws.length ? `<button type="button" id="lnW">${ic('words')}<b>${t('lsW')}</b></button><button type="button" id="lnCards">${ic('cards')}<b>${t('lsC')}</b></button>` : ''}${g ? `<button type="button" id="lnGt">${ic('gram')}<b>${t('lsG')}</b></button>` : ''}${ss.length ? `<button type="button" id="lnS">${ic('sent')}<b>${t('lsS')}</b></button>` : ''}</div>` : `<div class="card try-cta"><p style="margin:0 0 12px">${t('lnGuest')}</p><p class="row" style="gap:8px;margin:0"><a class="btn" href="#/register">${t('register')}</a><a class="btn alt" href="#/login">${t('login')}</a></p></div>`}
  ${own && LRN ? lnVideo(u) : ''}
  ${g ? `<h2 class="sec-h">${t('lsGram')} <span class="de" lang="de">Grammatik</span></h2><div class="ln-gg">${g.points.map((p, k) => `<div class="card gpt"><h3 class="ln-gt">${lx(p.t)}</h3><p class="gx">${lx(p.x)}</p>${gTable(p.tbl)}${gExs(b, u, p.ex, k)}${p.tip ? `<div class="gtip">${ic('bulb')}<span>${lx(p.tip)}</span></div>` : ''}</div>`).join('')}</div>${ME ? `<p style="margin:14px 0 0"><a class="btn alt" href="#/grammar/${b}/${u}">${t('lnGramMore')}</a></p>` : ''}` : `<p class="card mute">${t('lsNoG')}</p>`}
  ${ws.length ? `<h2 class="sec-h">${t('srWords')} <span class="de" lang="de">Wortschatz</span></h2>` : ss.length ? `<h2 class="sec-h">${t('srSent')} <span class="de" lang="de">Sätze</span></h2>` : ''}
  ${sec('words', t('lnVocab'), ws.length, `<ul class="ln-wl">${ws.map(w => `<li><button type="button" class="ln-say" data-wid="${w.id}" data-sayw="${esc(w.de)}" aria-label="${esc(w.de)}">${ic('vol')}</button><span class="e">${w.e || ''}</span><b lang="de">${artHtml(w.de)}</b><span class="mute">${esc(w[LANG])}</span></li>`).join('')}</ul>`)}
  ${sec('sent', t('lnSent'), ss.length, `<ul class="gex">${ss.map(x => `<li>${lnBtn('', x.de)}<b lang="de">${esc(x.de)}</b><span class="mute">${esc(x[LANG] || x.uz)}</span></li>`).join('')}</ul>`)}
  ${sec('users', t('lnPhr'), phr.length, `<ul class="gex ln-ph">${phr.map((x, n) => `<li>${lnBtn(`p${u}-${n}`, x[0])}<b lang="de">${esc(x[0])}</b><span class="mute">${esc(x[1 + li])}</span></li>`).join('')}</ul>`)}
  <nav class="ls-n" aria-label="${t('rmGo')}">${prev ? `<a href="${lnUrl(prev.b, prev.u)}">${ic('left')}<span><small>${t('rmStop', { n: prev.u })}</small><b lang="de">${stn(prev.b, prev.u)}</b></span></a>` : LRN ? `<a href="#/learn/0">${ic('left')}<span><small>${t('rmDep')}</small><b>A · B · C</b></span></a>` : '<span></span>'}${nx ? `<a class="nx1" href="${lnUrl(nx.b, nx.u)}"><span><small>${t('rmStop', { n: nx.u })}</small><b lang="de">${stn(nx.b, nx.u)}</b></span>${ic('right')}</a>` : ''}</nav>`;
  lnBindVideo(u); const from = { from: 'learn', u, url: lnUrl(b, u) };
  if ($('#lnCards')) $('#lnCards').onclick = () => startCards(ws, { ...from, lang: LANG });
  if ($('#lnW')) $('#lnW').onclick = () => startQuiz({ book: b, units: new Set([u]), lang: LANG, dir: 'mix', mode: 'choice', n: 4, cnt: 12, emo: true, ...from });
  if ($('#lnGt')) $('#lnGt').onclick = () => startGrammarTest(b, g);
  if ($('#lnS')) $('#lnS').onclick = () => tyStart(tyQueue(ss, 5), { r: 3, lv: lvB(b), les: u, url: lnUrl(b, u) });
  planBar();
}
// 0-bekat: alifbo, tovush birikmalari va «Eshiting va toping»
let LQ = null;
function alphaPage() {
  const li = LANGS.indexOf(LANG), h = s => s ? (s.split('|')[li] || s.split('|')[0]) : '';
  app.innerHTML = `${sHead('alpha', 'Das Alphabet', t('rmAbc'), t('rmAbcS'))}
  <div class="card"><h2>${t('lnLetters')}</h2><p class="mute" style="margin-top:-4px">${t('lnTapHint')}</p><div class="ab-grid">${LRN.alpha.map((x, k) => `<button type="button" class="ab" data-lid="a${k}" data-lsay="${esc(x[1])}"><b lang="de">${esc(x[0])}</b><small lang="de">${esc(x[2])}</small>${x[3] ? `<em>${esc(h(x[3]))}</em>` : ''}</button>`).join('')}</div></div>
  <div class="card"><h2>${t('lnSounds')}</h2><ul class="gex ln-snd">${LRN.sounds.map((x, k) => `<li>${lnBtn('s' + k, x[1].replace(', ', '. '))}<b lang="de">${esc(x[0])}</b><span lang="de">${esc(x[1])}</span><span class="mute">${esc(h(x[2]))}</span></li>`).join('')}</ul></div>
  <div class="card" id="lq"><h2>${t('lnQuiz')}</h2><p class="mute" style="margin-top:-4px">${t('lnQuizSub')}</p><div id="lqB"></div></div>
  <p class="row" style="justify-content:flex-end"><button type="button" class="cta" id="abDone">${t('plNext')}${ic('right')}</button></p>`;
  // harfni bosganda: nom, keyin misol so'z
  app.querySelectorAll('.ab').forEach(b => b.onclick = e => { e.stopPropagation(); const k = +b.dataset.lid.slice(1); lnSay('a' + k, LRN.alpha[k][1]); setTimeout(() => { if (LNA && !LNA.paused) LNA.onended = () => lnSay('ae' + k, LRN.alpha[k][2]) }, 50) });
  $('#abDone').onclick = async () => { abcDone(); const D = ME ? planToday() : null; if (D && D.next && D.P.zero) return planGo(''); location.hash = lnUrl('a1.1', 1) };
  LQ = { qs: shuffle([...LRN.quiz.keys()]), i: 0, ok: 0 }; lqDraw();
}
function abcDone() { jset('mz_abc_' + (ME || 'g'), 1); const P = ME ? planGet() : null; if (P && P.zero && !P.abc) planSet({ ...P, abc: tashDate() }) }
function lqDraw() {
  const box = $('#lqB'); if (!box || !LQ) return;
  if (LQ.i >= LQ.qs.length) { abcDone(); box.innerHTML = `<p><b>${t('gScore', { n: LQ.ok, m: LQ.qs.length })}</b></p><button type="button" class="alt" id="lqR">${t('gReset')}</button>`; $('#lqR').onclick = () => { LQ = { qs: shuffle([...LRN.quiz.keys()]), i: 0, ok: 0 }; lqDraw() }; return }
  const k = LQ.qs[LQ.i], q = LRN.quiz[k], opts = shuffle(q.slice());
  box.innerHTML = `<p class="row" style="gap:10px;align-items:center"><button type="button" id="lqP">${t('lnPlay')}</button><span class="mute">${LQ.i + 1} / ${LQ.qs.length}</span></p><div class="row lq-o">${opts.map(o => `<button type="button" class="pill" data-o="${esc(o)}" lang="de">${esc(o)}</button>`).join('')}</div><p id="lqM" style="min-height:1.4em;margin:8px 0 0"></p>`;
  const play = () => lnSay('q' + k, q[0]); $('#lqP').onclick = play; if (LQ.i) play();
  box.querySelector('.lq-o').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || box.dataset.done == k) return; box.dataset.done = k; const good = b.dataset.o == q[0]; if (good) LQ.ok++; hap(good ? 'ok' : 'bad');
    box.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o == q[0]) x.classList.add('good'); else if (x == b) x.classList.add('bad') });
    $('#lqM').innerHTML = `<span class="${good ? 'ok' : 'bad'}">${ic(good ? 'check' : 'x')}</span> <b lang="de">${esc(q[0])}</b> <button type="button" class="alt sm" id="lqN">${t('lnNewQ')}</button>`; $('#lqN').onclick = () => { LQ.i++; delete box.dataset.done; lqDraw() } };
}

/* ---------- QIDIRUV: so'z, dars, grammatika, bo'lim, gap ---------- */
const srNorm = s => String(s || '').toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/ё/g, 'е').replace(/[’'`‘ʻ]/g, '').replace(/\s+/g, ' ').trim();
let SRX = null, SRL = '';
function srIndex() {
  if (SRX && SRL == LANG) return SRX; SRL = LANG; const seen = new Set();
  const words = WORDS.filter(w => { const k = w.de + '|' + w.uz; if (seen.has(k)) return false; seen.add(k); return true }).map(w => ({ w, k: srNorm(w.de).replace(/^(der|die|das) /, ''), a: [w.uz, w.ru, w.en].map(srNorm).join(' | ') }));
  const secs = secList().map(x => ({ x, k: srNorm(x.join(' ') + ' ' + ['uz', 'ru', 'en'].map((l, i) => (T[x[4]] || '').split('|')[i]).join(' ')) }));
  const les = ['a', 'b', 'm'].flatMap(f => chainUnits(f)).map(x => ({ ...x, k: srNorm(['uz', 'ru', 'en'].map(l => (x.b == 'a1.1' ? (TT[l] || {})[x.u] : BMAP[x.b]?.topics?.[l]?.[x.u]) || '').join(' ') + ' ' + (lnG(x.b, x.u)?.name || '') + ' lektion ' + x.u + ' ' + stn(x.b, x.u)) }));
  const gr = BOOKS.map(b => b.id).flatMap(b => (window.GRAMMAR?.[b] || []).flatMap(l => l.points.map(p => ({ b, u: l.u, p, k: srNorm(['uz', 'ru', 'en'].map(x => p.t[x]).join(' ').replace(/<[^>]+>/g, '')) }))));
  const ar = ZN.map(a => ({ a, k: srNorm(a.t + ' ' + (a.s || '') + ' ' + ZDE[a.r] + ' ' + ['uz', 'ru', 'en'].map((_, i) => T['zr_' + a.r].split('|')[i]).join(' ')) }));
  return SRX = { words, secs, les, gr, ar };
}
const secList = () => [['#/exam', 'exam', t('exT'), 'Prüfung', 'exT'], ['#/mock', 'exam', t('mkT'), 'Modelltest', 'mkT'], ['#/vocab', 'words', t('vocab'), 'Wortschatz', 'vocab'], ['#/grammar', 'gram', t('grammar'), 'Grammatik', 'grammar'], ['#/lesen', 'read', t('lesen'), 'Lesen', 'lesen'], ['#/saetze', 'sent', t('szT'), 'Sätze', 'szT'], ['#/hoeren', 'listen', t('hrT'), 'Hören', 'hrT'], ['#/artikel', 'art', t('tArt'), 'der die das', 'tArt'], ['#/live', 'arena', 'Arena', 'Live battle', 'liveT'], ['#/wort', 'cal', t('wtT'), 'Das geheime Wort', 'wtT'], ['#/review', 'review', t('srsT'), 'Wiederholen', 'srsT'], ['#/learn', 'learn', t('navLearn'), 'Lernreise', 'navLearn'], ['#/results', 'chart', t('results'), 'Ergebnisse', 'results'], ['#/friends', 'users', t('fr'), 'Freunde', 'fr'], ['#/msg', 'mail', t('msgs'), 'Nachrichten', 'msgs'], ['#/app', 'phone', t('instT'), 'App', 'instT']];
function srFind(q) {
  const X = srIndex(), n = srNorm(q); if (!n) return null; const nn = n.replace(/^(der|die|das) /, '') || n;
  const rank = x => x.k == nn ? 0 : x.k.startsWith(nn) ? 1 : (' ' + x.a).includes(' ' + nn) ? 2 : x.k.includes(nn) ? 3 : 4;
  const ws = X.words.filter(x => x.k.includes(nn) || (nn.length > 1 && x.a.includes(nn))).sort((a, b) => rank(a) - rank(b) || a.k.length - b.k.length).filter((x, i, A) => A.findIndex(y => headOf(y.w.de) == headOf(x.w.de)) == i).slice(0, 12);
  return { ws, sec: X.secs.filter(x => x.k.includes(nn)).slice(0, 4), les: X.les.filter(x => x.k.includes(nn)).slice(0, 5), ar: nn.length > 2 ? X.ar.filter(x => x.k.includes(nn)).slice(0, 4) : [], gr: nn.length > 1 ? X.gr.filter(x => x.k.includes(nn)).slice(0, 5) : [], se: nn.length > 2 ? [...SZL, ...SZ2L].filter(s => srNorm(s.de).includes(nn)).slice(0, 4) : [] };
}
function srOpen(q0 = '') {
  if ($('#srch')) return; const el = document.createElement('div'); el.id = 'srch'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', t('navFind'));
  el.innerHTML = `<div class="sr-bg" data-srx></div><div class="sr-w"><div class="sr-h">${ic('search')}<input type="search" id="srI" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="${t('srPh')}" aria-label="${t('srPh')}"><button type="button" data-srx aria-label="${t('trClose')}">${ic('x')}</button></div><div class="sr-r" id="srR"></div></div>`;
  document.body.appendChild(el); document.body.classList.add('sr-on'); const I = $('#srI'), R = $('#srR'), prev = document.activeElement;
  const close = () => { el.remove(); document.body.classList.remove('sr-on'); removeEventListener('keydown', key); prev?.focus?.({ preventScroll: true }) };
  const row = (href, icn, a, b) => `<a class="sr-i" href="${href}">${ic(icn)}<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span></a>`, grp = (h, xs) => xs.length ? `<h3>${h}</h3>${xs.join('')}` : '';
  const draw = () => {
    const q = I.value.trim(), r = srFind(q);
    if (!r) return R.innerHTML = `<p class="mute sr-ph">${t('srPh2')}</p>` + grp(t('srHot'), [secList().slice(0, 10).map(x => row(x[0], x[1], esc(x[2]), `<span lang="de">${x[3]}</span>`)).join('') + `<button type="button" class="sr-i" data-srtr>${ic('lang')}<span><b>${t('srTr')}</b><small>${t('srTrS')}</small></span></button>`]).replace('</h3>', '</h3><div class="sr-g">') + '</div>';
    const w = r.ws.map(({ w }) => `<div class="sr-i wd"><button type="button" class="ln-say" data-wid="${w.id}" data-sayw="${esc(w.de.split(/,| \/ /)[0])}" aria-label="${esc(w.de)}">${ic('vol')}</button><span><b lang="de">${artHtml(w.de)}</b><small>${esc(w[LANG] || w.uz)}</small></span><a href="${lnUrl(bookOf(w), w.u)}">L${w.u}</a></div>`);
    const h = grp(t('srSec'), r.sec.map(({ x }) => row(x[0], x[1], esc(x[2]), `<span lang="de">${x[3]}</span>`))) + grp(t('srWords'), w) + grp(t('srLes'), r.les.map(x => row(lnUrl(x.b, x.u), 'train', `${esc(title(x.u, x.b))}`, `Lektion ${x.u} · ${esc(bookName(x.b))}`))) + grp(t('lesen'), r.ar.map(({ a }) => row('#/lesen/' + a.n, 'read', `<span lang="de">${esc(a.t)}</span>`, `${ZDE[a.r]} · ${a.lv}`))) + grp(t('srGram'), r.gr.map(x => row(`#/grammar/${x.b}/${x.u}`, 'gram', lx(x.p.t), `Lektion ${x.u} · ${esc(bookName(x.b))}`))) + grp(t('srSent'), r.se.map(s => `<div class="sr-i wd">${lnBtn('', s.de)}<span><b lang="de">${esc(s.de)}</b><small>${esc(s[LANG] || s.uz)}</small></span></div>`));
    R.innerHTML = h || `<p class="mute sr-ph">${t('srNone')}</p>`;
  };
  const key = e => { if (e.key == 'Escape') { e.stopPropagation(); close() } else if (e.key == 'Enter' && document.activeElement == I) { const a = R.querySelector('a.sr-i'); if (a && I.value.trim()) a.click() } };
  addEventListener('keydown', key); let tm; I.oninput = () => { clearTimeout(tm); tm = setTimeout(draw, 70) };
  el.onclick = e => { if (e.target.closest('[data-srtr]')) { close(); return TR.open() } if (e.target.closest('[data-srx]')) return close(); if (e.target.closest('a')) close() }; SRCLOSE = close; I.value = q0; draw(); I.focus();
}
let SRCLOSE = null;
document.addEventListener('click', e => { if (e.target.closest?.('[data-sr]')) { e.preventDefault(); srOpen() } });
document.addEventListener('keydown', e => { if (e.key == '/' && ME && !/^(input|textarea|select)$/i.test(e.target.tagName) && !document.body.classList.contains('focus') && !$('#srch')) { e.preventDefault(); srOpen() } });

/* ---------- ILOVA SAHIFASI (#/app) ----------
   Android: APK fayl (android/ papkasida yig'iladi, app/diePerspektive.apk). Yangi versiya chiqsa APK.v ni oshiring: eski ilovada «Yangilash» chiqadi.
   iPhone: Safari → Ulashish → Bosh ekranga. Tugmaning joyi Safari versiyasiga bog'liq: 27+ — manzilning chapidagi menyu, 26 — o'ngdagi •••, 18 va eski — o'rtadagi Ulashish.
   Telegram ichidan ikkalasi ham tashqi brauzerda ochiladi (#/app/apk — yuklash o'zi boshlanadi). Telegram'ning o'z «bosh ekranga qo'shish» oynasi ishlatilmaydi:
   iPhone'da u yo'q tugmani ko'rsatadi, Android'da bosh ekran qulflangan bo'lsa ishlamaydi. */
const APK = { v: 2, url: 'app/diePerspektive.apk', size: '0,2 MB' };
const UA = navigator.userAgent, ANDROID = /android/i.test(UA), IPAD = /ipad/i.test(UA) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1), SAF = +(/Version\/(\d+)/.exec(UA) || [])[1] || 0;
const IOSB = /CriOS|EdgiOS|FxiOS|OPiOS|YaBrowser/.test(UA) ? 'chrome' : SAF && /Safari\//.test(UA) ? 'safari' : 'inapp';   // iPhone: qaysi brauzer
const PHL = l => { const k = /^ru/i.test(navigator.language) ? 1 : /^en/i.test(navigator.language) ? 2 : l == 'ios' ? 1 : 0; return k };   // telefon tizimining tili (iPhone'da o'zbekcha yo'q — ruscha)
const siteUrl = q => location.origin + location.pathname + (q ? '?go=' + q : '');
const tgOut = (q, br) => { try { TG.openLink(siteUrl(q), br ? { try_browser: br } : {}) } catch { open(siteUrl(q), '_blank') } };
let APT = '', APKD = false;
// Samsung'dagi «Avtomatik bloklovchi» (Auto Blocker) Play'dan tashqari ilovani o'rnatmaydi: shu telefonlarda alohida izoh chiqadi. Chrome modelni faqat so'ralganda aytadi
let SMSG = /SamsungBrowser|\bSM-[A-Z]\d/.test(navigator.userAgent);
if (ANDROID && !SMSG) navigator.userAgentData?.getHighEntropyValues?.(['model']).then(x => { if (/^SM-/i.test(x.model || '')) { SMSG = true; const e = document.getElementById('apSam'); if (e) e.hidden = false } }).catch(() => { });
const samNote = () => `<p class="ap-n" id="apSam"${SMSG ? '' : ' hidden'}>${ic('info')}<span>${t('apSam', { p: ["Sozlamalar → Xavfsizlik va maxfiylik → Avtomatik bloklovchi", 'Настройки → Безопасность и конфиденциальность → Автоблокировка', 'Settings → Security and privacy → Auto Blocker'][PHL()] })}</span></p>`;
// iPhone oynalarining sodda chizmasi: faqat kerakli tugma aniq, qolgani kulrang
const PGM = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
function iosSteps(k) {   // k: m — Safari 27+, d — 26, s — 18 va eski, p — iPad, c — Chrome
  const L = [['Ulashish', 'Bosh ekranga', "Qo'shish", 'Yana'], ['Поделиться', 'На экран «Домой»', 'Добавить', 'Ещё'], ['Share', 'Add to Home Screen', 'Add', 'View More']][PHL('ios')], hl = (x, c) => `<span class="hl ${c}">${x}</span>`, addr = `<b>${location.host}</b>`;
  const bar = { m: `<span class="c">${ic('left')}</span><span class="a">${hl(PGM, 'o')}${addr}${ic('again')}</span><span class="c">${ic('copy')}</span>`, d: `<span class="c">${ic('left')}</span><span class="a">${addr}${ic('again')}</span>${hl(ic('dots'), 'o c')}`, s: `<span class="t">${ic('left')}${ic('right')}${hl(ic('share'), 'o')}${ic('book')}${ic('copy')}</span>`, p: `<span class="a">${addr}${ic('again')}</span>${hl(ic('share'), 'o c')}`, c: `<span class="a">${addr}${hl(ic('share'), 'o')}</span>` }[k];
  const li = (n, x, pic, cl = '') => `<li${cl}><i class="n">${n}</i><p>${x}</p>${pic}</li>`, m = k == 'm' || k == 'd', X = [li(1, t({ m: 'apI27', d: 'apI26', s: 'apI18', p: 'apIPad', c: 'apICh' }[k]), `<div class="ip" aria-hidden="true">${bar}</div>`, ' class="w"')];
  if (m) X.push(li(2, t('apI2'), hl(ic('share') + L[0], 'r'))); X.push(li(X.length + 1, t('apI3') + `<small>${m ? t('apI3s', { m: L[3] }) : t('apI3d')}</small>`, hl(ic('plus') + L[1], 'r'))); X.push(li(X.length + 1, t('apI4') + `<small>${t('apI5')}</small>`, hl(L[2], 'r')));
  return { n: X.length, h: `<ol class="ig-l">${X.join('')}</ol>` };
}
function iosGuide() {   // Safari ichida: butun ekran, sahifa o'zi surilmaydi (surilsa Safari paneli yig'ilib, kerakli tugma yo'qoladi)
  const k = IPAD ? 'p' : IOSB == 'chrome' ? 'c' : SAF >= 27 ? 'm' : SAF == 26 ? 'd' : 's', G = iosSteps(k);
  return `<section class="ig" role="dialog" aria-label="${t('apIT')}"><header><img src="assets/icon-192.png" alt="" width="46" height="46"><div><h1>${t('apIT')}</h1><p>${t('apIS', { n: G.n })}</p></div><a class="x" href="#/" aria-label="${t('trClose')}">${ic('x')}</a></header>${G.h}<p class="ig-f">${ic('info')}<span>${t('apLog')}</span></p>${k == 'c' ? '' : `<div class="ig-pt ${k}" aria-hidden="true"><span>${t('apPtr')}</span></div>`}</section>`;
}
function apkGo() {   // faylni yuklash (Telegram ichida — Chrome'da)
  if (TG) return tgOut('app/apk', 'chrome'); const a = document.createElement('a'); a.href = APK.url; if (!window.DPApp) a.download = 'diePerspektive.apk'; document.body.append(a); a.click(); a.remove();
  const b = $('#apGet'); if (b && !window.DPApp) { b.classList.remove('pulse'); b.innerHTML = ic('check') + t('apGetN'); $('.ap-st')?.classList.add('dl') }
}
function appPage(sub) {
  const nat = window.DPApp, sa = STANDALONE(), old = nat && nat.version() < APK.v, mob = IOS || ANDROID, tab = APT || (IOS ? 'ios' : 'and'), D = [['Ochish', 'Sozlamalar', "O'rnatish"], ['Открыть', 'Настройки', 'Установить'], ['Open', 'Settings', 'Install']][PHL()];
  if (IOS && !TG && !sa && IOSB != 'inapp') { app.classList.remove('pg'); document.body.classList.add('focus', 'igo'); app.innerHTML = iosGuide(); return }
  const li = (n, icn, x) => `<li><i>${n}</i><span>${x}</span><em aria-hidden="true">${ic(icn)}</em></li>`;
  let h1, sub1, main = '';
  if (sa) { h1 = t(old ? 'apUpT' : 'apDone'); sub1 = old ? t('apUpS') : t('apDoneS') + (nat ? ' ' + t('apVer', { v: nat.version() + '.0' }) : ''); if (old) main = `<p class="ap-a"><button type="button" class="cta pulse" id="apGet">${ic('down')}${t('apUp')}</button></p>` + samNote() }
  else if (tab == 'and') {
    h1 = t('apAT'); sub1 = t('apAS', { s: APK.size });
    main = `<p class="ap-a"><button type="button" class="cta pulse" id="apGet">${ic('down')}${t('apGet')}</button></p>
    <ol class="ap-st">${li(1, 'down', t('apA1'))}${li(2, 'ok', t('apA2', { o: D[0] }) + `<small>${t('apA2b', { s: D[1] })}</small>`)}${li(3, 'phone', t('apA3', { i: D[2] }))}</ol>${samNote()}<p class="ap-n">${ic('info')}<span>${t('apWarn')}</span></p>
    ${INST ? `<p class="ap-o"><span>${t('apOr')}</span><button type="button" class="alt" id="apGo">${t('apOrG')}</button></p>` : ''}`;
  } else if (IOS) {   // Telegram yoki boshqa ilova ichidagi brauzer
    h1 = t('apIT'); sub1 = t('apTgIS'); main = `<p class="ap-a">${TG ? `<button type="button" class="cta pulse" id="apSaf">${ic('ext')}${t('apTgI')}</button>` : `<a class="cta pulse" href="x-safari-${siteUrl('app')}">${ic('ext')}${t('apTgI')}</a>`}</p>`;
  } else {   // kompyuterda: rasmli qadamlar
    const G = iosSteps('m'); h1 = t('apIT'); sub1 = t('apIS', { n: G.n }); main = G.h;
  }
  app.innerHTML = `<section class="ap"><div class="ap-l"><p class="de" lang="de">Immer dabei</p><div class="ap-hd"><img class="ap-i" src="assets/icon-192.png" alt="" width="64" height="64"><div><h1>${h1}</h1><p class="ap-s">${sub1}</p></div></div>
  ${sa || mob ? '' : `<span class="nv-seg ap-t">${[['and', 'Android'], ['ios', 'iPhone']].map(([k, n]) => `<button type="button" class="${tab == k ? 'on' : ''}" data-apt="${k}">${n}</button>`).join('')}</span>`}${main}
  ${sa || TG || ANDROID ? '' : `<p class="row ap-x">${TG_APP && !mob ? `<a class="btn alt" href="${esc(TG_APP)}" target="_blank" rel="noopener">${ic('send')} ${t('apTg')}</a>` : ''}<button type="button" class="alt" id="apCp">${ic('copy')} ${t('apCopy')}</button></p>`}</div>
  <div class="ap-r"><div class="phn" aria-hidden="true"><div class="phn-s"><img src="assets/app-shot.webp" alt="" width="390" height="780" loading="lazy" decoding="async"></div></div>${mob ? '' : `<div class="ap-qr"><img src="assets/qr.svg" alt="QR" width="132" height="132"><small>${t('apQr')}</small></div>`}</div></section>`;
  app.onclick = e => { const b = e.target.closest('[data-apt]'); if (b) { APT = b.dataset.apt; return appPage() } if (e.target.closest('#apGet')) apkGo(); else if (e.target.closest('#apSaf')) tgOut('app'); else if (e.target.closest('#apGo')) doInstall() };
  if ($('#apCp')) $('#apCp').onclick = async () => { try { await navigator.clipboard.writeText(siteUrl()); toast(t('apCopied'), 'ok') } catch { prompt(t('apCopy'), siteUrl()) } };
  if (sub == 'apk' && !APKD && ANDROID && !TG && !sa) { APKD = true; setTimeout(apkGo, 700) }
}

/* ---------- ko'rinishda paydo bo'lish (.rv) va kartochka egilishi ---------- */
let RVIO = null;
function reveal() {
  const xs = document.querySelectorAll('.rv:not(.in)'); if (!xs.length) return;
  if (!('IntersectionObserver' in window)) return xs.forEach(x => x.classList.add('in'));
  RVIO = RVIO || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); RVIO.unobserve(e.target) } }), { rootMargin: '0px 0px -6% 0px', threshold: .08 });
  xs.forEach(x => RVIO.observe(x));
}
// kompyuterda: sichqoncha ortidan kartochka biroz egiladi, hero rasmi biroz siljiydi (faqat transform)
if (matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches) {
  let raf = 0, ev = null;
  addEventListener('pointermove', e => { ev = e; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const c = ev.target.closest?.('.pt'), h = document.getElementById('hro');
    if (c) { const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height, k = r.width > 500 ? 1.6 : 6; c.style.setProperty('--ry', ((x - .5) * k).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * k).toFixed(2) + 'deg'); c.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); c.style.setProperty('--my', (y * 100).toFixed(0) + '%') }
    if (h && ev.clientY < 700) h.firstElementChild.style.transform = `translate3d(${((.5 - ev.clientX / innerWidth) * 14).toFixed(1)}px,${((.5 - ev.clientY / innerHeight) * 8).toFixed(1)}px,0) scale(1.03)` }) }, { passive: true });
}

/* ---------- bo'limga kirish va chiqish ----------
   Kirish: bosilgan kartochka butun ekranga ochiladi, ustida bo'limning nemischa nomi chiqadi, sahifa shu parda ostida tayyorlanadi.
   Chiqish: o'sha parda darhol yopiladi, keyin kartochka kichrayib o'z joyiga qaytadi. app.js: hashchange → CV.back(), busy() → CV.busy() */
const CV = (() => {
  const H = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)'), PH = matchMedia('(max-width:859px)'), GO = 'cubic-bezier(.4,.1,.45,1)';
  let el = null, tk = 0, clk = 0, uav = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const end = (x, ms) => Promise.race([x.finished?.catch(() => { }) || wait(ms), wait(ms)]);   // sekin telefonda animatsiya kech boshlanadi: taymerga emas, o'zining tugashiga qaraymiz
  const paint = () => Promise.race([new Promise(r => requestAnimationFrame(() => setTimeout(r))), wait(400)]);
  const drop = () => { el?.remove(); el = null; H.classList.remove('cv') };
  // [nemischa so'z, bo'lim nomi]
  const names = (a, h) => { if (a.classList.contains('ny')) return ['Prüfung', t('tExam')]; const w = a.querySelector('.de,.rm-k'), n = a.querySelector('.pt-t') || a.querySelector('h2')?.firstChild; return [w?.textContent || '', n?.textContent || ''].map(x => x.trim()) };
  function make([w, n]) {
    drop(); el = document.createElement('div'); el.className = 'cv-o'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<i class="cv-d"></i><i class="cv-f"></i><div class="cv-w">${w ? `<b lang="de">${esc(w)}</b>` : ''}<span>${esc(n)}</span><i class="cv-p"></i></div>`;
    document.body.appendChild(el); H.classList.add('cv'); return el;
  }
  // kartochka suratining ranglari: juda kichik nusxa cho'zilsa, yumshoq rangli fon bo'ladi
  function tint(a) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), im = a.querySelector('.pt-ph img'), bc = getComputedStyle(a).getPropertyValue('--bc').trim() || '#24435e', [w, h] = PH.matches ? [6, 11] : [12, 7]; c.width = w; c.height = h;
    x.fillStyle = bc; x.fillRect(0, 0, w, h);
    try { if (im?.complete && im.naturalWidth) { x.imageSmoothingQuality = 'high'; x.globalAlpha = .9; x.drawImage(im, 0, 0, w, h); x.globalAlpha = 1; const g = PH.matches ? x.createLinearGradient(0, 0, 0, h) : x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, bc); g.addColorStop(.3, bc); g.addColorStop(1, 'rgba(0,0,0,.12)'); x.fillStyle = g; x.fillRect(0, 0, w, h) } } catch { }
    return c;
  }
  const fade = (o, ms, w = 1) => { if (el == o) el = null; o.style.pointerEvents = 'none'; H.classList.remove('cv'); if (w) o.querySelector('.cv-w').animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms * .6, fill: 'forwards' }); end(o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' }), ms + 500).then(() => o.remove()) };
  async function open(a, h) {
    const k = ++tk, r = a.getBoundingClientRect(), W = innerWidth, Y = innerHeight, T = 340, top = !location.hash || location.hash == '#/', o = make(names(a, h)), rad = parseFloat(getComputedStyle(a).borderTopLeftRadius) || 20;
    const dx = r.left + r.width / 2 - W / 2, dy = r.top + r.height / 2 - Y / 2, big = a.querySelector('.pt-ph img')?.getAttribute('src'), an = (e, f, x = {}) => e.animate(f, { duration: T, easing: GO, fill: 'both', ...x });
    if (/\/[a-z]{3,}2?\.webp$/.test(big || '')) new Image().src = big.replace('.webp', '-l.webp');   // bo'lim tepasidagi katta surat oldindan yuklanadi
    const g = document.createElement('i'); g.className = 'cv-g'; g.appendChild(tint(a)); o.querySelector('.cv-d').after(g);
    const b = document.createElement('div'), c = a.cloneNode(true); b.className = a.parentNode.className.replace(/\b(rv|in|now)\b/g, '') + ' cv-t'; c.classList.remove('rv', 'in', 'now'); if (a.matches(':hover')) c.classList.add('hv'); c.removeAttribute('id'); c.style.cssText += `;position:absolute;margin:0;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;transform:none;animation:none;box-shadow:none;background:none`;
    c.querySelectorAll('img').forEach(i => { i.loading = 'eager'; i.decoding = 'sync' }); b.appendChild(c); g.after(b);
    an(o.querySelector('.cv-d'), [{ opacity: 0 }, { opacity: .5 }]);
    an(g, [{ transform: `translate(${r.left}px,${r.top}px) scale(${r.width / W},${r.height / Y})` }, { transform: 'none' }]);
    an(g, [{ borderRadius: `${rad * W / r.width}px / ${rad * Y / r.height}px` }, { borderRadius: '10px / 10px' }]);
    an(b, [{ transform: 'none' }, { transform: `translate(${-dx}px,${-dy}px)` }]); an(b, [{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0, offset: .66 }, { opacity: 0 }], { easing: 'linear' });
    const f = an(o.querySelector('.cv-f'), [{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], { easing: 'linear' }), w = o.querySelector('.cv-w'); an(w, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }]); an(w, [{ opacity: 0 }, { opacity: 0, offset: .56 }, { opacity: 1 }], { easing: 'linear' });
    await end(f, 1200); if (k != tk) return; g.remove(); b.remove(); location.hash = h; await wait(top ? 460 : 260);
    // sahifa yuklanib bo'lguncha parda turadi (8 soniyagacha), cho'zilsa ostida chiziq yuradi
    const t0 = Date.now(), im = () => document.querySelector('#app .bn-ph img'); while (k == tk && !$('#ldRe') && ((LD && Date.now() - t0 < 8e3) || (im() && !im().complete && Date.now() - t0 < 500))) { if (Date.now() - t0 > 350) o.classList.add('slow'); await wait(50) }
    if (k == tk) $('#ldRe') ? drop() : fade(o, 200);
  }
  // yangi sahifa chizib bo'lingan. Undagi qaysi kartochka eski sahifani (from) ochsa, o'sha kartochkaga qaytamiz
  async function back(from) {
    if (el || RM.matches || uav || !Element.prototype.animate || (IOS && Date.now() - clk > 1500)) return;   // iPhone'da barmoq bilan surib qaytilsa, Safari o'zi ko'rsatadi
    let a = null, n = 0; document.querySelectorAll('#app a.pt[href^="#/"]').forEach(x => { const h = x.getAttribute('href'); if (h.length > n && h != location.hash && (from == h || from.startsWith(h + '/'))) { a = x; n = h.length } }); if (!a) return;
    app.classList.remove('pg'); const k = ++tk, top = !location.hash || location.hash == '#/', o = make(names(a)), W = innerWidth, Y = innerHeight, f = o.querySelector('.cv-f'), w = o.querySelector('.cv-w'); f.style.opacity = w.style.opacity = 1;
    document.querySelectorAll('.rv').forEach(x => x.classList.add('in', 'now'));
    await paint(); await wait(top ? 320 : 160); if (k != tk) return; await end(w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, fill: 'forwards' }), 300); if (k != tk) return;
    const r = a.getBoundingClientRect(); fade(o, 190, 0); if (!a.isConnected || r.bottom < 40 || r.top > Y - 40) return;
    const s = Math.max(1.15, Math.min(W / r.width, Y / r.height) * .86); a.style.zIndex = 9;
    end(a.animate([{ transform: `translate(${W / 2 - r.left - r.width / 2}px,${Y / 2 - r.top - r.height / 2}px) scale(${s})` }, { transform: 'none' }], { duration: 330, easing: 'cubic-bezier(.25,.7,.2,1)' }), 900).then(() => a.style.zIndex = '');
  }
  addEventListener('click', () => clk = Date.now(), true); addEventListener('popstate', e => uav = !!e.hasUAVisualTransition);
  document.addEventListener('click', e => {
    const l = e.target.closest?.('a[href^="#/"]'), a = l?.closest('.pt'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button || e.target.closest('button,.x') || RM.matches || !l.animate || !a.querySelector('.pt-ph')) return;
    const h = l.getAttribute('href'); if (h == location.hash) return; e.preventDefault(); if (!el) open(a, h);
  });
  return { back, busy: () => H.classList.contains('cv') };
})();
