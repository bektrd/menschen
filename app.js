const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TITLES = {1:"Salomlashish, davlatlar, alifbo",2:"Kasblar, oilaviy holat, raqamlar",3:"Oila va tillar",4:"Mebel, sifatlar, narxlar",5:"Ranglar, buyumlar, materiallar",6:"Ofis va kompyuter",7:"Bo'sh vaqt, hobbi",8:"Hafta kunlari, kun vaqti, soat",9:"Ovqat va ichimliklar",10:"Transport va sayohat",11:"Kundalik ishlar",12:"Fasllar, oylar, bayramlar"};
const WORDS = window.VOCAB, WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
const UNITS = [...new Set(WORDS.map(w => w.u))].sort((a, b) => a - b);
const SB = (window.SUPABASE_URL && window.supabase) ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let ME = null, ADMIN = false, ATT = [], QZ = null;

/* ---------- ma'lumotlar qatlami: Supabase yoki lokal ---------- */
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mz:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const mail = u => u + '@menschen.app';
const DB = {
  async init() {
    if (SB) {
      const { data } = await SB.auth.getSession(); const u = data.session?.user;
      ME = u ? (u.user_metadata?.username || u.email.split('@')[0]) : null;
      if (ME) { const r = await SB.from('admins').select('user_id'); ADMIN = !!r.data?.length; }
    } else ME = localStorage.getItem('mz_me');
    if (ME) await DB.load();
  },
  async signUp(u, p) {
    if (SB) { const { error } = await SB.auth.signUp({ email: mail(u), password: p, options: { data: { username: u } } }); if (error) throw error; return DB.signIn(u, p) }
    const us = LS('mz_users', {}); if (us[u]) throw new Error("Bu login band");
    us[u] = await sha(p); localStorage.setItem('mz_users', JSON.stringify(us)); localStorage.setItem('mz_me', u); ME = u;
  },
  async signIn(u, p) {
    if (SB) { const { error } = await SB.auth.signInWithPassword({ email: mail(u), password: p }); if (error) throw new Error("Login yoki parol noto'g'ri"); await DB.init(); return }
    if (LS('mz_users', {})[u] !== await sha(p)) throw new Error("Login yoki parol noto'g'ri");
    localStorage.setItem('mz_me', u); ME = u;
  },
  async signOut() { if (SB) await SB.auth.signOut(); localStorage.removeItem('mz_me'); ME = null; ADMIN = false; ATT = [] },
  async load() {
    if (SB) { const r = await SB.from('attempts').select('*').order('created', { ascending: false }).limit(2000); ATT = r.data || [] }
    else ATT = LS('mz_att', []).filter(a => a.username === ME).reverse();
  },
  async save(a) {
    a.username = ME;
    if (SB) { const r = await SB.from('attempts').insert(a).select().single(); if (r.error) throw r.error; ATT.unshift(r.data); return r.data }
    a.id = Date.now(); a.created = new Date().toISOString();
    const all = LS('mz_att', []); all.push(a); localStorage.setItem('mz_att', JSON.stringify(all)); ATT.unshift(a); return a;
  }
};
const mine = () => SB ? ATT.filter(a => a.username === ME) : ATT;

/* ---------- yordamchilar ---------- */
const norm = s => s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[’'`.?!]/g,'').replace(/\s+/g,' ').trim();
function accepts(t, lang) {
  const out = new Set([t]);
  for (let p of (lang == 'de' ? t.split(' / ') : t.split(/[;\/,]/))) {
    if (lang == 'de') p = p.split(',')[0]; p = p.trim();
    out.add(p); out.add(p.replace(/\(.*?\)\s*/g, '').trim()); out.add(p.replace(/\./g, ''));
  } return [...out].filter(Boolean);
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
function stats() {
  const s = {}; mine().forEach(a => (a.answers || []).forEach(x => { const w = WMAP[x.id]; if (!w) return; const r = s[x.id] ??= { w: 0, r: 0 }; x.ok ? r.r++ : r.w++ })); return s;
}
const mistakeIds = () => Object.entries(stats()).filter(([, v]) => v.w > v.r).map(([k]) => +k);
const fmt = d => new Date(d).toLocaleString('uz', { dateStyle: 'short', timeStyle: 'short' });
const pct = a => a.total ? Math.round(100 * a.correct / a.total) : 0;

/* ---------- ko'rinishlar ---------- */
function nav() {
  $('#nav').innerHTML = `<b>📘 Menschen A1.1</b>` + (ME ? `<a href="#/">Bosh sahifa</a><a href="#/setup">Test</a><a href="#/mistakes">Xatolar</a>${ADMIN ? '<a href="#/admin">Admin</a>' : ''}<span class="sp"></span><span class="mute">${esc(ME)}${SB ? '' : ' (lokal)'}</span><button class="alt" id="out" style="padding:5px 12px">Chiqish</button>` : '');
  if (ME) $('#out').onclick = async () => { await DB.signOut(); location.hash = '#/login'; route() };
}
function authView(reg) {
  app.innerHTML = `<div class="card" style="max-width:400px;margin:40px auto"><h1>${reg ? "Ro'yxatdan o'tish" : 'Kirish'}</h1>
  <form id="f"><input type="text" id="u" placeholder="Login (a-z, 0-9)" autocomplete="username" required><input type="password" id="p" placeholder="Parol (kamida 6 belgi)" autocomplete="${reg ? 'new' : 'current'}-password" required minlength="6">
  <p id="err" class="bad"></p><button>${reg ? 'Hisob yaratish' : 'Kirish'}</button> <a class="btn alt" href="#/${reg ? 'login' : 'register'}">${reg ? 'Kirish' : "Ro'yxatdan o'tish"}</a></form>
  ${SB ? '' : '<p class="mute"><small>Lokal rejim: hisoblar faqat shu brauzerda saqlanadi.</small></p>'}</div>`;
  $('#f').onsubmit = async e => {
    e.preventDefault(); const u = $('#u').value.trim().toLowerCase(), p = $('#p').value;
    if (!/^[a-z0-9_.-]{3,20}$/.test(u)) return $('#err').textContent = "Login: 3–20 ta lotin harf, raqam yoki _ . -";
    try { await (reg ? DB.signUp(u, p) : DB.signIn(u, p)); await DB.init(); location.hash = '#/'; route() } catch (x) { $('#err').textContent = x.message }
  };
}
function home() {
  const s = stats(), rows = UNITS.map(u => {
    const ws = WORDS.filter(w => w.u == u); let n = 0, ok = 0; ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r } });
    return `<tr><td>L${u}</td><td>${TITLES[u] || ''}</td><td>${ws.length}</td><td>${n ? `<div class="bar"><i style="width:${Math.round(100 * ok / n)}%"></i></div><small>${Math.round(100 * ok / n)}% (${n} javob)</small>` : '<span class="mute">hali yo\'q</span>'}</td></tr>`;
  }).join(''), m = mistakeIds().length;
  app.innerHTML = `<h1>Salom, ${esc(ME)}!</h1><div class="card"><h2>Darslar bo'yicha natijangiz</h2><table><tr><th>Dars</th><th>Mavzu</th><th>So'zlar</th><th>To'g'ri javob</th></tr>${rows}</table>
  <p><a class="btn" href="#/setup">Test boshlash</a> ${m ? `<a class="btn alt" href="#/setup/m">Xatolar ustida ishlash (${m})</a>` : ''}</p></div>
  ${mine().length ? `<div class="card"><h2>Oxirgi urinishlar</h2><table><tr><th>Sana</th><th>Darslar</th><th>Natija</th><th></th></tr>${mine().slice(0, 10).map(a => `<tr><td>${fmt(a.created)}</td><td>${esc(a.units)}</td><td>${a.correct}/${a.total} (${pct(a)}%)</td><td><a href="#/result/${a.id}">ko'rish</a></td></tr>`).join('')}</table></div>` : ''}`;
}
function setup(onlyM, err) {
  app.innerHTML = `<h1>Test sozlamalari</h1>${err ? `<p class="bad">${err}</p>` : ''}<form id="f" class="card"><h2>1. Qaysi darslar (Lektion)?</h2>
  <p><a href="#" id="all">hammasi</a> · <a href="#" id="none">tozalash</a></p><div class="grid">${UNITS.map((u, i) => `<label class="chip"><input class="u" type="checkbox" value="${u}" ${i == 0 || onlyM ? 'checked' : ''}>L${u} <span class="mute">${(TITLES[u] || '').slice(0, 22)}</span></label>`).join('')}</div>
  <h2>2. Yo'nalish</h2><select id="dir"><option value="uz-de">O'zbekcha → Nemischa</option><option value="de-uz">Nemischa → O'zbekcha</option><option value="mix" selected>Aralash</option></select>
  <h2>3. Javob turi</h2><select id="mode"><option value="choice">Variantlardan tanlash</option><option value="type">O'zim yozaman (taxmin qilib bo'lmaydi)</option></select>
  <div id="no"><label>Variantlar soni (2–12): <input type="number" id="nopts" value="8" min="2" max="12"></label></div>
  <h2>4. Savollar soni</h2><select id="cnt"><option>10</option><option selected>20</option><option>40</option><option value="0">Hammasi</option></select>
  <p><label><input type="checkbox" id="emo" checked> Rasm (emoji) ko'rsatish</label><label><input type="checkbox" id="onlym" ${onlyM ? 'checked' : ''}> Faqat xato qilgan so'zlarim</label></p><button>Boshlash</button></form>`;
  const cb = () => document.querySelectorAll('.u');
  $('#all').onclick = e => { e.preventDefault(); cb().forEach(c => c.checked = true) }; $('#none').onclick = e => { e.preventDefault(); cb().forEach(c => c.checked = false) };
  $('#mode').onchange = e => $('#no').style.display = e.target.value == 'choice' ? 'block' : 'none';
  $('#f').onsubmit = e => { e.preventDefault(); startQuiz({ units: [...cb()].filter(c => c.checked).map(c => +c.value), dir: $('#dir').value, mode: $('#mode').value, n: Math.max(2, Math.min(12, +$('#nopts').value || 8)), cnt: +$('#cnt').value, emo: $('#emo').checked, onlyM: $('#onlym').checked }) };
}
function startQuiz(o) {
  let ws = WORDS.filter(w => o.units.includes(w.u)); if (o.onlyM) { const m = new Set(mistakeIds()); ws = ws.filter(w => m.has(w.id)) }
  if (!ws.length) return setup(false, "Tanlangan shartlarga mos so'z topilmadi.");
  ws = shuffle(ws.slice()); if (o.cnt) ws = ws.slice(0, o.cnt);
  let pool = WORDS.filter(w => o.units.includes(w.u)); if (pool.length < o.n) pool = WORDS;
  const qs = ws.map(w => {
    const d = o.dir == 'mix' ? (Math.random() < .5 ? 'uz-de' : 'de-uz') : o.dir, q = d == 'uz-de' ? w.uz : w.de, a = d == 'uz-de' ? w.de : w.uz;
    const it = { id: w.id, dir: d, q, a, acc: accepts(a, d == 'uz-de' ? 'de' : 'uz'), emoji: o.emo ? w.e : '' };
    if (o.mode == 'choice') { const wr = []; for (const x of shuffle(pool.slice())) { const t = d == 'uz-de' ? x.de : x.uz; if (x.id != w.id && t != a && !wr.includes(t)) wr.push(t); if (wr.length >= o.n - 1) break } it.opts = shuffle([...wr, a]) }
    return it;
  });
  QZ = { qs, o, i: 0, res: [], done: false }; location.hash = '#/quiz'; 
}
function quiz() {
  if (!QZ) return location.hash = '#/setup';
  const q = QZ.qs[QZ.i], o = QZ.o;
  app.innerHTML = `<div class="card" style="text-align:center"><div class="mute">${QZ.i + 1} / ${QZ.qs.length}</div><div class="bar"><i style="width:${QZ.i / QZ.qs.length * 100}%"></i></div>
  <div style="font-size:3rem;margin-top:14px">${q.emoji}</div><div style="font-size:1.6rem;margin:8px 0 18px">${esc(q.q)}</div><div class="mute">${q.dir == 'uz-de' ? 'Nemischasini toping' : "O'zbekchasini toping"}</div>
  ${o.mode == 'choice' ? `<div class="opts" id="opts">${q.opts.map(x => `<button class="alt">${esc(x)}</button>`).join('')}</div>` : `<form id="tf"><input type="text" id="ti" autocomplete="off" autocapitalize="off" placeholder="Javobni yozing…"><button>Tekshirish</button></form>`}
  <p id="fb" style="min-height:2em;font-size:1.1rem"></p><button id="next" style="display:none">Keyingi ↵</button></div>`;
  QZ.done = false;
  const answer = (g, ok, btn) => {
    if (QZ.done) return; QZ.done = true; QZ.res.push({ id: q.id, d: q.dir, g, ok });
    if (o.mode == 'choice') document.querySelectorAll('#opts button').forEach(b => { b.disabled = true; if (b.textContent == q.a) { b.style.background = 'var(--ok)'; b.style.color = '#fff' } });
    if (btn && !ok) { btn.style.background = 'var(--bad)'; btn.style.color = '#fff' }
    $('#fb').className = ok ? 'ok' : 'bad'; $('#fb').textContent = ok ? "✔ To'g'ri!" : "✘ To'g'ri javob: " + q.a;
    if ($('#ti')) $('#ti').disabled = true; $('#next').style.display = 'inline-block'; $('#next').focus();
  };
  if (o.mode == 'choice') document.querySelectorAll('#opts button').forEach(b => b.onclick = () => answer(b.textContent, b.textContent == q.a, b));
  else { $('#tf').onsubmit = e => { e.preventDefault(); const g = $('#ti').value; answer(g, q.acc.some(a => norm(a) == norm(g))) }; $('#ti').focus() }
  $('#next').onclick = next;
}
async function next() {
  if (!QZ?.done) return; QZ.i++; if (QZ.i < QZ.qs.length) return quiz();
  $('#next').disabled = true; $('#fb').textContent = 'Natija saqlanmoqda…';
  const o = QZ.o, a = { units: o.units.slice().sort((x, y) => x - y).join(','), mode: o.mode, direction: o.dir, total: QZ.res.length, correct: QZ.res.filter(r => r.ok).length, answers: QZ.res };
  QZ = null; try { const s = await DB.save(a); location.hash = '#/result/' + s.id } catch (e) { $('#fb').textContent = 'Saqlashda xato: ' + e.message }
}
function result(id) {
  const a = ATT.find(x => String(x.id) == id); if (!a) return location.hash = '#/';
  const row = (x, c) => { const w = WMAP[x.id] || {}, uz = x.d == 'uz-de'; return `<tr><td>${w.e || ''} ${esc(uz ? w.uz : w.de)}</td>${c ? `<td class="bad">${esc(x.g) || '—'}</td>` : ''}<td class="${c ? 'ok' : ''}">${esc(uz ? w.de : w.uz)}</td></tr>` };
  const wr = a.answers.filter(x => !x.ok), rt = a.answers.filter(x => x.ok);
  app.innerHTML = `<h1>Natija: ${a.correct} / ${a.total} (${pct(a)}%)</h1><p><a class="btn" href="#/setup">Yangi test</a> ${wr.length ? '<a class="btn alt" href="#/setup/m">Xatolar ustida ishlash</a>' : ''}</p>
  ${wr.length ? `<div class="card"><h2 class="bad">Xatolar (${wr.length})</h2><table><tr><th>Savol</th><th>Sizning javob</th><th>To'g'ri javob</th></tr>${wr.map(x => row(x, 1)).join('')}</table></div>` : '<div class="card">Hammasi to\'g\'ri! 🎉</div>'}
  ${rt.length ? `<div class="card"><h2 class="ok">To'g'ri javoblar (${rt.length})</h2><table>${rt.map(x => row(x, 0)).join('')}</table></div>` : ''}`;
}
function mistakes() {
  const ids = mistakeIds(), ws = ids.map(i => WMAP[i]).filter(Boolean).sort((a, b) => a.u - b.u);
  app.innerHTML = `<h1>Xatolar ustida ishlash</h1>` + (ws.length ? `<div class="card"><table><tr><th>Dars</th><th>Nemischa</th><th>O'zbekcha</th></tr>${ws.map(w => `<tr><td>L${w.u}</td><td>${w.e} ${esc(w.de)}</td><td>${esc(w.uz)}</td></tr>`).join('')}</table><p><a class="btn" href="#/setup/m">Faqat shularni mashq qilish</a></p></div>` : `<div class="card">Hozircha xato so'zlar yo'q. Test ishlang! 🙂</div>`);
}
async function admin() {
  if (!ADMIN) return location.hash = '#/';
  await DB.load(); const by = {}; ATT.forEach(a => { const u = by[a.username] ??= { n: 0, c: 0, t: 0, last: a.created }; u.n++; u.c += a.correct; u.t += a.total; if (a.created > u.last) u.last = a.created });
  app.innerHTML = `<h1>Admin: foydalanuvchilar</h1><div class="card"><table><tr><th>Login</th><th>Urinishlar</th><th>To'g'ri javob</th><th>Oxirgi</th></tr>${Object.entries(by).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.n}</td><td>${v.t ? Math.round(100 * v.c / v.t) : 0}%</td><td>${fmt(v.last)}</td></tr>`).join('') || '<tr><td colspan=4>Hali natija yo\'q</td></tr>'}</table></div>
  <div class="card"><h2>Oxirgi urinishlar</h2><table><tr><th>Login</th><th>Sana</th><th>Darslar</th><th>Natija</th></tr>${ATT.slice(0, 50).map(a => `<tr><td>${esc(a.username)}</td><td>${fmt(a.created)}</td><td>${esc(a.units)}</td><td>${a.correct}/${a.total} (${pct(a)}%)</td></tr>`).join('')}</table></div>`;
}
function route() {
  const [, r, p] = (location.hash || '#/').split('/'); nav();
  if (!ME) return authView(r == 'register');
  if (r == 'quiz') quiz(); else if (r == 'setup') setup(p == 'm'); else if (r == 'result') result(p);
  else if (r == 'mistakes') mistakes(); else if (r == 'admin') admin(); else home();
}
window.addEventListener('hashchange', route);
DB.init().then(route).catch(e => app.innerHTML = '<div class="card bad">Xato: ' + esc(e.message) + '</div>');
