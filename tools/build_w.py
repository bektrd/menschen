# So'z audiolarini qayta yasash: har so'z uchun bir necha variant (thorsten/kerstin), Whisper bilan tekshirib eng to'g'risini olish
import json, re, io, wave, os, subprocess, sys, difflib
import numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
from faster_whisper import WhisperModel
ROOT='/home/claude/menschen'
src=open(ROOT+'/vocab.js',encoding='utf-8').read()
V=json.loads(src[src.index('window.VOCAB'):].split('=',1)[1].strip().rstrip(';'))
if len(sys.argv)>1: V=[w for w in V if str(w['id']) in sys.argv[1:]]
TH=PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); KE=PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
ASR=WhisperModel('small',device='cpu',compute_type='int8')
def say(w):
    s=w['de'].split(' / ')[0]; s=re.sub(r'\((Sg|Pl)\.\)','',s)
    s=re.sub(r'^(der|die|das)/(der|die|das) ',r'\1 ',s)
    if re.match(r'^(der|die|das) ',s): s=s.split(',')[0]
    s=re.sub(r'\(([^)]*)\)(?=\w)',r'\1',s)          # (genau)so -> genauso
    s=re.sub(r'\s*\([^)]*\)','',s).replace('...','').replace('…','')
    return re.sub(r'\s+',' ',s).strip()
def syn(v,t,ns):
    buf=io.BytesIO()
    with wave.open(buf,'wb') as f: v.synthesize_wav(t,f,syn_config=SynthesisConfig(length_scale=1.1 if v is TH else 1.05, noise_scale=ns))
    buf.seek(0)
    with wave.open(buf,'rb') as r: return r.getframerate(), r.readframes(r.getnframes())
def to16(sr,a):
    o=subprocess.run(['ffmpeg','-v','quiet','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','adelay=500,apad=pad_dur=0.5','-f','s16le','-ar','16000','-'],input=a,capture_output=True).stdout
    return np.frombuffer(o,np.int16).astype(np.float32)/32768
NUM={'0':'null','1':'eins','2':'zwei','3':'drei','4':'vier','5':'fünf','6':'sechs','7':'sieben','8':'acht','9':'neun','10':'zehn','20':'zwanzig','100':'hundert'}
def norm(s):
    s=s.lower().replace('ß','ss')
    s=' '.join(NUM.get(x,x) for x in re.findall(r'[a-zäöü0-9]+',s))
    return s
CANDS=[(TH,.667),(TH,.5),(KE,.667),(TH,.8),(KE,.5)]
log={}
for k,w in enumerate(V):
    t=say(w); best=None
    for vi,(v,ns) in enumerate(CANDS):
        sr,a=syn(v,t,ns)
        segs,_=ASR.transcribe(to16(sr,a),language='de',beam_size=5)
        h=''.join(s.text for s in segs).strip(); r=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio()
        if best is None or r>best[0]: best=(r,sr,a,vi,h)
        if r>=0.999: break
    r,sr,a,vi,h=best
    subprocess.run(['ffmpeg','-v','quiet','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','adelay=120,apad=pad_dur=0.15','-codec:a','libmp3lame','-b:a','48k',f"{ROOT}/audio/w/{w['id']}.mp3"],input=a,check=True)
    log[w['id']]={'t':t,'h':h,'r':round(r,2),'v':vi}
    if k%25==0: print(k,t,'->',h,round(r,2),flush=True); json.dump(log,open('/home/claude/work/w2_log.json','w'),ensure_ascii=False)
json.dump(log,open('/home/claude/work/w2_log.json','w'),ensure_ascii=False)
print('done',flush=True)
