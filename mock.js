/* diePerspektive — TELC MOCK (B1), 2026-12-30: kod bilan ochiladigan to'liq imtihon (Lesen + Sprachbausteine, Hören, Schreiben, Sprechen).
   Bu fayl mashq.js dan KEYIN, app.js dan OLDIN ulanadi: yuklanishda faqat window.* ga tegadi, app.js funksiyalarini ishlash paytida chaqiradi.
   Test matni, javoblar va audio kaliti bu yerda YO'Q: ular bazada (mock.sql) turadi va faqat varianti ochiq odamga keladi. Vaqt va ball ham serverda. */
Object.assign(window.T2, {
  mkT: "telc B1 Mock|Пробный telc B1|telc B1 mock", mkTile: "4 qism, 300 ball. Kod bilan ochiladi|4 части, 300 баллов. Вход по коду|4 parts, 300 points. Opens with a code",
  mkSub: "To'liq imtihon haqiqiy vaqt va telc ballari bilan.|Полный экзамен с реальным временем и баллами telc.|The full exam with real timing and telc points.",
  mkLocal: "Mock faqat internet orqali ishlaydi.|Мок работает только онлайн.|The mock works online only.",
  // kod
  mkCodeT: "Kodni kiriting|Введите код|Enter your code", mkCodeS: "Mock faqat maxsus kod bilan ochiladi. Kodni admindan olasiz, u bir marta va faqat bitta akkauntda ishlaydi.|Мок открывается только по коду. Его выдаёт администратор, код одноразовый и работает в одном аккаунте.|The mock opens only with a code from the admin. It works once, on one account.",
  mkCodeN: "Yangi variant uchun kod|Код для нового варианта|Code for another test", mkCodeNs: "Har bir yangi variantga alohida kod kerak.|Для каждого нового варианта нужен отдельный код.|Each new test needs its own code.",
  mkOpen: "Ochish|Открыть|Open", mkAskT: "Kod yo'qmi? Admindan so'rang|Нет кода? Попросите у администратора|No code? Ask the admin", mkAskM: "Adminga xabar|Написать админу|Message admin", mkAskP: "Salom! Menga telc B1 mock uchun kod kerak.|Здравствуйте! Мне нужен код для пробного telc B1.|Hi! I need a code for the telc B1 mock.", mkAskL: "Saytdagi loginim: {u}|Мой логин на сайте: {u}|My username on the site: {u}",
  mkE_bad: "Bunday kod yo'q. Harf va raqamlarni tekshiring.|Такого кода нет. Проверьте буквы и цифры.|No such code. Check the letters and digits.", mkE_used: "Bu kod ishlatilgan.|Этот код уже использован.|This code has already been used.",
  mkE_none: "Sizda ochilmagan variant qolmagan. Kod ishlatilmadi, uni saqlab turing.|Новых вариантов для вас пока нет. Код не потрачен, сохраните его.|There is no new test for you yet. The code wasn't used, so keep it.", mkE_rate: "Juda ko'p xato urinish bo'ldi. Bir soatdan keyin yana kiriting.|Слишком много неверных попыток. Попробуйте через час.|Too many wrong attempts. Try again in an hour.",
  mkE_short: "Kod 8 ta belgidan iborat.|В коде 8 символов.|The code has 8 characters.", mkE_net: "Server javob bermadi. Internetni tekshirib, yana urinib ko'ring.|Сервер не ответил. Проверьте интернет и попробуйте ещё раз.|The server didn't answer. Check your internet and try again.",
  mkE_denied: "Bu variant sizga ochilmagan.|Этот вариант для вас закрыт.|This test isn't open for you.", mkRetry: "Qayta urinish|Повторить|Try again",
  // qoidalar
  mkRT: "Avval qoidalarni o'qing|Сначала прочитайте правила|Read the rules first", mkRok: "Kod qabul qilindi|Код принят|Code accepted",
  mkR1: "Faqat 1 ta variant|Только 1 вариант|One test only", mkR1s: "Istalgan variantni tanlaysiz. Tanlagandan keyin almashtirib bo'lmaydi, qolganlari yopiq turadi.|Вы выбираете любой вариант. После выбора поменять его нельзя, остальные остаются закрытыми.|Pick any test you like. You can't change it afterwards, and the others stay closed.",
  mkR2: "Vaqt to'xtamaydi|Время не останавливается|The clock never stops", mkR2s: "Sahifadan chiqib ketsangiz ham vaqt ketaveradi. Vaqt tugaguncha qaytib davom ettirasiz.|Время идёт, даже если вы вышли со страницы. Пока оно не вышло, можно вернуться и продолжить.|It keeps running even if you leave the page. You can come back and continue until it runs out.",
  mkR3: "Audio to'xtatilmaydi|Аудио не останавливается|The audio can't be paused", mkR3s: "Hören bo'limi xuddi imtihondagidek: audioni to'xtatib yoki orqaga qaytarib bo'lmaydi.|Hören проходит как на экзамене: запись нельзя остановить или перемотать.|Hören works like the real exam: no pausing and no rewinding.",
  mkR4: "Schreiben va Sprechen 1 marta|Schreiben и Sprechen один раз|Schreiben and Sprechen once", mkR4s: "Ularni AI telc B1 mezonlari bilan bir marta baholaydi, javob 1–10 daqiqada chiqadi. Lesen va Hören'ni istagancha qayta ishlaysiz.|ИИ оценивает их один раз по критериям telc B1, ответ приходит через 1–10 минут. Lesen и Hören можно проходить сколько угодно.|AI marks them once using the telc B1 criteria, and the result takes 1–10 minutes. You can redo Lesen and Hören as often as you like.",
  mkRw: "{n} soniya o'qing|Читайте ещё {n} с|Keep reading: {n} s", mkRgo: "Tushundim, tanlayman|Понятно, выбираю вариант|Got it, choose a test",
  mkPickT: "Variantni tanlang|Выберите вариант|Choose your test", mkPickS: "Faqat bittasini tanlay olasiz.|Можно выбрать только один.|You can choose only one.", mkPickQ: "{v} ni tanlaysizmi? Keyin almashtirib bo'lmaydi.|Выбрать {v}? Потом поменять нельзя.|Choose {v}? You can't change it later.",
  mkSoon: "Tez orada|Скоро|Coming soon", mkMine: "Mening variantlarim|Мои варианты|My tests", mkAll: "Variantlar|Варианты|Tests", mkClosed: "Yopiq|Закрыт|Closed", mkHave: "Sizda ochiq|Уже открыт|Already yours",
  // variant
  mkMin: "{n} daqiqa|{n} мин|{n} min", mkPts: "{n} ball|{n} баллов|{n} points", mkOnce: "1 marta|1 раз|once", 
  mkGo: "Boshlash|Начать|Start", mkCont: "Davom ettirish|Продолжить|Continue", mkRes: "Natija|Результат|Result", mkRe: "Qayta ishlash|Пройти ещё раз|Do it again", mkCheck: "AI tekshirsin|Проверить с ИИ|Check with AI",
  mkSum: "Umumiy natija|Общий результат|Total result", mkWr: "Yozma qism|Письменная часть|Written part", mkOr: "Og'zaki qism|Устная часть|Oral part", mkTot: "Jami|Всего|Total",
  mkNeed: "o'tish uchun {n}|нужно {n}|pass mark {n}", mkSumS: "Jami ball har bo'limning birinchi urinishidan hisoblanadi. O'tish uchun yozma qismda 135, og'zaki qismda 45 ball kerak.|Итог считается по первой попытке каждой части. Для сдачи нужно 135 баллов в письменной и 45 в устной части.|The total uses your first attempt at each part. To pass you need 135 points in the written part and 45 in the oral part.",
  mkPass: "O'tdingiz|Сдано|Passed", mkFail: "O'tish balliga yetmadi|Проходной балл не набран|Below the pass mark", mkPassW: "Yozma qismdan o'tdingiz|Письменная часть сдана|Written part passed", mkFailW: "Yozma qismda ball yetmadi|В письменной части не хватило баллов|Not enough points in the written part",
  mkG1: "sehr gut: a'lo|sehr gut: отлично|sehr gut: very good", mkG2: "gut: yaxshi|gut: хорошо|gut: good", mkG3: "befriedigend: qoniqarli|befriedigend: удовлетворительно|befriedigend: satisfactory", mkG4: "ausreichend: yetarli|ausreichend: достаточно|ausreichend: sufficient",
  mkN: "{n}-urinish|Попытка {n}|Attempt {n}", mkTries: "Urinishlar|Попытки|Attempts",
  // boshlashdan oldin
  mkIt: "{n} ta savol|{n} вопросов|{n} questions", mkILes: "90 daqiqani beshta topshiriqqa o'zingiz taqsimlaysiz. Javoblar o'zi saqlanib boradi.|90 минут на пять заданий распределяете сами. Ответы сохраняются автоматически.|You decide how to split 90 minutes between five tasks. Answers save by themselves.",
  mkIHor: "Audio boshidan oxirigacha to'xtamasdan ketadi, keyin javoblarni ko'rib chiqishga 1 daqiqa qoladi. Naushnik taqing.|Запись идёт без остановки, после неё остаётся 1 минута на проверку. Наденьте наушники.|The audio plays straight through, then you have 1 minute to check your answers. Use headphones.",
  mkISch: "Xatga javob yozasiz: to'rtta punkt, kamida 100 ta so'z. AI bir marta tekshiradi, shuning uchun topshirishdan oldin qayta o'qing.|Вы пишете ответ на письмо: четыре пункта, не меньше 100 слов. ИИ проверяет один раз, поэтому перечитайте текст перед сдачей.|You answer a letter: four points, at least 100 words. AI checks it once, so read it again before you hand it in.",
  mkAuL: "Audio yuklanmoqda: {n}%|Загрузка аудио: {n}%|Loading audio: {n}%", mkAuOk: "Audio tayyor|Аудио готово|Audio ready", mkAuE: "Audio yuklanmadi.|Аудио не загрузилось.|The audio didn't load.", mkAuT: "Ovozni sinash|Проверить звук|Test the sound", mkAuTs: "Eshitilyaptimi? Ovoz balandligini hozir sozlab oling.|Слышно? Настройте громкость сейчас.|Can you hear it? Set the volume now.",
  mkBusy: "Avval boshlangan bo'limni tugating: {v}|Сначала завершите начатую часть: {v}|Finish the part you started first: {v}", mkOnceE: "Bu bo'lim faqat bir marta ishlanadi.|Эта часть проходится только один раз.|You can do this part only once.",
  mkStQ: "Vaqt boshlanadi va to'xtamaydi. Boshlaymizmi?|Время пойдёт и не остановится. Начинаем?|The clock will start and won't stop. Ready?",
  // ishlash
  mkFin: "Topshirish|Сдать|Hand in", mkFinQ: "{v} bo'limini topshirasizmi?|Сдать часть «{v}»?|Hand in {v}?", mkMiss: "Javobsiz savollar: {n}|Без ответа: {n}|Unanswered: {n}", mkFinL: "Hali {t} vaqt bor.|Осталось ещё {t}.|You still have {t}.",
  mkFinO: "Bu bo'limni qayta yozib bo'lmaydi.|Эту часть нельзя написать заново.|You can't redo this part.", mkFew: "Matnda {n} ta so'z bor, kamida 100 ta kerak.|В тексте {n} слов, нужно не меньше 100.|Your text has {n} words; you need at least 100.",
  mkPrev: "Oldingi|Назад|Previous", mkNext: "Keyingi|Дальше|Next", mkPickH: "Sarlavhani tanlang|Выберите заголовок|Choose a heading", mkPickA: "E'lonni tanlang|Выберите объявление|Choose an advert", mkNoAd: "Mos e'lon yo'q|Подходящего объявления нет|No advert fits", mkClr: "Tanlovni bekor qilish|Снять выбор|Clear", mkDup: "{k} ikki marta tanlangan|{k} выбрано дважды|{k} is used twice", mkAds: "E'lonlar a–l|Объявления a–l|Adverts a–l",
  mkSaved: "Saqlandi|Сохранено|Saved", mkOff: "Internet yo'q. Javoblar qurilmada turibdi|Нет интернета. Ответы сохранены на устройстве|Offline. Answers are kept on this device", mkUp: "Vaqt tugadi, bo'lim topshirildi.|Время вышло, часть сдана.|Time's up. This part has been handed in.",
  mkLeave: "Vaqt ketyapti. Istalgan payt qaytib davom ettirasiz.|Время идёт. Можно вернуться и продолжить.|The clock is running. Come back any time to continue.", mkBar: "Mock davom etyapti: {v}|Мок продолжается: {v}|Mock in progress: {v}", mkBack: "Qaytish|Вернуться|Go back",
  mkAuGo: "Audioni davom ettirish|Продолжить аудио|Continue the audio", mkAuGoS: "Audio to'xtab qoldi. Imtihondagidek hozir kelgan joyidan davom etadi.|Запись остановилась. Она продолжится с текущего места, как на экзамене.|The audio stopped. It continues from where the exam is now.", mkAuEnd: "Audio tugadi. Javoblarni tekshirib, topshiring.|Запись закончилась. Проверьте ответы и сдайте.|The audio has ended. Check your answers and hand in.",
  mkW: "{n} so'z|{n} слов|{n} words", mkWn: "kamida 100|минимум 100|at least 100", mkWph: "Javobingizni shu yerga yozing|Пишите ответ здесь|Write your answer here", mkTask: "Topshiriq|Задание|Task",
  // natija
  mkYou: "Siz: {x}|Вы: {x}|You: {x}", mkRight: "To'g'ri javob: {x}|Верный ответ: {x}|Correct answer: {x}", mkNoA: "Javob berilmagan|Нет ответа|No answer", mkTx: "Matn|Текст|Text", mkScr: "Audio matni|Текст аудио|Transcript", mkHear: "Shu joyini eshitish|Прослушать это место|Listen to this part", mkRev: "Javoblar tahlili|Разбор ответов|Review",
  mkVk: "Kalit so'zlar|Ключевые слова|Key words", mkVm: "Belgilarim|Мои отметки|My marks", mkVo: "Belgisiz|Без отметок|Plain", mkVs: "Yashil joylar to'g'ri javobni ko'rsatadi, yonidagi raqam savol raqami.|Зелёные места ведут к верному ответу, цифра рядом: номер вопроса.|The green parts lead to the right answer, the number is the question number.",
  mkNoS: "Audioda bu haqda gapirilmagan, shuning uchun javob: falsch.|В аудио об этом не говорится, поэтому ответ: falsch.|The audio does not mention this, so the answer is falsch.",
  mkNextP: "Keyingi bo'lim: {v}|Следующая часть: {v}|Next part: {v}", mkEmpty: "Matn yozilmagan. Imkoniyatingiz saqlanib qoldi, bo'limni qaytadan boshlashingiz mumkin.|Текст не написан. Попытка сохранилась, часть можно начать заново.|Nothing was written. Your attempt is still there, so you can start again.", mkEmptyS: "Suhbat bo'lmadi. Imkoniyatingiz saqlanib qoldi, bo'limni qaytadan boshlashingiz mumkin.|Разговора не было. Попытка сохранилась, часть можно начать заново.|There was no conversation. Your attempt is still there, so you can start again.",
  mkAiW: "AI tekshiryapti. Javob 1–10 daqiqa ichida chiqadi.|ИИ проверяет. Ответ придёт через 1–10 минут.|AI is checking. The result takes 1–10 minutes.", mkAiW2: "Sahifani yopib qo'ysangiz ham bo'ladi, natija shu yerda turadi.|Страницу можно закрыть, результат появится здесь.|You can close this page. The result will be here.",
  mkUpS: "Ovozingiz yuborilyapti, sahifani yopmang…|Отправляем запись, не закрывайте страницу…|Sending your recording, keep this page open…", mkAiT: "AI javobi topshirganingizdan keyin 1–10 daqiqa ichida chiqadi.|Ответ ИИ придёт через 1–10 минут после сдачи.|The AI result comes 1–10 minutes after you hand in.", mkAiRd: "Natija tayyor|Результат готов|Your result is ready", mkAiE: "AI hozir javob bermadi. Imkoniyatingiz yo'qolmadi, birozdan keyin qayta bosing.|ИИ сейчас не ответил. Попытка не потрачена, нажмите ещё раз чуть позже.|AI didn't answer. You haven't lost your attempt; try again in a moment.",
  mkCr1: "Topshiriq bajarilishi|Выполнение задания|Task completion", mkCr2: "Matn qurilishi|Построение текста|Text structure", mkCr3: "To'g'rilik|Правильность|Accuracy", mkLp: "To'rtta punkt|Четыре пункта|The four points", mkErr: "Xatolar|Ошибки|Mistakes", mkFix: "To'g'rilangan matn|Исправленный текст|Corrected text", mkTip: "Maslahatlar|Советы|Tips", mkOwn: "Sizning matningiz|Ваш текст|Your text",
  // Sprechen
  mkISpr: "Siz Elena ismli sherik bilan gaplashasiz, uning o'rnida AI gapiradi. Avval 20 daqiqa tayyorlanasiz, keyin uch qismda nemischa suhbatlashasiz.|Вы разговариваете с партнёршей по имени Елена, за неё говорит ИИ. Сначала 20 минут подготовки, затем разговор на немецком из трёх частей.|You talk to a partner called Elena, voiced by AI. First you prepare for 20 minutes, then you speak German in three parts.",
  mkSpP: "Tayyorgarlik|Подготовка|Preparation", mkSpQ: "Tinch joy toping va naushnik taqing.|Найдите тихое место и наденьте наушники.|Find a quiet place and use headphones.", mkMic: "Mikrofonni sinash|Проверить микрофон|Test the microphone", mkMicS: "Bir-ikki so'z ayting.|Скажите пару слов.|Say a few words.", mkMicF: "Boshlash uchun avval mikrofonni sinang.|Чтобы начать, сначала проверьте микрофон.|Test your microphone first, then you can start.", mkMicOk: "Ovozingiz eshitilyapti|Вас хорошо слышно|We can hear you",
  mkMicNo: "Mikrofonga ruxsat yo'q. Brauzer yoki telefon sozlamalarida ruxsat bering va qayta bosing.|Нет доступа к микрофону. Разрешите его в настройках браузера или телефона и нажмите ещё раз.|The microphone is blocked. Allow it in your browser or phone settings and try again.", mkMicOld: "Bu yerda mikrofon ochilmaydi. Ilovani yangilang yoki saytni brauzerda oching.|Здесь микрофон недоступен. Обновите приложение или откройте сайт в браузере.|The microphone isn't available here. Update the app or open the site in a browser.",
  mkSpNote: "Qaydlar|Заметки|Notes", mkSpNoteP: "Kalit so'zlarni yozib oling, suhbat paytida ko'rinib turadi|Запишите ключевые слова, они будут видны во время разговора|Write down key words, you will see them while you talk", mkSpGo: "Tayyorman, boshlaymiz|Я готов, начинаем|I'm ready, start", mkSpT: "{n}-qism|Часть {n}|Part {n}", mkSpStart: "Suhbatni boshlash|Начать разговор|Start talking", mkSpDone: "{n}-qism tugadi|Часть {n} окончена|Part {n} is over",
  mkSpEnd: "Qismni tugatish|Закончить часть|End this part", mkSpEndQ: "Bu qismni tugatasizmi? Unga qaytib bo'lmaydi.|Закончить эту часть? Вернуться к ней будет нельзя.|End this part? You can't come back to it.", mkSpConn: "Ulanyapti…|Соединяем…|Connecting…", mkSpA: "Elena gapiryapti|Говорит Елена|Elena is speaking", mkSpU: "Siz gapiring|Говорите|Your turn", mkSpH: "Eshityapti…|Слушает вас…|Listening…", mkSpR: "Aloqa uzildi, qayta ulanyapti…|Связь прервалась, подключаемся снова…|Connection lost, reconnecting…",
  mkS_net: "Internet uzildi. Ulanib, yana bosing.|Пропал интернет. Подключитесь и нажмите ещё раз.|You're offline. Reconnect and try again.", mkS_auth: "Akkauntga kirish muddati tugagan. Qayta kiring, mock shu joyidan davom etadi.|Вход в аккаунт устарел. Войдите снова, мок продолжится с этого места.|Your sign-in has expired. Sign in again and the mock continues from here.", mkS_busy: "Elena hozir band. Bir daqiqadan keyin yana bosing.|Елена сейчас занята. Нажмите ещё раз через минуту.|Elena is busy right now. Try again in a minute.",
  mkS_ws: "Ovozli serverga ulanib bo'lmadi. VPN yoqilgan bo'lsa o'chiring yoki boshqa internetga ulaning.|Не удалось подключиться к голосовому серверу. Отключите VPN или попробуйте другую сеть.|Couldn't reach the voice server. Turn off your VPN or try another network.", mkS_lives: "Ulanish urinishlari tugadi. Adminga yozing.|Попытки подключения закончились. Напишите администратору.|There are no connection attempts left. Message the admin.", mkS_time: "Vaqt tugadi.|Время вышло.|Time is up.",
  mkSKeep: "Suhbat vaqtingiz kamaymaydi.|Время разговора не уменьшится.|You won't lose any speaking time.", mkSIn: "Qayta kirish|Войти снова|Sign in again", mkSC: "Ovozingiz eshitilyapti. Endi Elena bilan aloqa tekshirilyapti…|Вас слышно. Проверяем связь с Еленой…|We can hear you. Now checking the connection to Elena…", mkSOk: "Mikrofon va aloqa ishlayapti|Микрофон и связь работают|Your microphone and connection work", mkSAg: "Aloqani qayta tekshirish|Проверить связь ещё раз|Check the connection again", mkSpPtt: "Atrof shovqinli: tugma bilan gapiraman|Вокруг шумно: буду говорить по кнопке|It's noisy here: I'll use a button to talk", mkSpTalk: "Gapirish|Говорить|Talk", mkSpStop: "Gapirib bo'ldim|Я закончил|I'm done", mkSpTalkS: "Tugmani bosib gapiring|Нажмите кнопку и говорите|Press the button and speak",
  mkSpTime: "Tayyorgarlik vaqti tugadi, suhbatni boshlang.|Время подготовки вышло, начинайте разговор.|Preparation time is over. Start the conversation.", mkSpLog: "Suhbat matni|Текст разговора|Transcript", mkSpMe: "Siz|Вы|You", mkSpNoA: "Ovoz yozuvi topilmadi, shuning uchun talaffuz baholanmadi.|Запись голоса не найдена, поэтому произношение не оценено.|The recording wasn't found, so pronunciation wasn't marked.",
  mkCrA: "Ifoda|Выразительность|Expression", mkCrT1: "Topshiriq|Задание|Task", mkCrF: "To'g'rilik|Правильность|Accuracy", mkCrP: "Talaffuz|Произношение|Pronunciation",
  mkPvT: "Matningiz tekshirish uchun Google Gemini AI'ga yuboriladi.|Ваш текст отправляется на проверку в ИИ Google Gemini.|Your text is sent to Google Gemini AI for marking.", mkPvV: "Ovozingiz suhbat va baholash uchun Google Gemini AI'ga yuboriladi.|Ваш голос передаётся в ИИ Google Gemini для разговора и оценки.|Your voice is sent to Google Gemini AI for the conversation and the marking.",
  mkAiN: "AI bahosi taxminiy, haqiqiy imtihonda ikki nafar imtihon oluvchi baholaydi.|Оценка ИИ приблизительная: на экзамене работу проверяют два экзаменатора.|The AI mark is approximate. In the real exam two examiners mark your work."
});

const MKP = ['lesen', 'hoeren', 'schreiben', 'sprechen'], MKV = n => 'Mock ' + n;
const MKI = { lesen: { ic: 'read', de: 'Lesen und Sprachbausteine', min: 90, max: 105, sub: 'mkILes' }, hoeren: { ic: 'listen', de: 'Hören', min: 22, max: 75, sub: 'mkIHor' }, schreiben: { ic: 'pen', de: 'Schreiben', min: 30, max: 45, once: 1, sub: 'mkISch' }, sprechen: { ic: 'mic', de: 'Sprechen', min: 35, max: 75, once: 1, sub: 'mkISpr' } };
// topshiriqlar: [content kaliti, menyudagi nomi, to'liq nomi, birinchi va oxirgi savol]
const MKS = {
  lesen: [['t1', 'Lesen 1', 'Leseverstehen, Teil 1', 1, 5], ['t2', 'Lesen 2', 'Leseverstehen, Teil 2', 6, 10], ['t3', 'Lesen 3', 'Leseverstehen, Teil 3', 11, 20], ['s1', 'Sprachb. 1', 'Sprachbausteine, Teil 1', 21, 30], ['s2', 'Sprachb. 2', 'Sprachbausteine, Teil 2', 31, 40]],
  hoeren: [['t1', 'Teil 1', 'Hörverstehen, Teil 1', 41, 45], ['t2', 'Teil 2', 'Hörverstehen, Teil 2', 46, 55], ['t3', 'Teil 3', 'Hörverstehen, Teil 3', 56, 60]]
};
const mkPt = n => n <= 10 ? 5 : n <= 20 ? 2.5 : n <= 40 ? 1.5 : n <= 45 ? 5 : n <= 55 ? 2.5 : 5, mkRange = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const mkF = x => x == null ? '–' : String(Math.round(x * 10) / 10).replace('.', LANG == 'en' ? '.' : ','), mkTm = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ':' + p2(m) : m) + ':' + p2(s % 60) };
const mkKey = () => 'mz_mk_' + ME;
let MKH = null, MK = null, MKT = null, MKA = null, MKQ = false;
async function mkR(fn, a) { const r = await SB.rpc(fn, a); if (r.error) throw r.error; return r.data }
const mkErr = e => { const m = String(e?.message || e); return /mock_denied|not_found|forbidden/.test(m) ? t('mkE_denied') : t('mkE_net') };
function mkFail(e, again) { app.innerHTML = `<div class="card"><p class="bad" style="margin-top:0">${mkErr(e)}</p><p class="row" style="gap:8px;margin-bottom:0"><button type="button" id="mkAg">${t('mkRetry')}</button><a class="btn alt" href="#/mock">${t('back')}</a></p></div>`; $('#mkAg').onclick = again }
async function mkLoad() { MKH = await mkR('mock_home'); MKH.at = Date.now(); const r = MKH.parts.find(p => p.left != null), l = LS(mkKey(), null); if (r) jset(mkKey(), { ...(l?.id == r.id ? l : {}), id: r.id, mock: r.mock, part: r.part, end: Date.now() + r.left * 1000 }); else try { localStorage.removeItem(mkKey()) } catch { } return MKH }
const mkParts = (n, p) => (MKH?.parts || []).filter(x => x.mock == n && (!p || x.part == p));

function mockRoute(p, q) {
  clearInterval(MKT); mkSheetX();
  if (!SB) return app.innerHTML = `<div class="card">${t('mkLocal')}</div>`;
  if (p == 'run') return mkRun();
  if (p == 'r') return mkResult(+q);
  if (p == 'codes') return ALV >= 2 ? mkCodes() : location.replace('#/mock');
  if (p == 'k') return mkHome(q);
  if (/^\d+$/.test(p || '')) return MKI[q] ? mkIntro(+p, q) : mkVariant(+p);
  mkHome();
}
const mkHead = (side = '') => sHead('telc', 'Modelltest', t('mkT'), t('mkSub'), side);
const mkWait = () => { app.innerHTML = mkHead() + '<p class="mute">…</p>' };

/* ---------- kirish: kod, qoidalar (10 soniya), variant tanlash ---------- */
const mkCodeF = v => { const s = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); return s.length > 4 ? s.slice(0, 4) + '-' + s.slice(4) : s };
const mkCodeBox = (pre, more) => `<form class="card mk-code${more ? ' sm' : ''}" id="mkC" novalidate><span class="mk-ci">${ic('key')}</span><div class="mk-ct"><h2>${t(more ? 'mkCodeN' : 'mkCodeT')}</h2><p>${t(more ? 'mkCodeNs' : 'mkCodeS')}</p></div>
  <div class="mk-cf"><input type="text" id="mkCi" value="${esc(mkCodeF(pre))}" placeholder="ABCD-2345" maxlength="9" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" inputmode="text" aria-label="${t('mkCodeT')}" aria-describedby="mkCe"><button class="cta">${t('mkOpen')}${ic('right')}</button></div>
  <p class="bad mk-ce" id="mkCe" role="alert"></p><div class="mk-ask"><b>${t('mkAskT')}</b><p><button type="button" class="alt" id="mkAm">${ic('mail')}${t('mkAskM')}</button><a class="btn alt" id="mkAt" href="${mkTgA()}" target="_blank" rel="noopener">${ic('send')}Telegram</a></p></div></form>`;
// kod so'rash: saytdagi adminga xabar yoki Telegram (manzili admin paneldagi sozlamadan). Matn tayyor yozilgan bo'ladi
let MKTG = 'https://t.me/diePerspektive_admin';
const mkTgA = () => MKTG + (MKTG.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(t('mkAskP') + ' ' + t('mkAskL', { u: ME }));
function mkCodeBind() {
  const f = $('#mkC'), i = $('#mkCi'); if (!f) return;
  $('#mkAm').onclick = () => { MSGPRE = t('mkAskP'); location.hash = '#/msg/s' };
  SB.from('site_settings').select('value').eq('key', 'support_telegram').maybeSingle().then(r => { const v = r.data?.value; if (!/^https:\/\/t\.me\/\w+/.test(v || '')) return; MKTG = v; const a = $('#mkAt'); if (a) a.href = mkTgA() }, () => { });
  i.oninput = () => { const at = i.selectionStart == i.value.length, v = mkCodeF(i.value); if (v != i.value) { i.value = v; if (at) i.setSelectionRange(v.length, v.length) } $('#mkCe').textContent = '' };
  f.onsubmit = async e => {
    e.preventDefault(); const c = i.value.replace(/[^A-Z0-9]/gi, ''), er = $('#mkCe'); if (c.length != 8) { er.textContent = t('mkE_short'); return i.focus() }
    const b = f.querySelector('.cta'); b.disabled = true;
    try { const r = await withBusy(mkR('mock_redeem', { p_code: c })); if (r.err) { er.textContent = t('mkE_' + r.err); hap('bad'); b.disabled = false; return i.select() } hap('ok'); if (location.hash != '#/mock') history.replaceState(null, '', '#/mock'), HNOW = '#/mock'; mkHome() }
    catch (x) { er.textContent = mkErr(x); b.disabled = false }
  };
}
const mkCardV = (n, o) => `<${o.href ? `a href="${o.href}"` : o.pick ? `button type="button" data-pv="${n}"` : 'div'} class="mk-v${o.on ? ' on' : ''}"><b>${MKV(n)}</b><small>${o.s}</small>${ic(o.on ? o.href ? 'right' : 'cr' : o.ic || 'lock')}</${o.href ? 'a' : o.pick ? 'button' : 'div'}>`;
const mkVs = f => { const T = MKH.total, on = new Map(MKH.mocks.map(m => [m.id, m])); return `<div class="mk-vs">${mkRange(1, Math.max(T, ...on.keys(), 1)).map(n => mkCardV(n, f(n, on.get(n)))).join('')}</div>` };
const mkVSub = n => { const s = mkTotal(n); return s.done ? `${mkF(s.sum)} / ${s.max}` : 'telc Deutsch B1' };
async function mkHome(pre = '') {
  const h = location.hash; if (!MKH) mkWait();
  try { await mkLoad() } catch (e) { if (location.hash == h) mkFail(e, () => mkHome(pre)); return }
  if (location.hash != h) return; const d = MKH, adm = d.lvl >= 2, open = d.mocks.filter(m => m.open);
  if (d.pick && !adm) return mkRules();
  app.innerHTML = `${mkHead()}${mkRunCard()}${adm ? `<div class="card mk-adm"><span class="mk-ci">${ic('ticket')}</span><div class="mk-ct"><h2>Mock kodlari</h2><p>Har bir kod bitta odamga bitta variantni ochadi.</p></div><p class="row" style="gap:8px;margin:0"><a class="btn" href="#/mock/codes">${ic('add')}Kod yaratish</a></p></div>` : ''}
  ${adm ? `<h2 class="sec-h">${t('mkAll')}</h2>${mkVs((n, m) => m ? { on: 1, href: '#/mock/' + n, s: mkVSub(n) + (m.active ? '' : ' · yashirin') } : { s: t('mkSoon') })}` : open.length ? `<h2 class="sec-h">${t('mkMine')}</h2>${mkVs((n, m) => m?.open ? { on: 1, href: '#/mock/' + n, s: mkVSub(n) } : { s: t(m ? 'mkClosed' : 'mkSoon') })}${mkCodeBox(pre, 1)}` : mkCodeBox(pre)}`;
  mkCodeBind(); if (pre && $('#mkCi')) $('#mkCi').scrollIntoView({ block: 'center' });
}
function mkRules() {
  const L = [['ticket', 1], ['timer', 2], ['listen', 3], ['pen', 4]], end = Date.now() + MKH.pick.left * 1000;
  app.innerHTML = `${mkHead()}<section class="card mk-ru"><p class="mk-ok">${ic('ok')}${t('mkRok')}</p><h2>${t('mkRT')}</h2><ul>${L.map(([i, k]) => `<li><span>${ic(i)}</span><div><b>${t('mkR' + k)}</b><p>${t(`mkR${k}s`)}</p></div></li>`).join('')}</ul>
  <button type="button" class="cta" id="mkRg" disabled><i id="mkRf"></i><span id="mkRt"></span></button></section><section id="mkPk" hidden><h2 class="sec-h">${t('mkPickT')}</h2><p class="mute mk-ps">${t('mkPickS')}</p>${mkVs((n, m) => m?.open ? { s: t('mkHave'), ic: 'check' } : m?.active ? { on: 1, pick: 1, s: 'telc Deutsch B1' } : { s: t('mkSoon') })}</section>`;
  const b = $('#mkRg'), tick = () => { const s = Math.ceil((end - Date.now()) / 1000); if (!b.isConnected) return clearInterval(MKT); if (s > 0) { $('#mkRt').textContent = t('mkRw', { n: s }); $('#mkRf').style.transform = `scaleX(${1 - (end - Date.now()) / 10000})`; return } clearInterval(MKT); $('#mkRf').style.transform = 'scaleX(1)'; b.disabled = false; b.classList.add('rdy'); $('#mkRt').innerHTML = t('mkRgo') + ic('right'); hap('ok') };
  MKT = setInterval(tick, 200); tick();
  b.onclick = () => { b.hidden = true; const p = $('#mkPk'); p.hidden = false; p.scrollIntoView({ behavior: 'smooth', block: 'start' }) };
  app.onclick = async e => { const v = e.target.closest('[data-pv]'); if (!v || v.disabled) return; const n = +v.dataset.pv; if (!(await ask(t('mkPickQ', { v: MKV(n) })))) return;
    try { const r = await withBusy(mkR('mock_pick', { p_mock: n })); if (r.err == 'wait') return toast(t('mkRw', { n: 2 })); if (r.err && r.err != 'have') { toast(t('mkE_net')); return mkHome() } hap('ok'); MKH = null; location.hash = '#/mock/' + n } catch (x) { toast(mkErr(x)) } };
}

/* ---------- variant sahifasi: 4 qism va umumiy natija ---------- */
function mkTotal(n) {   // birinchi urinishlar bo'yicha
  const f = {}, r = { wr: 0, or: 0, sum: 0, max: 0, done: 0 }; mkParts(n).forEach(p => { if (p.score != null && !f[p.part] && p.n == 1) f[p.part] = p });
  MKP.forEach(p => { if (!f[p]) return; r.done++; r.max += MKI[p].max; r.sum += +f[p].score; r[p == 'sprechen' ? 'or' : 'wr'] += +f[p].score }); r.f = f; r.wd = !!(f.lesen && f.hoeren && f.schreiben); r.all = r.done == 4; return r;
}
const mkGrade = s => s >= 270 ? 'mkG1' : s >= 240 ? 'mkG2' : s >= 210 ? 'mkG3' : 'mkG4';
const mkMins = (n, p) => p == 'hoeren' && +MKH?.mocks.find(x => x.id == n)?.hmin || MKI[p].min;   // audio har variantda boshqa uzunlikda
const mkRunCard = () => { const r = (MKH?.parts || []).find(p => p.left != null && Date.now() < MKH.at + p.left * 1000); return r ? `<a class="card mk-rc" href="#/mock/run"><span class="mk-ci">${ic('timer')}</span><div class="mk-ct"><b>${t('mkBar', { v: `${MKV(r.mock)}, ${MKI[r.part].de}` })}</b><p>${t('mkLeave')}</p></div><span class="cta sm">${t('mkCont')}</span></a>` : '' };
async function mkVariant(n) {
  const h = location.hash; if (!MKH) mkWait();
  try { await mkLoad() } catch (e) { if (location.hash == h) mkFail(e, () => mkVariant(n)); return }
  if (location.hash != h) return; const m = MKH.mocks.find(x => x.id == n); if (!m?.open) { toast(t('mkE_denied')); return location.replace('#/mock') }
  const T = mkTotal(n), run = MKH.parts.find(p => p.left != null);
  const card = p => { const I = MKI[p], xs = mkParts(n, p).filter(x => x.status != 'empty'), r = xs.find(x => x.left != null), last = [...xs].reverse().find(x => x.left == null), f = T.f[p], href = `#/mock/${n}/${p}`;
    const st = last && last.status == 'saved' || last?.status == 'error' ? `<span class="chip2">${t('mkCheck')}</span>` : last?.status == 'pending' ? `<span class="chip2">${ic('hour')}AI · ${t('dlMin', { n: '1–10' })}</span>` : '';
    return `<article class="mk-p${r ? ' run' : f ? ' dn' : ''}"><header><span class="mk-pi">${ic(I.ic)}</span><div><h3 lang="de">${I.de}</h3><p>${t('mkMin', { n: mkMins(n, p) })} · ${t('mkPts', { n: I.max })}${I.once ? ' · ' + t('mkOnce') : ''}</p></div></header>
      ${f ? `<div class="mk-ps2"><b>${mkF(f.score)}</b><span>/ ${I.max}</span><div class="bar"><i style="width:${Math.round(100 * f.score / I.max)}%"></i></div></div>` : `<div class="mk-ps2 no">${st}</div>`}
      <footer>${r ? `<a class="btn" href="#/mock/run">${t('mkCont')}</a>` : last ? `<a class="btn${last.score == null ? '' : ' alt'}" href="#/mock/r/${last.id}">${t(last.score == null ? 'mkCheck' : 'mkRes')}</a>${I.once ? '' : `<a class="btn alt" href="${href}">${t('mkRe')}</a>`}` : `<a class="btn" href="${href}">${t('mkGo')}</a>`}</footer></article>` };
  const verdict = T.all ? (T.wr >= 135 && T.or >= 45 ? `<p class="mk-vd ok">${ic('ok')}<b>${t('mkPass')}</b> ${t(mkGrade(T.sum))}</p>` : `<p class="mk-vd bad">${ic('alert')}<b>${t('mkFail')}</b></p>`) : T.wd ? `<p class="mk-vd ${T.wr >= 135 ? 'ok' : 'bad'}">${ic(T.wr >= 135 ? 'ok' : 'alert')}<b>${t(T.wr >= 135 ? 'mkPassW' : 'mkFailW')}</b></p>` : '';
  const line = (l, v, mx, need) => `<div class="mk-ln"><span>${l}<small>${t('mkNeed', { n: need })}</small></span><div class="bar"><i class="${v >= need ? 'g' : ''}" style="width:${100 * v / mx}%"></i><u style="left:60%"></u></div><b>${mkF(v)}<small> / ${mx}</small></b></div>`;
  const more = MKH.parts.filter(p => p.mock == n && p.score != null && p.n > 1);
  app.innerHTML = `${sHead('telc', 'telc Deutsch B1', MKV(n), t('mkSub'), T.done ? tile(`${mkF(T.sum)}<small>/${T.max}</small>`, t('mkTot')) : '')}${run && run.mock != n ? mkRunCard() : ''}
  <div class="mk-ps4">${MKP.map(card).join('')}</div>
  ${T.done ? `<section class="card mk-sm"><h2>${t('mkSum')}</h2>${verdict}${line(t('mkWr'), T.f.lesen || T.f.hoeren || T.f.schreiben ? T.wr : null, 225, 135)}${line(t('mkOr'), T.f.sprechen ? T.or : null, 75, 45)}<p class="mute">${t('mkSumS')}</p></section>` : ''}
  ${more.length ? `<section class="card"><h2>${t('mkTries')}</h2><ul class="mk-mr">${more.map(p => `<li><a href="#/mock/r/${p.id}"><span><b>${MKI[p.part].de.split(' ')[0]}, ${t('mkN', { n: p.n })}</b><small>${fmt(p.started)}</small></span><strong>${mkF(p.score)}<small> / ${p.max}</small></strong>${ic('cr')}</a></li>`).join('')}</ul></section>` : ''}`;
}

/* ---------- bo'limni boshlash ---------- */
async function mkIntro(n, p) {
  const h = location.hash, I = MKI[p]; if (!MKH) { mkWait(); try { await mkLoad() } catch (e) { if (location.hash == h) mkFail(e, () => mkIntro(n, p)); return } if (location.hash != h) return }
  if (!MKH.mocks.find(x => x.id == n)?.open) return location.replace('#/mock');
  const xs = mkParts(n, p), run = xs.find(x => x.left != null); if (run) return location.replace('#/mock/run'); if (I.once && xs.some(x => x.status != 'empty')) return location.replace('#/mock/r/' + xs.find(x => x.status != 'empty').id);
  if (p == 'sprechen') return mkSpIntro(n);
  const rows = (MKS[p] || []).map(([, , ttl, a, b]) => `<li><span lang="de">${ttl}</span><small>${t('mkIt', { n: b - a + 1 })}</small><b>${t('mkPts', { n: mkF((b - a + 1) * mkPt(a)) })}</b></li>`).join('');
  app.innerHTML = `<section class="card mk-in"><p class="mk-k">${MKV(n)} · telc Deutsch B1</p><h1 lang="de">${I.de}</h1><p class="mk-mt"><span>${ic('clock')}${t('mkMin', { n: mkMins(n, p) })}</span><span>${ic('target')}${t('mkPts', { n: I.max })}</span>${I.once ? `<span>${ic('info')}${t('mkOnce')}</span>` : ''}</p><p>${t(I.sub)}</p>${rows ? `<ul class="mk-tl">${rows}</ul>` : ''}
  ${p == 'hoeren' ? `<div class="mk-al" id="mkAl"><p id="mkAs" class="mute">${t('mkAuL', { n: 0 })}</p><div class="bar"><i id="mkAb" style="width:0"></i></div><p class="row" style="gap:10px;margin:12px 0 0"><button type="button" class="alt" id="mkTs">${ic('vol')} ${t('mkAuT')}</button><span class="mute" id="mkTn"></span></p></div>` : ''}
  ${p == 'schreiben' ? `<p class="mk-wt">${ic('hour')}${t('mkAiT')}</p><p class="mute mk-pv">${t('mkPvT')}</p>` : ''}<p class="bad" id="mkIe" role="alert"></p><p class="mk-gb"><button type="button" class="cta" id="mkSt"${p == 'hoeren' ? ' disabled' : ''}>${t('mkGo')}${ic('right')}</button></p></section>`;
  $('#mkSt').onclick = () => mkStart(n, p);
  if (p == 'hoeren') {
    $('#mkTs').onclick = () => { TYA = TYA || new Audio(); TYA.src = 'audio/h/' + (HRL[0]?.id || 'h1-1-01') + '.mp3'; TYA.play().catch(() => { }); $('#mkTn').textContent = t('mkAuTs') };
    const go = () => mkAudio(n, x => { const s = $('#mkAs'), b = $('#mkAb'); if (s && location.hash == h) { s.textContent = t('mkAuL', { n: x }); b.style.width = x + '%' } }).then(() => { if (location.hash != h) return; $('#mkAs').innerHTML = `<span class="ok">${ic('ok')}${t('mkAuOk')}</span>`; $('#mkAb').style.width = '100%'; $('#mkSt').disabled = false })
      .catch(() => { if (location.hash != h) return; $('#mkAs').innerHTML = `<span class="bad">${t('mkAuE')}</span> <button type="button" class="alt sm" id="mkAgn">${t('mkRetry')}</button>`; $('#mkAgn').onclick = go }); go();
  }
}
async function mkStart(n, p) {
  const b = $('#mkSt'), er = $('#mkIe'), A = p == 'hoeren' ? MKA?.el : null; if (TYA) TYA.pause();
  if (A) { MKA.stop = 1; A.muted = true; A.play().catch(() => { }); A.pause(); A.muted = false }   // iPhone ovozga faqat bosish paytida ruxsat beradi: tasdiqlash oynasidan oldin ochib qo'yamiz
  if (!(await ask(t('mkStQ')))) return; b.disabled = true; er.textContent = ''; if (A) { MKA.stop = 0; try { A.currentTime = 0 } catch { } A.play().catch(() => { }) }
  try { const s = await withBusy(mkR('mock_start', { p_mock: n, p_part: p }));
    if (s.err) { if (A) A.pause(); b.disabled = false; er.textContent = s.err == 'busy' ? t('mkBusy', { v: `${MKV(s.row.mock)}, ${MKI[s.row.part].de}` }) : t(s.err == 'once' ? 'mkOnceE' : 'mkSoon'); return }
    mkTake(s); MKH = null; location.hash = '#/mock/run';
  } catch (x) { if (A) A.pause(); b.disabled = false; er.textContent = mkErr(x) }
}

/* ---------- ishlash ----------
   MK.ans — hamma javoblar, MK.dirty — serverga hali ketmaganlari. Har o'zgarish darhol localStorage ga, 0,7 soniyadan keyin serverga yoziladi. */
function mkTake(s) {
  const l = LS(mkKey(), null), same = l?.id == s.id, ans = { ...(s.answers || {}), ...(same && l.dirty || {}) };
  MK = { id: s.id, mock: s.mock, part: s.part, n: s.n, c: s.content, ans, dirty: same && l.dirty || null, end: Date.now() + s.left * 1000, t0: Date.now() - s.el * 1000, dur: +s.dur || 0, tab: same && l.tab || 0, ck: same && l.ck || {}, seen: -1 };
  mkPut();
}
const mkPut = () => { if (MK) jset(mkKey(), { id: MK.id, mock: MK.mock, part: MK.part, end: MK.end, tab: MK.tab, dirty: MK.dirty, ck: MK.ck }) };
let MKSV = null;
function mkSet(x) { const M = MK; Object.assign(M.ans, x); M.dirty = { ...(M.dirty || {}), ...x }; mkPut(); clearTimeout(MKSV); MKSV = setTimeout(mkSave, 700) }
async function mkSave() {
  const M = MK; clearTimeout(MKSV); if (!M?.dirty || M.sv) return; const d = M.dirty; M.dirty = null; M.sv = 1;
  try { const r = await mkR('mock_save', { p_id: M.id, p_ans: d }); if (r.err) { if (MK == M) mkOver(); return } if (r.left != null) M.end = Date.now() + r.left * 1000; mkNote(1) }
  catch { M.dirty = { ...d, ...(M.dirty || {}) }; mkNote(0) } finally { M.sv = 0; if (MK == M) mkPut() }
}
const mkNote = ok => { const e = $('#mkSn'); if (!e) return; e.className = 'mk-sn ' + (ok ? 'ok' : 'off'); e.innerHTML = ok ? ic('check') + t('mkSaved') : ic('alert') + t('mkOff'); clearTimeout(mkNote.t); if (ok) mkNote.t = setTimeout(() => { e.innerHTML = '' }, 1600) };
async function mkRun() {
  const h = location.hash;
  if (!MK) { app.innerHTML = '<p class="mute">…</p>';
    try { const l = LS(mkKey(), null), id = l?.id || (await mkLoad()).parts.find(p => p.left != null)?.id; if (!id) return location.replace('#/mock'); const s = await mkR('mock_open', { p_id: id }); if (location.hash != h) return;
      if (s.finished) { try { localStorage.removeItem(mkKey()) } catch { } MKH = null; toast(t('mkUp'), 'ok', 4000); return location.replace('#/mock/r/' + id) } mkTake(s) }
    catch (e) { if (location.hash != h) return; if (/not_found|mock_denied/.test(String(e?.message))) { try { localStorage.removeItem(mkKey()) } catch { } } return mkFail(e, mkRun) } }
  if (MK.part == 'sprechen') return mkSpRun();
  MK.part == 'schreiben' ? mkWrite() : mkDraw(); MKT = setInterval(mkTick, 500); mkTick(); if (MK.part == 'hoeren') mkAuSync(); wakeOn();
}
const mkTopBar = () => `<div class="mk-top"><div class="mk-t1"><a class="nv-b" href="#/mock/${MK.mock}" aria-label="${t('back')}">${ic('left')}</a><b><span class="mk-t1m">${MKV(MK.mock)} · </span><span lang="de">${MKI[MK.part].de.split(' ')[0]}</span></b><span id="mkSn" class="mk-sn" aria-live="polite"></span><span class="mk-tm" id="mkTc">${ic('timer')}<b id="mkT">--:--</b></span><button type="button" class="sm" id="mkFi">${t('mkFin')}</button></div>`;
const mkCount = ([, , , a, b]) => mkRange(a, b).filter(n => MK.ans[n]).length;
function mkDraw() {
  const M = MK, S = MKS[M.part], hor = M.part == 'hoeren', i = Math.min(M.tab, S.length - 1), sec = S[i];
  const tabs = S.map((s, k) => { const c = mkCount(s), all = s[4] - s[3] + 1; return `<button type="button" class="mk-tb${k == i ? ' on' : ''}${c == all ? ' full' : ''}" data-tab="${k}"${k == i ? ' aria-current="true"' : ''}><b>${s[1]}</b><small>${c == all ? ic('check') : `${c}/${all}`}</small></button>` }).join('');
  app.innerHTML = `${mkTopBar()}${hor ? `<div class="mk-au" id="mkAu"><span class="mk-eq" id="mkEq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div class="bar"><i id="mkAp"></i>${(M.c.marks || []).slice(1).map(x => `<u style="left:${100 * x / M.dur}%"></u>`).join('')}</div><small id="mkAc"></small></div>` : ''}<nav class="mk-tabs" aria-label="Teile">${tabs}</nav></div><div id="mkAg2"></div>
  <div class="mk-body" id="mkB">${mkTask(M.part, sec, M.c, M.ans, null)}</div>
  <div class="mk-ft"><button type="button" class="alt" data-tab="${i - 1}"${i ? '' : ' disabled'}>${ic('left')}${t('mkPrev')}</button>${i < S.length - 1 ? `<button type="button" data-tab="${i + 1}">${t('mkNext')}${ic('right')}</button>` : `<button type="button" id="mkFi2">${t('mkFin')}${ic('flag')}</button>`}</div>`;
  $('.mk-tb.on')?.scrollIntoView({ block: 'nearest', inline: 'center' }); MARK.page('mk' + M.id);
  app.onclick = e => {
    const tb = e.target.closest('[data-tab]'); if (tb && !tb.disabled) { M.tab = +tb.dataset.tab; mkPut(); mkDraw(); mkTick(); if (hor) mkAuUi(); return scrollTo(0, 0) }
    const b = e.target.closest('[data-n][data-v]'); if (b) { const n = b.dataset.n, v = M.ans[n] == b.dataset.v && !b.classList.contains('exo') && !b.classList.contains('mk-rf') ? '' : b.dataset.v; hap('tap'); mkSet({ [n]: v }); return mkRedraw() }
    const p = e.target.closest('[data-pick]'); if (p) return mkSheet(+p.dataset.pick);
    if (e.target.closest('#mkFi,#mkFi2')) return mkAskFin();
  };
  app.onchange = e => { const s = e.target.closest('select[data-g]'); if (s) { mkSet({ [s.dataset.g]: s.value }); mkRedraw() } };
}
function mkRedraw() { const y = scrollY, x = $('.mk-tabs')?.scrollLeft; mkDraw(); mkTick(); if (MK.part == 'hoeren') mkAuUi(); if (x) $('.mk-tabs').scrollLeft = x; scrollTo(0, y) }
function mkTick() {
  const M = MK; if (!M) return clearInterval(MKT); const s = (M.end - Date.now()) / 1000, e = $('#mkT'); if (e) { e.textContent = mkTm(s); $('#mkTc').classList.toggle('low', s < 300) }
  if (M.dirty && !M.sv && Date.now() - (M.rt || 0) > 8000) { M.rt = Date.now(); if (M.rt > 0) mkSave() }
  if (M.part == 'hoeren') mkAuUi(); if (s <= 0) mkOver();
}
async function mkAskFin() {
  const M = MK, S = MKS[M.part], miss = S ? S.reduce((k, s) => k + s[4] - s[3] + 1 - mkCount(s), 0) : 0, w = M.part == 'schreiben' ? exWords(M.ans.text) : 0, left = (M.end - Date.now()) / 1000;
  const m = [t('mkFinQ', { v: MKI[M.part].de }), miss ? t('mkMiss', { n: miss }) : '', M.part == 'schreiben' && w < 100 ? t('mkFew', { n: w }) : '', MKI[M.part].once ? t('mkFinO') : '', left > 60 ? t('mkFinL', { t: mkTm(left) }) : ''].filter(Boolean).join('\n');
  if (await ask(m) && MK == M) mkFinish(false);
}
const mkOver = () => mkFinish(true);
async function mkFinish(auto) {
  const M = MK; if (!M || MKQ) return; MKQ = true; clearInterval(MKT); clearTimeout(MKSV); mkSheetX(); if (MKA) { MKA.stop = 1; MKA.el.pause() } busy(1, t('exSaving'), true);
  for (let k = 0; ; k++) {
    try { const r = await mkR('mock_finish', { p_id: M.id, p_ans: M.dirty || null }); MKQ = false; busy(0); MK = null; MKH = null; try { localStorage.removeItem(mkKey()) } catch { } wakeOff(); kbOff(); hap('ok'); if (auto) toast(t('mkUp'), 'ok', 4000); return location.hash = '#/mock/r/' + r.id + (r.status == 'saved' ? '/auto' : '') }
    catch (e) { if (k < (auto ? 6 : 1)) { await new Promise(s => setTimeout(s, 2500)); continue } MKQ = false; busy(0); toast(mkErr(e), 'bad', 6000); if (location.hash == '#/mock/run') MKT = setInterval(() => { if (Date.now() < M.end) return mkTick(); clearInterval(MKT); setTimeout(() => MK == M && mkOver(), 9000) }, 1000); return }
  }
}
// boshqa sahifaga o'tilganda (route boshida): saqlash, audioni to'xtatish. Vaqt serverda ketaveradi, tepada eslatma chiqadi
function mkLeave(r, p) {
  if (!MK || (r == 'mock' && p == 'run')) return; const M = MK; clearInterval(MKT); if (MKA) { MKA.stop = 1; MKA.el.pause() } if (M.part == 'sprechen') mkSpLeave(); if (M.dirty) mkSave(); mkPut(); wakeOff(); mkSheetX(); setTimeout(() => { if (MK == M && !location.hash.startsWith('#/mock/run')) MK = null }, M.dirty || M.sv ? 4000 : 0);
}
let MKBT = null;
function mkBar() {   // boshqa sahifalarda: "Mock davom etyapti" (app.js: roomBar yonida chaqiriladi)
  clearInterval(MKBT); $('#mkBar')?.remove(); if (!ME || !SB || document.body.classList.contains('focus')) return; const l = LS(mkKey(), null); if (!l?.end || l.end < Date.now() || !MKI[l.part] || location.hash.startsWith('#/mock')) return;
  const d = document.createElement('a'); d.id = 'mkBar'; d.href = '#/mock/run'; d.innerHTML = `${ic('timer')}<span>${t('mkBar', { v: `${MKV(l.mock)}, ${MKI[l.part].de}` })}</span><b id="mkBt"></b><em>${t('mkBack')}${ic('right')}</em>`; $('#main').prepend(d);
  const f = () => { const e = $('#mkBt'), s = (l.end - Date.now()) / 1000; if (!e || s <= 0) { clearInterval(MKBT); return $('#mkBar')?.remove() } e.textContent = mkTm(s) }; f(); MKBT = setInterval(f, 1000);
}
let WKL = null; async function wakeOn() { try { WKL = await navigator.wakeLock?.request('screen') } catch { } } const wakeOff = () => { try { WKL?.release() } catch { } WKL = null };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (MK?.dirty) mkSave() } else if (MK) { wakeOn(); if (MK.part == 'hoeren') mkAuUi() } });
addEventListener('online', () => MK?.dirty && mkSave());

/* ---------- topshiriqlar: ishlash (K = null) va natija (K — javoblar) bir xil chiziladi ---------- */
const mkNo = (n, A, K) => `<b class="mk-no${K ? A[n] == K[n] ? ' ok' : ' bad' : A[n] ? ' set' : ''}">${n}</b>`;
const mkIns = s => `<p class="mk-ins" lang="de">${esc(s).replace(/(\w)–(\w)/g, '$1\u2060–\u2060$2')}</p>`, mkPar = s => s.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
// e'lon satrlari: "#..." — katta sarlavha, "*..." — qalin satr, *...* — qator ichida qalin
const mkAd = ([k, L], cls = '') => `<div class="mk-ad${cls}" lang="de" data-hl="a${k}"><b class="mk-ak">${k}</b>${L.map(s => s[0] == '#' ? `<strong>${esc(s.slice(1))}</strong>` : s[0] == '*' && s.split('*').length % 2 == 0 ? `<p><b>${esc(s.slice(1))}</b></p>` : `<p>${esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>')}</p>`).join('')}</div>`;
const mkUse = (A, a, b, k) => mkRange(a, b).filter(n => A[n] == k);
function mkPicker(n, ks, a, b, A, lab, ph) {   // kompyuterda harflar qatori, telefonda pastdan chiqadigan ro'yxat
  const v = A[n], dup = v && v != 'x' && mkUse(A, a, b, v).length > 1;
  return `<div class="mk-ls" role="group" aria-label="${n}">${ks.map(k => `<button type="button" class="${v == k ? 'on' : k != 'x' && mkUse(A, a, b, k).length ? 'us' : ''}" data-n="${n}" data-v="${k}" aria-pressed="${v == k}">${k}</button>`).join('')}</div>
  <button type="button" class="mk-se${v ? ' set' : ''}${dup ? ' dup' : ''}" data-pick="${n}">${v ? `<b>${v}</b><span lang="de">${lab(v)}</span>` : `<span>${t(ph)}</span>`}${ic('chev')}</button>${dup ? `<p class="mk-du">${ic('alert')}${t('mkDup', { k: v })}</p>` : ''}`;
}
const mkFb = (n, A, K, lab) => { const ok = A[n] == K[n]; return `<p class="mk-fb ${ok ? 'ok' : 'bad'}">${ic(ok ? 'ok' : 'x')}<span>${ok ? `<b>${K[n]}</b> <span lang="de">${lab(K[n])}</span>` : `${A[n] ? t('mkYou', { x: `<s><b>${esc(A[n])}</b> <span lang="de">${lab(A[n])}</span></s>` }) : t('mkNoA')}<br>${t('mkRight', { x: `<b>${K[n]}</b> <span lang="de">${lab(K[n])}</span>` })}`}</span></p>` };
const mkBr = s => esc(s).replace(/\n/g, '<br>');
function mkTask(part, [k, , ttl, a, b], C, A, K, scr) {
  const c = C[k], abc = 'abcdefghijklmno', h = `<header class="mk-hd"><h2 lang="de">${ttl}</h2><small>${t('mkPts', { n: mkF((b - a + 1) * mkPt(a)) })}</small></header>${mkIns(c.ins)}`;
  if (part == 'hoeren') return h + `<ul class="mk-st">${c.items.map(([n, s]) => `<li>${mkNo(n, A, K)}<div><p lang="de" data-hl="q${n}">${esc(s)}</p>${K ? `<p class="mk-fb ${A[n] == K[n] ? 'ok' : 'bad'}">${ic(A[n] == K[n] ? 'ok' : 'x')}<span>${A[n] == K[n] ? '' : (A[n] ? t('mkYou', { x: `<s>${A[n] == 'r' ? 'richtig' : 'falsch'}</s>` }) : t('mkNoA')) + ' · '}<b>${K[n] == 'r' ? 'richtig' : 'falsch'}</b></span></p>${scr?.[n] ? `<details class="mk-sc"><summary>${t('mkScr')}${ic('chev')}</summary><p lang="de" data-kw="${n}">${esc(scr[n][1]).replace(/\n/g, '<br>')}</p><button type="button" class="alt sm" data-hear="${scr[n][0]}" data-to="${mkTo(scr, n)}">${ic('play')}${t('mkHear')}</button></details>` : ''}` : ''}</div>
    ${K ? '' : `<div class="mk-rfs" role="group" aria-label="${n}">${['r', 'f'].map(v => `<button type="button" class="mk-rf ${v}${A[n] == v ? ' on' : ''}" data-n="${n}" data-v="${v}" aria-pressed="${A[n] == v}">${ic(v == 'r' ? 'check' : 'x')}<span lang="de">${v == 'r' ? 'richtig' : 'falsch'}</span></button>`).join('')}</div>`}</li>`).join('')}</ul>`;
  if (k == 't1') { const lab = v => esc((c.heads.find(x => x[0] == v) || [])[1] || ''), ks = c.heads.map(x => x[0]);
    return h + `<div class="mk-2">${`<aside class="mk-side"><ul class="mk-hs">${c.heads.map(([v, s]) => { const u = K ? mkRange(a, b).filter(n => K[n] == v) : mkUse(A, a, b, v); return `<li class="${u.length ? 'us' : ''}"><b>${v}</b><span lang="de" data-hl="h${v}">${esc(s)}</span>${u.length ? `<em>${u.join(', ')}</em>` : ''}</li>` }).join('')}</ul></aside>`}<div>${c.texts.map(([n, s]) => `<article class="mk-q">${mkNo(n, A, K)}<div>${K ? `<details class="mk-sc" ${A[n] == K[n] ? '' : 'open'}><summary>${t('mkTx')}${ic('chev')}</summary><p class="mk-tx" lang="de" data-hl="x${n}">${mkBr(s)}</p></details>${mkFb(n, A, K, lab)}` : `<p class="mk-tx" lang="de" data-hl="x${n}">${mkBr(s)}</p>${mkPicker(n, ks, a, b, A, lab, 'mkPickH')}`}</div></article>`).join('')}</div></div>` }
  if (k == 't2') return h + `<div class="mk-2 r"><div class="mk-paper" lang="de" data-hl="t2"><h3>${esc(c.title)}</h3><p class="mk-su">${esc(c.sub)}</p>${c.text.map(p => p[0] == '#' ? `<h4>${esc(p.slice(1))}</h4>` : `<p>${esc(p)}</p>`).join('')}</div><div>${c.items.map(([n, q, o]) => `<article class="mk-q">${mkNo(n, A, K)}<div><p class="mk-qq" lang="de" data-hl="q${n}">${esc(q)}</p><div class="exopts">${o.map((x, i) => { const v = abc[i], on = A[n] == v; return K ? `<div class="exo rv${K[n] == v ? ' good' : on ? ' wrong' : ''}" lang="de"><b>${v}</b><span${K[n] == v ? ` data-kw="${n}"` : ''}>${esc(x)}</span>${K[n] == v ? ic('check') : on ? ic('x') : ''}</div>` : `<button type="button" class="exo${on ? ' on' : ''}" data-n="${n}" data-v="${v}" lang="de" aria-pressed="${on}"><b>${v}</b>${esc(x)}</button>` }).join('')}</div></div></article>`).join('')}</div></div>`;
  if (k == 't3') { const ad = Object.fromEntries(c.ads), lab = v => v == 'x' ? t('mkNoAd') : esc((ad[v]?.find(s => s[0] == '#') || ad[v]?.[0] || '').replace(/[#*]/g, '')), ks = [...c.ads.map(x => x[0]), 'x'];
    return h + `<div class="mk-2 l"><div>${c.sit.map(([n, s]) => `<article class="mk-q">${mkNo(n, A, K)}<div><p class="mk-qq" lang="de" data-hl="q${n}">${esc(s)}</p>${K ? mkFb(n, A, K, lab) : mkPicker(n, ks, a, b, A, lab, 'mkPickA')}</div></article>`).join('')}</div><details class="mk-adw"${innerWidth > 859 ? ' open' : ''}><summary>${t('mkAds')}${ic('chev')}</summary><div class="mk-ads">${c.ads.map(x => mkAd(x, !K && mkUse(A, a, b, x[0]).length ? ' us' : '')).join('')}</div></details></div>` }
  // Sprachbausteine: matn ichida tanlash
  const o = n => k == 's1' ? c.opts[n].map((x, i) => [abc[i], x]) : c.bank, w = (n, v) => (o(n).find(x => x[0] == v) || [])[1] || '';
  const gap = n => { const v = A[n]; if (K) { const ok = v == K[n]; return `<span class="exfill ${ok ? 'ok' : 'bad'}"><sup>${n}</sup>${ok ? esc(w(n, v)) : `${v ? `<s>${esc(w(n, v))}</s> ` : ''}${esc(w(n, K[n]))}`}</span>` }
    const dup = k == 's2' && v && mkUse(A, a, b, v).length > 1; return `<span class="mk-gp${v ? ' set' : ''}${dup ? ' dup' : ''}"><sup>${n}</sup><select data-g="${n}" aria-label="${n}"><option value="">…</option>${o(n).map(([y, x]) => { const us = k == 's2' && y != v && mkUse(A, a, b, y).length; return `<option value="${y}"${v == y ? ' selected' : ''}>${k == 's1' ? y + ') ' : ''}${esc(x)}${us ? ' ✓' : ''}</option>` }).join('')}</select></span>` };
  return h + (k == 's2' ? `<div class="mk-bank" lang="de">${c.bank.map(([y, x]) => `<span class="${(K ? Object.keys(K).some(n => +n >= a && +n <= b && K[n] == y) : mkUse(A, a, b, y).length) ? 'us' : ''}"><b>${y}</b>${esc(x)}</span>`).join('')}</div>` : '') + `<div class="mk-paper mk-let" lang="de" data-hl="${k}">${mkPar(esc(c.text)).replace(/\{(\d+)\}/g, (_, n) => gap(+n))}</div>`;
}
const mkTo = (scr, n) => { if (scr[n][2]) return scr[n][2]; const xs = Object.values(scr).map(x => x[0]).sort((a, b) => a - b), i = xs.indexOf(scr[n][0]); return Math.min(xs[i + 1] || 1e9, scr[n][0] + 75) };

// telefon: pastdan chiqadigan tanlov oynasi (sarlavhalar yoki e'lonlar to'liq matni bilan)
function mkSheet(n) {
  const M = MK, k = n <= 5 ? 't1' : 't3', c = M.c[k], [a, b] = k == 't1' ? [1, 5] : [11, 20], q = (k == 't1' ? c.texts : c.sit).find(x => x[0] == n)[1], v = M.ans[n]; mkSheetX();
  const d = document.createElement('div'); d.id = 'mkS'; const u = x => mkUse(M.ans, a, b, x).filter(m => m != n), tag = x => u(x).length ? `<em>${u(x).join(', ')}</em>` : '';
  d.innerHTML = `<div class="mk-sb" data-x></div><div class="mk-sd" role="dialog" aria-modal="true" aria-label="${n}"><header><b class="mk-no set">${n}</b><p lang="de"${k == 't1' ? ' class="cl"' : ''}>${esc(q)}</p><button type="button" data-x aria-label="${t('trClose')}">${ic('x')}</button></header>
  <div class="mk-so">${k == 't1' ? c.heads.map(([y, s]) => `<button type="button" class="mk-op${v == y ? ' on' : u(y).length ? ' us' : ''}" data-v="${y}"><b>${y}</b><span lang="de">${esc(s)}</span>${tag(y)}</button>`).join('') : c.ads.map(x => `<button type="button" class="mk-oa${v == x[0] ? ' on' : u(x[0]).length ? ' us' : ''}" data-v="${x[0]}">${mkAd(x)}${tag(x[0])}</button>`).join('')}</div>
  <footer>${k == 't3' ? `<button type="button" class="alt${v == 'x' ? ' on' : ''}" data-v="x"><b>x</b> ${t('mkNoAd')}</button>` : ''}${v ? `<button type="button" class="alt" data-v="">${t('mkClr')}</button>` : ''}</footer></div>`;
  document.body.appendChild(d); document.documentElement.classList.add('mk-lock'); MARK.show(d); requestAnimationFrame(() => d.classList.add('in'));
  d.onclick = e => { if (e.target.closest('[data-x]')) return mkSheetX(); const o = e.target.closest('[data-v]'); if (!o) return; hap('tap'); mkSet({ [n]: o.dataset.v }); mkSheetX(); mkRedraw() };
  d.querySelector('.on')?.scrollIntoView({ block: 'center' });
}
function mkSheetX() { $('#mkS')?.remove(); document.documentElement.classList.remove('mk-lock') }

/* ---------- Schreiben ---------- */
function mkWrite() {
  const M = MK, c = M.c;
  app.innerHTML = `${mkTopBar()}</div><div class="mk-2 r mk-wr"><details class="mk-paper mk-let" open><summary>${t('mkTask')}${ic('chev')}</summary><div lang="de"><p><b>${esc(c.intro)}</b></p><div class="mk-letter">${mkPar(esc(c.letter))}</div><p><b>${esc(c.ask)}</b></p><ul>${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul><p>${esc(c.note)}</p></div></details>
  <div class="card mk-wc"><ul class="mk-ck" lang="de">${c.points.map((p, i) => `<li><label><input type="checkbox" data-ck="${i}"${M.ck[i] ? ' checked' : ''}><span>${esc(p)}</span></label></li>`).join('')}</ul>
  <textarea id="mkW" lang="de" spellcheck="false" autocapitalize="sentences" autocomplete="off" autocorrect="off" maxlength="5000" placeholder="${t('mkWph')}" aria-label="${t('mkWph')}">${esc(M.ans.text || '')}</textarea>${umBar(true, true)}<p class="mk-wf"><span id="mkWc"></span><button type="button" id="mkFi2">${t('mkFin')}${ic('flag')}</button></p></div></div>`;
  const w = $('#mkW'), wc = () => { const n = exWords(w.value); $('#mkWc').innerHTML = `<b class="${n >= 100 ? 'ok' : ''}">${t('mkW', { n })}</b> <small class="mute">${t('mkWn')}</small>` }, fit = () => { w.style.height = 'auto'; w.style.height = Math.max(w.scrollHeight + 4, innerWidth > 859 ? 380 : 260) + 'px' };
  w.oninput = () => { mkSet({ text: w.value }); wc(); fit() }; wc(); fit();
  app.onclick = e => { if (e.target.closest('#mkFi,#mkFi2')) mkAskFin() }; app.onchange = e => { const k = e.target.closest('[data-ck]'); if (k) { M.ck[k.dataset.ck] = k.checked ? 1 : 0; mkPut() } };
}

/* ---------- Hören audiosi ----------
   Fayl shifrlangan (AES-GCM), kaliti mock_audio() dan keladi. To'xtatish va orqaga qaytarish yo'q: uzilib qolsa, imtihon vaqtiga mos joydan davom etadi. */
async function mkAudio(n, onp) {
  if (MKA?.n == n) return MKA; const k = await mkR('mock_audio', { p_mock: n }); if (!k?.u) throw new Error('no_audio');
  let c = null, buf = null; try { c = await caches.open('mz-audio'); const h = await c.match(k.u); if (h) buf = await h.arrayBuffer() } catch { }
  if (!buf) { const r = await fetch(k.u); if (!r.ok) throw new Error('http ' + r.status); const all = +r.headers.get('content-length') || 75e5, rd = r.body?.getReader(), xs = []; let got = 0;
    if (rd) { for (; ;) { const { done, value } = await rd.read(); if (done) break; xs.push(value); got += value.length; onp?.(Math.min(99, Math.round(100 * got / all))) } buf = await new Blob(xs).arrayBuffer() } else buf = await r.arrayBuffer();
    try { await c?.put(k.u, new Response(buf.slice(0))) } catch { } }
  const b64 = s => Uint8Array.from(atob(s), x => x.charCodeAt(0)), key = await crypto.subtle.importKey('raw', b64(k.k), 'AES-GCM', false, ['decrypt']);
  let raw; try { raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(k.iv) }, key, buf) } catch (e) { try { await c?.delete(k.u) } catch { } throw e }
  if (MKA) { MKA.el.pause(); URL.revokeObjectURL(MKA.url) } const url = URL.createObjectURL(new Blob([raw], { type: 'audio/mpeg' })), el = new Audio(url); el.preload = 'auto';
  MKA = { n, url, el, dur: +k.dur }; el.addEventListener('pause', () => { if (MK?.part == 'hoeren' && !MKA.stop && !el.ended) mkAuUi() }); el.addEventListener('ended', () => mkAuUi()); return MKA;
}
const mkPos = () => (Date.now() - MK.t0) / 1000;
async function mkAuSync() {   // davom etayotgan bo'limga kirilganda
  const M = MK; if (MKA?.n != M.mock) { try { await mkAudio(M.mock, x => { const e = $('#mkAc'); if (e) e.textContent = x + '%' }) } catch { if (MK == M) toast(t('mkAuE'), 'bad', 5000); setTimeout(() => MK == M && location.hash == '#/mock/run' && mkAuSync(), 4000); return } }
  if (MK != M) return; MKA.stop = 0; mkAuUi();
}
function mkAuUi() {
  const M = MK, box = $('#mkAg2'); if (!M || M.part != 'hoeren' || !$('#mkAu')) return; const p = mkPos(), over = p >= M.dur, on = MKA?.n == M.mock && !MKA.el.paused && !MKA.el.ended;
  $('#mkAp').style.width = Math.min(100, 100 * p / M.dur) + '%'; if (MKA?.n == M.mock || over) $('#mkAc').textContent = `${mkTm(Math.min(p, M.dur))} / ${mkTm(M.dur)}`; $('#mkEq').classList.toggle('on', on && !over);
  // audio 2 soniyadan ko'p farq qilsa (masalan, telefon qo'ng'irog'idan keyin) — imtihon vaqtiga to'g'rilanadi
  if (on && Math.abs(MKA.el.currentTime - p) > 3 && p < M.dur - 1) { try { MKA.el.currentTime = p } catch { } }
  const need = MKA?.n == M.mock && !on && !over && p > 1.2, st = over ? 'end' : need ? 'go' : '';
  if (box && box.dataset.s != st) { box.dataset.s = st; box.innerHTML = over ? `<p class="mk-nt">${ic('info')}${t('mkAuEnd')}</p>` : need ? `<div class="mk-nt go"><p>${t('mkAuGoS')}</p><button type="button" class="cta sm" id="mkAuG">${ic('play')}${t('mkAuGo')}</button></div>` : ''; if ($('#mkAuG')) $('#mkAuG').onclick = e => { e.stopPropagation(); MKA.stop = 0; try { MKA.el.currentTime = mkPos() } catch { } MKA.el.play().then(mkAuUi).catch(() => { }) } }
  // audio keyingi Teil'ga o'tganda sahifa ham o'tadi
  const k = (M.c.marks || []).filter(x => p >= x).length - 1; if (k > M.seen) { const first = M.seen < 0; M.seen = k; if (k != M.tab && !over) { M.tab = k; mkPut(); mkDraw(); if (!first) scrollTo({ top: 0, behavior: 'smooth' }) } }
}

/* ---------- natija ---------- */
async function mkResult(id) {
  const h = location.hash, auto = h.endsWith('/auto'); mkWaitR(); let r; try { r = await mkR('mock_open', { p_id: id }) } catch (e) { if (location.hash == h) mkFail(e, () => mkResult(id)); return }
  if (location.hash != h) return; if (!r.finished) return location.replace(MK || LS(mkKey(), null)?.id == id ? '#/mock/run' : '#/mock'); if (auto) { history.replaceState(null, '', '#/mock/r/' + id); HNOW = '#/mock/r/' + id }
  if (!MKH) await mkLoad().catch(() => { }); if (!location.hash.startsWith('#/mock/r/' + id)) return; const I = MKI[r.part], own = mkParts(r.mock).some(p => p.id == r.id), nx = own ? MKP.find(p => p != r.part && !mkParts(r.mock, p).some(x => x.status != 'empty')) : null, crumbA = $('#crumb a'); if (crumbA) crumbA.setAttribute('href', own ? '#/mock/' + r.mock : '#/mock/codes'), crumbA.onclick = null;
  const S = MKS[r.part], A = r.answers || {}, K = r.key || {}, secs = S ? S.map(s => { const ns = mkRange(s[3], s[4]), g = ns.filter(n => A[n] == K[n]).length; return [s, g * mkPt(s[3]), ns.length * mkPt(s[3]), g, ns.length] }) : null, pc = r.score != null ? Math.round(100 * r.score / r.max) : null;
  const foot = own ? `<p class="mk-gb">${I.once ? '' : `<a class="btn alt" href="#/mock/${r.mock}/${r.part}">${ic('again')}${t('mkRe')}</a>`}<a class="${nx ? 'cta' : 'btn'}" href="#/mock/${r.mock}${nx ? '/' + nx : ''}">${nx ? t('mkNextP', { v: MKI[nx].de.split(' ')[0] }) + ic('right') : MKV(r.mock)}</a></p>` : '';
  app.innerHTML = `<section class="card mk-rs"><p class="mk-k">${MKV(r.mock)} · ${fmt(r.started)}${r.n > 1 ? ' · ' + t('mkN', { n: r.n }) : ''}</p><h1 lang="de">${I.de}</h1><div class="mk-sc1" id="mkSc">${mkScore(r, pc)}</div>
  ${secs ? `<ul class="mk-tl bars">${secs.map(([s, p, m, g, all]) => `<li><span lang="de">${s[2]}</span><div class="bar"><i class="${p / m >= .6 ? 'g' : ''}" style="width:${100 * p / m}%"></i></div><small>${g}/${all}</small><b>${mkF(p)} / ${mkF(m)}</b></li>`).join('')}</ul>` : ''}</section>${secs ? foot : ''}
  ${r.part == 'schreiben' ? `<div id="mkAi">${mkWrRes(r)}</div>` : r.part == 'sprechen' ? `<div id="mkAi">${mkSpRes(r)}</div>` : `<div class="mk-vw" id="mkVw"><h2>${t('mkRev')}</h2></div><div id="mkRv">${S.map(s => `<section class="card mk-rv">${mkTask(r.part, s, r.content, A, K, r.script)}</section>`).join('')}</div>`}${foot}`;
  if (S) mkView(r);
  if (r.part == 'hoeren') app.onclick = e => { const b = e.target.closest('[data-hear]'); if (b) mkHear(r.mock, +b.dataset.hear, +b.dataset.to, b) };
  if (r.part == 'sprechen' && r.status == 'done' && own) spClear(r.id);
  if (I.once && MKH?.lvl >= 2 && r.status != 'pending') { $('.mk-rs').insertAdjacentHTML('beforeend', `<p class="mk-rst"><button type="button" class="linkish" id="mkRs">${ic('undo')} Qayta topshirishga ruxsat</button></p>`); $('#mkRs').onclick = async () => { if (!(await ask("Bu urinish o'chiriladi va bo'limni yana bir marta topshirsa bo'ladi. Davom etamizmi?"))) return; try { await withBusy(mkR('mock_reset', { p_id: r.id })); MKH = null; toast('Bajarildi', 'ok'); location.hash = own ? '#/mock/' + r.mock : '#/mock/codes' } catch (e) { toast(mkErr(e)) } } }
  if (I.once && own) { const c = $('#mkGoAi'); if (c) c.onclick = () => mkAiRun(r); if (r.status == 'pending') mkAiPoll(r); else if (auto && r.status == 'saved') mkAiRun(r) }
}
// natijadagi kalit so'zlar (bazada answers.kw, faqat topshirilgandan keyin keladi) va o'quvchining o'z belgilari: bir vaqtda bittasi ko'rinadi
function mkView(r) {
  const mine = MARK.page('mk' + r.id, { ro: 1 }), kw = r.kw, K = r.key || {}, rv = $('#mkRv'), at = (s, xs, o) => { const e = rv.querySelector(s); return e ? MARK.kw(e, xs, o) : xs.length }, miss = [];
  if (kw) {
    Object.entries(kw.h || {}).forEach(([a, xs]) => at(`[data-hl="h${a}"]`, xs) && miss.push('h' + a));
    Object.entries(kw.q).forEach(([n, [q, d]]) => {
      const i = +n, k = K[n]; let m = 0; q.forEach(x => { if (at(`[data-hl="q${n}"]`, [x]) && (i > 10 || at(`[data-kw="${n}"]`, [x]))) m++ });
      if (i <= 5) m += at(`[data-hl="x${n}"]`, d); else if (i <= 10) m += at('[data-hl="t2"]', d, { n }); else if (i <= 20) { if (d.length) m += at(`[data-hl="a${k}"]`, d, { n }) } else if (i <= 40) m += at(`[data-hl="${i <= 30 ? 's1' : 's2'}"]`, d, { n, near: n });
      else if (d.length) m += at(`[data-kw="${n}"]`, d); else rv.querySelector(`[data-kw="${n}"]`)?.insertAdjacentHTML('afterend', `<p class="mk-nos">${ic('info')}<span>${t('mkNoS')}</span></p>`);
      if (m) miss.push(n);
    });
  }
  mkView.miss = miss; if (!kw && !mine) return; const ks = [kw && 'kw', mine && 'my', 'off'].filter(Boolean); let v = LS('mz_mkvw', ''); if (!ks.includes(v)) v = ks[0];
  const box = document.createElement('div'); box.className = 'mk-vs2'; box.setAttribute('role', 'group'); const nt = document.createElement('p'); nt.className = 'mk-vn'; $('#mkVw').append(box, nt);
  const draw = () => { rv.dataset.vw = v; box.innerHTML = ks.map(k => `<button type="button" data-k="${k}" aria-pressed="${k == v}">${t({ kw: 'mkVk', my: 'mkVm', off: 'mkVo' }[k])}</button>`).join(''); nt.textContent = v == 'kw' && r.part == 'lesen' ? t('mkVs') : ''; nt.hidden = !nt.textContent };
  box.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; v = b.dataset.k; try { localStorage.setItem('mz_mkvw', JSON.stringify(v)) } catch { } hap('tap'); draw(); box.querySelector(`[data-k="${v}"]`).focus({ preventScroll: true }) }; draw();
}
const mkWaitR = () => { app.innerHTML = '<div class="card"><p class="mute" style="margin:0">…</p></div>' };
const mkScore = (r, pc) => r.score == null ? `<span class="mk-big no">–<small>/ ${r.max}</small></span>` : `<span class="mk-big ${pc >= 60 ? 'ok' : 'bad'}">${mkF(r.score)}<small>/ ${r.max}</small></span><span class="mk-pc">${pc}%</span>`;
async function mkHear(n, a, z, b) {
  try { b.disabled = true; await mkAudio(n); b.disabled = false } catch { b.disabled = false; return toast(t('mkAuE')) } const el = MKA.el; MKA.stop = 1; clearInterval(mkHear.t);
  if (!el.paused && mkHear.b == b) return el.pause(); mkHear.b = b; el.currentTime = a; el.play().catch(() => { }); mkHear.t = setInterval(() => { if (el.currentTime >= z || el.paused || !b.isConnected) { el.pause(); clearInterval(mkHear.t) } }, 300);
}
const mkAiBtn = r => r.status == 'pending' ? `<div class="mk-ai">${ic(r.up ? 'send' : 'hour')}<div><b>${t(r.up ? 'mkUpS' : 'mkAiW')}</b>${r.up ? '' : `<small>${t('mkAiW2')}</small>`}</div></div>` : `<p class="mk-ai${r.status == 'error' ? ' bad' : ''}">${r.status == 'error' ? t(r.e == 'net' || r.e == 'auth' ? 'mkS_' + r.e : 'mkAiE') : ''}</p><p style="margin:0">${r.e == 'auth' ? `<button type="button" class="cta sm" id="mkGoIn">${ic('user')}${t('mkSIn')}</button>` : `<button type="button" class="cta sm" id="mkGoAi">${ic('spark')}${t('mkCheck')}</button>`}</p>`;
const mkGr = g => `<b class="mk-gr g${g}">${g}</b>`, mkCrT = { A: 'mkCr1', K: 'mkCr2', F: 'mkCr3' }, mkCrD = { A: 'Aufgabenbewältigung', K: 'Kommunikative Gestaltung', F: 'Formale Richtigkeit' };
function mkWrRes(r) {
  const own = `<section class="card"><h2>${t('mkOwn')}</h2><div class="wr-body" lang="de">${esc(r.answers?.text || '')}</div><p class="mute" style="margin:0">${t('mkW', { n: exWords(r.answers?.text) })}</p></section>`, d = r.detail;
  if (r.status == 'empty') return `<section class="card"><p style="margin-top:0">${t('mkEmpty')}</p><a class="btn" href="#/mock/${r.mock}/schreiben">${t('mkGo')}</a></section>`; if (r.status != 'done' || !d) return `<section class="card">${mkAiBtn(r)}</section>${own}`;
  return `<section class="card"><p class="mk-sy">${esc(d.summary)}</p><ul class="mk-cr">${d.crit.map(c => `<li>${mkGr(c.g)}<div><b lang="de">${mkCrD[c.k]}</b><small>${t(mkCrT[c.k])}</small><p>${esc(c.t)}</p></div><span>${c.p} / 15</span></li>`).join('')}</ul></section>
  <section class="card"><h2>${t('mkLp')}</h2><ul class="mk-lp">${d.points.map(p => `<li class="${p.ok == 2 ? 'ok' : p.ok ? 'mid' : 'bad'}">${ic(p.ok == 2 ? 'ok' : p.ok ? 'info' : 'x')}<div><b lang="de">${esc(p.p)}</b><p>${esc(p.t)}</p></div></li>`).join('')}</ul></section>
  ${mkErrT(d)}${own}${d.corrected ? `<section class="card"><h2>${t('mkFix')}</h2><div class="wr-body" lang="de">${esc(d.corrected)}</div></section>` : ''}${mkTips(d)}`;
}
const mkErrT = d => d.errors?.length ? `<section class="card"><h2>${t('mkErr')} (${d.errors.length})</h2><ul class="mk-er">${d.errors.map(e => `<li><p lang="de"><s>${esc(e.wrong)}</s> ${ic('right')} <b>${esc(e.right)}</b></p><small>${esc(e.why)}</small></li>`).join('')}</ul></section>` : '';
const mkTips = d => `${d.tips?.length ? `<section class="card"><h2>${t('mkTip')}</h2><ul class="mk-ti">${d.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}<p class="mute" style="font-size:.88rem">${t('mkAiN')}</p>`;
// mock-ai funksiyasi: xato bo'lsa sababi bilan qaytadi. Kirish eskirgan bo'lsa yangilanib, bir marta qayta so'raladi
async function mkFn(body) {
  for (let k = 0; ; k++) {
    let r; try { r = await SB.functions.invoke('mock-ai', { body }) } catch { r = {} } if (r.data) return r.data;
    let e = 'net'; try { e = (await r.error.context.json()).error || 'net' } catch { }
    if (e == 'auth' && !k && (await SB.auth.refreshSession().catch(() => ({}))).data?.session) continue; return { error: e };
  }
}
/* Baho serverda, fonda chiqadi: yuborilgach sahifani yopsa ham bo'ladi. Kuchli model band bo'lsa baza o'zi qayta urinadi (mock2.sql) */
async function mkAiRun(r) {
  const h = location.hash, box = $('#mkAi'), sp = r.part == 'sprechen'; if (!box) return; let d;
  const draw = () => { box.innerHTML = sp ? mkSpRes(r) : mkWrRes(r); const c = $('#mkGoAi'), n = $('#mkGoIn'); if (c) c.onclick = () => mkAiRun(r); if (n) n.onclick = () => spIn(h) }; r.status = 'pending'; r.up = sp; draw();
  try { d = await Promise.race([mkFn(sp ? await mkSpBody(r) : { a: 'write', v: 2, id: r.id, lang: LANG }), new Promise(ok => setTimeout(ok, 150000, { error: 'busy' }))]) } catch { d = { error: 'net' } }
  r.up = 0; if (location.hash != h) return; if (d.status == 'pending' || d.error == 'busy') { draw(); return mkAiPoll(r) } if (d.detail) return mkAiDone(r.id); r.status = 'error'; r.e = d.error; draw();
}
function mkAiPoll(r) {
  const h = location.hash, t0 = Date.now(); clearTimeout(mkAiPoll.t);
  const f = async () => { if (location.hash != h) return; const x = document.hidden ? null : await mkR('mock_open', { p_id: r.id }).catch(() => null); if (location.hash != h) return; if (x && x.status != 'pending') return mkAiDone(r.id, x.status); mkAiPoll.t = setTimeout(f, Date.now() - t0 < 120000 ? 4000 : 8000) }; mkAiPoll.t = setTimeout(f, 4000);
}
const mkAiDone = (id, st = 'done') => { MKH = null; if (st == 'done') { hap('ok'); toast(t('mkAiRd'), 'ok') } mkResult(id) };

/* ---------- Bosh va Maxsus admin: kodlar (faqat o'zbekcha, admin panel kabi) ---------- */
let MKCF = 'all', MKCN = null;
const mkFmtC = c => c.slice(0, 4) + '-' + c.slice(4), mkLink = c => `${location.origin}${location.pathname}#/mock/k/${c}`;
const mkMsg = c => `telc B1 mock uchun kodingiz: ${mkFmtC(c)}\n\nOchish: ${mkLink(c)}${TG_APP ? `\nTelegram'da: ${TG_APP}?startapp=mk_${c}` : ''}\n\nKod bir marta ishlaydi va bitta variantni ochadi.`;
const mkCopy = async (s, msg) => { try { await navigator.clipboard.writeText(s); toast(msg, 'ok'); hap('ok') } catch { modal(`<h2 style="margin-top:0">Nusxa oling</h2><textarea rows="6" readonly style="width:100%">${esc(s)}</textarea>`) } };
async function mkCodes(off = 0) {
  const h = location.hash; if (!$('#mkCl')) app.innerHTML = `<h1>Mock kodlari</h1><section class="card mk-nc"><h2>Yangi kod</h2><p class="mute">Bitta kod bitta odamga bitta variantni ochadi: variantni uning o'zi tanlaydi. Kod bir marta ishlaydi.</p><form id="mkNf" class="mk-cf"><input type="text" id="mkNn" maxlength="60" placeholder="Kim uchun? (ixtiyoriy)" aria-label="Kim uchun"><button class="cta">${ic('add')}Kod yaratish</button></form><div id="mkNo"></div></section><div id="mkCl"></div>`;
  const nw = () => { $('#mkNo').innerHTML = MKCN ? `<div class="mk-tk"><small>${esc(MKCN.note || 'Yangi kod')}</small><b>${mkFmtC(MKCN.code)}</b><p class="row" style="gap:8px;margin:0;justify-content:center"><button type="button" data-cp="${MKCN.code}">${ic('copy')} Kodni nusxalash</button><button type="button" class="alt" data-cm="${MKCN.code}">${ic('send')} Xabar matni</button></p></div>` : '' }; nw();
  $('#mkNf').onsubmit = async e => { e.preventDefault(); const i = $('#mkNn'), b = e.target.querySelector('button'); b.disabled = true; try { MKCN = { ...(await withBusy(mkR('mock_code_new', { p_note: i.value }))), note: i.value.trim() }; i.value = ''; hap('ok'); nw(); MKCF = 'all'; mkCodes() } catch (x) { toast(/rate/.test(x.message) ? "Bir soatda 100 tadan ko'p kod yaratib bo'lmaydi." : mkErr(x)) } b.disabled = false };
  let d; try { d = await mkR('mock_codes_list', { p_f: MKCF, p_off: off }) } catch (e) { if (location.hash == h && $('#mkCl')) $('#mkCl').innerHTML = `<p class="bad">${mkErr(e)}</p>`; return } const L = $('#mkCl'); if (!L || location.hash != h) return;
  const tab = (k, l) => `<button type="button" class="pill sm${MKCF == k ? ' on' : ''}" data-cf="${k}">${l} ${d.n[k]}</button>`, st = { run: 'ishlayapti', saved: 'tekshirilmagan', pending: 'tekshirilmoqda', error: 'AI xatosi', empty: "bo'sh" };
  const part = p => `<li><a href="#/mock/r/${p.id}" lang="de">${MKI[p.part].de}${p.n > 1 ? ` (${p.n})` : ''}</a><b>${p.score == null ? st[p.status] || '–' : mkF(p.score) + ' / ' + p.max}</b>${MKI[p.part].once ? `<button type="button" class="linkish" data-cr="${p.id}" title="Qayta topshirishga ruxsat">${ic('undo')}</button>` : ''}</li>`;
  L.innerHTML = `<p class="row" style="gap:6px">${tab('all', 'Hammasi')}${tab('free', "Bo'sh")}${tab('used', 'Ishlatilgan')}${tab('off', 'Bekor qilingan')}</p>${d.rows.length ? `<div class="mk-cs">${d.rows.map(c => `<article class="card${c.off ? ' off' : ''}"><header><b class="mk-c">${mkFmtC(c.code)}</b><span class="chip2">${c.off ? 'bekor qilingan' : c.user ? c.mock ? MKV(c.mock) : 'variant tanlamagan' : "bo'sh"}</span></header>
    <p>${c.note ? `<b>${esc(c.note)}</b> · ` : ''}${fmt(c.created)}${c.by ? ' · ' + esc(c.by) : ''}</p>${c.user ? `<p>${ic('user')}<a href="#/u/${encodeURIComponent(c.user)}">${esc(c.user)}</a> · ${fmt(c.used_at)}</p>` : ''}${c.parts.length ? `<ul>${c.parts.map(part).join('')}</ul>` : ''}
    <footer>${!c.user && !c.off ? `<button type="button" class="alt sm" data-cp="${c.code}">${ic('copy')} Nusxa</button><button type="button" class="alt sm" data-cm="${c.code}">${ic('send')} Xabar</button>` : ''}${c.off ? '' : `<button type="button" class="alt sm" data-cx="${c.id}" data-u="${c.user ? 1 : ''}">${ic('ban')} Bekor qilish</button>`}</footer></article>`).join('')}</div>` : `<p class="mute">Bu ro'yxatda kod yo'q.</p>`}
  ${d.cnt > 20 ? `<p class="row" style="gap:8px;justify-content:center"><button type="button" class="alt sm" data-co="${off - 20}"${off ? '' : ' disabled'}>${ic('left')} Oldingi</button><span class="mute">${off + 1}–${Math.min(off + 20, d.cnt)} / ${d.cnt}</span><button type="button" class="alt sm" data-co="${off + 20}"${off + 20 < d.cnt ? '' : ' disabled'}>Keyingi ${ic('right')}</button></p>` : ''}`;
  app.onclick = async e => { const g = k => e.target.closest(`[data-${k}]`), x = g('cp') || g('cm') || g('cf') || g('co') || g('cx') || g('cr'); if (!x || x.disabled) return; const D = x.dataset;
    if (D.cp) return mkCopy(mkFmtC(D.cp), 'Kod nusxalandi'); if (D.cm) return mkCopy(mkMsg(D.cm), 'Xabar matni nusxalandi'); if (D.cf) { MKCF = D.cf; return mkCodes() } if (D.co) return mkCodes(+D.co);
    try { if (D.cx) { if (!(await ask(D.u ? "Bu kod bekor qilinsa, foydalanuvchi variantni ocholmay qoladi. Bekor qilinsinmi?" : 'Kod bekor qilinsinmi?'))) return; await mkR('mock_code_revoke', { p_id: +D.cx }) } else { if (!(await ask("Bu urinish o'chiriladi va foydalanuvchi bo'limni yana bir marta topshira oladi. Davom etamizmi?"))) return; await mkR('mock_reset', { p_id: +D.cr }) } toast('Bajarildi', 'ok'); mkCodes(off) } catch (er) { toast(mkErr(er)) } };
}

/* ---------- Sprechen: Elena (AI sherik) bilan jonli suhbat ----------
   Tayyorgarlik (20 daqiqa) → 3 ta Teil. Brauzer Gemini Live bilan to'g'ridan-to'g'ri WebSocket orqali gaplashadi: kalitni har Teil uchun mock-ai beradi (bir martalik, vaqtinchalik).
   Mikrofon: 16 kHz PCM → Live'ga va MP3 ga (assets/lame.js), MP3 telefonda IndexedDB da turadi va oxirida bir marta baholashga ketadi (talaffuz uchun).
   Elena gapirayotganda mikrofon o'rniga jimlik yuboriladi: karnaydagi ovoz qaytib, suhbatni buzmasin. Matn (log) har gapdan keyin serverga saqlanadi. */
const SPW = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=';
let SPA = null, SPL = null;   // SPA — ovoz (mikrofon, karnay), SPL — jonli ulanish
const spWhy = c => c?.code == 1011 || /quota|exhaust|unavailable|overload/i.test(c?.reason || '') ? 'quota' : 'ws', spMsg = e => t('mkS_' + ({ ai_fail: 'busy', quota: 'busy', claim: 'busy', not_found: 'busy' }[e] || e)), spErr = e => { if (MK) SB.rpc('mock_sp_err', { p_id: MK.id, p_msg: e + (SPL?.why ? ' ' + SPL.why : '') }).then(() => { }, () => { }) };
const spIn = (to = '#/mock/run') => { try { sessionStorage.setItem('mz_next', to) } catch { } withBusy(DB.signOut()).then(() => { location.hash = '#/login' }) };
const spMicOk = () => !!(navigator.mediaDevices?.getUserMedia && (window.AudioContext || window.webkitAudioContext) && window.WebSocket) && !(NAT && NAT.version() < 2);   // Android ilovasida mikrofon 1.1 (kod 2) dan boshlab bor
async function spMic() {   // bosish paytida chaqiriladi
  if (SPA && SPA.stream.getAudioTracks().some(t => t.readyState == 'live')) { await SPA.ctx.resume(); return SPA } spMicOff();
  const C = window.AudioContext || window.webkitAudioContext, ctx = new C({ latencyHint: 'interactive' }); ctx.resume();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  const A = SPA = { ctx, stream, on: null, lvl: 0, buf: new Float32Array(0), pos: 0, t: 0, src: ctx.createMediaStreamSource(stream), out: ctx.createGain() }; A.out.connect(ctx.destination);
  const got = x => { let e = 0; for (let i = 0; i < x.length; i++) e += x[i] * x[i]; A.lvl = Math.max(Math.sqrt(e / x.length), A.lvl * .82); const y = spDown(A, x); if (y.length && A.on) A.on(y, A.lvl) }, mute = ctx.createGain(); mute.gain.value = 0; mute.connect(ctx.destination);
  try {
    if (!ctx.audioWorklet) throw 0; const u = URL.createObjectURL(new Blob(["class M extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n==2048){this.port.postMessage(this.b.slice(0));this.n=0}}return true}}registerProcessor('mz-mic',M)"], { type: 'text/javascript' }));
    await ctx.audioWorklet.addModule(u); URL.revokeObjectURL(u); A.node = new AudioWorkletNode(ctx, 'mz-mic', { numberOfOutputs: 1 }); A.node.port.onmessage = e => got(e.data);
  } catch { A.node = ctx.createScriptProcessor(2048, 1, 1); A.node.onaudioprocess = e => got(new Float32Array(e.inputBuffer.getChannelData(0))) }
  A.src.connect(A.node); A.node.connect(mute); await ctx.resume(); return A;
}
const spBarW = () => Math.min(100, Math.round(Math.sqrt(SPA?.lvl || 0) * 185));
function spMicOff() { const A = SPA; if (!A) return; SPA = null; A.on = null; try { A.stream.getTracks().forEach(t => t.stop()); A.node.disconnect(); A.src.disconnect(); A.ctx.close() } catch { } }
function spDown(A, x) {   // istalgan chastota → 16 kHz, 16 bit
  const r = A.ctx.sampleRate / 16000, b = new Float32Array(A.buf.length + x.length); b.set(A.buf); b.set(x, A.buf.length); const o = new Int16Array(Math.ceil(b.length / r)); let p = A.pos, n = 0;
  while (p + r <= b.length) { const i = Math.floor(p), z = Math.max(i + 1, Math.floor(p + r)); let s = 0; for (let k = i; k < z; k++) s += b[k]; s = Math.max(-1, Math.min(1, s / (z - i))); o[n++] = s * 32767; p += r }
  const k = Math.floor(p); A.buf = b.slice(k); A.pos = p - k; return o.subarray(0, n);
}
const spB64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s) };
const spPlaying = () => !!SPA && SPA.ctx.currentTime < SPA.t + .18;
function spPlay(b64) { const A = SPA; if (!A) return; const s = atob(b64), n = s.length >> 1, f = new Float32Array(n); for (let i = 0; i < n; i++) { let v = s.charCodeAt(2 * i) | s.charCodeAt(2 * i + 1) << 8; if (v > 32767) v -= 65536; f[i] = v / 32768 } if (!n) return; const b = A.ctx.createBuffer(1, n, 24000); b.copyToChannel(f, 0); const q = A.ctx.createBufferSource(); q.buffer = b; q.connect(A.out); const at = Math.max(A.ctx.currentTime + .06, A.t); q.start(at); A.t = at + b.duration; (A.q = A.q || []).push(q); q.onended = () => { const i = A.q.indexOf(q); if (i >= 0) A.q.splice(i, 1) } }
const spHush = () => { if (!SPA) return; (SPA.q || []).forEach(q => { try { q.stop() } catch { } }); SPA.q = []; SPA.t = 0 };
// yozuv saqlanadigan joy (IndexedDB): sahifa yopilib qolsa ham yo'qolmasin
const spDb = (m, fn) => new Promise((ok, no) => { try { const r = indexedDB.open('mz-mock', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onerror = () => no(r.error); r.onsuccess = () => { const d = r.result, x = d.transaction('a', m), q = fn(x.objectStore('a')); x.oncomplete = () => { ok(q?.result); d.close() }; x.onerror = () => { no(x.error); d.close() } } } catch (e) { no(e) } });
const spPut = (k, v) => spDb('readwrite', s => s.put(v, k)).catch(() => { }), spGet = k => spDb('readonly', s => s.get(k)).catch(() => null), spClear = id => spDb('readwrite', s => { [1, 2, 3].forEach(t => s.delete(id + ':' + t)) }).catch(() => { });
const spLame = () => window.lamejs ? Promise.resolve() : new Promise(ok => { const s = document.createElement('script'); s.src = 'assets/lame.js?v=127'; s.onload = s.onerror = ok; document.head.appendChild(s) });

function mkSpIntro(n) {
  const h = location.hash, C = [['Einander kennenlernen', 3, 15], ['Über ein Thema sprechen', 6, 30], ['Gemeinsam etwas planen', 6, 30]], I = MKI.sprechen;
  app.innerHTML = `<section class="card mk-in"><p class="mk-k">${MKV(n)} · telc Deutsch B1</p><h1 lang="de">Sprechen</h1><p class="mk-mt"><span>${ic('clock')}${t('mkMin', { n: I.min })}</span><span>${ic('target')}${t('mkPts', { n: I.max })}</span><span>${ic('info')}${t('mkOnce')}</span></p><p>${t('mkISpr')}</p>
  <ul class="mk-tl"><li><span>${t('mkSpP')}</span><small>${t('mkMin', { n: 20 })}</small><b></b></li>${C.map(([d, m, p], i) => `<li><span lang="de">Teil ${i + 1}: ${d}</span><small>${t('mkMin', { n: m })}</small><b>${t('mkPts', { n: p })}</b></li>`).join('')}</ul>
  <div class="mk-al"><p>${ic('listen')} ${t('mkSpQ')}</p>${spMicOk() ? `<div class="mk-mic"><button type="button" class="alt" id="mkMi">${ic('mic')} ${t('mkMic')}</button><span class="bar"><i id="mkMl" style="width:0"></i></span></div><p id="mkMs" class="mute" style="margin:10px 0 0" role="status">${t('mkMicF')}</p>` : `<p class="bad" style="margin:0">${t('mkMicOld')}${NAT ? ` <a href="#/app">${t('instT')}</a>` : ''}</p>`}</div>
  <p class="mk-wt">${ic('hour')}${t('mkAiT')}</p><p class="mute mk-pv">${t('mkPvV')}</p><p class="bad" id="mkIe" role="alert"></p><p class="mk-gb"><button type="button" class="cta" id="mkSt" disabled>${t('mkGo')}${ic('right')}</button></p></section>`;
  $('#mkSt').onclick = () => mkStart(n, 'sprechen');
  if ($('#mkMi')) $('#mkMi').onclick = async () => {
    const s = $('#mkMs'); s.className = 'mute'; s.textContent = '…'; let A; try { A = await spMic() } catch (e) { s.className = 'bad'; s.textContent = t('mkMicNo'); return }
    if (location.hash != h) return spMicOff(); s.textContent = t('mkMicS'); let ok = 0; clearInterval(MKT);
    MKT = setInterval(() => { const b = $('#mkMl'); if (!b || !SPA) return clearInterval(MKT); b.style.width = spBarW() + '%'; if (SPA.lvl > .02) ok++; if (ok == 9) { ok = 10; link() } }, 60);
  };
  // ovoz bor: endi jonli serverga yo'l sinaladi, vaqt faqat hammasi ishlasa boshlanadi
  const link = async () => {
    const s = $('#mkMs'); if (!s) return; s.className = 'mute'; s.innerHTML = `${ic('hour')} ${t('mkSC')}`; const e = await spProbe(n); if (location.hash != h || !$('#mkMs')) return;
    if (!e) { $('#mkSt').disabled = false; s.className = 'ok'; s.innerHTML = `${ic('ok')} ${t('mkSOk')}`; return hap('ok') }
    s.className = 'bad'; s.innerHTML = `${spMsg(e)} <button type="button" class="alt sm" id="mkLk">${e == 'auth' ? t('mkSIn') : t('mkSAg')}</button>`; $('#mkLk').onclick = e == 'auth' ? () => { try { sessionStorage.setItem('mz_next', h) } catch { } withBusy(DB.signOut()).then(() => { location.hash = '#/login' }) } : link;
  };
}
async function spProbe(n) {   // '' — hammasi joyida, aks holda sabab
  let e = ''; for (let k = 0; k < 2; k++) {
    const d = await mkFn({ a: 'probe', mock: n }); e = d.error || ''; if (e == 'auth') return e;
    if (d.token) e = await new Promise(ok => { const ws = new WebSocket(SPW + encodeURIComponent(d.token)), fin = x => { clearTimeout(tm); ok(x); try { ws.close() } catch { } }, tm = setTimeout(() => fin('ws'), 10000); ws.binaryType = 'arraybuffer'; ws.onopen = () => ws.send(JSON.stringify({ setup: { model: d.model } }));
      ws.onmessage = m => { try { if (JSON.parse(typeof m.data == 'string' ? m.data : new TextDecoder().decode(m.data)).setupComplete) fin('') } catch { } }; ws.onclose = c => fin(spWhy(c)) });
    if (!e) return ''; await new Promise(r => setTimeout(r, 1500));
  } return e;
}
/* holat: ans.step — '0' tayyorgarlik, '1'..'3' shu Teil ketyapti, '1e','2e' shu Teil tugadi (keyingisi hali boshlanmagan); ans.at — qadam boshlangan vaqt; 'f95' — aloqa uzilgan, shu Teil'ning 95 soniyasi o'tgan holda to'xtab turibdi */
const spStep = () => String(MK.ans.step || '0'), spTeil = () => +spStep()[0], spSec = k => MK.c.parts[k - 1].sec;
const spLeft = () => { const s = spStep(), k = spTeil(); return s == '0' ? (MK.c.prep || 1200) - (Date.now() - MK.t0) / 1000 : s[1] ? null : spSec(k) - spGone() };
const spGone = () => { const a = String(MK.ans.at || ''); return a[0] == 'f' ? +a.slice(1) || 0 : (Date.now() - (+a || Date.now())) / 1000 };   // shu Teil'da o'tgan soniya
const spHold = () => { if (!spStep()[1] && spTeil()) { mkSet({ at: 'f' + Math.round(spGone()) }); mkSave() } }, spCont = () => { mkSet({ at: String(Math.round(Date.now() - spGone() * 1000)) }) };
const spGo = step => { mkSet({ step, at: String(Date.now()) }); mkSave() };
function mkSpRun() {
  const M = MK, s = spStep(), k = spTeil(); if (!M.ans.log) M.ans.log = []; if (s == '3e') return mkFinish(false); if (!s[1] && k && spLeft() < 8) { spGo(k + 'e'); return mkSpRun() }
  const nx = s == '0' ? 1 : s[1] ? k + 1 : k, P = M.c.parts, live = SPL && SPL.teil == k && !s[1];
  const sheet = (i, open) => { const p = P[i - 1]; return `<article class="mk-paper mk-sh2"><p class="mk-k" lang="de">Teil ${i} · ${Math.round(p.sec / 60)} Minuten</p><h3 lang="de">${esc(p.ttl)}</h3><p lang="de">${esc(p.ins)}</p>${p.topics ? `<ul lang="de">${p.topics.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${p.card ? `<div class="mk-letter" lang="de"><p><b>${esc(p.topic)}</b></p><p>„${esc(p.card.text)}“</p><p class="mute">${esc(p.card.who)}</p></div>${p.qs ? `<div class="mk-qs" lang="de"><p><b>Darüber können Sie sprechen:</b></p><ul>${p.qs.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}` : ''}${p.sit ? `<div class="mk-letter" lang="de"><p>${esc(p.sit)}</p><ul>${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</article>` };
  const note = `<div class="card mk-wc"><h3 style="margin-top:0">${t('mkSpNote')}</h3><textarea id="mkNt" rows="6" lang="de" spellcheck="false" autocapitalize="sentences" maxlength="3000" placeholder="${t('mkSpNoteP')}">${esc(M.ans.note || '')}</textarea>${umBar(true, true)}</div>`;
  const start = `<section class="card mk-sg"><span class="mk-av">E</span><div><h2>${s == '0' ? t('mkSpT', { n: 1 }) : s[1] ? t('mkSpDone', { n: k }) : t('mkSpT', { n: k })}</h2><p lang="de">Teil ${nx}: ${esc(P[nx - 1].ttl)}</p></div><label class="mk-pt"><input type="checkbox" id="mkPt"${M.ptt ? ' checked' : ''}><span>${t('mkSpPtt')}</span></label><div class="bad" id="mkSe" role="alert"></div><button type="button" class="cta" id="mkSb">${ic('mic')}${t(s == '0' ? 'mkSpGo' : 'mkSpStart')}</button></section>`;
  app.innerHTML = `${mkTopBar()}<nav class="mk-tabs mk-stp"><span class="mk-tb${s == '0' ? ' on' : ' full'}">${t('mkSpP')}</span>${[1, 2, 3].map(i => `<span class="mk-tb${i == k && !s[1] ? ' on' : i < k || i == k && s[1] ? ' full' : ''}">Teil ${i}${i < k || i == k && s[1] ? `<small>${ic('check')}</small>` : ''}</span>`).join('')}</nav></div>
  <div class="mk-body">${s == '0' ? `<div class="mk-pr">${[1, 2, 3].map(i => sheet(i)).join('')}${note}</div>${start}` : `<div class="mk-2 r mk-tk2"><div>${live ? `<section class="card mk-lv" id="mkLv"><span class="mk-av big" id="mkAv">E</span><b>Elena</b><p id="mkLs" role="status">${t('mkSpConn')}</p><span class="bar mk-ml"><i id="mkMl"></i></span>${SPL.ptt ? `<button type="button" class="cta mk-pb" id="mkPb">${ic('mic')}<span>${t('mkSpTalk')}</span></button>` : ''}<button type="button" class="linkish" id="mkEn">${t('mkSpEnd')}</button></section>` : start}</div><div>${sheet(live || !s[1] ? k : nx)}${(M.ans.note || '').trim() ? `<div class="card mk-nv"><b>${t('mkSpNote')}</b><p lang="de">${esc(M.ans.note)}</p></div>` : ''}</div></div>`}</div>`;
  if ($('#mkNt')) $('#mkNt').oninput = e => mkSet({ note: e.target.value });
  if ($('#mkSb')) $('#mkSb').onclick = () => { M.ptt = !!$('#mkPt')?.checked; spStart(nx) };
  app.onclick = async e => { if (e.target.closest('#mkFi')) return mkAskFin(); if (e.target.closest('#mkEn') && await ask(t('mkSpEndQ'))) return spEnd(); const b = e.target.closest('#mkPb'); if (b) spPtt() };
  clearInterval(MKT); MKT = setInterval(spTick, 200); spTick(); wakeOn();
}
function spTick() {
  const M = MK; if (!M || M.part != 'sprechen') return clearInterval(MKT); const all = (M.end - Date.now()) / 1000, l = spLeft(), e = $('#mkT'); if (e) { e.textContent = mkTm(l == null ? all : Math.min(l, all)); $('#mkTc').classList.toggle('low', (l ?? all) < 30) }
  if (M.dirty && !M.sv && Date.now() - (M.rt || 0) > 8000) { M.rt = Date.now(); mkSave() } if (all <= 0) { spStop(); return mkOver() }
  if (spStep() == '0' && l <= 0 && !M.pe) { M.pe = 1; toast(t('mkSpTime'), 'ok', 6000); $('.mk-sg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }
  if (SPL && !spStep()[1]) { const L = SPL, ps = spPlaying(), b = $('#mkMl'), s = $('#mkLs'), box = $('#mkLv');
    if (b) b.style.width = ps ? '0' : spBarW() + '%'; if (box) box.dataset.s = !L.ready ? 'c' : ps ? 'a' : 'u';
    if (s) s.textContent = !L.ready ? t(L.re ? 'mkSpR' : 'mkSpConn') : ps ? t('mkSpA') : L.ptt && !L.talk ? t('mkSpTalkS') : L.spoke && Date.now() - L.spoke < 900 ? t('mkSpH') : t('mkSpU');
    if (L.ready && !ps && !L.ptt && !L.wait && Date.now() - Math.max(L.spoke || 0, L.said || 0) > 13000 && L.nudge < 4) { L.nudge++; L.said = Date.now(); spSend({ realtimeInput: { text: '[Hinweis der Prüfungsleitung: Dein Partner schweigt. Hilf ihm mit einer einfachen Frage.]' } }) }   // jim qolganda Elena yordam beradi
    if (l <= 0 && (!ps || l < -8)) spEnd() }
}
const spSend = o => { try { if (SPL?.ws?.readyState == 1) SPL.ws.send(JSON.stringify(o)) } catch { } };
async function spStart(k) {
  const M = MK, b = $('#mkSb'), er = $('#mkSe'); if (b) b.disabled = true; if (er) er.textContent = '';
  try { await spMic() } catch { if (b) b.disabled = false; if (er) er.textContent = t('mkMicNo'); return }
  await spLame(); if (MK != M) return spMicOff(); const cont = spStep() == String(k), old = cont ? await spGet(M.id + ':' + k) : null;
  SPL = { teil: k, ptt: !!M.ptt, ready: false, nudge: 0, said: Date.now(), u: '', a: '', pend: [], pn: 0, tries: 0, re: false, enc: window.lamejs ? new lamejs.Mp3Encoder(1, 16000, 32) : null, mp3: old ? [new Uint8Array(old)] : [], mt: Date.now() };
  if (b) b.innerHTML = ic('hour') + t('mkSpConn'); SPA.on = spFeed; let e = await spOpen(); if (e && !['auth', 'time', 'lives'].includes(e) && SPL && MK == M) { spErr(e); await new Promise(r => setTimeout(r, 1500)); if (SPL && MK == M) e = await spOpen() } if (MK != M || !SPL) return;
  if (e) { spErr(e); spStop(); if (e == 'time') return mkOver(); if (b) { b.disabled = false; b.innerHTML = ic('mic') + t(cont || k > 1 ? 'mkSpStart' : 'mkSpGo') } if (er) { er.innerHTML = `<p>${spMsg(e)}${e == 'lives' ? '' : ' ' + t('mkSKeep')}</p>${e == 'auth' ? `<button type="button" class="alt sm" id="mkIn">${t('mkSIn')}</button>` : ''}`; if ($('#mkIn')) $('#mkIn').onclick = spIn } return }
  if (cont) spCont(); else spGo(String(k)); mkSpRun(); scrollTo(0, 0);
}
function spFeed(pcm) {   // har ~45 ms da 16 kHz bo'lak
  const L = SPL; if (!L) return; const mute = spPlaying() || !L.ready, loud = SPA.lvl > .018;
  if (!mute && loud) { L.vn = (L.vn || 0) + 1; if (L.vn > 4) { L.spoke = Date.now(); L.nudge = 0 } } else L.vn = 0;
  if (L.ready && !mute && L.enc) { const x = L.enc.encodeBuffer(pcm); if (x.length) L.mp3.push(new Uint8Array(x)) } if (Date.now() - L.mt > 20000) { L.mt = Date.now(); spKeep() }
  if (!L.ready || (L.ptt && !L.talk)) return; L.pend.push(mute ? new Int16Array(pcm.length) : pcm.slice()); L.pn += pcm.length; if (L.pn < 1600) return;
  const a = new Int16Array(L.pn); let o = 0; L.pend.forEach(p => { a.set(p, o); o += p.length }); L.pend = []; L.pn = 0; spSend({ realtimeInput: { audio: { data: spB64(new Uint8Array(a.buffer)), mimeType: 'audio/pcm;rate=16000' } } });
}
const spKeep = async () => { const L = SPL, M = MK; if (!L || !M || !L.mp3.length) return; const b = await new Blob(L.mp3).arrayBuffer(); return spPut(M.id + ':' + L.teil, b) };
async function spOpen() {
  const M = MK, L = SPL, log = (M.ans.log || []).filter(x => x.t == L.teil), hist = log.slice(-14).map(x => (x.w == 'u' ? 'Partner: ' : 'Elena: ') + x.x).join('\n').slice(-3500); let d = null;
  d = await mkFn({ a: 'live', id: M.id, teil: L.teil, ptt: L.ptt, hist }); if (d.left && MK == M) { M.end = Math.max(M.end, Date.now() + d.left * 1000); mkPut() } if (SPL != L) return 'off'; if (!d.token) return d.error || 'ai_fail'; L.why = '';
  return new Promise(ok => {   // '' — ulandi, aks holda sabab
    let done = false; const fin = v => { if (!done) { done = true; clearTimeout(tm); ok(v) } }, tm = setTimeout(() => { L.why = 'timeout'; fin('ws'); try { ws.close() } catch { } }, 12000), ws = new WebSocket(SPW + encodeURIComponent(d.token)); ws.binaryType = 'arraybuffer'; L.ws = ws;
    ws.onopen = () => ws.send(JSON.stringify({ setup: { model: d.model } }));
    ws.onmessage = e => { if (SPL != L || L.ws != ws) return; let m; try { m = JSON.parse(typeof e.data == 'string' ? e.data : new TextDecoder().decode(e.data)) } catch { return }
      if (m.setupComplete) { L.ready = true; L.re = false; L.said = Date.now(); L.wait = true; spSend({ realtimeInput: { text: hist ? '[Hinweis der Prüfungsleitung: Die Verbindung steht wieder. Bitte mach weiter.]' : '[Hinweis der Prüfungsleitung: Die Prüfung beginnt jetzt. Bitte fang an.]' } }); return fin('') }
      const c = m.serverContent; if (!c) return; (c.modelTurn?.parts || []).forEach(p => { if (p.inlineData?.data) { L.wait = false; spPlay(p.inlineData.data); L.said = Date.now() + 400 } });
      if (c.inputTranscription?.text) { L.u += c.inputTranscription.text; L.nudge = 0 } if (c.outputTranscription?.text) L.a += c.outputTranscription.text; if (c.interrupted) spHush(); if (c.turnComplete) { L.wait = false; spLog() } };
    ws.onclose = c => { if (!done) L.why = `${c.code} ${c.reason || ''}`.slice(0, 60); fin(spWhy(c)); if (SPL == L && L.ws == ws && L.ready) { L.ready = false; L.re = true; spRe() } };
  });
}
async function spRe() {   // aloqa uzildi: 3 martagacha qayta ulanish, suhbat shu joyidan davom etadi
  const L = SPL; let e = 'ws'; spLog(); spHold(); while (SPL == L && L.tries < 4) { L.tries++; await new Promise(r => setTimeout(r, 900 * L.tries)); if (SPL != L) return; e = await spOpen(); if (!e) { if (SPL == L) spCont(); return } if (['auth', 'time', 'lives'].includes(e)) break }
  if (SPL == L) { spErr(e); spStop(); mkSpRun(); const x = $('#mkSe'); if (x) { x.innerHTML = `<p>${spMsg(e)}${e == 'lives' ? '' : ' ' + t('mkSKeep')}</p>` } }
}
function spLog() { const L = SPL, M = MK; if (!L || !M) return; const u = L.u.trim(), a = L.a.trim(); L.u = L.a = ''; if (!u && !a) return; const x = [...(M.ans.log || [])]; if (u) x.push({ t: L.teil, w: 'u', x: u }); if (a) x.push({ t: L.teil, w: 'a', x: a }); mkSet({ log: x }) }
function spPtt() { const L = SPL; if (!L?.ready || spPlaying()) return; L.talk = !L.talk; hap('tap'); if (L.talk) { L.pend = []; L.pn = 0; spSend({ realtimeInput: { activityStart: {} } }) } else { L.wait = true; spSend({ realtimeInput: { activityEnd: {} } }) } const b = $('#mkPb'); if (b) { b.classList.toggle('on', L.talk); b.querySelector('span').textContent = t(L.talk ? 'mkSpStop' : 'mkSpTalk') } }
async function spStop() { const L = SPL; if (!L) return; spLog(); if (L.enc) { try { const x = L.enc.flush(); if (x.length) L.mp3.push(new Uint8Array(x)) } catch { } L.enc = null } const k = spKeep(); SPL = null; spHush(); try { L.ws?.close() } catch { } if (SPA) SPA.on = null; await k }
async function spEnd() { const k = SPL?.teil || spTeil(); if (MK.ending) return; MK.ending = 1; await spStop(); if (!MK) return; MK.ending = 0; if (k == 3) { spMicOff(); mkSet({ step: '3e' }); return mkFinish(false) } spGo(k + 'e'); mkSpRun(); scrollTo(0, 0) }
window.mkSpLeave = () => { spStop(); spMicOff() };

const mkSpD = { A: ['Ausdrucksfähigkeit', 'mkCrA'], T: ['Aufgabenbewältigung', 'mkCrT1'], F: ['Formale Richtigkeit', 'mkCrF'], P: ['Aussprache', 'mkCrP'] };
function mkSpRes(r) {
  const log = r.answers?.log || [], own = log.length ? `<section class="card"><h2>${t('mkSpLog')}</h2>${[1, 2, 3].filter(k => log.some(x => x.t == k)).map(k => `<details class="mk-sc"><summary lang="de">Teil ${k}: ${esc(r.content.parts[k - 1].ttl)}${ic('chev')}</summary><div class="mk-dl" lang="de">${log.filter(x => x.t == k).map(x => `<p class="${x.w}"><b>${x.w == 'u' ? t('mkSpMe') : 'Elena'}</b>${esc(x.x)}</p>`).join('')}</div></details>`).join('')}</section>` : '', d = r.detail;
  if (r.status == 'empty') return `<section class="card"><p style="margin-top:0">${t('mkEmptyS')}</p><a class="btn" href="#/mock/${r.mock}/sprechen">${t('mkGo')}</a></section>`; if (r.status != 'done' || !d) return `<section class="card">${mkAiBtn(r)}</section>${own}`;
  return `<section class="card"><p class="mk-sy">${esc(d.summary)}</p>${d.pron ? `<p class="mk-pn">${ic('vol')}<span>${esc(d.pron)}</span></p>` : ''}${d.noaudio ? `<p class="mute">${t('mkSpNoA')}</p>` : ''}</section>
  ${d.parts.map(p => `<section class="card mk-spp"><header class="mk-hd"><h2 lang="de">Teil ${p.t}: ${esc(r.content.parts[p.t - 1].ttl)}</h2><b>${mkF(p.p)} / ${p.max}</b></header><ul class="mk-cq">${Object.entries(p.c).map(([k, c]) => `<li>${mkGr(c.g)}<div><b lang="de">${mkSpD[k][0]}</b><small>${t(mkSpD[k][1])}</small></div><span>${mkF(c.p)}</span></li>`).join('')}</ul><p>${esc(p.why)}</p></section>`).join('')}${mkErrT(d)}${own}${mkTips(d)}`;
}
async function mkSpBody(r) { const f = new FormData(); f.append('a', 'speak'); f.append('v', '2'); f.append('id', r.id); f.append('lang', LANG); for (const k of [1, 2, 3]) { const b = await spGet(r.id + ':' + k); if (b?.byteLength > 2000) f.append('t' + k, new File([b], `t${k}.mp3`, { type: 'audio/mp3' })) } return f }
