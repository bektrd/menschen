#!/usr/bin/env python3
"""assets/f/ui-icons.woff2: interfeysdagi emoji belgilarni Lucide chiziqli ikonkalari bilan almashtiradigan kichik shrift.
CSS'da shrift ro'yxatining boshida turadi (--f: UIi, Manrope…) va unicode-range bilan faqat shu belgilarga ta'sir qiladi.
Haqiqiy emoji kerak bo'lgan joyda (lug'at rasmi, foydalanuvchi matni) font-family: var(--fe) ishlatiladi.
Ishlatish: python3 tools/ui/icons_font.py <lucide-static/font papkasi>   (pip: fonttools brotli)
Yangi belgi qo'shilsa: M ga yozing, ishga tushiring va chiqqan unicode-range ni style.css boshidagi UIi ga qo'ying."""
import json, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
base = sys.argv[1].rstrip('/') + '/'; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'assets', 'f', 'ui-icons.woff2')
M = {'🔊':'volume-2','✍':'pen-line','🎮':'swords','💬':'message-square-text','🎯':'target','⏱':'timer','📖':'book-open','🔥':'flame','📚':'library','✈':'send','🎧':'headphones','✅':'circle-check','⭐':'star','🎉':'party-popper','✉':'mail','⚙':'settings','🤖':'sparkles','⌨':'keyboard','✕':'x','🎓':'graduation-cap','🐞':'bug','🔁':'repeat-2','👑':'crown','⏳':'hourglass','📝':'notebook-pen','★':'star','▶':'play','🏆':'trophy','👥':'users-round','🔑':'key-round','⇄':'arrow-left-right','🃏':'layers','🛟':'life-buoy','🎲':'dices','🥇':'medal','🥈':'medal','🥉':'medal','🔘':'circle-dot','🚩':'flag','🔀':'shuffle','🙂':'smile','🔄':'refresh-cw','🔒':'lock','🆕':'badge-plus','➕':'plus','🔐':'lock-keyhole','🎁':'gift','🌐':'globe','🤔':'circle-help','💡':'lightbulb','🏁':'flag-triangle-right','📈':'trending-up','📣':'megaphone','🗑':'trash-2','🔤':'case-sensitive','👋':'hand','❄':'snowflake','🎬':'clapperboard','➤':'send-horizontal','📋':'clipboard-list','🔎':'search','🔍':'search','👤':'user-round','📌':'pin','❤':'heart','🧩':'puzzle','🧑':'user-round','🎩':'crown','⚡':'zap','🗣':'speech','🏅':'medal','🛡':'shield','💎':'gem','📅':'calendar-days','↻':'rotate-cw','📲':'smartphone','🖍':'highlighter','🛠':'wrench','🧪':'flask-conical','⚠':'triangle-alert','🔓':'lock-open','🚫':'ban','🧹':'eraser','📱':'smartphone','💻':'laptop','📸':'camera','📎':'paperclip','🤍':'heart','✏':'pencil','👨':'user-round','👩':'user-round','📘':'book','🤝':'handshake','🗂':'folders','🏗':'construction','🧰':'briefcase','💪':'biceps-flexed','🎄':'tree-pine','⬜':'square','📐':'ruler','🎨':'palette','❌':'circle-x','✔':'check','✓':'check','✗':'x','✘':'x','→':'arrow-right','←':'arrow-left','↑':'arrow-up','↗':'arrow-up-right','↵':'corner-down-left','↔':'move-horizontal','💚':'heart','🚀':'rocket','🧠':'brain','📊':'chart-column','🗓':'calendar-days','🕐':'clock','🔔':'bell','📍':'map-pin','🎵':'music','🌙':'moon','☀':'sun','🧊':'snowflake','🏠':'house','ℹ':'info','□':'share','🟢':'circle-dot','＋':'plus'}
cp = json.load(open(base + 'codepoints.json')); f = TTFont(base + 'lucide.ttf'); cm = f.getBestCmap(); gs = f.getGlyphSet(); glyf = f['glyf']
need = {ord(e): cm[cp[n]] for e, n in M.items()}; names = sorted(set(need.values()))
for g in names:   # matn bilan bir chiziqda tursin
    pen = TTGlyphPen(None); gs[g].draw(TransformPen(pen, (.98, 0, 0, .98, 45, -165))); glyf[g] = pen.glyph(); glyf[g].recalcBounds(glyf); f['hmtx'][g] = (1070, glyf[g].xMin)
t12 = CmapSubtable.newSubtable(12); t12.platformID, t12.platEncID, t12.language = 3, 10, 0; t12.reserved = t12.length = t12.nGroups = 0; t12.cmap = dict(need)
t4 = CmapSubtable.newSubtable(4); t4.platformID, t4.platEncID, t4.language = 3, 1, 0; t4.cmap = {k: v for k, v in need.items() if k < 0x10000}
f['cmap'].tables = [t4, t12]
# o'lchamlar Manrope bilan bir xil bo'lsin: Safari qator chizig'ini ro'yxatdagi birinchi shriftdan oladi (aks holda iPhone'da matn 2px pastga tushadi)
for t, ks in (('hhea', ('ascent', 'descent', 'lineGap')), ('OS/2', ('sTypoAscender', 'sTypoDescender', 'sTypoLineGap'))):
    for k, x in zip(ks, (1.066, -.3, 0)): setattr(f[t], k, round(x * f['head'].unitsPerEm))
f['OS/2'].usWinAscent = round(1.066 * f['head'].unitsPerEm); f['OS/2'].usWinDescent = round(.3 * f['head'].unitsPerEm)
o = subset.Options(); o.flavor = 'woff2'; o.layout_features = []; o.notdef_outline = False; o.hinting = False; o.drop_tables += ['GSUB', 'GPOS', 'GDEF']
s = subset.Subsetter(o); s.populate(unicodes=list(need)); s.subset(f); subset.save_font(f, OUT, o)
ks = sorted(need); r = []; a = b = ks[0]
for k in ks[1:]:
    if k == b + 1: b = k
    else: r.append((a, b)); a = b = k
r.append((a, b)); print(os.path.getsize(OUT), 'bayt'); print(','.join(f'U+{x:X}' if x == y else f'U+{x:X}-{y:X}' for x, y in r))
