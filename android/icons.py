#!/usr/bin/env python3
"""Android ikonkalari: assets/icon-mask.png va icon-512.png dan. Ishlatish: python3 android/icons.py"""
import os; from PIL import Image
import numpy as np
D=os.path.dirname(os.path.abspath(__file__)); A=D+'/../assets/'; R=D+'/res/'
m=np.asarray(Image.open(A+'icon-mask.png').convert('RGB')).astype(float); bg=np.array([27.,25.,26.])
a=np.clip(((m-bg)/(255-bg)).max(2),0,1); a=np.where(a<.035,0,a)                     # qora fon → shaffof
c=np.where(a[...,None]>0,np.clip((m-(1-a[...,None])*bg)/np.maximum(a[...,None],1e-3),0,255),0)
L=Image.fromarray(np.dstack([c,a*255]).round().astype('uint8'),'RGBA')
W=Image.fromarray(np.dstack([np.full(m.shape,255.),a*255]).round().astype('uint8'),'RGBA')
L.resize((432,432),Image.LANCZOS).save(R+'drawable-xxhdpi/ic_fg.png'); W.resize((432,432),Image.LANCZOS).save(R+'drawable-xxhdpi/ic_mono.png')
s=Image.new('RGBA',(864,864),(0,0,0,0)); k=int(512*396/292); g=L.resize((k,k),Image.LANCZOS); s.alpha_composite(g,((864-k)//2,(864-k)//2)); s.save(R+'drawable-xxhdpi/splash.png')   # 288dp, logotip ~132dp
i=Image.open(A+'icon-512.png').convert('RGBA')
for n,p in (('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)): i.resize((p,p),Image.LANCZOS).save(f'{R}mipmap-{n}/ic_launcher.png')
