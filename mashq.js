/* diePerspektive — MASHQ (2026-12-29): 1) xatolar ustida ishlash (har bo'limning o'zida)  2) Gaplar: yozib o'rganish  3) Der·Die·Das  4) imtihon xatolari.
   Bu fayl kurs.js dan KEYIN, app.js dan OLDIN ulanadi: yuklanish paytida faqat window.* ga tegadi, app.js funksiyalarini esa ishlash paytida chaqiradi. */
Object.assign(window.T2, {
  // xatolar ustida ishlash
  mxSub: "{x}. To'g'ri topilgani ro'yxatdan chiqadi.|{x}. Верный ответ убирает из списка.|{x}. A correct answer clears it.",
  mx0: "Hozircha xato yo'q. Adashgan joylaringiz shu yerda yig'iladi.|Ошибок пока нет. Здесь соберётся всё, где вы ошиблись.|No mistakes yet. Anything you get wrong will collect here.",
  mxL: "Ro'yxatni ko'rish|Показать список|Show the list", mxMore: "va yana {n} ta|и ещё {n}|and {n} more", mxCap: "Bir mashqda {n} tasi chiqadi.|За один раз: {n}.|{n} per round.",
  mxW: "{n} ta so'z|Слов: {n}|{n} words", mxQ: "{n} ta savol|Вопросов: {n}|{n} questions", mxS: "Xatolar: {n} ta|Ошибок: {n}|Mistakes: {n}", mxA: "{n} ta audio|Аудио: {n}|{n} audios", mxN: "{n} ta ot|Существительных: {n}|{n} nouns",
  // Gaplar
  tySub: "Ustidan yozing, eshitib yozing, keyin o'zingiz tarjima qiling.|Пишите по образцу, потом на слух, а затем переводите сами.|Type over it, write what you hear, then translate it yourself.",
  tyPw: "So'zlar|Слова|Words", tyPwS: "Lug'atimizdagi {n} ta so'z, takrorsiz|{n} слов из словаря, без повторов|{n} words from our vocabulary, no repeats",
  tyPs: "Gaplar|Предложения|Sentences", tyPsS: "{n} ta gap, A1.1 dan A2.2 gacha|{n} предложений, от A1.1 до A2.2|{n} sentences, from A1.1 to A2.2",
  tyMd: "Mashq turi|Вид упражнения|Exercise", ty3: "3 bosqich|3 шага|3 steps", ty3S: "Ustidan yozish, eshitib yozish, tarjima|По образцу, на слух, перевод|Type over it, listen, translate",
  ty1: "Faqat tarjima|Только перевод|Translation only", ty1S: "Darrov nemischa yozasiz|Сразу пишете по-немецки|Write it in German right away",
  tyCnt: "Nechta|Сколько|How many", tyFrom: "Qaysi tildan|С какого языка|Translate from", 
  tyNew: "Yangi: {n} ta|Новых: {n}|New: {n}", tyAllD: "Hammasi ishlangan, qaytadan|Всё пройдено, идём по кругу|All done, going again",
  tyR1: "Ustidan yozing|Пишите поверх|Type over it", tyR2: "Eshiting va yozing|Слушайте и пишите|Listen and type", tyR3: "Nemischa yozing|Напишите по-немецки|Write it in German", tyRA: "Yana bir marta: nemischa yozing|Ещё раз: напишите по-немецки|Once more: write it in German",
  tyArtN: "Otni artikli bilan yozing|Существительное пишите с артиклем|Write the noun with its article", tyTap: "Yozish uchun shu yerni bosing|Нажмите здесь, чтобы писать|Tap here to type",
  tyWds: "{n} / {m} so'z|{n} / {m} слов|{n} / {m} words", tyHintB: "Yordam|Подсказка|Hint", tyClr: "Boshidan|Заново|Start over", tyPlay: "Eshitish|Прослушать|Listen", tySpd: "Tezlik|Скорость|Speed", tyNoEar: "Hozir eshitolmayman|Сейчас не могу слушать|I can't listen now",
  tyH1: "Keyingi harf ko'rindi. Yana bossangiz, so'z to'liq chiqadi.|Показана следующая буква. Нажмите ещё раз, и появится всё слово.|Next letter shown. Press again for the whole word.",
  tyH2: "So'z ko'rindi, ustidan yozing.|Слово показано, пишите поверх.|Word shown. Type over it.", tyH3: "Javob ko'rindi, ustidan yozing.|Ответ показан, пишите поверх.|Answer shown. Type over it.",
  tyOk: "To'g'ri!|Верно!|Correct!", tyBad: "Xato shu yerda edi:|Ошибка была здесь:|The mistake was here:", tyHinted: "Yordam bilan yozildi.|Написано с подсказкой.|Written with help.", tyBack: "Oxirida yana bir marta chiqadi.|В конце спросим ещё раз.|It comes back once more at the end.",
  tyUm: "Umlaut kerak: ä, ö yoki ü. Tugmasi pastda.|Нужен умлаут: ä, ö или ü. Кнопки внизу.|It needs an umlaut: ä, ö or ü. The keys are below.", tySh: "So'z hali tugamadi.|Слово ещё не закончено.|The word isn't finished yet.",
  tyArtW: "Artikl yoki qo'shimcha boshqa.|Другой артикль или окончание.|Different article or ending.", tyOrd: "Bu so'z gapda bor, lekin o'rni boshqa.|Такое слово есть, но стоит в другом месте.|That word is in the sentence, but not here.",
  tyNo: "Harf mos kelmadi, o'chirib qayta yozing.|Буква не подходит, сотрите и исправьте.|That letter doesn't fit. Delete it and try again.", tyCyr: "Klaviaturani lotin harflariga o'tkazing.|Переключите клавиатуру на латиницу.|Switch your keyboard to Latin letters.",
  // Der · Die · Das
  adSub: "Takrorsiz {n} ta ot. Artiklni o'zingiz yozing yoki tezlikka o'ynang.|{n} существительных без повторов. Пишите артикль сами или играйте на скорость.|{n} nouns, no repeats. Type the article yourself or play against the clock.",
  adType: "Artiklni yozish|Пишем артикль|Type the article", adTypeD: "Har so'zga {s} soniya|{s} секунд на слово|{s} seconds per word", adCalmD: "Tugmani tanlaysiz, vaqt yo'q|Выбираете кнопку, без времени|Pick a button, no timer", adCnt: "Nechta so'z|Сколько слов|How many words",
  adDone: "{m} / {n} ishlandi|Пройдено {m} из {n}|{m} of {n} done", adAll: "Hammasi|Все|All", adRule: "Ishlangan so'zlar ro'yxat tugaguncha qayta chiqmaydi.|Пройденные слова не повторяются, пока список не закончится.|Words you've done don't come back until the list is finished.",
  adTime: "Vaqt tugadi|Время вышло|Time's up", adYou: "Siz yozdingiz: {x}|Вы написали: {x}|You typed: {x}", adHow: "der, die yoki das? Uchta harfni yozing.|der, die или das? Напишите три буквы.|der, die or das? Type the three letters.",
  // imtihon xatolari
  exmR: "{m} ta savoldan {n} tasi to'g'ri|Верных ответов: {n} из {m}|{n} of {m} correct", exmAll: "Imtihonga qaytish|К экзамену|Back to the exam"
});

/* ---------- 1) XATOLAR USTIDA ISHLASH ----------
   Har bo'limning o'z xatolari bor (umumiy «Xatolarim» sahifasi 2026-12-29 da olib tashlandi). Qoida bitta: savolga OXIRGI javob noto'g'ri bo'lsa — xato,
   to'g'ri javob berilishi bilan ro'yxatdan chiqadi. Hammasi saqlangan natijalardan (ATT, EXATT) hisoblanadi, shuning uchun telefon va kompyuterda bir xil. */
const mxMap = (f, key = x => x.id, att = mine()) => { const m = new Map(); [...att].reverse().forEach(a => { if (f(a)) (a.answers || []).forEach(x => { const k = key(x); if (k != null) { m.delete(k); m.set(k, !!x.ok) } }) }); return m };
const mxWrong = m => [...m].filter(x => !x[1]).map(x => x[0]).reverse();   // eng yangi xato birinchi
const secOf = a => ['grammar', 'lesen', 'saetze', 'hoeren', 'artikel', 'exam', 'live', 'bonus'].includes(a.mode) ? a.mode : 'vocab';
// grammatika savolini id dan topish: g<dars>-m<n> (tanlash), g<dars>-f<n> (to'ldirish), Momente — oxirida "m", Menschen A2 — "b"
function gQ(id) {
  const m = /^g(\d+)-([mf])(\d+)([mb]?)$/.exec(id || ''); if (!m) return null;
  const u = +m[1], b = ({ m: 'm1.', b: 'a2.' }[m[4]] || 'a1.') + (u > 12 ? 2 : 1), mc = m[2] == 'm', q = lnG(b, u)?.[mc ? 'mc' : 'fill']?.[+m[3]]; if (!q) return null;
  const acc = mc ? [q[1][q[2]]] : q[1].split('|'); return { id, b, u, q: q[0], a: acc[0], acc, o: mc ? q[1] : null };
}
const mxVoc = x => typeof x.id == 'number' && WMAP[x.id] ? x.id : null, mistakeIds = att => mxWrong(mxMap(a => secOf(a) == 'vocab', mxVoc, att));   // att — yangidan eskiga
const mxQuiz = (qs, o) => { QZ = { qs: shuffle(qs), o: { mist: 1, units: new Set(), ...o }, i: 0, res: [], done: false }; location.hash = '#/quiz' };
const mxAsk = (w, d, o) => { const [f, to] = d.split('-'), it = { id: w.id, dir: d, q: w[f], a: w[to], acc: accepts(w[to], to), emoji: w.e }; return o ? Object.assign(it, mkOpts(w, o.pools, o.n, to)) : it };
const MIST = {
  vocab: { t: 'mxW', cap: 20, url: b => '#/vocab' + (b ? '/' + b : ''), row: w => [artHtml(w.de), esc(w[LANG] || w.uz)],
    list: b => mistakeIds().map(i => WMAP[i]).filter(w => !b || bookOf(w) == b),
    go(xs, b) { const L = LANG, ty = S.mode == 'type'; mxQuiz(xs.map((w, i) => mxAsk(w, ty || i % 2 ? L + '-de' : 'de-' + L, ty ? null : { pools: [bookWords(bookOf(w)), WORDS], n: Math.max(4, S.n) - 1 })), { kind: 'mist', mode: ty ? 'type' : 'choice', lang: L, dir: 'mix', book: bookOf(xs[0]), url: this.url(b) }) } },
  grammar: { t: 'mxQ', cap: 10, url: b => '#/grammar' + (b ? '/' + b : ''), row: q => [esc(q.q).replace('___', `<u>${esc(q.a)}</u>`), 'L' + q.u],
    list: b => mxWrong(mxMap(a => a.mode == 'grammar')).map(gQ).filter(q => q && (!b || q.b == b)),
    go(xs, b) { mxQuiz(xs.map(q => ({ id: q.id, dir: 'g', q: q.q, a: q.a, acc: q.acc, emoji: '', ...(q.o ? { opts: shuffle(q.o.slice()) } : {}) })), { kind: 'grammar', book: xs[0].b, url: this.url(b) }) } },
  lesen: { t: 'mxW', cap: 20, url: b => '#/lesen' + (b ? '/' + b : ''), row: w => [esc(w.de), esc(w[LANG] || w.uz)],
    list: b => mxWrong(mxMap(a => a.mode == 'lesen')).map(i => LWMAP[i]).filter(w => w && (!b || w.id.startsWith(`L${b}:`))),
    go(xs, b) { const L = LANG, all = allLesenWords(); mxQuiz(xs.map((w, i) => mxAsk(w, i % 2 ? L + '-de' : 'de-' + L, { pools: [lWords(w.id.slice(1).split(':')[0], w.u), all, WORDS], n: 5 })), { kind: 'lesen', mode: 'choice', lang: L, dir: 'mix', book: xs[0].id.slice(1).split(':')[0], url: this.url(b) }) } },
  hoeren: { t: 'mxA', cap: 8, url: () => '#/hoeren', row: h => [esc(cut(h.lines.map(x => x[1]).join(' '), 90)), `${BMAP[h.lv]?.level || ''} ${'★'.repeat(h.d)}`],
    list: () => [...new Set(mxWrong(mxMap(a => a.mode == 'hoeren')).map(i => String(i).split('q')[0]))].map(i => HRM[i]).filter(Boolean),
    go(xs) { hrStart(xs, { ...hrOpt(), types: ['mc', 'fill'], cnt: 0, mist: true }) } },
  saetze: { t: 'mxS', get cap() { return tyOpt().n }, url: () => '#/saetze', row: x => [esc(x.de), esc(x[LANG] || x.uz)],
    list: () => [...new Set(mxWrong(mxMap(a => a.mode == 'saetze', x => tyItem(x.id)?.id)))].map(tyItem).filter(Boolean),
    go(xs) { tyStart(xs, { r: tyOpt().r, lang: tyLang(), mist: 1 }) } },
  artikel: { t: 'mxN', cap: 30, url: () => '#/artikel', row: x => [artHtml(x.art + ' ' + x.noun), esc(x.w[LANG] || x.w.uz)],
    list: () => { const m = new Map(artAll().map(x => [x.noun, x])); return mxWrong(mxMap(a => a.mode == 'artikel', x => artKey(x.id))).map(k => m.get(k)).filter(Boolean) },
    go(xs) { artStart(xs) } },
  exam: { t: 'mxQ', cap: 10, url: () => '#/exam', row: x => [x.it.k == 'mc' ? esc(x.it.q).replace(/_{2,}/, `<u>${esc(x.it.o[x.it.a])}</u>`) : esc(cut(x.it.h || x.it.x, 80)), x.it.k == 'mc' ? '' : 'Lesen'],
    list: () => { const m = new Map(); [...EXATT].reverse().forEach(a => (a.answers || []).forEach(x => { if (EX.it[x.id]) { m.delete(x.id); m.set(x.id, +x.sc >= 1) } })); return mxWrong(m).map(id => ({ id, it: EX.it[id] })) },
    go(xs) { EXM = { xs: shuffle(xs.slice()), i: 0, a: undefined, res: [], t0: Date.now() }; location.hash = '#/exam/x' } }
};
// bo'lim tepasidagi kartochka. b — faqat shu darslik xatolari
function mistBox(k, b = '') {
  const M = MIST[k], xs = M.list(b), n = xs.length; if (!n && !(k == 'exam' ? EXATT : mine()).some(a => secOf(a) == k)) return '';
  return `<section class="card mx${n ? '' : ' mx0'}"><span class="mx-i">${ic(n ? 'fix' : 'check')}</span><div class="mx-t"><b>${t('mistCard')}</b><small>${n ? t('mxSub', { x: t(M.t, { n }) }) + (n > M.cap ? ' ' + t('mxCap', { n: M.cap }) : '') : t('mx0')}</small></div>${n ? `<button type="button" data-mx="${k}" data-b="${b}">${t('rmStart')}</button>
  <details class="mx-l"><summary>${t('mxL')}${ic('chev')}</summary><ul>${xs.slice(0, 60).map(x => { const [l, r] = M.row(x); return `<li><span lang="de">${l}</span><small>${r}</small></li>` }).join('')}</ul>${n > 60 ? `<p class="mute">${t('mxMore', { n: n - 60 })}</p>` : ''}</details>` : ''}</section>`;
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-mx]'); if (!b) return; const M = MIST[b.dataset.mx], xs = M.list(b.dataset.b || '').slice(0, M.cap); if (xs.length) { hap('tap'); M.go(xs, b.dataset.b || '') } });

/* ---------- 2) GAPLAR (#/saetze): yozib o'rganish ----------
   Ikki qism: So'zlar (bazadagi lug'at, takrorsiz, A1.1–A1.2) va Gaplar (saetze.js — A1, saetze2.js — A2; id s<dars>-<n>, ovozi audio/s/<id>.mp3).
   3 bosqich: 1) xira matn ustidan yozish  2) eshitib yozish  3) tarjima. 3-bosqich darrov emas, keyingi gapdan so'ng chiqadi — yodda qolgani tekshirilsin.
   Natijaga faqat 3-bosqichning birinchi urinishi yoziladi: attempts mode 'saetze', javob { id, d:'s', k:'wr', q, a, g, ok, h? }; so'z id si w<lug'at id>.
   Xato hisoblanadi: noto'g'ri harf yoki tugallanmagan so'z (qo'shni tugma bosilib ketgani — xato emas, dem/den bundan mustasno), yordam olish. */
const TY_LV = ['a1.1', 'a1.2', 'a2.1', 'a2.2'];
const SZ2L = Object.entries(window.SAETZE2 || {}).flatMap(([lv, us]) => Object.entries(us).flatMap(([u, xs]) => xs.map((l, i) => { const [de, uz, ru, en] = l.split('¦').map(x => x.trim()), id = `s${u}-${i + 1}`; return { id, lv, u: +u, de, uz, ru, en, au: `audio/s/${id}.mp3` } })));
const SZ2M = Object.fromEntries(SZ2L.map(s => [s.id, s]));
const SNT = id => { const s = SZ2M[id] || SZM[id]; if (s && !s.au) s.au = `audio/s/${id}.mp3`; return s || null };
let TYW = null, TYWM = null, TYSC = null, WLV = null;
// lug'atda bor darajalar (BOOKS dan: a1.1, a1.2 …) — yangi darajadagi kitob qo'shilsa, bu yerda ham, Der·Die·Das'da ham o'zi paydo bo'ladi
const wLv = w => (BMAP[bookOf(w)]?.level || 'A1.1').toLowerCase(), wLvs = () => WLV || (WLV = [...new Set(BOOKS.filter(b => !b.soon).map(b => b.level.toLowerCase()))].sort());
function tyVocab() {   // lug'at takrorsiz: bir so'z ikki kitobda bo'lsa, bir marta (past darajada). TYWM: istalgan so'z id si → shu yozuv
  // "das Essen" va "essen" boshqa-boshqa so'z; "Deutschland" va "(das) Deutschland" — bitta (ma'nosi ham mos kelsa); "guten Morgen" = "Guten Morgen!"
  if (TYW) return TYW; const seen = new Map(), out = [], same = (x, a, w) => x.a && a ? x.a == a : (!x.a && !a) || [...wMean(w)].some(k => wMean(x.w).has(k)); TYWM = {};
  for (const lv of wLvs()) for (const w of WORDS) {
    if (wLv(w) != lv) continue; const de = optDe(w.de).replace(/^\([^)]*\)\s*/, ''), a = (/^(der|die|das) (?=[A-ZÄÖÜ])/.exec(de) || [])[1] || '', b = de.replace(/^(der|die|das) (?=[A-ZÄÖÜ])/, ''), k = (/^[A-ZÄÖÜ]\S*$/.test(b) && !/[!?.]$/.test(b) ? 'N:' : '') + tyClean(b).replace(/^sich(?=.)/, '');
    if (de.length > 36 || de.length < 2 || /\/|…|\.\.|-$|^-|,.*,/.test(de)) continue;
    const g = seen.get(k) || [], alt = a ? [] : (seen.get(k.startsWith('N:') ? k.slice(2) : 'N:' + k) || []).filter(y => !y.a); let x = [...g, ...alt].find(y => same(y, a, w)); if (!x) { x = { a, id: 'w' + w.id, lv, u: w.u, w, de, uz: w.uz, ru: w.ru, en: w.en, e: w.e, au: `audio/w/${w.id}.mp3` }; seen.set(k, [...g, x]); out.push(x) } TYWM[w.id] = x;
  }
  return TYW = out;
}
const tyItem = id => /^w\d+$/.test(id) ? (tyVocab(), TYWM[+id.slice(1)] || null) : SNT(id);
const tySents = lv => [...SZL.map(s => SNT(s.id)), ...SZ2L].filter(s => !lv || s.lv == lv);
const tyPool = (part, lv) => part == 'w' ? tyVocab().filter(x => x.lv == lv) : tySents(lv);
function tyStats() {   // id → { r, w, n (necha marta ishlangan), last }
  const att = mine(), key = ME + '|' + att.length + '|' + (att[0]?.id ?? ''); if (TYSC?.key == key) return TYSC.st; const st = {};
  [...att].reverse().forEach(a => { if (a.mode == 'saetze') (a.answers || []).forEach(x => { const id = tyItem(x.id)?.id; if (!id) return; const s = st[id] || (st[id] = { r: 0, w: 0, n: 0, last: null }); s.n++; x.ok ? s.r++ : s.w++; s.last = !!x.ok }) });
  TYSC = { key, st }; return st;
}
// navbat: avval ishlanmaganlar (osondan qiyinga), ro'yxat tugasa — eng kam ishlanganlar
function tyQueue(xs, n) { const st = tyStats(), r = new Map(xs.map(x => [x, Math.random()])); return xs.slice().sort((a, b) => (st[a.id]?.n || 0) - (st[b.id]?.n || 0) || a.u - b.u || r.get(a) - r.get(b)).slice(0, n) }
const tyOpt = () => { const o = LS('mz_ty', null) || {}, d = lvB(planToday()?.b || 'a1.1'); return { part: o.part == 'w' ? 'w' : 's', lw: o.lw || d, ls: o.ls || d, r: o.r == 1 ? 1 : 3, n: [3, 5, 10, 20].includes(o.n) ? o.n : 5, lang: o.lang || '', spd: o.spd || 1 } };
const tyLang = () => tyOpt().lang || LANG;
const tyPut = x => jset('mz_ty', { ...tyOpt(), ...x });
function tyHome() {
  const o = tyOpt(), st = tyStats(), W = tyVocab(), all = tySents(), P = o.part, LV = P == 'w' ? wLvs() : TY_LV, lv = LV.includes(P == 'w' ? o.lw : o.ls) ? (P == 'w' ? o.lw : o.ls) : LV[0], L = tyLang();
  const kn = xs => xs.filter(x => st[x.id]?.last).length, pool = tyPool(P, lv), fresh = pool.filter(x => !st[x.id]).length, known = kn(W) + kn(all);
  const part = (k, i, ttl, sub) => `<button type="button" class="ty-p${P == k ? ' on' : ''}" data-ty="part" data-v="${k}" aria-pressed="${P == k}"><span>${ic(i)}</span><b>${ttl}</b><small>${sub}</small></button>`;
  const seg = (k, vs, cur, lb) => `<div class="seg2">${vs.map(v => `<button type="button" class="${cur == v ? 'on' : ''}" data-ty="${k}" data-v="${v}" aria-pressed="${cur == v}">${lb ? lb(v) : v}</button>`).join('')}</div>`;
  const qt = (v, ttl, sub) => `<button type="button" class="qt${o.r == v ? ' on' : ''}" data-ty="r" data-v="${v}" aria-pressed="${o.r == v}"><b>${ttl}</b><small>${sub}</small></button>`;
  app.innerHTML = `${sHead('saetze', 'Sätze', t('szT'), t('tySub'), tile(`${known}<small>/${fmtN(W.length + all.length)}</small>`, t('pMast2')))}
  ${mistBox('saetze')}
  <div class="ty-ps">${part('w', 'words', t('tyPw'), t('tyPwS', { n: fmtN(W.length) }))}${part('s', 'sent', t('tyPs'), t('tyPsS', { n: fmtN(all.length) }))}</div>
  <div class="card"><h2>${t('artLv')}</h2>${lvTiles(LV.map(l => { const xs = tyPool(P, l); return [l, l.toUpperCase(), kn(xs), xs.length] }), lv, 'ty', 'lv')}
  <h2>${t('tyMd')}</h2><div class="qtg two">${qt(3, t('ty3'), t('ty3S'))}${qt(1, t('ty1'), t('ty1S'))}</div>
  <div class="sz-2col"><div><h2>${t('tyCnt')}</h2>${seg('n', [3, 5, 10, 20], o.n)}</div><div><h2>${t('tyFrom')}</h2>${seg('lang', LANGS, L, v => ({ uz: "O'zbek", ru: 'Русский', en: 'English' })[v])}</div></div>
  <p class="row go-bar"><span class="mute">${fresh ? t('tyNew', { n: fresh }) : t('tyAllD')}</span><button type="button" id="tyGo">${t('rmStart')}</button></p></div>`;
  app.onclick = e => { const b = e.target.closest('[data-ty]'); if (!b) return; const k = b.dataset.ty, v = b.dataset.v, x = {}; if (k == 'lv') x[P == 'w' ? 'lw' : 'ls'] = v; else x[k] = k == 'n' || k == 'r' ? +v : v; tyPut(x); hap('tap'); const y = scrollY; tyHome(); scrollTo(0, y) };
  $('#tyGo').onclick = () => tyStart(tyQueue(pool, o.n), { r: o.r, lang: L, lv, part: P });
}
// daraja kartochkalari: [qiymat, nom, bajarilgan, jami]
const lvTiles = (xs, cur, d, k) => `<div class="lvg n${xs.length}">${xs.map(([v, n, m, all]) => `<button type="button" class="lvt${v == cur ? ' on' : ''}" data-${d}="${k}" data-v="${v}" aria-pressed="${v == cur}"><b>${n}</b><small>${m} / ${all}</small><span class="bar"><i style="width:${all ? Math.max(m ? 3 : 0, Math.round(100 * m / all)) : 0}%"></i></span></button>`).join('')}</div>`;

let TY = null, TYA = null;
// iPhone klaviaturani faqat bosish paytidagi fokusda ochadi: vaqtincha maydonga fokus beriladi, sahifa chizilgach asl maydonga o'tadi
function kbHold() { if (!matchMedia('(pointer:coarse)').matches) return; let f = $('#kbH'); if (!f) { f = document.createElement('input'); f.type = 'text'; f.id = 'kbH'; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.setAttribute('autocapitalize', 'none'); document.body.appendChild(f) } f.focus({ preventScroll: true }) }
const kbOff = () => { const f = document.activeElement; if (f?.matches?.('#tyI,#adI,#kbH')) f.blur(); $('#kbH')?.remove(); document.body.classList.remove('kb') };   // maydon sahifadan olib tashlansa focusout kelmaydi: klaviatura va pastki menyuni o'zimiz qaytaramiz
const kbFree = I => { I.focus({ preventScroll: true }); $('#kbH')?.remove() };
// bitta audio elementi: bosish paytida bir marta ochilgach, iPhone keyingi ovozlarga ham ruxsat beradi
function tySound(src, txt, rate = 1, mute) {
  try { speechSynthesis.cancel() } catch { } const a = TYA || (TYA = new Audio()), on = () => $('#tyP')?.classList.toggle('on', !a.paused && !a.muted); let fb = false;
  const bad = () => { if (fb || mute) return; fb = true; if (window.speechSynthesis) speak(txt, rate * .95); else if (TY && !TY.done) tyMsg(t('hrAudioErr'), 1) };
  a.pause(); a.onplay = a.onpause = a.onended = on; a.onerror = bad; a.muted = !!mute; a.defaultPlaybackRate = rate; a.src = src; a.playbackRate = rate;
  a.play()?.then(() => { if (mute) { a.pause(); a.muted = false } }).catch(e => { if (mute) a.muted = false; else if (e.name != 'AbortError' && e.name != 'NotAllowedError') bad() });
}
const tyClean = s => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const TYALT = { ä: ['ä', 'ae'], ö: ['ö', 'oe'], ü: ['ü', 'ue'], ß: ['ß', 'ss'], é: ['é', 'e'] };
// so'zlar: ch — belgilar, sl — yoziladigan belgilar o'rni (tinish belgilari yozilmaydi, o'zi turadi)
const tyParse = s => s.normalize('NFC').split(/\s+/).map(w => { const ch = [...w]; return { ch, sl: ch.flatMap((c, j) => /[\p{L}\p{N}]/u.test(c) ? [j] : []) } });
// yozilgan bo'lak so'zga qancha mos: n — to'g'ri harflar, half — ä o'rniga "a" yozildi va "e" kutilyapti, bad — noto'g'ri qolgani
function tyMatch(w, tok) {
  let i = 0, n = 0; while (i < tok.length && n < w.sl.length) {
    const c = w.ch[w.sl[n]].toLowerCase(), al = TYALT[c] || [c], h = al.find(a => tok.startsWith(a, i)); if (h) { i += h.length; n++; continue }
    const r = tok.slice(i); return r.length == 1 && al.some(a => a.length > 1 && a[0] == r) ? { n, half: r, bad: '' } : { n, half: '', bad: r };
  } return { n, half: '', bad: tok.slice(i) };
}
// qo'shni tugma bosilib ketishi xato hisoblanmaydi (y/z — klaviatura farqi). m va n qo'shni bo'lsa ham dem/den xatosi hisoblanadi
const KBN = (() => { const m = {}, R = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'], off = [0, .25, .75], P = R.flatMap((r, y) => [...r].map((c, x) => [c, x + off[y], y])); P.forEach(([c, x, y]) => m[c] = P.filter(([d, a, b]) => d != c && Math.abs(a - x) <= 1.01 && Math.abs(b - y) <= 1).map(d => d[0]).join('')); m.y += 'z'; m.z += 'y'; m.m = m.m.replace('n', ''); m.n = m.n.replace('m', ''); return m })();

function tyStart(xs, o = {}) {
  xs = xs.map(x => x && (x.au ? x : SNT(x.id))).filter(Boolean); if (!xs.length) return; const steps = [], r = o.r == 1 ? 1 : 3;
  if (r == 3) xs.forEach((_, i) => { steps.push([i, 1], [i, 2]); if (i) steps.push([i - 1, 3]); if (i == xs.length - 1) steps.push([i, 3]) }); else xs.forEach((_, i) => steps.push([i, 3]));
  TY = { o: { ...o, r, lang: o.lang || LANG }, xs, steps, i: 0, res: [], ms: 0, t0: Date.now(), first: true };
  kbHold(); tySound(xs[0].au, xs[0].de, 1, r == 1); app.onclick = null;
  if (location.hash == '#/saetze/play') tyPage(); else location.hash = '#/saetze/play';
}
function tyPage() {
  if (!TY) return location.hash = '#/saetze'; const Z = TY, B = (id, i, l) => `<button type="button" class="ty-b" id="${id}" data-kb title="${l}" aria-label="${l}">${ic(i)}</button>`;
  app.innerHTML = `<div class="ty" id="ty"><div class="ty-top"><b id="tyN"></b><span class="ty-rs" id="tyS" aria-hidden="true"${Z.o.r == 1 ? ' hidden' : ''}><i></i><i></i><i></i></span><span class="sp"></span><span class="chip" id="tyT">0:00</span><button type="button" class="alt sm" id="tyEnd" data-kb>${t('szFinish')}</button></div>
  <div class="bar"><i id="tyBar"></i></div>
  <div class="card ty-c"><p class="ty-k" id="tyK"></p><div class="ty-q" id="tyQ"></div>
  <div class="ty-box" id="tyBox"><div class="ty-l" id="tyL" lang="de" aria-hidden="true"></div><input type="text" id="tyI" lang="de" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="next" aria-label="${t('tyR3')}" aria-describedby="tyM"><span class="ty-tap" aria-hidden="true">${t('tyTap')}</span></div>
  <p class="ty-m" id="tyM" role="status"></p>
  <div class="ty-u" id="tyU">${['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" class="ty-b" data-um="${c}" data-kb lang="de" tabindex="-1">${c}</button>`).join('')}<span class="sp"></span><small id="tyW"></small>${B('tyH', 'bulb', t('tyHintB'))}${B('tyX', 'again', t('tyClr'))}</div>
  <div class="ty-f" id="tyF" hidden></div></div></div>`;
  const I = $('#tyI'), box = $('#tyBox'), end = () => { const n = I.value.length; if (I.selectionStart != n || I.selectionEnd != n) try { I.setSelectionRange(n, n) } catch { } };
  I.oninput = tyInput; I.onclick = end; I.onfocus = () => { box.classList.add('fo'); end() }; I.onblur = () => box.classList.remove('fo');
  I.onkeydown = e => { if (e.key == 'Enter') { e.preventDefault(); if (TY?.done) tyNext() } else if (['ArrowLeft', 'ArrowUp', 'Home'].includes(e.key)) e.preventDefault() };
  box.onclick = () => I.focus(); $('#tyH').onclick = tyHint; $('#tyX').onclick = () => { if (!Z.done) { I.value = ''; Z.st = []; Z.cur = 0; Z.bad = -1; tyDraw(); tyMsg('') } I.focus() }; $('#tyEnd').onclick = () => tySave();
  document.onkeydown = e => { if (location.hash != '#/saetze/play' || !TY) return document.onkeydown = null; if (e.target === I || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key == 'Enter' && TY.done && e.target.tagName != 'BUTTON') { e.preventDefault(); tyNext() } else if (e.key.length == 1 && e.key != ' ') I.focus() };
  tyStep(); kbFree(I);
}
const tyMsg = (x, bad) => { const m = $('#tyM'); if (m) { m.className = 'ty-m' + (bad ? ' bad' : ''); m.textContent = x } };
const tyTr = (Z, it = Z.it) => it[Z.o.lang] || it.uz;
const tyPlayB = big => `<button type="button" class="hr-play${big ? '' : ' s'}" id="tyP" data-kb aria-label="${t('tyPlay')}">${ic('vol')}</button>`;
function tyStep() {
  const Z = TY, [i, r, ag] = Z.steps[Z.i], it = Z.xs[i]; clearTimeout(Z.tm); Object.assign(Z, { it, r, ag, done: false, D: tyParse(it.de), errs: [], hint: 0, hl: {}, st: [], cur: 0, bad: -1, sh: '', ts: Date.now() }); Z.W = Z.D.filter(w => w.sl.length);
  const L = $('#tyL'), Q = $('#tyQ'), I = $('#tyI'), q = `<span class="ty-tr" lang="${Z.o.lang}">${esc(tyTr(Z))}</span>`, say = () => { tySound(it.au, it.de, tyOpt().spd); I.focus() };
  L.className = 'ty-l r' + r; L.innerHTML = Z.D.map(w => `<span class="tw">${w.ch.map((c, j) => w.sl.includes(j) ? `<i class="tl">${esc(c)}</i>${j == w.sl[w.sl.length - 1] ? '<i class="tx"></i>' : ''}` : `<b class="tp">${esc(c)}</b>`).join('')}</span>`).join(' ');
  const els = [...L.children]; Z.D.forEach((w, k) => { w.el = els[k]; w.l = [...els[k].querySelectorAll('.tl')]; w.x = els[k].querySelector('.tx') });
  const am = r == 3 && it.w ? tyAmb(it, Z.o.lang) : 0; if (am) { const k = Z.W.length > 1 && /^(der|die|das)$/.test(tyClean(Z.W[0].ch.join(''))) ? 1 : 0; Z.hl[k] = Math.min(am, Z.W[k].l.length) }   // tarjimasi bir xil boshqa so'z ham bor: birinchi harf ko'rsatiladi
  $('#tyK').textContent = t(ag ? 'tyRA' : 'tyR' + r); if (r > 1 && /^(der|die|das) /.test(it.de) && it.w) $('#tyK').insertAdjacentHTML('beforeend', ` <small>${t('tyArtN')}</small>`);
  Q.className = 'ty-q r' + r; Q.innerHTML = r == 2 ? `${tyPlayB(1)}<button type="button" class="ty-sp" id="tySpd" data-kb title="${t('tySpd')}" aria-label="${t('tySpd')}">${tyOpt().spd}×</button><button type="button" class="ty-ne" id="tyNe" data-kb>${t('tyNoEar')}</button>` : `${r == 1 ? tyPlayB() : ''}${it.e && r == 3 ? em(it.e) : ''}${q}`;
  if ($('#tyP')) $('#tyP').onclick = say; if ($('#tySpd')) $('#tySpd').onclick = e => { tyPut({ spd: tyOpt().spd == 1 ? .75 : 1 }); e.currentTarget.textContent = tyOpt().spd + '×'; say() };
  if ($('#tyNe')) $('#tyNe').onclick = () => { Z.mute = 1; Z.done = true; tyNext(); I.focus() };
  $('#tyBox').className = 'ty-box' + (document.activeElement === I ? ' fo' : ''); $('#tyF').hidden = true; $('#tyU').hidden = false; $('#tyH').hidden = r == 1; tyMsg(''); I.value = '';
  $('#tyN').innerHTML = `${ic('check')}${Z.res.length} / ${Z.xs.length}`; $('#tyBar').style.width = 100 * Z.i / Z.steps.length + '%'; $('#tyS').querySelectorAll('i').forEach((x, j) => x.className = j < r ? 'on' : '');
  tyDraw(); if (r < 3 && !Z.first) tySound(it.au, it.de, r == 2 ? tyOpt().spd : 1); Z.first = false;
  const nx = Z.steps.slice(Z.i + 1).map(s => Z.xs[s[0]]).find(x => x != it); if (nx) fetch(nx.au).catch(() => { });   // keyingi ovoz oldindan yuklanadi
}
// tarjimasi shu so'zniki bilan bir xil boshqa so'z bo'lsa (uchrashmoq: treffen / sich treffen …), nechta harf ko'rsatish kerak. Yozuvi va uzunligi ham bir xil bo'lsa (bahor: Frühling / Frühjahr) — farqi ko'ringuncha
let TYAM = {};
const tyMean = (x, L) => String(x[L] || '').replace(/\(.*?\)/g, ' ').split(/[\/;,]/).map(norm).filter(k => k.length > 1);
function tyAmb(it, L) {
  if (!TYAM[L]) { const m = {}; tyVocab().forEach(x => tyMean(x, L).forEach(k => (m[k] = m[k] || new Set()).add(x))); TYAM[L] = m }
  const bare = x => tyClean(x.de.replace(/^(der|die|das) /, '')), b = bare(it); let n = 0;
  tyMean(it, L).forEach(k => TYAM[L][k]?.forEach(x => { if (x === it) return; const c = bare(x); let i = 0; if (c.length == b.length && c != b && x[L].toLowerCase() == it[L].toLowerCase()) while (b[i] == c[i]) i++; n = Math.max(n, 1 + i) }));
  return n;
}
function tyDraw() {
  const Z = TY; Z.W.forEach((w, k) => {
    const s = Z.st[k] || { n: 0, half: '', bad: '' }, cur = k == Z.cur && !Z.done, pos = s.n + s.half.length + s.bad.length, hl = Z.hl[k] || 0, put = (el, cl, tx) => { if (el.className != cl) el.className = cl; if (el.textContent != tx) el.textContent = tx };
    w.el.className = 'tw' + (s.full ? ' ok' : s.bad ? ' bad' : '') + (cur ? ' cur' : '');
    w.l.forEach((el, j) => { const c = w.ch[w.sl[j]], b = j - s.n, no = b >= 0 && b < s.bad.length, hf = s.half && !b; put(el, 'tl' + (b < 0 ? ' on' : hf ? ' hf' : no ? ' no' : '') + (j < hl ? ' hi' : '') + (cur && j == pos ? ' cr' : ''), hf ? s.half : no ? s.bad[b] : c) });
    put(w.x, 'tx' + (cur && pos >= w.l.length ? ' cr' : ''), s.bad.slice(Math.max(0, w.l.length - s.n)).slice(0, 8));
  });
  const n = Z.st.filter(s => s?.full).length; $('#tyW').textContent = Z.W.length > 1 ? t('tyWds', { n, m: Z.W.length }) : '';
}
function tyInput(e) {
  const Z = TY, I = $('#tyI'); if (!Z || Z.done) { I.value = ''; return }
  const raw = I.value.normalize('NFC').replace(/^\s+/, ''); if (/[\u0400-\u04FF]/.test(raw)) { I.value = raw.replace(/[\u0400-\u04FF]+/g, ''); return tyMsg(t('tyCyr'), 1) }
  // so'z to'liq yozilsa, probelsiz ham keyingisiga o'tiladi: qo'shimcha harflar keyingi so'zniki. Probel bosilsa ham bo'ladi. Maydondagi matnga tegilmaydi (o'chirish va telefon klaviaturasi buzilmasin)
  const P = raw.split(/\s+/).filter((x, i, a) => !x || i == a.length - 1 || tyClean(x)), st = []; let k = 0, short = false, s;
  for (; ; k++) { const w = Z.W[k], last = k == Z.W.length - 1; let tok = tyClean(P[k]); s = tyMatch(w, tok);
    if (!last && s.n == w.l.length && !s.half && !(s.bad && tyTail(w, Z.W[k + 1], s.bad))) { if (s.bad) { const r = s.bad; tok = tok.slice(0, -r.length); P.splice(k, 1, tok, r); s = tyMatch(w, tok) } else if (k == P.length - 1) P.push('') }
    s.tok = tok; s.full = s.n == w.l.length && !s.bad && !s.half; st[k] = s; if (k == Z.W.length - 1 || k >= P.length - 1) break; if (!s.full) { if (P[k + 1]) { P.splice(k, 2, P[k] + P[k + 1]); k--; continue } short = true; break } }
  const w = Z.W[k]; Z.st = st; Z.cur = k;
  if (short) {   // probel bosildi, lekin so'z tugamagan yoki xato: keyingi so'zga o'tilmaydi
    const v = I.value, cut0 = () => { if (I.value == v) I.value = P.slice(0, k + 1).join(' ') }; e.isComposing ? setTimeout(cut0, 0) : cut0(); if (!s.bad && Z.sh != k + s.tok) { Z.sh = k + s.tok; Z.errs.push({ k, tok: s.tok, slip: s.tok.length < 2 || w.l.length - s.n > 3 }) } tyShake(); tyMsg(s.bad ? tyWhy(k, s) : t('tySh'), 1);
  }
  if (s.bad) {
    const last = Z.errs[Z.errs.length - 1], exp = w.ch[w.sl[s.n]]?.toLowerCase(); if (Z.bad != k) { Z.errs.push({ k, tok: s.tok, slip: !!exp && (KBN[exp] || '').includes(s.bad[0]) }); hap('bad'); tyShake() } else if (last && s.tok.length > last.tok.length) last.tok = s.tok;
    Z.bad = k; if (!short) tyMsg(tyWhy(k, s), 1);
  } else { Z.bad = -1; if (!short) tyMsg('') }
  if (s.full && k == Z.W.length - 1) return tyDone(); tyDraw();
}
// "Mein" o'rniga "Meine": ortiqcha e keyingi so'zga to'g'ri kelmasa — bu shu so'zning xato qo'shimchasi
const tyTail = (w, nx, r) => { const c = nx.ch[nx.sl[0]].toLowerCase(); return r[0] == 'e' && c != 'e' && (/^((k|m|d|s)?ein|ihr|unser|euer)$/.test(tyClean(w.ch.join(''))) || !(KBN[c] || '').includes('e')) };
const tyShake = () => { const b = $('#tyBox'); b.classList.remove('sh'); void b.offsetWidth; b.classList.add('sh') };
function tyWhy(k, s) {   // xatoning sababi: umlaut, artikl/qo'shimcha, so'z tartibi, ortiqcha harf
  const Z = TY, w = Z.W[k], exp = w.ch[w.sl[s.n]]?.toLowerCase(), all = tyClean(w.ch.join(''));
  if (exp && ({ ä: 'a', ö: 'o', ü: 'u' })[exp] == s.bad[0]) return t('tyUm'); const ar = /^(der|die|das|den|dem|des|k?ein(e[nmrs]?)?|(mein|dein|sein|ihr|unser|euer)(e[nmrs]?)?)$/.test(all); if (!exp) return t('tyArtW');
  if (s.tok.length > 1 && Z.W.some((x, j) => j > k && !tyMatch(x, s.tok).bad)) return t('tyOrd');
  if (ar || (s.n >= 2 && w.l.length - s.n <= 2)) return t('tyArtW'); return t('tyNo');
}
function tyHint() {
  const Z = TY; if (!Z || Z.done) return $('#tyI')?.focus(); const k = Z.cur, n = Z.W[k].l.length, h = Z.hl[k] || 0, typed = Z.st[k]?.n || 0;
  if (h >= n) Z.W.forEach((w, j) => Z.hl[j] = w.l.length); else Z.hl[k] = h > typed || n - typed <= 2 || n <= 3 ? n : typed + 1; Z.hint++;
  tyDraw(); tyMsg(t(Z.W.every((w, j) => (Z.hl[j] || 0) >= w.l.length || Z.st[j]?.full) ? 'tyH3' : Z.hl[k] >= n ? 'tyH2' : 'tyH1')); $('#tyI').focus();
}
// xatolar: qo'shni tugma va (birinchi so'zda) boshqa to'g'ri so'z tartibi hisobga olinmaydi
const tyFails = Z => { const sl = Z.errs.filter(e => e.slip), n = Z.W.reduce((s, w) => s + w.l.length, 0); return [...Z.errs.filter(e => !e.slip && !(e.k == 0 && e.tok && Z.W.some((w, j) => j && !tyMatch(w, e.tok).bad))), ...(sl.length > 1 + n / 12 ? sl : [])] };
function tyDone() {
  const Z = TY, { it, r, ag } = Z, F = $('#tyF'), er = tyFails(Z), ok = !er.length && !Z.hint; Z.done = true; Z.ms += Math.min(Date.now() - Z.ts, 120000); tyDraw(); tyMsg(''); hap('ok'); $('#tyBox').classList.add('ok'); $('#tyU').hidden = true;
  if (r == 3) {
    const wr = {}; er.forEach(e => { if (e.tok) wr[e.k] = e.tok }); const word = w => w.ch.join('');
    if (!ag) { Z.res.push({ id: it.id, d: 's', k: 'wr', q: tyTr(Z), a: it.de, g: (Z.hint ? '💡 ' : '') + Z.D.map(w => wr[Z.W.indexOf(w)] || word(w)).join(' '), ok, ...(Z.hint ? { h: 1 } : {}) }); mqKeep(tyAtt(Z)); if (!ok) Z.steps.push([Z.xs.indexOf(it), 3, 1]) }
    $('#tyQ').insertAdjacentHTML('afterbegin', tyPlayB()); $('#tyP').onclick = () => { clearTimeout(Z.tm); tySound(it.au, it.de); $('#tyI').focus() }; tySound(it.au, it.de);
    F.innerHTML = ok ? `<p class="ok"><b>✓ ${t('tyOk')}</b></p>` : `<p class="bad">${Object.keys(wr).length ? `${t('tyBad')} ${Object.entries(wr).map(([k, x]) => `<span lang="de"><s>${esc(x)}</s> → <b>${esc(word(Z.W[k]).replace(/[^\p{L}\p{N}-]+$/u, ''))}</b></span>`).join(', ')}` : t('tyHinted')}</p>${ag ? '' : `<p class="mute">${t('tyBack')}</p>`}`;
    F.innerHTML += `<div class="ty-go">${ok ? '' : repLink(it.w ? it.w.id : it.id, it.w ? 'vocab' : 'saetze', { q: tyTr(Z), a: it.de, de: it.de, k: 'wr' })}<button type="button" class="cta" id="tyGo" data-kb>${t('plNext')}${ic('right')}</button></div>`; $('#tyGo').onclick = () => { tyNext(); $('#tyI')?.focus() };
  } else { F.innerHTML = r == 2 ? `<p class="ok"><b>✓</b> ${esc(tyTr(Z))}</p>` : `<p class="ok"><b>✓ ${t('tyOk')}</b></p>`; $('#tyQ').classList.add('off') }
  F.hidden = false; $('#tyBar').style.width = 100 * (Z.i + 1) / Z.steps.length + '%'; $('#tyN').innerHTML = `${ic('check')}${Z.res.length} / ${Z.xs.length}`;
  const wait = r == 1 ? 750 : r == 2 ? 1300 : ok ? 1900 : 0; if (wait) Z.tm = setTimeout(() => { if (TY === Z && Z.done && location.hash == '#/saetze/play') tyNext() }, wait);
}
function tyNext() { const Z = TY; if (!Z || !Z.done) return; clearTimeout(Z.tm); do Z.i++; while (Z.mute && Z.steps[Z.i]?.[1] == 2); if (Z.i >= Z.steps.length) return tySave(); tyStep() }
setInterval(() => { const el = $('#tyT'); if (el && TY) el.textContent = mmss(Math.round((TY.ms + (TY.done ? 0 : Math.min(Date.now() - TY.ts, 120000))) / 1000)) }, 1000);
async function tySave(quiet) {   // quiet: sahifadan chiqib ketilganda ishlangan qismi jimgina saqlanadi
  const Z = TY; if (!Z || Z.saving) return; Z.saving = true; clearTimeout(Z.tm); TYA?.pause(); document.onkeydown = null; TY = null; kbOff(); const url = Z.o.url || '#/saetze'; if (!Z.res.length) return quiet ? 0 : location.hash = url;
  await mqSave(tyAtt(Z), url, quiet);
}
const tyAtt = Z => ({ units: Z.o.mist ? `Sätze · ${t('mistCard')}` : `${(Z.o.lv || Z.xs[0].lv).toUpperCase()} · ${Z.o.part == 'w' ? 'Wörter' : 'Sätze'}${Z.o.les ? ' · L' + Z.o.les : ''}`, mode: 'saetze', direction: Z.o.lv || Z.xs[0].lv, total: Z.res.length, correct: Z.res.filter(x => x.ok).length, answers: Z.res, duration: Math.max(1, Math.round(Z.ms / 1000)) });
// Ilova yoki sahifa yopilib qolsa ham ishlangani yo'qolmasin: har javobdan keyin shu qurilmada saqlab turiladi, keyingi ochilishda (yoki internet qaytgach) bazaga yoziladi
const MQK = () => 'mz_mq_' + ME, mqDrop = () => { try { localStorage.removeItem(MQK()) } catch { } }, mqKeep = a => { if (ME && a.answers.length) jset(MQK(), { ...a, at: Date.now() }) };
async function mqFlush() {   // app.js DB.init dan chaqiriladi
  if (!ME || TY || ART) return; const d = LS(MQK(), null); if (!d?.answers?.length) return;
  const w = 90000 - (Date.now() - d.at); if (w > 0) return setTimeout(mqFlush, w + 500);   // boshqa oynada hozir ishlanayotgan bo'lishi mumkin
  mqDrop(); const { at, ...a } = d; try { await DB.save(a); Object.keys(LBC).forEach(x => delete LBC[x]) } catch { jset(MQK(), d) }
}
async function mqSave(a, url, quiet) { mqDrop(); try { const s = await (quiet ? DB.save(a) : withBusy(DB.save(a))); Object.keys(LBC).forEach(x => delete LBC[x]); if (quiet) return; FRESH = String(s.id); location.hash = '#/result/' + s.id } catch (e) { mqKeep(a); setTimeout(mqFlush, 95000); toast(t('saveErr') + e.message); if (!quiet) location.hash = url } }
// tugma bosilganda klaviatura yopilib qolmasin
document.addEventListener('mousedown', e => { if (e.target.closest?.('[data-kb],[data-um]')) e.preventDefault() });

/* ---------- 3) DER · DIE · DAS (#/artikel) ----------
   Hamma kitobdagi otlar bitta takrorsiz ro'yxatda, faqat daraja qoladi (ot qaysi darajada birinchi uchrasa — o'sha). 4 usul: yozish, blits, 3 jon, oddiy.
   Ishlangan so'z ro'yxat tugaguncha qayta chiqmaydi (artQueue). Natija: attempts mode 'artikel', direction usul nomi, javob id si a<so'z id>. */
let ADL = null, ADSC = null, ART = null;
const AD_SEC = 6, AD_IDLE = 5;   // yozish usulida har so'zga vaqt; ketma-ket shuncha so'zga hech narsa yozilmasa, o'yin to'xtab turadi
function artAll() {   // [{ id, noun, art, lv, w }]
  if (ADL) return ADL; artWords(''); const m = new Map();
  for (const lv of wLvs()) for (const w of WORDS) { if (wLv(w) != lv) continue; const n = nounOf(w); if (n && n.only != 'Pl' && !ARTAMB.has(n.noun) && !m.has(n.noun)) m.set(n.noun, { id: 'a' + w.id, noun: n.noun, art: n.art, lv, w }) }
  return ADL = [...m.values()];
}
const artKey = id => { const w = WMAP[+String(id).slice(1)], n = w && nounOf(w); return n ? n.noun : null };
const artOf = lv => artAll().filter(x => !lv || x.lv == lv);
function artStats() {   // ot → necha marta ishlangan
  const att = mine(), key = ME + '|' + att.length + '|' + (att[0]?.id ?? ''); if (ADSC?.key != key) { const st = {}; att.forEach(a => { if (a.mode == 'artikel') (a.answers || []).forEach(x => { const k = artKey(x.id); if (k) st[k] = (st[k] || 0) + 1 }) }); ADSC = { key, st } } return ADSC.st;
}
// joriy aylanish: eng kam ishlangan so'zlar "hali ishlanmagan" hisoblanadi, hammasi bir martadan ishlansa ro'yxat qaytadan boshlanadi
const artLeft = lv => { const st = artStats(), xs = artOf(lv), mn = Math.min(...xs.map(x => st[x.noun] || 0)); return xs.filter(x => (st[x.noun] || 0) == mn) };
function artQueue(lv, n) { const st = artStats(); return shuffle(artOf(lv).slice()).sort((a, b) => (st[a.noun] || 0) - (st[b.noun] || 0)).slice(0, n) }
const ARTS = () => { const o = LS('mz_art', null) || {}; return { lv: [...wLvs(), ''].includes(o.lv) ? o.lv : lvB(planToday()?.b || 'a1.1'), mode: ['type', 'blitz', 'lives', 'calm'].includes(o.mode) && o.v == 2 ? o.mode : 'type', tr: o.tr !== false, n: [10, 20, 30, 50].includes(o.n) ? o.n : 20, v: 2 } };
const artBest = m => LS('mz_artbest_' + ME + '_' + m, 0);
function artikelHome() {
  const o = ARTS(), M = (m, l, d) => `<button type="button" class="qt${o.mode == m ? ' on' : ''}" data-ao="mode" data-v="${m}" aria-pressed="${o.mode == m}"><b>${l}</b><small>${d}</small>${artBest(m) ? `<small>🏆 ${t('artBest')}: ${artBest(m)}</small>` : ''}</button>`;
  const lv = [...wLvs(), ''].map(l => { const all = artOf(l).length, left = artLeft(l).length; return [l, l ? l.toUpperCase() : t('adAll'), all - left, all] }), cur = lv.find(x => x[0] == o.lv), cnt = o.mode == 'type' || o.mode == 'calm';
  app.innerHTML = `${sHead('artikel', 'Der · Die · Das', t('artGame'), t('adSub', { n: artAll().length }))}
  ${mistBox('artikel')}
  <div class="card"><p class="art-leg">${[['der', 'artM'], ['die', 'artF'], ['das', 'artN']].map(([a, k]) => `<span><b class="a-${a}" lang="de">${a}</b> ${t(k)}</span>`).join('')}</p>
  <h2>${t('artLv')}</h2>${lvTiles(lv, o.lv, 'ao', 'lv')}
  <h2>${t('artMode')}</h2><div class="qtg four">${M('type', t('adType'), t('adTypeD', { s: AD_SEC }))}${M('blitz', t('artBlitz'), t('artBlitzD'))}${M('lives', t('artLives'), t('artLivesD'))}${M('calm', t('artCalm'), t('adCalmD'))}</div>
  ${cnt ? `<h2>${t('adCnt')}</h2><div class="seg2">${[10, 20, 30, 50].map(v => `<button type="button" class="${o.n == v ? 'on' : ''}" data-ao="n" data-v="${v}" aria-pressed="${o.n == v}">${v}</button>`).join('')}</div>` : ''}
  <p class="row" style="margin-bottom:0"><button type="button" class="pill${o.tr ? ' on' : ''}" data-ao="tr" data-v="${o.tr ? '' : 1}" aria-pressed="${o.tr}">${t('artShowTr')}</button></p>
  <p class="mute" style="font-size:.88rem;margin:10px 0 0">${t('adRule')}</p>
  <p class="row go-bar"><span class="mute">${t('adDone', { m: cur[2], n: cur[3] })}</span><button type="button" id="artGo">${t('rmStart')}</button></p></div>`;
  app.onclick = e => { const b = e.target.closest('[data-ao]'); if (!b) return; const s = ARTS(), k = b.dataset.ao, v = b.dataset.v; s[k] = k == 'tr' ? !!v : k == 'n' ? +v : v; jset('mz_art', s); hap('tap'); const y = scrollY; artikelHome(); scrollTo(0, y) };
  $('#artGo').onclick = () => artStart();
}
function artStart(mist) {
  const o = ARTS(), mode = mist ? 'type' : o.mode, cnt = mode == 'type' || mode == 'calm', xs = mist ? shuffle(mist.slice()) : artQueue(o.lv, cnt ? o.n : 999); if (!xs.length) return;
  ART = { o: { ...o, mode }, mist: !!mist, pool: xs, i: 0, res: [], score: 0, lives: 3, combo: 0, idle: 0, t0: Date.now(), end: mode == 'blitz' ? Date.now() + 60000 : 0, max: cnt ? xs.length : 9999, lock: false };
  if (mode == 'type') { kbHold(); tySound(`audio/w/${xs[0].w.id}.mp3`, '', 1, true) } app.onclick = null; if (location.hash == '#/artikel/play') artPlay(); else location.hash = '#/artikel/play';
}
const artTop = A => `<div class="art-top"><span>${A.o.mode == 'blitz' ? `⏱ <b id="artT">${Math.max(0, Math.ceil((A.end - Date.now()) / 1000))}</b>` : A.o.mode == 'lives' ? `<b id="artL">${'❤'.repeat(A.lives)}${'🤍'.repeat(3 - A.lives)}</b>` : `<b id="adN">${A.i + 1}</b> / ${A.max}`}</span><span>⭐ <b id="artS">${A.score}</b><span class="art-combo" id="adC">${A.combo > 2 ? ` 🔥×${A.combo}` : ''}</span></span></div>`;
function artPut(A, x, g) { const ok = g == x.art; A.lock = true; hap(ok ? 'ok' : 'bad'); A.res.push({ id: x.id, d: 'art', q: x.noun, a: x.art + ' ' + x.noun, g, ok }); if (ok) { A.combo++; A.score++ } else { A.combo = 0; if (A.o.mode == 'lives') A.lives-- } mqKeep(artAtt(A)); return ok }
function artPlay() {
  const A = ART; if (!A) return location.hash = '#/artikel'; if (A.o.mode == 'type') return artType(); const x = A.pool[A.i % A.pool.length];
  app.innerHTML = `<div class="card art-game">${artTop(A)}<div class="art-word" lang="de">${esc(x.noun)}</div><div class="mute art-tr">${A.o.tr ? esc(x.w[LANG] || x.w.uz) : ''}</div>
  <div class="art-btns">${['der', 'die', 'das'].map((a, i) => `<button type="button" class="art-b b-${a}" data-a="${a}"><small>${i + 1}</small>${a}</button>`).join('')}</div>
  <p id="artFb" class="art-fb"></p><p style="text-align:center;margin:0"><button type="button" class="alt sm" id="artStop" data-kb>${t('artStop')}</button></p></div>`;
  const pick = g => {
    if (A.lock) return; const ok = artPut(A, x, g);
    document.querySelectorAll('.art-b').forEach(b => { b.disabled = true; if (b.dataset.a == x.art) b.classList.add('right'); else if (b.dataset.a == g) b.classList.add('wrong') });
    $('#artFb').innerHTML = `<span class="${ok ? 'ok">✓' : 'bad">✗'}</span> ${artHtml(x.art + ' ' + x.noun)}`;
    setTimeout(() => { if (ART !== A) return; A.lock = false; A.i++; if (artOver()) return artEnd(); if (location.hash == '#/artikel/play') artPlay() }, ok ? 450 : 1300);
  };
  document.querySelectorAll('.art-b').forEach(b => b.onclick = () => pick(b.dataset.a));
  document.onkeydown = e => { if (location.hash != '#/artikel/play') return document.onkeydown = null; const k = { 1: 'der', 2: 'die', 3: 'das' }[e.key]; if (k) pick(k) };
  $('#artStop').onclick = () => artEnd();
  if (A.o.mode == 'blitz') { clearInterval(A.tm); A.tm = setInterval(() => { const left = Math.max(0, Math.ceil((A.end - Date.now()) / 1000)), el = $('#artT'); if (el) el.textContent = left; if (!left) { clearInterval(A.tm); if (!A.lock) artEnd(); else A.end = 0 } }, 250) }
}
const artOver = () => { const A = ART; return A.o.mode == 'blitz' ? Date.now() >= A.end : A.o.mode == 'lives' ? A.lives <= 0 : A.i >= A.max };
// ---- artiklni yozish: ot chiqadi, 3 ta harf yoziladi. Vaqt maydon fokusda bo'lgandagina ketadi (klaviatura yopilsa — to'xtab turadi) ----
const AD_CYR = { д: 'd', в: 'd', е: 'e', у: 'e', р: 'r', к: 'r', и: 'i', ш: 'i', а: 'a', ф: 'a', с: 's', ы: 's' };   // klaviatura ruschada qolib ketgan bo'lsa ham tushunamiz
function artType() {
  const A = ART;
  app.innerHTML = `<div class="card art-game ad" id="ad">${artTop(A)}<div class="ad-t" aria-hidden="true"><i id="adB"></i></div><div class="ad-e" id="adE"></div>
  <div class="ad-w" id="adX"><span class="ad-s" aria-hidden="true"><i></i><i></i><i></i></span><b id="adW" lang="de"></b><input type="text" id="adI" maxlength="8" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" aria-label="${t('adHow')}"></div>
  <div class="mute art-tr" id="adT"></div><div class="ad-o" aria-hidden="true">${['der', 'die', 'das'].map(a => `<span class="b-${a}" data-a="${a}">${a}</span>`).join('')}</div>
  <p id="adF" class="art-fb" role="status"></p><p style="text-align:center;margin:0"><button type="button" class="alt sm" id="artStop" data-kb>${t('artStop')}</button></p></div>`;
  const I = $('#adI'), box = $('#ad'); box.onclick = e => { if (!e.target.closest('button')) I.focus() }; $('#artStop').onclick = () => artEnd();
  I.onfocus = () => { box.classList.add('fo'); if (!A.lock) adRun(); if (!A.lock && !A.txt) $('#adF').textContent = '' }; I.onblur = () => { box.classList.remove('fo'); const f = $('#adF'); if (!A.lock && f && ART === A) { adHold(); f.innerHTML = `<span class="mute">${t('tyTap')}</span>` } };
  I.oninput = () => {
    if (A.lock) { I.value = ''; return } const raw = [...I.value.toLowerCase()].map(c => AD_CYR[c] || c).join('').replace(/[^a-z]/g, ''); let v = ''; for (const c of raw) if (v.length < 3 && ['der', 'die', 'das'].some(a => a.startsWith(v + c))) v += c;
    if (v.length < Math.min(raw.length, 3)) { I.value = v; const w = $('#adX'); w.classList.remove('sh'); void w.offsetWidth; w.classList.add('sh') } A.txt = v; adDraw(); if (v.length == 3) adFin(v);
  };
  document.onkeydown = e => { if (location.hash != '#/artikel/play') return document.onkeydown = null; if (e.target !== I && e.key.length == 1) I.focus() }; document.addEventListener('visibilitychange', adVis);
  adStep(); kbFree(I); if (document.activeElement !== I) $('#adF').innerHTML = `<span class="mute">${t('tyTap')}</span>`;
}
const adVis = () => { if (!ART || !$('#adI')) return document.removeEventListener('visibilitychange', adVis); if (ART.lock) return; document.hidden ? adHold() : document.activeElement === $('#adI') && adRun() };
function adDraw(a) { const A = ART, tx = a || A.txt; $('#adX').querySelectorAll('.ad-s i').forEach((el, j) => { el.textContent = tx[j] || ''; el.className = tx[j] ? 'on' : j == tx.length ? 'cr' : '' }); document.querySelectorAll('.ad-o span').forEach(s => s.className = `b-${s.dataset.a}${a ? s.dataset.a == a ? ' yes' : ' off' : tx && !s.dataset.a.startsWith(tx) ? ' off' : tx.length > 1 ? ' yes' : ''}`) }
function adStep() {
  const A = ART, x = A.pool[A.i], I = $('#adI'); const tot = (AD_SEC + (A.i ? 0 : 2)) * 1000; Object.assign(A, { lock: false, txt: '', left: tot, tot });   // birinchi so'zda klaviatura ochilguncha +2 soniya
  I.value = ''; $('#ad').className = 'card art-game ad' + (document.activeElement === I ? ' fo' : '');
  $('#adE').textContent = x.w.e || ''; $('#adW').textContent = x.noun; $('#adW').className = x.noun.length > 14 ? 'lg' : ''; $('#adT').textContent = A.o.tr ? x.w[LANG] || x.w.uz : ''; $('#adF').textContent = ''; $('#adN').textContent = A.i + 1; $('#artS').textContent = A.score; $('#adC').textContent = A.combo > 2 ? ` 🔥×${A.combo}` : '';
  const b = $('#adB'); b.style.setProperty('--d', '0ms'); b.style.transform = 'scaleX(1)'; adDraw(); if (document.activeElement === I) adRun(); const nx = A.pool[A.i + 1]; if (nx) fetch(`audio/w/${nx.w.id}.mp3`).catch(() => { });
}
function adRun() { const A = ART, b = $('#adB'); clearTimeout(A.tm); A.at = Date.now(); b.style.setProperty('--d', '0ms'); b.style.transform = `scaleX(${A.left / A.tot})`; void b.offsetWidth; b.style.setProperty('--d', A.left + 'ms'); b.style.transform = 'scaleX(0)'; A.tm = setTimeout(() => { if (ART === A && !A.lock) adFin(A.txt) }, A.left) }
function adHold() { const A = ART; if (!A?.at) return; clearTimeout(A.tm); A.left = Math.max(800, A.left - (Date.now() - A.at)); A.at = 0; const b = $('#adB'); if (b) { b.style.setProperty('--d', '0ms'); b.style.transform = `scaleX(${A.left / A.tot})` } }
function adFin(g) {   // g — yozilgani; to'liq bo'lmasa vaqt tugagan
  const A = ART, x = A.pool[A.i], full = g.length == 3; clearTimeout(A.tm); A.at = 0; A.idle = g ? 0 : A.idle + 1; const ok = artPut(A, x, g), b = $('#adB'); if (b) { b.style.transform = getComputedStyle(b).transform; b.style.setProperty('--d', '0ms') }
  adDraw(x.art); $('#ad').classList.add('fin', 'a_' + x.art); $('#artS').textContent = A.score; $('#adC').textContent = A.combo > 2 ? ` 🔥×${A.combo}` : '';
  $('#adF').innerHTML = ok ? `<span class="ok">✓</span> ${artHtml(x.art + ' ' + x.noun)}` : `<span class="bad">✗ ${full ? t('adYou', { x: esc(g) }) : t('adTime')}</span> <span class="ad-r">→ ${artHtml(x.art + ' ' + x.noun)}</span>`;
  tySound(`audio/w/${x.w.id}.mp3`, x.art + ' ' + x.noun);
  A.tm = setTimeout(() => { if (ART !== A || location.hash != '#/artikel/play') return; A.i++; if (A.i >= A.max) return artEnd(); adStep(); if (A.idle >= AD_IDLE) { A.idle = 0; $('#adI').blur() } }, ok ? 950 : 2000);
}
async function artEnd(quiet) {
  const A = ART; if (!A || A.saving) return; A.saving = true; clearInterval(A.tm); clearTimeout(A.tm); TYA?.pause(); document.onkeydown = null; ART = null; kbOff(); if (!A.res.length) return quiet ? 0 : location.hash = '#/artikel';
  if (!A.mist && !quiet && (A.o.mode == 'blitz' || A.o.mode == 'lives') && A.score > artBest(A.o.mode)) jset('mz_artbest_' + ME + '_' + A.o.mode, A.score);
  await mqSave(artAtt(A), '#/artikel', quiet);
}
const artAtt = A => ({ units: A.mist ? `Der·Die·Das · ${t('mistCard')}` : `${A.o.lv ? A.o.lv.toUpperCase() : 'A1'} · Der·Die·Das`, mode: 'artikel', direction: A.o.mode, total: A.res.length, correct: A.res.filter(r => r.ok).length, answers: A.res, duration: Math.round((Date.now() - A.t0) / 1000) });
// boshqa sahifaga o'tilganda: ishlangan qismi yo'qolmaydi, jimgina saqlanadi
const mqLeave = (r, p) => { if (TY && !(r == 'saetze' && p == 'play')) tySave(true); if (ART && !(r == 'artikel' && p == 'play')) artEnd(true); if (EXM && !(r == 'exam' && p == 'x')) exmEnd(true) };

/* ---------- 4) IMTIHON XATOLARI (#/exam/x) ----------
   Oxirgi marta to'liq ball olinmagan savollar bittalab chiqadi, javob darhol tekshiriladi. Natija: attempts mode 'exam', direction 'x' (variantlar natijasiga aralashmaydi). */
let EXM = null;
function exMist() {
  const Z = EXM; if (!Z) return location.hash = '#/exam'; const x = Z.xs[Z.i], it = x.it, ok = Z.res.filter(r => r.sc >= 1).length, dn = Z.res.length, chk = dn > Z.i;
  app.innerHTML = `<div class="sz-top"><span><b>${Z.i + 1} / ${Z.xs.length}</b> · ${t('mistCard')}</span><span class="row" style="gap:6px"><span class="chip ok">✓ ${ok}</span><span class="chip bad">✗ ${dn - ok}</span></span></div><div class="bar"><i style="width:${100 * dn / Z.xs.length}%"></i></div>
  ${chk ? exRev(it, Z.res[Z.i], Z.i) : `<div class="card exq"><p class="exq-i" lang="de">${exInstr[it.k]}</p>${exItem(it, Z.a, x.id)}</div>`}
  <p class="row" style="justify-content:space-between"><button type="button" class="alt" id="exmE">${t('szFinish')}</button>${chk ? `<button type="button" class="cta" id="exmN">${t('plNext')}${ic('right')}</button>` : `<button type="button" id="exmC"${exDone(it, Z.a) ? '' : ' disabled'}>${t('check')}</button>`}</p>`;
  $('#exmE').onclick = () => exmEnd(); if (chk) { $('#exmN').onclick = () => { Z.i++; Z.a = undefined; if (Z.i >= Z.xs.length) return exmEnd(); exMist(); scrollTo(0, 0) }; $('#exmN').focus({ preventScroll: true }) }
  else $('#exmC').onclick = () => { const sc = exScore(it, Z.a); Z.res.push({ id: x.id, sc, g: Z.a ?? null }); hap(sc >= 1 ? 'ok' : 'bad'); exMist(); scrollTo(0, 0) };
  app.onclick = e => { const o = e.target.closest('[data-mc]'), rf = e.target.closest('[data-rf]'); if (o) { Z.a = +o.dataset.mc; exMist() } else if (rf) { const a = Z.a || []; a[+rf.dataset.i] = +rf.dataset.rf; Z.a = a; const y = scrollY; exMist(); scrollTo(0, y) } };
  app.onchange = e => { const s = e.target.closest('select[data-sel]'); if (!s) return; const a = Z.a || []; a[+s.dataset.sel] = s.value === '' ? null : it.k == 'read' ? +s.value : s.value; Z.a = a; const y = scrollY; exMist(); scrollTo(0, y) };
}
async function exmEnd(quiet) {
  const Z = EXM; EXM = null; if (!Z) return; if (!Z.res.length) return quiet ? 0 : location.hash = '#/exam'; const n = Z.res.filter(x => x.sc >= 1).length, m = Z.res.length;
  const a = { username: ME, units: `Prüfung · ${t('mistCard')}`, mode: 'exam', direction: 'x', total: m, correct: n, answers: Z.res, duration: Math.round((Date.now() - Z.t0) / 1000) };
  try { let row = { ...a, id: Date.now(), created: new Date().toISOString() }; if (SB) { const r = await (quiet ? SB.from('attempts').insert(a).select().single() : withBusy(SB.from('attempts').insert(a).select().single())); if (r.error) throw r.error; row = r.data } EXATT.unshift(row); Object.keys(LBC).forEach(k => delete LBC[k]) } catch (e) { toast(t('saveErr') + e.message) }
  if (quiet || location.hash != '#/exam/x') return; app.onclick = app.onchange = null;
  app.innerHTML = `<section class="card exm-r"><b class="exm-n">${n}<small> / ${m}</small></b><p>${t('exmR', { n, m })}</p><p class="row" style="gap:8px;justify-content:center"><a class="btn" href="#/exam">${t('exmAll')}</a></p></section>${mistBox('exam')}`; if (n == m) confetti(60);
}
