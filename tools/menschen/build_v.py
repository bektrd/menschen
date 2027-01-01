#!/usr/bin/env python3
"""Menschen A2.1 / A2.2 lug'ati: v21.txt, v22.txt -> vocab.js oxiri (+ vocab_units uchun a2.sql).
Mavjud so'zning id si (kitob + nemischa yozuvi bo'yicha) saqlanadi, yangisiga navbatdagi id beriladi.
  python3 tools/menschen/build_v.py          yozadi
  python3 tools/menschen/build_v.py --check  faqat tekshiradi"""
import json, re, sys, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = os.path.join(R, 'tools/menschen')
src = open(R + '/vocab.js', encoding='utf-8').read(); m = re.search(r'window\.VOCAB *= *(\[.*\]);?\s*$', src, re.S); V = json.loads(m[1])
old = {(w.get('b'), w['de']): w['id'] for w in V if w.get('b', '').startswith('a2')}; base = [w for w in V if not w.get('b', '').startswith('a2')]
nz = lambda s: ('N ' if re.match(r'(der|die|das) ', s) else '') + re.sub(r'\s+', ' ', re.sub(r'\(.*?\)|,.*$|^(der|die|das|sich) |[.?!…]', '', s.split(' / ')[0].strip()).lower()).strip()
err, warn, out, top = [], [], [], {}
have = {}
for w in base:
    if w.get('b', 'a1.1')[0] == 'a': have.setdefault(nz(w['de']), f"{w.get('b', 'a1.1')} L{w['u']}")
nid = max(w['id'] for w in V) + 1; seen = {}
for f, b in (('v21.txt', 'a2.1'), ('v22.txt', 'a2.2')):
    u = None
    for n, l in enumerate(open(f'{D}/{f}', encoding='utf-8'), 1):
        l = l.rstrip('\n'); at = f'{f}:{n}'
        if not l.strip() or l[0] == '#': continue
        p = l.split('|')
        if l[0] == '@': u = int(p[0][1:]); top.setdefault(b, {'uz': {}, 'ru': {}, 'en': {}}); [top[b][k].__setitem__(u, p[i]) for i, k in enumerate(('uz', 'ru', 'en'), 1)]; continue
        if len(p) not in (6, 7) or any(not x.strip() or x != x.strip() for x in p): err.append(f'{at} maydon: {l}'); continue
        de, uz, ru, en, e, c = p[:6]; k = nz(de)
        if re.search(r'[А-Яа-яЁё]', uz + en + de) or not re.search(r'[А-Яа-яЁё]', ru): err.append(f'{at} til: {l}')
        if re.match(r'(der|die|das) ', de) and not re.search(r', |\(Sg\.\)|\(Pl\.\)|Tafel|/|\(auf dem', de): err.append(f'{at} ko\'plik: {de}')
        if "’" in uz or '‘' in uz: err.append(f'{at} apostrof: {uz}')
        d = re.search(r'(?:^|\s)([a-zäöüß]+)\.(?=[a-zäöüß])', de); sp = d[1] if d else ''; de = re.sub(r'([a-zäöüß])\.(?=[a-zäöüß])', r'\1', de)   # mit.singen → mitsingen, sp: mit (ajraladigan fe'l)
        if k in seen: err.append(f'{at} takror: {de} ({seen[k]})')
        elif k in have: warn.append(f'L{u} {de} [{have[k]}]')
        seen[k] = at; w = {'id': old.get((b, de)), 'u': u, 'b': b, 'de': de, **({'sp': sp} if sp else {}), 'uz': uz, 'e': e, 'ru': ru, 'en': en, 'c': c}
        if len(p) == 7: w['g'] = p[6]
        out.append(w)
for w in out:
    if w['id'] is None: w['id'] = nid; nid += 1
print('so\'z', len(out), '| A1 da ham bor:', len(warn)); print('; '.join(warn)); print('\n'.join(err) or 'xato yo\'q')
if err: sys.exit(1)
if '--check' in sys.argv: sys.exit()
V = sorted(base + out, key=lambda w: w['id']); js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
src = src[:m.start(1)] + js(V) + ';\n'
q = lambda o: '{ ' + ', '.join(f'{u}: ' + (json.dumps(t, ensure_ascii=False)) for u, t in o.items()) + ' }'
ent = {b: f"  {{ id: '{b}', name: 'Menschen', level: '{b.upper()}', topics: {{\n" + ',\n'.join(f'    {k}: {q(top[b][k])}' for k in ('uz', 'ru', 'en')) + ' } }' for b in top}
src = re.sub(r"  \{ id: 'a2\.\d'.*?\} \},?\n", '', src, flags=re.S)
i = src.index("  { id: 'm1.1'"); src = src[:i] + ''.join(ent[b] + ',\n' for b in sorted(ent)) + src[i:]
open(R + '/vocab.js', 'w', encoding='utf-8').write(src)
# ball tizimi: dars raqami 25-48 (A1 dan keyin davom etadi)
rows = [f"({w['id']},{w['u'] + 24})" for w in out]
open(R + '/a2.sql', 'w', encoding='utf-8').write("""-- diePerspektive: Menschen A2.1 / A2.2 so'zlari uchun dars raqami (ball tizimidagi dars koeffitsiyenti shundan olinadi).
-- Avtomatik yasaladi: python3 tools/menschen/build_v.py. momente.sql dan keyin ishga tushiriladi, qayta ishga tushirish xavfsiz.
insert into vocab_units(id, u) values
""" + ',\n'.join(','.join(rows[i:i + 12]) for i in range(0, len(rows), 12)) + "\non conflict (id) do update set u = excluded.u;\n")
print('id', out[0]['id'], '-', max(w['id'] for w in out))
