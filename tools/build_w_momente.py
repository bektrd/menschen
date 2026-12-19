# So'z audiolarini qayta yasash: har so'z uchun bir necha variant (thorsten/kerstin), Whisper bilan tekshirib eng to'g'risini olish
import json, re, io, wave, os, subprocess, sys, difflib
import numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
from faster_whisper import WhisperModel
ROOT='/home/claude/menschen'
src=open(ROOT+'/vocab.js',encoding='utf-8').read()
V=json.loads(src[src.index('window.VOCAB'):].split('=',1)[1].strip().rstrip(';'))
V=[w for w in V if w['id']>=810]
TH=PiperVoice.load('/home/claude/voices/de_DE-thorsten-high.onnx'); KE=PiperVoice.load('/home/claude/voices/de_DE-kerstin-medium.onnx')
ASR=WhisperModel('small',device='cpu',compute_type='int8')
def say(w):
    s=w['de'].split(' / ')[0]; s=re.sub(r'\((Sg|Pl)\.\)','',s)
    s=re.sub(r'^(der|die|das)/(der|die|das) ',r'\1 ',s)
    if re.match(r'^(der|die|das) ',s): s=s.split(',')[0]
    s=re.sub(r'\(([^)]*)\)(?=\w)',r'\1',s)          # (genau)so -> genauso
    s=re.sub(r'\s*\([^)]*\)','',s).replace('...','').replace('…','')
    s=re.sub(r'(?<=[a-zäöü])\.(?=[a-zäöü])','',s)   # ab.holen -> abholen
    s={'circa':'zirka'}.get(s,s)   # TTS 'circa' ni noto'g'ri o'qiydi
    return re.sub(r'\s+',' ',s).strip()
def syn(v,t,ns,ls=None):
    buf=io.BytesIO()
    with wave.open(buf,'wb') as f: v.synthesize_wav(t,f,syn_config=SynthesisConfig(length_scale=ls or (1.1 if v is TH else 1.05), noise_scale=ns))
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
CANDS=[(TH,.667,None),(KE,.667,None),(TH,.5,1.35),(KE,.5,1.3),(TH,.8,None)]
LOGF='/home/claude/work/w3_log.json'
log={int(k):v for k,v in json.load(open(LOGF)).items()} if os.path.exists(LOGF) else {}
ALL=json.loads(src[src.index('window.VOCAB'):].split('=',1)[1].strip().rstrip(';'))
SRC={}
for w0 in ALL:
    if w0['id']<810 or w0['id'] in log: SRC.setdefault(say(w0).lower(), w0['id'])
import shutil
for k,w in enumerate(V):
    if w['id'] in log: continue
    t=say(w)
    if t.lower() in SRC:   # bir xil so'z oldin yasalgan — nusxa
        shutil.copyfile(f"{ROOT}/audio/w/{SRC[t.lower()]}.mp3", f"{ROOT}/audio/w/{w['id']}.mp3"); log[w['id']]={'t':t,'h':'copy','r':1,'v':-1,'src':SRC[t.lower()]}; continue
    best=None
    for vi,(v,ns,ls) in enumerate(CANDS):
        sr,a=syn(v,t,ns,ls)
        x=to16(sr,a)
        for bs in (1,):
            segs,_=ASR.transcribe(x,language='de',beam_size=bs,without_timestamps=True)
            h=''.join(s.text for s in segs).strip(); r=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio()
            if r>=0.999: break
        if r<0.999:   # qisqa so'zlarda Whisper adashadi: so'zni ishora qilib qayta tinglaydi (baribir eshitilishi kerak)
            segs,_=ASR.transcribe(x,language='de',beam_size=5,without_timestamps=True,initial_prompt=t+'.')
            h2=''.join(s.text for s in segs).strip(); r2=difflib.SequenceMatcher(None,norm(t),norm(h2)).ratio()*0.99
            if r2>r: r,h=r2,h2+' (p)'
        if best is None or r>best[0]: best=(r,sr,a,vi,h)
        if r>=0.98: break
    r,sr,a,vi,h=best
    subprocess.run(['ffmpeg','-v','quiet','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-af','adelay=120,apad=pad_dur=0.15','-codec:a','libmp3lame','-b:a','48k',f"{ROOT}/audio/w/{w['id']}.mp3"],input=a,check=True)
    log[w['id']]={'t':t,'h':h,'r':round(r,2),'v':vi}; SRC.setdefault(t.lower(), w['id'])
    if k%25==0: print(k,t,'->',h,round(r,2),flush=True); json.dump(log,open(LOGF,'w'),ensure_ascii=False)
json.dump(log,open(LOGF,'w'),ensure_ascii=False)
print('done',flush=True)
