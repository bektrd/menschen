/* diePerspektive — LESEN: GAZETA (2027-01-02). 30 ta maqola: o'qish → so'zlar kartochkada → 4 variantli test.
   Matnlar lesen.js da (avtomatik: tools/lesen/build.py). marker.js dan keyin, mock.js dan oldin ulanadi: yuklanishda faqat window.* ga tegadi.
   Yo'llar: #/lesen — gazetaning birinchi sahifasi, #/lesen/<raqam> — maqola. Kartochka va test umumiy sahifalarda (#/cards, #/quiz). */
Object.assign(window.T2, {
  tLesenS: "{n} ta gazeta maqolasi: o'qish, so'zlar, test|Статьи из газеты ({n}): чтение, слова, тест|{n} newspaper articles: read, words, test",
  zSub: "{n} ta maqola · {d} tasi o'tildi|Статей: {n} · пройдено: {d}|{n} articles · {d} done", zAll: "Hammasi|Все|All", zMin: "{n} daqiqa|{n} мин|{n} min", zW: "{n} ta so'z|слов: {n}|{n} words", zNext: "Navbatdagi maqola|Следующая статья|Next up",
  zr_geld: "Pul|Деньги|Money", zr_psyche: "Fikr va kayfiyat|Психология|Mind", zr_leben: "Munosabatlar|Отношения|Relationships", zr_gesund: "Salomatlik|Здоровье|Health", zr_wissen: "Fan va tabiat|Наука и природа|Science", zr_lernen: "O'qish va nutq|Учёба и речь|Learning",
  zTap: "Istalgan so'zni bosing, tarjimasi chiqadi.|Нажмите на любое слово, появится перевод.|Tap any word to see its translation.", zPlay: "Tinglash|Слушать|Listen", zPause: "To'xtatish|Пауза|Pause", zSpd: "O'qish tezligi|Скорость чтения|Reading speed", zBig: "Harflarni kattalashtirish|Крупный шрифт|Larger text", zSeek: "Audioning joyi|Позиция аудио|Audio position",
  zDo: "O'qib bo'ldingizmi?|Прочитали?|Finished reading?", zDoS: "Avval so'zlarni kartochkada ko'ring, keyin testni ishlang.|Сначала посмотрите слова на карточках, затем пройдите тест.|Go through the word cards first, then take the test.",
  zCards: "Kartochkalar|Карточки|Flashcards", zTest: "Test|Тест|Test", zTestS: "{n} ta savol, 4 variant|Вопросов: {n}, 4 варианта|{n} questions, 4 options", zBest: "Eng yaxshi natija: {p}%|Лучший результат: {p}%|Best result: {p}%", zGoT: "Testni boshlash|Начать тест|Start the test",
  zGap: "Bo'sh joyga mos so'zni tanlang|Выберите слово, подходящее в пропуск|Choose the word that fits the gap", zTxQ: "Matnga ko'ra to'g'ri javobni tanlang|Выберите верный ответ по тексту|Choose the right answer according to the text", zNone: "Tarjima topilmadi|Перевод не найден|No translation found", zGone: "Bu matn saytdan olib tashlangan|Этот текст удалён с сайта|This text has been removed"
});
const ZN = window.LESEN || [], ZA = Object.fromEntries(ZN.map(a => [a.n, a])), ZX = window.LESEN_X || {}, ZL = { uz: 0, ru: 1, en: 2 };
// so'z id: "Lz:30:<maqola>-<so'z>". O'rtadagi 30 — bazadagi ball uchun qiyinlik darajasi (_score: ':' orasidagi son = dars), hamma maqolada bir xil. WMAP ga qo'shilmaydi: Wortschatz statistikasi aralashmasin
const LWMAP = {}, zId = (n, k) => `Lz:30:${n}-${k}`;
ZN.forEach(a => a.w.forEach((w, k) => { const id = zId(a.n, k + 1); LWMAP[id] = { id, n: a.n, de: w[0], uz: w[1], ru: w[2], en: w[3], h: w[4], ds: w[5], gap: w[6], alt: w[7], au: w[8], e: '' } }));
const zWords = n => (ZA[n]?.w || []).map((_, k) => LWMAP[zId(n, k + 1)]);
const zAtt = att => att.filter(a => a.mode == 'lesen' && a.direction == 'z');
const zBest = (att, n) => { const xs = zAtt(att).filter(a => +(a.units || '').match(/(\d+)$/)?.[1] == n); return xs.length ? Math.max(...xs.map(pct)) : null };
const zPassed = att => ZN.filter(a => (zBest(att, a.n) ?? 0) >= 80).length;
const zPlain = s => s.replace(/\{\d+\|([^}]*)\}/g, '$1').replace(/\*\*/g, '');
const zMin = a => a._min || (a._min = Math.max(2, Math.round(a.b.reduce((n, x) => n + x[1].split(' ').length, 0) / 130)));
const ZDE = { geld: 'Geld', psyche: 'Psyche', leben: 'Miteinander', gesund: 'Gesundheit', wissen: 'Wissen', lernen: 'Lernen' };

/* ---------- savollar ----------
   Xato variantlar qo'lda tanlangan (har so'zga 3 ta): so'z turkumi bir xil, yozilishi yoki ma'nosi yaqin. Nemischa variantlar artiklsiz: artikl javobni bildirib qo'ymasin.
   k: 'g' — gapdagi bo'sh joy, 'd' — nemischadan, 'r' — nemischaga */
function zAsk(w, k) {
  const L = LANG, X = w.ds.map(d => ({ de: d, uz: ZX[d][0], ru: ZX[d][1], en: ZX[d][2] })), mk = f => ({ a: f[0], acc: [f[0]], opts: shuffle(f.slice()), om: new Map(X.map((x, i) => [f[i + 1], x])), emoji: '' });
  if (k == 'g') return { id: w.id, dir: 'g', q: w.gap, ...mk(w.alt || [w.h, ...w.ds].map(x => w.h.startsWith('sich ') ? x.replace(/^sich (etw\. )?/, '') : x)), h: t('zGap'), note: [w.de, w[L]] };
  if (k == 'd') return { id: w.id, dir: 'de-' + L, q: w.de, wid: w.au, ...mk([w[L], ...X.map(x => x[L])]) };
  return { id: w.id, dir: L + '-de', q: w[L], ...mk([w.h, ...w.ds]), full: w.de };
}
const ZT = 12;   // testdagi so'zlar soni: avval xato qilingan va hali so'ralmaganlari
function zTest(n) {
  const a = ZA[n], last = mxMap(x => x.mode == 'lesen'), rk = w => last.get(w.id) === false ? 0 : last.has(w.id) ? 2 : 1, ws = shuffle(zWords(n)).sort((x, y) => rk(x) - rk(y)).slice(0, ZT), ks = shuffle([...'gggggggggggg'].map((x, i) => i % 2 ? x : i % 4 ? 'd' : 'r'));
  const tx = a.q.map(([q, o], i) => ({ id: zId(n, 'q' + (i + 1)), dir: 'g', q, a: o[0], acc: [o[0]], opts: shuffle(o.slice()), h: t('zTxQ'), emoji: '' }));
  QZ = { qs: [...tx, ...shuffle(ws.map((w, i) => zAsk(w, ks[i])))], o: { kind: 'lesen', book: 'z', u: n, mode: 'choice', lang: LANG, url: '#/lesen/' + n }, i: 0, res: [], done: false }; location.hash = '#/quiz';
}
const zCards = n => startCards(zWords(n), { from: 'lesen', lang: LANG, url: '#/lesen/' + n, n, keep: 1 });
// Arena uchun savol: { q: {k, p, o}, a }
function zLive(w) {
  const r = Math.random(), mk = (k, p, f) => { const o = shuffle(f.map((x, i) => [x, i])); return { q: { k, p, o: o.map(x => x[0]), e: '' }, a: o.findIndex(x => x[1] == 0) } };
  if (r < .5) { const q = zAsk(w, 'g'); return mk('g', w.gap, [q.a, ...q.om.keys()]) }
  if (r < .75) return mk('d', w.de, [{ uz: w.uz, ru: w.ru, en: w.en }, ...w.ds.map(d => ({ uz: ZX[d][0], ru: ZX[d][1], en: ZX[d][2] }))]);
  return mk('x', { uz: w.uz, ru: w.ru, en: w.en }, [w.h, ...w.ds]);
}

/* ---------- gazetaning birinchi sahifasi ---------- */
const ZF = { r: '' }, zCut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)).replace(/[\s.,;:–-]+$/, '') + ' …';
const zFoot = (a, b) => b == null ? `<span>${t('zMin', { n: zMin(a) })} · ${t('zW', { n: a.w.length })}</span>` : `<span class="${b >= 80 ? 'nz-ok' : ''}">${b >= 80 ? ic('check') : ''}${b}%</span>`;
function zCard(a, i, lead) {
  const b = zBest(mine(), a.n), s = a.s || zPlain(a.b.find(x => x[0] == 'p')[1]);
  return `<a class="nz-a${lead ? ' lead' : ' rv'}" href="#/lesen/${a.n}" style="--i:${i % 3}"><span class="nz-ph"><img src="${ph('z' + a.n)}" alt="" width="660" height="440" decoding="async"${lead ? '' : ' loading="lazy"'}></span><span class="nz-b"><small class="nz-k" lang="de"><b>${ZDE[a.r]}</b> · ${a.lv}${lead ? ` · <span lang="${LANG}">${t('zNext')}</span>` : ''}</small><b class="nz-t" lang="de">${esc(a.t)}</b><span class="nz-s" lang="de">${esc(zCut(s, lead ? 220 : 120))}</span><small class="nz-f">${zFoot(a, b)}</small></span></a>`;
}
function zHome() {
  const att = mine(), xs = ZF.r ? ZN.filter(a => a.r == ZF.r) : ZN, lead = xs.find(a => (zBest(att, a.n) ?? 0) < 80) || xs[0], rs = Object.keys(ZDE).filter(r => ZN.some(a => a.r == r));
  app.innerHTML = `<section class="nz"><header class="nz-h"><h1 class="de" lang="de">Die Perspektive</h1><p><span>${t('lesen')}</span><span>${t('zSub', { n: ZN.length, d: zPassed(att) })}</span><span>B1–B2</span></p></header>
  <div class="nz-r" role="group" aria-label="${t('lesen')}">${['', ...rs].map(r => `<button type="button" class="pill${ZF.r == r ? ' on' : ''}" data-r="${r}" aria-pressed="${ZF.r == r}">${r ? t('zr_' + r) : t('zAll')}</button>`).join('')}</div>
  ${MIST.lesen.list().length ? mistBox('lesen') : ''}${zCard(lead, 0, 1)}<div class="nz-g">${xs.filter(a => a != lead).map((a, i) => zCard(a, i)).join('')}</div></section>`;
  app.onclick = e => { const b = e.target.closest('[data-r]'); if (b) { ZF.r = b.dataset.r; const y = scrollY; zHome(); scrollTo(0, y); app.querySelector(`[data-r="${ZF.r}"]`)?.focus({ preventScroll: true }) } }; reveal();
}

/* ---------- maqola ---------- */
const zTx = (s, n) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{(\d+)\|([^}]*)\}/g, (_, k, w) => `<span class="lw" tabindex="0" role="button" data-w="${zId(n, k)}">${w}</span>`);
function zBody(a) {
  let h = '', ul = 0; const T = { h: 'h2', s: 'h3', p: 'p', q: 'blockquote', x: 'p class="nz-x"', t: 'p class="nz-tip"' };
  a.b.forEach(([k, s], i) => { if (ul && k != 'l') { h += '</ul>'; ul = 0 } if (k == 'l') { if (!ul) { h += '<ul>'; ul = 1 } h += `<li data-i="${i}">${zTx(s, a.n)}</li>` } else h += `<${T[k]} data-i="${i}">${zTx(s, a.n)}</${T[k].split(' ')[0]}>` });
  return h + (ul ? '</ul>' : '');
}
let ZAU = null;   // maqola ovozi
function zLeave() { if (ZAU) { ZAU.pause(); ZAU = null } const p = $('#lwPop'); if (p) p.hidden = true }
function zPage(n) {
  const a = ZA[n]; if (!a) return zHome(); const ws = zWords(n), b = zBest(mine(), n), i = ZN.indexOf(a), pv = ZN[i - 1], nx = ZN[i + 1], big = LS('mz_lzb', 0);
  app.innerHTML = `<article class="nz nz-art"><p class="nz-top"><span class="de" lang="de">Die Perspektive</span><span>Nr. ${a.n}</span></p>
  <header><small class="nz-k" lang="de"><b>${ZDE[a.r]}</b> · ${a.lv}</small><h1 lang="de">${esc(a.t)}</h1>${a.s ? `<p class="nz-sub" lang="de">${esc(a.s)}</p>` : ''}</header>
  <img class="nz-im" src="${ph('z' + n)}" alt="" width="660" height="440" decoding="async">
  <div class="nz-tl">${a.m ? `<button type="button" class="nz-pl" id="zPl" aria-label="${t('zPlay')}">${ic('play')}</button><input type="range" id="zSk" min="0" max="1000" value="0" aria-label="${t('zSeek')}"><span id="zTm">${mmss(Math.round(a.m[a.m.length - 1]))}</span><button type="button" class="pill sm" id="zSp" aria-label="${t('zSpd')}">1×</button>` : `<button type="button" class="pill sm" id="zPl2">${ic('vol')} ${t('zPlay')}</button><span class="nz-sp"></span>`}<button type="button" class="pill sm" id="zBg" aria-pressed="${!!big}" aria-label="${t('zBig')}">A+</button></div>
  <p class="nz-hint">${t('zTap')}</p>
  <div class="nz-tx${big ? ' big' : ''}" id="lBody" lang="de" data-hl="b">${zBody(a)}</div></article>
  <section class="card nz-do"><h2>${t('zDo')}</h2><p class="mute">${t('zDoS')}</p><div class="nz-st"><button type="button" class="nz-go" id="zCd">${ic('cards')}<span><b>${t('zCards')}</b><small>${t('zW', { n: ws.length })}</small></span>${ic('right')}</button><button type="button" class="nz-go" id="zTs">${ic('exam')}<span><b>${t('zTest')}</b><small>${b == null ? t('zTestS', { n: a.q.length + Math.min(ZT, ws.length) }) : t('zBest', { p: b })}</small></span>${ic('right')}</button></div>
  <h3 lang="de">Wortschatz</h3><div class="lwl">${ws.map(w => `<div class="lwr"><b lang="de">${artHtml(w.de)}</b><span>${esc(w[LANG])}</span><button type="button" class="linkish" data-wid="${w.au}" data-sayw="${esc(zSay(w))}" aria-label="${esc(w.de)}">${ic('vol')}</button></div>`).join('')}</div></section>
  <p class="nz-nv">${pv ? `<a class="btn alt" href="#/lesen/${pv.n}">${ic('left')}Nr. ${pv.n}</a>` : '<span></span>'}${nx ? `<a class="btn alt" href="#/lesen/${nx.n}">Nr. ${nx.n}${ic('right')}</a>` : ''}</p>`;
  MARK.page('ls-z-' + n);
  $('#zCd').onclick = () => zCards(n); $('#zTs').onclick = () => zTest(n);
  $('#zBg').onclick = () => { const v = $('#lBody').classList.toggle('big'); $('#zBg').setAttribute('aria-pressed', v); try { localStorage.setItem('mz_lzb', v ? 1 : 0) } catch { } };
  if (a.m) zPlayer(a); else $('#zPl2').onclick = () => { if (speechSynthesis.speaking) return speechSynthesis.cancel(); a.b.forEach(x => { const u = new SpeechSynthesisUtterance(zPlain(x[1])); u.lang = 'de-DE'; u.rate = .92; speechSynthesis.speak(u) }) };
  zTaps(n);
}
const zSay = w => w.de.replace(/\s*\([^)]*\)\s*/g, ' ').split(', ')[0].replace(/\betw\./g, 'etwas').trim();
// ovoz: o'qilayotgan xatboshi chetida chiziq turadi (a.m — har xatboshi boshlanadigan soniya)
function zPlayer(a) {
  const B = $('#zPl'), S = $('#zSk'), T = $('#zTm'), D = a.m[a.m.length - 1], SP = [1, .85, .7]; let au = null, sp = 0, cur = -1, drag = false;
  const mark = i => { if (i == cur) return; $('#lBody')?.querySelector('.rd')?.classList.remove('rd'); cur = i; if (i >= 0) $('#lBody')?.querySelector(`[data-i="${i}"]`)?.classList.add('rd') };
  const ui = () => { const on = au && !au.paused; B.innerHTML = on ? '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>' : ic('play'); B.setAttribute('aria-label', t(on ? 'zPause' : 'zPlay')); if (!on) mark(-1) };
  const tick = () => { if (!au || drag) return; const x = au.currentTime; S.value = x / D * 1000; S.style.setProperty('--p', x / D * 100 + '%'); T.textContent = mmss(Math.round(Math.max(0, D - x))); if (!au.paused) { let i = -1; while (i + 1 < a.b.length && a.m[i + 1] <= x + .15) i++; while (i > 0 && a.b[i][0] == 'q') i--; mark(i) } };
  const get = () => { if (au) return au; au = ZAU = new Audio(`audio/t/${a.n}.mp3`); au.preservesPitch = true; au.ontimeupdate = tick; au.onplay = au.onpause = ui; au.onended = () => { au.currentTime = 0; ui(); tick() }; au.onerror = () => { toast(t('e_net'), 'bad'); ui() }; return au };
  B.onclick = () => { const p = get(); p.playbackRate = SP[sp]; if (p.paused) p.play().catch(() => { }); else p.pause() };
  S.oninput = () => { drag = true; S.style.setProperty('--p', S.value / 10 + '%'); T.textContent = mmss(Math.round(D - S.value / 1000 * D)) }; S.onchange = () => { drag = false; get().currentTime = S.value / 1000 * D };
  $('#zSp').onclick = e => { sp = (sp + 1) % SP.length; e.currentTarget.textContent = String(SP[sp]).replace('.', ',') + '×'; if (au) au.playbackRate = SP[sp] };
}
/* ---- so'zni bosganda tarjima: gazetaning o'z so'zi → saytdagi lug'at → onlayn ---- */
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
  ws.forEach(w => { const f = lForms(w.de); w.f?.forEach(x => f.forms.add(x)); f.forms.forEach(x => { if (!one.has(x)) one.set(x, w) }); f.pre.forEach(([p, n]) => pre.push([p, n, w])); f.ph.forEach(tk => ph.push([tk, w])) });
  ph.sort((a, b) => b[0].length - a[0].length); return { one, pre, ph };
}
let ZIX = null; const ZTR = {};
function zFind(s) {   // matndagi so'z lug'atda bormi (taxminiy shakl moslash: lForms)
  if (!ZIX) {
    ZIX = { h: new Map(), f: lIndex(WORDS).one }; const put = (k, w) => { k = k.toLowerCase(); if (k && !ZIX.h.has(k)) ZIX.h.set(k, w) };
    WORDS.forEach(w => w.de.split(' / ').forEach(p => put(headOf(p.trim()), w)));
    WORDS.forEach(w => w.de.split(' / ').forEach(p => { const m = /^(?:der|die|das) (\S+), (¨)?-(\S*)$/.exec(p.trim()); if (!m) return; const b = m[2] ? m[1].replace(/(au|a|o|u)(?=[^aouäöü]*$)/i, x => ({ au: 'äu', a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' })[x] || x) : m[1], pl = b + m[3]; put(pl, w); if (!/[ns]$/.test(pl)) put(pl + 'n', w) }));   // ko'plik: Haus, ¨-er -> Häuser(n)
  }
  const lo = s.toLowerCase(), big = /^[A-ZÄÖÜ]/.test(s), w = ZIX.h.get(lo) || (lo.length > 4 ? ZIX.f.get(lo) : null); return w && (isNoun(w.de) ? big : true) ? w : null;
}
async function zOnline(s) {
  const k = LANG + s; if (ZTR[k]) return ZTR[k]; const c = new AbortController(), tm = setTimeout(() => c.abort(), 8000);
  try { const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=de&tl=${LANG}&dt=t&q=${encodeURIComponent(s)}`, { signal: c.signal }), j = await r.json(), x = (j[0] || []).map(y => y[0]).join('').trim(); return x ? ZTR[k] = x : '' } catch { return '' } finally { clearTimeout(tm) }
}
function zTaps() {
  const box = $('#lBody'), W = /[\p{L}\p{M}-]/u; let no = 0;
  const pop = () => { let p = $('#lwPop'); if (!p) { p = document.createElement('div'); p.id = 'lwPop'; p.setAttribute('role', 'status'); document.body.append(p) } return p };
  const hide = () => { const p = $('#lwPop'); if (p) p.hidden = true; no++; document.querySelectorAll('.lw.act').forEach(x => x.classList.remove('act')) };
  const draw = (r, de, tr, id, say) => { const p = pop(); p.innerHTML = `<b lang="de">${artHtml(de)}</b><div>${tr == null ? '<span class="ld-bar"><i></i></span>' : esc(tr || t('zNone'))}</div><button type="button" class="linkish" ${id != null ? `data-wid="${id}" ` : ''}data-sayw="${esc(say)}" aria-label="${t('zPlay')}">${ic('vol')}</button>`; p.hidden = false;
    const w = Math.min(290, innerWidth - 16); p.style.width = w + 'px'; p.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px'; p.style.top = (r.bottom + 8 + p.offsetHeight < innerHeight - 70 ? r.bottom + 8 : r.top - p.offsetHeight - 8) + 'px' };
  const key = el => { hide(); const w = LWMAP[el.dataset.w]; el.classList.add('act'); draw(el.getBoundingClientRect(), w.de, w[LANG], w.au, zSay(w)) };
  const any = async e => {
    let n, o; if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(e.clientX, e.clientY); n = c?.offsetNode; o = c?.offset } else { const c = document.caretRangeFromPoint?.(e.clientX, e.clientY); n = c?.startContainer; o = c?.startOffset }
    if (!n || n.nodeType != 3 || !box.contains(n)) return hide(); const s = n.data; let i = o, j = o; while (i > 0 && W.test(s[i - 1])) i--; while (j < s.length && W.test(s[j])) j++; const x = s.slice(i, j).replace(/^-+|-+$/g, ''); if (!x) return hide();
    const g = document.createRange(); g.setStart(n, i); g.setEnd(n, j); const r = g.getBoundingClientRect(); if (e.clientX < r.left - 12 || e.clientX > r.right + 12 || e.clientY < r.top - 8 || e.clientY > r.bottom + 8) return hide();
    hide(); const me = no, w = zFind(x); if (w) return draw(r, w.de, w[LANG], w.id, w.de.split(/,| \/ /)[0]); draw(r, x, null, null, x); const tr = await zOnline(x); if (me == no && $('#lwPop') && !$('#lwPop').hidden) draw(r, x, tr, null, x);
  };
  box.onclick = e => { const el = e.target.closest('.lw'); e.stopPropagation(); if (String(getSelection?.() || '')) return; el ? key(el) : any(e) };
  box.onkeydown = e => { if ((e.key == 'Enter' || e.key == ' ') && e.target.matches('.lw')) { e.preventDefault(); key(e.target) } else if (e.key == 'Escape') hide() };
  app.onclick = e => { if (!e.target.closest('#lwPop')) hide() }; addEventListener('scroll', function f() { if (!box.isConnected) return removeEventListener('scroll', f); if ($('#lwPop') && !$('#lwPop').hidden) hide() }, { passive: true });
}
function zRoute(p) { const n = +p; return n && ZA[n] ? zPage(n) : zHome() }
