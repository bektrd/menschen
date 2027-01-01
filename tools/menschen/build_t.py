#!/usr/bin/env python3
"""Menschen A2 o'qish matnlarining ovozi: lesen-a2.js -> audio/t/<kitob>-<dars>.mp3 (Piper). Xatboshilar navbat bilan erkak va ayol ovozida.
  python3 tools/menschen/build_t.py [a2.1-5 ...]   — faqat shu matnlar"""
import json, subprocess, sys, os, io, wave, re
import numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = json.loads(subprocess.run(['node', '-e', "global.window={};require('./lesen.js');require('./lesen-a2.js');console.log(JSON.stringify(Object.fromEntries(['a2.1','a2.2'].flatMap(b=>window.LESEN['me-'+b].map(l=>[b+'-'+l.u,[l.title,l.text]])))))"], cwd=R, capture_output=True, text=True, check=True).stdout)
V = [PiperVoice.load(f'/home/claude/voices/de_DE-{x}.onnx') for x in ('thorsten-high', 'kerstin-medium')]
FEM = {'a2.1-5', 'a2.1-8', 'a2.1-11', 'a2.2-19', 'a2.2-24'}   # hikoyachi ayol
def syn(v, t):
    b = io.BytesIO()
    with wave.open(b, 'wb') as f: v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale=1.28, noise_scale=.6))
    b.seek(0)
    with wave.open(b, 'rb') as r: return r.getframerate(), np.frombuffer(r.readframes(r.getnframes()), np.int16)
say = lambda t: re.sub(r'(\d) (\d{3})', r'\1\2', t).replace('„', '').replace('“', '').replace('–', ',').replace('…', ',')
for k, (title, text) in D.items():
    if sys.argv[1:] and k not in sys.argv[1:]: continue
    v = V[1 if k in FEM else 0]; pcm = []
    for p in [title + '.'] + text.split('\n\n'):
        sr, a = syn(v, say(p.replace('\n', ' '))); pcm += [a, np.zeros(int(sr * .7), np.int16)]
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '22050', '-codec:a', 'libmp3lame', '-b:a', '40k', f'{R}/audio/t/{k}.mp3'], input=np.concatenate(pcm).tobytes(), check=True)
    print(k, round(sum(map(len, pcm)) / sr), 's', flush=True)
