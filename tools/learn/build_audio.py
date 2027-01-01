# «0 dan o'rganish» audiolari: audio/l/<id>.mp3
# Har bo'lak uchun bir necha Piper varianti (thorsten / kerstin, turli tezlik) yasaladi va Whisper eng to'g'ri tanigani olinadi
# (tools/build_w.py usuli). Dialogda (" – ") 2-qism boshqa ovozda.
# id: p<u>-<n> ibora · g<u>-<k>-<j> grammatika misoli (Menschen, dars 1–24) · mg<u>-<k>-<j> Momente, bg<u>-<k>-<j> Menschen A2 grammatikasi misoli · a<k> harf nomi · ae<k> harf misoli · s<k> tovush misoli · q<k> «Eshiting va toping»
import json, subprocess, os, sys, io, wave, re, difflib
import numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
from faster_whisper import WhisperModel
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'audio', 'l'); os.makedirs(OUT, exist_ok=True)
data = json.loads(subprocess.run(['node', '-e', """global.window=global; require('./learn.js'); require('./grammar.js'); require('./grammar-m.js'); require('./grammar-a2.js');
 const G=[['a1.1','g'],['a1.2','g'],['m1.1','mg'],['m1.2','mg'],['a2.1','bg'],['a2.2','bg']].flatMap(([b,x])=>window.GRAMMAR[b].map(l=>({u:x+l.u, ex:l.points.map(p=>(p.ex||[]).map(e=>e[0]))})));
 console.log(JSON.stringify({L:window.LEARN, G}))"""], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
L, G = data['L'], data['G']
items = []
for u, xs in L['phrases'].items():
    for n, x in enumerate(xs): items.append((f'p{u}-{n}', x.split('|')[0]))
for l in G:
    for k, ex in enumerate(l['ex']):
        for j, e in enumerate(ex): items.append((f"{l['u']}-{k}-{j}", e))
for k, x in enumerate(L['alpha']): items += [(f'a{k}', x[1]), (f'ae{k}', x[2])]
for k, x in enumerate(L['sounds']): items.append((f's{k}', x[1]))
for k, x in enumerate(L['quiz']): items.append((f'q{k}', x[0]))
only = [a for a in sys.argv[1:] if not a.startswith('-')]
if only: items = [x for x in items if any(x[0] == o or (o.endswith('*') and x[0].startswith(o[:-1])) for o in only)]
TH = PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); KE = PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
ASR = WhisperModel('/home/claude/voices/whisper-small', device='cpu', compute_type='int8')   # huggingface.co/Systran/faster-whisper-small
def syn(v, t, ns, ls):
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as f: v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale=ls, noise_scale=ns))
    buf.seek(0)
    with wave.open(buf, 'rb') as r: return r.getframerate(), r.readframes(r.getnframes())
def to16(sr, a):
    o = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=500,apad=pad_dur=0.5', '-f', 's16le', '-ar', '16000', '-'], input=a, capture_output=True).stdout
    return np.frombuffer(o, np.int16).astype(np.float32) / 32768
NUM = {'0': 'null', '1': 'eins', '2': 'zwei', '3': 'drei', '4': 'vier', '5': 'fünf', '6': 'sechs', '7': 'sieben', '8': 'acht', '9': 'neun', '10': 'zehn', '20': 'zwanzig', '16': 'sechzehn', '17': 'siebzehn'}
def norm(s): s = s.lower().replace('ß', 'ss'); return ' '.join(NUM.get(x, x) for x in re.findall(r'[a-zäöü0-9]+', s))
def best_take(t, first):
    short = len(t.split()) <= 2
    C = [(first, .667, 1.1), (first, .5, 1.15), (KE if first is TH else TH, .667, 1.08), (first, .8, 1.1), (first, .5, 1.35), (KE if first is TH else TH, .5, 1.3)]
    best = None
    for v, ns, ls in C:
        sr, a = syn(v, t, ns, ls); x = to16(sr, a)
        segs, _ = ASR.transcribe(x, language='de', beam_size=5, without_timestamps=True)
        h = ''.join(s.text for s in segs).strip(); r = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
        if r < 0.999 and short:   # qisqa so'zlarda Whisper adashadi: so'zni ishora qilib qayta tinglaydi
            segs, _ = ASR.transcribe(x, language='de', beam_size=5, without_timestamps=True, initial_prompt=t + '.')
            h2 = ''.join(s.text for s in segs).strip(); r2 = difflib.SequenceMatcher(None, norm(t), norm(h2)).ratio() * 0.99
            if r2 > r: r, h = r2, h2 + ' (p)'
        if best is None or r > best[0]: best = (r, sr, a, h)
        if r >= 0.98: break
    return best
force = '--force' in sys.argv or bool(only); log = {}
for id_, text in items:
    out = os.path.join(OUT, id_ + '.mp3')
    if os.path.exists(out) and not force: continue
    parts = [p.strip() for p in text.replace(' / ', ' – ').split(' – ') if p.strip()]
    pcm = b''; sr0 = None; rs = []
    for i, p in enumerate(parts):
        t = p if p[-1] in '.!?' else p + '.'
        r, sr, a, h = best_take(t, TH if i % 2 == 0 else KE)
        if sr0 and sr != sr0:   # ovozlar bir xil chastotaga keltiriladi
            a = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-f', 's16le', '-ar', str(sr0), '-'], input=a, capture_output=True).stdout; sr = sr0
        sr0 = sr; pcm += (a + b'\0\0' * int(sr * 0.45)) if i < len(parts) - 1 else a; rs.append((round(r, 2), h))
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr0), '-ac', '1', '-i', '-', '-af', 'adelay=120,apad=pad_dur=0.15,loudnorm=I=-16:TP=-1.5', '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '48k', out], input=pcm, check=True)
    log[id_] = {'t': text, 'r': rs}
    if min(x[0] for x in rs) < 0.9: print('LOW', id_, text, rs, flush=True)
json.dump(log, open('/home/claude/work/learn_audio_log.json', 'w'), ensure_ascii=False)
print('done', len(log), flush=True)
