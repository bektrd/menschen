# Gaplar ovozi: audio/s/<id>.mp3 (id = s<dars>-<n>, saetze.js va saetze2.js dagi hamma gap)
# Erkak (thorsten) va ayol (kerstin) ovozi almashib keladi. Har yozuvni Whisper tinglab tekshiradi, noto'g'ri chiqsa boshqa variant yasaladi.
# Ishlatish: python3 tools/saetze/build_audio.py            — yo'q fayllarni yasaydi
#            python3 tools/saetze/build_audio.py s25-3 's30-*' — faqat shularni qaytadan
#            … --part 0/2                                     — ishni ikki jarayonga bo'lish
import json, subprocess, os, sys, io, wave, re, difflib
import numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'audio', 's'); os.makedirs(OUT, exist_ok=True)
items = json.loads(subprocess.run(['node', '-e', """global.window=global; const fs=require('fs'), out=[];
 require('./saetze.js'); if (fs.existsSync('./saetze2.js')) require('./saetze2.js');
 for (const S of [window.SAETZE, window.SAETZE2||{}]) for (const lv in S) for (const u in S[lv]) S[lv][u].forEach((l,i)=>out.push(['s'+u+'-'+(i+1), l.split('¦')[0].replace(/\\s*\\{[^}]*\\}/,'').replace(/[\\[\\]]/g,'').trim(), i]));
 console.log(JSON.stringify(out))"""], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
only = [a for a in sys.argv[1:] if re.match(r'^s\d', a)]
if only: items = [x for x in items if any(x[0] == o or (o.endswith('*') and x[0].startswith(o[:-1])) for o in only)]
if '--part' in sys.argv: p, n = map(int, sys.argv[sys.argv.index('--part') + 1].split('/')); items = items[p::n]
force = bool(only) or '--force' in sys.argv
items = [x for x in items if force or not os.path.exists(os.path.join(OUT, x[0] + '.mp3'))]
FEM = re.compile(r'\b(Ich|ich) (bin|war|arbeite als|werde|bin seit \w+) (eine )?\w+(in|frau)\b|\bmein (Mann|Freund)\b')
MAL = re.compile(r'\b(Ich|ich) (bin|war|arbeite als|werde) (ein )?(Arzt|Kellner|Student|Lehrer|Koch|Ingenieur|\w+mann)\b|\b[Mm]eine (Frau|Freundin)\b')
TH = PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); KE = PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
ASR = WhisperModel('/home/claude/voices/whisper-small', device='cpu', compute_type='int8', cpu_threads=1)
def syn(v, t, ns, ls):
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as f: v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale=ls, noise_scale=ns))
    buf.seek(0)
    with wave.open(buf, 'rb') as r: return r.getframerate(), r.readframes(r.getnframes())
def to16(sr, a):
    o = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=400,apad=pad_dur=0.4', '-f', 's16le', '-ar', '16000', '-'], input=a, capture_output=True).stdout
    return np.frombuffer(o, np.int16).astype(np.float32) / 32768
NUM = dict(zip('0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 30 40 50 60 80 90 100'.split(), 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig dreißig vierzig fünfzig sechzig achtzig neunzig hundert'.split()))
def norm(s): s = s.lower().replace('€', ' euro').replace('%', ' prozent'); return ' '.join(NUM.get(x, x).replace('ß', 'ss') for x in re.findall(r'[a-zäöüß0-9]+', s))
def hear(x, bs): return ''.join(s.text for s in ASR.transcribe(x, language='de', beam_size=bs, without_timestamps=True)[0]).strip()
def best_take(t, v0):
    v1 = KE if v0 is TH else TH; best = None
    for v, ns, ls in [(v0, .667, 1.08), (v0, .5, 1.12), (v1, .667, 1.08), (v0, .4, 1.2), (v1, .5, 1.15), (v0, .8, 1.1)]:
        sr, a = syn(v, t, ns, ls); x = to16(sr, a); r = 0
        for bs in (1, 5):
            h = hear(x, bs); r = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
            if r >= .985: break
        if best is None or r > best[0]: best = (r, sr, a, h)
        if r >= .985: break
    return best
tag = re.sub(r'\W', '', ''.join(sys.argv[1:]))[:20] or 'all'; log = {}
for k, (id_, text, i) in enumerate(items):
    v0 = KE if FEM.search(text) else TH if MAL.search(text) else (KE if i % 2 else TH)
    parts = [p.strip() for p in text.split(' – ') if p.strip()]; pcm = b''; sr0 = None; rs = []
    for j, p in enumerate(parts):
        r, sr, a, h = best_take(p if p[-1] in '.!?' else p + '.', v0 if j % 2 == 0 else (KE if v0 is TH else TH))
        if sr0 and sr != sr0: a = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-f', 's16le', '-ar', str(sr0), '-'], input=a, capture_output=True).stdout; sr = sr0
        sr0 = sr; pcm += (a + b'\0\0' * int(sr * .45)) if j < len(parts) - 1 else a; rs.append((round(r, 3), h))
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr0), '-ac', '1', '-i', '-', '-af', 'adelay=80,apad=pad_dur=0.12,loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '40k', os.path.join(OUT, id_ + '.mp3')], input=pcm, check=True)
    log[id_] = {'t': text, 'r': rs}
    if min(x[0] for x in rs) < .95: print('LOW', id_, text, rs, flush=True)
    if k % 20 == 0: print(k, '/', len(items), flush=True); json.dump(log, open(f'/home/claude/work/saetze_audio_{tag}.json', 'w'), ensure_ascii=False)
json.dump(log, open(f'/home/claude/work/saetze_audio_{tag}.json', 'w'), ensure_ascii=False)
print('done', len(log), flush=True)
