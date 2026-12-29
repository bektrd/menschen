# A2.1 / A2.2 gaplari: a21.txt, a22.txt → saetze2.js. Tekshiradi: 4 ta maydon, takror, belgi va tinish mosligi, uzunlik.
# Id: s<son>-<tartib>. Chop etilgan gapning o'rnini o'zgartirmang (natijalar id bilan saqlangan), yangisini bo'lim oxiriga qo'shing.
import re, json, os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(D)); errs = []; out = {}
a1 = json.loads(subprocess.run(['node', '-e', "global.window=global;require('./saetze.js');console.log(JSON.stringify(Object.values(SAETZE).flatMap(o=>Object.values(o).flat()).map(l=>l.split('¦')[0].replace(/\\s*\\{[^}]*\\}/,'').replace(/[\\[\\]]/g,'').trim())))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
seen_de = {x.lower() for x in a1}
for lv, f in (('a2.1', 'a21.txt'), ('a2.2', 'a22.txt')):
    out[lv] = {}; u = None; seen = {'uz': set(), 'ru': set(), 'en': set()}
    for n, l in enumerate(open(os.path.join(D, f), encoding='utf-8'), 1):
        l = l.strip()
        if not l or l[0] == '#': continue
        if l[0] == '@': u = int(re.match(r'@(\d+)', l).group(1)); out[lv][u] = []; continue
        p = [x.strip() for x in l.split('|')]; at = f'{f}:{n}'
        if len(p) != 4 or not all(p): errs.append(f'{at} maydonlar: {l}'); continue
        de, uz, ru, en = p
        if '"' in l or '¦' in l: errs.append(f'{at} taqiqlangan belgi')
        if de.lower() in seen_de: errs.append(f'{at} takror de: {de}')
        seen_de.add(de.lower())
        for k, v in (('uz', uz), ('ru', ru), ('en', en)):
            if v.lower() in seen[k]: errs.append(f'{at} takror {k}: {v}')
            seen[k].add(v.lower())
        if len(de) > 62: errs.append(f'{at} uzun ({len(de)}): {de}')
        if re.search(r"[^A-Za-zÄÖÜäöüßé ,.!?:–-]", de): errs.append(f'{at} de belgi: {de}')
        if re.search(r'[А-Яа-яЁё]', uz + en) or re.search(r'[A-Za-z]', ru): errs.append(f'{at} alifbo aralash')
        if de[-1] not in '.!?': errs.append(f'{at} tinish belgisi yo\'q')
        if (de[-1] == '?') != (re.sub(r'\s*\([^)]*\)$', '', uz)[-1] == '?'): errs.append(f'{at} savol belgisi mos emas: {de} / {uz}')
        out[lv][u].append(' ¦ '.join(p))
if errs: print('\n'.join(errs))
HEAD = "/* diePerspektive — A2.1 va A2.2 gaplari (Gaplar bo'limi). Avtomatik yasaladi: python3 tools/saetze/build_a2.py, matni tools/saetze/a21.txt va a22.txt da.\n   Qator: nemischa ¦ o'zbekcha ¦ ruscha ¦ inglizcha. Id: s<son>-<tartib>. Alohida fayl: saetze.js dan «kun so'zi» misoli olinadi, u o'zgarmasin. */\n"
open(os.path.join(ROOT, 'saetze2.js'), 'w', encoding='utf-8').write(HEAD + 'window.SAETZE2 = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
print({k: sum(len(x) for x in v.values()) for k, v in out.items()}, 'xato:', len(errs)); sys.exit(1 if errs else 0)
