import cv2, numpy as np, os, sys
# 死亡搁浅打火机：黑冰壳，粗拉丝，正面是激光打出来的白标志，照元梁发的那只 Zippo 量的位置；背面只刻一条公式，竖着，跟正面最左那根线对齐。cd tools && python3 lighter_ds.py [输出目录]
#   zip-c 颜色 zip-d 斜率、粗糙度、哪块是拉丝的平面。整张是左侧、正面、右侧、背面；y=0 在顶上，盖缝在 2.18
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ds').rstrip('/')+'/'; S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W=round(P*S); H=round(SH*S); CUT=2.18; FX=LD+LW/2; BX=2*LD+LW+LW/2
Y,X=np.mgrid[0:H,0:W].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S; C=lambda *c:np.array(c,np.float32); ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,m:a*(1-m)+b*m; G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s*S); mask=lambda n:cv2.imread(f'ds/{n}.webp',-1)[...,0].astype(np.float32)/255
def put(q,x0,y0,w): # 左上角、宽，厘米
    q=cv2.resize(q,(round(w*S),round(w*q.shape[0]/q.shape[1]*S)),interpolation=cv2.INTER_AREA); o=np.zeros((H,W),np.float32); a,b=round(x0*S),round(y0*S); t=max(0,-b); q=q[t:]; b=max(0,b); n=min(q.shape[0],H-b); o[b:b+n,a:a+q.shape[1]]=q[:n]; return o
bow=lambda t:.0327*np.abs(t)**2.6 # 盖顶那道弧，跟 lighter.js 的 bow() 一样
def flat(c,hw,top,r=.10): a=np.abs(x-c)-hw+r; b=np.maximum(top-y,y-(LH-.17))+r; return r-np.hypot(np.maximum(a,0),np.maximum(b,0))-np.minimum(np.maximum(a,b),0)
FACE=ss(-.018,.018,np.maximum.reduce([flat(c,LW/2-.19,bow(x-c)+.17) for c in (FX,BX)]+[flat(c,LD/2-.19,bow(1.9)+.17) for c in (LD/2,LD+LW+LD/2)]))
logo=mask('zlogo'); PX=3.8/1001; x0=FX-(820.5-430)*PX; top=CUT-(935-585)*PX; k=put(logo,x0,top,logo.shape[1]*3.8/(1001*1.04588)); end=top+1256*3.8/(1001*1.04588); left=(460-320)*PX # 照他那张图的像素换算：标志在哪、最左那根线离边多远、线停在哪
f=ss(.25,.75,cv2.rotate(mask('formula'),cv2.ROTATE_90_CLOCKWISE)); L=2.30; k=np.maximum(k,put(f,2*LD+LW+left-.04,end-L,L*f.shape[1]/f.shape[0]))
q=ss(.2,.8,k); col=mix(C(.172,.168,.167)*np.ones((H,W,1),np.float32),C(.98,.98,.97),q[...,None]); ro=mix(mix(.15,.30,FACE),.52,q); cc=FACE*.75*(1-ss(.05,.4,k)); h=-.004*G(q,.004)
gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*S; enc=lambda v:np.sign(v)*np.abs(v)**.6*.5+.5; lim=lambda v:np.clip(v,-1.5,1.5)/1.5; to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8); wr=lambda n,a,q=92:cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
wr('zip-c',to(np.clip(col,0,1)**(1/2.2))[...,::-1]); wr('zip-d',to(np.block([[enc(lim(gx)),enc(lim(gy))],[ro.astype(np.float32),cc.astype(np.float32)]]))); print({n:os.path.getsize(O+n+'.webp')//1024 for n in ('zip-c','zip-d')},'公式从',round(end-L,2),'到',round(end,2))
