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
// ---------- Menschen A1.2 (Lektion 13–24). Tushuntirish va mashqlar mustaqil yozilgan. ----------
window.GRAMMAR['a1.2'] = [
{
  u: 13, name: 'Lokale Präpositionen + Dativ (Wo?)',
  points: [
    {
      t: { uz: "Wo? — joy predloglari va Dativ", ru: 'Wo? — предлоги места и дательный падеж', en: 'Wo? — place prepositions with the dative' },
      x: {
        uz: "Narsa <b>qayerda turganini</b> aytganda (<b>Wo?</b>) <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b> predloglaridan keyin ot <b>Dativ</b>da keladi.<br>Artikl o'zgaradi: <b>der → dem</b>, <b>das → dem</b>, <b>die → der</b>, ko'plikda <b>die → den</b> va otning oxiriga <b>-n</b> qo'shiladi (die Häuser → den Häuser<b>n</b>).<br>Qisqa shakllar: <b>in dem = im</b>, <b>an dem = am</b>.",
        ru: 'Когда говорим, <b>где находится</b> предмет (<b>Wo?</b>), после предлогов <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b> существительное стоит в <b>дательном падеже (Dativ)</b>.<br>Артикль меняется: <b>der → dem</b>, <b>das → dem</b>, <b>die → der</b>, во множественном <b>die → den</b>, а к существительному добавляется <b>-n</b> (die Häuser → den Häuser<b>n</b>).<br>Слияния: <b>in dem = im</b>, <b>an dem = am</b>.',
        en: 'To say <b>where</b> something is (<b>Wo?</b>), the nouns after <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b> take the <b>dative</b>.<br>The article changes: <b>der → dem</b>, <b>das → dem</b>, <b>die → der</b>, plural <b>die → den</b> and the noun adds <b>-n</b> (die Häuser → den Häuser<b>n</b>).<br>Short forms: <b>in dem = im</b>, <b>an dem = am</b>.'
      },
      tbl: { h: ['', 'Nominativ', 'Dativ (bestimmt)', 'Dativ (unbestimmt)'], r: [['der Bahnhof', 'der / ein', 'neben <b>dem</b> Bahnhof', 'neben <b>einem</b> Bahnhof'], ['das Hotel', 'das / ein', 'neben <b>dem</b> Hotel', 'neben <b>einem</b> Hotel'], ['die Post', 'die / eine', 'neben <b>der</b> Post', 'neben <b>einer</b> Post'], ['die Häuser (Pl.)', 'die / –', 'neben <b>den</b> Häuser<b>n</b>', 'neben Häuser<b>n</b>']] },
      ex: [
        ['Das Hotel ist zwischen dem Bahnhof und dem Dom.', "Mehmonxona vokzal bilan sobor orasida.", 'Гостиница между вокзалом и собором.', 'The hotel is between the station and the cathedral.'],
        ['Die Bank ist neben der Post.', "Bank pochtaning yonida.", 'Банк рядом с почтой.', 'The bank is next to the post office.'],
        ['Wir wohnen im Zentrum.', "Biz markazda yashaymiz.", 'Мы живём в центре.', 'We live in the centre.']
      ],
      tip: { uz: "<b>an</b> — tegib turgan joy (an der Wand — devorda, an der Ampel — svetofor oldida), <b>neben</b> — shunchaki yonida. <b>auf</b> — ustida (stol ustida), <b>über</b> — tepasida, tegmasdan (chiroq stol tepasida).", ru: '<b>an</b> — вплотную, у края (an der Wand — на стене, an der Ampel — у светофора), <b>neben</b> — просто рядом. <b>auf</b> — на поверхности, <b>über</b> — над, не касаясь.', en: '<b>an</b> = at/touching a side (an der Wand, an der Ampel), <b>neben</b> = simply next to. <b>auf</b> = on top, touching; <b>über</b> = above, not touching.' }
    },
    {
      t: { uz: "Yo'l ko'rsatish", ru: 'Как объяснить дорогу', en: 'Giving directions' },
      x: {
        uz: "Yo'l tushuntirganda ko'pincha <b>Sie</b> bilan oddiy gap ishlatiladi: <b>Sie fahren geradeaus.</b> Ajraladigan fe'llarda old qo'shimcha oxiriga ketadi: <b>Sie biegen</b> an der Ampel links <b>ab</b>.<br>Yo'nalish: <b>nach links / nach rechts</b> (chapga / o'ngga), <b>geradeaus</b> (to'g'riga), <b>die erste / zweite Straße links</b>.",
        ru: 'Объясняя дорогу, часто используют обычное предложение с <b>Sie</b>: <b>Sie fahren geradeaus.</b> У отделяемых глаголов приставка уходит в конец: <b>Sie biegen</b> an der Ampel links <b>ab</b>.<br>Направление: <b>nach links / nach rechts</b>, <b>geradeaus</b>, <b>die erste / zweite Straße links</b>.',
        en: 'Directions are often given as plain sentences with <b>Sie</b>: <b>Sie fahren geradeaus.</b> Separable verbs send the prefix to the end: <b>Sie biegen</b> an der Ampel links <b>ab</b>.<br>Direction words: <b>nach links / nach rechts</b>, <b>geradeaus</b>, <b>die erste / zweite Straße links</b>.'
      },
      ex: [
        ['Sie fahren zwei Kilometer geradeaus und dann nach rechts.', "Ikki kilometr to'g'riga yurasiz, keyin o'ngga burilasiz.", 'Вы едете два километра прямо, потом направо.', 'Drive two kilometres straight on, then turn right.'],
        ['Vor dem Restaurant biegen Sie links ab.', "Restoran oldida chapga burilasiz.", 'Перед рестораном поверните налево.', 'Turn left in front of the restaurant.'],
        ['Tut mir leid, ich bin auch fremd hier.', "Kechirasiz, men ham bu yerlik emasman.", 'Извините, я тоже не местный.', "Sorry, I'm not from here either."]
      ]
    }
  ],
  mc: [
    ['Das Hotel ist neben ___ Bahnhof.', ['dem', 'das', 'der', 'den'], 0],
    ['Die Bank ist zwischen ___ Post und dem Café.', ['der', 'die', 'den', 'dem'], 0],
    ['Die Kinder spielen ___ Park.', ['ins', 'am', 'im', 'in'], 2],
    ['Das Auto steht hinter ___ Häusern.', ['dem', 'der', 'den', 'die'], 2],
    ['___ der Ampel fahren Sie nach rechts.', ['In', 'Über', 'Auf', 'An'], 3],
    ['Die Lampe hängt ___ dem Tisch.', ['über', 'auf', 'zwischen', 'an'], 0],
    ['Die Katze schläft unter ___ Bett.', ['das', 'der', 'dem', 'den'], 2],
    ['Der Supermarkt ist neben ___ Bank.', ['einer', 'einen', 'eine', 'einem'], 0],
    ['An der Ampel biegen Sie links ___.', ['um', 'an', 'ab', 'weiter'], 2],
    ['Wo ist hier die Post? – Tut mir leid, ich bin auch ___ hier.', ['falsch', 'weit', 'neu', 'fremd'], 3]
  ],
  fill: [
    ['Das Café ist neben ___ Kino. (das)', 'dem'],
    ['Ich warte vor ___ Bank. (die)', 'der'],
    ['Wir treffen uns ___ Bahnhof. (an + dem)', 'am'],
    ['Meine Wohnung ist ___ Zentrum. (in + dem)', 'im'],
    ['Der Schlüssel liegt unter ___ Büchern. (die, Pl.)', 'den'],
    ['Die Post ist hinter ___ Supermarkt. (ein)', 'einem'],
    ['Sie ___ an der Ampel rechts ab. (abbiegen)', 'biegen'],
    ['Das Restaurant ist in der ___ vom Bahnhof. (= nicht weit)', 'Nähe']
  ]
},
{
  u: 14, name: 'Possessivartikel sein / ihr · Genitiv bei Namen',
  points: [
    {
      t: { uz: "sein va ihr — «uning»", ru: 'sein и ihr — «его» и «её»', en: 'sein and ihr — "his/its" and "her"' },
      x: {
        uz: "O'zbek tilida «uning» bitta, nemis tilida esa egasiga qarab ikkita: egasi <b>er</b> yoki <b>es</b> bo'lsa — <b>sein</b>, egasi <b>sie</b> (ayol) bo'lsa — <b>ihr</b>.<br>Qo'shimchasi esa <b>narsaga</b> qarab, xuddi <b>mein</b> kabi o'zgaradi: Nominativ: sein / sein / sein<b>e</b> / sein<b>e</b> (Pl.); Akkusativ'da faqat erkak jinsi o'zgaradi: sein<b>en</b> Garten.",
        ru: 'В немецком выбор зависит от <b>владельца</b>: если владелец <b>er</b> или <b>es</b> — <b>sein</b>, если <b>sie</b> (она) — <b>ihr</b>.<br>Окончание зависит от <b>предмета</b> и меняется как у <b>mein</b>: Nominativ: sein / sein / sein<b>e</b> / sein<b>e</b> (Pl.); в Akkusativ меняется только мужской род: sein<b>en</b> Garten.',
        en: 'German chooses by the <b>owner</b>: owner <b>er</b> or <b>es</b> → <b>sein</b>; owner <b>sie</b> (she) → <b>ihr</b>.<br>The ending depends on the <b>thing owned</b>, just like <b>mein</b>: nominative sein / sein / sein<b>e</b> / sein<b>e</b> (pl.); in the accusative only the masculine changes: sein<b>en</b> Garten.'
      },
      tbl: { h: ['', 'der Garten', 'das Haus', 'die Garage', 'die Blumen (Pl.)'], r: [['Nominativ (er)', '<b>sein</b> Garten', '<b>sein</b> Haus', '<b>seine</b> Garage', '<b>seine</b> Blumen'], ['Akkusativ (er)', '<b>seinen</b> Garten', '<b>sein</b> Haus', '<b>seine</b> Garage', '<b>seine</b> Blumen'], ['Nominativ (sie)', '<b>ihr</b> Garten', '<b>ihr</b> Haus', '<b>ihre</b> Garage', '<b>ihre</b> Blumen'], ['Akkusativ (sie)', '<b>ihren</b> Garten', '<b>ihr</b> Haus', '<b>ihre</b> Garage', '<b>ihre</b> Blumen']] },
      ex: [
        ['Das ist Otto. Sein Haus ist sehr groß.', "Bu Otto. Uning uyi juda katta.", 'Это Отто. Его дом очень большой.', 'This is Otto. His house is very big.'],
        ['Vanilla wohnt hier. Ich mag ihren Garten.', "Vanilla shu yerda yashaydi. Uning bog'i menga yoqadi.", 'Ванилла живёт здесь. Мне нравится её сад.', 'Vanilla lives here. I like her garden.'],
        ['Otto hat keine Frau. Seine Kinder wohnen in Berlin.', "Ottoning xotini yo'q. Uning bolalari Berlinda yashaydi.", 'У Отто нет жены. Его дети живут в Берлине.', "Otto has no wife. His children live in Berlin."]
      ],
      tip: { uz: "Avval <b>kimniki</b> ekanini so'rang (er → sein, sie → ihr), keyin <b>narsa</b>ning jinsi va kelishigiga qarab qo'shimcha qo'ying.", ru: 'Сначала спросите, <b>чьё</b> (er → sein, sie → ihr), потом ставьте окончание по роду и падежу <b>предмета</b>.', en: 'First ask <b>whose</b> (er → sein, sie → ihr), then add the ending for the gender and case of the <b>thing</b>.' }
    },
    {
      t: { uz: "Ismdan keyin -s: Ottos Haus", ru: 'Имя + -s: Ottos Haus', en: 'Names + -s: Ottos Haus' },
      x: {
        uz: "Kimgadir tegishli ekanini ism bilan aytish mumkin: ismga <b>-s</b> qo'shiladi va u otdan <b>oldin</b> turadi. Apostrof (') qo'yilmaydi!<br><b>Ottos Haus</b> = das Haus von Otto. Artikl ham tushib qoladi.<br>Ism <b>-s, -ß, -x, -z</b> bilan tugasa, faqat apostrof qo'yiladi: <b>Hans' Auto</b>.",
        ru: 'Принадлежность можно выразить именем: к имени добавляют <b>-s</b>, и оно стоит <b>перед</b> существительным. Апостроф не ставится!<br><b>Ottos Haus</b> = das Haus von Otto. Артикль при этом исчезает.<br>Если имя оканчивается на <b>-s, -ß, -x, -z</b>, ставится только апостроф: <b>Hans\' Auto</b>.',
        en: 'Possession can be shown with a name: add <b>-s</b> and put it <b>before</b> the noun — with no apostrophe!<br><b>Ottos Haus</b> = das Haus von Otto. The article disappears.<br>Names ending in <b>-s, -ß, -x, -z</b> only get an apostrophe: <b>Hans\' Auto</b>.'
      },
      ex: [
        ['Wie findest du Ottos Haus?', "Ottoning uyi senga qanday?", 'Как тебе дом Отто?', "How do you like Otto's house?"],
        ['Marias Wohnung hat einen Balkon.', "Mariyaning kvartirasida balkon bor.", 'В квартире Марии есть балкон.', "Maria's flat has a balcony."]
      ]
    }
  ],
  mc: [
    ['Das ist Otto. ___ Haus ist groß.', ['Seinen', 'Ihr', 'Seine', 'Sein'], 3],
    ['Das ist Vanilla. Ich mag ___ Garten.', ['ihren', 'seinen', 'ihre', 'ihr'], 0],
    ['Herr Braun sucht ___ Schlüssel. (der Schlüssel)', ['sein', 'ihren', 'seinen', 'seine'], 2],
    ['Maria und ___ Bruder wohnen in Glückstadt.', ['ihre', 'sein', 'ihr', 'ihren'], 2],
    ['Wie findest du ___ Wohnung?', ['Annas', 'Anna\'s', 'die Annas', 'Annas\''], 0],
    ['Tom hat eine Schwester. ___ Schwester heißt Lea.', ['Seinen', 'Ihre', 'Sein', 'Seine'], 3],
    ['Die Mutter zeigt ___ Kinderzimmer. (das Kinderzimmer)', ['ihr', 'ihre', 'ihren', 'sein'], 0],
    ['Das Kind sucht ___ Ball. (der Ball, das Kind = es)', ['seinen', 'seine', 'ihren', 'sein'], 0],
    ['Ich finde ___ toll. (das Auto von Hans)', ['Hans\'s Auto', 'Hansens', 'Hanss Auto', 'Hans\' Auto'], 3],
    ['Frau Weiß sucht eine Wohnung. ___ Wohnung ist zu klein.', ['Ihr', 'Seine', 'Ihren', 'Ihre'], 3]
  ],
  fill: [
    ['Das ist Herr Klein. ___ Frau ist Ärztin.', 'Seine'],
    ['Das ist Frau Klein. Ich mag ___ Balkon.', 'ihren'],
    ['Otto hat ein Auto. ___ Auto ist rot.', 'Sein'],
    ['Lisa sucht ___ Brille. (ihr)', 'ihre'],
    ['Paul ruft ___ Eltern an. (sein)', 'seine'],
    ['Martin liebt ___ Garten. (sein)', 'seinen'],
    ['das Haus von Otto = ___ Haus', 'Ottos'],
    ['der Garten von Vanilla = ___ Garten', 'Vanillas']
  ]
},
{
  u: 15, name: 'Verben mit Dativ · Personalpronomen im Dativ',
  points: [
    {
      t: { uz: "Dativ talab qiladigan fe'llar", ru: 'Глаголы с дательным падежом', en: 'Verbs that take the dative' },
      x: {
        uz: "Ba'zi fe'llardan keyin odam <b>Dativ</b>da turadi: <b>gefallen</b> (yoqmoq), <b>gehören</b> (tegishli bo'lmoq), <b>helfen</b> (yordam bermoq), <b>danken</b> (rahmat aytmoq), <b>schmecken</b> (ta'mi yoqmoq), <b>fehlen</b> (yetishmaslik).<br>Diqqat: <b>gefallen</b>da ega — <b>narsa</b>, odam esa Dativ'da: <b>Die Stadt gefällt mir.</b> (Shahar menga yoqadi.) Narsa ko'plikda bo'lsa, fe'l ham ko'plikda: Die Schuhe <b>gefallen</b> mir.",
        ru: 'После некоторых глаголов лицо стоит в <b>дательном падеже</b>: <b>gefallen</b> (нравиться), <b>gehören</b> (принадлежать), <b>helfen</b> (помогать), <b>danken</b> (благодарить), <b>schmecken</b> (нравиться на вкус), <b>fehlen</b> (не хватать).<br>Внимание: у <b>gefallen</b> подлежащее — <b>предмет</b>, а человек — в Dativ: <b>Die Stadt gefällt mir.</b> Если предметов много, глагол во множественном: Die Schuhe <b>gefallen</b> mir.',
        en: 'Some verbs put the person in the <b>dative</b>: <b>gefallen</b> (to please), <b>gehören</b> (to belong), <b>helfen</b> (to help), <b>danken</b> (to thank), <b>schmecken</b> (to taste good), <b>fehlen</b> (to be missing).<br>Note: with <b>gefallen</b> the <b>thing</b> is the subject and the person is dative: <b>Die Stadt gefällt mir.</b> Plural things need a plural verb: Die Schuhe <b>gefallen</b> mir.'
      },
      ex: [
        ['Giesing gefällt mir sehr gut.', "Giesing menga juda yoqadi.", 'Гизинг мне очень нравится.', 'I like Giesing a lot.'],
        ['Der Stadtteil gehört uns allen.', "Bu mahalla hammamizga tegishli.", 'Этот район принадлежит всем нам.', 'The district belongs to all of us.'],
        ['Kannst du mir helfen?', "Menga yordam bera olasanmi?", 'Ты можешь мне помочь?', 'Can you help me?']
      ],
      tip: { uz: "<b>helfen</b> va <b>danken</b> o'zbek tilida tushum kelishigiga o'xshab tuyulishi mumkin, lekin nemis tilida doim Dativ: Ich helfe <b>dir</b> (dich emas!).", ru: 'После <b>helfen</b> и <b>danken</b> всегда Dativ: Ich helfe <b>dir</b> (не dich!).', en: '<b>helfen</b> and <b>danken</b> always take the dative: Ich helfe <b>dir</b> (not dich!).' }
    },
    {
      t: { uz: "Kishilik olmoshlari Dativ'da", ru: 'Личные местоимения в дательном падеже', en: 'Personal pronouns in the dative' },
      x: {
        uz: "Dativ olmoshlarini yodlab oling. <b>ihm</b> ham <b>er</b>, ham <b>es</b> uchun; <b>ihr</b> esa «unga (ayolga)» degani — «ihr» (sizlar) bilan adashtirmang. Hurmat shakli <b>Ihnen</b> doim katta harf bilan yoziladi.",
        ru: 'Выучите местоимения в Dativ. <b>ihm</b> — и для <b>er</b>, и для <b>es</b>; <b>ihr</b> — «ей» (не путайте с ihr «вы»). Вежливая форма <b>Ihnen</b> пишется с большой буквы.',
        en: 'Learn the dative pronouns. <b>ihm</b> is for both <b>er</b> and <b>es</b>; <b>ihr</b> means "(to) her" — don\'t mix it up with ihr "you (pl.)". Polite <b>Ihnen</b> is always capitalised.'
      },
      tbl: { h: ['Nominativ', 'ich', 'du', 'er / es', 'sie', 'wir', 'ihr', 'sie / Sie'], r: [['Dativ', '<b>mir</b>', '<b>dir</b>', '<b>ihm</b>', '<b>ihr</b>', '<b>uns</b>', '<b>euch</b>', '<b>ihnen / Ihnen</b>']] },
      ex: [
        ['Wie gefällt Ihnen Berlin, Frau Lang?', "Berlin sizga qanday yoqyapti, Lang xonim?", 'Как вам Берлин, госпожа Ланг?', 'How do you like Berlin, Ms Lang?'],
        ['Das Fahrrad gehört ihm.', "Velosiped uniki (unga tegishli).", 'Велосипед принадлежит ему.', 'The bike belongs to him.']
      ]
    }
  ],
  mc: [
    ['Kannst du ___ helfen? Ich finde den Weg nicht.', ['mein', 'mir', 'ich', 'mich'], 1],
    ['Das Buch ist von Peter. Es gehört ___.', ['ihn', 'er', 'ihr', 'ihm'], 3],
    ['Wie gefällt ___ die Stadt, Frau Lang?', ['Ihr', 'Sie', 'ihnen', 'Ihnen'], 3],
    ['Liebe Freunde, wir danken ___ für die Hilfe!', ['dich', 'ihr', 'euch', 'uns'], 2],
    ['Die Schuhe ___ mir sehr gut.', ['gefalle', 'gefällt', 'gefallen', 'gefallt'], 2],
    ['Gehört die Tasche Anna? – Ja, sie gehört ___.', ['ihnen', 'ihm', 'sie', 'ihr'], 3],
    ['Wir essen Kuchen. Er schmeckt ___ sehr gut.', ['ihn', 'wir', 'unser', 'uns'], 3],
    ['Hilfst du ___ Vater?', ['dein', 'deinem', 'deine', 'deinen'], 1],
    ['Die Kinder suchen den Ball. Ich helfe ___.', ['Ihnen', 'ihr', 'sie', 'ihnen'], 3],
    ['Mir ___ das Meer, aber dir gefallen die Berge.', ['gefallen', 'gefällst', 'gefällt', 'gefalle'], 2]
  ],
  fill: [
    ['Das Viertel gefällt ___ sehr. (ich)', 'mir'],
    ['Kannst du ___ helfen? (wir)', 'uns'],
    ['Ich danke ___ für das Geschenk. (du)', 'dir'],
    ['Gehört die Jacke ___? (Sie, höflich)', 'Ihnen'],
    ['Ich rufe Lisa an und danke ___. (sie, Sg.)', 'ihr'],
    ['Der Film ___ mir nicht. (gefallen)', 'gefällt'],
    ['Die Bilder ___ meinem Bruder. (gehören)', 'gehören'],
    ['Wie geht es ___? – Gut, danke. (du)', 'dir']
  ]
},
{
  u: 16, name: 'Temporale Präpositionen vor, nach, in, für',
  points: [
    {
      t: { uz: "Wann? — vor, nach, in (+ Dativ)", ru: 'Wann? — vor, nach, in (+ Dativ)', en: 'Wann? — vor, nach, in (+ dative)' },
      x: {
        uz: "<b>Qachon?</b> savoliga javob beradi va Dativ talab qiladi:<br><b>vor</b> — ...dan oldin; o'tgan zamonda «... oldin»: vor <b>einer</b> Woche (bir hafta oldin).<br><b>nach</b> — ...dan keyin: nach <b>dem</b> Essen.<br><b>in</b> — kelajakdagi vaqt, «... dan keyin»: in <b>einer</b> Stunde (bir soatdan keyin).",
        ru: 'Отвечают на вопрос <b>Когда?</b> и требуют Dativ:<br><b>vor</b> — перед; в прошлом «... назад»: vor <b>einer</b> Woche (неделю назад).<br><b>nach</b> — после: nach <b>dem</b> Essen.<br><b>in</b> — момент в будущем, «через ...»: in <b>einer</b> Stunde (через час).',
        en: 'They answer <b>When?</b> and take the dative:<br><b>vor</b> — before; with the past "... ago": vor <b>einer</b> Woche (a week ago).<br><b>nach</b> — after: nach <b>dem</b> Essen.<br><b>in</b> — a point in the future, "in ... time": in <b>einer</b> Stunde (in an hour).'
      },
      tbl: { h: ['', 'der Monat', 'das Jahr', 'die Stunde', 'die Wochen (Pl.)'], r: [['vor / nach / in', '<b>einem</b> Monat', '<b>einem</b> Jahr', '<b>einer</b> Stunde', 'zwei Woche<b>n</b>'], ['vor / nach', '<b>dem</b> Kurs', '<b>dem</b> Essen', '<b>der</b> Uni', '<b>den</b> Sitzungen']] },
      ex: [
        ['Der Techniker kommt in einer halben Stunde.', "Usta yarim soatdan keyin keladi.", 'Техник придёт через полчаса.', 'The technician is coming in half an hour.'],
        ['Vor dem Tanzkurs können wir essen.', "Raqs kursidan oldin ovqatlanishimiz mumkin.", 'Перед курсом танцев мы можем поесть.', 'We can eat before the dance class.'],
        ['Ich habe vor einer Woche angerufen.', "Men bir hafta oldin qo'ng'iroq qildim.", 'Я звонил неделю назад.', 'I called a week ago.']
      ]
    },
    {
      t: { uz: "(Für) wie lange? — für (+ Akkusativ)", ru: '(Für) wie lange? — für (+ Akkusativ)', en: '(Für) wie lange? — für (+ accusative)' },
      x: {
        uz: "<b>für</b> qancha <b>davom etishini</b> bildiradi va <b>Akkusativ</b> talab qiladi: für <b>einen</b> Tag, für <b>eine</b> Woche, für zwei Wochen.<br>Farqiga e'tibor bering: <b>in</b> zwei Wochen — ikki haftadan keyin (boshlanish vaqti); <b>für</b> zwei Wochen — ikki hafta davomida.",
        ru: '<b>für</b> выражает <b>длительность</b> и требует <b>Akkusativ</b>: für <b>einen</b> Tag, für <b>eine</b> Woche, für zwei Wochen.<br>Сравните: <b>in</b> zwei Wochen — через две недели (момент); <b>für</b> zwei Wochen — на две недели (длительность).',
        en: '<b>für</b> expresses <b>duration</b> and takes the <b>accusative</b>: für <b>einen</b> Tag, für <b>eine</b> Woche, für zwei Wochen.<br>Compare: <b>in</b> zwei Wochen — in two weeks\' time (a point); <b>für</b> zwei Wochen — for two weeks (a length of time).'
      },
      ex: [
        ['Ab Montag bin ich für eine Woche im Urlaub.', "Dushanbadan bir haftaga ta'tilga chiqaman.", 'С понедельника я на неделю в отпуске.', "From Monday I'm on holiday for a week."],
        ['Sie fährt für einen Monat nach Spanien.', "U bir oyga Ispaniyaga ketadi.", 'Она едет в Испанию на месяц.', 'She is going to Spain for a month.']
      ],
      tip: { uz: "Savol bering: <b>Qachon?</b> → vor / nach / in + Dativ. <b>Qancha vaqtga?</b> → für + Akkusativ.", ru: 'Спросите себя: <b>Когда?</b> → vor / nach / in + Dativ. <b>На сколько?</b> → für + Akkusativ.', en: 'Ask yourself: <b>When?</b> → vor / nach / in + dative. <b>For how long?</b> → für + accusative.' }
    }
  ],
  mc: [
    ['Ich komme ___ einer Stunde zurück.', ['vor', 'für', 'in', 'seit'], 2],
    ['Erst essen wir, dann trinken wir Kaffee. ___ dem Essen gibt es Kaffee.', ['Für', 'Nach', 'Vor', 'In'], 1],
    ['Ich fahre ___ zwei Wochen nach Italien. (Dauer: 14 Tage)', ['nach', 'in', 'vor', 'für'], 3],
    ['Frau Wallner hat ___ einer Woche angerufen. (Vergangenheit)', ['in', 'nach', 'vor', 'für'], 2],
    ['Wir treffen uns vor ___ Kurs.', ['der', 'dem', 'den', 'das'], 1],
    ['Er macht für ___ Monat Urlaub.', ['einen', 'einer', 'einem', 'ein'], 0],
    ['Nach ___ Sitzung gehe ich nach Hause.', ['dem', 'die', 'den', 'der'], 3],
    ['Der Techniker kommt in ___ halben Stunde.', ['einem', 'einen', 'einer', 'eine'], 2],
    ['Können wir den Termin ___? Ich habe heute keine Zeit.', ['bekommen', 'vereinbaren', 'reparieren', 'verschieben'], 3],
    ['Tut mir leid, ich komme zu spät. – Ach, das macht doch ___!', ['nicht', 'kein', 'keine', 'nichts'], 3]
  ],
  fill: [
    ['Wir gehen nach ___ Unterricht ins Café. (der)', 'dem'],
    ['Ich komme in ___ Woche zurück. (eine)', 'einer'],
    ['Er bleibt für ___ Tag in Wien. (ein)', 'einen'],
    ['Vor ___ Prüfung habe ich Angst. (die)', 'der'],
    ['___ zwei Tagen war ich krank. (= zwei Tage zurück)', 'Vor'],
    ['Der Bus kommt ___ fünf Minuten. (Zukunft)', 'in'],
    ['Wir fahren ___ eine Woche nach Paris. (Dauer)', 'für'],
    ['Nach ___ Sitzungen bin ich immer müde. (die, Pl.)', 'den']
  ]
},
{
  u: 17, name: 'Modalverb wollen · werden · mit / ohne',
  points: [
    {
      t: { uz: "wollen — qat'iy xohish va reja", ru: 'wollen — твёрдое желание и план', en: 'wollen — firm wishes and plans' },
      x: {
        uz: "<b>wollen</b> — modal fe'l: «xohlamoq, niyat qilmoq». <b>möchten</b>ga qaraganda kuchliroq, qat'iy reja ma'nosida. Birlikda o'zak <b>will-</b> bo'ladi va <b>ich</b> bilan <b>er/sie</b> shakli bir xil: ich <b>will</b>, er <b>will</b>.<br>Gapda modal fe'l 2-o'rinda, asosiy fe'l <b>infinitiv</b>da oxirida: Ich <b>will</b> Sängerin <b>werden</b>.<br><b>werden</b> (bo'lmoq, aylanmoq) ham noto'g'ri: du <b>wirst</b>, er <b>wird</b>.",
        ru: '<b>wollen</b> — модальный глагол «хотеть, собираться». Сильнее, чем <b>möchten</b>: это твёрдое намерение. В единственном числе основа <b>will-</b>, формы <b>ich</b> и <b>er/sie</b> совпадают: ich <b>will</b>, er <b>will</b>.<br>Модальный глагол на 2-м месте, смысловой — в <b>инфинитиве</b> в конце: Ich <b>will</b> Sängerin <b>werden</b>.<br><b>werden</b> (становиться) тоже неправильный: du <b>wirst</b>, er <b>wird</b>.',
        en: '<b>wollen</b> is a modal verb: "to want, to intend". It is stronger than <b>möchten</b> — a firm plan. In the singular the stem is <b>will-</b>, and <b>ich</b> and <b>er/sie</b> look the same: ich <b>will</b>, er <b>will</b>.<br>The modal is in position 2, the main verb goes to the end as an <b>infinitive</b>: Ich <b>will</b> Sängerin <b>werden</b>.<br><b>werden</b> (to become) is irregular too: du <b>wirst</b>, er <b>wird</b>.'
      },
      tbl: { h: ['', 'wollen', 'werden'], r: [['ich', '<b>will</b>', 'werde'], ['du', '<b>willst</b>', '<b>wirst</b>'], ['er / sie / es', '<b>will</b>', '<b>wird</b>'], ['wir', 'wollen', 'werden'], ['ihr', 'wollt', 'werdet'], ['sie / Sie', 'wollen', 'werden']] },
      ex: [
        ['Ich will unbedingt noch den Führerschein machen.', "Men albatta haydovchilik guvohnomasini olmoqchiman.", 'Я обязательно хочу получить права.', 'I definitely want to get my driving licence.'],
        ['Was willst du werden? – Ich will Arzt werden.', "Kim bo'lmoqchisan? – Shifokor bo'lmoqchiman.", 'Кем ты хочешь стать? – Я хочу стать врачом.', 'What do you want to be? – I want to be a doctor.'],
        ['Ich will auf keinen Fall im Ausland leben.', "Men hech qachon chet elda yashashni xohlamayman.", 'Я ни в коем случае не хочу жить за границей.', 'I definitely do not want to live abroad.']
      ],
      tip: { uz: "Adashtirmang: <b>ich will</b> — «xohlayman» (ingliz tilidagi «I will» emas!). Kelajak uchun nemis tilida odatda hozirgi zamon ishlatiladi.", ru: 'Не путайте: <b>ich will</b> — «я хочу», а не английское «I will».', en: 'Careful: <b>ich will</b> means "I want", not English "I will".' }
    },
    {
      t: { uz: "mit (+ Dativ) va ohne (+ Akkusativ)", ru: 'mit (+ Dativ) и ohne (+ Akkusativ)', en: 'mit (+ dative) and ohne (+ accusative)' },
      x: {
        uz: "<b>mit</b> (bilan) doim <b>Dativ</b>: mit <b>dem</b> Handy, mit <b>der</b> Gitarre, mit <b>meinen</b> Freunde<b>n</b>.<br><b>ohne</b> (-siz) doim <b>Akkusativ</b>: ohne <b>den</b> Pass, ohne <b>das</b> Handy, ohne <b>meine</b> Gitarre.<br>Artiklsiz ham ishlatiladi: Kaffee <b>ohne Zucker</b>, Tee <b>mit Milch</b>.",
        ru: '<b>mit</b> (с) всегда с <b>Dativ</b>: mit <b>dem</b> Handy, mit <b>der</b> Gitarre, mit <b>meinen</b> Freunde<b>n</b>.<br><b>ohne</b> (без) всегда с <b>Akkusativ</b>: ohne <b>den</b> Pass, ohne <b>das</b> Handy, ohne <b>meine</b> Gitarre.<br>Бывает и без артикля: Kaffee <b>ohne Zucker</b>, Tee <b>mit Milch</b>.',
        en: '<b>mit</b> (with) always takes the <b>dative</b>: mit <b>dem</b> Handy, mit <b>der</b> Gitarre, mit <b>meinen</b> Freunde<b>n</b>.<br><b>ohne</b> (without) always takes the <b>accusative</b>: ohne <b>den</b> Pass, ohne <b>das</b> Handy, ohne <b>meine</b> Gitarre.<br>Often without an article: Kaffee <b>ohne Zucker</b>, Tee <b>mit Milch</b>.'
      },
      tbl: { h: ['', 'der Koffer', 'das Handy', 'die Gitarre', 'die Freunde (Pl.)'], r: [['mit + Dativ', 'mit <b>dem</b> Koffer', 'mit <b>dem</b> Handy', 'mit <b>der</b> Gitarre', 'mit <b>den</b> Freunde<b>n</b>'], ['ohne + Akkusativ', 'ohne <b>den</b> Koffer', 'ohne <b>das</b> Handy', 'ohne <b>die</b> Gitarre', 'ohne <b>die</b> Freunde']] },
      ex: [
        ['Ich fahre nie ohne mein Handy in den Urlaub.', "Men hech qachon telefonimsiz ta'tilga ketmayman.", 'Я никогда не езжу в отпуск без телефона.', 'I never go on holiday without my phone.'],
        ['Cherry geht mit ihrer Starbrille in die Prüfung.', "Cherri imtihonga «yulduz ko'zoynagi» bilan kiradi.", 'Черри идёт на экзамен в своих «звёздных» очках.', 'Cherry goes into the exam with her "star glasses".']
      ]
    }
  ],
  mc: [
    ['Ich fahre nie ohne ___ Handy in den Urlaub. (das Handy)', ['meinem', 'meine', 'meinen', 'mein'], 3],
    ['Sie geht mit ___ Gitarre ins Zimmer. (die Gitarre)', ['ihre', 'ihrer', 'ihren', 'ihrem'], 1],
    ['Was ___ du später werden?', ['will', 'wollt', 'willst', 'wirst'], 2],
    ['Wir ___ unbedingt nach Japan reisen.', ['willst', 'wollt', 'wollen', 'will'], 2],
    ['Ich will Sängerin ___.', ['wird', 'wirst', 'geworden', 'werden'], 3],
    ['Er trinkt den Kaffee immer ohne ___.', ['dem Zucker', 'Zuckers', 'Zucker', 'einem Zucker'], 2],
    ['Ihr ___ einen Hund? Das ist eine gute Idee!', ['wollen', 'willst', 'wollt', 'will'], 2],
    ['Lisa ___ schnell Profi werden.', ['wollt', 'will', 'willst', 'wollen'], 1],
    ['Kommst du mit ___ Freund? (der Freund)', ['deinem', 'dein', 'deinen', 'deiner'], 0],
    ['Mein Bruder ___ nächstes Jahr 18.', ['werdet', 'will', 'wird', 'wirst'], 2]
  ],
  fill: [
    ['Ich ___ Liedermacher werden. (wollen)', 'will'],
    ['___ ihr heute Abend ins Kino gehen? (wollen)', 'Wollt'],
    ['Sie ___ Ärztin werden. (wollen, sie = eine Frau)', 'will'],
    ['Du ___ bestimmt ein guter Lehrer! (werden)', 'wirst'],
    ['Er geht ohne ___ Jacke raus. (seine)', 'seine'],
    ['Ich fahre mit ___ Bus. (der)', 'dem'],
    ['Ohne ___ Pass kannst du nicht reisen. (dein, der Pass)', 'deinen'],
    ['Wir reisen mit ___ Freunden. (unsere, Pl.)', 'unseren']
  ]
},
{
  u: 18, name: 'Imperativ (Sie) · Modalverb sollen',
  points: [
    {
      t: { uz: "Buyruq mayli: Sie shakli", ru: 'Повелительное наклонение: форма Sie', en: 'The imperative: Sie form' },
      x: {
        uz: "Hurmat bilan maslahat yoki iltimos qilganda: <b>fe'l + Sie</b>, fe'l gapning boshida: <b>Trinken Sie</b> viel Wasser! <b>Gehen Sie</b> zum Arzt!<br>Ajraladigan fe'lda old qo'shimcha oxirida: <b>Rufen Sie</b> mich morgen <b>an</b>!<br><b>sein</b> — noto'g'ri: <b>Seien Sie</b> pünktlich!<br><b>doch</b> va <b>mal</b> iltimosni yumshatadi: Nehmen Sie <b>doch mal</b> Heilkräuter!",
        ru: 'Вежливый совет или просьба: <b>глагол + Sie</b>, глагол в начале: <b>Trinken Sie</b> viel Wasser! <b>Gehen Sie</b> zum Arzt!<br>У отделяемых глаголов приставка в конце: <b>Rufen Sie</b> mich morgen <b>an</b>!<br><b>sein</b> — неправильный: <b>Seien Sie</b> pünktlich!<br><b>doch</b> и <b>mal</b> смягчают просьбу: Nehmen Sie <b>doch mal</b> Heilkräuter!',
        en: 'For polite advice or requests: <b>verb + Sie</b>, verb first: <b>Trinken Sie</b> viel Wasser! <b>Gehen Sie</b> zum Arzt!<br>Separable verbs put the prefix at the end: <b>Rufen Sie</b> mich morgen <b>an</b>!<br><b>sein</b> is irregular: <b>Seien Sie</b> pünktlich!<br><b>doch</b> and <b>mal</b> make it softer: Nehmen Sie <b>doch mal</b> Heilkräuter!'
      },
      ex: [
        ['Geben Sie ihm doch diesen Tee!', "Unga shu choyni beringchi!", 'Дайте ему этот чай!', 'Why don\'t you give him this tea!'],
        ['Bleiben Sie heute im Bett!', "Bugun to'shakda yoting!", 'Сегодня оставайтесь в постели!', 'Stay in bed today!']
      ]
    },
    {
      t: { uz: "sollen — boshqa birovning maslahati yoki topshirig'i", ru: 'sollen — совет или поручение другого человека', en: 'sollen — someone else\'s advice or instruction' },
      x: {
        uz: "<b>sollen</b> — «kerak» degani, lekin bu talab <b>boshqa odamdan</b> keladi (shifokor, ota-ona, o'qituvchi): Der Arzt sagt, ich <b>soll</b> viel trinken. (Shifokor ko'p suyuqlik ichishim kerakligini aytdi.)<br>Tuslanishi: ich <b>soll</b>, du <b>sollst</b>, er <b>soll</b> — birlikda <b>ich</b> va <b>er</b> bir xil, qo'shimchasiz.<br>Savolda maslahat so'raladi: <b>Was soll ich tun?</b>",
        ru: '<b>sollen</b> — «должен», но требование исходит от <b>другого человека</b> (врача, родителей, учителя): Der Arzt sagt, ich <b>soll</b> viel trinken.<br>Спряжение: ich <b>soll</b>, du <b>sollst</b>, er <b>soll</b> — формы <b>ich</b> и <b>er</b> совпадают, без окончания.<br>В вопросе — просьба о совете: <b>Was soll ich tun?</b>',
        en: '<b>sollen</b> means "should / be supposed to" when the demand comes <b>from someone else</b> (a doctor, parents, a teacher): Der Arzt sagt, ich <b>soll</b> viel trinken.<br>Forms: ich <b>soll</b>, du <b>sollst</b>, er <b>soll</b> — <b>ich</b> and <b>er</b> are identical, no ending.<br>In questions it asks for advice: <b>Was soll ich tun?</b>'
      },
      tbl: { h: ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'], r: [['<b>soll</b>', '<b>sollst</b>', '<b>soll</b>', 'sollen', 'sollt', 'sollen']] },
      ex: [
        ['Schwester Angelika sagt, Herr Brehm soll im Bett bleiben.', "Angelika opa janob Brem to'shakda yotishi kerakligini aytadi.", 'Сестра Ангелика говорит, что господин Брем должен лежать в постели.', 'Sister Angelika says Mr Brehm should stay in bed.'],
        ['Mein Kopf tut weh. Was soll ich machen?', "Boshim og'riyapti. Nima qilishim kerak?", 'У меня болит голова. Что мне делать?', 'My head hurts. What should I do?']
      ],
      tip: { uz: "<b>weh tun</b>: og'riyotgan narsa ega bo'ladi — Mein Kopf <b>tut</b> weh (birlik), meine Füße <b>tun</b> weh (ko'plik).", ru: '<b>weh tun</b>: подлежащее — то, что болит: Mein Kopf <b>tut</b> weh, meine Füße <b>tun</b> weh.', en: '<b>weh tun</b>: the body part is the subject — Mein Kopf <b>tut</b> weh, meine Füße <b>tun</b> weh.' }
    }
  ],
  mc: [
    ['___ Sie viel Tee!', ['Trinkt', 'Trink', 'Trinken', 'Trinkst'], 2],
    ['___ Sie bitte pünktlich!', ['Sein', 'Seid', 'Sind', 'Seien'], 3],
    ['Rufen Sie mich morgen ___!', ['ab', 'an', 'auf', 'mit'], 1],
    ['Der Arzt sagt, ich ___ im Bett bleiben.', ['sollen', 'sollt', 'sollst', 'soll'], 3],
    ['Was ___ wir zur Party mitbringen?', ['soll', 'sollen', 'sollt', 'sollst'], 1],
    ['Du ___ diesen Tee trinken, sagt die Ärztin.', ['soll', 'sollen', 'sollst', 'sollt'], 2],
    ['Mein Kopf ___ weh.', ['tue', 'tust', 'tut', 'tun'], 2],
    ['Meine Füße ___ weh.', ['tut', 'tun', 'tue', 'tust'], 1],
    ['Ich habe Halsschmerzen. Was hilft ___ Halsschmerzen?', ['mit', 'für', 'ohne', 'gegen'], 3],
    ['___ Sie nicht so viel! Sie brauchen Ruhe.', ['Arbeite', 'Arbeit', 'Arbeitet', 'Arbeiten'], 3]
  ],
  fill: [
    ['___ Sie zum Arzt! (gehen)', 'Gehen'],
    ['___ Sie das Fenster auf! (aufmachen)', 'Machen'],
    ['___ Sie bitte ruhig! (sein)', 'Seien'],
    ['Ihr ___ mehr Sport machen, sagt der Arzt. (sollen)', 'sollt'],
    ['Ich ___ viel Wasser trinken. (sollen)', 'soll'],
    ['Herr Brehm ___ im Bett bleiben. (sollen)', 'soll'],
    ['Mein Bauch tut ___.', 'weh'],
    ['Ich habe Fieber und ___. Mein Kopf tut weh. (Kopf + Schmerzen)', 'Kopfschmerzen']
  ]
},
{
  u: 19, name: 'Präteritum war / hatte · Perfekt (nicht trennbare Verben) · un-',
  points: [
    {
      t: { uz: "Präteritum: sein → war, haben → hatte", ru: 'Präteritum: sein → war, haben → hatte', en: 'Simple past: sein → war, haben → hatte' },
      x: {
        uz: "<b>sein</b> va <b>haben</b> o'tgan zamonda deyarli doim <b>Präteritum</b>da ishlatiladi (Perfekt emas): Früher <b>war</b> er dick. Er <b>hatte</b> einen Bart.<br>Birlikda <b>ich</b> va <b>er/sie</b> shakli bir xil: ich <b>war</b>, er <b>war</b>; ich <b>hatte</b>, er <b>hatte</b>.",
        ru: '<b>sein</b> и <b>haben</b> в прошедшем времени почти всегда стоят в <b>Präteritum</b> (а не Perfekt): Früher <b>war</b> er dick. Er <b>hatte</b> einen Bart.<br>Формы <b>ich</b> и <b>er/sie</b> совпадают: ich <b>war</b>, er <b>war</b>; ich <b>hatte</b>, er <b>hatte</b>.',
        en: 'In the past, <b>sein</b> and <b>haben</b> are almost always used in the <b>simple past</b> (not the perfect): Früher <b>war</b> er dick. Er <b>hatte</b> einen Bart.<br><b>ich</b> and <b>er/sie</b> forms are the same: ich <b>war</b>, er <b>war</b>; ich <b>hatte</b>, er <b>hatte</b>.'
      },
      tbl: { h: ['', 'sein', 'haben'], r: [['ich', '<b>war</b>', '<b>hatte</b>'], ['du', 'warst', 'hattest'], ['er / sie / es', '<b>war</b>', '<b>hatte</b>'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']] },
      ex: [
        ['Früher hatte Walter keine Brille.', "Ilgari Valterning ko'zoynagi yo'q edi.", 'Раньше у Вальтера не было очков.', "Walter didn't use to wear glasses."],
        ['Wo wart ihr gestern?', "Kecha qayerda edinglar?", 'Где вы были вчера?', 'Where were you yesterday?']
      ]
    },
    {
      t: { uz: "Perfekt: be-, er-, ver-, ge-, ent- li fe'llar", ru: 'Perfekt: глаголы с be-, er-, ver-, ge-, ent-', en: 'Perfect: verbs with be-, er-, ver-, ge-, ent-' },
      x: {
        uz: "Old qo'shimchasi <b>ajralmaydigan</b> fe'llar (be-, er-, ver-, ge-, ent-, emp-, zer-, miss-) Partizip II da <b>ge-</b> olmaydi:<br>be<b>kommen</b> → hat <b>bekommen</b>, <b>er</b>kennen → hat <b>erkannt</b>, <b>ver</b>gessen → hat <b>vergessen</b>, <b>ge</b>fallen → hat <b>gefallen</b>, <b>ent</b>schuldigen → hat <b>entschuldigt</b>, <b>ge</b>hören → hat <b>gehört</b>.<br>Bu fe'llar urg'uni old qo'shimchaga emas, o'zakka oladi.",
        ru: 'Глаголы с <b>неотделяемыми</b> приставками (be-, er-, ver-, ge-, ent-, emp-, zer-, miss-) в Partizip II не получают <b>ge-</b>:<br>bekommen → hat <b>bekommen</b>, erkennen → hat <b>erkannt</b>, vergessen → hat <b>vergessen</b>, gefallen → hat <b>gefallen</b>, entschuldigen → hat <b>entschuldigt</b>, gehören → hat <b>gehört</b>.<br>Ударение у них падает на корень, а не на приставку.',
        en: 'Verbs with <b>inseparable</b> prefixes (be-, er-, ver-, ge-, ent-, emp-, zer-, miss-) take no <b>ge-</b> in the past participle:<br>bekommen → hat <b>bekommen</b>, erkennen → hat <b>erkannt</b>, vergessen → hat <b>vergessen</b>, gefallen → hat <b>gefallen</b>, entschuldigen → hat <b>entschuldigt</b>, gehören → hat <b>gehört</b>.<br>The stress is on the stem, not on the prefix.'
      },
      ex: [
        ['Ich habe dich nicht gleich erkannt.', "Seni darrov tanimadim.", 'Я тебя не сразу узнал.', "I didn't recognise you at first."],
        ['Mark hat sich tausendmal entschuldigt.', "Mark ming marta uzr so'radi.", 'Марк извинялся тысячу раз.', 'Mark apologised a thousand times.']
      ]
    },
    {
      t: { uz: "un- — teskari ma'no", ru: 'un- — противоположное значение', en: 'un- — the opposite meaning' },
      x: {
        uz: "Ko'p sifatlarga <b>un-</b> qo'shilsa, ma'no teskari bo'ladi: sympathisch → <b>un</b>sympathisch, freundlich → <b>un</b>freundlich, glücklich → <b>un</b>glücklich, interessant → <b>un</b>interessant.",
        ru: 'Приставка <b>un-</b> даёт противоположное значение: sympathisch → <b>un</b>sympathisch, freundlich → <b>un</b>freundlich, glücklich → <b>un</b>glücklich.',
        en: 'Adding <b>un-</b> gives the opposite: sympathisch → <b>un</b>sympathisch, freundlich → <b>un</b>freundlich, glücklich → <b>un</b>glücklich.'
      },
      tip: { uz: "Har bir sifatga <b>un-</b> qo'shib bo'lmaydi: «ungut» yoki «unschön»ni ishlatmang — gut ning teskarisi <b>schlecht</b>.", ru: 'Не ко всем прилагательным: вместо «ungut» говорят <b>schlecht</b>.', en: 'Not every adjective works: the opposite of gut is <b>schlecht</b>, not "ungut".' }
    }
  ],
  mc: [
    ['Früher ___ Walter dick.', ['hatte', 'ist', 'waren', 'war'], 3],
    ['Früher ___ er einen Bart.', ['hatten', 'war', 'hat', 'hatte'], 3],
    ['Wo ___ ihr gestern?', ['wart', 'waren', 'seid', 'war'], 0],
    ['Gestern ___ wir keine Zeit.', ['hatten', 'haben', 'waren', 'hattet'], 0],
    ['Ich habe dich nicht ___.', ['erkennen', 'erkennt', 'geerkannt', 'erkannt'], 3],
    ['Mark hat das Baby im Café ___.', ['vergesst', 'vergessen', 'vergaßt', 'gevergessen'], 1],
    ['Das Konzert hat mir sehr gut ___.', ['gegefallen', 'gefallt', 'gefällt', 'gefallen'], 3],
    ['Er ist nicht nett zu mir. Er ist ___.', ['unfreundlich', 'infreundlich', 'nichtfreundlich', 'freundlos'], 0],
    ['Die Nachbarn haben sich ___. Die Musik war zu laut.', ['beschwerte', 'gebeschwert', 'beschweren', 'beschwert'], 3],
    ['___ du gestern auch auf der Party?', ['Wart', 'Bist', 'Hattest', 'Warst'], 3]
  ],
  fill: [
    ['Du ___ früher lange Haare. (haben)', 'hattest'],
    ['Wir ___ letzte Woche in Wien. (sein)', 'waren'],
    ['___ du gestern im Kino? (sein)', 'Warst'],
    ['Ihr ___ damals einen Hund. (haben)', 'hattet'],
    ['Sie haben vor einem Jahr ein Baby ___. (bekommen)', 'bekommen'],
    ['Er hat sich bei mir ___. (entschuldigen)', 'entschuldigt'],
    ['Die Disco hat Mike ___. (gehören)', 'gehört'],
    ['Sie ist nicht glücklich, sie ist ___.', 'unglücklich']
  ]
},
{
  u: 20, name: 'Imperativ (du / ihr) · Personalpronomen im Akkusativ',
  points: [
    {
      t: { uz: "Buyruq mayli: du va ihr", ru: 'Повелительное наклонение: du и ihr', en: 'The imperative: du and ihr' },
      x: {
        uz: "<b>du</b> uchun: du-shakldan <b>-st</b> va olmoshni olib tashlang: du komm<b>st</b> → <b>Komm!</b>, du mach<b>st</b> → <b>Mach!</b><br>Lekin <b>a → ä</b> o'zgarishi buyruqda bo'lmaydi: du schläfst → <b>Schlaf!</b>, du fährst → <b>Fahr!</b> <b>e → i</b> esa saqlanadi: du vergisst → <b>Vergiss!</b>, du gibst → <b>Gib!</b>, du nimmst → <b>Nimm!</b><br><b>ihr</b> uchun: ihr-shakl, olmoshsiz: ihr kommt → <b>Kommt!</b><br>Noto'g'rilari: <b>Sei! / Seid!</b> va <b>Hab! / Habt!</b> Ajraladigan fe'l: <b>Räum</b> die Spülmaschine <b>aus</b>!",
        ru: 'Для <b>du</b>: от формы du убираем <b>-st</b> и местоимение: du komm<b>st</b> → <b>Komm!</b>, du mach<b>st</b> → <b>Mach!</b><br>Но <b>a → ä</b> в императиве не бывает: du schläfst → <b>Schlaf!</b>, du fährst → <b>Fahr!</b> А <b>e → i</b> сохраняется: <b>Vergiss!</b>, <b>Gib!</b>, <b>Nimm!</b><br>Для <b>ihr</b>: форма ihr без местоимения: <b>Kommt!</b><br>Неправильные: <b>Sei! / Seid!</b>, <b>Hab! / Habt!</b> Отделяемые: <b>Räum</b> die Spülmaschine <b>aus</b>!',
        en: 'For <b>du</b>: take the du form and drop <b>-st</b> and the pronoun: du komm<b>st</b> → <b>Komm!</b>, du mach<b>st</b> → <b>Mach!</b><br>But <b>a → ä</b> does not happen: du schläfst → <b>Schlaf!</b>, du fährst → <b>Fahr!</b> <b>e → i</b> stays: <b>Vergiss!</b>, <b>Gib!</b>, <b>Nimm!</b><br>For <b>ihr</b>: the ihr form without the pronoun: <b>Kommt!</b><br>Irregular: <b>Sei! / Seid!</b>, <b>Hab! / Habt!</b> Separable: <b>Räum</b> die Spülmaschine <b>aus</b>!'
      },
      tbl: { h: ['Infinitiv', 'du', 'ihr'], r: [['decken', 'Deck!', 'Deckt!'], ['schlafen', '<b>Schlaf!</b>', 'Schlaft!'], ['vergessen', '<b>Vergiss!</b>', 'Vergesst!'], ['ausräumen', 'Räum … aus!', 'Räumt … aus!'], ['sein', '<b>Sei!</b>', '<b>Seid!</b>'], ['haben', '<b>Hab!</b>', 'Habt!']] },
      ex: [
        ['Mach doch endlich dein Bett!', "Nihoyat o'rningni yig'ishtirsangchi!", 'Заправь уже наконец свою кровать!', 'Make your bed at last!'],
        ['Seid nicht so faul!', "Bunchalik dangasa bo'lmanglar!", 'Не будьте такими ленивыми!', "Don't be so lazy!"]
      ]
    },
    {
      t: { uz: "Kishilik olmoshlari Akkusativ'da", ru: 'Личные местоимения в винительном падеже', en: 'Personal pronouns in the accusative' },
      x: {
        uz: "To'ldiruvchi bo'lib kelgan olmoshlar <b>Akkusativ</b>da: Holst du <b>mich</b> ab? Ruf <b>ihn</b> zurück!<br>Faqat <b>ich, du, er, wir, ihr</b> shakli o'zgaradi; <b>es, sie, Sie</b> o'zgarmaydi.<br>Olmosh ot o'rnini bosganda jinsiga qarang: <b>der</b> Müll → <b>ihn</b>, <b>das</b> Bad → <b>es</b>, <b>die</b> Wäsche → <b>sie</b>.",
        ru: 'Местоимения-дополнения стоят в <b>Akkusativ</b>: Holst du <b>mich</b> ab? Ruf <b>ihn</b> zurück!<br>Меняются только <b>ich, du, er, wir, ihr</b>; <b>es, sie, Sie</b> не меняются.<br>Заменяя существительное, смотрите на род: <b>der</b> Müll → <b>ihn</b>, <b>das</b> Bad → <b>es</b>, <b>die</b> Wäsche → <b>sie</b>.',
        en: 'Object pronouns are <b>accusative</b>: Holst du <b>mich</b> ab? Ruf <b>ihn</b> zurück!<br>Only <b>ich, du, er, wir, ihr</b> change; <b>es, sie, Sie</b> stay the same.<br>When replacing a noun, check its gender: <b>der</b> Müll → <b>ihn</b>, <b>das</b> Bad → <b>es</b>, <b>die</b> Wäsche → <b>sie</b>.'
      },
      tbl: { h: ['Nominativ', 'ich', 'du', 'er', 'es', 'sie', 'wir', 'ihr', 'sie / Sie'], r: [['Akkusativ', '<b>mich</b>', '<b>dich</b>', '<b>ihn</b>', 'es', 'sie', '<b>uns</b>', '<b>euch</b>', 'sie / Sie']] },
      ex: [
        ['Das Bad ist schmutzig. Putz es doch bitte!', "Vannaxona iflos. Uni tozalab qo'ysangchi!", 'Ванная грязная. Помой её, пожалуйста!', 'The bathroom is dirty. Please clean it!'],
        ['Peter hat angerufen. Ruf ihn bitte zurück!', "Peter qo'ng'iroq qildi. Unga qayta qo'ng'iroq qil!", 'Звонил Петер. Перезвони ему!', 'Peter called. Please call him back!']
      ],
      tip: { uz: "Dativ bilan adashtirmang: <b>helfen</b> → ich helfe <b>dir</b> (Dativ), lekin <b>besuchen</b> → ich besuche <b>dich</b> (Akkusativ).", ru: 'Не путайте с Dativ: ich helfe <b>dir</b>, но ich besuche <b>dich</b>.', en: 'Don\'t mix with the dative: ich helfe <b>dir</b>, but ich besuche <b>dich</b>.' }
    }
  ],
  mc: [
    ['___ doch nicht so lange! (du, schlafen)', ['Schlaf', 'Schläf', 'Schläfst', 'Schlaft'], 0],
    ['___ deine Hausaufgaben nicht!', ['Vergisst', 'Vergess', 'Vergesse', 'Vergiss'], 3],
    ['Kinder, ___ bitte leise!', ['sei', 'seien', 'seid', 'sind'], 2],
    ['Line und Melanie, ___ bitte den Tisch!', ['decken', 'deck', 'deckst', 'deckt'], 3],
    ['Räum bitte die Spülmaschine ___!', ['aus', 'an', 'ab', 'auf'], 0],
    ['Der Müll ist voll. Bring ___ bitte raus!', ['ihn', 'sie', 'es', 'er'], 0],
    ['Ich komme um 10 Uhr an. Holst du ___ ab?', ['mich', 'ich', 'mein', 'mir'], 0],
    ['Wo sind die Schlüssel? Ich finde ___ nicht.', ['ihnen', 'es', 'sie', 'ihn'], 2],
    ['Das Bad ist schmutzig. Putz ___ bitte!', ['ihn', 'sie', 'ihm', 'es'], 3],
    ['___ mir bitte das Salz! (du, geben)', ['Geb', 'Gibst', 'Gebt', 'Gib'], 3]
  ],
  fill: [
    ['___ bitte das Fenster zu! (du, machen)', 'Mach|Mache'],
    ['___ nicht so faul! (ihr, sein)', 'Seid'],
    ['___ doch nicht so schnell! (du, fahren)', 'Fahr|Fahre'],
    ['___ deinen Regenschirm mit! (du, nehmen)', 'Nimm'],
    ['Ruf ___ bitte zurück! (er)', 'ihn'],
    ['Wir besuchen ___ morgen, Kinder! (ihr)', 'euch'],
    ['Besuchst du ___ am Wochenende? (wir)', 'uns'],
    ['Die Wäsche ist nass. Häng ___ bitte auf! (die Wäsche)', 'sie']
  ]
},
{
  u: 21, name: 'Modalverben dürfen / müssen',
  points: [
    {
      t: { uz: "dürfen — ruxsat, müssen — majburiyat", ru: 'dürfen — разрешение, müssen — обязанность', en: 'dürfen — permission, müssen — obligation' },
      x: {
        uz: "<b>dürfen</b> — «mumkin, ruxsat bor»: Hier <b>darf</b> man parken. Inkor shakli — taqiq: Hier <b>darf</b> man <b>nicht</b> rauchen (= verboten).<br><b>müssen</b> — «majbur, shart»: Man <b>muss</b> in der Bibliothek leise sein.<br>Diqqat: <b>nicht müssen</b> taqiq emas, balki «shart emas»: Am Sonntag <b>muss</b> ich <b>nicht</b> arbeiten (ishlamasam ham bo'ladi).<br>Birlikda o'zak o'zgaradi: ich <b>darf</b> / <b>muss</b>, ich va er shakli bir xil.",
        ru: '<b>dürfen</b> — «можно, разрешено»: Hier <b>darf</b> man parken. С отрицанием — запрет: Hier <b>darf</b> man <b>nicht</b> rauchen (= verboten).<br><b>müssen</b> — «должен, обязан»: Man <b>muss</b> in der Bibliothek leise sein.<br>Внимание: <b>nicht müssen</b> — не запрет, а «не обязательно»: Am Sonntag <b>muss</b> ich <b>nicht</b> arbeiten.<br>В единственном числе меняется корень: ich <b>darf</b> / <b>muss</b>, формы ich и er совпадают.',
        en: '<b>dürfen</b> = "may, be allowed": Hier <b>darf</b> man parken. Negated it is a ban: Hier <b>darf</b> man <b>nicht</b> rauchen (= verboten).<br><b>müssen</b> = "must, have to": Man <b>muss</b> in der Bibliothek leise sein.<br>Careful: <b>nicht müssen</b> is not a ban but "don\'t have to": Am Sonntag <b>muss</b> ich <b>nicht</b> arbeiten.<br>The singular stem changes: ich <b>darf</b> / <b>muss</b>; ich and er are identical.'
      },
      tbl: { h: ['', 'dürfen', 'müssen'], r: [['ich', '<b>darf</b>', '<b>muss</b>'], ['du', '<b>darfst</b>', '<b>musst</b>'], ['er / sie / man', '<b>darf</b>', '<b>muss</b>'], ['wir', 'dürfen', 'müssen'], ['ihr', 'dürft', 'müsst'], ['sie / Sie', 'dürfen', 'müssen']] },
      ex: [
        ['Im Flugzeug darf man nicht telefonieren.', "Samolyotda telefonda gaplashish mumkin emas.", 'В самолёте нельзя звонить по телефону.', "You mustn't make phone calls on a plane."],
        ['Motorradfahrer müssen einen Helm tragen.', "Mototsikl haydovchilari dubulg'a kiyishi shart.", 'Мотоциклисты обязаны носить шлем.', 'Motorcyclists have to wear a helmet.'],
        ['Im Park müssen Sie das Fahrrad schieben.', "Parkda velosipedni yetaklab yurishingiz kerak.", 'В парке велосипед нужно вести рядом.', 'In the park you have to push your bike.']
      ],
      tip: { uz: "<b>man</b> — «har kim, odamlar» (umumiy qoida). Fe'l er/sie kabi tuslanadi: man <b>darf</b>, man <b>muss</b>.", ru: '<b>man</b> — «все, люди» (общее правило); глагол как у er: man <b>darf</b>, man <b>muss</b>.', en: '<b>man</b> = "one, people" (a general rule); the verb is like er: man <b>darf</b>, man <b>muss</b>.' }
    },
    {
      t: { uz: "Modal fe'l bilan gap tuzilishi", ru: 'Порядок слов с модальным глаголом', en: 'Word order with modal verbs' },
      x: {
        uz: "Modal fe'l <b>2-o'rinda</b>, asosiy fe'l <b>infinitiv</b>da gap <b>oxirida</b> (gap qavsi): Man <b>darf</b> im Bus nicht <b>essen</b>. Savolda modal fe'l birinchi: <b>Darf</b> ich hier <b>parken</b>?",
        ru: 'Модальный глагол на <b>2-м месте</b>, смысловой — <b>инфинитив в конце</b> (рамка): Man <b>darf</b> im Bus nicht <b>essen</b>. В вопросе модальный глагол первый: <b>Darf</b> ich hier <b>parken</b>?',
        en: 'The modal is in <b>position 2</b>, the main verb goes to the <b>end as an infinitive</b> (sentence bracket): Man <b>darf</b> im Bus nicht <b>essen</b>. In questions the modal comes first: <b>Darf</b> ich hier <b>parken</b>?'
      },
      ex: [
        ['Darf ich hier parken? – Nein, das ist verboten.', "Shu yerga mashina qo'ysam bo'ladimi? – Yo'q, bu taqiqlangan.", 'Можно здесь припарковаться? – Нет, это запрещено.', 'May I park here? – No, that is forbidden.']
      ]
    }
  ],
  mc: [
    ['Im Flugzeug ___ man nicht telefonieren. (verboten)', ['muss', 'darfst', 'darf', 'dürft'], 2],
    ['Motorradfahrer ___ einen Helm tragen. (Pflicht)', ['muss', 'müssen', 'dürfen', 'müsst'], 1],
    ['Ihr ___ hier nicht parken!', ['darfst', 'dürft', 'dürfen', 'darf'], 1],
    ['Du ___ bei Rot stehen bleiben.', ['musst', 'müsst', 'muss', 'müssen'], 0],
    ['Morgen ist Sonntag. Ich ___ nicht arbeiten. (Das ist nicht nötig.)', ['soll', 'darf', 'muss', 'will'], 2],
    ['Auf dem Schild steht „Grillen erlaubt“. Hier ___ man grillen.', ['darf', 'dürfen', 'soll', 'muss'], 0],
    ['Man darf im Bus nicht ___.', ['esst', 'gegessen', 'isst', 'essen'], 3],
    ['In der Bibliothek muss man leise ___.', ['ist', 'sind', 'seid', 'sein'], 3],
    ['___ ich das Fenster aufmachen? – Ja, klar.', ['Muss', 'Dürfen', 'Darfst', 'Darf'], 3],
    ['Rauchen ist hier ___. Bitte gehen Sie nach draußen.', ['erlaubt', 'in Ordnung', 'verboten', 'gefährlich'], 2]
  ],
  fill: [
    ['Hier ___ man nicht baden. (dürfen)', 'darf'],
    ['Du ___ den Gurt anlegen. (müssen)', 'musst'],
    ['Heute ist Feiertag. Wir ___ nicht arbeiten. (müssen)', 'müssen'],
    ['___ ich hier parken? (dürfen)', 'Darf'],
    ['Kinder, ihr ___ jetzt schlafen gehen. (müssen)', 'müsst'],
    ['Er ___ das Fahrrad im Park schieben. (müssen)', 'muss'],
    ['Man darf hier nicht rauchen. = Rauchen ist hier ___.', 'verboten'],
    ['Man darf grillen. = Grillen ist ___.', 'erlaubt']
  ]
},
{
  u: 22, name: 'Komparation · Vergleiche (als / wie)',
  points: [
    {
      t: { uz: "Qiyosiy va orttirma daraja", ru: 'Сравнительная и превосходная степень', en: 'Comparative and superlative' },
      x: {
        uz: "<b>Qiyosiy daraja</b>: sifat + <b>-er</b>: schön → schön<b>er</b>, lustig → lustig<b>er</b>.<br><b>Orttirma daraja</b>: <b>am</b> + sifat + <b>-sten</b>: am schön<b>sten</b>. Sifat <b>-d, -t, -s, -ß, -z</b> bilan tugasa: <b>-esten</b> (am ält<b>esten</b>, am kürz<b>esten</b>).<br>Qisqa sifatlarda ko'pincha <b>a/o/u → ä/ö/ü</b>: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer, jung → j<b>ü</b>nger, kurz → k<b>ü</b>rzer.<br>Noto'g'rilari: <b>gut – besser – am besten</b>, <b>gern – lieber – am liebsten</b>, <b>viel – mehr – am meisten</b>.",
        ru: '<b>Сравнительная</b>: прилагательное + <b>-er</b>: schön → schön<b>er</b>.<br><b>Превосходная</b>: <b>am</b> + прилагательное + <b>-sten</b>: am schön<b>sten</b>. После <b>-d, -t, -s, -ß, -z</b> — <b>-esten</b> (am ält<b>esten</b>).<br>У коротких часто <b>a/o/u → ä/ö/ü</b>: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer, jung → j<b>ü</b>nger.<br>Неправильные: <b>gut – besser – am besten</b>, <b>gern – lieber – am liebsten</b>, <b>viel – mehr – am meisten</b>.',
        en: '<b>Comparative</b>: adjective + <b>-er</b>: schön → schön<b>er</b>.<br><b>Superlative</b>: <b>am</b> + adjective + <b>-sten</b>: am schön<b>sten</b>. After <b>-d, -t, -s, -ß, -z</b> → <b>-esten</b> (am ält<b>esten</b>).<br>Short adjectives often add an umlaut: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer, jung → j<b>ü</b>nger.<br>Irregular: <b>gut – besser – am besten</b>, <b>gern – lieber – am liebsten</b>, <b>viel – mehr – am meisten</b>.'
      },
      tbl: { h: ['Positiv (+)', 'Komparativ (++)', 'Superlativ (+++)'], r: [['schön', 'schön<b>er</b>', 'am schön<b>sten</b>'], ['alt', '<b>ä</b>lt<b>er</b>', 'am <b>ä</b>lt<b>esten</b>'], ['groß', 'gr<b>ö</b>ß<b>er</b>', 'am gr<b>ö</b>ß<b>ten</b>'], ['gut', '<b>besser</b>', 'am <b>besten</b>'], ['gern', '<b>lieber</b>', 'am <b>liebsten</b>'], ['viel', '<b>mehr</b>', 'am <b>meisten</b>']] },
      ex: [
        ['Am besten sind seine Schuhe!', "Eng zo'ri — uning tuflisi!", 'Лучше всего его ботинки!', 'His shoes are the best!'],
        ['Dein T-Shirt ist noch älter als das von Marco.', "Sening futbolkang Markonikidan ham eskiroq.", 'Твоя футболка ещё старее, чем у Марко.', "Your T-shirt is even older than Marco's."]
      ]
    },
    {
      t: { uz: "Qiyoslash: als va (genau)so … wie", ru: 'Сравнение: als и (genau)so … wie', en: 'Comparisons: als and (genau)so … wie' },
      x: {
        uz: "Farq bo'lsa — qiyosiy daraja + <b>als</b>: Beige mag sie <b>lieber als</b> Lila.<br>Bir xil bo'lsa — <b>(genau)so</b> + oddiy sifat + <b>wie</b>: Lila mag sie <b>genauso gern wie</b> Rosa.<br>Ko'p uchraydigan xato: «besser <s>wie</s>» — to'g'risi <b>besser als</b>.",
        ru: 'Есть разница — сравнительная степень + <b>als</b>: Beige mag sie <b>lieber als</b> Lila.<br>Одинаково — <b>(genau)so</b> + обычная форма + <b>wie</b>: Lila mag sie <b>genauso gern wie</b> Rosa.<br>Частая ошибка: «besser <s>wie</s>» — правильно <b>besser als</b>.',
        en: 'Different — comparative + <b>als</b>: Beige mag sie <b>lieber als</b> Lila.<br>The same — <b>(genau)so</b> + base form + <b>wie</b>: Lila mag sie <b>genauso gern wie</b> Rosa.<br>Common mistake: "besser <s>wie</s>" — correct is <b>besser als</b>.'
      },
      ex: [
        ['Das Hemd gefällt ihr besser als die Hose.', "Ko'ylak unga shimdan ko'ra ko'proq yoqadi.", 'Рубашка ей нравится больше, чем брюки.', 'She likes the shirt better than the trousers.'],
        ['Mein Mantel ist so warm wie deine Jacke.', "Mening paltom sening kurtkangdek issiq.", 'Моё пальто такое же тёплое, как твоя куртка.', 'My coat is as warm as your jacket.']
      ]
    }
  ],
  mc: [
    ['Das Hemd gefällt mir ___ als die Hose.', ['besser', 'gut', 'am besten', 'guter'], 0],
    ['Lila mag sie genauso gern ___ Rosa.', ['wenn', 'wie', 'als', 'dann'], 1],
    ['Beige mag ich lieber ___ Lila.', ['als', 'wie', 'so', 'dann'], 0],
    ['Am ___ mögen Elena und Maike Golden.', ['liebste', 'liebsten', 'lieber', 'gernsten'], 1],
    ['Mein T-Shirt ist ___ als deins.', ['am ältesten', 'mehr alt', 'alter', 'älter'], 3],
    ['Welches Kleid findest du am ___?', ['schönsten', 'schöner', 'schönen', 'schönste'], 0],
    ['Berlin ist ___ als München.', ['größer', 'großer', 'mehr groß', 'am größten'], 0],
    ['Er trinkt ___ Kaffee als ich.', ['viel', 'mehrer', 'mehr', 'am meisten'], 2],
    ['Heute ist das Wetter genauso schlecht ___ gestern.', ['wie', 'als', 'dann', 'so'], 0],
    ['Von allen Kostümen ist Jasmins Mütze am ___.', ['lustigeren', 'lustiger', 'lustigsten', 'lustigste'], 2]
  ],
  fill: [
    ['Ich trinke ___ Tee als Kaffee. (gern)', 'lieber'],
    ['Dieser Hut ist ___ als der Hut da. (teuer)', 'teurer'],
    ['Am ___ gefällt mir der Mantel. (gut)', 'besten'],
    ['Meine Schwester ist ___ als ich. (jung)', 'jünger'],
    ['Die Jacke ist ___ als der Mantel. (kurz)', 'kürzer'],
    ['Wer ist am ___? (klug)', 'klügsten'],
    ['Der Rock ist genauso schön ___ das Kleid.', 'wie'],
    ['Im Winter ist es ___ als im Sommer. (kalt)', 'kälter']
  ]
},
{
  u: 23, name: 'Konjunktion denn · Wortbildung -los',
  points: [
    {
      t: { uz: "denn — chunki", ru: 'denn — потому что', en: 'denn — because' },
      x: {
        uz: "<b>denn</b> sababni bildiradi va ikki oddiy gapni bog'laydi. <b>denn</b> gapda «0-o'rin»da turadi, ya'ni undan keyin oddiy tartib: ega + fe'l.<br>Unser Ziel war Südtirol, <b>denn</b> dort <b>ist</b> es im März schon warm.<br><b>denn</b>dan oldin vergul qo'yiladi. <b>denn</b> bilan gap boshlanmaydi — javobda <b>Ja, denn …</b> deyish mumkin.",
        ru: '<b>denn</b> выражает причину и соединяет два обычных предложения. <b>denn</b> стоит на «нулевом месте», после него обычный порядок: подлежащее + глагол.<br>Unser Ziel war Südtirol, <b>denn</b> dort <b>ist</b> es im März schon warm.<br>Перед <b>denn</b> ставится запятая.',
        en: '<b>denn</b> gives a reason and links two main clauses. It sits in "position 0", so normal word order follows: subject + verb.<br>Unser Ziel war Südtirol, <b>denn</b> dort <b>ist</b> es im März schon warm.<br>Put a comma before <b>denn</b>.'
      },
      ex: [
        ['Es war perfekt, denn wir hatten ein Traumwetter.', "Hammasi a'lo edi, chunki havo ajoyib edi.", 'Всё было идеально, потому что погода была чудесной.', 'It was perfect because the weather was wonderful.'],
        ['Ich bleibe zu Hause, denn es regnet.', "Uyda qolaman, chunki yomg'ir yog'yapti.", 'Я остаюсь дома, потому что идёт дождь.', "I'm staying at home because it's raining."]
      ],
      tip: { uz: "Keyinchalik <b>weil</b>ni o'rganasiz — u fe'lni gap oxiriga yuboradi. <b>denn</b>da esa fe'l joyida qoladi: denn es <b>regnet</b>.", ru: 'Позже вы выучите <b>weil</b> — он отправляет глагол в конец. После <b>denn</b> глагол остаётся на месте: denn es <b>regnet</b>.', en: 'Later you will learn <b>weil</b>, which sends the verb to the end. After <b>denn</b> the verb stays put: denn es <b>regnet</b>.' }
    },
    {
      t: { uz: "Ot + -los = «...siz»", ru: 'Существительное + -los = «без ...»', en: 'Noun + -los = "without ..."' },
      x: {
        uz: "Otga <b>-los</b> qo'shilsa, «...siz» ma'noli sifat hosil bo'ladi: die Wolke<b>n</b> → wolken<b>los</b> (bulutsiz), die Farbe → farb<b>los</b> (rangsiz), die Arbeit → arbeits<b>los</b> (ishsiz).<br>Ob-havo: <b>Es regnet. Es schneit. Es ist sonnig / windig / bewölkt / neblig.</b> Harorat: <b>Es sind 25 Grad.</b> / <b>minus 2 Grad</b>.",
        ru: 'Суффикс <b>-los</b> образует прилагательное «без ...»: die Wolken → wolken<b>los</b> (безоблачный), die Farbe → farb<b>los</b> (бесцветный), die Arbeit → arbeits<b>los</b> (безработный).<br>Погода: <b>Es regnet. Es schneit. Es ist sonnig / windig / bewölkt / neblig.</b> Температура: <b>Es sind 25 Grad.</b>',
        en: '<b>-los</b> makes an adjective meaning "without": die Wolken → wolken<b>los</b> (cloudless), die Farbe → farb<b>los</b> (colourless), die Arbeit → arbeits<b>los</b> (unemployed).<br>Weather: <b>Es regnet. Es schneit. Es ist sonnig / windig / bewölkt / neblig.</b> Temperature: <b>Es sind 25 Grad.</b>'
      },
      ex: [
        ['Der Himmel war wolkenlos.', "Osmon bulutsiz edi.", 'Небо было безоблачным.', 'The sky was cloudless.'],
        ['Heute ist es kühl. Es sind nur acht Grad.', "Bugun salqin. Bor-yo'g'i sakkiz daraja.", 'Сегодня прохладно. Всего восемь градусов.', "It's cool today. Only eight degrees."]
      ]
    }
  ],
  mc: [
    ['Wir fahren ans Meer, ___ dort ist es warm.', ['aber', 'weil', 'denn', 'oder'], 2],
    ['Ich bleibe zu Hause, denn ___.', ['regnet es', 'es regnen', 'es regnet', 'regnet'], 2],
    ['Der Himmel ist ohne Wolken. Er ist ___.', ['wolkenlos', 'wolkig', 'bewölkt', 'unwolkig'], 0],
    ['Die Sonne ___.', ['ist sonnig', 'scheint', 'regnet', 'schneit'], 1],
    ['Es sind minus fünf ___.', ['Grad', 'Grade', 'Graden', 'Grads'], 0],
    ['Hattest du einen schönen Urlaub? – Ja, ___ das Wetter war super.', ['denn', 'wenn', 'weil', 'dann'], 0],
    ['Er hat keine Arbeit. Er ist ___.', ['arbeitslos', 'arbeitsfrei', 'ohnearbeit', 'unarbeitend'], 0],
    ['Heute ist es sehr ___: 35 Grad!', ['kalt', 'neblig', 'heiß', 'kühl'], 2],
    ['Man sieht nichts. Es ist sehr ___.', ['neblig', 'wolkenlos', 'warm', 'sonnig'], 0],
    ['Im Winter ist es in Südtirol nicht so warm ___ im Sommer.', ['als', 'denn', 'wie', 'dann'], 2]
  ],
  fill: [
    ['Ich trinke heißen Tee, ___ ich bin krank.', 'denn'],
    ['ohne Farbe = ___', 'farblos'],
    ['ohne Wolken = ___', 'wolkenlos'],
    ['Nimm einen Regenschirm mit! Es ___. (regnen)', 'regnet'],
    ['In den Bergen ___ es im Winter oft. (schneien)', 'schneit'],
    ['Es gibt viel Wind. Es ist ___.', 'windig'],
    ['Die Sonne scheint. Es ist ___.', 'sonnig'],
    ['Wir bleiben im Hotel, denn heute ___ es ein Gewitter. (geben)', 'gibt']
  ]
},
{
  u: 24, name: 'Konjunktiv II: würde · Ordinalzahlen (Datum)',
  points: [
    {
      t: { uz: "würde + infinitiv — orzu va xushmuomala taklif", ru: 'würde + инфинитив — мечты и вежливое предложение', en: 'würde + infinitive — wishes and polite offers' },
      x: {
        uz: "Orzu yoki istakni yumshoq aytish uchun: <b>würde</b> (2-o'rinda) + <b>infinitiv</b> (oxirida): Ich <b>würde</b> gern jeden Tag <b>feiern</b>. (Har kuni bayram qilishni xohlardim.)<br><b>am liebsten</b> — «eng ko'p xohlaganim»: Ich würde <b>am liebsten</b> nach Indien reisen.<br>Taklifda: Wir <b>würden</b> das gern mit dir feiern. Kommst du?",
        ru: 'Чтобы мягко выразить мечту или желание: <b>würde</b> (2-е место) + <b>инфинитив</b> (в конце): Ich <b>würde</b> gern jeden Tag <b>feiern</b>.<br><b>am liebsten</b> — «больше всего хотел бы»: Ich würde <b>am liebsten</b> nach Indien reisen.<br>В приглашении: Wir <b>würden</b> das gern mit dir feiern. Kommst du?',
        en: 'To express a wish softly: <b>würde</b> (position 2) + <b>infinitive</b> (end): Ich <b>würde</b> gern jeden Tag <b>feiern</b>.<br><b>am liebsten</b> — "most of all I would …": Ich würde <b>am liebsten</b> nach Indien reisen.<br>In invitations: Wir <b>würden</b> das gern mit dir feiern. Kommst du?'
      },
      tbl: { h: ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'], r: [['<b>würde</b>', '<b>würdest</b>', '<b>würde</b>', 'würden', 'würdet', 'würden']] },
      ex: [
        ['Ich würde gern jeden Morgen spät aufstehen.', "Har kuni ertalab kech turishni xohlardim.", 'Я бы хотел каждое утро вставать поздно.', 'I would like to get up late every morning.'],
        ['Was würdest du am liebsten machen?', "Eng ko'p nima qilishni xohlarding?", 'Что бы ты больше всего хотел сделать?', 'What would you most like to do?']
      ],
      tip: { uz: "<b>würde</b> (umlaut bilan) — «...gan bo'lardim». <b>wurde</b> (umlautsiz) — butunlay boshqa so'z (o'tgan zamon). Nuqtalarni unutmang!", ru: '<b>würde</b> (с умлаутом) — «бы»; <b>wurde</b> (без умлаута) — другое слово (прошедшее время).', en: '<b>würde</b> (with umlaut) = "would"; <b>wurde</b> (no umlaut) is a different word (past tense).' }
    },
    {
      t: { uz: "Tartib sonlar va sana", ru: 'Порядковые числительные и дата', en: 'Ordinal numbers and dates' },
      x: {
        uz: "<b>1–19</b>: son + <b>-te</b>: zwei<b>te</b>, vier<b>te</b>, zehn<b>te</b>. Noto'g'rilari: <b>erste</b>, <b>dritte</b>, <b>siebte</b>, <b>achte</b>.<br><b>20 dan</b>: son + <b>-ste</b>: zwanzig<b>ste</b>, einunddreißig<b>ste</b>.<br><b>Heute ist der …</b> → <b>-te / -ste</b>: Heute ist der acht<b>e</b> Januar.<br><b>Am …</b> (qachon?) → <b>-ten / -sten</b>: <b>Am</b> acht<b>en</b> Januar. Vom acht<b>en</b> bis zum achtzehn<b>ten</b> Januar.<br>Yozuvda son nuqta bilan: <b>der 8. Januar</b>.",
        ru: '<b>1–19</b>: число + <b>-te</b>: zwei<b>te</b>, vier<b>te</b>. Неправильные: <b>erste</b>, <b>dritte</b>, <b>siebte</b>, <b>achte</b>.<br><b>С 20</b>: число + <b>-ste</b>: zwanzig<b>ste</b>.<br><b>Heute ist der …</b> → <b>-te / -ste</b>: Heute ist der acht<b>e</b> Januar.<br><b>Am …</b> (когда?) → <b>-ten / -sten</b>: <b>Am</b> acht<b>en</b> Januar. Vom acht<b>en</b> bis zum achtzehn<b>ten</b>.<br>На письме — с точкой: <b>der 8. Januar</b>.',
        en: '<b>1–19</b>: number + <b>-te</b>: zwei<b>te</b>, vier<b>te</b>. Irregular: <b>erste</b>, <b>dritte</b>, <b>siebte</b>, <b>achte</b>.<br><b>From 20</b>: number + <b>-ste</b>: zwanzig<b>ste</b>.<br><b>Heute ist der …</b> → <b>-te / -ste</b>: Heute ist der acht<b>e</b> Januar.<br><b>Am …</b> (when?) → <b>-ten / -sten</b>: <b>Am</b> acht<b>en</b> Januar. Vom acht<b>en</b> bis zum achtzehn<b>ten</b>.<br>Written with a full stop: <b>der 8. Januar</b>.'
      },
      tbl: { h: ['', 'Heute ist der …', 'am …'], r: [['1.', '<b>erste</b>', '<b>ersten</b>'], ['3.', '<b>dritte</b>', '<b>dritten</b>'], ['7.', '<b>siebte</b>', '<b>siebten</b>'], ['8.', '<b>achte</b>', '<b>achten</b>'], ['16.', 'sechzehn<b>te</b>', 'sechzehn<b>ten</b>'], ['20.', 'zwanzig<b>ste</b>', 'zwanzig<b>sten</b>'], ['31.', 'einunddreißig<b>ste</b>', 'einunddreißig<b>sten</b>']] },
      ex: [
        ['Die Party ist am sechzehnten Oktober.', "Ziyofat o'n oltinchi oktyabrda.", 'Вечеринка шестнадцатого октября.', 'The party is on the sixteenth of October.'],
        ['Heute ist der erste Mai.', "Bugun birinchi may.", 'Сегодня первое мая.', 'Today is the first of May.']
      ]
    }
  ],
  mc: [
    ['Ich ___ gern eine Weltreise machen.', ['würde', 'würdest', 'würden', 'wurde'], 0],
    ['Was ___ du am liebsten jeden Tag machen?', ['würdet', 'würde', 'würdest', 'wirst'], 2],
    ['Wir ___ das gern mit dir feiern.', ['würde', 'würdet', 'wurden', 'würden'], 3],
    ['Heute ist der ___ Mai. (1.)', ['einste', 'ersten', 'erste', 'erster'], 2],
    ['Die Party ist am ___ Oktober. (16.)', ['sechzehnen', 'sechzehnten', 'sechzehnte', 'sechzehnsten'], 1],
    ['Mein Geburtstag ist am ___ März. (3.)', ['dritte', 'dreiten', 'dritten', 'drittem'], 2],
    ['Weihnachten ist am ___ Dezember. (25.)', ['fünfundzwanzigste', 'fünfundzwanzigsten', 'fünfundzwanzigten', 'fünfundzwanzigen'], 1],
    ['Der Kurs geht vom ersten ___ zum zehnten Juli.', ['in', 'an', 'bis', 'nach'], 2],
    ['Am ___ würde ich jetzt schlafen.', ['gernsten', 'liebsten', 'besten', 'lieber'], 1],
    ['Du hast die Prüfung bestanden? Herzlichen ___!', ['Wunsch', 'Gratulieren', 'Glückwunsch', 'Glück'], 2]
  ],
  fill: [
    ['___ ihr gern ans Meer fahren? (würde)', 'Würdet'],
    ['Sie ___ gern Ärztin werden. (würde, sie = Sg.)', 'würde'],
    ['Heute ist der ___ Januar. (7.)', 'siebte'],
    ['Am ___ Juni habe ich Geburtstag. (8.)', 'achten'],
    ['Silvester ist am ___ Dezember. (31.)', 'einunddreißigsten'],
    ['Heute ist der ___ Februar. (20.)', 'zwanzigste'],
    ['Frohe ___! (25. Dezember)', 'Weihnachten'],
    ['Isabella hat die Prüfung ___. (bestehen, Perfekt)', 'bestanden']
  ]
}
];

// ---------- Qo'shimcha savollar banki (har darsda 20 ta tanlash + 20 ta to'ldirish) ----------
// Test har safar boshqa savollar beradi: 1–3-urinish — yangi to'plam, 4 — 80% yangi + 20% eski, 5+ — hammasi aralash (app.js: gRound).
// Yangi savollarni faqat massiv OXIRIGA qo'shing: natijalar id bilan (g<u>-m<k>, g<u>-f<k>) bog'langan.
(function () {
  const X = {"a1.1": {"1": {"mc": [["Ich ___ aus Usbekistan.",["komme","kommen","kommst","kommt"],0],["Wie ___ Sie? – Ich heiße Laura Weber.",["heißt","heißen","heiße","heiß"],1],["___ kommen Sie? – Aus Österreich.",["Wo","Wie","Wer","Woher"],3],["___ heißt du? – Ich heiße Ali.",["Was","Wie","Wo","Wer"],1],["Er ___ Lehrer.",["ist","sind","bist","bin"],0],["Wo ___ du? – In Samarkand.",["wohnen","wohne","wohnt","wohnst"],3],["Und ___? Woher kommst du?",["dein","dir","du","dich"],2],["Ich ___ Ben, und wer bist du?",["ist","heißt","bin","bist"],2],["Sie ___ Frau Schulz. (Sie = höflich)",["seid","ist","bist","sind"],3],["___ wohnt in Wien? – Herr Bauer.",["Woher","Wo","Wer","Wie"],2],["Das ___ Maria. Sie kommt aus Spanien.",["heißt","bist","ist","sind"],2],["Du ___ Peter, richtig?",["sind","bin","bist","ist"],2]],"fill": [["Sie ___ aus Polen. (kommen, höflich)","kommen"],["Er ___ in Köln. (wohnen)","wohnt"],["Du ___ aus Italien. (kommen)","kommst"],["Ich ___ in Buchara. (wohnen)","wohne"],["Wie ___ er? – Er heißt Max. (heißen)","heißt"],["Du ___ Studentin. (sein)","bist"],["Sie ___ Anna. (sein, sie = eine Frau)","ist"],["___ heißt du? – Lisa.","Wie"],["___ ist das? – Das ist Frau Klein.","Wer"],["___ kommt Tom? – Aus England.","Woher"],["Er ___ aus Deutschland. (kommen)","kommt"],["Ich ___ Sara. (heißen)","heiße"]]},"2": {"mc": [["Wir ___ aus Usbekistan.",["kommt","komme","kommen","kommst"],2],["Ihr ___ Deutsch.",["lernt","lernen","lerne","lernst"],0],["Sie (sie, Plural) ___ in Berlin.",["wohnen","wohnt","wohne","wohnst"],0],["Wir ___ verheiratet.",["seid","ist","bin","sind"],3],["Was ___ ihr von Beruf?",["sind","ist","bist","seid"],3],["Du ___ als Kellner.",["arbeitest","arbeitet","arbeitst","arbeiten"],0],["Er ist ___ Lehrer, er ist Arzt.",["nein","nicht","nichts","kein"],1],["Herr Novak ist Verkäufer. Frau Novak ist ___.",["Verkaufin","Verkäufer","Verkäuferinnen","Verkäuferin"],3],["Paul ist Student. Lisa ist ___.",["Studentinnen","Studenten","Student","Studentin"],3],["Habt ihr Kinder? – Ja, wir ___ zwei Kinder.",["habt","hat","hast","haben"],3],["Sie (Sie, höflich) ___ Ärztin, richtig?",["ist","seid","sind","bist"],2],["Wir wohnen ___ in Taschkent. Wir wohnen in Namangan.",["kein","nein","nicht","noch"],2]],"fill": [["Wir ___ in einem Hotel. (arbeiten)","arbeiten"],["Ihr ___ aus Kasachstan. (kommen)","kommt"],["Er ___ als Taxifahrer. (arbeiten)","arbeitet"],["Ihr ___ Lehrer. (sein)","seid"],["Sie (sie, Plural) ___ Kinder. (haben)","haben"],["___ ihr verheiratet? (sein)","Seid"],["Wir ___ nicht in Berlin. (wohnen)","wohnen"],["Herr Braun ist Lehrer. Frau Braun ist ___.","Lehrerin"],["Er kommt ___ aus Italien, er kommt aus Spanien.","nicht"],["Du ___ zwei Brüder. (haben)","hast"],["Ihr ___ eine Wohnung in Köln. (haben)","habt"],["Peter ist Koch, Maria ist ___.","Köchin"]]},"3": {"mc": [["___ ihr aus Russland? – Nein, aus Usbekistan.",["Komme","Kommen","Kommst","Kommt"],3],["Hast du keine Kinder? – ___, ich habe einen Sohn.",["Nicht","Ja","Doch","Nein"],2],["Hast du Kinder? – ___, ich habe keine Kinder.",["Nein","Kein","Ja","Doch"],0],["Sie ___ ein Buch. (sie = eine Frau, lesen)",["lese","lest","lesen","liest"],3],["Du ___ sehr gut Deutsch!",["sprechst","spricht","sprichst","sprechen"],2],["Er ___ Tom nicht.",["seht","sehen","siehst","sieht"],3],["Lisa, ist das ___ Vater?",["mein","deine","meine","dein"],3],["Das sind ___ Kinder: Tim und Lea.",["mein","meiner","meine","meinen"],2],["Wie heißt ___ Schwester, Max?",["deine","dein","Ihre","deinen"],0],["Herr Lang, ist das ___ Auto?",["deine","dein","Ihre","Ihr"],3],["Wohin ___ du im Sommer?",["fahren","fährt","fahrst","fährst"],3],["___ du Kaffee? – Nein, ich trinke Tee.",["Trinken","Trinkt","Trinke","Trinkst"],3]],"fill": [["Er ___ Englisch und Deutsch. (sprechen)","spricht"],["Du ___ viel. (lesen)","liest"],["Paul ___ gern Auto. (fahren)","fährt"],["___ du gern Filme? (sehen)","Siehst"],["Das ist ___ Bruder. (mein)","mein"],["Ist das ___ Tasche, Lisa? (dein)","deine"],["Frau Kim, sind das ___ Kinder? (Ihr)","Ihre"],["Wohnst du nicht in Berlin? – ___, ich wohne in Berlin.","Doch"],["Bist du Lehrer? – ___, ich bin Arzt.","Nein"],["Er ___ lange. (schlafen)","schläft"],["___ du heute? (arbeiten)","Arbeitest"],["Wie alt ist ___ Mutter, Ali? (dein)","deine"]]},"4": {"mc": [["___ Schrank ist zu groß.",["Die","Der","Das","Den"],1],["___ Regal ist praktisch.",["Den","Das","Der","Die"],1],["___ Kommode ist alt.",["Die","Den","Das","Der"],0],["___ Sessel (Plural) sind bequem.",["Die","Das","Der","Den"],0],["Die Lampe ist toll. Ist ___ teuer?",["es","sie","ihr","er"],1],["Der Teppich ist schön. Wie viel kostet ___?",["es","sie","er","ihn"],2],["Das Sofa ist neu. ___ ist sehr bequem.",["Das","Es","Sie","Er"],1],["Die Stühle kosten 40 Euro. ___ sind billig.",["Es","Er","Die","Sie"],3],["Wie findest du den Tisch? – ___ ist super!",["Den","Er","Es","Sie"],1],["Wie findest du das Bild? – ___ ist langweilig.",["Das","Sie","Es","Er"],2],["Wie findest du die Uhr? – ___ ist modern.",["Die","Sie","Es","Er"],1],["Welches Wort passt? ___ Bett",["den","der","die","das"],3]],"fill": [["___ Spiegel ist neu. (Artikel)","Der"],["___ Regal ist klein. (Artikel)","Das"],["___ Waschmaschine ist kaputt. (Artikel)","Die"],["___ Teppiche sind teuer. (Artikel, Plural)","Die"],["Der Tisch kostet 100 Euro. ___ ist teuer.","Er"],["Das Bild ist schön. ___ ist von Picasso.","Es"],["Die Lampe ist hässlich. ___ ist alt.","Sie"],["Die Betten sind bequem. ___ sind neu.","Sie"],["Wie findest du den Stuhl? – ___ ist praktisch.","Er"],["Wie findest du das Sofa? – ___ ist zu groß.","Es"],["___ Sofa ist bequem. (Artikel)","Das"],["___ Schreibtisch ist modern. (Artikel)","Der"]]},"5": {"mc": [["Das ist ___ Handy. (unbestimmter Artikel)",["einer","ein","eine","einen"],1],["Das ist ___ Kamera.",["eine","einem","ein","einen"],0],["Das ist ___ Schlüssel.",["ein","eine","einer","einen"],0],["Ist das ein Laptop? – Nein, das ist ___ Laptop. Das ist ein Tablet.",["kein","nicht","keinen","keine"],0],["Ist das eine Tasche? – Nein, das ist ___ Tasche.",["kein","keinen","keine","nicht"],2],["Sind das Bücher? – Nein, das sind ___ Bücher. Das sind Hefte.",["keinen","kein","nicht","keine"],3],["Das ist eine Uhr. ___ Uhr ist neu.",["Eine","Der","Das","Die"],3],["Das ist ein Auto. ___ Auto ist sehr schnell.",["Die","Das","Der","Ein"],1],["Das Handy ist ___ teuer. Es kostet nur 50 Euro.",["kein","keine","nein","nicht"],3],["Das ist kein Kuli. Das ist ___ Bleistift.",["kein","eine","einen","ein"],3],["Wie heißt das auf Deutsch? – Das ist ___ Brille.",["eine","ein","einen","der"],0],["Das ist ___ Foto, das ist eine Postkarte.",["kein","nicht","ein","keine"],0]],"fill": [["Das ist ___ Lampe. (unbestimmter Artikel)","eine"],["Das ist ___ Computer. (unbestimmter Artikel)","ein"],["Das ist ___ Buch. (unbestimmter Artikel)","ein"],["Ist das ein Handy? – Nein, das ist ___ Handy.","kein"],["Ist das eine Flasche? – Nein, das ist ___ Flasche.","keine"],["Das sind ___ Stifte, das sind Pinsel.","keine"],["Die Kamera ist ___ neu, sie ist alt.","nicht"],["Das ist eine Tasche. ___ Tasche ist schön. (bestimmter Artikel)","Die"],["Das ist ein Heft. ___ Heft ist blau. (bestimmter Artikel)","Das"],["Das ist ___ Zeitung. (unbestimmter Artikel)","eine"],["Das ist kein Tisch, das ist ___ Stuhl. (unbestimmter Artikel)","ein"],["Das ist ___ Kuli. (unbestimmter Artikel)","ein"]]},"6": {"mc": [["Ich brauche ___ Tisch. (der Tisch)",["einen","eine","ein","einem"],0],["Wir kaufen ___ Lampe.",["ein","einen","einer","eine"],3],["Ich esse ___ Apfel. (der Apfel)",["eine","ein","einem","einen"],3],["Ich sehe ___ Mann.",["dem","den","der","das"],1],["Er hat ___ Auto. (kein, das Auto)",["keine","kein","nicht","keinen"],1],["Sie hat ___ Bruder und eine Schwester.",["ein","einer","eine","einen"],3],["der Kuli → zwei ___",["Kuli","Kulin","Kulie","Kulis"],3],["die Tasche → drei ___",["Täsche","Taschens","Taschen","Tasche"],2],["der Apfel → vier ___",["Apfels","Äpfel","Äpfeln","Apfeln"],1],["das Kind → zwei ___",["Kinde","Kindern","Kinds","Kinder"],3],["Ich habe ___ Fragen. (Plural, kein)",["nicht","kein","keinen","keine"],3],["Wir besuchen ___ Oma. (die Oma)",["das","den","der","die"],3]],"fill": [["Ich suche ___ Schlüssel. (der)","den"],["Hast du ___ Stift? (ein)","einen"],["Wir haben ___ Drucker. (kein)","keinen"],["Er kauft ___ Tasche. (eine)","eine"],["Ich nehme ___ Brötchen. (das)","das"],["Sie sucht ___ Bildschirm. (der)","den"],["das Auto → zwei ___","Autos"],["der Tisch → drei ___","Tische"],["die Frau → zwei ___","Frauen"],["der Mann → drei ___","Männer"],["Ich brauche ___ Computer. Ich habe schon einen. (kein)","keinen"],["Siehst du ___ Hund? (der)","den"]]},"7": {"mc": [["___ ihr Deutsch sprechen?",["Kannst","Kann","Könnt","Können"],2],["Sie (sie, Plural) ___ sehr gut tanzen.",["kann","können","kannst","könnt"],1],["Er ___ nicht Auto fahren.",["kannst","könnt","können","kann"],3],["Ich kann leider nicht ___.",["kommt","komme","kommst","kommen"],3],["Kannst du mir ___?",["helfen","helfe","hilfst","hilft"],0],["Welcher Satz ist richtig?",["Wir heute können nicht schwimmen.","Wir können nicht schwimmen heute.","Wir können heute nicht schwimmen.","Wir können schwimmen nicht heute."],2],["Welcher Satz ist richtig?",["Kannst du gut kochen?","Kannst du kochen gut?","Du kannst gut kochen?","Kochen kannst du gut?"],0],["Du ___ super Gitarre spielen!",["kann","kannst","könnt","können"],1],["___ Sie mir das bitte erklären?",["Könnt","Kann","Können","Kannst"],2],["Ich kann gut ___, aber nicht singen.",["tanzen","getanzt","tanze","tanzt"],0],["Lisa kann sehr gut Englisch ___.",["sprichst","sprecht","spricht","sprechen"],3],["Wir können am Wochenende Fußball ___.",["spielen","gespielt","spielt","spiele"],0]],"fill": [["Ich ___ gut Ski fahren. (können)","kann"],["Du ___ sehr gut malen! (können)","kannst"],["___ Sie Russisch sprechen? (können)","Können"],["Er kann gut ___. (schwimmen)","schwimmen"],["Ihr ___ heute nicht kommen. (können)","könnt"],["Kannst du Klavier ___? (spielen)","spielen"],["Sie kann leider nicht ___. (kommen)","kommen"],["Ich ___ nicht kochen. (können)","kann"],["Wir können gut ___. (singen)","singen"],["___ du mir helfen? (können)","Kannst"],["Er ___ schon gut Deutsch. (können)","kann"],["Kann man hier ___? (parken)","parken"]]},"8": {"mc": [["Am Montag ___ ich ins Büro.",["gehe","ich gehe","gehst","geht"],0],["Welcher Satz ist richtig?",["Am Abend fern ich sehe.","Am Abend ich sehe fern.","Am Abend sehe ich fern.","Ich am Abend sehe fern."],2],["Welcher Satz ist richtig?",["Kommt morgen mein Bruder.","Morgen mein Bruder kommt.","Morgen kommt mein Bruder.","Mein Bruder morgen kommt."],2],["Wir treffen uns ___ Mittwoch.",["in","um","am","im"],2],["Der Unterricht beginnt ___ halb neun.",["um","am","an","im"],0],["___ Vormittag arbeite ich.",["Im","In","Um","Am"],3],["Es ist 8:15. Es ist ___ nach acht.",["Viertel","Hälfte","Uhr","halb"],0],["Es ist 8:45. Es ist Viertel ___ neun.",["um","halb","vor","nach"],2],["Es ist 6:30. Es ist halb ___.",["sechs","fünf","sieben","acht"],2],["Um 13 Uhr ___ wir zu Mittag.",["essen","wir essen","isst","esst"],0],["Heute ___ ich nicht.",["ich arbeite","arbeite","arbeitet","arbeiten"],1],["Wann stehst du auf? – ___ 7 Uhr.",["Im","Am","In","Um"],3]],"fill": [["___ Dienstag habe ich einen Termin.","Am"],["Das Konzert beginnt ___ 19 Uhr.","um"],["___ Nachmittag gehe ich spazieren.","Am"],["Am Abend ___ ich ein Buch. (lesen)","lese"],["Morgen ___ wir ins Kino. (gehen)","gehen"],["Um 6 Uhr ___ er auf. (stehen, aufstehen)","steht"],["Es ist 10:30. Es ist halb ___.","elf"],["Es ist 7:15. Es ist Viertel ___ sieben.","nach"],["Es ist 4:45. Es ist Viertel vor ___.","fünf"],["Wann beginnt der Film? – ___ acht Uhr.","Um"],["Heute Abend ___ du Zeit? (haben)","hast"],["Am Freitag ___ sie Sport. (machen, sie = Sg.)","macht"]]},"9": {"mc": [["___ du Fisch? – Nein, ich esse keinen Fisch.",["Mag","Mögt","Magst","Mögen"],2],["Ich ___ gern einen Kaffee.",["möchtest","mögen","mag","möchte"],3],["Was ___ Sie? – Einen Tee, bitte.",["möchten","möchte","möchtest","mögt"],0],["Er ___ keine Tomaten.",["mag","magst","möchtest","mögen"],0],["Wir ___ ein Eis, bitte.",["möchte","möchtet","möchten","mögt"],2],["___ ihr noch etwas trinken?",["Möchten","Mögt","Möchtet","Möchtest"],2],["die Wurst + das Brot = ___ Wurstbrot",["das","die","der","den"],0],["der Apfel + der Saft = ___ Apfelsaft",["das","der","die","den"],1],["das Huhn + die Suppe = ___ Hühnersuppe",["die","der","den","das"],0],["der Käse + der Kuchen = ___ Käsekuchen",["der","die","den","das"],0],["Was ist richtig? Ein Brot mit Käse ist ein ___.",["Brotkäse","Käsebrots","Käsebrot","Käse-Brot-Käse"],2],["Ich ___ Schokolade sehr gern.",["mag","mögen","möchte","mögt"],0]],"fill": [["___ du Äpfel? (mögen)","Magst"],["Wir ___ Kuchen sehr. (mögen)","mögen"],["___ Sie Milch im Kaffee? (möchte)","Möchten"],["Ich ___ keinen Fisch. (mögen)","mag"],["Du ___ ein Wasser? (möchte)","möchtest"],["Ihr ___ Pizza, oder? (mögen)","mögt"],["___ Gemüsesuppe (Artikel)","die"],["___ Kartoffelsalat (Artikel)","der"],["___ Schokoladeneis (Artikel)","das"],["der Fisch + das Brötchen → das ___","Fischbrötchen"],["der Apfel + der Kuchen → der ___","Apfelkuchen"],["Er ___ ein Stück Kuchen. (möchte)","möchte"]]},"10": {"mc": [["Ich ___ meine Freundin ___. (anrufen)",["anrufe …","ruf … an","rufe … an","rufe … auf"],2],["Wann ___ der Film ___? (anfangen)",["fängt … auf","anfängt …","fangt … an","fängt … an"],3],["Er ___ den Müll ___. (rausbringen)",["bringt … aus","bringt … raus","bringt … an","raus … bringt"],1],["Wir ___ heute ___. (aufräumen)",["räumen … auf","aufräumen …","räumen … aus","räumt … auf"],0],["Ich muss morgen früh ___.",["auf stehen","aufsteht","aufstehen","stehe auf"],2],["Kommst du heute Abend ___? (mitkommen)",["mit","zu","auf","an"],0],["Welches Verb ist trennbar?",["bezahlen","besuchen","verstehen","einkaufen"],3],["Welches Verb ist NICHT trennbar?",["aufhören","mitbringen","erzählen","anfangen"],2],["Wann ___ du heute Abend ___? (zurückkommen)",["kommst … an","kommst … zurück","zurückkommst …","kommt … zurück"],1],["Bitte ___ Sie hier ___! (aussteigen)",["aussteigen …","steigt … aus","steigen … aus","steigen … ein"],2],["Um wie viel Uhr ___ das Geschäft ___? (aufmachen)",["macht … auf","macht … zu","aufmacht …","machen … auf"],0],["Ich ___ einen Kuchen ___. (mitbringen)",["bringen … mit","bringe … mit","mitbringe …","bringe … an"],1]],"fill": [["Der Film ___ um 20 Uhr an. (anfangen)","fängt"],["Ich räume mein Zimmer ___. (aufräumen)","auf"],["Wir ___ heute Abend fern. (fernsehen)","sehen"],["Er steht immer um 6 Uhr ___. (aufstehen)","auf"],["___ du mich morgen an? (anrufen)","Rufst"],["Ich bringe einen Salat ___. (mitbringen)","mit"],["Der Zug kommt um 9 Uhr ___. (ankommen)","an"],["Sie ___ im Supermarkt ein. (einkaufen, sie = Sg.)","kauft"],["Wann macht die Bank ___? (aufmachen)","auf"],["Ich möchte heute Abend ___. (fernsehen)","fernsehen"],["Kommst du ___? (mitkommen)","mit"],["Steigen Sie bitte hier ___! (einsteigen)","ein"]]},"11": {"mc": [["Ich habe gestern Fußball ___.",["gespielen","gespielt","spielt","spielte"],1],["Was hast du am Wochenende ___?",["machen","gemachen","macht","gemacht"],3],["Er hat einen Brief ___.",["geschreibt","geschrieben","schreibt","geschriebt"],1],["Wir ___ viel gelacht.",["habt","hat","haben","sind"],2],["Hast du das Buch schon ___?",["geliest","lesen","gelesen","gelest"],2],["Sie hat mich gestern ___. (anrufen)",["geanrufen","anrufen","angeruft","angerufen"],3],["Ich habe dich nicht ___. (verstehen)",["versteht","verstanden","verstehen","geverstanden"],1],["Habt ihr schon ___? (frühstücken)",["frühgestückt","gefrühstückt","frühstückt","gefrühstücken"],1],["Ich habe ___ 9 ___ 17 Uhr gearbeitet.",["ab … bis","von … zu","von … bis","um … bis"],2],["___ morgen habe ich Urlaub.",["Ab","Um","Von","Am"],0],["Er hat zwei Stunden ___. (warten)",["gewartet","gewart","gewarten","warten"],0],["Wir haben ein Taxi ___. (nehmen)",["nehmen","genimmt","genommen","genehmt"],2]],"fill": [["Ich habe Musik ___. (hören)","gehört"],["Er hat ein Buch ___. (lesen)","gelesen"],["Wir haben Pizza ___. (essen)","gegessen"],["Hast du schon ___? (einkaufen)","eingekauft"],["Sie hat lange ___. (schlafen)","geschlafen"],["Ihr habt mich ___. (anrufen)","angerufen"],["Ich habe meinen Schlüssel ___. (suchen)","gesucht"],["___ du gestern gearbeitet? (haben)","Hast"],["Der Supermarkt ist von 8 ___ 20 Uhr geöffnet.","bis"],["Er hat mit seiner Mutter ___. (telefonieren)","telefoniert"],["Wir haben einen Film ___. (sehen)","gesehen"],["Ich habe eine E-Mail ___. (schreiben)","geschrieben"]]},"12": {"mc": [["Wir ___ ins Kino gegangen.",["sind","seid","haben","ist"],0],["Er ist mit dem Zug ___. (fahren)",["fahrt","gefährt","gefahren","fahren"],2],["Ich bin zu Hause ___. (bleiben)",["geblieben sein","gebleibt","bleibt","geblieben"],3],["Gestern Abend ___ ich ausgegangen.",["bin","ist","hat","habe"],0],["Sie ist um 22 Uhr nach Hause ___. (kommen)",["gekommt","gekamen","kommt","gekommen"],3],["Was ___ passiert? – Ich bin hingefallen.",["bist","habe","ist","hat"],2],["Ich bin gestern früh ___. (aufstehen)",["geaufstanden","aufgestanden","aufstanden","aufgesteht"],1],["Wir haben gegessen und ___ dann spazieren gegangen.",["hat","haben","sind","ist"],2],["___ Juli fahren wir ans Meer.",["Um","In","Am","Im"],3],["___ Frühling blühen die Blumen.",["Am","Ab","Um","Im"],3],["Ich habe ___ August Geburtstag.",["um","im","am","ab"],1],["Seid ihr nach Italien ___? (fliegen)",["fliegt","geflogen","gefliegt","gefliegen"],1]],"fill": [["Ich ___ nach Berlin geflogen. (sein)","bin"],["Er ___ ein Taxi genommen. (haben)","hat"],["Wir sind spät ___. (aufstehen)","aufgestanden"],["Sie ist nach Hause ___. (gehen)","gegangen"],["Ihr ___ zu spät gekommen. (sein)","seid"],["Ich bin im Park ___. (laufen)","gelaufen"],["Wo bist du ___? (sein)","gewesen"],["Was ist ___? (passieren)","passiert"],["Er ist nach Hamburg ___. (fahren)","gefahren"],["___ Herbst regnet es oft.","Im"],["Mein Bruder hat ___ Mai Geburtstag.","im"],["Wann ___ du angekommen? (sein)","bist"]]}},"a1.2": {"13": {"mc": [["Die Apotheke ist neben ___ Supermarkt.",["der","dem","das","den"],1],["Das Kino ist zwischen ___ Bank und dem Café.",["der","den","die","dem"],0],["Ich warte ___ Bahnhof auf dich.",["ans","an","am","im"],2],["Das Bild hängt ___ der Wand.",["über","an","auf","in"],1],["Das Buch liegt ___ dem Tisch.",["zwischen","auf","über","an"],1],["Der Hund schläft ___ dem Sofa. (darunter)",["auf","an","über","unter"],3],["Wir treffen uns vor ___ Kino.",["den","der","das","dem"],3],["Die Kinder spielen hinter ___ Haus.",["dem","das","der","den"],0],["Sie biegen an der zweiten Ampel ___ ab.",["zu","gerade","nach","links"],3],["Wie komme ich ___ Bahnhof? – Fahren Sie geradeaus.",["zur","zu der","zum","im"],2]],"fill": [["Das Café ist neben ___ Bibliothek. (die)","der"],["Ich stehe vor ___ Hotel. (das)","dem"],["Die Post ist zwischen ___ Bank und dem Kino. (die)","der"],["Das Auto steht hinter ___ Garage. (die)","der"],["Die Lampe hängt über ___ Tisch. (der)","dem"],["Die Katze liegt unter ___ Betten. (die, Pl.)","den"],["Wir wohnen ___ Stadtzentrum. (in + dem)","im"],["Er wartet ___ Ampel. (an + der)","an der"],["Der Park ist neben ___ Schule. (eine)","einer"],["Sie fahren immer ___. (= nicht links, nicht rechts)","geradeaus"],["Biegen Sie hier nach ___ ab! (≠ links)","rechts"],["Wo ist die Bank? – Sie ist ___ der Post und dem Rathaus.","zwischen"]]},"14": {"mc": [["Das ist Peter. Wie findest du ___ Wohnung?",["ihre","seinen","seine","sein"],2],["Das ist Frau Lang. ___ Balkon ist sehr groß.",["Ihr","Ihre","Ihren","Sein"],0],["Max zeigt mir ___ Garten.",["seine","sein","seinen","ihren"],2],["Anna sucht ___ Schlüssel. (der Schlüssel)",["ihr","ihren","seinen","ihre"],1],["Herr und Frau Kim verkaufen ___ Haus.",["ihre","sein","ihr","ihren"],2],["Das Baby schläft in ___ Bett. (das Baby = es)",["seine","ihrem","sein","seinem"],3],["___ Garten ist sehr schön. (der Garten von Otto)",["Des Otto","Ottos","Otto's","Ottos'"],1],["Paul wohnt mit ___ Eltern zusammen.",["seine","ihren","seinen","sein"],2],["Lisa ruft ___ Vermieter an.",["seinen","ihre","ihr","ihren"],3],["Wie heißt ___ Hund? (der Hund von Tom)",["seinen","seine","ihr","sein"],3]],"fill": [["Das ist Tom. ___ Zimmer ist klein.","Sein"],["Das ist Lisa. ___ Küche ist modern.","Ihre"],["Peter sucht ___ Brille. (sein)","seine"],["Frau Weber liebt ___ Garten. (ihr)","ihren"],["Herr Klein vermietet ___ Wohnung. (sein)","seine"],["Maria besucht ___ Nachbarn. (ihr, Pl.)","ihre"],["Das Kind spielt mit ___ Ball. (sein, der Ball)","seinem"],["die Wohnung von Lena = ___ Wohnung","Lenas"],["das Auto von Paul = ___ Auto","Pauls"],["Mein Bruder und ___ Frau wohnen in Bonn. (sein)","seine"],["Sara und ___ Mann haben ein Haus. (ihr)","ihr"],["Wo ist Ali? ___ Tasche ist noch hier. (sein)","Seine"]]},"15": {"mc": [["Der Kuchen schmeckt ___ sehr gut. (ich)",["mich","ich","mein","mir"],3],["Gehört das Handy ___, Herr Braun?",["Ihnen","Sie","ihnen","Ihr"],0],["Wie gefällt ___ das Hotel? (ihr = ihr alle)",["ihnen","ihr","uns","euch"],3],["Ich helfe ___ gern, Mama.",["dein","du","dir","dich"],2],["Die Jacke gehört ___ Bruder.",["mein","meinem","meinen","meiner"],1],["Das Kleid gefällt ___ Schwester.",["meine","meinen","meiner","meinem"],2],["Wir danken ___ Lehrerin.",["den","die","dem","der"],3],["Was fehlt ___? – Ich habe Kopfschmerzen. (du)",["dich","du","dir","dein"],2],["Die Bilder gefallen ___ nicht. (wir)",["euch","unser","uns","wir"],2],["Kannst du ___ bitte helfen? Er sucht den Bahnhof.",["ihn","ihm","sein","er"],1]],"fill": [["Gefällt ___ die Musik? (du)","dir"],["Das Haus gehört ___. (wir)","uns"],["Ich danke ___ sehr, Frau Kurz. (Sie)","Ihnen"],["Kannst du ___ helfen? Sie hat viel Arbeit. (sie, Sg.)","ihr"],["Die Kinder spielen. Der Ball gehört ___. (sie, Pl.)","ihnen"],["Wie geht es ___? (er)","ihm"],["Die Schuhe ___ mir gut. (gefallen)","gefallen"],["Das Fahrrad ___ meinem Vater. (gehören)","gehört"],["Ich ___ dir für deine Hilfe. (danken)","danke"],["Der Salat ___ uns sehr gut. (schmecken)","schmeckt"],["Hilf bitte ___ Oma! (die)","der"],["Wem gehört der Schlüssel? – Er gehört ___. (ich)","mir"]]},"16": {"mc": [["Der Arzt kommt ___ zwei Stunden.",["nach","für","in","vor"],2],["Ich war ___ drei Tagen beim Arzt.",["nach","vor","für","in"],1],["Wir fahren für ___ Woche nach Rom.",["ein","einen","eine","einer"],2],["Nach ___ Arbeit gehe ich einkaufen.",["die","den","dem","der"],3],["Vor ___ Frühstück trinke ich Wasser.",["den","der","dem","das"],2],["Ich komme ___ zehn Minuten! Warte bitte.",["für","in","vor","nach"],1],["Er bleibt ___ ein Jahr in Deutschland. (Dauer)",["nach","in","für","vor"],2],["Treffen wir uns nach ___ Kurs? (der Kurs)",["den","dem","das","der"],1],["Können wir den Termin auf Freitag ___?",["vereinbaren","passen","verschieben","absagen"],2],["Passt es Ihnen am Montag? – Ja, Montag ___ mir gut.",["passt","passe","gepasst","passen"],0]],"fill": [["Ich habe ___ einer Stunde gegessen. (vor / in)","vor"],["Der Zug fährt ___ fünf Minuten ab. (Zukunft)","in"],["Er macht ___ zwei Wochen Urlaub. (Dauer)","für"],["Nach ___ Film gehen wir essen. (der)","dem"],["Vor ___ Termin bin ich nervös. (der)","dem"],["Wir sehen uns in ___ Woche. (eine)","einer"],["Sie fliegt für ___ Monat nach Japan. (ein)","einen"],["Vor ___ Jahr habe ich Deutsch gelernt. (ein)","einem"],["Ich muss den Termin leider ___. (= nicht kommen können)","absagen"],["Können wir einen Termin ___? (= einen Termin machen)","vereinbaren"],["Nach ___ Pause arbeiten wir weiter. (die)","der"],["Ich komme ___ einer halben Stunde. (Zukunft)","in"]]},"17": {"mc": [["Ich ___ im Sommer nach Italien fahren.",["willt","wollen","will","wollst"],2],["Was ___ ihr am Wochenende machen?",["willst","wollt","wollen","will"],1],["Mein Sohn ___ Pilot werden.",["wollen","willst","will","wollt"],2],["Wir ___ am Abend ins Kino gehen.",["will","wollen","willst","wollt"],1],["Du ___ bestimmt eine gute Ärztin!",["werdet","wird","wirst","werdest"],2],["Sie geht ohne ___ Mann ins Kino. (der Mann)",["ihr","ihren","ihrem","ihre"],1],["Er spielt mit ___ Kindern. (seine, Pl.)",["seine","seinem","sein","seinen"],3],["Ich trinke Tee ohne ___.",["der Milch","Milchs","Milch","einer Milch"],2],["Er fährt mit ___ Fahrrad zur Arbeit. (das Fahrrad)",["das","der","den","dem"],3],["Sie ___ unbedingt den Führerschein machen.",["wollt","wollen","will","willst"],2]],"fill": [["Ich ___ eine Weltreise machen. (wollen)","will"],["Was ___ du später werden? (wollen)","willst"],["Wir ___ ein Haus kaufen. (wollen)","wollen"],["Er ___ Arzt. (werden)","wird"],["Ich ___ bald 30. (werden)","werde"],["Sie fährt mit ___ Auto. (ihr, das Auto)","ihrem"],["Ich gehe nie ohne ___ Handy aus dem Haus. (mein, das Handy)","mein"],["Kommst du mit ___ Schwester? (dein)","deiner"],["Wir fahren ohne ___ Kinder in den Urlaub. (unsere)","unsere"],["___ ihr mitkommen? (wollen)","Wollt"],["Mein Bruder ___ Musiker werden. (wollen)","will"],["Wir telefonieren mit ___ Eltern. (unsere)","unseren"]]},"18": {"mc": [["___ Sie bitte langsam!",["Sprich","Sprichst","Sprecht","Sprechen"],3],["___ Sie mich bitte morgen an!",["Ruft","Anrufen","Ruf","Rufen"],3],["___ Sie bitte geduldig!",["Seid","Sein","Sind","Seien"],3],["Die Ärztin sagt, wir ___ viel schlafen.",["sollt","soll","sollen","sollst"],2],["___ ich das Fenster aufmachen?",["Sollen","Sollt","Soll","Sollst"],2],["Ihr ___ nicht so viel Kaffee trinken, sagt der Arzt.",["sollst","soll","sollen","sollt"],3],["Meine Augen ___ weh.",["tust","tut","tue","tun"],3],["Mein Rücken ___ weh.",["tun","tue","tut","tust"],2],["Nehmen Sie diese Tabletten ___ dem Essen. (= danach)",["für","vor","nach","in"],2],["Ich habe Fieber. – Dann ___ Sie im Bett!",["bleiben","bleib","bleibt","bleibst"],0]],"fill": [["___ Sie diese Salbe! (nehmen)","Nehmen"],["___ Sie viel Wasser! (trinken)","Trinken"],["Rufen Sie den Arzt ___! (anrufen)","an"],["___ Sie nicht so traurig! (sein)","Seien"],["Der Arzt sagt, ich ___ nicht rauchen. (sollen)","soll"],["Du ___ zum Zahnarzt gehen. (sollen)","sollst"],["Was ___ wir mitbringen? (sollen)","sollen"],["Meine Ohren ___ weh. (tun)","tun"],["Mein Hals ___ weh. (tun)","tut"],["Ich habe Schmerzen im Bauch. = Ich habe ___.","Bauchschmerzen"],["Gehen Sie in die ___ und kaufen Sie Tabletten. (dort gibt es Medikamente)","Apotheke"],["Sie ___ heute nicht arbeiten, sagt die Ärztin. (sollen, Sie = höflich)","sollen"]]},"19": {"mc": [["Wo ___ du am Wochenende?",["wart","war","warst","bist gewesen"],2],["Ich ___ gestern keine Zeit.",["hatte","hat","hattest","hatten"],0],["Früher ___ wir einen Hund.",["hatten","haben","hattet","hatte"],0],["Ihr ___ gestern nicht da.",["seid","wart","waren","warst"],1],["Als Kind ___ er sehr klein.",["hatte","war","warst","ist"],1],["Hast du das Paket ___? (bekommen)",["gebekommen","bekommen","bekommt","bekamt"],1],["Ich habe meinen Schlüssel ___. (vergessen)",["vergesst","gevergessen","vergessen","vergaß"],2],["Wir haben die Wohnung ___. (bezahlen)",["bezahlen","bezahlt","gebezahlt","gezahlt"],1],["Das Zimmer ist nicht ordentlich, es ist ___.",["ordentlos","unordentlich","inordentlich","nichtordentlich"],1],["Er ist nicht sympathisch, er ist ___.",["unsympathisch","nichtsympathisch","sympathielos","ansympathisch"],0]],"fill": [["Ich ___ letztes Jahr in Berlin. (sein)","war"],["Er ___ früher blonde Haare. (haben)","hatte"],["___ ihr gestern zu Hause? (sein)","Wart"],["Wir ___ keinen Hunger. (haben, Präteritum)","hatten"],["Sie (sie, Pl.) ___ sehr müde. (sein, Präteritum)","waren"],["Ich habe dich sofort ___. (erkennen)","erkannt"],["Er hat sein Handy ___. (vergessen)","vergessen"],["Die Party hat mir gut ___. (gefallen)","gefallen"],["Wir haben eine Wohnung ___. (bekommen)","bekommen"],["Entschuldigung, ich habe Sie nicht ___. (verstehen)","verstanden"],["Sie ist nicht freundlich, sie ist ___.","unfreundlich"],["Der Film war nicht interessant, er war ___.","uninteressant"]]},"20": {"mc": [["___ bitte das Fenster auf! (du, machen)",["Machen","Mach","Macht","Machst"],1],["___ bitte nicht so laut! (du, sein)",["Sein","Seid","Sei","Bist"],2],["___ mir bitte die Zeitung! (du, geben)",["Gibst","Gib","Gebt","Geb"],1],["___ den Tisch, Kinder! (ihr, decken)",["Decken","Deckt","Deck","Deckst"],1],["___ das Buch! Es ist toll. (du, lesen)",["Les","Liest","Lest","Lies"],3],["Der Pullover ist schmutzig. Wasch ___ bitte!",["ihn","sie","er","es"],0],["Die Hose ist schön. Ich kaufe ___.",["es","ihn","sie","ihr"],2],["Wo bist du? Ich sehe ___ nicht.",["dir","du","dein","dich"],3],["Kinder, ich rufe ___ später an.",["dich","euch","ihr","uns"],1],["Unser Opa besucht ___ am Sonntag.",["uns","ihr","wir","unser"],0]],"fill": [["___ dein Zimmer auf! (du, aufräumen)","Räum|Räume"],["___ nicht so viel! (du, essen)","Iss"],["___ den Müll raus! (ihr, rausbringen)","Bringt"],["___ doch mal Pause! (du, machen)","Mach|Mache"],["___ mich bitte morgen an! (du, anrufen)","Ruf|Rufe"],["Das Auto ist schmutzig. Wasch ___ bitte! (das Auto)","es"],["Der Boden ist nass. Wisch ___ bitte! (der Boden)","ihn"],["Die Blumen sind schön. Ich kaufe ___. (die Blumen)","sie"],["Hörst du ___? (ich)","mich"],["Wir lieben ___, Oma! (du)","dich"],["Besucht ihr ___ morgen? (wir)","uns"],["Herr Bauer, ich verstehe ___ nicht. (Sie)","Sie"]]},"21": {"mc": [["Hier ___ man nicht schnell fahren.",["darf","darfst","dürfen","muss"],0],["Wir ___ morgen früh aufstehen. Der Zug fährt um 6 Uhr.",["dürfen","müsst","müssen","muss"],2],["___ wir hier grillen? – Ja, hier ist Grillen erlaubt.",["Dürft","Dürfen","Darf","Müsst"],1],["Du ___ nicht so laut sein. Das Baby schläft!",["darfst","musst","dürft","darf"],0],["Am Samstag ___ ich nicht arbeiten. Ich habe frei.",["kann","muss","will","darf"],1],["Im Kino ___ man das Handy ausmachen.",["darf","muss","kann","will"],1],["Ihr ___ hier nicht rauchen.",["darfst","dürft","darf","dürfen"],1],["Er ___ jeden Tag Medikamente nehmen.",["müsst","müssen","musst","muss"],3],["Darf ich hier ___? – Nein, Parken ist verboten.",["geparkt","parke","parkt","parken"],3],["Kinder unter 12 Jahren ___ hier nicht alleine baden.",["darf","dürft","dürfen","darfst"],2]],"fill": [["Hier ___ man nicht telefonieren. (dürfen)","darf"],["Ich ___ heute lange arbeiten. (müssen)","muss"],["___ du am Wochenende arbeiten? (müssen)","Musst"],["Ihr ___ im Park nicht Fahrrad fahren. (dürfen)","dürft"],["Wir ___ leise sein. (müssen)","müssen"],["___ ich Sie etwas fragen? (dürfen)","Darf"],["Sie ___ nicht so schnell fahren! (dürfen, Sie = höflich)","dürfen"],["Er ___ einen Helm tragen. (müssen)","muss"],["Hunde ___ hier nicht baden. (dürfen)","dürfen"],["Man muss bei Rot stehen ___.","bleiben"],["Das ist ___! Man darf hier nicht schwimmen.","verboten"],["Du ___ morgen nicht kommen, es gibt keinen Kurs. (müssen)","musst"]]},"22": {"mc": [["Mein Bruder ist ___ als ich.",["großer","am größten","groß","größer"],3],["Welche Jacke gefällt dir ___? Die rote oder die blaue?",["mehr gut","besser","am gut","gut"],1],["Im Sommer ist es ___ als im Frühling.",["wärm","warmer","wärmer","mehr warm"],2],["Das ist am ___! (teuer)",["teuersten","teuersten sein","teuerste","teuerersten"],0],["Ich trinke ___ Saft als Wasser. (gern)",["am liebsten","mehr gern","gerner","lieber"],3],["Mein Mantel ist genauso warm ___ deine Jacke.",["wie","so","als","dann"],0],["Mein Kleid ist schöner ___ dein Kleid.",["wie","denn","als","so"],2],["Welcher Rock ist am ___? (kurz)",["kürzeren","kürzsten","kurzsten","kürzesten"],3],["Wer kann am ___ laufen? (schnell)",["schnelleren","schneller","schnellste","schnellsten"],3],["Ich habe ___ Hemden als du. (viel)",["mehrere","meiste","vieler","mehr"],3]],"fill": [["Die Hose ist ___ als die Jeans. (billig)","billiger"],["Mein Opa ist ___ als meine Oma. (alt)","älter"],["Der Hut ist am ___. (schön)","schönsten"],["Ich esse am ___ Pizza. (gern)","liebsten"],["Das Wetter ist heute ___ als gestern. (gut)","besser"],["Berlin ist ___ als Bonn. (groß)","größer"],["Der Pullover ist so teuer ___ die Jacke.","wie"],["Tee mag ich lieber ___ Kaffee.","als"],["Wer trinkt am ___ Kaffee? (viel)","meisten"],["Dein Zimmer ist ___ als meins. (klein)","kleiner"],["Im Winter sind die Tage ___. (kurz, Komparativ)","kürzer"],["Ich finde Rot ___ als Grün. (schön)","schöner"]]},"23": {"mc": [["Ich nehme einen Regenschirm mit, denn es ___.",["ist Regen","regnet","regnen","geregnet"],1],["Wir gehen nicht schwimmen, ___ das Wasser ist zu kalt.",["weil","aber","denn","dann"],2],["Er trägt eine Mütze, denn ___ ist kalt.",["es","er","sie","das Wetter es"],0],["Heute ist der Himmel grau. Es ist ___.",["wolkenlos","sonnig","bewölkt","heiß"],2],["Im Sommer ist es oft ___: 30 Grad!",["kalt","neblig","kühl","heiß"],3],["Im Januar ___ es oft in den Bergen.",["schneit","scheint","windig","sonnig"],0],["Es gibt viel Wind. Es ist sehr ___.",["windig","sonnig","warm","neblig"],0],["ohne Arbeit = ___",["arbeitslos","unarbeit","arbeitsfrei","arbeitlos"],0],["ohne Kinder = ___",["kinderlos","unkinder","kindlos","kinderfrei"],0],["Wie ist das Wetter in Berlin? – Es ___ 15 Grad.",["seid","ist","gibt","sind"],3]],"fill": [["Ich bleibe zu Hause, ___ es regnet.","denn"],["Wir fahren in die Berge, denn dort ___ es viel Schnee. (geben)","gibt"],["Die Sonne ___ den ganzen Tag. (scheinen)","scheint"],["Es ___ seit Stunden. (regnen)","regnet"],["ohne Arbeit = ___","arbeitslos"],["ohne Ende = ___","endlos"],["Man sieht nicht viel. Es ist ___. (Nebel)","neblig"],["Es gibt viele Wolken. Es ist ___.","bewölkt"],["Heute ist es sehr ___: 2 Grad! (≠ warm)","kalt"],["Wir bleiben im Haus, denn es gibt ein ___. (Blitz und Donner)","Gewitter"],["Hamburg liegt im ___ von Deutschland. (≠ Süden)","Norden"],["Es schneit, denn es ist ___ (Jahreszeit).","Winter"]]},"24": {"mc": [["Ich ___ gern am Meer wohnen.",["wurde","würde","würdest","würden"],1],["___ ihr gern nach Paris fahren?",["Würdet","Würde","Würdest","Würden"],0],["Sie ___ am liebsten den ganzen Tag schlafen.",["würde","würden","würdet","würdest"],0],["Heute ist der ___ Juni. (2.)",["zweite","zweiter","zweitste","zweiten"],0],["Am ___ April habe ich Geburtstag. (7.)",["siebten","siebenten","siebte","siebtsten"],0],["Heute ist der ___ November. (21.)",["einundzwanzigte","einundzwanzigste","einszwanzigste","einundzwanzigsten"],1],["Der Kurs beginnt am ___ März. (1.)",["erste","ersten","einten","erster"],1],["Herzlichen Glückwunsch ___ Geburtstag!",["für","zum","zur","am"],1],["Wir gratulieren ___ zur Hochzeit! (du)",["dein","dich","dir","du"],2],["Weihnachten feiert man am ___ Dezember. (24.)",["vierundzwanzigste","vierzwanzigsten","vierundzwanzigten","vierundzwanzigsten"],3]],"fill": [["Ich ___ gern ein neues Auto kaufen. (würde)","würde"],["Was ___ du am liebsten machen? (würde)","würdest"],["Wir ___ gern mit euch feiern. (würde)","würden"],["Heute ist der ___ Oktober. (3.)","dritte"],["Am ___ Mai ist ein Feiertag. (1.)","ersten"],["Mein Geburtstag ist am ___ Juli. (12.)","zwölften"],["Heute ist der ___ Januar. (30.)","dreißigste"],["Die Party ist am ___ September. (19.)","neunzehnten"],["Ich habe die Prüfung ___! (bestehen, Perfekt)","bestanden"],["Wir ___ dir zum Geburtstag! (gratulieren)","gratulieren"],["Frohes neues ___!","Jahr"],["Am ___ würde ich jetzt Urlaub machen. (gern, Superlativ)","liebsten"]]}}};
  for (const b in X) for (const l of window.GRAMMAR[b] || []) { const x = X[b][l.u]; if (x) { l.mc.push(...x.mc); l.fill.push(...x.fill) } }
})();

/* ---------- Momente A1: darslar → mos Menschen darslari (Gaplar uchun) ----------
   Momente grammatikasi alohida: grammar-m.js (tools/momente). Bu jadval faqat saetze (Gaplar) uchun: gaplar Menschen
   darslari bo'yicha yozilgan, har Momente darsiga mavzusi mos kelgan dars biriktiriladi. */
window.MOMENTE_MAP = {
  'm1.1': { 1: [['a1.1', 1]], 2: [['a1.1', 2]], 3: [['a1.1', 3]], 4: [['a1.1', 4]], 5: [['a1.1', 5]], 6: [['a1.1', 6]],
            7: [['a1.1', 7]], 8: [['a1.1', 8]], 9: [['a1.1', 9]], 10: [['a1.1', 10]], 11: [['a1.1', 11]], 12: [['a1.1', 12]] },
  'm1.2': { 13: [['a1.2', 15]], 14: [['a1.2', 13]], 15: [['a1.2', 14]], 16: [['a1.2', 16]], 17: [['a1.2', 17]], 18: [['a1.2', 18]],
            19: [['a1.2', 20]], 20: [['a1.2', 19]], 21: [['a1.2', 21]], 22: [['a1.2', 22]], 23: [['a1.2', 23]], 24: [['a1.2', 24]] },
  // Menschen A2 darsi → saetze2.js dagi mavzular (u 25–48)
  'a2.1': { 1: [['a2.1', 25]], 2: [['a2.1', 26]], 3: [['a2.1', 36], ['a2.1', 32]], 4: [['a2.1', 27]], 5: [['a2.1', 28]], 6: [['a2.1', 34]],
            7: [['a2.1', 30]], 8: [['a2.1', 30], ['a2.1', 31]], 9: [['a2.1', 29]], 10: [['a2.1', 27]], 11: [['a2.1', 31]], 12: [['a2.1', 27], ['a2.1', 30]] },
  'a2.2': { 13: [['a2.1', 35], ['a2.2', 39]], 14: [['a2.2', 37]], 15: [['a2.1', 33]], 16: [['a2.2', 40]], 17: [['a2.1', 32], ['a2.2', 47]], 18: [['a2.2', 43]],
            19: [['a2.2', 42]], 20: [['a2.2', 39]], 21: [['a2.2', 46]], 22: [['a2.2', 45]], 23: [['a2.2', 38], ['a2.2', 44]], 24: [['a2.2', 48], ['a2.2', 44]] },
};
