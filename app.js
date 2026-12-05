const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TITLES = {1:"Salomlashish, davlatlar, alifbo",2:"Kasblar, oilaviy holat, raqamlar",3:"Oila va tillar",4:"Mebel, sifatlar, narxlar",5:"Ranglar, buyumlar, materiallar",6:"Ofis va kompyuter",7:"Bo'sh vaqt, hobbi",8:"Hafta kunlari, kun vaqti, soat",9:"Ovqat va ichimliklar",10:"Transport va sayohat",11:"Kundalik ishlar",12:"Fasllar, oylar, bayramlar"};
const WORDS = window.VOCAB, WMAP = Object.fromEntries(WORDS.map(w => [w.id, w]));
const UNITS = [...new Set(WORDS.map(w => w.u))].sort((a, b) => a - b);
const SB = (window.SUPABASE_URL && window.supabase) ? supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
let ME = null, ADMIN = false, ATT = [], QZ = null, PROF = null, UID = null, ADM = null;
document.head.insertAdjacentHTML('beforeend','<style>.tag{display:inline-block;font-size:.7rem;padding:1px 7px;margin-left:6px;border-radius:6px;background:var(--slate);color:#fff;vertical-align:middle}.tiles{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.tile{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 16px;min-width:110px}.tile b{display:block;font-size:1.4rem}.tile span{color:var(--mute);font-size:.8rem}</style>');

/* ---------- ma'lumotlar qatlami: Supabase yoki lokal ---------- */
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mz:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
const mail = u => u + '@menschen.app';
const DB = {
  async init() {
    if (SB) {
      const { data } = await SB.auth.getSession(); const u = data.session?.user; UID = u?.id || null;
      ME = u ? (u.user_metadata?.username || u.email.split('@')[0]) : null;
      if (ME) { const r = await SB.from('profiles').select('*').eq('id', UID).maybeSingle(); PROF = r.data || null; ADMIN = PROF?.role == 'admin'; SB.rpc('touch_active').then(() => {}) }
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
  async signOut() { if (SB) await SB.auth.signOut(); localStorage.removeItem('mz_me'); ME = null; ADMIN = false; ATT = []; PROF = null; UID = null; ADM = null },
  async load() {
    if (SB) { const r = await SB.from('attempts').select('*').eq('user_id', UID).order('created', { ascending: false }).limit(2000); ATT = r.data || [] }
    else ATT = LS('mz_att', []).filter(a => a.username === ME).reverse();
  },
  async save(a) {
    a.username = ME;
    if (SB) { const r = await SB.from('attempts').insert(a).select().single(); if (r.error) throw r.error; ATT.unshift(r.data); return r.data }
    a.id = Date.now(); a.created = new Date().toISOString();
    const all = LS('mz_att', []); all.push(a); localStorage.setItem('mz_att', JSON.stringify(all)); ATT.unshift(a); return a;
  }
};
const mine = () => ATT;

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
function stats(att = mine()) {
  const s = {}; att.forEach(a => (a.answers || []).forEach(x => { const w = WMAP[x.id]; if (!w) return; const r = s[x.id] ??= { w: 0, r: 0 }; x.ok ? r.r++ : r.w++ })); return s;
}
const mistakeIds = (att) => Object.entries(stats(att)).filter(([, v]) => v.w > v.r).map(([k]) => +k);
const fmt = d => new Date(d).toLocaleString('uz', { dateStyle: 'short', timeStyle: 'short' });
const pct = a => a.total ? Math.round(100 * a.correct / a.total) : 0;

/* ---------- ko'rinishlar ---------- */
function nav() {
  $('#nav').innerHTML = `<b>📘 Menschen A1.1</b>` + (ME ? `<a href="#/">Bosh sahifa</a><a href="#/setup">Test</a><a href="#/mistakes">Xatolar</a>${ADMIN ? '<a href="#/admin">Admin</a>' : ''}<span class="sp"></span><span class="mute">${esc(ME)}${PROF?.badge ? ` <span class="tag">${esc(PROF.badge)}</span>` : ''}${SB ? '' : ' (lokal)'}</span><button class="alt" id="out" style="padding:5px 12px">Chiqish</button>` : '');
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
const UH = `<tr><th>Dars</th><th>Mavzu</th><th>So'zlar</th><th>To'g'ri javob</th></tr>`;
const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
function unitRows(att) {
  const s = stats(att);
  return UNITS.map(u => {
    const ws = WORDS.filter(w => w.u == u); let n = 0, ok = 0; ws.forEach(w => { const r = s[w.id]; if (r) { n += r.w + r.r; ok += r.r } });
    return `<tr><td>L${u}</td><td>${TITLES[u] || ''}</td><td>${ws.length}</td><td>${n ? `<div class="bar"><i style="width:${Math.round(100 * ok / n)}%"></i></div><small>${Math.round(100 * ok / n)}% (${n} javob)</small>` : '<span class="mute">hali yo\'q</span>'}</td></tr>`;
  }).join('');
}
function summary(att) {
  const s = stats(att); let m = 0, x = 0, n = 0, ok = 0;
  Object.values(s).forEach(v => { if (v.r >= 2 && v.r > v.w) m++; if (v.w > v.r) x++ }); att.forEach(a => { n += a.total; ok += a.correct });
  return { tests: att.length, q: n, acc: n ? Math.round(100 * ok / n) : 0, mastered: m, mistakes: x };
}
const histRows = att => att.slice(0, 15).map(a => `<tr><td>${fmt(a.created)}</td><td>${esc(a.units)}</td><td>${a.correct}/${a.total} (${pct(a)}%)</td><td><a href="#/result/${a.id}">ko'rish</a></td></tr>`).join('');
function home() {
  const sm = summary(mine()), m = mistakeIds().length;
  app.innerHTML = `<h1>Salom, ${esc(ME)}!</h1><div class="tiles">${tile(sm.tests, 'testlar')}${tile(sm.acc + '%', "to'g'ri javob")}${tile(sm.mastered + '/' + WORDS.length, "o'zlashtirilgan")}${tile(sm.mistakes, 'xatolar')}</div>
  <p><a class="btn" href="#/setup">Test boshlash</a> ${m ? `<a class="btn alt" href="#/setup/m">Xatolar ustida ishlash (${m})</a>` : ''} ${ADMIN ? '<a class="btn alt" href="#/admin">Admin</a>' : ''}</p>
  <div class="card"><h2>Darslar bo'yicha natijangiz</h2><table>${UH}${unitRows(mine())}</table></div>
  <div id="lb"></div>
  ${mine().length ? `<div class="card"><h2>Oxirgi urinishlar</h2><table><tr><th>Sana</th><th>Darslar</th><th>Natija</th><th></th></tr>${histRows(mine())}</table></div>` : ''}`;
  if (SB) SB.rpc('leaderboard').then(r => { if (r.data?.length && $('#lb')) $('#lb').innerHTML = `<div class="card"><h2>🏆 Reyting (eng faol 10 ta)</h2><table><tr><th>#</th><th>Login</th><th>Testlar</th><th>Savollar</th></tr>${r.data.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.username)}${x.badge ? `<span class="tag">${esc(x.badge)}</span>` : ''}</td><td>${x.tests}</td><td>${x.questions}</td></tr>`).join('')}</table></div>` });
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
  const a = [...ATT, ...(ADM?.attempts || [])].find(x => String(x.id) == id); if (!a) return location.hash = '#/';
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
async function loadAdm() {
  const [p, a] = await Promise.all([SB.from('profiles').select('*').order('created', { ascending: false }), SB.from('attempts').select('*').order('created', { ascending: false }).limit(5000)]);
  if (p.error || a.error) throw new Error((p.error || a.error).message);
  ADM = { profiles: p.data, attempts: a.data };
}
const byUser = () => { const g = {}; ADM.attempts.forEach(a => (g[a.user_id] ??= []).push(a)); return g };
async function admin() {
  if (!ADMIN) return location.hash = '#/';
  app.innerHTML = '<p class="mute">Yuklanmoqda…</p>';
  try { await loadAdm() } catch (e) { return app.innerHTML = `<div class="card bad">Xato: ${esc(e.message)}. admin.sql ishga tushirilganmi?</div>` }
  const g = byUser(), all = summary(ADM.attempts);
  app.innerHTML = `<h1>Admin panel</h1><div class="tiles">${tile(ADM.profiles.length, 'foydalanuvchi')}${tile(all.tests, 'test')}${tile(all.q, 'javob')}${tile(all.acc + '%', "o'rtacha aniqlik")}</div>
  <div class="card"><h2>Foydalanuvchilar</h2><div style="overflow-x:auto"><table><tr><th>Login</th><th>Ro'yxatdan o'tgan</th><th>Oxirgi faollik</th><th>Test</th><th>Aniqlik</th><th>O'zlashtirgan</th><th>Xato</th><th></th></tr>
  ${ADM.profiles.map(p => { const sm = summary(g[p.id] || []); return `<tr><td>${esc(p.username)}${p.role == 'admin' ? '<span class="tag">admin</span>' : ''}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}</td><td>${fmt(p.created)}</td><td>${fmt(p.last_active)}</td><td>${sm.tests}</td><td>${sm.acc}%</td><td>${sm.mastered}/${WORDS.length}</td><td>${sm.mistakes}</td><td><a href="#/admin/user/${p.id}">Batafsil</a></td></tr>` }).join('')}</table></div></div>`;
}
async function adminUser(id) {
  if (!ADMIN) return location.hash = '#/';
  if (!ADM) try { await loadAdm() } catch (e) { return location.hash = '#/admin' }
  const p = ADM.profiles.find(x => x.id == id); if (!p) return location.hash = '#/admin';
  const att = ADM.attempts.filter(a => a.user_id == id), sm = summary(att), ws = mistakeIds(att).map(i => WMAP[i]).filter(Boolean);
  app.innerHTML = `<p><a href="#/admin">← Admin</a></p><h1>${esc(p.username)}${p.role == 'admin' ? '<span class="tag">admin</span>' : ''}${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}</h1>
  <div class="tiles">${tile(sm.tests, 'testlar')}${tile(sm.acc + '%', "to'g'ri javob")}${tile(sm.mastered + '/' + WORDS.length, "o'zlashtirilgan")}${tile(sm.mistakes, 'xatolar')}</div>
  <div class="card"><h2>Boshqaruv</h2><label>Rol <select id="role"><option value="user">user</option><option value="admin">admin</option></select></label>
  <label>Belgi (masalan VIP) <input type="text" id="bdg" maxlength="12" value="${esc(p.badge || '')}"></label>
  <label>Premium muddati <input type="date" id="prem" value="${p.premium_until ? p.premium_until.slice(0, 10) : ''}"></label>
  <p><button id="sv">Saqlash</button> <button class="alt" id="rst">Natijalarini o'chirish</button> <span id="msg"></span></p></div>
  <div class="card"><h2>Darslar bo'yicha</h2><table>${UH}${unitRows(att)}</table></div>
  <div class="card"><h2>Xato so'zlar (${ws.length})</h2>${ws.length ? `<table>${ws.map(w => `<tr><td>L${w.u}</td><td>${w.e} ${esc(w.de)}</td><td>${esc(w.uz)}</td></tr>`).join('')}</table>` : '<span class="mute">Xato yo\'q</span>'}</div>
  <div class="card"><h2>Test tarixi</h2>${att.length ? `<table><tr><th>Sana</th><th>Darslar</th><th>Natija</th><th></th></tr>${histRows(att)}</table>` : '<span class="mute">Hali test yo\'q</span>'}</div>`;
  $('#role').value = p.role;
  const say = (t, c) => { $('#msg').textContent = t; $('#msg').className = c };
  $('#sv').onclick = async () => {
    const r = await SB.from('profiles').update({ role: $('#role').value, badge: $('#bdg').value.trim() || null, premium_until: $('#prem').value ? $('#prem').value + 'T23:59:59Z' : null }).eq('id', id).select().single();
    if (r.error) say('Xato: ' + r.error.message, 'bad'); else { Object.assign(p, r.data); say('Saqlandi ✔', 'ok') }
  };
  $('#rst').onclick = async () => {
    if (!confirm(p.username + ' ning barcha natijalari o\'chiriladi. Davom etasizmi?')) return;
    const r = await SB.from('attempts').delete().eq('user_id', id);
    if (r.error) return say('Xato: ' + r.error.message, 'bad'); ADM.attempts = ADM.attempts.filter(a => a.user_id != id); adminUser(id);
  };
}
function route() {
  const [, r, p, q] = (location.hash || '#/').split('/'); nav();
  if (!ME) return authView(r == 'register');
  if (r == 'quiz') quiz(); else if (r == 'setup') setup(p == 'm'); else if (r == 'result') result(p);
  else if (r == 'mistakes') mistakes(); else if (r == 'admin') (p == 'user' ? adminUser(q) : admin()); else home();
}
window.addEventListener('hashchange', route);
DB.init().then(route).catch(e => app.innerHTML = '<div class="card bad">Xato: ' + esc(e.message) + '</div>');
