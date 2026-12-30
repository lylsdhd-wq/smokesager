# 把 sheet.mjs 拍的拼成两张大图：烟盒展开图、打火机设计图。python3 shoot/sheet.py <主题> <输出目录>
import cv2, numpy as np, os, subprocess, sys
n,O=sys.argv[1],sys.argv[2].rstrip('/')+'/'; I=f'/tmp/sheet-{n}/'; os.makedirs(O,exist_ok=True); PX=260; k=PX/420; save=lambda f,a:cv2.imwrite(O+f,a,[cv2.IMWRITE_JPEG_QUALITY,95,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444])
subprocess.run([sys.executable,os.path.dirname(os.path.abspath(__file__))+'/flat.py',I,I+'flat.png'],check=True); save('pack.jpg',cv2.imread(I+'flat.png'))
def get(v): # 抠出来，按实际大小缩好，去掉四周空白
    a=cv2.imread(I+v+'.png',-1).astype(np.float32); al=a[...,3:]/255; p=np.dstack([a[...,:3]*al,al]); p=cv2.resize(p,(round(p.shape[1]*k),round(p.shape[0]*k)),interpolation=cv2.INTER_AREA); ys,xs=np.where(p[...,3]>.02); return p[ys.min():ys.max()+1,xs.min():xs.max()+1]
V={v:get(v) for v in ('left','front','right','back','top','bottom','open')}; wd=lambda v:V[v].shape[1]/PX; ht=lambda v:V[v].shape[0]/PX; g=.95; cm=lambda v:round(v*PX); foot=g+5.7; y2=foot+1.15; end=y2+ht('open'); C=np.full((cm(end+g),cm(10.2+5*g),3),244,np.float32)
def put(v,x,y): q=V[v]; h,w=q.shape[:2]; X,Y=cm(x),cm(y); C[Y:Y+h,X:X+w]=C[Y:Y+h,X:X+w]*(1-q[...,3:])+q[...,:3]
xf=2*g+1.3; xr=xf+3.8+g; xb=xr+1.3+g; put('left',g,foot-ht('left')); put('front',xf-(wd('front')-3.8),foot-ht('front')); put('right',xr-(wd('right')-1.3),foot-ht('right')); put('back',xb,foot-ht('back')) # 按机身对齐，合页和徽章伸出去的不算
put('open',g,y2); put('bottom',xb-(wd('bottom')-3.8),end-ht('bottom')); put('top',xb-(wd('top')-3.8),end-ht('bottom')-g-ht('top')); save('lighter.jpg',np.clip(C+.5,0,255).astype(np.uint8)); print(O+'pack.jpg',O+'lighter.jpg')
