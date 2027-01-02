/* diePerspektive — «YASHIRIN SO'Z» (2027-01-02). Uch xil: kun o'yini (#/wort, har kuni hammaga bitta so'z), erkin o'yin (#/wort/free, cheksiz) va Arena bellashuvi (wtArena).
   5 harfli nemischa so'z, 6 urinish. Taxta va klaviatura uchalasida bir xil: WA — hozir ochiq taxta, WT — kunlik o'yin holati.
   zeitung.js dan keyin, mock.js dan oldin ulanadi: yuklanishda faqat window.* ga tegadi. Matnlari window.T2 da, uslubi style.css da («YASHIRIN SO'Z»).
   So'zlar: wortlist.js (kunlar tartibida id), taxmin lug'ati: assets/wort5.txt. Ikkalasi ham tools/wort/build.py dan. Bot ham wortlist.js ni o'qiydi.
   Holat: localStorage mz_wort_<login|guest> (bugungi o'yin), tugagach wort_save (wort.sql). Mehmonga ham ochiq, keyin akkauntiga o'tadi (wtAdopt). */
Object.assign(window.T2, {
  wtT: "Yashirin so'z|Тайное слово|Secret word", wtK: "Kun o'yini|Игра дня|Game of the day", wtS: "Bugungi nemischa so'zni toping: 5 harf, 6 urinish|Угадайте немецкое слово дня: 5 букв, 6 попыток|Guess today's German word: 5 letters, 6 tries",
  wtS0: "5 harf, 6 urinish, 2 daqiqa. Hammaga bitta so'z|5 букв, 6 попыток, 2 минуты. Слово одно для всех|5 letters, 6 tries, 2 minutes. Same word for everyone", wtGo: "O'ynash|Играть|Play", wtCont: "Davom etish|Продолжить|Continue", wtSee: "Natija|Результат|Result", wtLeft: "{n} ta urinish qoldi|Осталось попыток: {n}|{n} tries left",
  wtWon: "{n} / 6 da topdingiz|Угадано: {n} / 6|Solved in {n} / 6", wtLost: "Bugun topilmadi|Сегодня не угадано|Not solved today", wtNew: "Yangi so'zgacha {h} soat {m} daq|Новое слово через {h} ч {m} мин|New word in {h} h {m} min",
  wtRul: "Qanday o'ynaladi|Как играть|How to play", wtR1: "5 harfli nemischa so'z yozing va ENTER ni bosing. Harflar rangi yo'l ko'rsatadi:|Введите немецкое слово из 5 букв и нажмите ENTER. Цвет букв подскажет:|Type a German word of 5 letters and press ENTER. The colours guide you:", wtR2: "harf to'g'ri joyda|буква на своём месте|right letter, right place", wtR3: "harf bor, lekin boshqa joyda|буква есть, но в другом месте|right letter, wrong place", wtR4: "bu harf so'zda yo'q|такой буквы нет|letter is not in the word", wtR5: "Artikl yozilmaydi. Qiyin bo'lsa, 2-urinishdan keyin maslahat ochiladi.|Артикль не пишется. Если сложно, после 2-й попытки откроется подсказка.|Don't type the article. A hint unlocks after your 2nd try.", wtOk: "Boshladik|Поехали|Let's go",
  wtShort: "5 ta harf kerak|Нужно 5 букв|5 letters needed", wtNoW: "Bunday nemischa so'z topilmadi|Такого немецкого слова нет|Not a German word", wtDup: "Bu so'zni yozib bo'ldingiz|Это слово уже было|You tried this already",
  wtHint: "Maslahat|Подсказка|Hint", wtHintN: "Maslahat {n}-urinishdan keyin|Подсказка после {n}-й попытки|Hint after try {n}", wtH_n: "Ot|Существительное|Noun", wtH_v: "Fe'l|Глагол|Verb", wtH_o: "Ot ham, fe'l ham emas|Не глагол и не существительное|Neither noun nor verb", wtHT: "mavzu: {t}|тема: {t}|topic: {t}", wtHM: "Ma'nosi: {m}|Значение: {m}|Meaning: {m}",
  wtA1: "Birinchi urinishda!|С первой попытки!|First try!", wtA2: "Ajoyib!|Великолепно!|Brilliant!", wtA3: "Zo'r!|Отлично!|Excellent!", wtA4: "Yaxshi!|Хорошо!|Well done!", wtA5: "Topdingiz!|Угадали!|You got it!", wtA6: "Oxirgi urinishda!|На последней попытке!|Phew, last try!", wtA7: "Bugun chiqmadi, ertaga topasiz|Сегодня не вышло, завтра получится|Not today. You'll get the next one",
  wtShr: "Natijani ulashish|Поделиться|Share result", wtCopy: "Nusxalash|Скопировать|Copy", wtCopied: "Nusxalandi|Скопировано|Copied", wtShrT: "Siz nechta urinishda topasiz?|А за сколько попыток угадаете вы?|How many tries will you need?",
  wtPl: "o'yin|игр|played", wtWp: "topilgan|угадано|solved", wtSt: "ketma-ket|подряд|streak", wtBs: "rekord|рекорд|best", wtDs: "Nechanchi urinishda|С какой попытки|Guess distribution",
  wtFr: "Do'stlaringiz bugun|Ваши друзья сегодня|Your friends today", wtFr0: "Do'stlaringiz bugun hali o'ynamadi. Natijangizni yuboring, ular ham topib ko'rsin.|Друзья сегодня ещё не играли. Отправьте им свой результат.|None of your friends have played today. Send them your result.", wtFrA: "Do'st qo'shing va har kuni kim tezroq topishini ko'ring.|Добавьте друзей и сравнивайте результаты каждый день.|Add friends and compare results every day.", wtFrB: "Do'st qo'shish|Добавить друзей|Add friends", wtAll: "Bugun {n} kishi o'ynadi, {w} tasi topdi|Сегодня играли: {n}, угадали: {w}|{n} played today, {w} solved it", wtX: "topmadi|не угадал|missed",
  wtGs: "Ertaga yangi so'z chiqadi. Hisob oching: natijangiz saqlanadi, istalgancha va do'stlar bilan ham o'ynaysiz.|Завтра будет новое слово. Создайте аккаунт: результаты сохранятся, и можно играть сколько угодно, в том числе с друзьями.|A new word comes tomorrow. Create an account to keep your results, play as much as you like and battle your friends.", wtDay: "Endi bugungi dars|Теперь урок на сегодня|Now today's lesson", wtDayS: "Bir necha daqiqa, xolos. So'zlar yodda qoladi.|Всего несколько минут, и слова запомнятся.|Just a few minutes, and the words stick.",
  wtMiss: "Topilmadi|Не угадано|Not solved", wtFree: "Erkin o'yin|Свободная игра|Free play", wtFreeS: "Istalgancha, yolg'iz|Сколько угодно, одному|As many as you like, solo", wtMore: "Yana o'ynash|Играть ещё|Play again", wtNext: "Keyingi so'z|Следующее слово|Next word", wtBat: "Do'stlar bilan bellashuv|Битва с друзьями|Battle with friends", wtLvA: "Hammasi|Все|All", wtLv: "Daraja|Уровень|Level",
  wtRu: "ketma-ket|подряд|in a row", wtRnd: "So'z {i}/{n}|Слово {i}/{n}|Word {i}/{n}", wtArW: "Qolganlar kutilmoqda|Ждём остальных|Waiting for the others", wtArL: "6 ta urinish tugadi|Попытки закончились|Out of tries", wtArT: "Vaqt tugadi|Время вышло|Time's up", wtArP: "+{n} ball|+{n} очков|+{n} points", wtArZ: "ball yo'q|без очков|no points", wtArH: "Maslahat 3-urinishdan keyin|Подсказка после 3-й попытки|Hint after try 3", wtArWs: "Shu o'yindagi so'zlar|Слова этой игры|Words in this game",
  wtAdm: "Yashirin so'z: o'ynagan / topgan|Тайное слово: играли / угадали|Secret word: played / solved",
  wtDel: "O'chirish|Стереть|Delete", wtL2: "to'g'ri joyda|на месте|correct", wtL1: "boshqa joyda|в другом месте|elsewhere", wtL0: "yo'q|нет|absent"
});
const WT0 = Date.parse('2027-01-02T00:00:00Z'), WTL = window.WORTE || [], WTDAY = 864e5;
const wtNo = d => Math.round((Date.parse(d + 'T00:00:00Z') - WT0) / WTDAY);   // 0 — birinchi kun
const wtWord = d => WMAP[WTL[((wtNo(d) % WTL.length) + WTL.length) % WTL.length]];
const wtKey = w => optDe(w.de).replace(/^(der|die|das) /i, '').toLowerCase();
const wtUp = s => s.replace(/[a-zäöü]/g, c => c.toUpperCase());   // ß o'zgarmaydi (toUpperCase uni SS qilib yuboradi)
// 2 — joyida, 1 — bor, boshqa joyda, 0 — yo'q. Takror harf necha marta bo'lsa, shuncha marta bo'yaladi
function wtMark(g, a) {
  const r = [0, 0, 0, 0, 0], left = {}; for (let i = 0; i < 5; i++) if (g[i] == a[i]) r[i] = 2; else left[a[i]] = (left[a[i]] || 0) + 1;
  for (let i = 0; i < 5; i++) if (!r[i] && left[g[i]]) { r[i] = 1; left[g[i]]-- } return r;
}
const wtSK = who => 'mz_wort_' + (who || ME || 'guest');
let WT = null, WTG = null, WTT = null, WTR = null;   // WT — bugungi o'yin, WTG — taxmin lug'ati (Set), WTR — serverdan kelgan natijalar {k, t, r}
function wtState() {
  const d = tashDate(), k = wtSK(); if (WT && WT.d == d && WT.k == k) return WT;
  const s = LS(k, null), ok = s && s.d == d && Array.isArray(s.g); WT = { k, d, g: ok ? s.g : [], h: ok ? s.h || 0 : 0, sv: ok ? s.sv : 0, hist: s?.hist || {}, cur: '', w: wtWord(d) }; WT.a = WT.w ? wtKey(WT.w) : '';
  // oldingi kunning tugagan o'yini: statistikada qoladi, serverga yozilmay qolgan bo'lsa (internet uzilgan) wtSync yuboradi
  if (s && !ok && s.d && Array.isArray(s.g) && s.g.length) { const a = wtKey(wtWord(s.d)), won = s.g[s.g.length - 1] == a; if (won || s.g.length >= 6) { WT.hist[s.d] = [won ? s.g.length : 7, s.h || 0]; if (!s.sv && ME) WT.old = { p_day: s.d, p_guesses: s.g, p_won: won, p_hints: s.h || 0 } } }
  return WT;
}
const wtSave = () => jset(WT.k, { d: WT.d, g: WT.g, h: WT.h, sv: WT.sv, hist: WT.hist });
const wtMs = (s, i) => s.m ? s.m[i] : wtMark(s.g[i], s.a);   // Arena'da ranglarni server beradi (s.m), javob brauzerga kelmaydi
const wtWon = s => !!s.g.length && wtMs(s, s.g.length - 1).every(x => x == 2), wtDone = s => wtWon(s) || s.g.length >= 6;
const wtN = s => wtWon(s) ? s.g.length : 7;
// server bilan solishtirish: boshqa qurilmada o'ynalgan bo'lsa natija shu yerda ham chiqadi, saqlanmay qolgani yoziladi
async function wtSync(force) {
  const s = wtState(); if (!SB || !ME) return null; if (!force && !(wtDone(s) && !s.sv) && WTR && WTR.k == s.k + s.d && Date.now() - WTR.t < 6e4) return WTR.r;
  wtAdopt(); let r;
  try { if (s.old) { const o = await SB.rpc('wort_save', s.old); if (!o.error || o.error.message == 'bad_day') delete s.old } r = wtDone(s) && !s.sv ? await SB.rpc('wort_save', { p_day: s.d, p_guesses: s.g, p_won: wtWon(s), p_hints: s.h }) : await SB.rpc('wort_day', { p_day: s.d }) } catch { return null }
  if (r.error || !r.data || WT !== s) return null; const x = r.data;
  if (x.g) { s.g = x.g; s.h = x.hist[s.d]?.[1] || 0; s.sv = 1; s.cur = '' } s.hist = { ...s.hist, ...x.hist }; wtSave(); WTR = { k: s.k + s.d, t: Date.now(), r: x }; return x;
}
// mehmon bugun o'ynagan bo'lsa, o'yini akkauntiga o'tadi
function wtAdopt() {
  const s = wtState(), g = LS(wtSK('guest'), null); if (!g) return; try { localStorage.removeItem(wtSK('guest')) } catch { } s.hist = { ...g.hist, ...s.hist };
  if (g.d == s.d && g.g?.length > s.g.length) { s.g = g.g; s.h = g.h || 0; s.sv = 0; wtSave() }
}
function wtStats(s) {
  const H = { ...s.hist }; if (wtDone(s)) H[s.d] = [wtN(s), s.h]; const ds = Object.keys(H).sort(), dist = [0, 0, 0, 0, 0, 0, 0]; let run = 0, best = 0, prev = null;
  for (const d of ds) { const n = H[d][0]; dist[n - 1]++; run = n < 7 ? (prev != null && wtNo(d) - prev == 1 ? run + 1 : 1) : 0; prev = wtNo(d); best = Math.max(best, run) }
  if (prev != null && wtNo(s.d) - prev > 1) run = 0; const won = ds.length - dist[6]; return { n: ds.length, won, pc: ds.length ? Math.round(100 * won / ds.length) : 0, run, best, dist };
}
const wtTo = () => { const ms = WTDAY - ((Date.now() + 5 * 3600e3) % WTDAY); return { h: Math.floor(ms / 36e5), m: Math.floor(ms / 6e4) % 60 } };
/* ---------- bosh sahifadagi kartochka ---------- */
function wortCard() {
  const s = wtState(); if (!s.w) return ''; const done = wtDone(s), last = s.g[s.g.length - 1], m = last ? wtMark(last, s.a) : [];
  const tl = done ? [...s.a].map(c => `<i class="s2">${wtUp(c)}</i>`).join('') : last ? [...last].map((c, i) => `<i class="s${m[i]}">${wtUp(c)}</i>`).join('') : '<i>?</i>'.repeat(5);
  return `<a class="wtc rv" id="wtC" href="#/wort"><span class="wtc-l" aria-hidden="true">${tl}</span><span class="wtc-t"><small>${t('wtK')} · #${wtNo(s.d) + 1}</small><b>${t('wtT')}</b><span>${done ? `${wtWon(s) ? t('wtWon', { n: s.g.length }) : t('wtLost')}<br>${t('wtNew', wtTo())}` : s.g.length ? t('wtLeft', { n: 6 - s.g.length }) : t('wtS0')}</span></span><span class="${done ? 'ghost' : 'cta'}">${t(done ? 'wtSee' : s.g.length ? 'wtCont' : 'wtGo')}${ic('right')}</span></a>`;
}
function wortCardSync() { const k = wortKeyNow(); wtSync().then(() => { const el = $('#wtC'); if (el && k != wortKeyNow()) { el.outerHTML = wortCard(); $('#wtC')?.classList.add('in') } }) }
const wortKeyNow = () => { const s = wtState(); return s.g.join() + s.sv };
/* ---------- o'yin sahifasi ---------- */
const wtDict = () => { if (!WTG) fetch('assets/wort5.txt?v=1').then(r => r.ok ? r.text() : '').then(x => { if (x.length > 5e3) { WTG = new Set(); for (let i = 0; i < x.length; i += 5) WTG.add(x.slice(i, i + 5)) } }).catch(() => { }); };   // taxmin lug'ati kelmasa, istalgan 5 harf qabul qilinadi
const WTKB = ['qwertzuiopü', 'asdfghjklöä', '>yxcvbnmß<'];
function wortPage() {
  const s = wtState(); if (!s.w) return location.hash = '#/'; clearInterval(WTT); WTB = WTQ = 0; wtDict();
  if (ME) { const g0 = s.g.length; wtSync().then(() => { if (location.hash != '#/wort' || WT !== s) return; if (s.g.length != g0) wortPage(); else if (wtDone(s)) wtPeople() }) }
  const done = wtDone(s); document.body.classList.toggle('focus', !done);
  app.innerHTML = `<section class="wt${done ? ' dn' : ''}"><header class="wt-h"><div><p class="de" lang="de">Das geheime Wort</p><h1>${t('wtT')} <small>#${wtNo(s.d) + 1}</small></h1></div><button type="button" class="wt-q" id="wtQ" aria-label="${t('wtRul')}">?</button></header>
  ${wtGrid(s)}${done ? `<div id="wtE">${wtEnd(s)}</div>` : `<div class="wt-hb" id="wtH">${wtHintHtml(s)}</div>${wtKb(s)}`}</section>`;
  $('#wtQ').onclick = wtRules; if (done) { WA = null; wtEndBind(s); wtPeople() } else { wtBoard(s, { save: wtSave, hint: () => wtHintHtml(s), alive: () => WT === s && location.hash == '#/wort', end: () => { wortPage(); window.scrollTo(0, 0); wtSay(s) } });
    if (!LS('mz_wtr', 0) && !s.g.length) (ME ? wtSync() : Promise.resolve()).then(() => { if (location.hash == '#/wort' && WT === s && !s.g.length && !s.cur && !LS('mz_wtr', 0)) wtRules() }) }
}
const wtRow = (s, i) => { const g = s.g[i], m = g ? wtMs(s, i) : null; return `<div class="wt-r" role="img" aria-label="${g ? wtAria(g, m) : ''}">${[0, 1, 2, 3, 4].map(j => `<i class="${m ? 's' + m[j] : ''}">${g ? wtUp(g[j]) : ''}</i>`).join('')}</div>` };
const wtGrid = s => `<div class="wt-g" id="wtG">${[0, 1, 2, 3, 4, 5].slice(0, wtDone(s) ? s.g.length : 6).map(i => wtRow(s, i)).join('')}</div><p id="wtL" aria-live="polite"></p>`;
// taxtani jonlantirish. o: save — holatni yozish, hint — maslahat qatori, alive — sahifa hali shumi, end — tugaganda, send — (Arena) so'zni serverga yuborib, ranglarni oladi
let WA = null;
function wtBoard(s, o) {
  Object.assign(s, { cb: o }); WA = s; WTB = WTQ = 0; wtCur(); wtKbBind($('#wtK'));
  $('#wtH').onclick = e => { if (!e.target.closest('button[data-hint]')) return; s.h = Math.min(2, s.h + 1); o.save?.(); hap('tap'); $('#wtH').innerHTML = o.hint() };
}
const wtAria = (g, m) => [...g].map((c, i) => `${wtUp(c)}: ${t('wtL' + m[i])}`).join(', ');
function wtKb(s) {
  const st = {}; s.g.forEach((g, n) => wtMs(s, n).forEach((m, i) => st[g[i]] = Math.max(st[g[i]] ?? -1, m)));
  return `<div class="wt-k" id="wtK" lang="de">${WTKB.map(r => `<div>${[...r].map(c => c == '>' ? '<button type="button" class="w" data-k="Enter">ENTER</button>' : c == '<' ? `<button type="button" class="w" data-k="Backspace" aria-label="${t('wtDel')}">${ic('erase')}</button>` : `<button type="button" data-k="${c}" class="${st[c] != null ? 's' + st[c] : ''}">${wtUp(c)}</button>`).join('')}</div>`).join('')}</div>`;
}
const wtPos = w => isNoun(w.de) ? 'n' : posW(w) == 'v' ? 'v' : 'o';
function wtHintHtml(s) {
  const n = s.g.length, w = s.w, out = []; if (s.h == 1) { const tp = title(w.u, bookOf(w)); out.push(`<b>${t('wtH_' + wtPos(w))}</b>${tp ? ' · ' + esc(t('wtHT', { t: tp })) : ''}`) } if (s.h > 1) out.push(`<b>${t('wtH_' + wtPos(w))}</b> · ${em(w.e)} ${esc(t('wtHM', { m: w[LANG] || w.uz }))}`);
  const need = s.h == 0 ? 2 : 4, btn = s.h > 1 ? '' : n >= need ? `<button type="button" class="alt sm" data-hint>${ic('bulb')}${t('wtHint')}</button>` : s.h ? '' : `<small>${ic('bulb')}${t('wtHintN', { n: need })}</small>`;
  return (out.length ? `<p>${out.join('<br>')}</p>` : '') + btn;
}
function wtCur() { const s = WA, r = $('#wtG')?.children[s.g.length]; if (!r) return; [...r.children].forEach((e, i) => { const c = s.cur[i] ? wtUp(s.cur[i]) : ''; if (e.textContent != c) { e.textContent = c; e.classList.toggle('f', !!c) } }) }
let WTB = 0, WTQ = 0;   // WTB — qator ochilyapti: harf yozaverish mumkin, ENTER esa navbatda turadi (WTQ)
function wtPress(k) {
  const s = WA; if (!s || !$('#wtK') || wtDone(s)) return; if (WTB && k == 'Enter') { WTQ = 1; return } if (k != 'Enter') WTQ = 0; if (WTB == 2) return; if (s.d && s.d != tashDate()) return wortPage();
  if (k == 'Backspace') { s.cur = s.cur.slice(0, -1); return wtCur() }
  if (k != 'Enter') { if (s.cur.length < 5 && /^[a-zäöüß]$/.test(k)) { s.cur += k; hap('tap'); wtCur() } return }
  const row = () => $('#wtG')?.children[s.g.length], bad = x => { const r = row(); r.classList.remove('sh'); void r.offsetWidth; r.classList.add('sh'); hap('warn'); toast(t(x), 'bad', 1700) };
  if (s.cur.length < 5) return bad('wtShort'); if (s.g.includes(s.cur)) return bad('wtDup'); if (WTG && !WTG.has(s.cur) && s.cur != s.a) return bad('wtNoW');
  const g = s.cur; if (!s.cb.send) return wtOpen(s, g, wtMark(g, s.a));
  WTB = 2; row().classList.add('wait'); s.cb.send(g).then(m => { WTB = 0; if (WA !== s || !s.cb.alive()) return; row()?.classList.remove('wait'); if (m) wtOpen(s, g, m) });   // WTB 2 — server javobi kutilyapti
}
// qator ochiladi: harflar birin-ketin aylanadi, keyin klaviatura bo'yaladi
function wtOpen(s, g, m) {
  const r = $('#wtG').children[s.g.length], fast = matchMedia('(prefers-reduced-motion: reduce)').matches; s.g.push(g); s.m?.push(m); s.cur = ''; s.cb.save?.(); WTB = 1;
  [...r.children].forEach((e, i) => { setTimeout(() => { e.classList.add('fl') }, fast ? 0 : i * 230); setTimeout(() => { e.classList.add('s' + m[i]) }, fast ? 0 : i * 230 + 190) });
  setTimeout(() => { WTB = 0; if (WA !== s || !$('#wtG') || !s.cb.alive()) return; r.setAttribute('aria-label', wtAria(g, m)); $('#wtL').textContent = wtAria(g, m);
    if (!wtDone(s)) { $('#wtK').outerHTML = wtKb(s); wtKbBind($('#wtK')); $('#wtH').innerHTML = s.cb.hint(); if (WTQ) { WTQ = 0; if (s.cur.length == 5) wtPress('Enter') } return }
    hap(wtWon(s) ? 'ok' : 'bad'); if (wtWon(s)) { r.classList.add('win'); confetti(s.g.length < 4 ? 110 : 70) } WTB = 1;
    setTimeout(() => { WTB = 0; if (WA === s && s.cb.alive()) s.cb.end() }, wtWon(s) ? 1100 : 700) }, fast ? 60 : 4 * 230 + 420);
}
// pointerdown: tez yozganda bosish yo'qolmasin; click (detail 0) — ekran o'quvchi yoki klaviatura bilan bosilganda
function wtKbBind(K) { K.onpointerdown = e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); wtPress(b.dataset.k); b.classList.add('pr'); setTimeout(() => b.classList.remove('pr'), 110) } }; K.onclick = e => { const b = e.target.closest('button'); if (b && e.detail == 0) wtPress(b.dataset.k) } }
// kompyuter klaviaturasi: nemischa bo'lmasa, ä ö ü ß nemis klaviaturasidagi joyida ( ' ; [ - )
document.addEventListener('keydown', e => {
  if (!/^#\/(wort|live\/)/.test(location.hash) || e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input,textarea') || ($('#modal') && !$('#modal').hidden) || $('#srch')) return;
  if (!$('#wtK')) { if (e.key == 'Enter' && $('#wtN') && !e.target.closest?.('button,a')) { e.preventDefault(); $('#wtN').click() } return }   // erkin o'yinda Enter — keyingi so'z
  if (e.key == 'Enter') { if (e.target.closest?.('button,a')) return; e.preventDefault(); return wtPress('Enter') } if (e.key == 'Backspace') { e.preventDefault(); return wtPress('Backspace') }
  const k = e.key.toLowerCase(), c = /^[a-zäöüß]$/.test(k) ? k : { BracketLeft: 'ü', Semicolon: 'ö', Quote: 'ä', Minus: 'ß' }[e.code] || (/^Key[A-Z]$/.test(e.code) ? e.code[3].toLowerCase() : ''); if (c) wtPress(c);
});
function wtRules() {
  jset('mz_wtr', 1); const ex = (w, i, s, tx) => `<li><span class="wtc-l" lang="de">${[...w].map((c, j) => `<i class="${j == i ? 's' + s : ''}">${c}</i>`).join('')}</span><span><b>${w[i]}</b>: ${t(tx)}</span></li>`;
  modal(`<div class="wt-ru"><h2>${t('wtRul')}</h2><p>${t('wtR1')}</p><ul>${ex('BLUME', 0, 2, 'wtR2')}${ex('TISCH', 2, 1, 'wtR3')}${ex('MILCH', 4, 0, 'wtR4')}</ul><p class="mute">${t('wtR5')}</p><button type="button" class="cta" id="wtRo">${t('wtOk')}${ic('right')}</button></div>`); $('#wtRo').onclick = closeModal;
}
/* ---------- natija ---------- */
const wtSay = s => { try { sayWord(s.w.id, optDe(s.w.de)) } catch { } };
const wtSq = s => s.g.map(g => wtMark(g, s.a).map(m => ['⬜', '🟨', '🟩'][m]).join('')).join('\n');
const wtTxt = s => `🧩 diePerspektive · ${t('wtT')} #${wtNo(s.d) + 1}\n${wtWon(s) ? s.g.length : 'X'}/6${s.h ? ' ' + '💡'.repeat(s.h) : ''}\n\n${wtSq(s)}\n\n${t('wtShrT')}`;
const wtUrl = tg => tg && TG_APP ? TG_APP + '?startapp=wort' : location.origin + location.pathname + '#/wort';
function wtEnd(s) {
  const n = wtN(s), X = wtStats(s), mx = Math.max(1, ...X.dist.slice(0, 6)), D = ME ? planToday() : null;
  return `${wtCard(s, n, `<button type="button" class="cta" id="wtS">${ic('share')}${t('wtShr')}</button><button type="button" class="ghost" id="wtCp">${ic('copy')}${t('wtCopy')}</button>`, n == 7 ? `<p class="wt-o">${t('wtA7')}</p>` : '').replace(/<\/div>$/, `<p class="mute wt-nx">${ic('clock')}<span id="wtTo">${t('wtNew', wtTo())}</span></p></div>`)}
  ${ME ? `<div class="wt-go"><a class="btn alt" href="#/wort/free">${ic('again')}${t('wtMore')}</a><a class="btn alt" href="#/live">${ic('arena')}${t('wtBat')}</a></div>` : ''}
  ${ME ? (D && D.all ? '' : `<section class="nx"><span class="nx-i">${ic('train')}</span><div><b>${t('wtDay')}</b><small>${t('wtDayS')}</small></div>${D ? `<button type="button" class="cta" data-go="">${t('dlGo')}${ic('right')}</button>` : `<a class="cta" href="#/start">${t('dlNoGo')}${ic('right')}</a>`}</section>`) : `<div class="card try-cta"><p style="margin:0 0 12px">${t('wtGs')}</p><p class="row" style="gap:8px;margin:0"><a class="btn" href="#/register">${t('regNow')}</a><a class="btn alt" href="#/login">${t('login')}</a></p></div>`}
  <div class="card wt-s"><div class="wt-n">${[[X.n, 'wtPl'], [X.pc + '%', 'wtWp'], [X.run, 'wtSt'], [X.best, 'wtBs']].map(([v, k]) => `<div><b>${v}</b><small>${t(k)}</small></div>`).join('')}</div><h3>${t('wtDs')}</h3><ol class="wt-d">${X.dist.slice(0, 6).map((v, i) => `<li class="${n == i + 1 ? 'on' : ''}"><span>${i + 1}</span><i style="--w:${v ? Math.max(9, Math.round(100 * v / mx)) : 0}%"></i><b>${v}</b></li>`).join('')}</ol></div>
  ${ME ? '<div class="card wt-f" id="wtF" hidden></div>' : ''}`;
}
function wtEndBind(s) {
  $('#wtS').onclick = () => { const u = `https://t.me/share/url?url=${encodeURIComponent(wtUrl(1))}&text=${encodeURIComponent('\n' + wtTxt(s))}`; if (TG) { try { return TG.openTelegramLink(u) } catch { } } if (navigator.share && innerWidth < 860) return navigator.share({ text: wtTxt(s), url: wtUrl() }).catch(() => { }); open(u, '_blank', 'noopener') };
  $('#wtCp').onclick = async () => { const x = wtTxt(s) + '\n' + wtUrl(); try { await navigator.clipboard.writeText(x) } catch { const a = document.createElement('textarea'); a.value = x; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove() } toast(t('wtCopied'), 'ok', 1600) };
  WTT = setInterval(() => { const el = $('#wtTo'); if (!el) return clearInterval(WTT); if (tashDate() != s.d) return wortPage(); el.textContent = t('wtNew', wtTo()) }, 15000);
}
function wtPeople() {
  const el = $('#wtF'), x = WTR?.r; if (!el || !x) return; const fr = x.friends || [], a = x.all || {};
  el.hidden = false; el.innerHTML = `<h3>${t('wtFr')}</h3>${fr.length ? `<ul>${fr.map(p => `<li>${avMini(p)}<a href="#/u/${encodeURIComponent(p.username)}">${nameHtml(p)}</a>${p.n ? `<b class="${p.n < 7 ? 'ok' : 'mute'}">${p.n < 7 ? p.n + ' / 6' : t('wtX')}${p.h ? ' ' + ic('bulb') : ''}</b>` : ''}</li>`).join('')}</ul>` : `<p class="mute">${t('wtFr0')}</p>`}${a.n >= 3 ? `<p class="mute wt-al">${t('wtAll', { n: a.n, w: a.won })}</p>` : ''}<p style="margin:10px 0 0"><a class="btn alt sm" href="#/friends">${ic('users')}${t('wtFrB')}</a></p>`;
}

/* ---------- ERKIN O'YIN (#/wort/free): istalgancha, yolg'iz ----------
   Statistika va ko'rilgan so'zlar faqat shu qurilmada: mz_wtf_<login> {n, won, run, best, lv, seen: [id], cur: {id, g, h}}. Kunlik o'yin so'zi (bugun va yaqin 7 kun) bu yerda chiqmaydi. */
const wtLvOf = w => bookOf(w).startsWith('a2') ? 'A2' : 'A1';
// so'zlar havzasi: ok(w) — daraja sharti, seen — yaqinda chiqqanlari (tugasa qaytadan boshlanadi)
function wtPick(ok, n = 1, seen = []) {
  const d0 = wtNo(tashDate()), day = new Set([0, 1, 2, 3, 4, 5, 6, 7].map(k => WTL[(d0 + k) % WTL.length])), all = WTL.filter(id => !day.has(id) && ok(WMAP[id])), S = new Set(seen), fresh = all.filter(id => !S.has(id));
  const out = shuffle(fresh.slice()).slice(0, n); if (out.length < n) out.push(...shuffle(all.filter(id => !out.includes(id))).slice(0, n - out.length)); return out.map(id => WMAP[id]);
}
let WF = null;
const wtFK = () => 'mz_wtf_' + ME, wtFGet = () => ({ n: 0, won: 0, run: 0, best: 0, lv: 'A1', seen: [], cur: null, ...LS(wtFK(), {}) });
function wortFree(next) {
  const S = wtFGet(), ok = w => S.lv == 'all' || wtLvOf(w) == S.lv; clearInterval(WTT); wtDict();
  const save = () => { S.cur = WF ? { id: WF.w.id, g: WF.g, h: WF.h } : null; jset(wtFK(), S) };
  const fresh = () => { const w = wtPick(ok, 1, S.seen)[0]; S.seen = [...S.seen.filter(i => i != w.id), w.id].slice(-150); WF = { w, a: wtKey(w), g: [], h: 0, cur: '' }; save() };
  if (next || !S.cur || !WMAP[S.cur.id]) fresh(); else if (!WF || WF.w.id != S.cur.id || WF.k != ME) { const w = WMAP[S.cur.id]; WF = { w, a: wtKey(w), g: S.cur.g || [], h: S.cur.h || 0, cur: '' } } WF.k = ME;
  const s = WF, done = wtDone(s), N = wtN(s); document.body.classList.toggle('focus', !done);
  const stat = `<div class="wt-n">${[[S.n, 'wtPl'], [(S.n ? Math.round(100 * S.won / S.n) : 0) + '%', 'wtWp'], [S.run, 'wtRu'], [S.best, 'wtBs']].map(([v, k]) => `<div><b>${v}</b><small>${t(k)}</small></div>`).join('')}</div>`;
  const seg = `<span class="nv-seg" id="wtLv" role="group" aria-label="${t('wtLv')}">${['A1', 'A2', 'all'].map(v => `<button type="button" data-v="${v}" class="${S.lv == v ? 'on' : ''}" aria-pressed="${S.lv == v}">${v == 'all' ? t('wtLvA') : v}</button>`).join('')}</span>`;
  app.innerHTML = `<section class="wt${done ? ' dn' : ''}"><header class="wt-h"><div><p class="de" lang="de">Das geheime Wort</p><h1>${t('wtFree')}</h1></div><button type="button" class="wt-q" id="wtQ" aria-label="${t('wtRul')}">?</button></header>${wtGrid(s)}
  ${done ? `${wtCard(s, N, `<button type="button" class="cta" id="wtN">${t('wtNext')}${ic('right')}</button><a class="ghost" href="#/live">${ic('arena')}${t('wtBat')}</a>`)}<div class="card wt-s">${stat}<p class="wt-lv">${t('wtLv')} ${seg}</p></div>` : `<div class="wt-hb" id="wtH">${s.g.length ? wtHintHtml(s) : seg}</div>${wtKb(s)}`}</section>`;
  $('#wtQ').onclick = wtRules;
  if ($('#wtLv')) $('#wtLv').onclick = e => { const b = e.target.closest('[data-v]'); if (!b || b.dataset.v == S.lv) return; S.lv = b.dataset.v; hap('tap'); if (done) { save(); $('#wtLv').querySelectorAll('button').forEach(x => { x.classList.toggle('on', x == b); x.setAttribute('aria-pressed', x == b) }) } else { WF = null; save(); wortFree(1) } };
  if (done) { WA = null; $('#wtN').onclick = () => { hap('tap'); wortFree(1); window.scrollTo(0, 0) }; return }
  wtBoard(s, { save, hint: () => wtHintHtml(s), alive: () => WF === s && location.hash == '#/wort/free', end: () => { const n = wtN(s); S.n++; if (n < 7) { S.won++; S.run++; S.best = Math.max(S.best, S.run) } else S.run = 0; save(); wortFree(); window.scrollTo(0, 0); wtSay(s) } });
}
// topilgan so'z kartochkasi: so'z, ma'nosi, misol va tugmalar (kunlik, erkin va Arena uchun bir xil)
function wtCard(s, n, btns = '', top = '') {
  const w = s.w, ex = dayExample(w, [...SZL, ...SZ2L]);
  return `<div class="card wt-a">${top || `<p class="wt-o ${n < 7 ? 'ok' : ''}">${t(n < 7 ? 'wtA' + n : 'wtMiss')}</p>`}<div class="wt-w"><button type="button" class="say" data-wid="${w.id}" data-sayw="${esc(optDe(w.de))}" aria-label="${esc(w.de)}">${ic('vol')}</button><div><b lang="de">${artHtml(w.de)}</b><span>${em(w.e)} ${esc(w[LANG] || w.uz)}</span></div></div>${ex ? `<p class="wt-x"><span lang="de">${esc(ex.de)}</span><small>${esc(ex[LANG] || ex.uz)}</small></p>` : ''}${btns ? `<p class="wt-b">${btns}</p>` : ''}</div>`;
}
/* ---------- ARENA BELLASHUVI ----------
   Xonadagi hammaga bir xil so'z. Savol { k: 'w', w: so'z, h: maslahat }, javob — so'z id si. So'zni server yashiradi (live.sql: live_state), ranglarni live_guess beradi.
   Raqiblarning urinishlari rangli katakcha bo'lib ko'rinadi, harflarsiz. Ball: topganga 400–1000 (kam urinish va tezlik ko'proq beradi). */
function wtLiveQs(s) {
  const k = 'mz_wtl_' + ME, seen = LS(k, []), ws = wtPick(w => s.lv.includes(BMAP[bookOf(w)]?.level), s.n, seen); jset(k, [...seen, ...ws.map(w => w.id)].slice(-90));
  return { qs: ws.map(w => ({ k: 'w', w: wtKey(w), h: { p: wtPos(w), t: Object.fromEntries(LANGS.map(l => [l, wtTopic(w, l)])) } })), ans: ws.map(w => w.id) };
}
const wtTopic = (w, l) => { const b = bookOf(w); return (b == BOOKS[0].id ? (TT[l] || {})[w.u] : BMAP[b]?.topics?.[l]?.[w.u]) || '' };
const wtMini = (g, n = 6) => `<span class="wt-mn" aria-hidden="true">${(g || []).slice(-n).map(m => `<i>${[...m].map(c => `<u class="s${c}"></u>`).join('')}</i>`).join('')}</span>`;
function wtRivals(s) {
  return s.players.filter(p => !p.me).map(p => { const g = p.g || [], l = g[g.length - 1], win = l == '22222'; return `<span class="wt-rv${win ? ' ok' : ''}${p.online ? '' : ' off'}"><b>${esc(p.name)}</b>${g.length ? wtMini(g, 1) : ''}<small>${win ? ic('check') : ''}${g.length} / 6</small></span>` }).join('');
}
// M — Arena maydoni, s — xona holati, X — { code, ping, tick, top }. Qator ochilayotganda chaqirilmaydi (app.js: game)
function wtArena(M, s, X) {
  const qi = s.q_index, q = s.question, rev = s.correct != null; let b = LV.wb;
  if (!b || b.qi != qi || (s.my_g || []).length > b.g.length) b = LV.wb = { qi, g: (s.my_g || []).map(x => x[0]), m: (s.my_g || []).map(x => [...x[1]].map(Number)), h: 0, cur: b && b.qi == qi ? b.cur : '' };
  wtDict(); const fin = s.my_choice != null, won = fin && s.my_choice >= 0, me = s.players.find(p => p.me);
  if (rev) {
    WA = null; const w = WMAP[s.correct], n = won ? b.g.length : 7; if (!w) return;
    M.innerHTML = `${X.top}<section class="wt dn">${wtCard({ w }, n, '', `<p class="wt-o ${won ? 'ok' : ''}">${won ? t('wtWon', { n: b.g.length }) : t(fin ? 'wtArL' : 'wtArT')} · ${s.my_points ? t('wtArP', { n: s.my_points }) : t('wtArZ')}</p>`)}</section>
    <div class="card wt-rs"><h2>${t('liveTop')}</h2><ol>${s.players.slice(0, 8).map(p => `<li class="${p.me ? 'me' : ''}"><b>${esc(p.name)}</b>${wtMini(p.g)}<small class="${p.last ? 'ok' : 'mute'}">${p.last ? '+' + p.last : '0'}</small><b>${p.score}</b></li>`).join('')}</ol></div>`;
    if (LV.wsay != qi) { LV.wsay = qi; hap(won ? 'ok' : 'bad'); wtSay({ w }) } return;
  }
  const hint = () => b.g.length < 3 ? `<small>${ic('bulb')}${t('wtArH')}</small>` : `<p><b>${t('wtH_' + (q.h?.p || 'o'))}</b>${q.h?.t?.[LANG] ? ' · ' + esc(t('wtHT', { t: q.h.t[LANG] })) : ''}</p>`;
  M.innerHTML = `${X.top}<section class="wt wtl"><div class="wt-rvs" id="wtRv">${wtRivals(s)}</div>${fin ? wtGrid(b) + `<div class="wt-fin"><p class="wt-o ${won ? 'ok' : ''}">${won ? t('wtWon', { n: b.g.length }) : t('wtArL')}</p><p class="mute" id="wtWt">${wtWaitT(s)}</p></div>` : `${wtGrid(b)}<div class="wt-hb" id="wtH">${hint()}</div>${wtKb(b)}`}</section>`;
  if (fin) return void (WA = null);
  wtBoard(b, { hint, alive: () => LV?.wb === b && location.hash == '#/live/' + X.code, end: () => { LV.key = ''; X.tick() },
    send: async g => { const r = await SB.rpc('live_guess', { p_code: X.code, p_q: qi, p_guess: g }); if (r.error) { if (!/too_late/.test(r.error.message)) toast(esc(liveErr(r.error))); X.tick(); return null } X.ping(); return [...r.data.m].map(Number) } });
}
const wtWaitT = s => `${t('wtArW')} (${s.players.filter(p => p.answered).length} / ${s.players.length})`;
function wtArenaUpd(s) { const r = $('#wtRv'); if (r) { const h = wtRivals(s); if (r.dataset.h != h) { r.innerHTML = h; r.dataset.h = h } } if ($('#wtWt')) $('#wtWt').textContent = wtWaitT(s) }
// o'yin oxirida: shu o'yindagi so'zlar ma'nosi bilan
const wtWords = ids => ids?.length ? `<div class="card wt-ws"><h2>${t('wtArWs')}</h2><ul>${ids.map(i => WMAP[i]).filter(Boolean).map(w => `<li><button type="button" class="say" data-wid="${w.id}" data-sayw="${esc(optDe(w.de))}" aria-label="${esc(w.de)}">${ic('vol')}</button><b lang="de">${artHtml(w.de)}</b><span>${esc(w[LANG] || w.uz)}</span></li>`).join('')}</ul></div>` : '';
