import cv2, numpy as np
from math import pi
A='../assets/'; S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W=round(P*S); H=round(SH*S)
Y,X=np.mgrid[0:H,0:W].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S
h=np.zeros((H,W),np.float32); col=np.ones((H,W,3),np.float32)*np.array([.87,.90,.94],np.float32); ro=np.full((H,W),.07,np.float32); me=np.ones((H,W),np.float32); cc=np.zeros((H,W),np.float32)
arch=cv2.imread(A+'arch.webp',-1)[...,3].astype(np.float32)/255
def put(img,cx,cy,k): # 图放到展开图上，k 厘米/像素
    s=k*S; M=np.array([[s,0,cx*S-img.shape[1]*s/2],[0,s,cy*S-img.shape[0]*s/2]],np.float32); return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_AREA if s<1 else cv2.INTER_LINEAR)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
mix=lambda a,b,m:a*(1-m)+b*m
def bevel(m,r): # 软边：离边缘 r 厘米内升到顶
    d=cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S; return np.sin(np.clip(d/r,0,1)*pi/2)
rng=np.random.default_rng(7)
def octagon(cx,cy,w,hh,c): dx=np.abs(x-cx); dy=np.abs(y-cy); return np.maximum(np.maximum(dx-w/2,dy-hh/2),(dx+dy-(w/2+hh/2-c))/2**.5) # 负＝里面
K=.00388; FX=LD+LW/2; FY=LH/2; BXc=2*LD+LW+LW/2
fill=cv2.morphologyEx(cv2.dilate((arch>.3).astype(np.uint8),np.ones((3,3),np.uint8)),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
# 拱窗里面的一整块
ff=fill.copy(); mk=np.zeros((fill.shape[0]+2,fill.shape[1]+2),np.uint8); cv2.floodFill(ff,mk,(500,700),2); win=(ff==2).astype(np.uint8); win=cv2.dilate(win,np.ones((3,3),np.uint8))
Wn=put(cv2.GaussianBlur(win.astype(np.float32),(0,0),1.2),FX,FY,K)
lines=cv2.dilate(arch,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3))); Ln=put(lines,FX,FY,K); o=octagon(FX,FY,924*K,1326*K,160*K*1.0)
def recess(mask,depth,dark=(.050,.058,.075),rough=.62): # 挖下去、熏黑、打麻点
    global h,col,ro
    g=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.1); g/=g.std(); h=h-mask*depth+mask*g*.0011; col=mix(col,np.array(dark,np.float32)*(1+.25*g[...,None]),mask[...,None]); ro=mix(ro,rough,mask)
def raise_(m,depth,r=.018,c=(.93,.955,.985),rough=.09):
    global h,col,ro,me,cc
    b=bevel(m,r); a=ss(.35,.65,m); h=np.where(a>0,mix(h,h.max()*0+(b*depth-depth)*1.0,a),h); col=mix(col,np.array(c,np.float32),a[...,None]); ro=mix(ro,rough,a); me=mix(me,1,a); cc=mix(cc,0,a)
inside=ss(.004,-.004,o); recess(inside,.050)
# 珐琅窗：放射机刻纹盖一层透明蓝
gx,gy=FX,1.62; dx=x-gx; dy=y-gy; r=np.hypot(dx,dy); th=np.arctan2(dy,dx); wA=np.sin(th*60+2.6*np.sin(r*11))*.5+.5; wB=np.sin(th*120+3.4*np.sin(r*11))*.5+.5; wave=mix(wA,wB,ss(.75,1.0,r)); wave=mix(wave,np.sin(th*180+4.2*np.sin(r*11))*.5+.5,ss(1.7,2.0,r)); g2=np.sin(r*46+1.1*np.sin(th*30))*.5+.5
gu=(wave**.8)*.0062*ss(.5,1.3,r)+g2*.0016; wm=ss(.4,.6,Wn); h=mix(h,-.030+gu,wm); t=np.clip(r/3.9,0,1)[...,None]; deep=np.array([.014,.075,.30],np.float32); ice=np.array([.26,.80,1.0],np.float32); mid=np.array([.035,.30,.85],np.float32)
en=np.where(t<.38,mix(ice,mid,ss(0,.38,t)),mix(mid,deep,ss(.38,1,t))); col=mix(col,en*(.82+.36*wave[...,None]),wm[...,None]); ro=mix(ro,.24,wm); cc=mix(cc,1,wm)
raise_(Ln,.050)
# 四角：冰裂切面
pts=[(x0+rng.uniform(-.1,.1),y0+rng.uniform(-.1,.1)) for x0 in np.arange(LD-.2,LD+LW+.4,.26) for y0 in np.arange(-.2,LH+.4,.26)]; best=np.full((H,W),9.,np.float32); idn=np.zeros((H,W),np.int32)
for i,(a,b) in enumerate(pts): d=(x-a)**2+(y-b)**2; m=d<best; best[m]=d[m]; idn[m]=i
tl=rng.uniform(-.16,.16,(len(pts),2)).astype(np.float32); px=np.array(pts,np.float32); fac=tl[idn,0]*(x-px[idn,0])+tl[idn,1]*(y-px[idn,1])
front=(x>LD)&(x<LD+LW)&(y<LH); corner=ss(.05,.075,o)*ss(.105,.125,np.minimum(np.minimum(x-LD,LD+LW-x),np.minimum(y,LH-y)))*front; h+=corner*(fac-.012); col=mix(col,np.array([.80,.85,.92],np.float32),corner[...,None]*.8); ro=mix(ro,.08,corner)
edge=cv2.GaussianBlur((np.abs(cv2.Laplacian(idn.astype(np.float32),cv2.CV_32F))>0).astype(np.float32),(0,0),1.0)*corner; col*=1-.55*np.clip(edge*1.5,0,1)[...,None]
# 侧面：一条窗格带
band=arch[482:962,100:188]; bk=.62/88; strip=np.vstack([band]*3)
for c in (LD/2,LD+LW+LD/2):
    dxs=np.abs(x-c); box=np.maximum(dxs-.40,np.abs(y-LH/2)-(LH/2-.24)); m=ss(.004,-.004,box); recess(m,.045); s=put(cv2.dilate(strip,np.ones((2,2),np.uint8)),c,LH/2,bk)*(box<-.05); fr=((box>-.045)&(box<-.018)).astype(np.float32); raise_(np.maximum(s,fr),.045,.016)
# 背面：缎面拉丝，深刻签名、标志
b=octagon(BXc,FY,924*K,1326*K,160*K); m=ss(.0,-.006,b); br=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),sigmaX=.7,sigmaY=60); br/=br.std(); h+=-m*.020+m*br*.00055; ro=mix(ro,.25,m); col=mix(col,np.array([.82,.86,.915],np.float32),m[...,None])
ring=((b<-.10)&(b>-.118)).astype(np.float32); h-=ring*.02; col=mix(col,np.array([.06,.07,.09],np.float32),cv2.GaussianBlur(ring,(0,0),.7)[...,None])
def cut(mk,depth,c,rough=.5):
    global h,col,ro
    d=bevel(mk,.03); a=ss(.35,.65,mk); h-=a*d*depth; col=mix(col,np.array(c,np.float32),a[...,None]); ro=mix(ro,rough,a)
sg=cv2.imread(A+'sign.webp',-1)[...,3].astype(np.float32)/255; ys,xs=np.where(sg>.3); sg=sg[ys.min():ys.max()+1,xs.min():xs.max()+1]; k=2.75/sg.shape[1]; cut(put(sg,BXc,2.55,k),.045,(.045,.052,.070))
lg=cv2.imread(A+'logo.webp',-1)[...,3].astype(np.float32)/255; cut(put(lg,BXc,4.62,1.35/1000),.022,(.045,.052,.070))
# 手上摸出来的细划痕，镀层也不是绝对平
sc=np.zeros((H,W),np.float32)
for i in range(520): x0,y0=rng.integers(0,W),rng.integers(0,round(LH*S)); a=rng.uniform(0,pi); l=rng.uniform(14,120); cv2.line(sc,(int(x0),int(y0)),(int(x0+np.cos(a)*l),int(y0+np.sin(a)*l)),float(rng.uniform(.15,.8)),1,cv2.LINE_AA)
sc=cv2.GaussianBlur(sc,(0,0),.6)*(1-cc); ro=ro+sc*.16; wv=cv2.GaussianBlur(rng.normal(0,1,(H//4,W//4)).astype(np.float32),(0,0),.55*S/4); wv=cv2.resize(wv/wv.std(),(W,H),interpolation=cv2.INTER_CUBIC); h+=wv*.0011
# 熏黑：凹处积灰，凸边磨亮
bl=cv2.GaussianBlur(h,(0,0),.05*S); pat=np.clip((bl-h)*26,0,1)*(1-cc); col*=(1-.55*pat)[...,None]
f=.10; bd=np.minimum(np.minimum(x-LD,LD+LW-x),1); 
h=cv2.GaussianBlur(h,(0,0),.75); gx_=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*S; gy_=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*S; lim=1.5; nx=np.clip(gx_,-lim,lim)/lim; ny=np.clip(gy_,-lim,lim)/lim
enc=lambda v:(np.sign(v)*np.abs(v)**.6*.5+.5) # 平缓处留更多级数
to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8)
c=np.clip(col,0,1)**(1/2.2); cv2.imwrite(A+'zip-c.webp',to(c[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,90]); cv2.imwrite(A+'zip-d.webp',to(np.block([[enc(nx),enc(ny)],[ro,np.maximum(cc,0)]])),[cv2.IMWRITE_WEBP_QUALITY,93])
cv2.imwrite('/tmp/zc.png',to(c[...,::-1])[:round(LH*S)])
# 王冠徽章
q=cv2.imread(A+'queen.webp',-1)[0:385,590:1185].astype(np.float32)/255; B,G,R_,AL=[q[...,i] for i in range(4)]; blue=ss(.0,.07,B-R_)*(AL>.4); lab=(blue>.5).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(lab); big=1+np.argmax(st[1:,4]); keep=np.isin(l,[i for i in range(1,n) if st[i,4]>260 or i==big]).astype(np.float32); op=cv2.morphologyEx(keep,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); op=cv2.dilate(op,np.ones((5,5),np.uint8)); l0=R_*.3+G*.59+B*.11; s0=(q[...,:3].max(2)-q[...,:3].min(2))/np.maximum(q[...,:3].max(2),.01); hair=(keep>.5)&(op<.5)&(l0>.70)&(s0<.22); hair=cv2.dilate(hair.astype(np.uint8),np.ones((7,7),np.uint8))&(op<.5); keep=keep*(1-hair); n,l,st,_=cv2.connectedComponentsWithStats((keep>.5).astype(np.uint8)); keep=np.isin(l,[i for i in range(1,n) if st[i,4]>90]).astype(np.float32); keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8)); mkc=cv2.GaussianBlur(keep,(0,0),1.0)
lum=(R_*.3+G*.59+B*.11); sat=(q[...,:3].max(2)-q[...,:3].min(2))/np.maximum(q[...,:3].max(2),.01); gem=ss(.50,.66,sat)*ss(.50,.72,B); gem=cv2.GaussianBlur(cv2.morphologyEx(gem,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),(0,0),1.2)
base=np.stack([R_,G,B],-1); grey=np.clip(cv2.GaussianBlur(lum,(0,0),.8)*.75+.50,0,1)[...,None]*np.array([.93,.97,1.03],np.float32); c2=mix(grey,np.clip(base*np.array([.7,1.05,1.15],np.float32),0,1),gem[...,None]); z=cv2.GaussianBlur(lum,(0,0),1.3)*.55+bevel(keep,7/S)*.45
ang=-15; M=cv2.getRotationMatrix2D((297,200),-ang,1.0); M[0,2]+=52; M[1,2]+=90; sz=(700,480); rot=lambda im:cv2.warpAffine(im,M,sz,flags=cv2.INTER_CUBIC)
c2=np.clip(rot(c2.astype(np.float32)),0,1); a2=np.clip(rot(mkc),0,1); z=rot(z.astype(np.float32)); g3=np.clip(rot(gem),0,1); zx=cv2.Sobel(z,cv2.CV_32F,1,0,ksize=3)/8*9; zy=cv2.Sobel(z,cv2.CV_32F,0,1,ksize=3)/8*9; ys,xs=np.where(a2>.4); s=np.s_[max(0,ys.min()-6):ys.max()+7,max(0,xs.min()-6):xs.max()+7]; a2[s][100:180,128:208]=0; print('crown',a2[s].shape)
cv2.imwrite(A+'crown-c.webp',np.dstack([to(c2[...,::-1]),to(ss(.3,.7,a2))])[s],[cv2.IMWRITE_WEBP_QUALITY,92]); cv2.imwrite(A+'crown-d.webp',to(np.block([[enc(np.clip(zx,-1.5,1.5)/1.5)[s],enc(np.clip(zy,-1.5,1.5)/1.5)[s]],[mix(.13,.04,g3)[s],g3[s]]])),[cv2.IMWRITE_WEBP_QUALITY,93])
v=np.full(a2.shape+(3,),40,np.float32); v=mix(v,c2[...,::-1]*255,a2[...,None]); cv2.imwrite('/tmp/crown.png',v[s])
