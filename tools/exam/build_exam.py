#!/usr/bin/env python3
"""Imtihon ma'lumotlarini yig'ish: g*.txt (grammatika), l*.txt (Lesen), w.txt (Schreiben), br.txt (Brief) -> ../../exam.js

Variantlar: 1–15 — to'liq yangi savollar; 16–25 (Mix) — 60% yangi, 40% avvalgi variantlardan (8 ta: 6 grammatika + 1 gap + 1 read).
Har variant: 14 grammatika + 2 gap + 2 read + 2 rf = 20 ta savol (har biri 1 ball) + Schreiben (har variantda boshqa vazifa).
Natijalar savol id'lari (g001, l001 …) bilan saqlanadi: mavjud id'larni o'zgartirmang, yangi savolni oxiriga qo'shing.
Ishga tushirish: python3 tools/exam/build_exam.py  (xato topilsa to'xtaydi)."""
import glob, json, os, random, re, sys

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, '..', '..', 'exam.js')
err = []

def opts(s, where):
    xs = [x.strip() for x in s.split(';')]
    a = [i for i, x in enumerate(xs) if x.startswith('*')]
    if len(a) != 1: err.append(f'{where}: to\'g\'ri javob soni {len(a)}')
    xs = [x.lstrip('*').strip() for x in xs]
    if len(set(xs)) != len(xs): err.append(f'{where}: takrorlangan variant {xs}')
    if any(not x for x in xs): err.append(f'{where}: bo\'sh variant')
    return xs, (a[0] if a else 0)

def shuf(xs, a, seed):
    """Variantlarni barqaror aralashtirish: to'g'ri javob har xil o'rinda bo'lsin."""
    r = random.Random(seed); idx = list(range(len(xs))); r.shuffle(idx)
    return [xs[i] for i in idx], idx.index(a)

# ---- grammatika ----
G = []
for f in sorted(glob.glob(os.path.join(D, 'g*.txt'))):
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.strip()
        if not line or line.startswith('#'): continue
        p = [x.strip() for x in line.split('|')]
        if len(p) != 3: err.append(f'{os.path.basename(f)}:{n}: 3 qism kerak'); continue
        u = int(p[0][1:]); xs, a = opts(p[2], f'{os.path.basename(f)}:{n}')
        if len(xs) != 4: err.append(f'{os.path.basename(f)}:{n}: 4 ta variant kerak')
        G.append({'u': u, 'q': p[1], 'o': xs, 'a': a, 'src': f'{os.path.basename(f)}:{n}'})

# ---- Lesen ----
L = {'gap': [], 'read': [], 'rf': []}
for f in sorted(glob.glob(os.path.join(D, 'l*.txt'))):
    blocks = re.split(r'^@', open(f, encoding='utf-8').read(), flags=re.M)[1:]
    for b in blocks:
        lines = [x.rstrip() for x in b.strip().split('\n') if x.strip() and not x.startswith('#')]
        head = lines[0]; m = re.match(r'(gap|read|rf)\s+L(\d+)\s*\|\s*(.+)', head)
        where = f'{os.path.basename(f)}: {head[:40]}'
        if not m: err.append(f'{where}: sarlavha xato'); continue
        k, u, h = m.group(1), int(m.group(2)), m.group(3).strip()
        body = [x for x in lines[1:] if not re.match(r'^[+\-?] ', x)]
        x = '\n'.join(body).strip()
        it = {'k': k, 'u': u, 'h': h, 'src': where}
        if k == 'gap':
            ans = re.findall(r'\[([^\]]+)\]', x)
            if not 5 <= len(ans) <= 7: err.append(f'{where}: bo\'shliqlar soni {len(ans)}')
            i = [0]
            def sub(mm): i[0] += 1; return '{%d}' % i[0]
            it['x'] = re.sub(r'\[([^\]]+)\]', sub, x)
            extra = [y.strip() for z in lines[1:] if z.startswith('+ ') for y in z[2:].split(';') if y.strip()]
            it['a'] = ans; it['b'] = ans + extra
            if len(set(it['b'])) != len(it['b']): err.append(f'{where}: bankda takror so\'z {it["b"]}')
        elif k == 'read':
            it['x'] = x; it['q'] = []
            for z in lines[1:]:
                if z.startswith('? '):
                    q, o = z[2:].split('|', 1); xs, a = opts(o, where + ' ' + q[:20])
                    xs, a = shuf(xs, a, where + q)
                    it['q'].append([q.strip(), xs, a])
            if len(it['q']) != 5: err.append(f'{where}: 5 ta savol kerak ({len(it["q"])})')
        else:
            it['x'] = x; it['s'] = [[z[2:].strip(), 1 if z[0] == '+' else 0] for z in lines[1:] if z[:2] in ('+ ', '- ')]
            if not 5 <= len(it['s']) <= 6: err.append(f'{where}: 5–6 ta gap kerak')
            if all(s[1] for s in it['s']) or not any(s[1] for s in it['s']): err.append(f'{where}: faqat richtig yoki faqat falsch')
        L[k].append(it)

# ---- Schreiben va Brief ----
def tasks(fn, pat):
    out = []
    for b in re.split(r'^@', open(os.path.join(D, fn), encoding='utf-8').read(), flags=re.M)[1:]:
        lines = [x.rstrip() for x in b.strip().split('\n') if x.strip() and not x.startswith('#')]
        m = re.match(pat, lines[0])
        if not m: err.append(f'{fn}: sarlavha {lines[0][:30]}'); continue
        t = {'id': m.group(1), 't': m.group('t').strip()}
        if 'th' in m.groupdict() and m.group('th'): t['th'] = int(m.group('th'))
        de = []
        for z in lines[1:]:
            mm = re.match(r'^(uz|ru|en):\s*(.+)$', z)
            if mm: t[mm.group(1)] = mm.group(2).replace(' / ', '\n')
            else: de.append(z)
        t['de'] = '\n'.join(de)
        for l in ('uz', 'ru', 'en'):
            if l not in t: err.append(f'{fn}: {t["id"]} — {l} tarjima yo\'q')
        out.append(t)
    return out
W = tasks('w.txt', r'(w\d+)\s+th=(?P<th>\d+)\s*\|\s*(?P<t>.+)')
B = tasks('br.txt', r'([fi]\d+)\s*\|\s*(?P<t>.+)')

# ---- id va aralashtirish ----
for i, g in enumerate(G, 1):   # id — fayldagi tartib bo'yicha (o'zgarmasin: natijalar shu id bilan saqlanadi)
    g['id'] = 'g%03d' % i; g['o'], g['a'] = shuf(g['o'], g['a'], g['id'] + g['q'])
G.sort(key=lambda g: (g['u']))   # taqsimlash uchun dars bo'yicha (barqaror)
n = 0
for k in ('gap', 'read', 'rf'):
    for it in L[k]: n += 1; it['id'] = 'l%03d' % n

need = {'g': 15 * 14 + 10 * 8, 'gap': 15 * 2 + 10, 'read': 15 * 2 + 10, 'rf': 15 * 2 + 10 * 2}
have = {'g': len(G), 'gap': len(L['gap']), 'read': len(L['read']), 'rf': len(L['rf'])}
for k in need:
    if have[k] < need[k]: err.append(f'{k}: {have[k]} ta, kerak {need[k]}')
if len(W) < 25: err.append(f'Schreiben vazifalari: {len(W)} / 25')
if err:
    print('\n'.join(err)); sys.exit(1)

def deal(pool, k):
    """Dars bo'yicha tartiblangan ro'yxatni k ta variantga navbatma-navbat bo'lish — har variantda turli mavzular."""
    out = [[] for _ in range(k)]
    for i, x in enumerate(pool): out[i % k].append(x)
    return out

# G dars bo'yicha tartiblangan: har 29 tadan 21 tasi asosiy variantlarga, 8 tasi mix variantlarga; navbatma-navbat bo'linganda har variantga turli darslar tushadi
gB = [g for i, g in enumerate(G) if i % 29 < 21]
gM = [g for i, g in enumerate(G) if i % 29 >= 21]
gB_v, gM_v = deal(gB, 15), deal(gM, 10)
SLOTS = ['g', 'g', 'g', 'g', 'g', 'gap', 'g', 'g', 'g', 'read', 'g', 'g', 'rf', 'g', 'g', 'gap', 'g', 'read', 'rf', 'g']
R = random.Random(2026)
V = []
gapB, gapM = L['gap'][:30], L['gap'][30:]
readB, readM = L['read'][:30], L['read'][30:]
rfB, rfM = L['rf'][:30], L['rf'][30:]
for v in range(15):
    gs = gB_v[v][:14]
    pool = {'g': gs, 'gap': gapB[v * 2:v * 2 + 2], 'read': readB[v * 2:v * 2 + 2], 'rf': rfB[v * 2:v * 2 + 2]}
    if len(gs) != 14: print('grammatika yetmadi', v, len(gs)); sys.exit(1)
    V.append({'n': v + 1, 'mix': 0, 'pool': pool})
used = {'g': [], 'gap': [], 'read': []}
for v in range(10):
    newg = gM_v[v][:8]
    if len(newg) != 8: print('mix grammatika yetmadi', v, len(newg)); sys.exit(1)
    # eski savollar: avvalgi variantlardan, imkon qadar takrorlanmasdan
    cand = [g for vv in V[:15] for g in vv['pool']['g'] if g['id'] not in used['g']]
    oldg = R.sample(cand, 6); used['g'] += [g['id'] for g in oldg]
    ogap = R.choice([x for x in gapB if x['id'] not in used['gap']]); used['gap'].append(ogap['id'])
    oread = R.choice([x for x in readB if x['id'] not in used['read']]); used['read'].append(oread['id'])
    gs = newg + oldg; R.shuffle(gs)
    pool = {'g': gs, 'gap': [gapM[v], ogap], 'read': [readM[v], oread], 'rf': rfM[v * 2:v * 2 + 2]}
    V.append({'n': 16 + v, 'mix': 1, 'pool': pool})
for v in V:
    p = {k: list(x) for k, x in v['pool'].items()}
    v['q'] = [p[s].pop(0)['id'] for s in SLOTS]
    v['w'] = W[v['n'] - 1]['id']
    del v['pool']
    assert len(v['q']) == 20 and len(set(v['q'])) == 20

# statistika: mix variantlarda eski savollar ulushi
base_ids = set(i for v in V if not v['mix'] for i in v['q'])
for v in V:
    if v['mix']:
        old = sum(1 for i in v['q'] if i in base_ids)
        assert old == 8, (v['n'], old)

IT = {}
for g in G:
    IT[g['id']] = {'k': 'mc', 'u': g['u'], 'q': g['q'], 'o': g['o'], 'a': g['a']}
for k in ('gap', 'read', 'rf'):
    for it in L[k]:
        o = {kk: vv for kk, vv in it.items() if kk not in ('id', 'src')}
        IT[it['id']] = o
used_ids = set(i for v in V for i in v['q'])
IT = {k: v for k, v in IT.items() if k in used_ids}

PH = {
  'f': [['phA', ['Sehr geehrte Damen und Herren,', 'Sehr geehrte Frau …,', 'Sehr geehrter Herr …,']],
        ['phE', ['mein Name ist …', 'ich schreibe Ihnen, weil …', 'vielen Dank für Ihre E-Mail.', 'ich habe Ihre Anzeige gelesen.']],
        ['phH', ['Ich möchte gern …', 'Können Sie mir bitte sagen, …?', 'Ich habe eine Frage:', 'Leider kann ich nicht …', 'Ich interessiere mich für …', 'Wie viel kostet …?', 'Wann …?']],
        ['phS', ['Ich freue mich auf Ihre Antwort.', 'Vielen Dank im Voraus.', 'Bitte antworten Sie mir bis …']],
        ['phG', ['Mit freundlichen Grüßen', 'Freundliche Grüße']]],
  'i': [['phA', ['Liebe …,', 'Lieber …,', 'Hallo …,', 'Hi …,']],
        ['phE', ['wie geht es dir?', 'danke für deine Nachricht!', 'lange nichts gehört!', 'ich hoffe, es geht dir gut.']],
        ['phH', ['Ich möchte dich einladen.', 'Hast du am … Zeit?', 'Leider kann ich nicht kommen, denn …', 'Stell dir vor, …', 'Wie findest du …?', 'Kannst du … mitbringen?']],
        ['phS', ['Schreib mir bald!', 'Ich freue mich auf dich!', 'Bis bald!', 'Ruf mich an!']],
        ['phG', ['Viele Grüße', 'Liebe Grüße', 'Dein …', 'Deine …']]],
}

data = {'min': 60, 'v': V, 'it': IT, 'w': {w['id']: {k: w[k] for k in ('t', 'th', 'de', 'uz', 'ru', 'en')} for w in W}, 'br': B, 'ph': PH}
js = ('/* diePerspektive — imtihonga tayyorgarlik. AVTOMATIK YASALGAN: tools/exam/build_exam.py (manba: tools/exam/*.txt). Qo\'lda tahrirlamang. */\n'
      'window.EXAM = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(OUT, 'w', encoding='utf-8').write(js)
print(f'OK: {len(V)} variant, {len(IT)} savol (grammatika {len(G)}, gap {len(L["gap"])}, read {len(L["read"])}, rf {len(L["rf"])}), {len(W)} Schreiben, {len(B)} Brief, {len(js)//1024} KB')
