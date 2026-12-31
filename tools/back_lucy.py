# Lucy 烟嘴上那张背影：元梁给的两张拼的。back-full 是全图（有月亮，640 见方，有颗粒）打底，back-near 是清楚的近景，按量出来的位置盖在她和城市那一块 → lucy/back.webp。cd tools && python3 back_lucy.py
import cv2, numpy as np
f=cv2.imread('lucy/back-full.webp'); h=cv2.imread('lucy/back-near.webp').astype('f4')/255
Z=4; K,X,Y=.2855,246,332
d=cv2.fastNlMeansDenoisingColored(f,None,9,12,5,15); u=cv2.resize(d,None,fx=Z,fy=Z,interpolation=cv2.INTER_CUBIC); u=cv2.bilateralFilter(u,9,26,5).astype('f4')/255; u=np.clip(u+(u-cv2.GaussianBlur(u,(0,0),3.2))*.9,0,1)
s=cv2.resize(h,None,fx=K*Z,fy=K*Z,interpolation=cv2.INTER_CUBIC).clip(0,1); H,W=s.shape[:2]; y0,x0=Y*Z,X*Z; H=min(H,u.shape[0]-y0); s=s[:H]
o=u[y0:y0+H,x0:x0+W]; print('平均色 清',s.mean((0,1)),'全',o.mean((0,1)))
yy,xx=np.mgrid[:H,:W]; e=lambda v,w:np.clip(v/w,0,1); m=e(xx,40)*e(W-1-xx,40)*e(yy,60); m=(m*m*(3-2*m))[...,None]
g=(o.mean((0,1))/s.mean((0,1))).clip(.7,1.05); u[y0:y0+H,x0:x0+W]=o*(1-m)+s*(g*.5+.5)*m
cv2.imwrite('lucy/back.webp',(u[62*Z:622*Z,224*Z:443*Z]*255+.5).clip(0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,95]) # 取这一截：宽是半圈，高是滤嘴的黑到分界线
