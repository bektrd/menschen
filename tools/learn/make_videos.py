# «0 dan o'rganish» video darslari: video/l<u>-<til>.mp4 + .vtt
#   python3 tools/learn/make_videos.py [--ref ovoz.wav] [--only 1,2] [--langs uz,ru,en] [--draft]
# Hikoya ovozi: --ref bo'lsa — Chatterbox (shu ovozni klonlaydi; uz — o'zbekcha fine-tune, ru/en — multilingual),
#               --draft bo'lsa — tez qoralama ovoz (Piper ru/en, MMS uz) — faqat ko'rinishni tekshirish uchun.
# Nemischa misollar — audio/l/g<u>-<k>-<j>.mp3 (build_audio.py, Whisper bilan tekshirilgan), {so'z} — de_tts.py.
import sys, os, re, json, html as H, subprocess, hashlib, argparse
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); sys.path.insert(0, HERE); sys.path.insert(1, '/home/claude/work/vid')
from script import LESSONS
SR = 24000; CACHE = '/home/claude/work/vid/narr'; os.makedirs(CACHE, exist_ok=True)
ap = argparse.ArgumentParser(); ap.add_argument('--ref'); ap.add_argument('--only'); ap.add_argument('--langs', default='uz,ru,en'); ap.add_argument('--draft', action='store_true'); ap.add_argument('--narr-only', action='store_true')
A = ap.parse_args()
G = json.loads(subprocess.run(['node', '-e', "global.window=global; require('./grammar.js'); console.log(JSON.stringify(window.GRAMMAR['a1.1']))"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
GM = {l['u']: l for l in G}
src = open(ROOT + '/app.js', encoding='utf-8').read(); i = src.index('const TT = {'); TT = {}
for lang in ('uz', 'ru', 'en'):
    m = re.search(lang + r': (\{[^}]*\})', src[i:i + 4000]); TT[lang] = {int(k): v for k, v in re.findall(r'(\d+):"([^"]*)"', m.group(1))}
LI = {'uz': 0, 'ru': 1, 'en': 2}
EMO = {1: '👋', 2: '💼', 3: '👨‍👩‍👧', 4: '🛋️', 5: '🎨', 6: '💻', 7: '⚽', 8: '🕗', 9: '🍽️', 10: '🚆', 11: '🧹', 12: '🎉'}
CHIP = {'uz': '{}-dars', 'ru': 'Урок {}', 'en': 'Lesson {}'}
K = {'uz': 'Nemis tili · 0 dan', 'ru': 'Немецкий с нуля', 'en': 'German from zero'}
RULE = {'uz': '{}-qoida', 'ru': 'Правило {}', 'en': 'Rule {}'}
ENDK = {'uz': 'Mashq qiling', 'ru': 'Практика', 'en': 'Practice'}
# hikoyadagi nemischa so'zlarni o'qish uchun (ko'rsatish o'zgarmaydi)
SAY = {'uz': {'die': 'di', 'sie': 'zi', 'ein': 'ayn', 'eine': 'ayne', 'einen': 'aynen', 'kein': 'kayn', 'keine': 'kayne', 'von': 'fon', 'sein': 'zayn', 'Sein': 'Zayn'},
       'ru': {'der': 'дер', 'das': 'дас', 'die': 'ди', 'ein': 'айн', 'eine': 'айне', 'einen': 'айнен', 'kein': 'кайн', 'keine': 'кайне', 'den': 'ден', 'er': 'эр', 'es': 'эс', 'sie': 'зи', 'am': 'ам', 'um': 'ум', 'im': 'им',
              'von': 'фон', 'bis': 'бис', 'ab': 'аб', 'innen': 'иннен', 'sein': 'зайн', 'be': 'бэ', 'ver': 'фер', 'W': 'вэ', 'ge': 'гэ', 't': 'тэ', 'en': 'эн', 'i': 'и', 'ie': 'и', 'Kein': 'Кайн'},
       'en': {'die': 'dee', 'eine': 'eye-nuh', 'keine': 'kye-nuh', 'einen': 'eye-nen', 'sie': 'zee', 'es': 'ess', 'er': 'air', 'sein': 'zine', 'von': 'fon', 'innen': 'in-nen', 'der': 'dare'}}
def esc(s): return H.escape(s, quote=False)
def parse(lang, text):
    """hikoya -> (ko'rinadigan matn, [(ovoz, matn)]) ; {X} — nemis ovozi, [[A|B]] — A ko'rinadi, B o'qiladi"""
    disp = re.sub(r'\{([^}]*)\}', r'\1', re.sub(r'\[\[([^|\]]*)\|[^\]]*\]\]', r'\1', text))
    segs = []
    for k, part in enumerate(re.split(r'\{([^}]*)\}', text)):
        if k % 2: segs.append(('de', part)); continue
        if not re.search(r'\w', part): continue   # faqat tinish belgisi qolgan bo'lak («.») o'qilmaydi
        part = re.sub(r'\[\[[^|\]]*\|([^\]]*)\]\]', r'\1', part)
        mp = SAY.get(lang, {})
        part = re.sub(r"(?<![\w'’-])([A-Za-z]+)(?![\w'’-])", lambda m: mp.get(m.group(1), m.group(1)), part)
        segs.append((lang, part.strip()))
    return disp, segs
# --- ovoz ---
def read(p):
    raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', p, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768
def trim(a, thr=0.012):
    nz = np.where(np.abs(a) > thr)[0]
    return a[max(0, nz[0] - int(.03 * SR)): nz[-1] + int(.08 * SR)] if len(nz) else a
ENG = {}
def _patch_asa():
    # Chatterbox: juda qisqa matnda alignment analizatori IndexError beradi — xatoni yutamiz, uzunlikni o'zimiz tekshiramiz
    from chatterbox.models.t3.inference import alignment_stream_analyzer as asa
    if getattr(asa.AlignmentStreamAnalyzer, '_safe', False): return
    orig = asa.AlignmentStreamAnalyzer.step
    def step(self, logits, *a, **k):
        try: return orig(self, logits, *a, **k)
        except IndexError: return logits
    asa.AlignmentStreamAnalyzer.step = step; asa.AlignmentStreamAnalyzer._safe = True
def clone_engine(lang):
    _patch_asa()
    import torch; torch.set_num_threads(2)
    key = 'uz' if lang == 'uz' else 'mtl'
    if key not in ENG:
        ENG.clear()   # xotira: bir vaqtda bitta model
        if key == 'uz': import cbuz; ENG[key] = cbuz.load()
        else:
            from chatterbox.mtl_tts import ChatterboxMultilingualTTS; ENG[key] = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    t3 = ENG[key].t3
    if not getattr(t3, '_capped', False):   # max_new_tokens 1000 qattiq yozilgan: matn uzunligiga qarab cheklaymiz (adashib uzun gapirsa vaqt ketmasin)
        inf = t3.inference
        def capped(*a, **k): k['max_new_tokens'] = min(k.get('max_new_tokens', 1000), CAP[0]); return inf(*a, **k)
        t3.inference = capped; t3._capped = True
    return ENG[key]
CAP = [1000]
REFH = (hashlib.md5(open(A.ref, 'rb').read()).hexdigest()[:8] + 'v2') if A.ref else 'draft'
UZ_PROSODY = '/home/claude/work/vid/ref/uz_train.wav'   # o'zbekcha modelning o'z namunasi (Abduqayum repo, reference_voice.wav)
def narr(lang, text):
    print('  >', lang, text[:60], flush=True)
    h = hashlib.md5(f'{REFH}|{lang}|{text}'.encode()).hexdigest()[:16]; p = f'{CACHE}/{h}.wav'
    if not os.path.exists(p):
        if A.draft:
            sys.path.insert(0, '/home/claude/work/vid'); import tts as T0
            a = T0.seg(lang, text); w = f'{p}.tmp.wav'; import wave
            with wave.open(w, 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(T0.SR); f.writeframes((a * 32767).astype(np.int16).tobytes())
            subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', w, '-ar', str(SR), p], check=True); os.remove(w)
        else:
            import soundfile as sf, torch, random
            m = clone_engine(lang); random.seed(7); np.random.seed(7); torch.manual_seed(7)
            CAP[0] = int((3 + len(text) * 0.12) * 25 * 1.25)   # ~25 token = 1 soniya
            with torch.no_grad():
                if lang == 'uz':
                    # O'zbekcha: talaffuz va ohang — o'zbekcha model o'qituvchisining namunasidan (T3), tembr — Bekzodning ovozidan (s3gen).
                    # Faqat Bekzodning (inglizcha) yozuvi bilan o'zbekcha inglizcha aksentli chiqardi (2026-12-24, Bekzodning izohi).
                    if 'uzc' not in ENG:
                        from chatterbox.tts import Conditionals
                        m.prepare_conditionals(UZ_PROSODY, exaggeration=0.5); t3 = m.conds.t3
                        m.prepare_conditionals(A.ref, exaggeration=0.5); ENG['uzc'] = Conditionals(t3, m.conds.gen)
                    m.conds = ENG['uzc']
                    wav = m.generate(text, repetition_penalty=2.0, temperature=0.75, exaggeration=0.5, cfg_weight=0.5)
                    af = 'highpass=f=60,loudnorm=I=-16:TP=-1.5:LRA=9'
                else:
                    wav = m.generate(text, language_id=lang, audio_prompt_path=A.ref, temperature=0.7, exaggeration=0.45, cfg_weight=0.5)
                    af = 'highpass=f=70,lowpass=f=11000,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=7'
            lim = 2.5 + len(text) * 0.11
            for tr in range(3):
                if wav.shape[-1] / m.sr <= lim: break
                print('  qayta (uzun chiqdi):', lang, text[:40], round(wav.shape[-1] / m.sr, 1), flush=True); torch.manual_seed(100 + tr)
                with torch.no_grad():
                    wav = m.generate(text, repetition_penalty=2.0, temperature=0.75, exaggeration=0.5, cfg_weight=0.5) if lang == 'uz' else \
                          m.generate(text, language_id=lang, audio_prompt_path=A.ref, temperature=0.7, exaggeration=0.45, cfg_weight=0.5)
            sf.write(p + '.raw.wav', wav.squeeze().numpy(), m.sr)
            subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', p + '.raw.wav', '-af', af, '-ar', str(SR), '-ac', '1', p], check=True)
            os.remove(p + '.raw.wav')
    return trim(read(p))
import de_tts
def de_word(text):
    p = de_tts.word(text); return trim(read(p))
# --- sahnalar ---
def tbl_html(t):
    rows = len(t['r']); cols = len(t['h']); fs = (36 if rows <= 4 else 32 if rows <= 5 else 28 if rows <= 6 else 24) - (4 if cols >= 5 else 0)
    cell = lambda c: re.sub(r'<b>(.*?)</b>', r'<b>\1</b>', c)
    return f'<table class="tbl" style="font-size:{fs}px"><tr>{"".join(f"<th>{c}</th>" for c in t["h"])}</tr>' + ''.join('<tr>' + ''.join(f'<td class="{"c0" if j == 0 else "de"}">{cell(c)}</td>' for j, c in enumerate(r)) + '</tr>' for r in t['r']) + '</table>'
def lesson_scenes(u, lang):
    g = GM[u]; li = LI[lang]; out = []; chip = CHIP[lang].format(u)
    for sc in LESSONS[u]:
        kind = sc[0]
        if kind == 'title':
            d, segs = parse(lang, sc[1][lang])
            out.append(dict(segs=segs, sub=d, chip=chip, html=f'<div class="emo">{EMO[u]}</div><div class="k">{K[lang]}</div><h1>{esc(TT[lang][u])}</h1><div class="sub"><span style="font-family:S">{esc(g["name"])}</span></div>'))
        elif kind == 'point':
            k = sc[1]; p = g['points'][k]; d, segs = parse(lang, sc[2][lang])
            out.append(dict(segs=segs, sub=d, chip=chip, html=f'<div class="k">{RULE[lang].format(k + 1)}</div><div class="rule">{p["t"][lang]}</div>'))
        elif kind == 'table':
            k = sc[1]; p = g['points'][k]; d, segs = parse(lang, sc[2][lang])
            out.append(dict(segs=segs, sub=d, chip=chip, html=f'<div class="k">{p["t"][lang]}</div>' + (tbl_html(p['tbl']) if p.get('tbl') else '')))
        elif kind == 'ex':
            k, j = sc[1], sc[2]; e = g['points'][k]['ex'][j]; tr = e[1 + li]
            parts = [x.strip() for x in e[0].split(' – ')]
            big = ''.join(f'<div class="exl">{"<i>" + "AB"[n % 2] + "</i>" if len(parts) > 1 else ""}<span>{esc(x)}</span></div>' for n, x in enumerate(parts))
            out.append(dict(segs=[('defile', f'{ROOT}/audio/l/g{u}-{k}-{j}.mp3')], sub=f'<span class="de">{esc(e[0])}</span> — {esc(tr)}', chip=chip,
                            html=f'<div class="exw">{big}</div><div class="tr">{esc(tr)}</div>'))
        elif kind == 'note':
            d, segs = parse(lang, sc[1][lang]); out.append(dict(segs=segs, sub=d, chip=chip, html=f'<div class="emo" style="font-size:64px">💡</div><div class="note big">{sc[2][lang]}</div>'))
        elif kind == 'end':
            d, segs = parse(lang, sc[1][lang])
            out.append(dict(segs=segs, sub=d, chip=chip, html=f'<div class="emo">🎯</div><div class="k">{ENDK[lang]}</div><div class="rule" style="font-size:40px">{esc(d)}</div><div class="chips"><span>📖 Wortschatz</span><span>💬 Sätze</span><span>✍️ Grammatik</span></div>'))
    return out
def scene_audio(sc):
    parts = []
    for v, x in sc['segs']:
        if v == 'defile': parts.append(trim(read(x)))
        elif v == 'de': parts.append(de_word(x))
        else: parts.append(narr(v, x))
        parts.append(np.zeros(int(.12 * SR), np.float32))
    return np.concatenate(parts[:-1]) if parts else np.zeros(int(.5 * SR), np.float32)
def vtt_time(t): return f'{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{t % 60:06.3f}'
def build(u, lang):
    scs = lesson_scenes(u, lang)
    auds = [scene_audio(s) for s in scs]
    if A.narr_only: return
    from playwright.sync_api import sync_playwright
    tmp = f'/home/claude/work/vid/fr/l{u}-{lang}'; os.makedirs(tmp, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 720})
        pg.goto('file:///home/claude/work/vid/slide.html'); pg.wait_for_timeout(200)
        for n, s in enumerate(scs):
            pg.evaluate('s => show(s)', {'chip': s['chip'], 'html': s['html'], 'sub': ''}); pg.wait_for_timeout(60); pg.screenshot(path=f'{tmp}/{n:03d}.png')
        b.close()
    lead, gap, tail = 0.5, 0.55, 1.2
    pcm = [np.zeros(int(lead * SR), np.float32)]; t = lead; times = []; lst = []
    for n, a in enumerate(auds):
        g2 = gap + (0.25 if scs[n]['segs'][0][0] == 'defile' else 0)
        st = t; pcm.append(a); t += len(a) / SR; times.append((st, t)); pcm.append(np.zeros(int(g2 * SR), np.float32)); t += g2
    pcm.append(np.zeros(int(tail * SR), np.float32)); total = t + tail
    starts = [0] + [times[n][0] - 0.2 for n in range(1, len(scs))]
    for n in range(len(scs)): lst.append(f"file '{tmp}/{n:03d}.png'\nduration {(starts[n + 1] if n + 1 < len(scs) else total) - starts[n]:.3f}")
    lst.append(f"file '{tmp}/{len(scs) - 1:03d}.png'"); open(tmp + '/list.txt', 'w').write('\n'.join(lst))
    wav = tmp + '/a.wav'; import soundfile as sf; sf.write(wav, np.concatenate(pcm), SR)
    os.makedirs(ROOT + '/video', exist_ok=True); out = f'{ROOT}/video/l{u}-{lang}.mp4'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', tmp + '/list.txt', '-i', wav, '-vf', 'fps=25,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-tune', 'stillimage', '-crf', '30',
                    '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-shortest', '-movflags', '+faststart', out], check=True)
    # poster: birinchi kadr (iPhone'da video ochilguncha qora ko'rinmasin)
    from PIL import Image; Image.open(f'{tmp}/000.png').convert('RGB').resize((960, 540), Image.LANCZOS).save(out[:-4] + '.webp', quality=74, method=6)
    cues = ['WEBVTT', '']
    for s, (a, z) in zip(scs, times): cues += [f'{vtt_time(a)} --> {vtt_time(z + 0.3)}', H.unescape(re.sub('<[^>]+>', '', s['sub'])), '']
    open(out[:-4] + '.vtt', 'w').write('\n'.join(cues))
    print(f'L{u} {lang}: {total:.1f} s, {os.path.getsize(out) // 1024} KB', flush=True)
us = [int(x) for x in A.only.split(',')] if A.only else sorted(LESSONS)
for lang in A.langs.split(','):   # til bo'yicha — model bir marta yuklanadi
    for u in us: build(u, lang)
