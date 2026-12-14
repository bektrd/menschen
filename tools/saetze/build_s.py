import re,glob,json,sys
HEAD='''/* diePerspektive — Gaplar (Sätze). Mustaqil yozilgan gaplar, Menschen darslari mavzusi va grammatikasi bo'yicha.
   Qator formati: "nemischa gap, [bo'shliq] so'zi qavsda, {izoh} — faqat bo'shliq mashqida ko'rinadi ¦ 3 ta noto'g'ri variant (vergul bilan) ¦ o'zbekcha ¦ ruscha ¦ inglizcha"
   Qoidalar: noto'g'ri variantlar shu gapda albatta xato bo'lsin; tarjimalar bir darsda takrorlanmasin. id = s<dars>-<tartib raqami> (o'zgartirmang, oxiriga qo'shing).
   Har qator — bitta gap. Yangi gapni dars oxiriga qo'shing. */
'''
errs=[]; out={'a1.1':{},'a1.2':{}}
for f in sorted(glob.glob('/home/claude/work/s/L*.txt')):
    u=int(re.search(r'L(\d+)',f).group(1)); lines=[l.strip() for l in open(f) if l.strip()]
    seen={'de':set(),'uz':set(),'ru':set(),'en':set()}
    for i,l in enumerate(lines,1):
        p=[x.strip() for x in l.split('¦')]
        if len(p)!=5: errs.append(f'L{u}#{i} fields {len(p)}: {l[:60]}'); continue
        de,ds,uz,ru,en=p
        if '"' in l: errs.append(f'L{u}#{i} has double quote')
        g=re.findall(r'\[([^\]]+)\]',de)
        if len(g)!=1: errs.append(f'L{u}#{i} gaps {len(g)}'); continue
        d=[x.strip() for x in ds.split(',')]
        if len(d)!=3 or len(set(d))!=3 or g[0] in d: errs.append(f'L{u}#{i} distractors {d} vs {g[0]}')
        plain=re.sub(r'\s*\{[^}]*\}','',de).replace('[','').replace(']','')
        for k,v in (('de',plain),('uz',uz),('ru',ru),('en',en)):
            if not v: errs.append(f'L{u}#{i} empty {k}')
            if v.lower() in seen[k]: errs.append(f'L{u}#{i} dup {k}: {v}')
            seen[k].add(v.lower())
    out['a1.1' if u<=12 else 'a1.2'][u]=lines
if errs: print('\n'.join(errs)); 
js=HEAD+'window.SAETZE = '+json.dumps(out,ensure_ascii=False,indent=0).replace('\n','\n')+';\n'
open('/home/claude/menschen/saetze.js','w').write(js)
print('lessons',{k:{u:len(v) for u,v in o.items()} for k,o in out.items()}, 'errors',len(errs))
