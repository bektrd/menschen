// Menschen A2 o'qish matnlari: tools/menschen/lesen.txt → lesen-a2.js.  Ishlatish: node tools/menschen/build_l.js
// Lug'ati: '=' qatorlari + matnda uchragan A2 so'zlari (vocab.js, shu darsgacha). 5-maydon — lug'atdan farqli shakllar (gestritten, lief).
const fs = require('fs'), R = __dirname + '/../../'; global.window = {}; require(R + 'vocab.js');
const src = fs.readFileSync(R + 'app.js', 'utf8'), i = src.indexOf('function lForms('), j = src.indexOf('function lTextHtml('); eval(src.slice(i, j).replace(/function (\w+)/g, 'global.$1 = function $1'));
const V = window.VOCAB.filter(w => /^a2/.test(w.b || '')).map(w => w.sp ? { ...w, de: w.de.replace(new RegExp('(^|\\s)' + w.sp + '(?=[a-zäöüß])'), x => x + '.') } : w),   // bu yerda ajraladigan fe'l nuqta bilan (IRR kalitlari), natijada nuqta yozilmaydi
  err = [], L = []; let cur = null;
const IRR = { streiten: 'gestritten', 'übergeben': 'übergeben', laufen: 'gelaufen,läuft', backen: 'gebacken,bäckt', 'um.ziehen': 'umgezogen,ziehen', 'aus.sehen': 'sieht', vergessen: 'vergessen', 'sich freuen': 'gefreut', 'sich ärgern': 'geärgert,ärgert,ärgere,ärgern', 'sich erinnern (an)': 'erinnere,erinnert', 'sich unterhalten': 'unterhalten', 'weg.werfen': 'werfen', 'sich verlieben (in)': 'verliebt', schreiben: 'geschrieben', 'sich interessieren (für)': 'interessiere,interessiert', 'an.fangen': 'angefangen,fängt', gewinnen: 'gewonnen', entscheiden: 'entschieden', erkennen: 'erkennen', finden: 'gefunden', 'auf.hören': 'aufgehört,aufhören', wissen: 'wusste', 'auf.brechen': 'aufgebrochen', stehlen: 'gestohlen', 'sich bedanken': 'bedankt', 'denken, dachte': 'dachte', 'ab.lehnen': 'abgelehnt', 'sich einigen': 'geeinigt', steigen: 'gestiegen', 'hin.fallen': 'hingefallen', 'zu.nehmen': 'zugenommen', 'statt.finden': 'findet,statt', verstehen: 'verstanden', lassen: 'lässt', sehen: 'gesehen', bekommen: 'bekam', riechen: 'riech', 'vor.tragen': 'vorgetragen', 'los.gehen': 'los', 'zu.geben': 'zu', 'auf.hängen': 'aufgehängt', 'mit.singen': 'mitgesungen', 'kaputt.gehen': 'kaputtgegangen', 'ab.holen': 'abgeholt', 'ein.laden': 'eingeladen', 'an.kommen': 'ankommen,kommt', 'sich an.sehen': 'ansehen', 'ab.stellen': 'stellt', 'ein.geben': 'eingegeben', 'herunter.laden': 'herunterladen', 'zusammen.passen': 'zusammenpassen', gründen: 'gegründet', 'sich entschuldigen': 'entschuldigt', 'sich beschweren': 'beschwert', gratulieren: 'gratuliert', wünschen: 'wünschen', reservieren: 'reserviert', reklamieren: 'reklamieren', produzieren: 'produziert', trainieren: 'trainieren', renovieren: 'renoviert', untersuchen: 'untersucht', vermissen: 'vermisse,vermisste', erklären: 'erklärt', empfehlen: 'empfehlen,empfiehlt' };
const SKIP = new Set(['der/die Erwachsene, -n', 'als (ich 20 war)', 'bis (bis er kommt)', 'bar', 'dieser / diese / dieses', 'welcher / welche / welches', 'an … vorbei', 'von … an', 'von … bis', 'sowohl … als auch', 'so viel wie möglich', 'legen', 'stellen', 'hängen', 'durch', 'über (30 Jahre)', 'zwischen (7 und 8 Uhr)', 'wenn', 'weil', 'dass', 'ob', 'seit', 'kam', 'ging', 'gab', 'fand', 'sah', 'sagte', 'blieb', 'klar', 'der Typ, -en', 'der Band, ¨-e', 'die Folge, -n', 'der Fall, ¨-e', 'das Hoch, -s', 'das Tief, -s', 'dafür', 'rund (300 Gramm)', 'knapp (2 Stunden)', 'egal', 'die Note, -n', 'das Schloss, ¨-er (an der Tür)', 'das Land (Sg.) (auf dem Land)', 'hart', 'das Lager, -', 'der Wagen, -', 'das Alter (Sg.)', 'zusammen']);
const keep = new Set([...SKIP].filter(x => ['zusammen', 'seit', 'hart'].includes(x)));
for (const l of fs.readFileSync(__dirname + '/lesen.txt', 'utf8').split('\n')) {
  if (l[0] == '#') continue;
  if (l[0] == '@') { const [u, t] = l.slice(1).split('|'); cur = { u: +u, title: t, text: '', words: [], qs: [] }; L.push(cur); continue }
  if (!cur) continue;
  if (l[0] == '=') { const p = l.slice(1).split('|'); if (p.length != 4 || p.some(x => !x.trim())) err.push('maydon: ' + l); cur.words.push(p); continue }
  if (l[0] == '+' || (l[0] == '-' && cur.words.length)) { cur.qs.push([l.slice(1), l[0] == '+' ? 1 : 0]); continue }
  cur.text += l + '\n';
}
const head = s => s.split(' / ')[0].replace(/\(.*?\)/g, '').split(',')[0].replace(/^(der\/die|der|die|das|sich) /, '').replace(/[.?!…]/g, '').trim().toLowerCase();
const out = {};
for (const l of L) {
  l.text = l.text.trim().replace(/\n{3,}/g, '\n\n'); const b = l.u <= 12 ? 'a2.1' : 'a2.2', g = x => (x.b == 'a2.1' ? 0 : 0) + x.u, have = new Set(l.words.map(p => head(p[0]))), tk = new Set(l.text.toLowerCase().match(/[a-zäöüß]+/g));
  for (const w of V) {
    if (g(w) > l.u || SKIP.has(w.de) || have.has(head(w.de)) || /[.?!…]$/.test(w.de)) continue;
    const f = lForms(w.de.replace(/^sich /, '').replace(/([a-zäöü])\.(?=[a-zäöü])/g, '$1')), ir = (IRR[w.de] || '').split(',').filter(Boolean);
    const nounCap = /^(der|die|das|der\/die) /.test(w.de) ? [...f.forms].some(x => new RegExp('(^|[^A-Za-zÄÖÜäöüß])' + x[0].toUpperCase() + x.slice(1) + '(?![A-Za-zÄÖÜäöüß])').test(l.text)) : [...f.forms].some(x => tk.has(x));
    const hit = nounCap || ir.some(x => tk.has(x)) || f.ph.some(p => l.text.toLowerCase().includes(p.join(' ')));
    if (hit) { have.add(head(w.de)); l.words.push([w.de, w.uz, w.ru, w.en]) }
  }
  l.words = l.words.map(p => { const f = IRR[p[0]] || IRR[head(p[0])]; return [p[0].replace(/([a-zäöüß])\.(?=[a-zäöüß])/g, '$1'), ...p.slice(1)].concat(f ? [f] : []).join('|') });
  if (l.qs.length != 5) err.push(`L${l.u}: ${l.qs.length} savol`); if (l.words.length < 18) err.push(`L${l.u}: so'z kam ${l.words.length}`);
  (out[b] = out[b] || []).push(l);
}
console.log(L.map(l => `L${l.u}:${l.words.length}`).join(' ')); if (process.argv[2]) console.log(L[+process.argv[2] - 1].words.map(x => x.split('|')[0]).join(' · '));
if (err.length) { console.log('XATO\n' + err.join('\n')); process.exit(1) }
fs.writeFileSync(R + 'lesen-a2.js', `// Menschen A2 o'qish matnlari (mustaqil yozilgan, kitobdan ko'chirilmagan). Avtomatik yasaladi: node tools/menschen/build_l.js (manba: lesen.txt). Qo'lda o'zgartirmang.
// Lug'at qatori: nemischa|uz|ru|en[|boshqa shakllari]. qs: [gap, 1 — richtig / 0 — falsch]. Ovozi: audio/t/<kitob>-<dars>.mp3
window.LESEN_BOOKS.push({ id: 'me-a2.1', name: 'Menschen', level: 'A2.1', b: 'a2.1' }, { id: 'me-a2.2', name: 'Menschen', level: 'A2.2', b: 'a2.2' });
window.LESEN['me-a2.1'] = ${JSON.stringify(out['a2.1']).replace(/\},\{"u"/g, '},\n{"u"')};
window.LESEN['me-a2.2'] = ${JSON.stringify(out['a2.2']).replace(/\},\{"u"/g, '},\n{"u"')};
`); console.log('lesen-a2.js', fs.statSync(R + 'lesen-a2.js').size);
