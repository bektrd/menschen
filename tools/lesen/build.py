#!/usr/bin/env python3
"""Lesen (gazeta): tools/lesen/NN.txt + woerter.txt -> lesen.js.   python3 tools/lesen/build.py
NN.txt:  @raqam|bo'lim|daraja   # sarlavha   ## kichik sarlavha
  h: sarlavha  s: kichik sarlavha  p: xatboshi  l: ro'yxat  x: misol (qiya)  q: katta iqtibos  t: ramkali eslatma;  **qalin**;  {k|so'z} — lug'atning k-so'zi matnda
  = nemischa|uz|ru|en :: 3 ta xato variant (; bilan) :: bo'sh joyli gap ___ [:: gapdagi shakllari, birinchisi to'g'ri]
  ? savol :: to'g'ri / xato / xato / xato
woerter.txt: xato variantlarning ma'nosi (de|uz|ru|en). vocab.js da yoki boshqa gazetada bor so'zni yozish shart emas."""
import json, re, glob, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = f'{R}/tools/lesen'
RES = ['geld', 'psyche', 'leben', 'gesund', 'wissen', 'lernen']
OV = {'der ökologische Fußabdruck': 'ökologischer Fußabdruck'}
err = []; note = []
def head(de):   # "der Gewinn, -e" -> "Gewinn", "sich (D) erlauben" -> "sich erlauben", "das Eis brechen" -> o'zi
    h = re.sub(r'\s*\([^)]*\)\s*', ' ', de.split(', ')[0].split(' / ')[0]).strip(); h = re.sub(r',$', '', h)
    h = OV.get(h, h); return re.sub(r'^(der|die|das) ', '', h) if re.fullmatch(r'(der|die|das) [A-ZÄÖÜ]\S*', h) else h
A = []
for f in sorted(glob.glob(f'{D}/[0-9][0-9].txt')):
    a = None
    for ln, l in enumerate(open(f, encoding='utf-8'), 1):
        l = l.rstrip('\n'); at = f'{os.path.basename(f)}:{ln}'
        if not l.strip(): continue
        if l[0] == '@': n, r, lv = l[1:].split('|'); a = dict(n=int(n), r=r, lv=lv, t='', s='', b=[], w=[], q=[]); A.append(a); r in RES or err.append(f'{at} bo‘lim {r}')
        elif l.startswith('## '): a['s'] = l[3:]
        elif l.startswith('# '): a['t'] = l[2:]
        elif l.startswith('= '):
            p = [x.strip() for x in l[2:].split(' :: ')]; w = p[0].split('|')
            if len(w) != 4 or not all(w) or len(p) not in (3, 4): err.append(f'{at} {l[:70]}'); continue
            ds = [x.strip() for x in p[1].split(';')]; g = p[2]; alt = [x.strip() for x in p[3].split(';')] if len(p) > 3 else None
            if len(ds) != 3 or g.count('___') != 1 or (alt and len(alt) != 4): err.append(f'{at} variant yoki gap: {l[:70]}')
            a['w'].append([*w, head(w[0]), ds, g, alt])
        elif l.startswith('? '):
            q, o = l[2:].split(' :: '); o = [x.strip() for x in o.split(' / ')]
            if len(o) != 4 or len(set(o)) != 4: err.append(f'{at} savol: {l[:70]}')
            a['q'].append([q.strip(), o])
        elif re.match(r'[hsplxqt]: ', l): a['b'].append([l[0], l[3:].strip()])
        else: err.append(f'{at} tushunarsiz: {l[:60]}')
# xato variantlar ma'nosi
G = {}
for l in open(f'{D}/woerter.txt', encoding='utf-8'):
    w = l.rstrip('\n').split('|')
    if len(w) == 4 and all(w): G[w[0]] = w
    elif l.strip(): err.append(f'woerter.txt: {l[:60]}')
for a in A:
    for w in a['w']: G.setdefault(w[4], [w[4], *w[1:4]])
V = json.loads(subprocess.run(['node', '-e', f"global.window={{}};require('{R}/vocab.js');console.log(JSON.stringify(window.VOCAB.map(w=>[w.id,w.de,w.uz,w.ru,w.en])))"], capture_output=True, text=True, check=True).stdout)
say = lambda de: re.sub(r'\s+', ' ', re.sub(r'\betw\.', 'etwas', re.sub(r'\s*\([^)]*\)\s*', ' ', de.split(', ')[0].split(' / ')[0]))).strip(' ,')   # ovozda aytiladigan shakli
AU = {}   # so'z ovozi: vocab.js da aynan shunday so'z bo'lsa, o'shaniki (audio/w/<id>.mp3), bo'lmasa audio/w/z<gazeta>-<so'z>.mp3
for i, de, uz, ru, en in V: AU.setdefault(say(de), i)
for a in A:
    for k, w in enumerate(a['w'], 1): w[7] = w[7] or 0; w.append(AU.setdefault(say(w[0]), f"z{a['n']}-{k}"))
for i, de, uz, ru, en in V:
    for p in de.split(' / '): G.setdefault(head(p), [head(p), uz, ru, en]); G.setdefault(re.sub('^sich ', '', head(p)), [head(p), uz, ru, en])
mean = lambda s: {x.strip().lower() for x in re.split(r'[,;/]', re.sub(r'\(.*?\)', ' ', s)) if x.strip()}
X = {}
for a in A:
    tx = ' '.join(t for _, t in a['b']); ks = {int(k) for k in re.findall(r'\{(\d+)\|', tx)}
    if ks != set(range(1, len(a['w']) + 1)): err.append(f"{a['n']}: matnda belgilanmagan so'z {sorted(set(range(1, len(a['w']) + 1)) ^ ks)}")
    for w in a['w']:
        o = []
        for d in w[5]:
            if d not in G: err.append(f"{a['n']}: «{d}» ma'nosi yo'q"); continue
            X[d] = G[d][1:]; o.append(G[d])
        for i, l in enumerate(['uz', 'ru', 'en'], 1):
            M = [mean(w[i])] + [mean(x[i]) for x in o]
            for p in range(len(M)):
                for q in range(p + 1, len(M)):
                    if M[p] & M[q]: err.append(f"{a['n']}: {w[4]} / {w[5]} {l} ma'nosi bir xil: {M[p] & M[q]}")
        if w[4] in w[5]: err.append(f"{a['n']}: {w[4]} o'zi variantda")
    lg = sum(len(o[0]) > max(map(len, o[1:])) for _, o in a['q']); lg == len(a['q']) and note.append(f"{a['n']}: hamma savolda to'g'ri javob eng uzun")
if err: print('\n'.join(err)); sys.exit(f'{len(err)} ta xato')
T = f'{D}/audio.json'; T = json.load(open(T)) if os.path.exists(T) else {}   # har xatboshi audioning qaysi soniyasida boshlanadi (build_audio.py yozadi)
for a in A:
    m = T.get(str(a['n'])); m and len(m) == len(a['b']) + 1 and a.__setitem__('m', m)
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
out = ["// Lesen: gazeta maqolalari. AVTOMATIK yasaladi (python3 tools/lesen/build.py), qo'lda tahrirlamang: manba tools/lesen/NN.txt",
       '// w: [nemischa, uz, ru, en, bosh shakli, 3 xato variant, gap, gapdagi shakllar yoki 0, ovoz fayli]; m: xatboshilar vaqti; q: [savol, [to‘g‘ri, xato, xato, xato]]', 'window.LESEN = [']
for a in A: out.append(js({k: v for k, v in a.items() if v != ''}) + ',')
out += ['];', 'window.LESEN_X = ' + js(X) + ';']
open(f'{R}/lesen.js', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
al = [o for a in A for _, o in a['q']]; print('\n'.join(note))
print(len(A), 'maqola,', sum(len(a['w']) for a in A), "so'z,", len(al), 'savol, variantlar', len(X), '| to‘g‘ri javob eng uzun:', sum(len(o[0]) > max(map(len, o[1:])) for o in al), 'eng qisqa:', sum(len(o[0]) < min(map(len, o[1:])) for o in al), '|', os.path.getsize(f'{R}/lesen.js') // 1024, 'KB')
