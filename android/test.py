#!/usr/bin/env python3
"""Emulatorda sinov (GitHub Actions): ilovani o'rnatadi, sahifalarni ochadi, skrinshot oladi. Natija: out/shots/*.png, out/result.json"""
import json, os, re, subprocess, sys, threading, time, http.server, functools, urllib.request
import websocket
H = os.path.dirname(os.path.abspath(__file__)); SITE = os.path.dirname(H); OUT = H + '/out/shots'; os.makedirs(OUT, exist_ok=True)
P = 'com.dieperspektive.app'; R = {}; API = int(subprocess.run('adb shell getprop ro.build.version.sdk', shell=True, capture_output=True, text=True).stdout.strip() or 0)
def sh(c, t=60): return subprocess.run(c, shell=True, capture_output=True, text=True, errors='replace', timeout=t).stdout.strip()
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
    down = False
    def do_GET(s):
        if S.down and s.path.split('?')[0] in ('/', '/index.html', '/sw.js'): s.send_response(503); s.send_header('content-length', '4'); s.end_headers(); s.wfile.write(b'down'); return
        if s.path.startswith('/config.js'):   # kalitlarsiz: sayt "lokal rejim"da, haqiqiy bazaga tegmaydi
            b = b"window.SUPABASE_URL='';window.SUPABASE_KEY='';"; s.send_response(200); s.send_header('content-type', 'text/javascript'); s.send_header('content-length', str(len(b))); s.end_headers(); s.wfile.write(b); return
        super().do_GET()
class T(http.server.ThreadingHTTPServer): daemon_threads = True
threading.Thread(target=T(('127.0.0.1', 8080), functools.partial(S, directory=SITE)).serve_forever, daemon=True).start()
def shot(n):
  try:
    with open(f'{OUT}/{API}-{n}.png', 'wb') as f: f.write(subprocess.run('adb exec-out screencap -p', shell=True, capture_output=True, timeout=40).stdout)
  except Exception as e: print('shot', n, repr(e)[:80])
def top(): return (re.findall(r'(?:topResumedActivity|mResumedActivity)[^\n]*? ([\w.]+/[\w.$]+)', sh('adb shell dumpsys activity activities')) or [''])[0]
WS = None; N = 0
def cdp():
    global WS
    for i in range(40):
        pid = sh(f'adb shell pidof {P}')
        if pid:
            sh(f'adb forward tcp:9222 localabstract:webview_devtools_remote_{pid}')
            try:
                l = [x for x in json.load(urllib.request.urlopen('http://127.0.0.1:9222/json', timeout=5)) if x['type'] == 'page']
                if l: WS = websocket.create_connection(l[0]['webSocketDebuggerUrl'], timeout=20, suppress_origin=True); return True
            except Exception as e: R['cdp'] = str(e)
        time.sleep(1)
    return False
def ev(js, gesture=False):
    global N
    N += 1; WS.send(json.dumps({'id': N, 'method': 'Runtime.evaluate', 'params': {'expression': js, 'returnByValue': True, 'awaitPromise': True, 'userGesture': gesture}}))
    while True:
        m = json.loads(WS.recv())
        if m.get('id') == N: r = m['result']; return r['result'].get('value') if 'exceptionDetails' not in r else 'EXC ' + str(r['exceptionDetails'].get('exception', {}).get('description', r['exceptionDetails']))[:300]
def step(n, f):
    try: R[n] = f()
    except Exception as e:
        R[n] = 'XATO ' + repr(e)[:300]
        try: cdp()
        except Exception: pass
    print(n, '=>', json.dumps(R[n], ensure_ascii=False)[:700], flush=True)
def tap(sel):   # elementni haqiqiy barmoq bosishidek
    x, y, d = ev(f"(()=>{{const r=document.querySelector({json.dumps(sel)}).getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,devicePixelRatio]}})()")
    t = int((re.findall(r'type=statusBars[^\n]*?frame=\[0,0\]\[\d+,(\d+)\]', sh('adb shell dumpsys window')) or [0])[0]); sh(f'adb shell input tap {int(x*d)} {int(y*d)+t}'); return [int(x*d), int(y*d)+t]
def start(extra=''): sh(f'adb shell am force-stop {P}'); return sh(f'adb shell am start -W -n {P}/.MainActivity {extra}')
INFO = "({h:location.href,ua:navigator.userAgent,w:innerWidth,hh:innerHeight,sh:screen.height,app:typeof DPApp,v:window.DPApp&&DPApp.version(),sw:'serviceWorker' in navigator,dark:matchMedia('(prefers-color-scheme: dark)').matches,sai:getComputedStyle(document.documentElement).getPropertyValue('--sb'),len:(document.querySelector('#app')||{innerText:''}).innerText.length,ov:document.documentElement.scrollWidth-innerWidth})"
sh('adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 0; adb shell cmd uimode night yes; adb shell settings put secure show_ime_with_hard_keyboard 1'); sh('adb logcat -c')
# emulatorning dasturiy GPU'si og'ir sahifalarda qulaydi: ekran kichikroq, WebView GPU'siz chizadi
sh('adb shell wm size 720x1600; adb shell wm density 280; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put global hide_error_dialogs 1'); sh("adb shell 'echo \"_ --disable-gpu-rasterization\" > /data/local/tmp/webview-command-line'")
step('install', lambda: sh(f'adb install -r -g {H}/out/debug.apk', 200)); sh('adb reverse tcp:8080 tcp:8080')
B = '--es base http://localhost:8080/'
def first():
    r = start(B); shot('01-splash'); time.sleep(6 if API > 30 else 9); shot('02-ochildi'); return re.sub(r'\s+', ' ', r)[-160:]
step('start', first); step('cdp', cdp)
if WS:
    step('info', lambda: ev(INFO))
if WS and API >= 30:
    def reg():
        ev("location.hash='#/register'"); time.sleep(1.5); a = ev("[...document.querySelectorAll('#app input')].map(i=>i.id||i.name||i.type)")
        t = tap('#app input'); time.sleep(2); shot('03-klaviatura'); k = ev("[innerHeight,document.body.className]"); sh('adb shell input keyevent 111'); time.sleep(1)
        ev("(()=>{const I=[...document.querySelectorAll('#app input:not([type=checkbox])')],V=['sinov1','sinov123','sinov123'];I.forEach((x,i)=>{x.value=V[i]||V[1];x.dispatchEvent(new Event('input',{bubbles:true}))});(document.querySelector('#app .go')||document.querySelector('#app button[type=submit]')).click()})()", True); time.sleep(3)
        return [a, t, k, ev("location.hash")]
    step('register', reg); shot('04-kirgandan-keyin')
    def home():
        ev("try{document.querySelector('#obLater')&&document.querySelector('#obLater').click()}catch(e){}"); time.sleep(1); ev("location.hash='#/'"); time.sleep(2.5); shot('05-bosh'); return ev("[location.hash,document.body.className,innerHeight,document.querySelector('#tabs').getBoundingClientRect().bottom]")
    step('home', home)
    step('orqaga-oyna', lambda: (ev("srOpen('haus')"), time.sleep(1), shot('05b-qidiruv'), sh('adb shell input keyevent 4'), time.sleep(1), ev("[!!document.querySelector('#srch'),location.hash]"))[-1])
    def pages():
        o = []
        for i, h in enumerate(['#/learn', '#/vocab', '#/me', '#/app']): ev(f"location.hash='{h}'"); time.sleep(1.8); shot(f'06-{i}-' + h.split('/')[1]); o.append(ev("[location.hash,document.documentElement.scrollWidth-innerWidth]"))
        return o
    step('pages', pages)
    def back():
        ev("location.hash='#/'"); time.sleep(.8); ev("location.hash='#/learn'"); time.sleep(.8); ev("location.hash='#/learn/3'"); time.sleep(1.2); o = []
        for i in range(4): sh('adb shell input keyevent 4'); time.sleep(1.3); o.append([ev("location.hash"), top().split('/')[0]])
        sh(f'adb shell am start -n {P}/.MainActivity {B}'); time.sleep(1.5); o.append(['qaytdi', ev('location.hash'), top()]); return o
    step('back', back)
    def conf():
        ev("startQuiz({book:'a1.1',units:new Set([1]),lang:'uz',dir:'a',mode:'choice',n:4,cnt:10,emo:true})"); time.sleep(1.2); ev("document.querySelector('#opts button').click()"); time.sleep(.5); ev("document.querySelector('#next').click()"); time.sleep(.5)
        sh('adb shell input keyevent 4'); time.sleep(1.2); shot('07-tasdiq'); sh('adb shell input keyevent 4'); time.sleep(.8); return ev('location.hash')
    step('confirm', conf)
    def ext():
        ev("location.hash='#/'"); time.sleep(1); ev("(()=>{const a=document.createElement('a');a.href='https://t.me/diePerspektive_bot';a.target='_blank';document.body.append(a);a.click()})()", True); time.sleep(3); t = top(); shot('08-tashqi'); sh(f'adb shell am start -n {P}/.MainActivity {B}'); time.sleep(1.5); return [t, ev('location.href')]
    step('external', ext)
    def deep():
        sh(f"adb shell am start -W -a android.intent.action.VIEW -d 'dieperspektive://open?go=learn/5' {P}"); time.sleep(1.5); return ev('location.hash')
    step('deeplink', deep)
    def video():
        ev("location.hash='#/learn/1'"); time.sleep(2.5); shot('09-dars'); a = ev("(async()=>{const v=document.querySelector('#lnV');try{await v.play();await v.requestFullscreen()}catch(e){return 'EXC '+e.message}return [v.currentTime,v.duration,!!document.fullscreenElement]})()", True); time.sleep(3); shot('10-video'); sh('adb shell input keyevent 4'); time.sleep(1.5); b = ev("[!!document.fullscreenElement,location.hash,innerWidth,innerHeight]"); ev("document.querySelector('#lnV').pause()"); return [a, b]
    step('video', video)
    def files():
        ev("(()=>{const i=document.createElement('input');i.type='file';i.accept='image/*';document.body.append(i);i.click()})()", True); time.sleep(3); t = top(); shot('11-fayl'); sh('adb shell input keyevent 4'); time.sleep(1); return [t, top()]
    step('file', files)
    def light():
        ev("location.hash='#/'"); time.sleep(1); ev("BG.toggleTheme();nav();heroTheme()"); time.sleep(1.5); shot('12-kunduz'); return ev("document.documentElement.dataset.theme")
    step('light', light)
    def rot(): sh('adb shell settings put system user_rotation 1'); time.sleep(3); shot('13-yotiq'); r = ev("[innerWidth,innerHeight,location.hash]"); sh('adb shell settings put system user_rotation 0'); time.sleep(2); return r
    step('rotate', rot)
    step('bridge', lambda: ev("(()=>{DPApp.speak('Guten Tag','de-DE',.9);DPApp.copy('x');DPApp.hush();return Object.keys(Object.getPrototypeOf(DPApp)).length+' '+typeof DPApp.bars})()"))
    def share():
        a = ev("navigator.clipboard.writeText('sinov').then(()=>'nusxa ok').catch(e=>'nusxa XATO '+e.message)", True); ev("navigator.share({text:'diePerspektive',url:'https://bektrd.github.io/menschen/'})", True); time.sleep(3); t = top(); shot('13b-ulashish'); sh('adb shell input keyevent 4'); time.sleep(1); return [a, t, top()]
    step('share', share)
    step('bosh-qiymat', lambda: (ev("(()=>{for(const f of [()=>DPApp.bars(null,null,true),()=>DPApp.bars('','',true),()=>DPApp.bars('yoq','#12',true),()=>DPApp.speak(null,null,1),()=>DPApp.copy(null),()=>DPApp.speak('','',1)])try{f()}catch(e){}})()"), time.sleep(1.5), top(), ev("location.hash"))[2:])
    def restore():   # fonda tizim yopib qo'ysa, qaytganda o'sha sahifa ochilsin
        ev("location.hash='#/learn/3'"); time.sleep(1.5); sh('adb shell input keyevent 3'); time.sleep(3); p1 = sh(f'adb shell pidof {P}'); sh(f'adb shell am kill {P}'); time.sleep(2); p2 = sh(f'adb shell pidof {P}'); sh(f'adb shell am start -n {P}/.MainActivity'); time.sleep(6); cdp(); return [p1 != p2, p2, ev('location.href')]
    step('tiklash', restore)
    step('saqlanish', lambda: (start(B), time.sleep(6), cdp(), ev("[location.hash,!!document.querySelector('#umBtn')]"))[-1])
    def server():   # sayt serveri 503 bersa: o'z oynamiz, tugma bosilsa ochiladi
        sh(f'adb shell pm clear {P}'); S.down = True; start(B); time.sleep(5); shot('13c-server'); S.down = False
        x = re.findall(r'text="(?:Try again|Qayta urinish)"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', sh('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml')); b = [int(v) for v in x[0]] if x else None
        if b: sh(f'adb shell input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}')
        time.sleep(6); cdp(); return [bool(b), ev("[location.href,document.querySelector('#app').innerText.length>50]")]
    step('server-503', server)
    def mic():   # telc mock: mikrofon ruxsati (telefon oynasi chiqadi, ruxsat berilsa sayt ovoz oladi; ikkinchi safar so'ralmaydi)
        start(B); time.sleep(6); cdp(); sh(f'adb shell pm revoke {P} android.permission.RECORD_AUDIO'); time.sleep(2); start(B); time.sleep(6); cdp()
        ev("window.__m=0;navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}}).then(s=>{window.__m=s.getAudioTracks()[0].readyState;s.getTracks().forEach(t=>t.stop())}).catch(e=>{window.__m='XATO '+e.name+' '+e.message});1", True); time.sleep(3); t = top(); shot('20-mikrofon')
        x = re.findall(r'resource-id="[^"]*permission_allow_foreground_only_button"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', sh('adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb shell cat /sdcard/u.xml')) or re.findall(r'resource-id="[^"]*permission_allow_button"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', sh('adb shell cat /sdcard/u.xml')); b = [int(v) for v in x[0]] if x else None
        if b: sh(f'adb shell input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}')
        time.sleep(3); r1 = ev("window.__m"); ev("window.__m=0;navigator.mediaDevices.getUserMedia({audio:true,video:true}).then(s=>{window.__m='kamera ham berildi!'}).catch(e=>{window.__m='kamera: '+e.name});1", True); time.sleep(3); r2 = ev("window.__m")
        ev("window.__m=0;(async()=>{try{const A=await spMic();await new Promise(r=>setTimeout(r,1500));window.__m=[A.ctx.sampleRate,A.ctx.state,A.stream.getAudioTracks()[0].readyState,spMicOk()];spMicOff()}catch(e){window.__m='XATO '+e.name+' '+e.message}})();1", True); time.sleep(4); return [t, bool(b), r1, r2, ev("window.__m"), top()]
    step('mikrofon', mic)
# internet yo'q holati va haqiqiy sayt (chiqarish yig'masi)
def offline():
    sh('adb uninstall ' + P); i = sh(f'adb install -r -g {H}/out/release-test.apk', 200); sh('adb shell cmd connectivity airplane-mode enable; adb shell svc wifi disable; adb shell svc data disable'); time.sleep(3); start(); time.sleep(6); shot('14-internetsiz')
    sh('adb shell cmd connectivity airplane-mode disable; adb shell svc wifi enable; adb shell svc data enable'); time.sleep(22); shot('15-haqiqiy-sayt'); return [i[-20:], top()]
step('offline', offline)
def splash2():
    start(); shot('16-splash'); time.sleep(8); shot('17-haqiqiy'); return top()
step('real', splash2)
def signed():   # saytdagi tayyor (imzolangan) fayl: o'rnatiladi va ochiladi
    f = SITE + '/app/diePerspektive.apk'
    if not os.path.exists(f): return 'fayl hali yo\'q'
    sh('adb uninstall ' + P); i = sh(f'adb install -r {f}', 200); start(); time.sleep(9); shot('19-imzolangan'); return [i[-20:], top(), re.findall(r'versionName=\S+|versionCode=\d+', sh(f'adb shell dumpsys package {P}'))[:2]]
step('imzolangan', signed)
sh('adb shell input keyevent 3'); time.sleep(1); sh('adb shell input swipe 500 1800 500 300 200'); time.sleep(2); shot('18-ikonka')
log = sh('adb logcat -d'); R['native'] = re.findall(r'[^\n]*(?:Fatal signal|Renderer process[^\n]*crash|onRenderProcessGone)[^\n]*', log)[:4]; R['crash'] = re.findall(r'FATAL EXCEPTION[\s\S]{0,900}', log)[:3]; R['jslog'] = [x[-260:] for x in re.findall(r'chromium: \[ERROR:CONSOLE[^\n]*', log)][:12]
print('native', R['native'], 'crash', R['crash'], '\njs', R['jslog']); json.dump(R, open(H + f'/out/result-{API}.json', 'w'), ensure_ascii=False, indent=1)
sys.exit(1 if R['crash'] else 0)
