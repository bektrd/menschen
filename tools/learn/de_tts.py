# Qisqa nemischa so'z/ibora uchun ovoz (video hikoyasidagi {so'z}): Piper variantlari + Whisper tanlovi, kesh bilan
import os, io, wave, re, difflib, subprocess, hashlib
import numpy as np
C = '/home/claude/work/vid/de'; os.makedirs(C, exist_ok=True)
_M = {}
def _load():
    if not _M:
        from piper import PiperVoice; from faster_whisper import WhisperModel
        _M['th'] = PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); _M['ke'] = PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
        _M['asr'] = WhisperModel('small', device='cpu', compute_type='int8', download_root='/home/claude/voices/whisper')
    return _M
def _syn(v, t, ns, ls):
    from piper.config import SynthesisConfig
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as f: v.synthesize_wav(t, f, syn_config=SynthesisConfig(length_scale=ls, noise_scale=ns))
    buf.seek(0)
    with wave.open(buf, 'rb') as r: return r.getframerate(), r.readframes(r.getnframes())
def _n(s): return ' '.join(re.findall(r'[a-zäöü]+', s.lower().replace('ß', 'ss')))
def word(text):
    p = f"{C}/{hashlib.md5(text.encode()).hexdigest()[:12]}.wav"
    if os.path.exists(p): return p
    M = _load(); t = text if text[-1] in '.!?' else text + '.'; best = None
    for v, ns, ls in [(M['th'], .667, 1.1), (M['th'], .5, 1.2), (M['ke'], .667, 1.08), (M['th'], .8, 1.1), (M['ke'], .5, 1.3)]:
        sr, a = _syn(v, t, ns, ls)
        x = subprocess.run(['ffmpeg', '-v', 'quiet', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=500,apad=pad_dur=0.5', '-f', 's16le', '-ar', '16000', '-'], input=a, capture_output=True).stdout
        x = np.frombuffer(x, np.int16).astype(np.float32) / 32768
        segs, _ = M['asr'].transcribe(x, language='de', beam_size=5, without_timestamps=True, initial_prompt=t)
        r = difflib.SequenceMatcher(None, _n(t), _n(''.join(s.text for s in segs))).ratio()
        if best is None or r > best[0]: best = (r, sr, a)
        if r >= 0.98: break
    r, sr, a = best
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', p], input=a, check=True)
    return p
