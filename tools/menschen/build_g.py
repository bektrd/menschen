#!/usr/bin/env python3
"""Menschen A2 grammatikasi: tools/menschen/g1–g4.txt -> grammar-a2.js
Format (har qator bitta narsa):
  @dars|nomi            #sarlavha uz|ru|en       uz: / ru: / en:  tushuntirish      uz!: / ru!: / en!:  maslahat
  T:ustun;ustun         R:katak;katak            E:nemischa|uz|ru|en                M:savol ___::to'g'ri / xato / xato / xato
  F:savol ___::javob|muqobil
Matnlar mustaqil yozilgan (kitobdan ko'chirilmagan), mavzular ro'yxati Menschen A2.1 / A2.2 Kursbuch mundarijasidan."""
import json, os, re, random, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(H))
L, cur, pt, err = [], None, None, []
def bad(m): err.append(f"L{cur['u'] if cur else '?'}: {m}")
for f in ('g1', 'g2', 'g3', 'g4'):
    for n, s in enumerate(open(f'{H}/{f}.txt', encoding='utf-8').read().split('\n'), 1):
        if not s.strip(): continue
        if s[0] == '@': u, name = s[1:].split('|', 1); cur = {'u': int(u), 'name': name, 'points': [], 'mc': [], 'fill': []}; L.append(cur); continue
        if s[0] == '#':
            t = s[1:].split('|'); pt = {'t': dict(zip(('uz', 'ru', 'en'), t)), 'x': {}, 'ex': []}; cur['points'].append(pt)
            if len(t) != 3: bad('sarlavha ' + s)
            continue
        k, v = s.split(':', 1)
        if k in ('uz', 'ru', 'en'): pt['x'][k] = v
        elif k in ('uz!', 'ru!', 'en!'): pt.setdefault('tip', {})[k[:2]] = v
        elif k == 'T': pt['tbl'] = {'h': v.split(';'), 'r': []}
        elif k == 'R':
            r = v.split(';'); pt['tbl']['r'].append(r)
            if len(r) != len(pt['tbl']['h']): bad('jadval ustuni ' + s)
        elif k == 'E':
            e = v.split('|'); pt['ex'].append(e)
            if len(e) != 4: bad('misol ' + s)
        elif k == 'M': q, o = v.split('::'); cur['mc'].append((q, o.split(' / ')))
        elif k == 'F': q, a = v.split('::'); cur['fill'].append([q, a])
        else: bad(f'{f}:{n} tushunarsiz: {s[:60]}')
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[’'`.?!]", '', s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss'))).strip()
old = json.loads(subprocess.run(['node', '-e', "global.window={};require('./grammar.js');require('./grammar-m.js');const o=[];for(const b of ['a1.1','a1.2','m1.1','m1.2'])for(const l of window.GRAMMAR[b]){l.mc.forEach(q=>o.push(q[0]));l.fill.forEach(q=>o.push(q[0]))}console.log(JSON.stringify(o))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
seen = {norm(x): 'A1' for x in old}; dup = []
for l in L:
    cur = l
    if len(l['mc']) != 20 or len(l['fill']) != 20: bad(f"savollar soni {len(l['mc'])}+{len(l['fill'])}")
    for p in l['points']:
        for g in ('x', 't', 'tip'):
            if g in p and set(p[g]) != {'uz', 'ru', 'en'}: bad(f'{g} tili yetishmaydi: ' + p['t']['uz'])
            for t in p.get(g, {}).values():
                for tag in ('b', 'i', 's'):
                    if t.count(f'<{tag}>') != t.count(f'</{tag}>'): bad(f'<{tag}> yopilmagan: {t[:70]}')
        if len(p['ex']) < 2: bad('misol kam: ' + p['t']['uz'])
        for r in p.get('tbl', {}).get('r', []):
            for c in r:
                if c.count('<b>') != c.count('</b>'): bad('jadval <b>: ' + c)
    rnd = random.Random(f"menschen-a2-{l['u']}"); pos = [i % 4 for i in range(20)]; rnd.shuffle(pos); out = []
    for i, (q, o) in enumerate(l['mc']):
        if q.count('___') != 1: bad('bo\'sh joy: ' + q)
        if len(o) != 4 or len({x.strip().lower().replace('ß', 'ss') if x.lower() == x else x for x in o}) != 4: bad(f'variantlar {o}: {q}')
        if len({norm(x) for x in o}) != 4: bad(f'bir xil variant {o}: {q}')
        w = o[1:]; rnd.shuffle(w); w.insert(pos[i], o[0]); out.append([q, w, pos[i]])
    l['mc'] = out
    for q, a in l['fill']:
        if q.count('___') != 1: bad('bo\'sh joy: ' + q)
    for q in [x[0] for x in l['mc']] + [x[0] for x in l['fill']]:
        k = norm(q)
        if k in seen and not q.startswith('Welcher Satz'): dup.append((l['u'], q, seen[k]))
        seen[k] = f"L{l['u']}"
print('darslar', len(L), 'mavzular', sum(len(l['points']) for l in L), 'savollar', sum(len(l['mc']) + len(l['fill']) for l in L))
for x in dup: print('TAKROR', x)
if err: print('\n'.join('XATO ' + e for e in err)); sys.exit(1)
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
# «-en», «-ieren» kabi qo'shimcha qator oxirida «-» dan keyin bo'linib qolmasin: chiziqchadan keyin ko'rinmas U+2060
nb = lambda x: re.sub(r'(^|[\s>(/«"„,;])-(?=(?:<b>)?[a-zäöüß])', '\\1-\u2060', x)
for l in L:
    for p in l['points']:
        for g in ('x', 'tip'):
            if g in p: p[g] = {k: nb(v) for k, v in p[g].items()}
        if p.get('tbl'): p['tbl'] = {'h': [nb(c) for c in p['tbl']['h']], 'r': [[nb(c) for c in r] for r in p['tbl']['r']]}
with open(f'{ROOT}/grammar-a2.js', 'w', encoding='utf-8') as f:
    f.write("// Menschen A2 grammatikasi. Avtomatik yasaladi: python3 tools/menschen/build_g.py (manba: tools/menschen/g1–g4.txt). Qo'lda o'zgartirmang.\n// Savollar tartibini o'zgartirmang va o'chirmang: natijalar tartib raqami bilan saqlanadi, yangisini darsning oxiriga qo'shing.\n")
    for b, a, z in (('a2.1', 1, 12), ('a2.2', 13, 24)):
        f.write(f"window.GRAMMAR['{b}'] = [\n" + ',\n'.join(js(l) for l in L if a <= l['u'] <= z) + '\n];\n')
print('grammar-a2.js', os.path.getsize(f'{ROOT}/grammar-a2.js'))
