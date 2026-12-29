# 龙如打火机：实心银。正面是高浮雕的龙，背面别一枚小代纹。先跑 carve_ryu.py 把龙雕好，这里拼到外壳上。cd tools && python3 lighter_ryu.py
#   zip-c 颜色（银、氧化发黑、影子） zip-d 斜率、粗糙度、哪块是平面 zip-h 高低（0–255 = 0–TALL 厘米），lighter.js 照它把网格真的顶起来 pin-* 小代纹
#   DW 是龙有多宽。元梁嫌浮得太厚过一次，THICK 是大起伏留几成；粗拉丝不在贴图里，是 lighter.js 的 silver() 现算的
import cv2, numpy as np, sys
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ryu').rstrip('/')+'/'; A='ryu/'; DW=float(sys.argv[2]) if len(sys.argv)>2 else 3.26; S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W=round(P*S); H=round(SH*S); TALL=.16; THICK,FINE=.52,.80 # 大起伏压薄，鳞片、线条少压一点
Y,X=np.mgrid[0:H,0:W].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S; C=lambda *c:np.array(c,np.float32); rng=np.random.default_rng(11)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,m:a*(1-m)+b*m; G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s*S)
FX=LD+LW/2; FY=LH/2; BX=2*LD+LW+LW/2
def put(img,cx,cy,w,k=1.):
    s=w*S/img.shape[1]; j=cv2.resize(cv2.GaussianBlur(img,(0,0),max(.01,.42/s*k)) if s<.95 else img,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC); o=np.zeros((H,W)+j.shape[2:],np.float32); x0=round(cx*S-j.shape[1]/2); y0=round(cy*S-j.shape[0]/2); a,b=max(0,-y0),min(j.shape[0],H-y0); xs=(np.arange(j.shape[1])+x0)%W; o[y0+a:y0+b,xs]=j[a:b]; return o
dt=lambda m:cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S; dome=lambda d,r:np.sin(np.clip(d/r,0,1)*np.pi/2)
z=np.load('/tmp/dragon.npz'); q=DW/2.92; h=put(z['base']*THICK+(z['h']-z['base'])*FINE,FX+.02,FY,DW,.7).clip(0)*q; body=put(z['body'],FX+.02,FY,DW); line=put(z['line'],FX+.02,FY,DW,.6); pit=put(z['pit'],FX+.02,FY,DW)
# 背面别一枚小代纹，单独一小块（pin-*），整枚在盖缝下面，西装左领的位置。这里只留它落在壳子上的影子
PX,PY,PR=BX+.92,3.20,.50; coin=np.zeros((H,W),np.float32)
# 光挡住多少：每个方向往外看，被高的地方遮掉多少天
def sky(h,reach=.34,n=16,st=13):
    o=np.zeros_like(h); d=np.geomspace(1.2/S,reach,st)
    for k in range(n):
        a=2*np.pi*k/n; t=np.zeros_like(h)
        for e in d: M=np.float32([[1,0,np.cos(a)*e*S],[0,1,np.sin(a)*e*S]]); t=np.maximum(t,(cv2.warpAffine(h,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)-h)/e)
        o+=1-t/np.sqrt(1+t*t)
    return o/n
ao=sky(h.astype(np.float32)); M=np.float32([[1,0,.018*S],[0,1,.034*S]]); hs=cv2.warpAffine(h.astype(np.float32),M,(W,H)); cast=np.clip(G(ss(.0,.04,hs-h-.008),.018),0,1) # 右下方一点落影
# 缝里最黑，大块凹下去的地方是灰银
on=np.clip(body+coin,0,1); cav=np.clip((G(h,.012)-h)/.0050,0,1)*on; pit=np.maximum(pit,.75*ss(.005,.016,G(dt(line),.002))); ox=np.clip((line*.93-pit*.36)*body+cav*.24,0,.96); hi=np.clip((h-G(h,.020))/.007,0,1)*on
SIL=C(.94,.935,.92); DARK=C(.052,.051,.052); ground=1-on; col=mix(SIL[None,None]*np.ones((H,W,1),np.float32),DARK,ox[...,None]); col*=(mix(1.,ao,.92)**1.25)[...,None]; col*=(1-.42*cast*ground)[...,None]; r=np.hypot(x-PX,y-PY-.022); col*=(1-.62*np.exp(-np.clip(r-PR+.02,0,9)/.045))[...,None]; col=np.clip(col*(1+.12*hi)[...,None],0,.97)
IN=.30; sq=lambda cx,hw:np.minimum(hw-np.abs(x-cx),np.minimum(y-.235,LH-.185-y)); pn=np.maximum.reduce([sq(c,w/2-IN) for c,w in ((FX,LW),(BX,LW),(LD/2,LD),(LD+LW+LD/2,LD))]); face=ss(-.004,.004,pn) # 平面：四周留一圈抛光的窄边，中间那块做工艺
ro=mix(.13,.30,face*ground); ro=mix(ro,.20,on); ro=mix(ro,.42,np.clip(ox*1.1,0,1)); cc=face*ground
gx=cv2.Sobel(h.astype(np.float32),cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(h.astype(np.float32),cv2.CV_32F,0,1,ksize=3)/8*S; enc=lambda v:np.sign(v)*np.abs(v)**.6*.5+.5; lim=lambda v:np.clip(v,-1.5,1.5)/1.5; to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8)
c=np.clip(col,0,1)**(1/2.2); cv2.imwrite(O+'zip-c.webp',to(c[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,92]); cv2.imwrite(O+'zip-d.webp',to(np.block([[enc(lim(gx)),enc(lim(gy))],[ro.astype(np.float32),cc]])),[cv2.IMWRITE_WEBP_QUALITY,92])
hh=cv2.resize(h.astype(np.float32),(W//2,H//2),interpolation=cv2.INTER_AREA); cv2.imwrite(O+'zip-h.webp',to(hh/TALL),[cv2.IMWRITE_WEBP_QUALITY,101]); import os; print({n:os.path.getsize(O+n+'.webp')//1024 for n in ('zip-c','zip-d','zip-h')},'最高',round(float(h.max()),3))
# 小代纹：照他那枚银徽章。外圈、鳞片、字是高起来的平板，边上倒角；底子是一粒粒的亮银，缝里发暗
N=512; K=N/(2*PR); yy,xx=np.mgrid[0:N,0:N].astype(np.float32); m=cv2.resize(cv2.GaussianBlur(cv2.imread(A+'mon.webp',-1)[...,3].astype(np.float32)/255,(0,0),.9),(N,N),interpolation=cv2.INTER_AREA); m=np.clip(cv2.GaussianBlur(cv2.dilate(m,np.ones((2,2))),(0,0),.7),0,1); r=np.hypot(xx-N/2+.5,yy-N/2+.5)/K; D_=lambda q:cv2.distanceTransform((q>.5).astype(np.uint8),cv2.DIST_L2,5)/K; g_=lambda a,q:cv2.GaussianBlur(a.astype(np.float32),(0,0),q)
pts=[]; g=.030
for j in range(int(2*PR/(g*.86))+3):
    for i in range(int(2*PR/g)+3): pts.append((-g+i*g+(j%2)*g/2+rng.normal(0,.004),-g+j*g*.86+rng.normal(0,.004)))
q=np.clip((np.array(pts,np.float32)*K).astype(int),0,N-1); sd=np.ones((N,N),np.uint8)*255; sd[q[:,1],q[:,0]]=0; ham=np.sqrt(np.clip(1-(cv2.distanceTransform(sd,cv2.DIST_L2,5)/K/.021)**2,0,1)); pl=ss(.42,.58,m); d=D_(m); h2=g_(pl*(.018+.012*dome(d,.022))+(1-pl)*.006*ham,.8)
gx2=cv2.Sobel(h2,cv2.CV_32F,1,0,ksize=3)/8*K; gy2=cv2.Sobel(h2,cv2.CV_32F,0,1,ksize=3)/8*K; near=np.clip(1-D_(1-m)/.016,0,1)*(1-pl); ox=np.clip((1-pl)*(.62-.42*ham)+near*.75,0,.95); c2=mix(SIL[None,None]*np.ones((N,N,1),np.float32),DARK,ox[...,None]); r2=np.where(pl>.5,.24,.40).astype(np.float32); c2=np.clip(c2,0,1)**(1/2.2)
cv2.imwrite(O+'pin-c.webp',to(c2[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,92]); cv2.imwrite(O+'pin-d.webp',to(np.block([[enc(lim(gx2)),enc(lim(gy2))],[g_(r2,1),np.zeros((N,N),np.float32)]])),[cv2.IMWRITE_WEBP_QUALITY,92])
