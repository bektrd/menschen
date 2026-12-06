// diePerspektive — grammatika (Menschen A1.1 mavzulari bo'yicha, tushuntirish va mashqlar mustaqil yozilgan).
// Tuzilish: GRAMMAR[kitob] = [{ u: dars, name, points: [{ t, x, tbl, ex, tip }], mc: [[savol, [variantlar], to'g'ri_indeks]], fill: [[savol, javob | 'javob1|javob2']] }]
// t / x / tip = { uz, ru, en }. ex = [nemischa, uz, ru, en]. tbl = { h: [ustunlar], r: [[qatorlar]] }.
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR['a1.1'] = [
{
  u: 1, name: 'Konjugation (Singular) · W-Fragen',
  points: [
    {
      t: { uz: "Fe'lning tuslanishi: birlik", ru: 'Спряжение глагола: единственное число', en: 'Verb conjugation: singular' },
      x: {
        uz: "Nemis tilida fe'l <b>shaxsga qarab o'zgaradi</b>. Lug'atdagi shakl — <b>infinitiv</b> (wohn<b>en</b>, komm<b>en</b>). Undan <b>-en</b> ni olib tashlasak, <b>o'zak</b> qoladi (wohn-, komm-), keyin shaxs qo'shimchasini qo'shamiz: <b>ich → -e</b>, <b>du → -st</b>, <b>er/sie/es → -t</b>, <b>Sie → -en</b>.<br>O'zagi <b>-s, -ß, -z</b> bilan tugasa, <b>du</b> shaklida faqat <b>-t</b> qo'shiladi: du hei<b>ßt</b>.<br><b>sein</b> (bo'lmoq) — noto'g'ri fe'l, uni yodlash kerak: bin, bist, ist, sind.",
        ru: 'В немецком глагол <b>меняется по лицам</b>. В словаре стоит <b>инфинитив</b> (wohn<b>en</b>, komm<b>en</b>). Убираем <b>-en</b> — получаем <b>основу</b> (wohn-, komm-) и добавляем окончание: <b>ich → -e</b>, <b>du → -st</b>, <b>er/sie/es → -t</b>, <b>Sie → -en</b>.<br>Если основа кончается на <b>-s, -ß, -z</b>, у <b>du</b> добавляется только <b>-t</b>: du hei<b>ßt</b>.<br><b>sein</b> (быть) — неправильный глагол, его формы нужно выучить: bin, bist, ist, sind.',
        en: 'German verbs <b>change with the person</b>. The dictionary form is the <b>infinitive</b> (wohn<b>en</b>, komm<b>en</b>). Remove <b>-en</b> to get the <b>stem</b> (wohn-, komm-) and add the ending: <b>ich → -e</b>, <b>du → -st</b>, <b>er/sie/es → -t</b>, <b>Sie → -en</b>.<br>If the stem ends in <b>-s, -ß, -z</b>, <b>du</b> only adds <b>-t</b>: du hei<b>ßt</b>.<br><b>sein</b> (to be) is irregular — learn its forms: bin, bist, ist, sind.'
      },
      tbl: { h: ['', 'wohnen', 'kommen', 'heißen', 'sein'], r: [['ich', 'wohn<b>e</b>', 'komm<b>e</b>', 'heiß<b>e</b>', '<b>bin</b>'], ['du', 'wohn<b>st</b>', 'komm<b>st</b>', 'heiß<b>t</b>', '<b>bist</b>'], ['er / sie / es', 'wohn<b>t</b>', 'komm<b>t</b>', 'heiß<b>t</b>', '<b>ist</b>'], ['Sie', 'wohn<b>en</b>', 'komm<b>en</b>', 'heiß<b>en</b>', '<b>sind</b>']] },
      ex: [
        ['Ich heiße Bekzod.', 'Mening ismim Bekzod.', 'Меня зовут Бекзод.', 'My name is Bekzod.'],
        ['Du kommst aus Usbekistan.', 'Sen O\'zbekistondansan.', 'Ты из Узбекистана.', 'You come from Uzbekistan.'],
        ['Sie wohnt in Berlin.', 'U (ayol) Berlinda yashaydi.', 'Она живёт в Берлине.', 'She lives in Berlin.'],
        ['Frau Weber, Sie sind Lehrerin.', 'Veber xonim, siz o\'qituvchisiz.', 'Фрау Вебер, вы учительница.', 'Mrs Weber, you are a teacher.']
      ],
      tip: { uz: "<b>du</b> — do'st, oila, bolalar bilan (sen). <b>Sie</b> — rasmiy (Siz), doim katta harf bilan yoziladi va ko'plikdagi <i>sie</i> (ular) bilan bir xil shaklda bo'ladi.", ru: '<b>du</b> — с друзьями, семьёй, детьми (ты). <b>Sie</b> — вежливая форма (вы), всегда с большой буквы и по форме совпадает с <i>sie</i> (они).', en: '<b>du</b> is for friends, family and children. <b>Sie</b> is the polite "you": always capitalised, and its verb form is the same as plural <i>sie</i> (they).' }
    },
    {
      t: { uz: 'W-savollar (W-Fragen)', ru: 'Вопросы с W-словом (W-Fragen)', en: 'W-questions (W-Fragen)' },
      x: {
        uz: "Savol so'zlari ko'pincha <b>W</b> harfi bilan boshlanadi: <b>Wer?</b> (kim?), <b>Was?</b> (nima?), <b>Wie?</b> (qanday? / qanaqa?), <b>Wo?</b> (qayerda?), <b>Woher?</b> (qayerdan?).<br>Tartib qat'iy: <b>1-o'rinda W-so'z</b>, <b>2-o'rinda fe'l</b>, keyin ega. Fe'l <b>doim 2-o'rinda</b> turadi — bu nemis gapining asosiy qoidasi.",
        ru: 'Вопросительные слова обычно начинаются на <b>W</b>: <b>Wer?</b> (кто?), <b>Was?</b> (что?), <b>Wie?</b> (как?), <b>Wo?</b> (где?), <b>Woher?</b> (откуда?).<br>Порядок строгий: <b>1-е место — W-слово</b>, <b>2-е место — глагол</b>, затем подлежащее. Глагол <b>всегда на 2-м месте</b> — главное правило немецкого предложения.',
        en: 'Question words usually start with <b>W</b>: <b>Wer?</b> (who?), <b>Was?</b> (what?), <b>Wie?</b> (how?), <b>Wo?</b> (where?), <b>Woher?</b> (where from?).<br>The order is fixed: <b>position 1 — the W-word</b>, <b>position 2 — the verb</b>, then the subject. The verb is <b>always in position 2</b> — the key rule of German sentences.'
      },
      tbl: { h: ['Position 1', 'Position 2 (Verb)', 'Subjekt …'], r: [['Wie', 'heißt', 'du?'], ['Woher', 'kommen', 'Sie?'], ['Wo', 'wohnt', 'Anna?'], ['Wer', 'ist', 'das?'], ['Was', 'ist', 'das?']] },
      ex: [
        ['Wie heißen Sie? – Ich heiße Nicole.', 'Ismingiz nima? – Ismim Nikol.', 'Как вас зовут? – Меня зовут Николь.', 'What is your name? – My name is Nicole.'],
        ['Woher kommst du? – Aus Spanien.', 'Qayerdansan? – Ispaniyadan.', 'Откуда ты? – Из Испании.', 'Where are you from? – From Spain.'],
        ['Wo wohnst du? – In Taschkent.', 'Qayerda yashaysan? – Toshkentda.', 'Где ты живёшь? – В Ташкенте.', 'Where do you live? – In Tashkent.']
      ],
      tip: { uz: "<b>Wo?</b> joyni so'raydi (in Berlin), <b>Woher?</b> qayerdan kelganini so'raydi (aus Berlin). Javobda <b>in</b> va <b>aus</b> ni chalkashtirmang.", ru: '<b>Wo?</b> — о месте (in Berlin), <b>Woher?</b> — о происхождении (aus Berlin). Не путайте <b>in</b> и <b>aus</b> в ответе.', en: '<b>Wo?</b> asks about place (in Berlin), <b>Woher?</b> about origin (aus Berlin). Don\'t mix up <b>in</b> and <b>aus</b> in the answer.' }
    }
  ],
  mc: [
    ['Ich ___ Nicole.', ['heiße', 'heißt', 'heißen'], 0],
    ['Woher ___ du?', ['komme', 'kommst', 'kommt'], 1],
    ['Er ___ in Berlin.', ['wohne', 'wohnst', 'wohnt'], 2],
    ['___ heißen Sie?', ['Wie', 'Wo', 'Woher'], 0],
    ['___ wohnst du? – In Taschkent.', ['Woher', 'Wo', 'Wer'], 1],
    ['Du ___ aus Spanien.', ['bin', 'bist', 'ist'], 1],
    ['___ ist das? – Das ist Herr Müller.', ['Was', 'Wer', 'Wie'], 1],
    ['Woher kommen ___? – Ich komme aus Polen.', ['du', 'Sie', 'er'], 1]
  ],
  fill: [
    ['Ich ___ aus Usbekistan. (kommen)', 'komme'],
    ['Wie ___ du? (heißen)', 'heißt|heisst'],
    ['Frau Weber, Sie ___ in Wien. (wohnen)', 'wohnen'],
    ['Er ___ Tom. (sein)', 'ist'],
    ['Ich ___ Lehrerin. (sein)', 'bin'],
    ['___ kommst du? – Aus Italien.', 'Woher'],
    ['___ wohnen Sie? – In Hamburg.', 'Wo'],
    ['Du ___ in München. (wohnen)', 'wohnst']
  ]
},
{
  u: 2, name: 'Konjugation (Plural) · Negation mit nicht · Wortbildung -in',
  points: [
    {
      t: { uz: "Fe'lning tuslanishi: birlik va ko'plik", ru: 'Спряжение: единственное и множественное число', en: 'Conjugation: singular and plural' },
      x: {
        uz: "Ko'plikda uchta shakl bor: <b>wir → -en</b>, <b>ihr → -t</b>, <b>sie/Sie → -en</b>. E'tibor bering: <b>wir</b> va <b>sie/Sie</b> shakli infinitiv bilan bir xil.<br>O'zagi <b>-t</b> yoki <b>-d</b> bilan tugaydigan fe'llarga (arbeit-, find-) talaffuz oson bo'lishi uchun <b>-e-</b> qo'shiladi: du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t.<br><b>haben</b> (ega bo'lmoq) qisman noto'g'ri: du <b>hast</b>, er <b>hat</b>.",
        ru: 'Во множественном числе три формы: <b>wir → -en</b>, <b>ihr → -t</b>, <b>sie/Sie → -en</b>. Обратите внимание: формы <b>wir</b> и <b>sie/Sie</b> совпадают с инфинитивом.<br>Если основа кончается на <b>-t</b> или <b>-d</b> (arbeit-, find-), для удобства произношения вставляется <b>-e-</b>: du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t.<br><b>haben</b> (иметь) частично неправильный: du <b>hast</b>, er <b>hat</b>.',
        en: 'The plural has three forms: <b>wir → -en</b>, <b>ihr → -t</b>, <b>sie/Sie → -en</b>. Note that <b>wir</b> and <b>sie/Sie</b> look like the infinitive.<br>If the stem ends in <b>-t</b> or <b>-d</b> (arbeit-, find-), an extra <b>-e-</b> makes it easier to say: du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t.<br><b>haben</b> (to have) is partly irregular: du <b>hast</b>, er <b>hat</b>.'
      },
      tbl: { h: ['', 'wohnen', 'arbeiten', 'haben', 'sein'], r: [['ich', 'wohne', 'arbeite', 'habe', 'bin'], ['du', 'wohnst', 'arbeit<b>e</b>st', '<b>hast</b>', 'bist'], ['er / sie / es', 'wohnt', 'arbeit<b>e</b>t', '<b>hat</b>', 'ist'], ['wir', 'wohn<b>en</b>', 'arbeit<b>en</b>', 'hab<b>en</b>', '<b>sind</b>'], ['ihr', 'wohn<b>t</b>', 'arbeit<b>e</b>t', 'hab<b>t</b>', '<b>seid</b>'], ['sie / Sie', 'wohn<b>en</b>', 'arbeit<b>en</b>', 'hab<b>en</b>', '<b>sind</b>']] },
      ex: [
        ['Wir wohnen in Samarkand.', 'Biz Samarqandda yashaymiz.', 'Мы живём в Самарканде.', 'We live in Samarkand.'],
        ['Ihr seid Studenten.', 'Sizlar talabasizlar.', 'Вы студенты.', 'You (all) are students.'],
        ['Er arbeitet als Ingenieur.', 'U muhandis bo\'lib ishlaydi.', 'Он работает инженером.', 'He works as an engineer.']
      ],
      tip: { uz: "<b>ihr</b> — bir nechta do'stga «sizlar» deganda ishlatiladi. Rasmiy «Siz» esa doim <b>Sie</b>, bitta odamga ham, ko'pchilikka ham.", ru: '<b>ihr</b> — «вы» к нескольким друзьям. Вежливое «Вы» — всегда <b>Sie</b>, к одному человеку и к нескольким.', en: '<b>ihr</b> is "you" for several friends. The polite "you" is always <b>Sie</b>, for one person or many.' }
    },
    {
      t: { uz: '<i>nicht</i> bilan inkor', ru: 'Отрицание с <i>nicht</i>', en: 'Negation with <i>nicht</i>' },
      x: {
        uz: "<b>nicht</b> — «emas / yo'q» ma'nosida fe'l, sifat yoki butun gapni inkor qiladi.<br>• Fe'lni inkor qilsa, odatda <b>gap oxirida</b>: Er arbeitet <b>nicht</b>.<br>• Sifat yoki joydan <b>oldin</b> keladi: Ich bin <b>nicht</b> verheiratet. Ich wohne <b>nicht</b> in Berlin.",
        ru: '<b>nicht</b> отрицает глагол, прилагательное или всё предложение.<br>• При отрицании глагола обычно стоит <b>в конце</b>: Er arbeitet <b>nicht</b>.<br>• Перед прилагательным или местом: Ich bin <b>nicht</b> verheiratet. Ich wohne <b>nicht</b> in Berlin.',
        en: '<b>nicht</b> negates a verb, an adjective or the whole sentence.<br>• Negating the verb, it usually goes <b>at the end</b>: Er arbeitet <b>nicht</b>.<br>• It comes <b>before</b> an adjective or a place: Ich bin <b>nicht</b> verheiratet. Ich wohne <b>nicht</b> in Berlin.'
      },
      ex: [
        ['Ich bin nicht verheiratet, ich bin ledig.', 'Men uylanmaganman, bo\'ydoqman.', 'Я не женат, я холост.', 'I\'m not married, I\'m single.'],
        ['Sie wohnt nicht in Wien.', 'U Venada yashamaydi.', 'Она не живёт в Вене.', 'She doesn\'t live in Vienna.'],
        ['Paul arbeitet heute nicht.', 'Pol bugun ishlamaydi.', 'Пауль сегодня не работает.', 'Paul isn\'t working today.']
      ],
      tip: { uz: "<b>nein</b> — savolga «yo'q» javobi; <b>nicht</b> — gap ichidagi inkor: <i>Nein, ich wohne nicht hier.</i>", ru: '<b>nein</b> — ответ «нет» на вопрос; <b>nicht</b> — отрицание внутри предложения: <i>Nein, ich wohne nicht hier.</i>', en: '<b>nein</b> answers a question ("no"); <b>nicht</b> negates inside a sentence: <i>Nein, ich wohne nicht hier.</i>' }
    },
    {
      t: { uz: 'So\'z yasash: <i>-in</i> (ayol kasblari)', ru: 'Словообразование: <i>-in</i> (женские профессии)', en: 'Word formation: <i>-in</i> (female job titles)' },
      x: {
        uz: "Erkak kasbiga <b>-in</b> qo'shilsa, ayol shakli hosil bo'ladi va artikl <b>die</b> ga aylanadi: der Lehrer → <b>die</b> Lehrer<b>in</b>.<br>Ba'zi so'zlarda unli <b>umlaut</b> oladi: der Arzt → die <b>Ä</b>rztin, der Koch → die K<b>ö</b>chin.<br>Ayollar ko'pligi: <b>-innen</b>: die Lehrer<b>innen</b>.",
        ru: 'Добавляя <b>-in</b> к мужской профессии, получаем женскую форму с артиклем <b>die</b>: der Lehrer → <b>die</b> Lehrer<b>in</b>.<br>Иногда гласная получает <b>умлаут</b>: der Arzt → die <b>Ä</b>rztin, der Koch → die K<b>ö</b>chin.<br>Множественное число женщин: <b>-innen</b>: die Lehrer<b>innen</b>.',
        en: 'Adding <b>-in</b> to a male job title makes the female form, with the article <b>die</b>: der Lehrer → <b>die</b> Lehrer<b>in</b>.<br>Some words take an <b>umlaut</b>: der Arzt → die <b>Ä</b>rztin, der Koch → die K<b>ö</b>chin.<br>Plural for women: <b>-innen</b>: die Lehrer<b>innen</b>.'
      },
      tbl: { h: ['der (♂)', 'die (♀)', 'die (♀, Plural)'], r: [['der Lehrer', 'die Lehrer<b>in</b>', 'die Lehrer<b>innen</b>'], ['der Student', 'die Student<b>in</b>', 'die Student<b>innen</b>'], ['der Arzt', 'die <b>Ä</b>rzt<b>in</b>', 'die Ärzt<b>innen</b>'], ['der Journalist', 'die Journalist<b>in</b>', 'die Journalist<b>innen</b>'], ['der Kellner', 'die Kellner<b>in</b>', 'die Kellner<b>innen</b>']] },
      ex: [
        ['Maria ist Ärztin von Beruf.', 'Mariya kasbi bo\'yicha shifokor.', 'Мария по профессии врач.', 'Maria is a doctor by profession.'],
        ['Wir sind Studentinnen.', 'Biz talaba qizlarmiz.', 'Мы студентки.', 'We are (female) students.']
      ],
      tip: { uz: "Kasb aytilganda artikl ishlatilmaydi: <i>Ich bin <b>Lehrerin</b>.</i> (<s>eine Lehrerin</s> emas).", ru: 'Когда называем профессию, артикль не нужен: <i>Ich bin <b>Lehrerin</b>.</i>', en: 'No article when you state your job: <i>Ich bin <b>Lehrerin</b>.</i>' }
    }
  ],
  mc: [
    ['Wir ___ in Taschkent.', ['wohnt', 'wohnen', 'wohnst'], 1],
    ['Ihr ___ Studenten.', ['sind', 'seid', 'seit'], 1],
    ['Er ___ als Ingenieur.', ['arbeitet', 'arbeitt', 'arbeiten'], 0],
    ['___ ihr aus Russland?', ['Kommt', 'Kommen', 'Kommst'], 0],
    ['Anna ist Ärztin. Paul ist ___.', ['Ärztin', 'Arzt', 'Ärzt'], 1],
    ['Ich bin ___ verheiratet. Ich bin ledig.', ['nicht', 'kein', 'nein'], 0],
    ['Maria ist ___ von Beruf.', ['Lehrer', 'Lehrerin', 'Lehrerinnen'], 1],
    ['Sie (sie, Plural) ___ zwei Kinder.', ['hat', 'haben', 'habt'], 1]
  ],
  fill: [
    ['Wir ___ Deutsch. (lernen)', 'lernen'],
    ['Ihr ___ in Berlin. (wohnen)', 'wohnt'],
    ['Du ___ viel. (arbeiten)', 'arbeitest'],
    ['Er ___ 25 Jahre alt. (sein)', 'ist'],
    ['Wir ___ Journalisten. (sein)', 'sind'],
    ['Du ___ ein Handy. (haben)', 'hast'],
    ['Ich wohne ___ in Hamburg, ich wohne in Köln.', 'nicht'],
    ['Herr Kim ist Koch. Frau Kim ist ___.', 'Köchin|Koechin']
  ]
},
{
  u: 3, name: 'Ja/Nein-Fragen · Possessivartikel mein/dein · Vokalwechsel',
  points: [
    {
      t: { uz: "Ha/yo'q savollari va <i>ja – nein – doch</i>", ru: 'Вопросы «да/нет» и <i>ja – nein – doch</i>', en: 'Yes/no questions and <i>ja – nein – doch</i>' },
      x: {
        uz: "So'roq so'zisiz savolda <b>fe'l 1-o'ringa</b> chiqadi: <b>Wohnst</b> du in Berlin?<br>Javoblar: <b>Ja</b> — ha; <b>Nein</b> — yo'q.<br><b>Doch</b> — maxsus so'z: savol <b>inkor</b> shaklda bo'lsa (nicht / kein bilan), lekin javob <b>ijobiy</b> bo'lsa ishlatiladi. <i>Bist du nicht verheiratet? – <b>Doch</b>!</i> = «Yo'q, uylanganman!»",
        ru: 'В вопросе без вопросительного слова <b>глагол стоит на 1-м месте</b>: <b>Wohnst</b> du in Berlin?<br>Ответы: <b>Ja</b> — да; <b>Nein</b> — нет.<br><b>Doch</b> — особое слово: когда вопрос <b>отрицательный</b> (с nicht / kein), а ответ <b>положительный</b>. <i>Bist du nicht verheiratet? – <b>Doch</b>!</i> = «Нет, женат!»',
        en: 'In a question without a question word, <b>the verb comes first</b>: <b>Wohnst</b> du in Berlin?<br>Answers: <b>Ja</b> — yes; <b>Nein</b> — no.<br><b>Doch</b> is special: use it when the question is <b>negative</b> (with nicht / kein) but your answer is <b>positive</b>. <i>Bist du nicht verheiratet? – <b>Doch</b>!</i> = "Yes, I am!"'
      },
      tbl: { h: ['Frage', '✔', '✘'], r: [['Kommst du aus Polen?', '<b>Ja</b>, aus Polen.', '<b>Nein</b>, aus Usbekistan.'], ['Kommst du <b>nicht</b> aus Polen?', '<b>Doch</b>, aus Polen.', '<b>Nein</b>, nicht aus Polen.']] },
      ex: [
        ['Sprichst du Englisch? – Ja, ein bisschen.', 'Inglizcha gapirasanmi? – Ha, ozgina.', 'Ты говоришь по-английски? – Да, немного.', 'Do you speak English? – Yes, a little.'],
        ['Hast du keine Geschwister? – Doch, einen Bruder.', 'Aka-ukang yo\'qmi? – Bor, bitta akam bor.', 'У тебя нет братьев и сестёр? – Есть, брат.', 'Don\'t you have any siblings? – Yes, I have a brother.']
      ],
      tip: { uz: "Savol oxirida ovoz <b>ko'tariladi</b> ↗ — bu ham uni savol qiladi.", ru: 'В конце вопроса голос <b>повышается</b> ↗.', en: 'Your voice <b>rises</b> ↗ at the end of a yes/no question.' }
    },
    {
      t: { uz: 'Egalik artikllari: <i>mein, dein, Ihr</i>', ru: 'Притяжательные артикли: <i>mein, dein, Ihr</i>', en: 'Possessive articles: <i>mein, dein, Ihr</i>' },
      x: {
        uz: "<b>mein</b> — mening, <b>dein</b> — sening, <b>Ihr</b> — Sizning (rasmiy).<br>Shakli otning jinsiga bog'liq: <b>der</b> va <b>das</b> so'zlar oldida — <b>mein / dein</b>; <b>die</b> so'zlar va <b>ko'plik</b> oldida — <b>meine / deine</b> (oxirida -e).",
        ru: '<b>mein</b> — мой, <b>dein</b> — твой, <b>Ihr</b> — Ваш (вежливо).<br>Форма зависит от рода существительного: перед <b>der</b> и <b>das</b> — <b>mein / dein</b>; перед <b>die</b> и во <b>множественном числе</b> — <b>meine / deine</b> (с -e).',
        en: '<b>mein</b> = my, <b>dein</b> = your (informal), <b>Ihr</b> = your (polite).<br>The form depends on the noun: before <b>der</b> and <b>das</b> nouns — <b>mein / dein</b>; before <b>die</b> nouns and <b>plurals</b> — <b>meine / deine</b> (add -e).'
      },
      tbl: { h: ['', 'der / das', 'die', 'die (Plural)'], r: [['ich', 'mein Vater / mein Kind', 'mein<b>e</b> Mutter', 'mein<b>e</b> Eltern'], ['du', 'dein Bruder', 'dein<b>e</b> Schwester', 'dein<b>e</b> Geschwister'], ['Sie', 'Ihr Sohn', 'Ihr<b>e</b> Tochter', 'Ihr<b>e</b> Kinder']] },
      ex: [
        ['Das ist meine Mutter und das ist mein Vater.', 'Bu mening onam, bu esa otam.', 'Это моя мама, а это мой папа.', 'This is my mother and this is my father.'],
        ['Wie heißt deine Schwester?', 'Opangning ismi nima?', 'Как зовут твою сестру?', 'What is your sister\'s name?']
      ],
      tip: { uz: "Qoida oddiy: <b>die</b> bo'lsa → <b>-e</b> qo'shing.", ru: 'Простое правило: если <b>die</b> → добавьте <b>-e</b>.', en: 'Simple rule: if it\'s a <b>die</b> word → add <b>-e</b>.' }
    },
    {
      t: { uz: "Unlisi o'zgaradigan fe'llar", ru: 'Глаголы с чередованием гласной', en: 'Verbs with a vowel change' },
      x: {
        uz: "Ba'zi fe'llarda <b>faqat du va er/sie/es</b> shaklida o'zakdagi unli o'zgaradi. Qolgan shaxslar oddiy.<br>• <b>e → i</b>: sprechen → du spr<b>i</b>chst, er spr<b>i</b>cht; essen → du <b>i</b>sst<br>• <b>e → ie</b>: lesen → du l<b>ie</b>st; sehen → er s<b>ie</b>ht<br>• <b>a → ä</b>: fahren → du f<b>ä</b>hrst; schlafen → er schl<b>ä</b>ft",
        ru: 'У некоторых глаголов гласная корня меняется <b>только у du и er/sie/es</b>. Остальные лица — как обычно.<br>• <b>e → i</b>: sprechen → du spr<b>i</b>chst, er spr<b>i</b>cht; essen → du <b>i</b>sst<br>• <b>e → ie</b>: lesen → du l<b>ie</b>st; sehen → er s<b>ie</b>ht<br>• <b>a → ä</b>: fahren → du f<b>ä</b>hrst; schlafen → er schl<b>ä</b>ft',
        en: 'Some verbs change their stem vowel <b>only for du and er/sie/es</b>. All other persons are regular.<br>• <b>e → i</b>: sprechen → du spr<b>i</b>chst, er spr<b>i</b>cht; essen → du <b>i</b>sst<br>• <b>e → ie</b>: lesen → du l<b>ie</b>st; sehen → er s<b>ie</b>ht<br>• <b>a → ä</b>: fahren → du f<b>ä</b>hrst; schlafen → er schl<b>ä</b>ft'
      },
      tbl: { h: ['', 'sprechen', 'lesen', 'fahren'], r: [['ich', 'spreche', 'lese', 'fahre'], ['du', 'spr<b>i</b>chst', 'l<b>ie</b>st', 'f<b>ä</b>hrst'], ['er / sie / es', 'spr<b>i</b>cht', 'l<b>ie</b>st', 'f<b>ä</b>hrt'], ['wir', 'sprechen', 'lesen', 'fahren'], ['ihr', 'sprecht', 'lest', 'fahrt'], ['sie / Sie', 'sprechen', 'lesen', 'fahren']] },
      ex: [
        ['Welche Sprachen sprichst du?', 'Qaysi tillarda gapirasan?', 'На каких языках ты говоришь?', 'Which languages do you speak?'],
        ['Mein Bruder liest gern.', 'Akam o\'qishni yaxshi ko\'radi.', 'Мой брат любит читать.', 'My brother likes reading.']
      ],
      tip: { uz: "Lug'atda bunday fe'llar yonida ko'pincha 3-shaxs shakli yoziladi: <i>sprechen, er spricht</i>. Shuni ham birga yodlang.", ru: 'В словаре у таких глаголов часто дана форма 3-го лица: <i>sprechen, er spricht</i>. Учите её вместе с инфинитивом.', en: 'Dictionaries often list the 3rd person next to such verbs: <i>sprechen, er spricht</i>. Learn it together with the infinitive.' }
    }
  ],
  mc: [
    ['___ du Englisch?', ['Sprichst', 'Sprechst', 'Spricht'], 0],
    ['Er ___ gern Bücher.', ['lest', 'liest', 'lesen'], 1],
    ['Das ist ___ Mutter.', ['mein', 'meine', 'meinen'], 1],
    ['Ist das ___ Bruder, Anna?', ['dein', 'deine', 'du'], 0],
    ['Bist du nicht verheiratet? – ___, ich bin verheiratet.', ['Ja', 'Nein', 'Doch'], 2],
    ['Wohnst du in Berlin? – ___, ich wohne in Berlin.', ['Ja', 'Nein', 'Doch'], 0],
    ['Frau Schmidt, ist das ___ Tochter?', ['Ihr', 'Ihre', 'dein'], 1],
    ['Paul ___ nach Hamburg.', ['fahrt', 'fährt', 'fahren'], 1]
  ],
  fill: [
    ['___ du Russisch? (sprechen)', 'Sprichst'],
    ['Maria ___ gern. (lesen)', 'liest'],
    ['Das sind ___ Eltern. (mein)', 'meine'],
    ['Wie heißt ___ Vater? (dein)', 'dein'],
    ['Sprichst du nicht Deutsch? – ___, ein bisschen.', 'Doch'],
    ['Du ___ sehr lange. (schlafen)', 'schläfst|schlaefst'],
    ['___ du aus Usbekistan? – Ja. (kommen)', 'Kommst'],
    ['Herr Weber, wie alt ist ___ Sohn? (Ihr)', 'Ihr']
  ]
},
{
  u: 4, name: 'Bestimmter Artikel der/das/die · Personalpronomen er/es/sie',
  points: [
    {
      t: { uz: 'Aniq artikl: <i>der, das, die</i>', ru: 'Определённый артикль: <i>der, das, die</i>', en: 'Definite article: <i>der, das, die</i>' },
      x: {
        uz: "Nemis tilida har bir otning <b>jinsi</b> bor: <b>der</b> — erkak jinsi (maskulin), <b>das</b> — o'rta jins (neutral), <b>die</b> — ayol jinsi (feminin). Ko'plikda esa hamma otlar uchun <b>die</b>.<br>Jins ko'pincha ma'noga bog'liq emas: <i>der Tisch</i> (stol) — erkak jinsi, <i>die Lampe</i> — ayol jinsi. Shuning uchun har bir otni <b>artikli bilan birga</b> yodlang.<br>Nemis tilida <b>barcha otlar katta harf bilan</b> yoziladi.",
        ru: 'У каждого существительного есть <b>род</b>: <b>der</b> — мужской, <b>das</b> — средний, <b>die</b> — женский. Во множественном числе у всех — <b>die</b>.<br>Род часто не связан со смыслом: <i>der Tisch</i> (стол) — мужской, <i>die Lampe</i> — женский. Поэтому учите каждое слово <b>вместе с артиклем</b>.<br>Все существительные пишутся <b>с большой буквы</b>.',
        en: 'Every German noun has a <b>gender</b>: <b>der</b> — masculine, <b>das</b> — neuter, <b>die</b> — feminine. In the plural, all nouns take <b>die</b>.<br>Gender is often not logical: <i>der Tisch</i> (table) is masculine, <i>die Lampe</i> is feminine. So always learn a noun <b>with its article</b>.<br>All German nouns start with a <b>capital letter</b>.'
      },
      tbl: { h: ['maskulin', 'neutral', 'feminin', 'Plural'], r: [['<b>der</b> Tisch', '<b>das</b> Sofa', '<b>die</b> Lampe', '<b>die</b> Tische'], ['<b>der</b> Stuhl', '<b>das</b> Bett', '<b>die</b> Uhr', '<b>die</b> Stühle'], ['<b>der</b> Schrank', '<b>das</b> Regal', '<b>die</b> Kommode', '<b>die</b> Betten']] },
      ex: [
        ['Der Tisch ist neu.', 'Stol yangi.', 'Стол новый.', 'The table is new.'],
        ['Das Sofa ist sehr bequem.', 'Divan juda qulay.', 'Диван очень удобный.', 'The sofa is very comfortable.'],
        ['Die Stühle sind teuer.', 'Stullar qimmat.', 'Стулья дорогие.', 'The chairs are expensive.']
      ],
      tip: { uz: "Yordam beradigan belgilar: <b>-ung, -heit, -keit</b> → die (die Wohnung); <b>-chen</b> → das (das Mädchen); hafta kunlari, oylar, fasllar → der.", ru: 'Подсказки: <b>-ung, -heit, -keit</b> → die (die Wohnung); <b>-chen</b> → das (das Mädchen); дни недели, месяцы, времена года → der.', en: 'Helpful patterns: <b>-ung, -heit, -keit</b> → die (die Wohnung); <b>-chen</b> → das (das Mädchen); days, months, seasons → der.' }
    },
    {
      t: { uz: 'Kishilik olmoshlari: <i>er, es, sie</i>', ru: 'Личные местоимения: <i>er, es, sie</i>', en: 'Personal pronouns: <i>er, es, sie</i>' },
      x: {
        uz: "Otni takrorlamaslik uchun uning o'rniga <b>olmosh</b> ishlatiladi. Olmosh otning <b>artikliga</b> mos keladi — hatto <b>narsalar</b> uchun ham:<br><b>der → er</b>, <b>das → es</b>, <b>die → sie</b>, ko'plik <b>die → sie</b> (fe'l ko'plikda: sie <b>sind</b>).<br>O'zbek tilida narsa uchun «u» deymiz, nemis tilida esa stol — <i>er</i>, lampa — <i>sie</i>.",
        ru: 'Чтобы не повторять существительное, используем <b>местоимение</b>. Оно соответствует <b>артиклю</b> — даже для <b>предметов</b>:<br><b>der → er</b>, <b>das → es</b>, <b>die → sie</b>, множественное <b>die → sie</b> (глагол во мн. ч.: sie <b>sind</b>).<br>Как и в русском: стол — <i>он</i> (er), лампа — <i>она</i> (sie), но род может не совпадать с русским!',
        en: 'To avoid repeating a noun, use a <b>pronoun</b>. It matches the <b>article</b> — even for <b>things</b>:<br><b>der → er</b>, <b>das → es</b>, <b>die → sie</b>, plural <b>die → sie</b> (plural verb: sie <b>sind</b>).<br>So a table is <i>er</i> ("he") and a lamp is <i>sie</i> ("she") — not "it".'
      },
      tbl: { h: ['Nomen', 'Pronomen', 'Beispiel'], r: [['<b>der</b> Teppich', '<b>er</b>', 'Er ist schön.'], ['<b>das</b> Regal', '<b>es</b>', 'Es ist praktisch.'], ['<b>die</b> Lampe', '<b>sie</b>', 'Sie ist modern.'], ['<b>die</b> Stühle', '<b>sie</b>', 'Sie <b>sind</b> billig.']] },
      ex: [
        ['Wie findest du den Schrank? – Er ist toll!', 'Shkaf senga yoqdimi? – U zo\'r!', 'Как тебе шкаф? – Он классный!', 'What do you think of the wardrobe? – It\'s great!'],
        ['Das Bett ist schön, aber es ist teuer.', 'Karavot chiroyli, lekin qimmat.', 'Кровать красивая, но дорогая.', 'The bed is nice, but it\'s expensive.']
      ],
      tip: { uz: "<i>sie</i> uch xil bo'lishi mumkin: <b>sie</b> ist (u, ayol / die-so'z), <b>sie</b> sind (ular), <b>Sie</b> sind (Siz). Fe'l va katta harfga qarang.", ru: '<i>sie</i> бывает трёх видов: <b>sie</b> ist (она / die-слово), <b>sie</b> sind (они), <b>Sie</b> sind (Вы). Смотрите на глагол и заглавную букву.', en: '<i>sie</i> can mean three things: <b>sie</b> ist (she / a die-noun), <b>sie</b> sind (they), <b>Sie</b> sind (polite you). Check the verb and the capital letter.' }
    }
  ],
  mc: [
    ['___ Tisch ist neu.', ['Der', 'Das', 'Die'], 0],
    ['___ Lampe ist sehr schön.', ['Der', 'Das', 'Die'], 2],
    ['___ Sofa kostet 500 Euro.', ['Der', 'Das', 'Die'], 1],
    ['Der Schrank ist groß. ___ ist auch teuer.', ['Er', 'Es', 'Sie'], 0],
    ['Das Bett ist schön. ___ ist modern.', ['Er', 'Es', 'Sie'], 1],
    ['Wie findest du die Stühle? – ___ sind praktisch.', ['Er', 'Es', 'Sie'], 2],
    ['Die Uhr ist alt. ___ kostet nur 10 Euro.', ['Er', 'Es', 'Sie'], 2],
    ['___ Stühle sind billig.', ['Der', 'Das', 'Die'], 2]
  ],
  fill: [
    ['___ Stuhl ist billig. (Artikel)', 'Der'],
    ['___ Bett ist zu klein. (Artikel)', 'Das'],
    ['___ Uhr ist schön. (Artikel)', 'Die'],
    ['___ Lampen sind teuer. (Artikel, Plural)', 'Die'],
    ['Der Teppich ist schön. ___ kostet 80 Euro.', 'Er'],
    ['Das Regal ist praktisch. ___ ist neu.', 'Es'],
    ['Die Kommode ist alt. ___ ist hässlich.', 'Sie'],
    ['Die Sessel sind modern. ___ sind toll.', 'Sie']
  ]
},
{
  u: 5, name: 'Unbestimmter Artikel ein/eine · Negativartikel kein/keine',
  points: [
    {
      t: { uz: 'Noaniq artikl: <i>ein, ein, eine</i>', ru: 'Неопределённый артикль: <i>ein, ein, eine</i>', en: 'Indefinite article: <i>ein, ein, eine</i>' },
      x: {
        uz: "<b>ein / eine</b> — «bitta, qandaydir» ma'nosida. Narsa <b>birinchi marta</b> tilga olinsa yoki u <b>noma'lum</b> bo'lsa ishlatiladi.<br><b>der → ein</b>, <b>das → ein</b>, <b>die → eine</b>. Ko'plikda noaniq artikl <b>yo'q</b>: <i>Das sind Taschen.</i><br>Narsa allaqachon ma'lum bo'lsa, aniq artiklga o'tamiz: <i>Das ist <b>ein</b> Schlüssel. <b>Der</b> Schlüssel ist klein.</i>",
        ru: '<b>ein / eine</b> — «один, какой-то». Используется, когда предмет упоминается <b>впервые</b> или он <b>неизвестен</b>.<br><b>der → ein</b>, <b>das → ein</b>, <b>die → eine</b>. Во множественном числе неопределённого артикля <b>нет</b>: <i>Das sind Taschen.</i><br>Если предмет уже известен — переходим на определённый: <i>Das ist <b>ein</b> Schlüssel. <b>Der</b> Schlüssel ist klein.</i>',
        en: '<b>ein / eine</b> means "a / an". Use it when something is mentioned <b>for the first time</b> or is <b>not specific</b>.<br><b>der → ein</b>, <b>das → ein</b>, <b>die → eine</b>. There is <b>no</b> indefinite article in the plural: <i>Das sind Taschen.</i><br>Once it is known, switch to the definite article: <i>Das ist <b>ein</b> Schlüssel. <b>Der</b> Schlüssel ist klein.</i>'
      },
      tbl: { h: ['', 'maskulin', 'neutral', 'feminin', 'Plural'], r: [['bestimmt', 'der Schlüssel', 'das Handy', 'die Tasche', 'die Taschen'], ['unbestimmt', '<b>ein</b> Schlüssel', '<b>ein</b> Handy', '<b>eine</b> Tasche', '– Taschen']] },
      ex: [
        ['Was ist das? – Das ist eine Brille.', 'Bu nima? – Bu ko\'zoynak.', 'Что это? – Это очки.', 'What is that? – That\'s a pair of glasses.'],
        ['Das ist ein Radio. Das Radio ist alt.', 'Bu radio. Radio eski.', 'Это радио. Радио старое.', 'That\'s a radio. The radio is old.']
      ],
      tip: { uz: "Savol <i>Was ist das?</i> — javob deyarli doim <b>ein / eine</b> bilan.", ru: 'На вопрос <i>Was ist das?</i> почти всегда отвечаем с <b>ein / eine</b>.', en: 'The answer to <i>Was ist das?</i> almost always uses <b>ein / eine</b>.' }
    },
    {
      t: { uz: 'Inkor artikli: <i>kein, kein, keine</i>', ru: 'Отрицательный артикль: <i>kein, kein, keine</i>', en: 'Negative article: <i>kein, kein, keine</i>' },
      x: {
        uz: "<b>kein</b> — otni inkor qiladi: «hech qanday … emas / yo'q». U <b>ein</b> o'rnida yoki <b>artiklsiz</b> otdan oldin turadi.<br><b>ein → kein</b>, <b>eine → keine</b>, ko'plik → <b>keine</b>.<br><b>kein</b> va <b>nicht</b> farqi: <b>kein</b> — ot uchun (Das ist <b>kein</b> Handy), <b>nicht</b> — fe'l, sifat yoki aniq artiklli ot uchun (Das Handy ist <b>nicht</b> neu).",
        ru: '<b>kein</b> отрицает существительное: «никакой / не». Стоит на месте <b>ein</b> или перед существительным <b>без артикля</b>.<br><b>ein → kein</b>, <b>eine → keine</b>, множественное → <b>keine</b>.<br>Разница <b>kein</b> и <b>nicht</b>: <b>kein</b> — для существительного (Das ist <b>kein</b> Handy), <b>nicht</b> — для глагола, прилагательного или существительного с определённым артиклем (Das Handy ist <b>nicht</b> neu).',
        en: '<b>kein</b> negates a noun: "not a / no". It replaces <b>ein</b> or comes before a noun with <b>no article</b>.<br><b>ein → kein</b>, <b>eine → keine</b>, plural → <b>keine</b>.<br><b>kein</b> vs <b>nicht</b>: <b>kein</b> is for nouns (Das ist <b>kein</b> Handy); <b>nicht</b> is for verbs, adjectives or nouns with a definite article (Das Handy ist <b>nicht</b> neu).'
      },
      tbl: { h: ['maskulin', 'neutral', 'feminin', 'Plural'], r: [['ein Stift', 'ein Buch', 'eine Brille', '– Bücher'], ['<b>kein</b> Stift', '<b>kein</b> Buch', '<b>keine</b> Brille', '<b>keine</b> Bücher']] },
      ex: [
        ['Ist das ein Kugelschreiber? – Nein, das ist kein Kugelschreiber, das ist ein Bleistift.', 'Bu ruchkami? – Yo\'q, bu ruchka emas, bu qalam.', 'Это ручка? – Нет, это не ручка, это карандаш.', 'Is that a pen? – No, that\'s not a pen, it\'s a pencil.'],
        ['Das sind keine Schlüssel.', 'Bular kalitlar emas.', 'Это не ключи.', 'Those are not keys.']
      ],
      tip: { uz: "Eslab qoling: <b>ein</b> bo'lsa → <b>kein</b>. Aniq artikl yoki sifat bo'lsa → <b>nicht</b>.", ru: 'Запомните: где <b>ein</b> → там <b>kein</b>. С определённым артиклем или прилагательным → <b>nicht</b>.', en: 'Remember: where there is <b>ein</b> → use <b>kein</b>. With a definite article or an adjective → <b>nicht</b>.' }
    }
  ],
  mc: [
    ['Das ist ___ Brille.', ['ein', 'eine', 'einen'], 1],
    ['Ist das ___ Handy? – Ja.', ['ein', 'eine', 'einer'], 0],
    ['Nein, das ist ___ Kugelschreiber. Das ist ein Bleistift.', ['nicht', 'kein', 'keine'], 1],
    ['Das ist ___ Tasche, das ist ein Rucksack.', ['kein', 'keine', 'nicht'], 1],
    ['Das sind ___ Schlüssel, das sind Stifte.', ['kein', 'keine', 'nicht'], 1],
    ['Das ist ein Radio. ___ Radio ist alt.', ['Ein', 'Das', 'Der'], 1],
    ['Die Lampe ist ___ teuer.', ['kein', 'keine', 'nicht'], 2],
    ['Was ist das? – Das ist ___ Flasche.', ['ein', 'eine', 'der'], 1]
  ],
  fill: [
    ['Das ist ___ Uhr. (unbestimmter Artikel)', 'eine'],
    ['Das ist ___ Feuerzeug. (unbestimmter Artikel)', 'ein'],
    ['Ist das ein Stift? – Nein, das ist ___ Stift.', 'kein'],
    ['Ist das eine Brille? – Nein, das ist ___ Brille.', 'keine'],
    ['Das sind ___ Bücher, das sind Hefte.', 'keine'],
    ['Der Tisch ist ___ groß.', 'nicht'],
    ['Das ist ein Schlüssel. ___ Schlüssel ist klein. (bestimmter Artikel)', 'Der'],
    ['Das ist ___ Glas. (unbestimmter Artikel)', 'ein']
  ]
},
{
  u: 6, name: 'Singular – Plural · Akkusativ',
  points: [
    {
      t: { uz: "Otlarning ko'plik shakli", ru: 'Множественное число существительных', en: 'Plural of nouns' },
      x: {
        uz: "Nemis tilida ko'plik yasashning <b>bir nechta yo'li</b> bor va ularni so'z bilan birga yodlash kerak. Ko'plikda artikl doim <b>die</b>.<br>Lug'atlarda shunday yoziladi: <i>der Tisch, <b>-e</b></i> → die Tisch<b>e</b>; <i>der Stuhl, <b>¨-e</b></i> → die St<b>ü</b>hl<b>e</b>.<br>Kichik yo'l-yo'riq: <b>die</b>-so'zlar ko'pincha <b>-(e)n</b> oladi; xorijiy so'zlar ko'pincha <b>-s</b> (das Handy → die Handys); <b>-er, -el</b> bilan tugaydigan der/das so'zlar ko'pincha o'zgarmaydi.",
        ru: 'Во множественном числе есть <b>несколько способов</b> образования, поэтому форму нужно учить вместе со словом. Артикль во мн. ч. всегда <b>die</b>.<br>В словарях пишут так: <i>der Tisch, <b>-e</b></i> → die Tisch<b>e</b>; <i>der Stuhl, <b>¨-e</b></i> → die St<b>ü</b>hl<b>e</b>.<br>Подсказки: <b>die</b>-слова часто берут <b>-(e)n</b>; заимствования — <b>-s</b> (das Handy → die Handys); der/das-слова на <b>-er, -el</b> часто не меняются.',
        en: 'German has <b>several plural patterns</b>, so learn each plural with the noun. The plural article is always <b>die</b>.<br>Dictionaries show it like this: <i>der Tisch, <b>-e</b></i> → die Tisch<b>e</b>; <i>der Stuhl, <b>¨-e</b></i> → die St<b>ü</b>hl<b>e</b>.<br>Tips: <b>die</b> nouns often add <b>-(e)n</b>; loanwords often add <b>-s</b> (das Handy → die Handys); der/das nouns ending in <b>-er, -el</b> often stay the same.'
      },
      tbl: { h: ['Endung', 'Singular', 'Plural'], r: [['-e', 'der Tisch', 'die Tisch<b>e</b>'], ['¨-e', 'der Stuhl', 'die St<b>ü</b>hl<b>e</b>'], ['-(e)n', 'die Lampe', 'die Lampe<b>n</b>'], ['-nen', 'die Lehrerin', 'die Lehrerin<b>nen</b>'], ['-er / ¨-er', 'das Kind / das Buch', 'die Kind<b>er</b> / die B<b>ü</b>ch<b>er</b>'], ['-s', 'das Handy', 'die Handy<b>s</b>'], ['– / ¨', 'der Computer / die Mutter', 'die Computer / die M<b>ü</b>tter']] },
      ex: [
        ['Im Büro gibt es fünf Computer.', 'Ofisda beshta kompyuter bor.', 'В офисе пять компьютеров.', 'There are five computers in the office.'],
        ['Ich habe zwei Kinder.', 'Mening ikkita farzandim bor.', 'У меня двое детей.', 'I have two children.']
      ],
      tip: { uz: "Raqamdan keyin ot doim ko'plikda: <i>ein Tisch</i>, lekin <i>zwei Tisch<b>e</b></i>.", ru: 'После числа существительное всегда во мн. ч.: <i>ein Tisch</i>, но <i>zwei Tisch<b>e</b></i>.', en: 'After a number the noun is always plural: <i>ein Tisch</i>, but <i>zwei Tisch<b>e</b></i>.' }
    },
    {
      t: { uz: 'Tushum kelishigi (Akkusativ)', ru: 'Винительный падеж (Akkusativ)', en: 'The accusative case (Akkusativ)' },
      x: {
        uz: "<b>Akkusativ</b> — harakat yo'naltirilgan narsa, ya'ni <b>to'ldiruvchi</b> (kimni? nimani?). Masalan, <i>Ich brauche <b>einen Drucker</b>.</i> — «Menga printer kerak».<br>Yaxshi xabar: faqat <b>erkak jinsi (der)</b> o'zgaradi: <b>der → den</b>, <b>ein → einen</b>, <b>kein → keinen</b>. das, die va ko'plik o'zgarmaydi.<br>Akkusativ talab qiladigan fe'llar: <b>haben, brauchen, kaufen, suchen, möchten, finden</b> va <b>es gibt</b>.",
        ru: '<b>Akkusativ</b> — прямое дополнение (кого? что?). Например: <i>Ich brauche <b>einen Drucker</b>.</i> — «Мне нужен принтер».<br>Хорошая новость: меняется только <b>мужской род (der)</b>: <b>der → den</b>, <b>ein → einen</b>, <b>kein → keinen</b>. das, die и мн. ч. не меняются.<br>Глаголы с Akkusativ: <b>haben, brauchen, kaufen, suchen, möchten, finden</b> и <b>es gibt</b>.',
        en: 'The <b>accusative</b> marks the <b>direct object</b> — what the action is done to: <i>Ich brauche <b>einen Drucker</b>.</i> — "I need a printer".<br>Good news: only <b>masculine (der)</b> changes: <b>der → den</b>, <b>ein → einen</b>, <b>kein → keinen</b>. das, die and plurals stay the same.<br>Verbs that take the accusative: <b>haben, brauchen, kaufen, suchen, möchten, finden</b> and <b>es gibt</b>.'
      },
      tbl: { h: ['', 'maskulin', 'neutral', 'feminin', 'Plural'], r: [['Nominativ', 'der / ein / kein Drucker', 'das / ein / kein Handy', 'die / eine / keine Maus', 'die / – / keine Stifte'], ['Akkusativ', '<b>den / einen / keinen</b> Drucker', 'das / ein / kein Handy', 'die / eine / keine Maus', 'die / – / keine Stifte']] },
      ex: [
        ['Hast du einen Kugelschreiber? – Ja, hier.', 'Senda ruchka bormi? – Ha, mana.', 'У тебя есть ручка? – Да, вот.', 'Do you have a pen? – Yes, here.'],
        ['Wir haben keinen Drucker.', 'Bizda printer yo\'q.', 'У нас нет принтера.', 'We don\'t have a printer.'],
        ['Ich suche den Schlüssel.', 'Men kalitni qidiryapman.', 'Я ищу ключ.', 'I\'m looking for the key.']
      ],
      tip: { uz: "Tekshirish usuli: ot oldida <b>der</b> bo'lsa va u to'ldiruvchi bo'lsa → <b>-en</b> qo'shing (den, einen, keinen).", ru: 'Проверка: если перед словом <b>der</b> и оно — дополнение → добавьте <b>-en</b> (den, einen, keinen).', en: 'Quick check: a <b>der</b> noun used as the object → add <b>-en</b> (den, einen, keinen).' }
    }
  ],
  mc: [
    ['Ich brauche ___ Drucker.', ['ein', 'einen', 'eine'], 1],
    ['Hast du ___ Kugelschreiber? – Ja, hier.', ['einen', 'ein', 'eine'], 0],
    ['Wir haben ___ Computer im Büro.', ['kein', 'keinen', 'keine'], 1],
    ['Er sucht ___ Maus.', ['den', 'die', 'das'], 1],
    ['Ich kaufe ___ Handy.', ['ein', 'einen', 'eine'], 0],
    ['Das sind zwei ___.', ['Tisch', 'Tische', 'Tischen'], 1],
    ['Ich habe drei ___.', ['Kind', 'Kinde', 'Kinder'], 2],
    ['Im Büro gibt es fünf ___.', ['Computer', 'Computers', 'Computern'], 0]
  ],
  fill: [
    ['Ich brauche ___ Bildschirm. (ein)', 'einen'],
    ['Wir suchen ___ Chef. (der)', 'den'],
    ['Er hat heute ___ Termin. (kein)', 'keinen'],
    ['Ich möchte ___ Tasse Tee. (ein)', 'eine'],
    ['das Handy → zwei ___', 'Handys'],
    ['die Lampe → drei ___', 'Lampen'],
    ['der Stuhl → vier ___', 'Stühle|Stuehle'],
    ['das Buch → zwei ___', 'Bücher|Buecher']
  ]
},
{
  u: 7, name: 'Modalverb können · Satzklammer',
  points: [
    {
      t: { uz: "Modal fe'l <i>können</i>", ru: 'Модальный глагол <i>können</i>', en: 'The modal verb <i>können</i>' },
      x: {
        uz: "<b>können</b> — «qila olmoq». U <b>qobiliyat</b> (Ich kann schwimmen — suza olaman) va <b>imkoniyat</b> (Ich kann heute kommen — bugun kela olaman) ni bildiradi.<br>Birlikda unli o'zgaradi: <b>ö → a</b>. Diqqat: <b>ich</b> va <b>er/sie/es</b> shakli bir xil va <b>qo'shimchasiz</b>: ich <b>kann</b>, er <b>kann</b>.",
        ru: '<b>können</b> — «мочь, уметь». Выражает <b>умение</b> (Ich kann schwimmen — умею плавать) и <b>возможность</b> (Ich kann heute kommen — могу сегодня прийти).<br>В единственном числе гласная меняется: <b>ö → a</b>. Внимание: формы <b>ich</b> и <b>er/sie/es</b> одинаковые и <b>без окончания</b>: ich <b>kann</b>, er <b>kann</b>.',
        en: '<b>können</b> means "can / be able to". It expresses <b>ability</b> (Ich kann schwimmen) and <b>possibility</b> (Ich kann heute kommen).<br>In the singular the vowel changes <b>ö → a</b>. Note: <b>ich</b> and <b>er/sie/es</b> are identical and have <b>no ending</b>: ich <b>kann</b>, er <b>kann</b>.'
      },
      tbl: { h: ['', 'können'], r: [['ich', '<b>kann</b>'], ['du', '<b>kannst</b>'], ['er / sie / es', '<b>kann</b>'], ['wir', 'können'], ['ihr', 'könnt'], ['sie / Sie', 'können']] },
      ex: [
        ['Ich kann sehr gut kochen.', 'Men juda yaxshi ovqat pishira olaman.', 'Я очень хорошо умею готовить.', 'I can cook very well.'],
        ['Kannst du Ski fahren?', 'Chang\'i ucha olasanmi?', 'Ты умеешь кататься на лыжах?', 'Can you ski?']
      ],
      tip: { uz: "Til haqida ham <b>können</b> ishlatiladi: <i>Ich kann Deutsch.</i> = Nemis tilini bilaman.", ru: 'О языках тоже говорят с <b>können</b>: <i>Ich kann Deutsch.</i> = Я знаю немецкий.', en: 'You can use <b>können</b> for languages too: <i>Ich kann Deutsch.</i> = I know German.' }
    },
    {
      t: { uz: 'Gap qavsi (Satzklammer)', ru: 'Рамочная конструкция (Satzklammer)', en: 'The sentence bracket (Satzklammer)' },
      x: {
        uz: "Modal fe'l bilan gapda <b>ikkita fe'l</b> bo'ladi va ular gapni «qavs» kabi o'rab oladi:<br>• <b>modal fe'l</b> (kann) — <b>2-o'rinda</b> va shaxsga qarab tuslanadi;<br>• <b>asosiy fe'l</b> — <b>infinitiv</b> shaklida, <b>gap oxirida</b>.<br>Ha/yo'q savolida modal fe'l 1-o'ringa chiqadi, asosiy fe'l baribir oxirda qoladi: <i><b>Kannst</b> du Gitarre <b>spielen</b>?</i>",
        ru: 'С модальным глаголом в предложении <b>два глагола</b>, и они образуют «рамку»:<br>• <b>модальный глагол</b> (kann) — на <b>2-м месте</b>, спрягается;<br>• <b>основной глагол</b> — в <b>инфинитиве</b>, <b>в конце</b>.<br>В вопросе «да/нет» модальный глагол на 1-м месте, основной — всё равно в конце: <i><b>Kannst</b> du Gitarre <b>spielen</b>?</i>',
        en: 'With a modal verb, a sentence has <b>two verbs</b> that form a "bracket":<br>• the <b>modal verb</b> (kann) is in <b>position 2</b> and is conjugated;<br>• the <b>main verb</b> is an <b>infinitive</b> at the <b>end</b>.<br>In a yes/no question the modal moves to position 1, and the main verb still goes last: <i><b>Kannst</b> du Gitarre <b>spielen</b>?</i>'
      },
      tbl: { h: ['Position 1', 'Position 2', '…', 'Ende'], r: [['Ich', '<b>kann</b>', 'sehr gut', '<b>schwimmen</b>.'], ['Anna', '<b>kann</b>', 'nicht', '<b>tanzen</b>.'], ['Was', '<b>kannst</b>', 'du gut', '<b>machen</b>?'], ['<b>Kannst</b>', 'du', 'Gitarre', '<b>spielen</b>?']] },
      ex: [
        ['Wir können heute nicht kommen.', 'Biz bugun kela olmaymiz.', 'Мы сегодня не можем прийти.', 'We can\'t come today.'],
        ['Du kannst wirklich toll singen!', 'Sen haqiqatan zo\'r kuylaysan!', 'Ты правда классно поёшь!', 'You can really sing well!']
      ],
      tip: { uz: "Asosiy fe'l <b>hech qachon tuslanmaydi</b>: <s>Ich kann schwimme</s> ✘ → Ich kann schwimm<b>en</b> ✔", ru: 'Основной глагол <b>не спрягается</b>: <s>Ich kann schwimme</s> ✘ → Ich kann schwimm<b>en</b> ✔', en: 'The main verb is <b>never conjugated</b>: <s>Ich kann schwimme</s> ✘ → Ich kann schwimm<b>en</b> ✔' }
    }
  ],
  mc: [
    ['Ich ___ gut schwimmen.', ['kann', 'kannst', 'können'], 0],
    ['___ du Ski fahren?', ['Kann', 'Kannst', 'Könnt'], 1],
    ['Wir ___ nicht tanzen.', ['kann', 'können', 'könnt'], 1],
    ['Ihr ___ toll singen!', ['könnt', 'können', 'kannst'], 0],
    ['Er kann sehr gut ___.', ['kocht', 'kochen', 'kochst'], 1],
    ['Kannst du Gitarre ___?', ['spielen', 'spielst', 'spielt'], 0],
    ['Welcher Satz ist richtig?', ['Ich kann gut malen.', 'Ich kann malen gut.', 'Ich malen kann gut.'], 0],
    ['Maria ___ schon lesen.', ['kann', 'kannt', 'können'], 0]
  ],
  fill: [
    ['___ du Fußball spielen? (können)', 'Kannst'],
    ['Er ___ nicht schwimmen. (können)', 'kann'],
    ['Wir ___ gut kochen. (können)', 'können|koennen'],
    ['___ ihr Schach spielen? (können)', 'Könnt|Koennt'],
    ['Ich kann sehr gut ___. (tanzen)', 'tanzen'],
    ['Kannst du gut ___? (singen)', 'singen'],
    ['Sie (sie, Plural) ___ Deutsch sprechen. (können)', 'können|koennen'],
    ['Was kannst du gut ___? (machen)', 'machen']
  ]
},
{
  u: 8, name: 'Verbposition im Satz · temporale Präpositionen am, um',
  points: [
    {
      t: { uz: "Gapda fe'lning o'rni", ru: 'Место глагола в предложении', en: 'Verb position in the sentence' },
      x: {
        uz: "Darak gapda <b>fe'l doim 2-o'rinda</b>. 1-o'rinda faqat ega emas, <b>vaqt, joy</b> yoki boshqa so'z ham turishi mumkin.<br>Agar 1-o'rinda ega bo'lmasa (masalan, <i>Am Montag</i>), <b>ega fe'ldan keyin</b> o'tadi (3-o'rin). Bu <b>inversiya</b> deyiladi.<br><i>Ich <b>gehe</b> am Montag ins Kino.</i> → <i>Am Montag <b>gehe</b> ich ins Kino.</i>",
        ru: 'В повествовательном предложении <b>глагол всегда на 2-м месте</b>. На 1-м месте может стоять не только подлежащее, но и <b>время, место</b> и др.<br>Если на 1-м месте не подлежащее (например, <i>Am Montag</i>), то <b>подлежащее идёт после глагола</b> (3-е место). Это <b>инверсия</b>.<br><i>Ich <b>gehe</b> am Montag ins Kino.</i> → <i>Am Montag <b>gehe</b> ich ins Kino.</i>',
        en: 'In a statement the <b>verb is always in position 2</b>. Position 1 can be the subject, but also a <b>time, place</b> or other word.<br>If position 1 is not the subject (e.g. <i>Am Montag</i>), the <b>subject moves after the verb</b> (position 3). This is called <b>inversion</b>.<br><i>Ich <b>gehe</b> am Montag ins Kino.</i> → <i>Am Montag <b>gehe</b> ich ins Kino.</i>'
      },
      tbl: { h: ['Position 1', 'Position 2 (Verb)', 'Subjekt / Rest'], r: [['Ich', '<b>gehe</b>', 'am Montag ins Kino.'], ['Am Montag', '<b>gehe</b>', '<b>ich</b> ins Kino.'], ['Um 8 Uhr', '<b>frühstücke</b>', '<b>ich</b>.'], ['Heute', '<b>habe</b>', '<b>ich</b> Zeit.']] },
      ex: [
        ['Am Wochenende habe ich Zeit.', 'Dam olish kunlari vaqtim bor.', 'На выходных у меня есть время.', 'I have time at the weekend.'],
        ['Heute Abend lerne ich Deutsch.', 'Bugun kechqurun nemis tilini o\'qiyman.', 'Сегодня вечером я учу немецкий.', 'This evening I\'m studying German.']
      ],
      tip: { uz: "O'zbek tilida fe'l oxirda keladi, nemis tilida esa <b>2-o'rinda</b>. Gap tuzayotganda avval fe'lni joyiga qo'ying.", ru: 'Вставляйте глагол на <b>2-е место</b> в первую очередь — остальное строится вокруг него.', en: 'Put the verb in <b>position 2</b> first — build everything else around it.' }
    },
    {
      t: { uz: 'Vaqt predloglari: <i>am</i> va <i>um</i>', ru: 'Предлоги времени: <i>am</i> и <i>um</i>', en: 'Time prepositions: <i>am</i> and <i>um</i>' },
      x: {
        uz: "• <b>am</b> — <b>hafta kunlari</b> va <b>kun qismlari</b> bilan: am Montag, am Wochenende, am Morgen, am Abend. Istisno: <b>in der Nacht</b>.<br>• <b>um</b> — <b>aniq soat</b> bilan: um 9 Uhr, um halb acht.<br>Savollar: <b>Wann?</b> (qachon?) → am Freitag; <b>Um wie viel Uhr?</b> (soat nechada?) → um 6 Uhr.<br>Soat: 7:30 = <b>halb acht</b> (sakkizning yarmi!), 7:15 = Viertel <b>nach</b> sieben, 7:45 = Viertel <b>vor</b> acht.",
        ru: '• <b>am</b> — с <b>днями недели</b> и <b>частями дня</b>: am Montag, am Wochenende, am Morgen, am Abend. Исключение: <b>in der Nacht</b>.<br>• <b>um</b> — с <b>точным временем</b>: um 9 Uhr, um halb acht.<br>Вопросы: <b>Wann?</b> (когда?) → am Freitag; <b>Um wie viel Uhr?</b> (во сколько?) → um 6 Uhr.<br>Время: 7:30 = <b>halb acht</b> («половина восьмого»), 7:15 = Viertel <b>nach</b> sieben, 7:45 = Viertel <b>vor</b> acht.',
        en: '• <b>am</b> — with <b>days</b> and <b>parts of the day</b>: am Montag, am Wochenende, am Morgen, am Abend. Exception: <b>in der Nacht</b>.<br>• <b>um</b> — with <b>clock times</b>: um 9 Uhr, um halb acht.<br>Questions: <b>Wann?</b> (when?) → am Freitag; <b>Um wie viel Uhr?</b> (at what time?) → um 6 Uhr.<br>Clock: 7:30 = <b>halb acht</b> ("half to eight"!), 7:15 = Viertel <b>nach</b> sieben, 7:45 = Viertel <b>vor</b> acht.'
      },
      tbl: { h: ['am', 'um'], r: [['am Montag', 'um 8 Uhr'], ['am Wochenende', 'um halb neun'], ['am Morgen / am Abend', 'um Viertel nach zehn'], ['<i>aber:</i> in der Nacht', 'um 20:15 Uhr']] },
      ex: [
        ['Der Film beginnt um 20 Uhr.', 'Film soat 20 da boshlanadi.', 'Фильм начинается в 20 часов.', 'The film starts at 8 pm.'],
        ['Am Freitag gehen wir ins Konzert.', 'Juma kuni konsertga boramiz.', 'В пятницу мы идём на концерт.', 'On Friday we\'re going to a concert.']
      ],
      tip: { uz: "<b>halb</b> keyingi soatga qarab aytiladi: <i>halb drei</i> = 2:30.", ru: '<b>halb</b> относится к следующему часу: <i>halb drei</i> = 2:30.', en: '<b>halb</b> refers to the next hour: <i>halb drei</i> = 2:30.' }
    }
  ],
  mc: [
    ['Ich habe ___ Montag Zeit.', ['am', 'um', 'im'], 0],
    ['Der Film beginnt ___ 20 Uhr.', ['am', 'um', 'im'], 1],
    ['Ich lerne ___ Abend.', ['am', 'um', 'in'], 0],
    ['___ der Nacht schlafe ich.', ['Am', 'Um', 'In'], 2],
    ['Am Samstag ___ ich ins Kino.', ['gehe', 'gehen', 'geht'], 0],
    ['Welcher Satz ist richtig?', ['Heute ich habe Zeit.', 'Heute habe ich Zeit.', 'Heute habe Zeit ich.'], 1],
    ['Es ist 7:30. Es ist ___ acht.', ['halb', 'Viertel', 'um'], 0],
    ['Um 7 Uhr ___ ich.', ['frühstücke', 'frühstückst', 'frühstückt'], 0]
  ],
  fill: [
    ['Wir gehen ___ Freitag ins Konzert.', 'am'],
    ['Der Kurs beginnt ___ 9 Uhr.', 'um'],
    ['Am Sonntag ___ ich lange. (schlafen)', 'schlafe'],
    ['Heute ___ ich keine Zeit. (haben)', 'habe'],
    ['___ Wochenende habe ich Zeit.', 'Am'],
    ['Um 8 Uhr ___ wir. (frühstücken)', 'frühstücken|fruehstuecken'],
    ['Es ist 9:30. Es ist ___ zehn.', 'halb'],
    ['___ spät ist es? – Es ist acht Uhr.', 'Wie']
  ]
},
{
  u: 9, name: 'mögen / möchte · Wortbildung Nomen + Nomen',
  points: [
    {
      t: { uz: '<i>mögen</i> va <i>möchte</i>', ru: '<i>mögen</i> и <i>möchte</i>', en: '<i>mögen</i> and <i>möchte</i>' },
      x: {
        uz: "• <b>mögen</b> — «yoqtirmoq, yaxshi ko'rmoq» (doimiy did): <i>Ich <b>mag</b> Kaffee.</i> Odatda ot bilan ishlatiladi.<br>• <b>möchte</b> — «xohlardim» (hozirgi istak, xushmuomala): <i>Ich <b>möchte</b> einen Kaffee.</i> U ot bilan ham, <b>infinitiv bilan</b> ham keladi — bunda fe'l gap oxirida (Satzklammer): <i>Ich möchte etwas <b>essen</b>.</i><br>Ikkalasida ham <b>ich</b> va <b>er/sie/es</b> shakli bir xil: ich <b>mag</b> / er <b>mag</b>; ich <b>möchte</b> / er <b>möchte</b>.",
        ru: '• <b>mögen</b> — «любить, нравиться» (постоянный вкус): <i>Ich <b>mag</b> Kaffee.</i> Обычно с существительным.<br>• <b>möchte</b> — «хотел бы» (желание сейчас, вежливо): <i>Ich <b>möchte</b> einen Kaffee.</i> С существительным или <b>с инфинитивом</b> — тогда глагол в конце (Satzklammer): <i>Ich möchte etwas <b>essen</b>.</i><br>У обоих формы <b>ich</b> и <b>er/sie/es</b> совпадают: ich <b>mag</b> / er <b>mag</b>; ich <b>möchte</b> / er <b>möchte</b>.',
        en: '• <b>mögen</b> means "to like" (general taste): <i>Ich <b>mag</b> Kaffee.</i> Usually with a noun.<br>• <b>möchte</b> means "would like" (a wish right now, polite): <i>Ich <b>möchte</b> einen Kaffee.</i> It works with a noun or <b>with an infinitive</b> at the end (sentence bracket): <i>Ich möchte etwas <b>essen</b>.</i><br>For both, <b>ich</b> and <b>er/sie/es</b> are identical: ich <b>mag</b> / er <b>mag</b>; ich <b>möchte</b> / er <b>möchte</b>.'
      },
      tbl: { h: ['', 'mögen', 'möchte'], r: [['ich', '<b>mag</b>', 'möchte'], ['du', '<b>magst</b>', 'möchtest'], ['er / sie / es', '<b>mag</b>', 'möchte'], ['wir', 'mögen', 'möchten'], ['ihr', 'mögt', 'möchtet'], ['sie / Sie', 'mögen', 'möchten']] },
      ex: [
        ['Magst du Fisch? – Nein, ich mag keinen Fisch.', 'Baliq yoqadimi? – Yo\'q, baliqni yoqtirmayman.', 'Ты любишь рыбу? – Нет, не люблю.', 'Do you like fish? – No, I don\'t like fish.'],
        ['Was möchten Sie trinken? – Einen Tee, bitte.', 'Nima ichishni xohlaysiz? – Choy, iltimos.', 'Что вы хотите выпить? – Чай, пожалуйста.', 'What would you like to drink? – A tea, please.']
      ],
      tip: { uz: "Restoranda va do'konda doim <b>möchte</b> ishlating — bu xushmuomala. <i>Ich will</i> qo'pol eshitiladi.", ru: 'В кафе и магазине используйте <b>möchte</b> — это вежливо. <i>Ich will</i> звучит резко.', en: 'In cafés and shops use <b>möchte</b> — it\'s polite. <i>Ich will</i> can sound rude.' }
    },
    {
      t: { uz: "Qo'shma otlar: ot + ot", ru: 'Сложные существительные: существительное + существительное', en: 'Compound nouns: noun + noun' },
      x: {
        uz: "Nemis tilida ikki otni qo'shib <b>yangi so'z</b> yasash juda ko'p uchraydi: <i>der Apfel + der Saft → der Apfelsaft</i>.<br><b>Oxirgi so'z</b> (Grundwort) asosiy ma'noni va <b>artiklni</b> beradi: <i>die Kartoffel + <b>der</b> Salat → <b>der</b> Kartoffelsalat</i>. Birinchi so'z faqat aniqlik kiritadi: qanday salat? — kartoshka salati.<br>Ba'zan orada <b>-n-</b> yoki <b>-s-</b> paydo bo'ladi: Tomate<b>n</b>suppe, Geburtstag<b>s</b>kuchen.",
        ru: 'В немецком очень часто два существительных соединяются в <b>новое слово</b>: <i>der Apfel + der Saft → der Apfelsaft</i>.<br><b>Последнее слово</b> (Grundwort) даёт основной смысл и <b>артикль</b>: <i>die Kartoffel + <b>der</b> Salat → <b>der</b> Kartoffelsalat</i>. Первое слово уточняет: какой салат? — картофельный.<br>Иногда появляется связка <b>-n-</b> или <b>-s-</b>: Tomate<b>n</b>suppe, Geburtstag<b>s</b>kuchen.',
        en: 'German often joins two nouns into a <b>new word</b>: <i>der Apfel + der Saft → der Apfelsaft</i>.<br>The <b>last word</b> (Grundwort) carries the main meaning and the <b>article</b>: <i>die Kartoffel + <b>der</b> Salat → <b>der</b> Kartoffelsalat</i>. The first word just specifies it: what kind of salad? — potato salad.<br>Sometimes a linking <b>-n-</b> or <b>-s-</b> appears: Tomate<b>n</b>suppe, Geburtstag<b>s</b>kuchen.'
      },
      tbl: { h: ['Wort 1', 'Wort 2', 'Kompositum'], r: [['der Apfel', '<b>der</b> Saft', '<b>der</b> Apfelsaft'], ['die Tomate', '<b>die</b> Suppe', '<b>die</b> Tomate<b>n</b>suppe'], ['der Mittag', '<b>das</b> Essen', '<b>das</b> Mittagessen'], ['die Kartoffel', '<b>der</b> Salat', '<b>der</b> Kartoffelsalat'], ['der Käse', '<b>das</b> Brot', '<b>das</b> Käsebrot']] },
      ex: [
        ['Zum Frühstück trinke ich einen Orangensaft.', 'Nonushtada apelsin sharbati ichaman.', 'На завтрак я пью апельсиновый сок.', 'I drink orange juice for breakfast.'],
        ['Das Abendessen ist fertig!', 'Kechki ovqat tayyor!', 'Ужин готов!', 'Dinner is ready!']
      ],
      tip: { uz: "Artiklni topish uchun faqat <b>oxirgi so'zga</b> qarang — qolgani muhim emas.", ru: 'Чтобы определить артикль, смотрите только на <b>последнее слово</b>.', en: 'To find the article, only look at the <b>last word</b>.' }
    }
  ],
  mc: [
    ['Ich esse gern Pizza. Ich ___ Pizza.', ['mag', 'möchtet', 'mögt'], 0],
    ['___ du Tee oder Kaffee? – Kaffee, bitte.', ['Mögt', 'Möchtest', 'Möchte'], 1],
    ['Wir ___ Schokolade sehr.', ['mögen', 'möchtet', 'mag'], 0],
    ['Er ___ ein Brötchen essen.', ['mag', 'möchte', 'möchtet'], 1],
    ['___ ihr Salat?', ['Mögt', 'Mögen', 'Magst'], 0],
    ['der Apfel + der Kuchen = ___ Apfelkuchen', ['der', 'das', 'die'], 0],
    ['die Kartoffel + die Suppe = ___ Kartoffelsuppe', ['der', 'das', 'die'], 2],
    ['das Obst + der Salat = ___ Obstsalat', ['der', 'das', 'die'], 0]
  ],
  fill: [
    ['___ du Fleisch? (mögen)', 'Magst'],
    ['Ich ___ einen Tee, bitte. (möchte)', 'möchte|moechte'],
    ['Sie (sie, Plural) ___ keinen Käse. (mögen)', 'mögen|moegen'],
    ['Was ___ ihr trinken? (möchte)', 'möchtet|moechtet'],
    ['Er ___ Fisch nicht. (mögen)', 'mag'],
    ['___ Orangensaft (Artikel)', 'der'],
    ['die Tomate + die Suppe → die ___', 'Tomatensuppe'],
    ['___ Abendessen (Artikel)', 'das']
  ]
},
{
  u: 10, name: 'Trennbare Verben',
  points: [
    {
      t: { uz: "Ajraladigan fe'llar", ru: 'Глаголы с отделяемой приставкой', en: 'Separable verbs' },
      x: {
        uz: "Ko'p fe'llar <b>old qo'shimcha</b> (prefiks) oladi: <b>ein</b>steigen, <b>aus</b>steigen, <b>an</b>kommen, <b>auf</b>stehen. Hozirgi zamonda bu qo'shimcha <b>ajralib, gap oxiriga</b> ketadi, fe'lning o'zi esa 2-o'rinda tuslanadi:<br><i>einsteigen → Ich <b>steige</b> in den Bus <b>ein</b>.</i><br>Urg'u doim <b>old qo'shimchaga</b> tushadi: <b>EIN</b>steigen, <b>AN</b>rufen.<br>Eng ko'p uchraydigan ajraladigan qo'shimchalar: <b>ab-, an-, auf-, aus-, ein-, mit-, um-, fern-</b>.",
        ru: 'Многие глаголы имеют <b>приставку</b>: <b>ein</b>steigen, <b>aus</b>steigen, <b>an</b>kommen, <b>auf</b>stehen. В настоящем времени приставка <b>отделяется и уходит в конец</b>, а сам глагол спрягается на 2-м месте:<br><i>einsteigen → Ich <b>steige</b> in den Bus <b>ein</b>.</i><br>Ударение всегда на <b>приставке</b>: <b>EIN</b>steigen, <b>AN</b>rufen.<br>Частые отделяемые приставки: <b>ab-, an-, auf-, aus-, ein-, mit-, um-, fern-</b>.',
        en: 'Many verbs have a <b>prefix</b>: <b>ein</b>steigen, <b>aus</b>steigen, <b>an</b>kommen, <b>auf</b>stehen. In the present tense the prefix <b>splits off and goes to the end</b>, while the verb itself is conjugated in position 2:<br><i>einsteigen → Ich <b>steige</b> in den Bus <b>ein</b>.</i><br>The stress is always on the <b>prefix</b>: <b>EIN</b>steigen, <b>AN</b>rufen.<br>Common separable prefixes: <b>ab-, an-, auf-, aus-, ein-, mit-, um-, fern-</b>.'
      },
      tbl: { h: ['Infinitiv', 'Satz'], r: [['<b>ein</b>|steigen', 'Ich <b>steige</b> in den Bus <b>ein</b>.'], ['<b>aus</b>|steigen', 'Wir <b>steigen</b> am Bahnhof <b>aus</b>.'], ['<b>um</b>|steigen', 'Du <b>steigst</b> in Köln <b>um</b>.'], ['<b>an</b>|kommen', 'Der Zug <b>kommt</b> um 9 Uhr <b>an</b>.'], ['<b>ab</b>|fahren', 'Wann <b>fährt</b> der Bus <b>ab</b>?'], ['<b>an</b>|rufen', 'Ich <b>rufe</b> dich morgen <b>an</b>.'], ['<b>auf</b>|stehen', 'Er <b>steht</b> um 7 Uhr <b>auf</b>.'], ['<b>fern</b>|sehen', 'Wir <b>sehen</b> am Abend <b>fern</b>.']] },
      ex: [
        ['Wir kaufen am Samstag ein.', 'Shanba kuni xarid qilamiz.', 'В субботу мы делаем покупки.', 'We go shopping on Saturday.'],
        ['Steigst du hier aus?', 'Shu yerda tushasanmi?', 'Ты здесь выходишь?', 'Are you getting off here?']
      ],
      tip: { uz: "Lug'atda ajraladigan fe'llar ko'pincha chiziqcha bilan ko'rsatiladi: <i>an|kommen</i>.", ru: 'В словарях отделяемые глаголы часто пишут с чертой: <i>an|kommen</i>.', en: 'Dictionaries often mark separable verbs with a line: <i>an|kommen</i>.' }
    },
    {
      t: { uz: "Modal fe'l bilan va ajralmaydigan qo'shimchalar", ru: 'С модальным глаголом и неотделяемые приставки', en: 'With a modal verb, and inseparable prefixes' },
      x: {
        uz: "Modal fe'l (können, möchte) bo'lsa, ajraladigan fe'l <b>gap oxirida butun holda</b> turadi: <i>Ich kann morgen nicht <b>einkaufen</b>.</i><br>Hamma qo'shimchalar ham ajralmaydi! <b>be-, ver-, er-, ge-, ent-, emp-, zer-</b> fe'ldan <b>ajralmaydi</b> va urg'u olmaydi: <i>Ich <b>besuche</b> meine Oma.</i> <i>Ich <b>verstehe</b> das nicht.</i>",
        ru: 'С модальным глаголом (können, möchte) отделяемый глагол стоит <b>в конце целиком</b>: <i>Ich kann morgen nicht <b>einkaufen</b>.</i><br>Не все приставки отделяются! <b>be-, ver-, er-, ge-, ent-, emp-, zer-</b> <b>не отделяются</b> и не ударные: <i>Ich <b>besuche</b> meine Oma.</i> <i>Ich <b>verstehe</b> das nicht.</i>',
        en: 'With a modal verb (können, möchte), the separable verb stays <b>whole at the end</b>: <i>Ich kann morgen nicht <b>einkaufen</b>.</i><br>Not every prefix separates! <b>be-, ver-, er-, ge-, ent-, emp-, zer-</b> <b>never split off</b> and are unstressed: <i>Ich <b>besuche</b> meine Oma.</i> <i>Ich <b>verstehe</b> das nicht.</i>'
      },
      tbl: { h: ['Position 1', 'Position 2', '…', 'Ende'], r: [['Ich', '<b>stehe</b>', 'um 7 Uhr', '<b>auf</b>.'], ['Wann', '<b>kommt</b>', 'der Zug', '<b>an</b>?'], ['Ich', '<b>kann</b>', 'morgen nicht', '<b>einkaufen</b>.'], ['<b>Holst</b>', 'du mich', 'am Bahnhof', '<b>ab</b>?']] },
      ex: [
        ['Kannst du mich am Bahnhof abholen?', 'Meni vokzaldan kutib ololasanmi?', 'Ты можешь встретить меня на вокзале?', 'Can you pick me up at the station?'],
        ['Ich möchte heute fernsehen.', 'Bugun televizor ko\'rmoqchiman.', 'Я хочу сегодня посмотреть телевизор.', 'I\'d like to watch TV today.']
      ],
      tip: { uz: "Qisqa qoida: urg'u qo'shimchada bo'lsa → ajraladi (<b>AN</b>rufen); urg'u fe'lda bo'lsa → ajralmaydi (be<b>SU</b>chen).", ru: 'Коротко: ударение на приставке → отделяется (<b>AN</b>rufen); на корне → не отделяется (be<b>SU</b>chen).', en: 'Short rule: stress on the prefix → separable (<b>AN</b>rufen); stress on the verb → inseparable (be<b>SU</b>chen).' }
    }
  ],
  mc: [
    ['Der Zug ___ um 10 Uhr ___.', ['kommt … an', 'ankommt … –', 'an … kommt'], 0],
    ['Ich ___ jeden Tag um 6 Uhr ___.', ['stehe … auf', 'aufstehe … –', 'stehe … an'], 0],
    ['Wo ___ wir ___?', ['steigen … um', 'umsteigen … –', 'um … steigen'], 0],
    ['Er ___ am Abend ___.', ['sieht … fern', 'fernsieht … –', 'fern … sieht'], 0],
    ['Kannst du mich ___?', ['abholen', 'holst ab', 'ab holen'], 0],
    ['Wann ___ der Bus ___?', ['fährt … ab', 'abfährt … –', 'fahrt … ab'], 0],
    ['Welches Verb ist NICHT trennbar?', ['einsteigen', 'besuchen', 'anrufen'], 1],
    ['Wir ___ am Samstag ___.', ['kaufen … ein', 'einkaufen … –', 'kauft … ein'], 0]
  ],
  fill: [
    ['Ich ___ dich morgen an. (anrufen)', 'rufe'],
    ['Der Zug fährt um 8 Uhr ___. (abfahren)', 'ab'],
    ['Wir steigen am Hauptbahnhof ___. (aussteigen)', 'aus'],
    ['Wann ___ du auf? (aufstehen)', 'stehst'],
    ['Er kauft im Supermarkt ___. (einkaufen)', 'ein'],
    ['Ich kann heute nicht ___. (fernsehen)', 'fernsehen'],
    ['Ihr ___ in Frankfurt um. (umsteigen)', 'steigt'],
    ['Holst du mich am Bahnhof ___? (abholen)', 'ab']
  ]
},
{
  u: 11, name: 'Perfekt mit haben · temporale Präpositionen von … bis, ab',
  points: [
    {
      t: { uz: "O'tgan zamon: Perfekt (<i>haben</i> bilan)", ru: 'Прошедшее время Perfekt (с <i>haben</i>)', en: 'Past tense: Perfekt (with <i>haben</i>)' },
      x: {
        uz: "Og'zaki nutqda o'tgan zamon uchun asosan <b>Perfekt</b> ishlatiladi. U ikki qismdan iborat: <b>haben</b> (2-o'rinda, tuslanadi) + <b>Partizip II</b> (gap oxirida). Yana o'sha Satzklammer!<br><b>Partizip II yasash:</b><br>• Oddiy fe'llar: <b>ge- … -t</b>: machen → <b>ge</b>mach<b>t</b>, kaufen → <b>ge</b>kauf<b>t</b>; o'zak -t/-d bilan tugasa: <b>ge</b>arbeit<b>et</b>.<br>• Noto'g'ri fe'llar: <b>ge- … -en</b> (ko'pincha unli o'zgaradi): essen → <b>ge</b>gess<b>en</b>, trinken → <b>ge</b>trunk<b>en</b>, schlafen → <b>ge</b>schlaf<b>en</b>. Ularni yodlash kerak.<br>• Ajraladigan fe'llar: <b>ge</b> o'rtaga kiradi: einkaufen → ein<b>ge</b>kauft, aufräumen → auf<b>ge</b>räumt.<br>• <b>-ieren</b> va <b>be-, ver-</b> bilan boshlanadigan fe'llar <b>ge- olmaydi</b>: telefoniert, besucht.",
        ru: 'В разговорной речи для прошедшего времени используют <b>Perfekt</b>. Он состоит из двух частей: <b>haben</b> (2-е место, спрягается) + <b>Partizip II</b> (в конце). Снова рамка!<br><b>Образование Partizip II:</b><br>• Правильные глаголы: <b>ge- … -t</b>: machen → <b>ge</b>mach<b>t</b>, kaufen → <b>ge</b>kauf<b>t</b>; основа на -t/-d: <b>ge</b>arbeit<b>et</b>.<br>• Неправильные: <b>ge- … -en</b> (часто меняется гласная): essen → <b>ge</b>gess<b>en</b>, trinken → <b>ge</b>trunk<b>en</b>, schlafen → <b>ge</b>schlaf<b>en</b>. Их нужно учить.<br>• Отделяемые глаголы: <b>ge</b> встаёт в середину: einkaufen → ein<b>ge</b>kauft, aufräumen → auf<b>ge</b>räumt.<br>• Глаголы на <b>-ieren</b> и с <b>be-, ver-</b> — <b>без ge-</b>: telefoniert, besucht.',
        en: 'In spoken German the past is mostly expressed with the <b>Perfekt</b>. It has two parts: <b>haben</b> (position 2, conjugated) + <b>Partizip II</b> (at the end). The sentence bracket again!<br><b>Forming the Partizip II:</b><br>• Regular verbs: <b>ge- … -t</b>: machen → <b>ge</b>mach<b>t</b>, kaufen → <b>ge</b>kauf<b>t</b>; stems ending in -t/-d: <b>ge</b>arbeit<b>et</b>.<br>• Irregular verbs: <b>ge- … -en</b> (often with a vowel change): essen → <b>ge</b>gess<b>en</b>, trinken → <b>ge</b>trunk<b>en</b>, schlafen → <b>ge</b>schlaf<b>en</b>. These must be learnt.<br>• Separable verbs put <b>ge</b> in the middle: einkaufen → ein<b>ge</b>kauft, aufräumen → auf<b>ge</b>räumt.<br>• Verbs ending in <b>-ieren</b> or starting with <b>be-, ver-</b> take <b>no ge-</b>: telefoniert, besucht.'
      },
      tbl: { h: ['Typ', 'Infinitiv', 'Partizip II'], r: [['ge- … -t', 'machen / kaufen', '<b>ge</b>mach<b>t</b> / <b>ge</b>kauf<b>t</b>'], ['ge- … -et', 'arbeiten', '<b>ge</b>arbeit<b>et</b>'], ['ge- … -en', 'essen / trinken / schlafen', '<b>ge</b>gess<b>en</b> / <b>ge</b>trunk<b>en</b> / <b>ge</b>schlaf<b>en</b>'], ['trennbar: …-ge-…', 'einkaufen / aufräumen', 'ein<b>ge</b>kauft / auf<b>ge</b>räumt'], ['ohne ge-', 'telefonieren / besuchen', 'telefonier<b>t</b> / besuch<b>t</b>']] },
      ex: [
        ['Was hast du heute gemacht?', 'Bugun nima qilding?', 'Что ты сегодня делал?', 'What did you do today?'],
        ['Ich habe eine Pizza gegessen.', 'Men pitsa yedim.', 'Я съел пиццу.', 'I ate a pizza.'],
        ['Wir haben am Vormittag eingekauft.', 'Biz tushdan oldin xarid qildik.', 'Мы сделали покупки утром.', 'We went shopping in the morning.']
      ],
      tip: { uz: "Tuzilish: <b>haben</b> 2-o'rinda + … + <b>Partizip II</b> oxirida. <i>Ich <b>habe</b> gestern lange <b>geschlafen</b>.</i>", ru: 'Схема: <b>haben</b> на 2-м месте + … + <b>Partizip II</b> в конце. <i>Ich <b>habe</b> gestern lange <b>geschlafen</b>.</i>', en: 'Pattern: <b>haben</b> in position 2 + … + <b>Partizip II</b> at the end. <i>Ich <b>habe</b> gestern lange <b>geschlafen</b>.</i>' }
    },
    {
      t: { uz: 'Vaqt predloglari: <i>von … bis</i>, <i>ab</i>', ru: 'Предлоги времени: <i>von … bis</i>, <i>ab</i>', en: 'Time prepositions: <i>von … bis</i>, <i>ab</i>' },
      x: {
        uz: "• <b>von … bis</b> — vaqt oralig'i, boshi va oxiri: <i><b>von</b> 9 <b>bis</b> 17 Uhr</i>, <i><b>von</b> Montag <b>bis</b> Freitag</i>.<br>• <b>ab</b> — faqat boshlanish nuqtasi, keyin davom etadi: <i><b>ab</b> 8 Uhr</i> (soat 8 dan boshlab), <i><b>ab</b> Montag</i> (dushanbadan e'tiboran).<br>• <b>bis</b> yolg'iz ham ishlatiladi: <i>Bis morgen!</i> — Ertagacha!",
        ru: '• <b>von … bis</b> — промежуток, начало и конец: <i><b>von</b> 9 <b>bis</b> 17 Uhr</i>, <i><b>von</b> Montag <b>bis</b> Freitag</i>.<br>• <b>ab</b> — только точка начала, дальше продолжается: <i><b>ab</b> 8 Uhr</i> (с 8 часов), <i><b>ab</b> Montag</i> (с понедельника).<br>• <b>bis</b> бывает и отдельно: <i>Bis morgen!</i> — До завтра!',
        en: '• <b>von … bis</b> — a period with a start and an end: <i><b>von</b> 9 <b>bis</b> 17 Uhr</i>, <i><b>von</b> Montag <b>bis</b> Freitag</i>.<br>• <b>ab</b> — only the starting point, continuing after it: <i><b>ab</b> 8 Uhr</i> (from 8 o\'clock on), <i><b>ab</b> Montag</i> (from Monday).<br>• <b>bis</b> can stand alone: <i>Bis morgen!</i> — See you tomorrow!'
      },
      ex: [
        ['Ich arbeite von 8 bis 16 Uhr.', 'Men soat 8 dan 16 gacha ishlayman.', 'Я работаю с 8 до 16.', 'I work from 8 am to 4 pm.'],
        ['Ab Montag lerne ich jeden Tag Deutsch.', 'Dushanbadan boshlab har kuni nemis tili o\'qiyman.', 'С понедельника я каждый день учу немецкий.', 'From Monday on I\'m learning German every day.']
      ],
      tip: { uz: "Ish vaqti jadvallarida ko'p uchraydi: <i>Mo–Fr: 9–18 Uhr</i> = <i>von Montag bis Freitag von 9 bis 18 Uhr</i>.", ru: 'Часто в расписаниях: <i>Mo–Fr: 9–18 Uhr</i> = <i>von Montag bis Freitag von 9 bis 18 Uhr</i>.', en: 'Common on opening hours: <i>Mo–Fr: 9–18 Uhr</i> = <i>von Montag bis Freitag von 9 bis 18 Uhr</i>.' }
    }
  ],
  mc: [
    ['Ich habe eine Pizza ___.', ['gegessen', 'geesst', 'essen'], 0],
    ['Was ___ du heute gemacht?', ['hast', 'hat', 'bist'], 0],
    ['Wir haben im Supermarkt ___.', ['eingekauft', 'geeinkauft', 'einkaufen'], 0],
    ['Er hat lange ___.', ['geschlaft', 'geschlafen', 'schlafen'], 1],
    ['Sie hat mit Paul ___.', ['getelefoniert', 'telefoniert', 'telefonieren'], 1],
    ['Ich habe bis 22 Uhr ___.', ['gearbeitet', 'gearbeit', 'arbeitet'], 0],
    ['Der Kurs ist ___ Montag ___ Freitag.', ['von … bis', 'ab … bis', 'am … um'], 0],
    ['___ Montag lerne ich jeden Tag Deutsch.', ['Ab', 'Von', 'Bis'], 0]
  ],
  fill: [
    ['Ich habe einen Kaffee ___. (trinken)', 'getrunken'],
    ['Wir ___ das Zimmer aufgeräumt. (haben)', 'haben'],
    ['Hast du heute schon ___? (frühstücken)', 'gefrühstückt|gefruehstueckt'],
    ['Er hat ein Geschenk ___. (kaufen)', 'gekauft'],
    ['Ihr habt viel ___. (lernen)', 'gelernt'],
    ['Ich habe meine Oma ___. (besuchen)', 'besucht'],
    ['Ich arbeite von 8 ___ 16 Uhr.', 'bis'],
    ['___ heute lerne ich jeden Tag. (ab / von)', 'Ab']
  ]
},
{
  u: 12, name: 'Perfekt mit sein · temporale Präposition im',
  points: [
    {
      t: { uz: "Perfekt (<i>sein</i> bilan)", ru: 'Perfekt (с <i>sein</i>)', en: 'Perfekt (with <i>sein</i>)' },
      x: {
        uz: "Ko'p fe'llar Perfektni <b>haben</b> bilan yasaydi, lekin ba'zilari <b>sein</b> bilan:<br>• <b>harakat, bir joydan boshqa joyga</b> (A → B): fahren, fliegen, gehen, kommen, wandern;<br>• <b>holat o'zgarishi</b>: aufstehen (yotgan → turgan), einschlafen;<br>• va maxsus fe'llar: <b>sein</b> (ist gewesen), <b>bleiben</b> (ist geblieben), <b>passieren</b> (ist passiert).<br>Tuzilish o'zgarmaydi: <b>sein</b> 2-o'rinda + Partizip II oxirida: <i>Ich <b>bin</b> nach Berlin <b>gefahren</b>.</i>",
        ru: 'Большинство глаголов образуют Perfekt с <b>haben</b>, но некоторые — с <b>sein</b>:<br>• <b>движение из точки в точку</b> (A → B): fahren, fliegen, gehen, kommen, wandern;<br>• <b>изменение состояния</b>: aufstehen (лежал → стоит), einschlafen;<br>• и особые глаголы: <b>sein</b> (ist gewesen), <b>bleiben</b> (ist geblieben), <b>passieren</b> (ist passiert).<br>Схема та же: <b>sein</b> на 2-м месте + Partizip II в конце: <i>Ich <b>bin</b> nach Berlin <b>gefahren</b>.</i>',
        en: 'Most verbs form the Perfekt with <b>haben</b>, but some use <b>sein</b>:<br>• <b>movement from one place to another</b> (A → B): fahren, fliegen, gehen, kommen, wandern;<br>• a <b>change of state</b>: aufstehen (lying → standing), einschlafen;<br>• and special verbs: <b>sein</b> (ist gewesen), <b>bleiben</b> (ist geblieben), <b>passieren</b> (ist passiert).<br>The pattern is the same: <b>sein</b> in position 2 + Partizip II at the end: <i>Ich <b>bin</b> nach Berlin <b>gefahren</b>.</i>'
      },
      tbl: { h: ['Infinitiv', 'Perfekt', 'Beispiel'], r: [['fahren', '<b>ist</b> gefahren', 'Ich <b>bin</b> nach Hamburg gefahren.'], ['fliegen', '<b>ist</b> geflogen', 'Wir <b>sind</b> nach Wien geflogen.'], ['gehen', '<b>ist</b> gegangen', 'Er <b>ist</b> ins Kino gegangen.'], ['kommen', '<b>ist</b> gekommen', 'Sie <b>ist</b> spät gekommen.'], ['aufstehen', '<b>ist</b> aufgestanden', 'Ich <b>bin</b> um 6 Uhr aufgestanden.'], ['sein', '<b>ist</b> gewesen', 'Wo <b>bist</b> du gewesen?'], ['bleiben', '<b>ist</b> geblieben', 'Wir <b>sind</b> zu Hause geblieben.'], ['passieren', '<b>ist</b> passiert', 'Was <b>ist</b> passiert?']] },
      ex: [
        ['Was ist denn hier passiert?', 'Bu yerda nima bo\'ldi?', 'Что здесь случилось?', 'What happened here?'],
        ['Im Urlaub sind wir viel gewandert.', 'Ta\'tilda ko\'p piyoda sayr qildik.', 'В отпуске мы много ходили в походы.', 'We hiked a lot on holiday.']
      ],
      tip: { uz: "Savol bering: <b>joy</b> yoki <b>holat</b> o'zgardimi? Ha → <b>sein</b>. Yo'q → <b>haben</b>. (<i>Ich habe Kaffee getrunken.</i> — joy o'zgarmadi.)", ru: 'Спросите себя: изменилось <b>место</b> или <b>состояние</b>? Да → <b>sein</b>. Нет → <b>haben</b>. (<i>Ich habe Kaffee getrunken.</i>)', en: 'Ask yourself: did the <b>place</b> or <b>state</b> change? Yes → <b>sein</b>. No → <b>haben</b>. (<i>Ich habe Kaffee getrunken.</i>)' }
    },
    {
      t: { uz: '<i>im</i> + oy / fasl (va vaqt predloglari umumlashmasi)', ru: '<i>im</i> + месяц / время года (и итог по предлогам времени)', en: '<i>im</i> + month / season (and a time-preposition summary)' },
      x: {
        uz: "<b>im</b> (= in dem) <b>oylar</b> va <b>fasllar</b> bilan ishlatiladi: <i>im Januar, im Mai, im Sommer, im Winter</i>.<br>Endi barcha vaqt predloglari bitta jadvalda — ularni shu jadval bo'yicha takrorlang.",
        ru: '<b>im</b> (= in dem) используется с <b>месяцами</b> и <b>временами года</b>: <i>im Januar, im Mai, im Sommer, im Winter</i>.<br>Теперь все предлоги времени в одной таблице — повторяйте по ней.',
        en: '<b>im</b> (= in dem) is used with <b>months</b> and <b>seasons</b>: <i>im Januar, im Mai, im Sommer, im Winter</i>.<br>Here are all the time prepositions in one table — use it for revision.'
      },
      tbl: { h: ['Präposition', 'wofür?', 'Beispiel'], r: [['<b>um</b>', 'Uhrzeit', 'um 8 Uhr'], ['<b>am</b>', 'Tag, Tageszeit', 'am Montag, am Abend'], ['<b>im</b>', 'Monat, Jahreszeit', 'im Mai, im Winter'], ['<b>von … bis</b>', 'Zeitraum', 'von Juni bis August'], ['<b>ab</b>', 'Anfang', 'ab Januar']] },
      ex: [
        ['Mein Geburtstag ist im März.', 'Mening tug\'ilgan kunim martda.', 'Мой день рождения в марте.', 'My birthday is in March.'],
        ['Im Winter fahre ich gern Ski.', 'Qishda chang\'i uchishni yaxshi ko\'raman.', 'Зимой я люблю кататься на лыжах.', 'In winter I like skiing.']
      ],
      tip: { uz: "Eslab qolish uchun: soat → <b>um</b>, kun → <b>am</b>, oy va fasl → <b>im</b>.", ru: 'Запомнить: час → <b>um</b>, день → <b>am</b>, месяц и сезон → <b>im</b>.', en: 'To remember: hour → <b>um</b>, day → <b>am</b>, month and season → <b>im</b>.' }
    }
  ],
  mc: [
    ['Ich ___ nach Hamburg gefahren.', ['habe', 'bin', 'ist'], 1],
    ['Wir sind nach Spanien ___.', ['geflogen', 'gefliegt', 'fliegen'], 0],
    ['Was ist hier ___?', ['gepassiert', 'passiert', 'passieren'], 1],
    ['Er ___ gestern im Kino gewesen.', ['hat', 'ist', 'war'], 1],
    ['Ich bin um 6 Uhr ___.', ['aufgestanden', 'aufgesteht', 'gestanden'], 0],
    ['___ Sommer ist es warm.', ['Am', 'Um', 'Im'], 2],
    ['Mein Geburtstag ist ___ März.', ['im', 'am', 'um'], 0],
    ['Sie ___ Kaffee getrunken und ist nach Hause gegangen.', ['hat', 'ist', 'haben'], 0]
  ],
  fill: [
    ['Wir ___ nach Paris gefahren. (sein)', 'sind'],
    ['Ich ___ einen Kuchen gebacken. (haben)', 'habe'],
    ['Bist du gestern zu Hause ___? (bleiben)', 'geblieben'],
    ['Er ist ins Büro ___. (gehen)', 'gegangen'],
    ['Ihr seid spät ___. (kommen)', 'gekommen'],
    ['Wo ___ du gewesen? (sein)', 'bist'],
    ['Weihnachten ist ___ Dezember.', 'im'],
    ['___ Winter fahre ich Ski.', 'Im']
  ]
}
];
