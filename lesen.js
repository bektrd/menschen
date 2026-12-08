// diePerspektive — LESEN (o'qish) bo'limi.
// Har bir darslik alohida: LESEN_BOOKS ga kitob, LESEN[<kitob id>] ga lektionlar qo'shiladi.
// Lektion: { u, title, text, words: ["nemischa|o'zbekcha|ruscha|inglizcha", ...] }
// Matndagi xatboshilar bo'sh qator (\n\n) bilan ajratiladi.
window.LESEN_BOOKS = [
  { id: 'sp-a1.1', name: 'Schritte Plus Neu', level: 'A1.1' },
  { id: 'sp-a1.2', name: 'Schritte Plus Neu', level: 'A1.2', soon: true }
];
window.LESEN = {
  'sp-a1.1': [
    {
      u: 1, title: 'Guten Tag. Mein Name ist …',
      text: `Guten Tag! Ich bin Herr Schmidt. Wie heißen Sie? Mein Name ist Thomas Schmidt. Ich komme aus Deutschland, aber meine Firma ist international. Was sprechen Sie? Ich spreche Deutsch und ein bisschen Fremdsprache. Guten Morgen, Frau Weber! Willkommen bei uns! Guten Abend! Das ist mein Kind, der Papa ist auch da. Danke, bitte!

Auf Wiedersehen, tschüs! Die Musik ist interessant und toll. Guten Abend, die Dame! Gute Nacht! Ich bin bei der Firma. Wie bitte? Buchstabieren Sie den Buchstaben im Alphabet! Ja, nein, aha! Wer ist das? Wie ist der Name? Woher kommen Sie? Aus Österreich oder aus der Schweiz? Was ist das?

Die Sprache ist gut. Die Adresse, die Visitenkarte, der Vorname, der Familienname, die Straße, die Stadt, das Land, die E-Mail, das Telefon, das Formular, der Kurs, die Anmeldung und die Postleitzahl sind hier. Vielen Dank! Auf Wiederhören! Entschuldigung, du bist da! Sein oder nicht sein.`,
      words: [
        "ich|men|я|I", "heißen|... deb atalmoq|называться, звать|to be called", "der Name, -n|ism|имя|name", "kommen|kelmoq|приходить, приезжать|to come",
        "Deutschland|Germaniya|Германия|Germany", "sprechen|gapirmoq|говорить|to speak", "Deutsch|nemis tili|немецкий язык|German (language)",
        "ein bisschen|bir oz|немного|a little", "Guten Tag|xayrli kun|добрый день|good day / hello", "hallo|salom|привет|hello",
        "Auf Wiedersehen|ko'rishguncha|до свидания|goodbye", "tschüs|xayr|пока|bye", "der Herr, -en|janob|господин|Mr / gentleman",
        "das Kind, -er|bola|ребёнок|child", "Guten Abend|xayrli kech|добрый вечер|good evening", "die Dame, -n|xonim|дама|lady",
        "willkommen|xush kelibsiz|добро пожаловать|welcome", "bei|...da / huzurida|у, при|at, with", "die Musik|musiqa|музыка|music",
        "international|xalqaro|международный|international", "Guten Morgen|xayrli tong|доброе утро|good morning", "die Frau, -en|ayol / xonim|женщина / госпожа|woman / Mrs",
        "danke|rahmat|спасибо|thank you", "Gute Nacht|xayrli tun|спокойной ночи|good night", "der Papa, -s|dada|папа|dad",
        "sein|bo'lmoq|быть|to be", "die Entschuldigung, -en|uzr, kechirasiz|извинение; извините|apology; excuse me", "wie|qanday|как|how",
        "Sie|Siz (hurmatda)|Вы (вежливо)|you (formal)", "wer|kim|кто|who", "ja|ha|да|yes", "nein|yo'q|нет|no", "woher|qayerdan|откуда|where from",
        "aus|-dan (kelib chiqish)|из|from", "du|sen|ты|you (informal)", "Österreich|Avstriya|Австрия|Austria", "die Schweiz|Shveytsariya|Швейцария|Switzerland",
        "aha|tushunarli, ha shunaqami|ага, понятно|aha, I see", "toll|ajoyib, zo'r|классно, здорово|great, awesome", "interessant|qiziqarli|интересный|interesting",
        "was|nima|что|what", "auch|ham|тоже|also, too", "die Sprache, -n|til|язык|language", "der Buchstabe, -n|harf|буква|letter (of the alphabet)",
        "das Alphabet|alifbo|алфавит|alphabet", "Wie bitte?|Labbay? / Nima dedingiz?|Простите? / Что вы сказали?|Pardon?", "buchstabieren|harflab aytmoq|произносить по буквам|to spell",
        "bitte|iltimos / marhamat|пожалуйста|please / you're welcome", "die Firma, Firmen|firma|фирма|company", "Vielen Dank|katta rahmat|большое спасибо|thanks a lot",
        "Auf Wiederhören|xayr (telefonda)|до свидания (по телефону)|goodbye (on the phone)", "die Adresse, -n|manzil|адрес|address", "die Visitenkarte, -n|tashrif qog'ozi (vizitka)|визитная карточка|business card",
        "der Vorname, -n|ism|имя|first name", "der Familienname, -n|familiya|фамилия|surname", "die Straße, -n|ko'cha|улица|street",
        "die Stadt, ¨-e|shahar|город|city, town", "das Land, ¨-er|mamlakat / davlat|страна|country", "die E-Mail, -s|elektron pochta|электронная почта|email",
        "das Telefon, -e|telefon|телефон|telephone", "das Formular, -e|anketa / forma|бланк, анкета|form", "der Kurs, -e|kurs|курс|course",
        "die Fremdsprache, -n|chet tili|иностранный язык|foreign language", "die Anmeldung, -en|ro'yxatdan o'tish|регистрация|registration", "die Postleitzahl, -en|pochta indeksi|почтовый индекс|postcode"
      ]
    },
    {
      u: 2, title: 'Meine Familie',
      text: `Hallo! Wir lernen Deutsch in der Pause im Park. Meine Familie ist sehr groß: Mein Vater und meine Mutter sind die Eltern, meine Oma und mein Opa sind die Großeltern. Mein Bruder, meine Schwester und ich sind die Geschwister. Ich bin ein Sohn und meine Schwester ist eine Tochter. Ich habe auch einen Enkel und eine Enkelin. Mein Mann ist der Ehemann und seine Ehefrau lebt in der Hauptstadt im Norden. Ich wohne jetzt in Deutschland. Wohnst du auch hier? Ist das dein Wohnort oder Ihr Wohnort? Mein Familienstand ist nicht ledig, nicht geschieden und nicht verwitwet — ich bin verheiratet.

Wir leben zusammen. Das Jahr ist gut, super! Ist das falsch? Ach so, na ja! Sie ist eine Deutsche und er ist der Deutsche. Der Lehrer und die Lehrerin lernen viel. Ist das deine Nummer oder die Zahl? Mein Geburtsort ist im Osten, aber wir wohnen im Süden und im Westen. Süd- und Nord-Regionen sind schön. Wie ist dein Alter? Wo bist du geboren? Wir haben Zeit, ihr habt Zeit und sie haben auch Zeit.`,
      words: [
        "lernen|o'rganmoq|учить, учиться|to learn", "der Park, -s|bog' (park)|парк|park", "die Pause, -n|tanaffus|перерыв|break",
        "die Familie, -n|oila|семья|family", "der Vater, ¨|ota|отец|father", "die Großeltern (Pl.)|bobo-buvi|бабушка и дедушка|grandparents",
        "die Mutter, ¨|ona|мать|mother", "die Eltern (Pl.)|ota-ona|родители|parents", "der Bruder, ¨|aka/uka|брат|brother",
        "die Geschwister (Pl.)|aka-uka/opa-singillar|братья и сёстры|siblings", "das Jahr, -e|yil|год|year", "leben|yashamoq|жить|to live",
        "in|ichida (-da)|в|in", "gut|yaxshi|хороший, хорошо|good", "super|ajoyib/juda yaxshi|супер, отлично|super, great",
        "na ja|endi/shunchaki (o'rtacha)|ну ладно|oh well", "ach so|shunaqami/tushunarli|ах вот как|oh, I see", "sehr|juda|очень|very",
        "der Enkel, -|o'g'il nevara|внук|grandson", "die Enkelin, -nen|qiz nevara|внучка|granddaughter", "die Tochter, ¨|qiz (farzand)|дочь|daughter",
        "der Sohn, ¨-e|o'g'il (farzand)|сын|son", "die Schwester, -n|opa/singil|сестра|sister", "die Oma, -s|buvi|бабушка|grandma",
        "der Mann, ¨-er|erkak kishi/er|мужчина; муж|man; husband", "der Opa, -s|bobo|дедушка|grandpa", "dein-|sening|твой|your (informal)",
        "mein-|mening|мой|my", "Ihr-|Sizning (hurmat ma'nosida)|Ваш (вежливо)|your (formal)", "der Ehemann|er|муж|husband",
        "die Ehefrau|xotin|жена|wife", "falsch|noto'g'ri/xato|неправильно|wrong", "sie (Singular)|u (ayol kishi)|она|she",
        "zusammen|birga|вместе|together", "sie (Plural)|ular|они|they", "geschieden|ajrashgan|разведён(а)|divorced",
        "wohnen|yashamoq|жить, проживать|to live (reside)", "jetzt|hozir|сейчас|now", "ihr|sizlar (ko'plikda)|вы (мн. ч.)|you (plural)",
        "wir|biz|мы|we", "die Zahl|son/raqam|число|number", "geboren|tug'ilgan|рождён(а)|born",
        "die Nummer|raqam (telefon, uy raqami)|номер|number (phone, house)", "verheiratet|oilali/turmush qurgan|женат / замужем|married", "haben|ega bo'lmoq (bor)|иметь|to have",
        "der Geburtsort|tug'ilgan joy|место рождения|place of birth", "der Wohnort|yashash joyi|место жительства|place of residence", "der Familienstand|oilaviy holat|семейное положение|marital status",
        "ledig|bo'ydoq/turmushga chiqmagan|холост / не замужем|single", "verwitwet|beva|вдовец / вдова|widowed", "das Alter|yosh (umr)|возраст|age",
        "der Norden|shimol|север|north", "der Osten|sharq|восток|east", "der Süden|janub|юг|south", "der Westen|g'arb|запад|west",
        "die Hauptstadt|poytaxt|столица|capital city", "Süd-|janubiy|южный|south(ern)", "Nord-|shimoliy|северный|north(ern)",
        "der Lehrer, -|o'qituvchi (erkak)|учитель|teacher (m)", "die Lehrerin, -nen|o'qituvchi (ayol)|учительница|teacher (f)",
        "der/die Deutsche, -n|nemis (erkak / ayol)|немец / немка|German (person)"
      ]
    },
    {
      u: 3, title: 'Essen und Trinken',
      text: `Der Kunde und die Kundin gehen in den Laden. Die Bäckerei und der Laden verkaufen Lebensmittel: Obst, Gemüse, Fleisch, Fisch, Brot und Brötchen. Für einen Pfannkuchen oder einen Kuchen brauchen wir Zutaten: ein Ei, Mehl, Milch, Zucker, Butter, Sahne und eine Banane. Der Verkäufer und die Verkäuferin helfen gern. Wir haben Hunger und möchten viel kaufen: Schokolade, Käse, Salz, Pfeffer, Tee, Wein, Mineralwasser, Wasser, Bier, Reis, Hackfleisch, Wurst und ein Würstchen. Ist das ein Apfel, eine Orange oder eine Birne? Nein, das ist kein Joghurt, sondern eine Tomate, eine Kartoffel und eine Zwiebel.

Im Regal finden wir den Kaffee und Saft. Wie viel kosten alle Sachen? Der Preis ist super! Ein Kilo, ein Gramm, ein Pfund oder ein Liter kosten einen Euro und einige Cent. Der Prospekt zeigt ein Sonderangebot. Wir kaufen eine Flasche Wein und eine Dose Sahne. Haben Sie noch Wünsche? Alle Rezepte sind einfach.`,
      words: [
        "die Banane, -n|banan|банан|banana", "die Butter|sariyog'|сливочное масло|butter", "das Ei, -er|tuxum|яйцо|egg", "das Mehl|un|мука|flour",
        "die Milch|sut|молоко|milk", "der Zucker|shakar|сахар|sugar", "der Pfannkuchen|quymoq (pankeyk)|блин|pancake", "die Schokolade|shokolad|шоколад|chocolate",
        "brauchen|kerak bo'lmoq / muhtoj bo'lmoq|нуждаться, быть нужным|to need", "kaufen|sotib olmoq|покупать|to buy", "der Hunger|ochlik (qorin ochishi)|голод|hunger",
        "der Euro|yevro|евро|euro", "das Fleisch|go'sht|мясо|meat", "das Bier|pivo|пиво|beer", "der Käse|pishloq|сыр|cheese", "das Salz|tuz|соль|salt",
        "der Tee, -s|choy|чай|tea", "das Brot, -e|non|хлеб|bread", "der Wein, -e|vino|вино|wine", "das Mineralwasser|mineral suv|минеральная вода|mineral water",
        "der Reis|guruch|рис|rice", "der Fisch, -e|baliq|рыба|fish", "ein-|bir (noaniq artikl)|неопределённый артикль|a, an", "kein-|inkor artikli (emas/yo'q)|никакой, не|no, not a",
        "der Apfel, ¨|olma|яблоко|apple", "die Orange, -n|apelsin|апельсин|orange", "der Kuchen, -|pirog / keks|пирог, торт|cake", "der Kaffee, -s|kofe|кофе|coffee",
        "der Saft, ¨-e|sharbat (sok)|сок|juice", "das Brötchen, -|kichkina non / bulochka|булочка|bread roll", "das Würstchen, -|sosiska|сосиска|sausage (small)",
        "die Birne, -n|nok|груша|pear", "die Tomate, -n|pomidor|помидор|tomato", "die Kartoffel, -n|kartoshka|картофель|potato", "der/das Joghurt, -s|yogurt|йогурт|yoghurt",
        "die Zwiebel, -n|piyoz|лук|onion", "das Regal, -e|tokcha (polka)|полка, стеллаж|shelf", "der Preis, -e|narx|цена|price", "der Cent|sent|цент|cent",
        "der Prospekt, -e|prospekt (reklama varaqasi)|проспект (рекламный)|brochure, leaflet", "das Sonderangebot, -e|maxsus taklif (chegirma)|специальное предложение|special offer",
        "das Lebensmittel, -|oziq-ovqat mahsuloti|продукт питания|food (item)", "wie viel|qancha|сколько|how much", "kosten|narxi bo'lmoq (turmoq)|стоить|to cost",
        "das Kilo|kilogramm|килограмм|kilo", "das Gramm|gramm|грамм|gram", "das Pfund|funt (500 gramm)|фунт (500 г)|pound (500 g)", "der Liter, -|litr|литр|litre",
        "die Flasche, -n|shisha (idish)|бутылка|bottle", "die Dose, -n|konserva qutisi (banka)|банка|can, tin", "die Sahne|qaymoq|сливки|cream",
        "die Wurst, ¨-e|kolbasa|колбаса|sausage", "das Hackfleisch|qiyma go'sht|фарш|minced meat", "der Verkäufer, - / die Verkäuferin, -nen|sotuvchi (erkak / ayol)|продавец / продавщица|shop assistant",
        "der Kunde, -n / die Kundin, -nen|mijoz (erkak / ayol)|покупатель / покупательница|customer", "noch|yana|ещё|still, more", "all-|hamma, barcha|все|all",
        "möchten|xohlamoq (xushmuomalalik bilan)|хотеть (вежливо)|would like", "finden|topmoq|находить|to find", "der Laden, ¨|do'kon|магазин|shop",
        "das Obst|meva|фрукты|fruit", "das Gemüse, -|sabzavot|овощи|vegetables", "die Bäckerei, -en|novvoyxona|пекарня|bakery", "das Rezept, -e|retsept|рецепт|recipe",
        "für|uchun|для|for", "das Wasser|suv|вода|water", "der Pfeffer|murch|перец|pepper"
      ]
    },
    {
      u: 4, title: 'Meine Wohnung',
      text: `Hallo! Ich kenne eine Anzeige: Ein Ehepaar sucht ab sofort privat ein Apartment oder ein Haus. Die Wohnung ist neu, groß, hell und sehr schön — nicht alt, klein, dunkel oder hässlich. Sie hat einen Flur, ein Wohnzimmer, ein Bad mit einer Dusche und einer Badewanne, ein Zimmer als Raum, ein Kinderzimmer, eine Küche und eine Toilette. Draußen gibt es einen Balkon, einen Garten und eine Garage. Welche Miete bezahlen wir? Ist sie teuer oder billig? Ungefähr ca. 500 Euro.

Die Möbel und jedes Gerät im Stock sind ganz modern: ein Schrank, ein Kühlschrank, ein Sofa, ein Tisch, ein Stuhl, ein Bett, ein Fernseher (TV), ein Herd, ein Teppich, ein Sessel und ein Schreibtisch für den Computer. Hier und dort gefällt mir die Farbe: schwarz, grau, weiß, grün, braun, blau, rot, gelb, hell- und dunkel-Nuancen. Der Raum ist circa 3 Meter lang, 4 Meter breit und hoch — genau 12 Quadratmeter. Zentimeter für Zentimeter messen wir zwei mal zwei Meter.

Heute und morgen haben wir viel Arbeit. Aber nur ein Anruf per Handy reicht aus. Sie vermieten möbliert oder verkaufen nur privat. Ich finde alles nett, aber maximal für einen Monat. Also, sehen Sie die Miete genau!`,
      words: [
        "die Wohnung, -en|kvartira|квартира|flat, apartment", "die Lampe, -n|lamba, chiroq|лампа|lamp", "das Zimmer, -|xona|комната|room", "die Küche, -n|oshxona|кухня|kitchen",
        "das Bad, ¨-er|yuvinish xonasi (vanna)|ванная|bathroom", "alt|eski|старый|old", "neu|yangi|новый|new", "groß|katta|большой|big", "klein|kichik|маленький|small",
        "hell|yorug'|светлый|bright", "dunkel|qorong'u|тёмный|dark", "teuer|qimmat|дорогой|expensive", "billig|arzon|дешёвый|cheap", "schön|chiroyli|красивый|beautiful",
        "hässlich|xunuk|уродливый|ugly", "kennen|tanimoq, bilmoq|знать (быть знакомым)|to know", "der Flur, -e|koridor|коридор, прихожая|hallway", "die Toilette, -n|hojatxona|туалет|toilet",
        "der Balkon, -e|balkon|балкон|balcony", "das Wohnzimmer, -|mehmonxona (yashash xonasi)|гостиная|living room", "das Haus, ¨-er|uy (bino)|дом|house",
        "hier|bu yerda|здесь|here", "dort|u yerda|там|there", "aber|lekin, biroq|но|but", "nicht|emas (inkor)|не|not", "der Monat, -e|oy (vaqt birligi)|месяц|month",
        "schmal|tor|узкий|narrow", "richtig|to'g'ri / haqiqiy|правильный|right, correct", "breit|keng|широкий|wide", "der Schrank, ¨-e|shkaf|шкаф|cupboard, wardrobe",
        "der Kühlschrank, ¨-e|muzlatgich|холодильник|fridge", "das Sofa, -s|divan|диван|sofa", "der Tisch, -e|stol|стол|table", "der Stuhl, ¨-e|stul|стул|chair",
        "das Bett, -en|kravat|кровать|bed", "der Fernseher, -|televizor|телевизор|TV set", "die Dusche, -n|dush|душ|shower", "der Herd, -e|oshxona plitasi|плита|stove, cooker",
        "die Badewanne, -n|vanna|ванна|bathtub", "der Teppich, -e|gilam|ковёр|carpet", "der Sessel, -|kreslo|кресло|armchair", "die Möbel (Pl.)|mebel|мебель|furniture",
        "das Gerät, -e|asbob / qurilma|прибор|appliance, device", "gefallen|yoqmoq|нравиться|to like, to please", "die Farbe, -n|rang|цвет|colour",
        "ganz|butunlay / juda|совсем, совершенно|quite, completely", "modern|zamonaviy|современный|modern", "schwarz|qora|чёрный|black", "grau|kulrang|серый|grey",
        "weiß|oq|белый|white", "grün|yashil|зелёный|green", "braun|jigarrang|коричневый|brown", "blau|ko'k|синий|blue", "rot|qizil|красный|red", "gelb|sariq|жёлтый|yellow",
        "hell-|och- (ranglar uchun)|светло-|light (colour)", "dunkel-|to'q- (ranglar uchun)|тёмно-|dark (colour)", "der Zentimeter|santimetr|сантиметр|centimetre",
        "mal|marta; karra (3×4)|раз; умножить|times", "das Handy, -s|mobil telefon|мобильный телефон|mobile phone", "die Arbeit|ish|работа|work",
        "die Anzeige, -n|e'lon|объявление|advert", "nett|yoqimli, mehribon|милый, приятный|nice", "das Ehepaar, -e|er-xotin (juftlik)|супружеская пара|married couple",
        "suchen|qidirmoq|искать|to look for", "der Garten, ¨|bog'|сад|garden", "vermieten|ijaraga bermoq|сдавать в аренду|to rent out",
        "das Apartment, -s|kvartira, xonadon|апартаменты|apartment", "der Raum, ¨-e|xona, bo'shliq|помещение|room, space", "der Stock|qavat|этаж|floor, storey",
        "circa (ca.)|taxminan|примерно|approximately", "privat|shaxsiy, xususiy|частный|private", "ab|-dan boshlab|с (какого-то времени)|from (time)", "sofort|darhol|сразу, немедленно|immediately",
        "maximal|maksimal|максимально|at most", "der Anruf, -e|qo'ng'iroq|звонок|phone call", "möbliert|mebelli|меблированный|furnished", "das TV, -s|televizor|телевизор|TV",
        "die Garage, -n|garaj|гараж|garage", "der Quadratmeter|kvadrat metr|квадратный метр|square metre", "nur|faqat|только|only", "die Miete, -n|ijara haqi|арендная плата|rent",
        "bezahlen|to'lamoq|платить|to pay", "verkaufen|sotmoq|продавать|to sell", "etwas|biror narsa|что-нибудь|something", "der Computer, -|kompyuter|компьютер|computer",
        "der Schreibtisch, -e|yozuv stoli|письменный стол|desk", "heute|bugun|сегодня|today", "welch-|qaysi|какой|which", "also|demak / shunday qilib|итак|so, well",
        "ungefähr|taxminan|приблизительно|about", "der Meter|metr|метр|metre", "lang|uzun|длинный|long", "genau|aniq|точно|exactly", "sehen|ko'rmoq|видеть|to see",
        "hoch|baland|высокий|high, tall", "morgen|ertaga|завтра|tomorrow"
      ]
    },
    {
      u: 5, title: 'Mein Tag',
      text: `Jeden Tag stehe ich früh auf. Ich frage meine Mama und sie antwortet mir. Am Morgen um halb acht bringe ich mein Kind in die Kita oder den Kindergarten und muss es am Nachmittag wieder abholen. Von Montag bis Freitag arbeite ich viel. Am Dienstag und Mittwoch mache ich eine Präsentation. Ich muss eine Tür öffnen und wieder schließen, einkaufen gehen oder aufräumen. Die Bibliothek, die Praxis, das Geschäft und der Supermarkt sind von 8 Uhr bis 20 Uhr geöffnet und am Sonntag geschlossen. Zum Beispiel (z. B.) habe ich am Donnerstag kurz vor Mittag einen Termin. Wann fängt der Intensivkurs an? Er startet um Viertel nach neun am Vormittag und wird um Viertel vor zwölf enden.

Am Abend bin ich total müde. Ich möchte lange schlafen, aber ich muss noch Hausaufgaben machen. Ist es schon spät oder erst kurz vor Mitternacht? Gleich um 22 Uhr trinken wir Kaffee oder Tee, essen Pizza und hören Musik. Ich rufe meinen Freund oder meine Freundin an, wir chatten und spielen zusammen Fußball. Am Samstag machen wir eine Party oder gehen ins Kino für mehr Sport und Spaß. Am Wochenende, in der nächsten Woche und am Mittag gehen wir gern mit Freunden spazieren. Wer hat Zeit? Wir machen fast alles: kochen, fernsehen, mit Freunden sprechen und etwas mehr lernen. Gute Nacht!`,
      words: [
        "machen|qilmoq, bajarmoq|делать|to do, to make", "die Präsentation, -en|taqdimot|презентация|presentation", "frühstücken|nonushta qilmoq|завтракать|to have breakfast",
        "einkaufen|xarid qilmoq|делать покупки|to go shopping", "hören|eshitmoq, tinglamoq|слышать, слушать|to hear, to listen", "kochen|ovqat pishirmoq|готовить|to cook",
        "spazieren gehen|sayr qilmoq|гулять|to go for a walk", "aufräumen|yig'ishtirmoq (uyni)|убирать|to tidy up", "aufstehen|(uyqudan) turmoq|вставать|to get up",
        "gehen|bormoq, yurmoq|идти|to go", "oder|yoki|или|or", "müde|charchagan|усталый|tired", "anrufen|telefon qilmoq|звонить|to call",
        "früh|vaqtli, erta|рано|early", "der Supermarkt, ¨-e|supermarket|супермаркет|supermarket", "fernsehen|televizor ko'rmoq|смотреть телевизор|to watch TV",
        "mit|bilan|с|with", "arbeiten|ishlamoq|работать|to work", "lange|uzoq vaqt|долго|for a long time", "spielen|o'ynamoq|играть|to play", "essen|yemoq|есть|to eat",
        "gern|mamnuniyat bilan, yoqtirib|охотно|gladly, like to", "spät|kech|поздно|late", "schon|allaqachon|уже|already", "erst|endigina, hali|только (лишь)|only, not until",
        "das Viertel, -|chorak|четверть|quarter", "vor|oldin (soatda: ...ta kam)|до, без (о времени)|before, to (time)", "nach|keyin (soatda: ...dan o'tdi)|после (о времени)|after, past (time)",
        "halb|yarim|половина|half", "die Uhr, -en|soat|часы; час|clock; o'clock", "kurz|qisqa; birozdan so'ng|коротко; незадолго|short; shortly", "gleich|hozir, hoziroq|сейчас, сразу|right away",
        "der Intensivkurs, -e|intensiv kurs|интенсивный курс|intensive course", "anfangen|boshlamoq|начинать|to begin", "am|(kun va kun qismlari bilan)|в (о днях, частях дня)|on, in (days, parts of day)",
        "der Montag|dushanba|понедельник|Monday", "der Dienstag|seshanba|вторник|Tuesday", "der Mittwoch|chorshanba|среда|Wednesday", "der Donnerstag|payshanba|четверг|Thursday",
        "der Freitag|juma|пятница|Friday", "wann|qachon|когда|when", "um|(soat nechada)|в (о времени)|at (time)", "enden|tugamoq|заканчиваться|to end",
        "von ... bis|-dan ... -gacha|с ... до|from ... to", "die Party, -s|bazm, ziyofat|вечеринка|party", "die Zeit|vaqt|время|time", "der Fußball|futbol|футбол|football",
        "der Samstag|shanba|суббота|Saturday", "der Sonntag|yakshanba|воскресенье|Sunday", "die Hausaufgabe, -n|uy vazifasi|домашнее задание|homework",
        "die Mama, -s|oyi, ona|мама|mum", "schlafen|uxlamoq|спать|to sleep", "das Wochenende, -n|dam olish kunlari|выходные|weekend", "nächst-|keyingi|следующий|next",
        "die Woche, -n|hafta|неделя|week", "der Mittag|tush payti|полдень|midday", "der Morgen|tong|утро|morning", "der Abend|kechqurun|вечер|evening",
        "der Nachmittag|tushdan keyin|вторая половина дня|afternoon", "der Vormittag|tushgacha|первая половина дня|morning (before noon)", "die Nacht|tun|ночь|night",
        "das Kino, -s|kino, kinoteatr|кино, кинотеатр|cinema", "der Sport|sport|спорт|sport", "trinken|ichmoq|пить|to drink", "die Pizza, Pizzen|pitsa|пицца|pizza",
        "chatten|chatda yozishmoq|переписываться в чате|to chat (online)", "geöffnet|ochiq (ish vaqti)|открыто|open", "der Termin, -e|uchrashuv (belgilangan vaqt)|встреча, приём|appointment",
        "der Kindergarten|bolalar bog'chasi|детский сад|kindergarten", "das Geschäft, -e|do'kon|магазин|shop", "die Bibliothek, -en|kutubxona|библиотека|library",
        "geschlossen|yopiq|закрыто|closed", "öffnen|ochmoq|открывать|to open", "schließen|yopmoq|закрывать|to close", "die Praxis, Praxen|shifokor qabulxonasi|врачебный кабинет|doctor's surgery",
        "der Tag, -e|kun|день|day", "jed-|har bir|каждый|every", "die Kita, -s|bolalar bog'chasi|детский сад|nursery", "bringen|olib kelmoq / eltib qo'ymoq|приносить, отводить|to bring, to take",
        "abholen|borib olib kelmoq|забирать|to pick up", "mehr|ko'proq|больше|more", "das Beispiel, -e|misol|пример|example", "zum Beispiel (z. B.)|masalan|например|for example",
        "wieder|yana / qaytadan|снова|again", "der Freund, -e / die Freundin, -nen|do'st (o'g'il / qiz)|друг / подруга|friend", "fragen|so'ramoq|спрашивать|to ask",
        "antworten|javob bermoq|отвечать|to answer", "total|butunlay / juda|совершенно|totally"
      ]
    },
    {
      u: 6, title: 'Freizeit',
      text: `In der Freizeit habe ich ein wichtiges Hobby: Ich mag fotografieren und besondere Fotos sammeln. Aber heute machen wir einen Ausflug mit dem Auto und dem Fahrrad, wir fahren los. Das Wetter im Radio und Internet sagt: Im Frühling, Sommer, Herbst und Winter ist die Temperatur unterschiedlich. Heute scheint die Sonne, es ist sonnig, warm, plus 25 Grad und sehr angenehm. Es ist nicht windig, nicht kalt, nicht bewölkt, es gibt keine Wolke, kein Schnee, es regnet nicht und schneit nicht. Der Regen und der Wind fehlen, aber der Wetterbericht sagt, überall in der Mitte wird die Temperatur steigen. Wenn das Wetter schlecht, heiß oder dumm ist, bleiben wir nicht einfach zu Hause.

Wir haben Hunger und Durst. Auf der Speisekarte wählen wir eine Speise und ein Getränk: eine Portion Pommes frites mit Ketchup, einen Hamburger, Salat, Schinken, Cola und Eis. Warum nehmen wir nicht lieber etwas anderes? Doch! Wir grillen am Grill, spielen ein Spiel mit dem Würfel, hören Gitarre und tanzen. Mein Hund ist auch da. Er kann schnell schwimmen. Wir treffen Freunde, telefonieren mit dem Smartphone und lesen oft einen Krimi oder sehen unseren Lieblingsfilm. Vergessen wir nie den Spaß! Ich meine, viel Freizeit ohne Problem ist schön. Leider geht die Zeit immer vielleicht zu schnell.`,
      words: [
        "der Ausflug, ¨-e|sayr, ekskursiya|экскурсия, поездка|trip, outing", "das Auto, -s|avtomobil|автомобиль|car", "wandern|piyoda sayr qilmoq|ходить в поход|to hike",
        "das Picknick, -s|piknik|пикник|picnic", "die Gitarre, -n|gitara|гитара|guitar", "telefonieren|telefonda gaplashmoq|разговаривать по телефону|to phone",
        "das Wetter|ob-havo|погода|weather", "die Sonne|quyosh|солнце|sun", "scheinen|porlamoq (quyosh)|светить|to shine", "regnen|yomg'ir yog'moq|идти (о дожде)|to rain",
        "viel-|ko'p|много|much, many", "die Wolke, -n|bulut|облако|cloud", "losgehen / losfahren|ketmoq, yo'lga tushmoq|отправляться|to set off", "vergessen|unutmoq|забывать|to forget",
        "der Durst|chanqoq|жажда|thirst", "das Grad|daraja|градус|degree", "warm|iliq|тёплый|warm", "windig|shamolli|ветреный|windy", "kalt|sovuq|холодный|cold",
        "schneien|qor yog'moq|идти (о снеге)|to snow", "bewölkt|bulutli|облачный|cloudy", "der Wetterbericht|ob-havo ma'lumoti|прогноз погоды|weather report",
        "die Mitte|o'rta, markaz|середина, центр|middle, centre", "überall|hamma yerda|везде|everywhere", "die Temperatur|harorat|температура|temperature", "steigen|ko'tarilmoq|подниматься|to rise",
        "sonnig|quyoshli|солнечный|sunny", "leicht|yengil, oson|лёгкий|light, easy", "bleiben|qolmoq|оставаться|to stay", "der Regen|yomg'ir|дождь|rain", "der Schnee|qor|снег|snow",
        "plus|plyus|плюс|plus", "minus|minus|минус|minus", "das Radio|radio|радио|radio", "das Internet|internet|интернет|internet", "der Sommer|yoz|лето|summer",
        "heiß|issiq (juda issiq)|жаркий|hot", "der Frühling|bahor|весна|spring", "der Herbst|kuz|осень|autumn", "schlecht|yomon|плохой|bad", "der Winter|qish|зима|winter",
        "der Wind, -e|shamol|ветер|wind", "angenehm|yoqimli|приятный|pleasant", "die Speisekarte, -n|taomnoma (menyu)|меню|menu", "der Hamburger, -|gamburger|гамбургер|hamburger",
        "die Speise, -n|taom|блюдо|dish", "die Pommes frites (Pl.)|kartoshka fri|картофель фри|chips, fries", "die Portion, -en|porsiya (ulush)|порция|portion",
        "der/das Ketchup, -s|ketchup|кетчуп|ketchup", "der Salat, -e|salat|салат|salad", "der Schinken, -|dudlangan go'sht (vetchina)|ветчина|ham", "das Getränk, -e|ichimlik|напиток|drink",
        "die Cola, -s|kola|кола|cola", "doch|yo'g'e / aksincha (inkor savolga tasdiq)|нет же, да (на отриц. вопрос)|yes (contradicting)", "lieber|afzalroq / yaxshisi|лучше, охотнее|rather",
        "nehmen|olmoq|брать|to take", "warum|nega / nima uchun|почему|why", "der Hund, -e|it|собака|dog", "das Eis|muzqaymoq / muz|мороженое; лёд|ice cream; ice",
        "tanzen|raqsga tushmoq|танцевать|to dance", "schwimmen|suzmoq|плавать|to swim", "treffen|uchrashmoq|встречать|to meet", "das Fahrrad, ¨-er|velosiped|велосипед|bicycle",
        "fahren|haydamoq / yurmoq (transportda)|ехать|to drive, to ride", "grillen|gril qilmoq|жарить на гриле|to barbecue", "die Freizeit|bo'sh vaqt|свободное время|free time",
        "das Hobby, -s|sevgan mashg'ulot (hobbi)|хобби|hobby", "lesen|o'qimoq|читать|to read", "der Krimi, -s|detektiv (kitob, film)|детектив|crime story",
        "Lieblings-|sevimli ...|любимый ...|favourite ...", "der Film, -e|film|фильм|film", "wichtig|muhim|важный|important", "der Grill, -s|grill|гриль|grill",
        "sammeln|yig'moq (kolleksiya)|собирать (коллекцию)|to collect", "der Beruf, -e|kasb|профессия|job, profession", "das Foto, -s|rasm / fotosurat|фотография|photo",
        "besonder- / besonders|maxsus / ayniqsa|особый / особенно|special / especially", "fotografieren|rasmga olmoq|фотографировать|to take photos", "der Spaß|zavq / quvonch|удовольствие, веселье|fun",
        "das Smartphone, -s|smartfon|смартфон|smartphone", "dumm|ahmoqona / tentak|глупый|stupid", "oft|tez-tez|часто|often", "meinen|o'ylamoq / fikr bildirmoq|считать, думать|to think, to mean",
        "der Würfel, -|o'yin toshi (kubik)|игральный кубик|dice", "das Spiel, -e|o'yin|игра|game", "leider|afsuski|к сожалению|unfortunately", "das Problem, -e|muammo|проблема|problem",
        "immer|har doim|всегда|always", "vielleicht|ehtimol / balki|возможно|maybe", "einfach|oddiy / oson|простой, просто|simple, simply", "schnell|tez|быстрый, быстро|fast"
      ]
    },
    {
      u: 7, title: 'Lernen – ein Leben lang',
      text: `Das Team ist prima! Jeden Morgen muss die Mama das Mädchen und den Jungen wecken. Das Frühstück ist fertig. Was ist los? Wir müssen pünktlich in die Schule gehen. Auf keinen Fall dürfen wir zu spät kommen, auf jeden Fall müssen wir den Test in Mathematik (Mathe) schreiben und eine Übung oder ein Diktat machen. Im Unterricht lesen wir ein Buch, schreiben einen Text und einen Brief. Wenn ein Kind krank ist, muss es zum Arzt oder zur Ärztin gehen. Es tut mir leid (leidtun) — das ist sehr schade!

Nach Hause kommen wir endlich zurück. Das Essen schmeckt gut! Was können und wollen wir heute machen? Ich kann Brot backen, ein Lied singen, Klavier spielen, malen, reiten, Tennis spielen oder Ski fahren. Wir müssen auch Kommunikation üben. Das liebe Kind lernt in der Grundschule in seiner Klasse. Wer möchte mitkommen? Wir fahren ein paar Kilometer mit dem Auto los. Der Eintritt für das Schwimmbad ist nicht teuer. Wir kommen später nach Hause zurück.`,
      words: [
        "prima|juda yaxshi, ajoyib|отлично|great", "das Team, -s|jamoa, komanda|команда|team", "das Frühstück, -e|nonushta|завтрак|breakfast", "wecken|uyg'otmoq|будить|to wake (someone)",
        "fertig|tayyor|готовый|ready, finished", "los sein|sodir bo'lmoq (Was ist los?)|случиться (Что случилось?)|to be going on (What's up?)", "schreiben|yozmoq|писать|to write",
        "die Mathematik (Mathe)|matematika|математика|mathematics (maths)", "der Test, -s|test, nazorat ishi|тест, контрольная|test", "pünktlich|vaqtida, punktual|пунктуальный, вовремя|on time",
        "auf keinen Fall|hech qanday holatda (yo'q)|ни в коем случае|by no means", "auf jeden Fall|har qanday holatda (albatta)|в любом случае|in any case", "schmecken|mazali bo'lmoq, yoqmoq|быть вкусным|to taste (good)",
        "nach Hause|uyga|домой|home(wards)", "die Schule, -n|maktab|школа|school", "können|qila olmoq|мочь, уметь|can, to be able to", "krank|kasal|больной|ill, sick",
        "der Arzt, ¨-e / die Ärztin, -nen|shifokor (erkak / ayol)|врач|doctor", "backen|pishirmoq (pechda)|печь|to bake", "singen|kuylamoq|петь|to sing", "reiten|ot minmoq|ездить верхом|to ride (a horse)",
        "das Klavier, -e|pianino|пианино|piano", "malen|rasm chizmoq|рисовать (красками)|to paint", "der Ski, -er|chang'i|лыжа|ski", "das Tennis|tennis|теннис|tennis",
        "wollen|xohlamoq|хотеть|to want", "endlich|nihoyat|наконец|finally", "das Lied, -er|qo'shiq|песня|song", "üben|mashq qilmoq|упражняться|to practise",
        "der Text, -e|matn|текст|text", "die Übung, -en|mashq (topshiriq)|упражнение|exercise", "der Brief, -e|xat|письмо|letter", "das Diktat, -e|diktant|диктант|dictation",
        "das Buch, ¨-er|kitob|книга|book", "schade|afsus, attang|жаль|a pity", "der Kilometer, -|kilometr|километр|kilometre", "die Kommunikation|muloqot, aloqa|общение|communication",
        "lieb|yoqimli, mehribon, aziz|милый, дорогой|dear, kind", "das Mädchen, -|qiz bola|девочка|girl", "der Junge, -n|o'g'il bola|мальчик|boy", "die Klasse, -n|sinf|класс|class",
        "das Schwimmbad, ¨-er|suzish havzasi (basseyn)|бассейн|swimming pool", "der Eintritt|kirish (kirish haqi)|вход; плата за вход|admission", "losfahren|jo'nab ketmoq|уезжать, отправляться|to set off (by vehicle)",
        "zurückkommen|qaytib kelmoq|возвращаться|to come back", "die Grundschule, -n|boshlang'ich maktab|начальная школа|primary school", "mitkommen|birga bormoq / kelmoq|пойти вместе|to come along",
        "der Unterricht|dars, mashg'ulot|урок, занятия|lessons, class", "leidtun|achinmoq (Es tut mir leid)|сожалеть (Мне жаль)|to be sorry"
      ]
    }
  ]
};
