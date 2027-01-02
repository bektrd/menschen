#!/usr/bin/env python3
"""«Yashirin so'z» (kun o'yini) ma'lumotlari.
   words.txt  -> wortlist.js        (window.WORTE: kunlar tartibida so'z id lari; bot ham shu fayldan o'qiydi)
   taxmin.txt -> assets/wort5.txt   (taxmin sifatida qabul qilinadigan 5 harfli so'zlar, ketma-ket, ajratgichsiz)
   taxmin.txt manbasi: npm «all-the-german-words» 1.1.0 (MIT; Wiktionary va Letterpress ro'yxatlari), ustiga lug'atimizdagi so'zlar qo'shiladi.
   Ishga tushirish: python3 tools/wort/build.py"""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]; T = R / 'tools/wort'
js = (R / 'vocab.js').read_text('utf8'); i = js.index('window.VOCAB'); V = {w['id']: w for w in json.loads(js[js.index('[', i):js.rindex(']') + 1])}
def head(de):
    h = re.sub(r'\(.*?\)', '', de).split(',')[0].split(' / ')[0].strip()
    return re.sub(r'^(der|die|das|sich)\s+', '', h, flags=re.I).strip().lower()
ids, seen = [], set()
for ln in (T / 'words.txt').read_text('utf8').splitlines():
    if not ln.strip() or ln[0] == '#': continue
    n, w = ln.split(); n = int(n)
    assert n in V, f'{n}: bunday id yoq'
    assert head(V[n]['de']) == w and len(w) == 5, f'{n}: «{V[n]["de"]}» ≠ {w}'
    assert w not in seen, f'takror: {w}'
    seen.add(w); ids.append(n)
G = set((T / 'taxmin.txt').read_text('utf8').split()) | seen | {h for h in map(lambda w: head(w['de']), V.values()) if re.fullmatch('[a-zäöüß]{5}', h)}
assert all(re.fullmatch('[a-zäöüß]{5}', g) for g in G)
(R / 'wortlist.js').write_text("/* «Yashirin so'z» javoblari, kunlar tartibida (avtomatik: tools/wort/build.py). Bot ham shu faylni o'qiydi. */\nwindow.WORTE = " + json.dumps(ids, separators=(',', ':')) + ';\n', 'utf8')
(R / 'assets/wort5.txt').write_text(''.join(sorted(G)), 'utf8')
print(len(ids), 'kunlik soz;', len(G), 'taxmin sozi')
# kun so'zi (app.js: dayWord) o'sha kuni javobni aytib qo'ymasin
def day_word(d, pool):
    h = 2166136261
    for c in d: h = ((h ^ ord(c)) * 16777619) & 0xffffffff
    return pool[h % len(pool)]
import datetime
pool = [w for w in V.values() if len(w['de']) <= 32 and len(re.sub(r'\(.*?\)', '', w['de']).strip()) >= 4 and not re.search(r'\.\.\.|…', w['de'])]
for k, n in enumerate(ids):
    d = (datetime.date(2027, 1, 2) + datetime.timedelta(k)).isoformat(); a, b = head(V[n]['de']), head(day_word(d, pool)['de'])
    if a in b or b in a: print(f'DIQQAT {d}: kun sozi «{b}» javobni aytib qoyadi: «{a}». words.txt da ornini almashtiring')
