"""Hören: matnlarni o'qiydi, tekshiradi, mp3 yasaydi (Piper), nutqni tanish bilan solishtiradi va hoeren.js yozadi.
Ishga tushirish: HF_HUB_DISABLE_XET=1 python3 build_h.py [--audio] [--asr] [--only id1,id2]"""
import re, sys, json, glob, os, wave, io, subprocess, difflib, random
import numpy as np
SRC = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'a[12][12]_[123].txt')))   # a11, a12 — A1; a21, a22 — A2
OUT_JS = '/home/claude/menschen/hoeren.js'
AUD = '/home/claude/menschen/audio/h'
VOICES = {'M': '/home/claude/voices/de_DE-thorsten-high.onnx', 'F': '/home/claude/voices/de_DE-kerstin-medium.onnx'}
SPEED = {1: 1.30, 2: 1.05, 3: 0.97}

def parse():
    items, errs = [], []
    for f in SRC:
        lv = 'a%s.%s' % re.search(r'/a(\d)(\d)_', f).groups(); d = int(re.search(r'_(\d)\.txt', f).group(1))
        cur = None
        for ln in open(f, encoding='utf-8'):
            ln = ln.rstrip('\n').strip()
            if not ln: continue
            if ln.startswith('@'):
                cur = {'id': ln[1:].strip(), 'lv': lv, 'd': d, 'lines': [], 'q': []}; items.append(cur); continue
            if re.match(r'^[MF]:', ln): cur['lines'].append([ln[0], ln[2:].strip()]); continue
            if ln.startswith('?'):
                qs, opts = ln[1:].split('||'); uz, ru, en = [x.strip() for x in qs.split('|')]
                o = [x.strip() for x in opts.split(' / ')]; a = [i for i, x in enumerate(o) if x.startswith('*')]
                if len(o) != 4 or len(a) != 1: errs.append(f"{cur['id']}: options {o}")
                o = [x.lstrip('*') for x in o]
                if len(set(o)) != 4: errs.append(f"{cur['id']}: duplicate option")
                k = a[0] if a else 0
                if cur['lv'][1] == '2' and len(o) == 4:   # A2: to'g'ri javob o'rni id bo'yicha aralashtiriladi (ilova variantlarni aralashtirmaydi)
                    w = o[k]; rnd = random.Random(f"{cur['id']}-{len(cur['q'])}"); rnd.shuffle(o); k = o.index(w)
                cur['q'].append({'t': 'mc', 'q': {'uz': uz, 'ru': ru, 'en': en}, 'o': o, 'a': k}); continue
            if ln.startswith('_'):
                s, ans = ln[1:].split(' = '); s = s.strip(); ans = [x.strip() for x in ans.split('|')]
                if '___' not in s: errs.append(f"{cur['id']}: fill without ___")
                full = s.replace('___', ans[0]); txt = ' '.join(t for _, t in cur['lines'])
                if full not in txt: errs.append(f"{cur['id']}: fill sentence not in transcript: {full}")
                cur['q'].append({'t': 'fill', 's': s, 'a': ans}); continue
            errs.append(f"? {ln[:60]}")
    ids = [i['id'] for i in items]
    if len(ids) != len(set(ids)): errs.append('duplicate ids')
    for it in items:
        want = {1: 1, 2: 2, 3: 3}[it['d']]
        if len(it['q']) != want: errs.append(f"{it['id']}: {len(it['q'])} questions, want {want}")
        if not re.match(r'^h[1-4]-[123]-\d\d$', it['id']) or it['id'][1] != {'a1.1': '1', 'a1.2': '2', 'a2.1': '3', 'a2.2': '4'}[it['lv']] or int(it['id'][3]) != it['d']: errs.append(f"{it['id']}: bad id for {it['lv']} d{it['d']}")
    return items, errs

_V = {}
def voice(k):
    from piper import PiperVoice
    if k not in _V: _V[k] = PiperVoice.load(VOICES[k])
    return _V[k]
def synth(it):
    from piper.config import SynthesisConfig
    cfg = SynthesisConfig(length_scale=SPEED[it['d']]); parts = []; sr = None
    for k, txt in it['lines']:
        v = voice(k); buf = io.BytesIO()
        with wave.open(buf, 'wb') as w: v.synthesize_wav(txt, w, syn_config=cfg)
        buf.seek(0)
        with wave.open(buf, 'rb') as r: sr = r.getframerate(); a = np.frombuffer(r.readframes(r.getnframes()), np.int16)
        parts.append(a); parts.append(np.zeros(int(sr * (0.45 if it['d'] == 3 else 0.6)), np.int16))
    audio = np.concatenate([np.zeros(int(sr * 0.3), np.int16)] + parts)
    os.makedirs(AUD, exist_ok=True); out = f"{AUD}/{it['id']}.mp3"
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '48k', '-ar', '22050', out], input=audio.tobytes(), check=True)
    return out, len(audio) / sr

def normtxt(s):
    from num2words import num2words
    s = s.lower().replace('ß', 'ss')
    s = re.sub(r'(\d+)[.:](\d\d)', lambda m: m.group(1) + ' uhr ' + m.group(2), s)
    s = re.sub(r'\d+', lambda m: ' ' + num2words(int(m.group(0)), lang='de') + ' ', s)
    s = re.sub(r'[^a-zäöü ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

if __name__ == '__main__':
    items, errs = parse()
    print(len(items), 'items', sum(len(i['q']) for i in items), 'questions'); [print('ERR', e) for e in errs]
    only = None
    if '--only' in sys.argv: only = set(sys.argv[sys.argv.index('--only') + 1].split(','))
    rep = {}
    if '--audio' in sys.argv or '--asr' in sys.argv:
        sys.path.insert(0, '/home/claude/voices'); import asr
        for it in items:
            if only and it['id'] not in only: continue
            out = f"{AUD}/{it['id']}.mp3"
            if '--audio' in sys.argv: out, dur = synth(it); it['dur'] = round(dur, 1)
            if '--asr' in sys.argv:
                script = ' '.join(t for _, t in it['lines'])
                heard = asr.transcribe(out, prompt=None)
                a, b = normtxt(script), normtxt(heard); r = difflib.SequenceMatcher(None, a.split(), b.split()).ratio()
                miss = [x for q in it['q'] if q['t'] == 'fill' for x in [q['a'][0]] if normtxt(x) not in b]
                rep[it['id']] = {'ratio': round(r, 3), 'heard': heard, 'miss': miss}
                flag = '  <<<' if r < 0.9 or miss else ''
                print(f"{it['id']} {r:.2f} {miss if miss else ''}{flag}", flush=True)
        json.dump(rep, open('/home/claude/work/h_asr.json', 'w'), ensure_ascii=False, indent=1)
    # durations
    for it in items:
        p = f"{AUD}/{it['id']}.mp3"
        if os.path.exists(p) and 'dur' not in it:
            d = subprocess.run(['ffprobe', '-v', 'quiet', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip()
            it['dur'] = round(float(d or 0), 1)
    js = """/* diePerspektive — Hören (tinglash). Mustaqil yozilgan matnlar, ovoz: Piper (thorsten-high, kerstin-medium), audio/h/<id>.mp3.
   d: 1 ⭐ oson (sekin, bitta gap, cheksiz tinglash) · 2 ⭐⭐ o'rta (qisqa dialog, 3 marta) · 3 ⭐⭐⭐ qiyin (uzun dialog, 2 marta).
   q: mc — {q:{uz,ru,en}, o:[4 variant], a: to'g'ri indeks}; fill — {s: '... ___ ...', a: [qabul qilinadigan javoblar]}.
   Har bir audio nutqni tanish dasturi (Whisper) bilan matnga solishtirib tekshirilgan. id ni o'zgartirmang. */
window.HOEREN = """ + json.dumps(items, ensure_ascii=False, separators=(',', ':')).replace('},{"id"', '},\n{"id"') + ';\n'
    open(OUT_JS, 'w', encoding='utf-8').write(js); print('wrote', OUT_JS)
