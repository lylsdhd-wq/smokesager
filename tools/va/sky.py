# 背景：元梁给的像素夜城，只当虚化的背景。招牌的光变成一团团光斑；最底下一行落在矮墙上。人和猫在左下角，虚掉以后只剩暗影
import sys, os; here=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,here+'/..'); os.chdir(here+'/..')
import cv2, numpy as np, sky as K
W,H,U,X,Y,ss,col=K.W,K.H,K.U,K.X,K.Y,K.ss,K.col
i=(cv2.imread('va/city.webp')[...,::-1].astype(np.float32)/255)**2.2; h,w=i.shape[:2]; k=w/25.; hz=900.; cx=w*.62 # 750 像素横着 25 厘米；.62：让人影落到左边去
def keep(v,lo,hi): # 图不够宽的地方翻过去接上，虚了看不出来
    p=2*(hi-lo); v=(v-lo)%p; return np.where(v>hi-lo,p-v,v)+lo
mx=keep(cx+X*k,0,w-1).astype(np.float32); my=np.clip(hz-Y*k,0,h-1).astype(np.float32); s=cv2.remap(i,mx,my,cv2.INTER_LINEAR); s=cv2.GaussianBlur(s,(0,0),1.0)
m=s.max(-1); s=s*(.55+7.5*ss(.10,.75,m)[...,None]); far=ss(4,13,np.hypot(X*.8,Y-4.5))[...,None]; o=K.lens(s,U*.34)*(1-far)+K.lens(s,U*.60)*far
sky_=ss(17,24,Y)[...,None]; o=o*(1-sky_)+cv2.GaussianBlur(o,(0,0),U*2)*sky_
o+=np.exp(-((X/9)**2+((Y-6)/6)**2))[...,None]*col(.030,.006,.050)+col(.004,.002,.009); o*=(1-.45*np.exp(-(X/4.2)**2-((Y-3.6)/4.8)**2))[...,None]
rng=np.random.default_rng(6); o+=K.sparks(rng,90,lambda r:(r.normal(0,9),abs(r.normal(6,5))),6.,[col(1,.12,.55),col(.45,.25,1),col(.2,.75,1),col(1,.25,.35)],(.18,.30,.46,.62)); K.save(sys.argv[1] if len(sys.argv)>1 else '/tmp/cave.webp',o*.62)
