import cv2, numpy as np, sys
from math import pi
# 食蛇者的打火机外壳：三层深雕的金属迷彩（镜面黑镍、拉丝钢、斜纹打底），标志立在一条条压平的暗底上。cd tools && python3 lighter_snake.py
#   磨旧的军绿皱纹漆、拉丝钢落花、磨出黄铜的黑漆都出过效果图，元梁选了这个
O=sys.argv[1] if len(sys.argv)>1 else '../assets/snake/'; A='../assets/snake/'
S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W=round(P*S); H=round(SH*S); SEAM=LH-3.52
Y,X=np.mgrid[0:H,0:W].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S; V=lambda c:np.array(c,np.float32); rng=np.random.default_rng(11)
h=np.zeros((H,W),np.float32); col=np.ones((H,W,3),np.float32); ro=np.full((H,W),.2,np.float32); cc=np.zeros((H,W),np.float32)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,m:a*(1-m)+b*m
FX=LD+LW/2; FY=LH/2; BX=2*LD+LW+LW/2
def noise(r,sy=None): # 平滑噪声，标准差 1，左右接得上
    k=max(1,int(r/6)); q=rng.normal(0,1,(H//k+2,W//k+2)).astype(np.float32); q=np.concatenate([q,q[:,:q.shape[1]//4]],1); q=cv2.GaussianBlur(q,(0,0),sigmaX=r/k,sigmaY=(sy or r)/k)[:,:W//k+2]; q=cv2.resize(q,(W,H),interpolation=cv2.INTER_CUBIC); return (q-q.mean())/q.std()
def rrect(cx,cy,w,hh,r): a=np.abs(x-cx)-w/2+r; b=np.abs(y-cy)-hh/2+r; return np.hypot(np.maximum(a,0),np.maximum(b,0))+np.minimum(np.maximum(a,b),0)-r
def put(n,cx,cy,w):
    i=cv2.imread(A+n+'.webp',-1)[...,3].astype(np.float32)/255; s=w*S/i.shape[1]; return cv2.warpAffine(i,np.array([[s,0,cx*S-i.shape[1]*s/2],[0,s,cy*S-i.shape[0]*s/2]],np.float32),(W,H),flags=cv2.INTER_AREA)
def dist(m): return cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S
def petals(ps):
    m=np.zeros((H,W),np.uint8)
    for cx,cy,r,t in ps:
        u=np.linspace(0,1,14); q=lambda a,b,c:[((1-k)**2*a[0]+2*k*(1-k)*b[0]+k*k*c[0],(1-k)**2*a[1]+2*k*(1-k)*b[1]+k*k*c[1]) for k in u]; p=np.array(q((-1,.1),(-.35,-.62),(.55,-.34))+q((.55,-.34),(.95,-.2),(1,.12))+q((1,.12),(.3,.42),(-1,.1)))*r; c,s=np.cos(t),np.sin(t); p=np.stack([p[:,0]*c-p[:,1]*s+cx,p[:,0]*s+p[:,1]*c+cy],1); cv2.fillPoly(m,[np.round(p*S*16).astype(np.int32)],255,cv2.LINE_AA,4)
    return m.astype(np.float32)/255
corner=np.min([np.abs(x-c) for c in (0,LD,LD+LW,2*LD+LW,P)],0); seam=np.abs(y-SEAM); rim=np.minimum(y,np.maximum(LH-y,0)); edge=np.minimum(np.minimum(corner*.9,seam*1.5),rim*1.1)
brush=noise(.8,70); steel=V((.86,.87,.86)); brass=V((.90,.66,.34))
def scratches(n,l0,l1,wid=1):
    m=np.zeros((H,W),np.float32)
    for i in range(n): x0,y0=rng.integers(0,W),rng.integers(0,round(LH*S)); q=rng.normal(.9,.9); l=rng.uniform(l0,l1); cv2.line(m,(int(x0),int(y0)),(int(x0+np.cos(q)*l),int(y0+np.sin(q)*l)),float(rng.uniform(.3,1)),wid,cv2.LINE_AA)
    return m
if 1:
    base=V((.30,.31,.30)); col*=base; ro[:]=.16; f=rrect(FX,FY,LW-.40,LH-.40,.40); bf=rrect(BX,FY,LW-.40,LH-.40,.40); win=ss(.004,-.004,np.minimum(f,bf))
    c1=cv2.remap(noise(58,44),X+noise(16)*11,Y+noise(16)*11,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT); c2=cv2.remap(noise(50,40),X+noise(14)*10,Y+noise(14)*10,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    l1=ss(.10,.16,c1); l2=ss(.55,.61,c2)*(1-l1); l3=(1-l1)*(1-l2); hatch=np.sin((x*.7+y)*74)*.5+.5; h=mix(h,-.040*l3-.022*l2-.006*l1+l3*hatch*.004,win)
    ca=V((.085,.098,.070))[None,None]*(.7+.5*hatch[...,None]); cb=V((.50,.50,.44))[None,None]*(1+.06*brush[...,None]); cd=V((.17,.185,.155))[None,None]*(1+.0*hatch[...,None]); cam=ca*l3[...,None]+cb*l2[...,None]+cd*l1[...,None]; col=mix(col,cam,win[...,None]); ro=mix(ro,.42*l3+(.30+.05*np.abs(brush))*l2+.10*l1,win)
    rimm=ss(.0,.006,-np.minimum(f,bf))*ss(.05,.044,-np.minimum(f,bf)); h=mix(h,.006,rimm); col=mix(col,base*1.9,rimm[...,None])
    for cx,wd in((FX,2.86),(BX,1.9)):
        g=put('logo',cx,3.95,wd); m=ss(.35,.65,g); moat=cv2.dilate(cv2.morphologyEx((g>.3).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((1,round(.42*S)),np.uint8)),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(round(.13*S),round(.11*S)))).astype(np.float32); moat=ss(.3,.7,cv2.GaussianBlur(moat,(0,0),.018*S)); h=mix(h,-.044,moat); col=mix(col,V((.030,.034,.026)),moat[...,None]); ro=mix(ro,.5,moat); h=mix(h,.008+.012*np.sin(np.clip(dist(g)/.02,0,1)*pi/2),m); col=mix(col,V((.93,.93,.90)),m[...,None]); ro=mix(ro,.12,m); t3=ss(.35,.65,put('three',cx,3.95,wd)); col=mix(col,V((.46,.52,.02)),t3[...,None])
wv=noise(.55*S/2); h+=wv*.0008
pat=np.clip((cv2.GaussianBlur(h,(0,0),.05*S)-h)*22,0,1)*(1-cc); col*=(1-.45*pat)[...,None]
h=cv2.GaussianBlur(h.astype(np.float32),(0,0),.75); gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*S; enc=lambda v:np.sign(v)*np.abs(v)**.6*.5+.5; lim=lambda v:np.clip(v,-1.5,1.5)/1.5; to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8)
c=np.clip(col,0,1)**(1/2.2); cv2.imwrite(O+'zip-c.webp',to(c[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(O+'zip-d.webp',to(np.block([[enc(lim(gx)),enc(lim(gy))],[ro,cc]])),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite('/tmp/zs.jpg',to(c[...,::-1])[:round(LH*S),round(LD*S*.0):round((2*LD+LW)*S)])
