#!/usr/bin/env python3
"""Lesen ovozi (Piper). Avval build.py, oxirida yana build.py (xatboshi vaqtlari lesen.js ga yozilsin).
  python3 tools/lesen/build_audio.py t [7 12 …]     maqolalar -> audio/t/<n>.mp3 va audio.json (har xatboshi boshlanadigan soniya)
  python3 tools/lesen/build_audio.py w [z7-3 …]     yangi so'zlar -> audio/w/z<n>-<k>.mp3 (bir necha variant, Whisper eng aniqini tanlaydi)"""
import json, subprocess, sys, os, io, wave, re, difflib
import numpy as np
from num2words import num2words
from piper import PiperVoice
from piper.config import SynthesisConfig
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = f'{R}/tools/lesen'
A = json.loads(subprocess.run(['node', '-e', "global.window={};require('./lesen.js');console.log(JSON.stringify(window.LESEN))"], cwd=R, capture_output=True, text=True, check=True).stdout)
TH = PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); KE = PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
TM = PiperVoice.load('/home/claude/voices/de_DE-thorsten-medium.onnx')   # uzun matnlar: «high» juda sekin
FEM = {2, 7, 12, 20, 24, 26, 28}   # ayol ovozi
MON = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember'
W = lambda n: num2words(n, lang='de'); O = lambda n: num2words(n, lang='de', to='ordinal')
def say(t):
    t = re.sub(r'\{\d+\|([^}]*)\}', r'\1', t).replace('**', ''); t = re.sub(r'[„“”‚‘»«]', '', t)
    t = re.sub(r'(\d)\.(\d{3})(?!\d)', r'\1\2', t); t = t.replace('−', 'minus ').replace('–', ',').replace('…', '.').replace('er/sie', 'er oder sie').replace('bzw.', 'beziehungsweise').replace('Ja-/Nein', 'Ja-Nein').replace(' etw. ', ' etwas ')
    t = re.sub(r'^\+ etwas', 'plus etwas', t).replace('H₂O', 'H 2 O')
    t = re.sub(r'\b(\d+)-(mal|Fache|minütig|jährig|Jährig)', lambda m: W(int(m[1])) + m[2].lower(), t)   # 50-jährige -> fünfzigjährige
    t = re.sub(rf'^(\*\*)?(\d{{1,2}})\. ({MON})', lambda m: (O(int(m[2])) + 'r ').capitalize() + m[3], t)
    t = re.sub(rf'\b(\d{{1,2}})\. ({MON})', lambda m: O(int(m[1])) + 'n ' + m[2], t); t = re.sub(r'\b(\d{1,2})\. Jahrhunderts', lambda m: O(int(m[1])) + 'n Jahrhunderts', t)
    t = re.sub(r'^(\d{1,2})\. ', lambda m: W(int(m[1])).capitalize() + '. ', t)   # "3. Verteile" -> "Drei. Verteile"
    t = t.replace('50/30/20', 'fünfzig dreißig zwanzig').replace('20-20-20', 'zwanzig zwanzig zwanzig').replace('8 × 13 cm', 'acht mal dreizehn Zentimeter').replace('°C', 'Grad Celsius').replace(' %', ' Prozent').replace('10:00 Uhr', 'zehn Uhr').replace('+', 'und')
    t = re.sub(r'\b(1[1-9]\d\d)er', lambda m: num2words(int(m[1]), lang='de', to='year') + 'er', t); t = re.sub(r'\b(1[1-9]\d\d)\b(?! (Euro|Dollar|Meter))', lambda m: num2words(int(m[1]), lang='de', to='year'), t)
    t = re.sub(r'\b(\d+),(\d+)\b', lambda m: W(int(m[1])) + ' Komma ' + ' '.join(W(int(c)) for c in m[2]), t); t = re.sub(r'\b(\d+)(?=[- ])', lambda m: W(int(m[1])), t); t = re.sub(r'\b\d+\b', lambda m: W(int(m[0])), t)
    return re.sub(r'\s+', ' ', re.sub(r'\s+,', ',', t)).strip()
def syn(v, t, ls, ns):
    b = io.BytesIO()
    with wave.open(b, 'wb') as f: v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale=ls, noise_scale=ns))
    b.seek(0)
    with wave.open(b, 'rb') as r: return r.getframerate(), np.frombuffer(r.readframes(r.getnframes()), np.int16)
mode, only = (sys.argv + ['t'])[1], set(sys.argv[2:])
if mode == 's':
    for a in A:
        if not only or str(a['n']) in only: print(a['n'], '\n'.join(say(x) for _, x in a['b']))
if mode == 't':
    P = f'{D}/audio.json'; T = json.load(open(P)) if os.path.exists(P) else {}
    for a in A:
        k = str(a['n'])
        if (only and k not in only) or (not only and k in T and os.path.exists(f'{R}/audio/t/{k}.mp3')): continue
        v = KE if a['n'] in FEM else TM; pcm = []; at = 0; marks = []
        for kd, tx in [('T', a['t'] + ('. ' + a['s'] if a.get('s') else ''))] + a['b']:
            if kd == 'q': marks.append(round(at, 1)); continue   # katta iqtibos matnda bor gap, ikkinchi marta o'qilmaydi
            t = say(tx); t += '' if re.search(r'[.!?:]$', t) else '.'
            gap = .9 if kd in 'Th' else .7
            if kd in 'hs' and pcm: pcm.append(np.zeros(int(sr * .5), np.int16)); at += .5
            marks.append(round(at, 1)); sr, x = syn(v, t, 1.14 if v is TM else 1.1, .6); pcm += [x, np.zeros(int(sr * gap), np.int16)]; at += len(x) / sr + gap
        subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '22050', '-codec:a', 'libmp3lame', '-b:a', '32k', f'{R}/audio/t/{k}.mp3'], input=np.concatenate(pcm).tobytes(), check=True)
        T = json.load(open(P)) if os.path.exists(P) else {}; T[k] = marks + [round(at, 1)]; T[k] = T[k][1:]; json.dump(T, open(P, 'w')); print(k, round(at), 's', flush=True)
if mode == 'w':
    from faster_whisper import WhisperModel
    ASR = WhisperModel('/home/claude/voices/whisper-small', device='cpu', compute_type='int8', cpu_threads=1)
    nm = lambda s: ' '.join(re.findall(r'[a-zäöü0-9]+', s.lower().replace('ß', 'ss')))
    C = [(TH, .667, 1.1), (TH, .5, 1.1), (KE, .667, 1.05), (TH, .8, 1.1), (KE, .5, 1.05), (TH, .5, 1.35), (KE, .5, 1.3)]
    for a in A:
        for w in a['w']:
            i = w[8]
            if not isinstance(i, str) or not i.startswith(f"z{a['n']}-") or (only and i not in only) or (not only and os.path.exists(f'{R}/audio/w/{i}.mp3')): continue
            t = re.sub(r'\s+', ' ', re.sub(r'\betw\.', 'etwas', re.sub(r'\s*\([^)]*\)\s*', ' ', w[0].split(', ')[0]))).strip(' ,'); best = None
            for v, ns, ls in C:
                sr, x = syn(v, t, ls, ns)
                y = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=500,apad=pad_dur=0.5', '-f', 's16le', '-ar', '16000', '-'], input=x.tobytes(), capture_output=True).stdout
                y = np.frombuffer(y, np.int16).astype(np.float32) / 32768; h = ''.join(s.text for s in ASR.transcribe(y, language='de', beam_size=5, without_timestamps=True)[0]); r = difflib.SequenceMatcher(None, nm(t).replace(' ', ''), nm(h).replace(' ', '')).ratio()
                if r < .999: h2 = ''.join(s.text for s in ASR.transcribe(y, language='de', beam_size=5, without_timestamps=True, initial_prompt=t + '.')[0]); r2 = .99 * difflib.SequenceMatcher(None, nm(t).replace(' ', ''), nm(h2).replace(' ', '')).ratio(); r, h = max((r, h), (r2, h2 + ' (p)'))
                if best is None or r > best[0]: best = (r, sr, x, h)
                if r >= .98: break
            r, sr, x, h = best
            subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=120,apad=pad_dur=0.15', '-codec:a', 'libmp3lame', '-b:a', '48k', f'{R}/audio/w/{i}.mp3'], input=x.tobytes(), check=True)
            print('OK ' if r >= .95 else 'LOW', i, t, '->', h.strip(), round(r, 2), flush=True)
