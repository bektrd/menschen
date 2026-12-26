"""Saytdagi fotosuratlar (Unsplash litsenziyasi: bepul, mualliflik shart emas).
photos.py: kalit -> (unsplash id, fokus x, fokus y, katta banner, muallif). Ishlatish: tools/ui papkasida python3 build_photos.py [kalitlar]
Qo'yadi: assets/ph/<kalit>.webp (660x440, kartochka) va <kalit>-l.webp (1260x600, banner)."""
import subprocess, os, sys, concurrent.futures as cf
from PIL import Image, ImageEnhance
from photos import P
OUT='../../assets/ph'; os.makedirs('src',exist_ok=True); only=set(sys.argv[1:])
def get(k):
    i=P[k][0]; p=f'src/{i}.jpg'
    if not os.path.exists(p) or os.path.getsize(p)<20000:
        subprocess.run(['curl','-sS','-f','--max-time','90','-o',p,f'https://images.unsplash.com/photo-{i}?fm=jpg&q=85&w=2000&fit=max'],stderr=subprocess.DEVNULL)
    return k,os.path.exists(p)
ks=[k for k in P if not only or k in only]
with cf.ThreadPoolExecutor(5) as ex: ok=dict(ex.map(get,ks))
print('missing',[k for k in ks if not ok[k]])
def crop(im,ar,fx,fy):
    W,H=im.size
    if W/H>ar: w=H*ar; h=H
    else: w=W; h=W/ar
    x=min(max(fx*W-w/2,0),W-w); y=min(max(fy*H-h/2,0),H-h)
    return im.crop((int(x),int(y),int(x+w),int(y+h)))
tot=0
for k in ks:
    i,fx,fy,big,_=P[k]; im=Image.open(f'src/{i}.jpg').convert('RGB')
    a=crop(im,3/2,fx,fy).resize((660,440),Image.LANCZOS); a.save(f'{OUT}/{k}.webp',quality=62,method=6)
    if big: crop(im,2.1,fx,fy).resize((1260,600),Image.LANCZOS).save(f'{OUT}/{k}-l.webp',quality=60,method=6)
for f in os.listdir(OUT): tot+=os.path.getsize(OUT+'/'+f)
print('total KB',tot//1024,'files',len(os.listdir(OUT)))
