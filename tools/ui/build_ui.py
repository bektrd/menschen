#!/usr/bin/env python3
"""ui.js ni yasaydi: window.ICONS (Lucide chiziqli ikonkalar, ISC) va window.PHC (rasm uchun kartochka rangi).
Ishlatish: python3 tools/ui/build_ui.py <lucide-static/icons papkasi>
Yangi ikonka kerak bo'lsa ICONS ro'yxatiga qo'shing; yangi rasm qo'yilsa (assets/ph/<kalit>.webp) rang o'zi hisoblanadi."""
import re, sys, json, glob, os, colorsys
from PIL import Image
L = sys.argv[1]; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
ICONS = dict(home='house', learn='graduation-cap', review='repeat-2', users='users-round', user='user-round', search='search', sun='sun', moon='moon', flame='flame', gear='settings',
 right='arrow-right', left='arrow-left', check='check', play='play', words='library', gram='spell-check', read='book-open', sent='message-square-text', listen='headphones', art='case-sensitive',
 arena='swords', fix='rotate-ccw', exam='clipboard-list', chart='chart-column', train='train-front', pin='map-pin', flag='flag', phone='smartphone', share='share', plus='square-plus', dots='ellipsis', dotsv='ellipsis-vertical',
 down='download', lang='languages', trophy='trophy', medal='medal', clock='clock', cal='calendar-days', star='star', bulb='lightbulb', x='x', cr='chevron-right', chev='chevron-down', bell='bell', out='log-out', key='key-round', bug='bug',
 shield='shield', mail='mail', snow='snowflake', spark='sparkles', globe='globe', timer='timer', crown='crown', gem='gem', video='video', vol='volume-2', castle='castle', expand='maximize', shrink='minimize', cards='layers', ok='circle-check',
 send='send', heart='heart', zap='zap', add='plus', copy='copy', ext='external-link', lock='lock', tree='tree-pine', info='info', eye='eye', school='school', plane='plane', party='party-popper', alert='triangle-alert', help='life-buoy',
 route='route', target='target', book='book', again='rotate-cw', pen='pen-line', award='award', menu='menu',
 mic='mic', ticket='ticket', hour='hourglass', undo='undo-2', ban='ban', mark='highlighter', erase='eraser', trash='trash-2')
def ic(n):
    s = open(f'{L}/{n}.svg').read(); s = re.sub(r'<!--.*?-->', '', s, flags=re.S)
    return re.sub(r'\s*\n\s*', '', re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1)).replace(' />', '/>')
def base(p):   # rasmning chap yarmidagi o'rtacha rangni to'q va tinch qilib oladi: oq matn doim o'qiladi
    im = Image.open(p).convert('RGB').resize((48, 32)); px = list(im.getdata()); w = 48
    wr = wg = wb = tot = 0
    for i, (r, g, b) in enumerate(px):
        x = i % w; h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255); k = (1.25 if x < 26 else .75) * (.25 + s) * (1 - abs(l - .45))
        wr += r * k; wg += g * k; wb += b * k; tot += k
    h, l, s = colorsys.rgb_to_hls(wr / tot / 255, wg / tot / 255, wb / tot / 255)
    l = .185; s = max(.2, min(.52, s * 1.25)); r, g, b = colorsys.hls_to_rgb(h, l, s)
    return '#%02x%02x%02x' % tuple(round(v * 255) for v in (r, g, b))
HAND = dict(exam='#2a221c', vocab='#54300f', grammar='#5f420a', lesen='#38241a', saetze='#17384a', hoeren='#1b2f40', artikel='#6b2c20', arena='#74121c', fehler='#33404a', learn='#1a1c46', learn2='#2b1c4a', friends='#4a2b1a', results='#2a2f4a', review='#30363d', ny='#3a1a1c', telc='#241d2b', day='#1a1e3c', alpha='#2b211c', admin='#26303a', auth='#4a2a1c',
 l1='#1d3a5c', l2='#123a52', l3='#3a451d', l4='#573818', l5='#64203a', l6='#23303f', l7='#29472a', l8='#392b4d', l9='#533110', l10='#66290f', l11='#3f2a1d', l12='#6b400d', l13='#483819', l14='#16304a', l15='#592920', l16='#3c2e22', l17='#124850', l18='#21434a', l19='#523014', l20='#3b3427', l21='#1e3a3b', l22='#492332', l23='#232f48', l24='#481e1b')
HAND.update({'a1.1': '#3b2a14', 'a1.2': '#592a1c', 'm1.1': '#172d48', 'm1.2': '#284037'})
ph = {}
for f in sorted(glob.glob(f'{ROOT}/assets/ph/*.webp')):
    k = os.path.basename(f)[:-5]
    if k.startswith('hero') or k.endswith('-l'): continue
    ph[k] = HAND.get(k) or base(f)
out = '// Avtomatik: tools/ui/build_ui.py. ICONS — Lucide (ISC litsenziya, lucide.dev); PHC — rasm kartochkalarining rangi.\n'
out += 'window.ICONS = {' + ','.join(f"{k}:'{ic(v)}'" for k, v in ICONS.items()) + '};\n'
out += 'window.PHC = ' + json.dumps(ph, separators=(',', ':')) + ';\n'
open(f'{ROOT}/ui.js', 'w').write(out); print(len(out), ph)
