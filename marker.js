/* diePerspektive — RANGLI MARKER (2027-01-01): matndagi so'zlarni o'zi uchun bo'yash (telc mock, Lesen bo'limi, universitet imtihoni) va natijadagi kalit so'zlar.
   kurs.js dan keyin, mock.js dan oldin ulanadi. Bo'yaladigan har bir matnda data-hl="<nomi>" bo'lsin, sahifa chizilgach MARK.page('<hujjat>') chaqirilsin.
   Belgilar faqat shu qurilmada: localStorage mz_hl_<login> = { hujjat: { t: vaqt, b: { nomi: [[so'zdan, so'zgacha, rang]] } } } (oxirgi 40 ta hujjat). */
Object.assign(window.T2, {
  mkrT: "Rangli marker|Цветной маркер|Highlighter", mkrH: "So'zni bosing yoki matn ustidan suring|Нажмите на слово или проведите по тексту|Tap a word or drag across the text",
  mkr1: "Sariq|Жёлтый|Yellow", mkr2: "Yashil|Зелёный|Green", mkr3: "Pushti|Розовый|Pink", mkr4: "Ko'k|Синий|Blue", mkrE: "O'chirg'ich|Ластик|Eraser", mkrC: "Hamma belgilarni o'chirish|Стереть все отметки|Clear all marks",
  mkrQ: "Hamma belgilaringiz o'chirilsinmi?|Стереть все ваши отметки?|Clear all your marks?", mkrX: "Markerni yopish|Закрыть маркер|Close highlighter"
});
window.MARK = (() => {
  // bo'yalmaydigan joylar: tugma, ro'yxat, savol raqami, bo'sh joy
  const SKIP = 'button,select,option,sup,.exfill,.mk-no,.mk-ak,.gap', CTRL = 'button,a,select,summary,input,textarea,label', KEY = () => 'mz_hl_' + (ME || '');
  let doc = null, ro = false, on = false, S = {}, ui = null, dn = null, col = 1; try { col = Math.min(4, Math.max(0, +(localStorage.getItem('mz_mkc') ?? 1))) } catch { }
  const read = () => LS(KEY(), {}) || {};
  function write() { try { const a = read(); if (Object.keys(S).length) a[doc] = { t: Date.now(), b: S }; else delete a[doc]; const ks = Object.keys(a).sort((x, y) => a[y].t - a[x].t); ks.slice(40).forEach(k => delete a[k]); localStorage.setItem(KEY(), JSON.stringify(a)) } catch { } }
  const walk = b => document.createTreeWalker(b, 5, { acceptNode: n => n.nodeType == 1 ? (n.matches(SKIP) ? 2 : 3) : 1 });

  /* ---- so'zlarga ajratish: har so'z <span class="mkr-w">, orasi <span class="mkr-s"> ---- */
  function prep(b) {
    if (b._w) return b._w; const w = b._w = [], s = b._s = [], tw = walk(b), ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
    for (const n of ns) {
      if (!/\S/.test(n.data)) { if (w.length && n.data && n.parentNode != b) { const e = document.createElement('span'); e.className = 'mkr-s'; n.replaceWith(e); e.append(n); s.push([e, w.length - 1]) } continue }
      const f = document.createDocumentFragment(); for (const x of n.data.split(/(\s+)/)) { if (!x) continue; const e = document.createElement('span'); e.textContent = x; if (/\S/.test(x)) { e.className = 'mkr-w'; e._i = w.length; w.push(e) } else { e.className = 'mkr-s'; s.push([e, w.length - 1]) } f.append(e) } n.replaceWith(f);
    }
    return w;
  }
  const colors = b => { const a = new Uint8Array(b._w.length); (S[b.dataset.hl] || []).forEach(([f, t, c]) => a.fill(c, f, t + 1)); return a };
  const near = (x, y) => x?.closest('p,li,h3,h4,strong,td') == y?.closest('p,li,h3,h4,strong,td');
  function paint(b, a) { b._w.forEach((e, i) => { const c = a[i] ? 'mkr-w mkr-' + a[i] : 'mkr-w'; if (e.className != c) e.className = c }); b._s.forEach(([e, i]) => { const c = i >= 0 && a[i] && a[i] == a[i + 1] && near(b._w[i], b._w[i + 1]) ? 'mkr-s mkr-' + a[i] : 'mkr-s'; if (e.className != c) e.className = c }) }
  function keep(b, a) { const r = []; for (let i = 0; i < a.length; i++) if (a[i]) { let j = i; while (a[j + 1] == a[i]) j++; r.push([i, j, a[i]]); i = j } const k = b.dataset.hl; if (r.length) S[k] = r; else delete S[k]; write() }

  /* ---- barmoq va sichqoncha: bosish — bitta so'z, yonga surish — oraliq; tepaga-pastga surish sahifani aylantiradi ---- */
  const OFF = [[0, 0], [-6, 0], [6, 0], [0, -7], [0, 7], [-13, 0], [13, 0], [0, -13], [0, 13]];
  const at = (x, y, b) => { for (const [i, j] of OFF) { const e = document.elementFromPoint(x + i, y + j)?.closest('.mkr-w'); if (e && e._i != null && b.contains(e)) return e._i } return -1 };
  const live = () => on && !ro && doc;
  function range() { const a = dn.a.slice(), [f, t] = dn.i < dn.j ? [dn.i, dn.j] : [dn.j, dn.i]; a.fill(col, f, t + 1); return a }
  addEventListener('pointerdown', e => {
    dn = null; if (!live() || e.button || !e.isPrimary) return; const b = e.target.closest?.('[data-hl]'); if (!b || e.target.closest(CTRL) || !b._w) return; const i = at(e.clientX, e.clientY, b); if (i < 0) return;
    dn = { b, i, j: i, x: e.clientX, y: e.clientY, mv: 0, a: colors(b), id: e.pointerId }; if (e.pointerType == 'mouse') e.preventDefault();
  }, true);
  addEventListener('pointermove', e => { if (!dn || e.pointerId != dn.id) return; if (!dn.mv && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < 7) return; const j = at(e.clientX, e.clientY, dn.b); if (dn.mv && (j < 0 || j == dn.j)) return; dn.mv = 1; if (j >= 0) dn.j = j; paint(dn.b, range()) }, true);
  addEventListener('pointerup', e => { if (!dn || e.pointerId != dn.id) return; const d = dn; let a; if (d.mv) a = range(); else { a = d.a.slice(); a[d.i] = a[d.i] == col ? 0 : col } dn = null; paint(d.b, a); keep(d.b, a); hap('tap') }, true);
  addEventListener('pointercancel', () => { if (dn) { paint(dn.b, dn.a); dn = null } }, true);
  addEventListener('click', e => { if (live() && e.target.closest?.('[data-hl]') && !e.target.closest(CTRL)) { e.stopPropagation(); e.preventDefault() } }, true);
  addEventListener('keydown', e => { if (e.key == 'Escape' && on) set(false) });

  /* ---- tugma va ranglar paneli ---- */
  function draw() {
    if (!ui) { ui = document.createElement('div'); ui.id = 'mkr'; document.body.append(ui); ui.onclick = press }
    ui.hidden = !doc || ro; document.body.classList.toggle('hasmkr', !ui.hidden); document.documentElement.classList.toggle('mkr', !!live()); if (ui.hidden) return;
    const B = (k, cls, tx, inn, pr) => `<button type="button" data-m="${k}" class="${cls}" aria-label="${tx}" title="${tx}"${pr == null ? '' : ` aria-pressed="${pr}"`}>${inn}</button>`;
    ui.className = on ? 'on' : ''; ui.innerHTML = on ? `<div class="mkr-p" role="toolbar" aria-label="${t('mkrT')}">${[1, 2, 3, 4].map(c => B(c, 'mkr-c c' + c + (col == c ? ' sel' : ''), t('mkr' + c), '<i></i>', col == c)).join('')}<u></u>${B(0, 'mkr-b' + (col ? '' : ' sel'), t('mkrE'), ic('erase'), !col)}${B('clr', 'mkr-b', t('mkrC'), ic('trash'))}${B('x', 'mkr-b', t('mkrX'), ic('x'))}</div>` : B('open', 'mkr-f', t('mkrT'), ic('mark'));
  }
  async function press(e) {
    const k = e.target.closest('[data-m]')?.dataset.m; if (k == null) return; hap('tap'); if (k == 'open') return set(true); if (k == 'x') return set(false);
    if (k == 'clr') { if (!Object.keys(S).length || !(await ask(t('mkrQ')))) return; S = {}; write(); bl().forEach(b => b._w && paint(b, colors(b))); return }
    col = +k; try { localStorage.setItem('mz_mkc', col) } catch { } draw(); ui.querySelector(`[data-m="${k}"]`)?.focus({ preventScroll: true });
  }
  const bl = (r = document) => [...r.querySelectorAll('[data-hl]')];
  function set(v) { on = v; if (on) bl().forEach(prep); draw(); ui.querySelector(on ? '.sel' : '.mkr-f')?.focus({ preventScroll: true }); if (on && !LS('mz_mkh', 0)) { toast(t('mkrH'), 'ok', 4500); try { localStorage.setItem('mz_mkh', '1') } catch { } } }
  function show(r) { bl(r).forEach(b => { if (S[b.dataset.hl] || live()) { prep(b); paint(b, colors(b)) } }) }

  /* ---- kalit so'z: iborani matndan topib bo'yaydi. near — savol raqami (bo'sh joyga eng yaqini olinadi), n — yoniga yoziladigan raqam ---- */
  function kw(b, xs, { n, near } = {}) {
    let miss = 0;
    for (const x of xs) {
      let s = '', gap = -1; const ns = [], tw = document.createTreeWalker(b, 5, { acceptNode: e => e.nodeType == 1 && e.matches(SKIP) ? (e.matches('.exfill') && near && e.querySelector('sup')?.textContent == near && (gap = s.length), 2) : 1 });
      while (tw.nextNode()) { const e = tw.currentNode; if (e.nodeType == 1) { if (/^(P|LI|STRONG|H3|H4|BR|DIV)$/.test(e.tagName)) s += '\n'; continue } ns.push([e, s.length]); s += e.data }
      let p = s.indexOf(x); if (p < 0) { miss++; continue } if (gap >= 0) for (let q = p; q >= 0; q = s.indexOf(x, q + 1)) if (Math.abs(q - gap) < Math.abs(p - gap)) p = q;
      const z = p + x.length; for (let i = ns.length - 1; i >= 0; i--) { let [e, o] = ns[i]; const f = Math.max(p, o) - o, g = Math.min(z, o + e.data.length) - o; if (f >= g) continue; if (g < e.data.length) e.splitText(g); if (f > 0) e = e.splitText(f); const m = document.createElement('span'); m.className = 'mkr-kw'; if (n && o + f == p) m.dataset.n = n; e.replaceWith(m); m.append(e) }
    }
    return miss;
  }
  return {
    page(d, o = {}) { doc = d; ro = !!o.ro; S = read()[d]?.b || {}; show(document); draw(); return Object.keys(S).length },
    show, kw, off() { if (!doc) return; doc = null; on = false; dn = null; S = {}; draw() },
    move(a, b) { try { const x = read(); if (!x[a]) return; x[b] = x[a]; delete x[a]; localStorage.setItem(KEY(), JSON.stringify(x)) } catch { } }
  };
})();
