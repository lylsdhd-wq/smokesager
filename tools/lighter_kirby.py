import cv2, numpy as np, sys, json
from math import pi
# 卡比的打火机外壳：玫瑰金框、放射机刻纹盖粉色珐琅、珠光云朵用金丝掐边、小金星。大金星是立体模型（lighter.js），背面刻标志
O=sys.argv[1] if len(sys.argv)>1 else '../assets/kirby/'; LOGO='../assets/kirby/logo.webp'
C=dict(metal=(.97,.68,.58),mid=(1.,.66,.76),edge=(.94,.33,.50),cloud=(1.,.90,.93),fill=(.93,.20,.42)); C.update(json.loads(sys.argv[2]) if len(sys.argv)>2 else {})
S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W=round(P*S); H=round(SH*S)
Y,X=np.mgrid[0:H,0:W].astype(np.float32); x=(X+.5)/S; y=(Y+.5)/S; V=lambda c:np.array(c,np.float32)
h=np.zeros((H,W),np.float32); col=np.ones((H,W,3),np.float32)*V(C['metal']); ro=np.full((H,W),.07,np.float32); cc=np.zeros((H,W),np.float32); rng=np.random.default_rng(7)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,m:a*(1-m)+b*m
FX=LD+LW/2; FY=LH/2; BX=2*LD+LW+LW/2; GX,GY=FX,1.18
def rrect(cx,cy,w,hh,r): a=np.abs(x-cx)-w/2+r; b=np.abs(y-cy)-hh/2+r; return np.hypot(np.maximum(a,0),np.maximum(b,0))+np.minimum(np.maximum(a,b),0)-r # 负＝里面
def starpts(cx,cy,r,turn=0):
    v=[(np.cos(i*pi/5-pi/2+turn)*r*(.545 if i%2 else 1.14),np.sin(i*pi/5-pi/2+turn)*r*(.545 if i%2 else 1.14)) for i in range(10)]; out=[]
    for i,p in enumerate(v):
        a,b=v[i-1],v[(i+1)%10]; k=.22 if i%2 else .40; s=[p[j]+(a[j]-p[j])*k for j in (0,1)]; e=[p[j]+(b[j]-p[j])*k for j in (0,1)]
        for t in np.linspace(0,1,9): u=1-t; out.append([u*u*s[j]+2*u*t*p[j]+t*t*e[j]+(cx,cy)[j] for j in (0,1)])
    return out
def fillp(ps): m=np.zeros((H,W),np.uint8); [cv2.fillPoly(m,[np.round(np.array(p)*S*16).astype(np.int32)],255,cv2.LINE_AA,4) for p in ps]; return m.astype(np.float32)/255
def dist(m): return cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)/S
def raised(m,depth,r,rough=.06): # 立起来的金属
    global h,col,ro,cc
    a=ss(.35,.65,m); b=np.sin(np.clip(dist(m)/r,0,1)*pi/2); h=np.where(a>0,mix(h,-.030+b*depth,a),h); col=mix(col,V(C['metal']),a[...,None]); ro=mix(ro,rough,a); cc=mix(cc,0,a)
def enamel(m,wave,c,shade,rough=.24):
    global h,col,ro,cc
    h=mix(h,-.030+wave,m); col=mix(col,c*shade[...,None],m[...,None]); ro=mix(ro,rough,m); cc=mix(cc,1,m)
# 正面：一整块珐琅，从大金星放射出去的机刻纹
f=rrect(FX,FY,LW-.40,LH-.40,.42); win=ss(.004,-.004,f); dx=x-GX; dy=y-GY; r=np.hypot(dx,dy); th=np.arctan2(dy,dx)
n=[40,80,160]; w=[np.sin(th*k+.9*np.sin(r*5.2))*.5+.5 for k in n]; wave=mix(mix(w[0],w[1],ss(1.0,1.35,r)),w[2],ss(2.4,2.9,r)); ringw=np.sin(r*52)*.5+.5
t=np.clip(r/4.1,0,1)[...,None]; base=mix(V(C['mid']),V(C['edge']),ss(.05,1,t)); enamel(win,(wave**.8)*.0058*ss(.35,1.0,r)+ringw*.0012,base,.80+.38*wave)
# 云朵：三层，珠光白珐琅，金丝掐边
def cloud(circ,floor): m=np.zeros((H,W),np.uint8); [cv2.circle(m,(round(cx*S*16),round(cy*S*16)),round(q*S*16),255,-1,cv2.LINE_AA,4) for cx,cy,q in circ]; m[round(floor*S):]=np.where(np.abs(X[round(floor*S):]/S-FX)<LW/2,255,m[round(floor*S):]); return m.astype(np.float32)/255
L=FX-LW/2; layers=[([(L+.35,4.35,.42),(L+.95,4.12,.50),(L+1.55,4.42,.40),(L+2.3,4.55,.36),(L+3.0,4.30,.52),(L+3.6,4.52,.40)],4.58),([(L+.2,4.92,.40),(L+.85,4.86,.38),(L+1.5,4.80,.46),(L+2.15,4.98,.38),(L+2.8,4.92,.40),(L+3.5,4.96,.44)],4.98)]
for i,(ci,fl) in enumerate(layers):
    m=cloud(ci,fl)*(f<-.004); d=dist(m); wire=ss(.0,.006,d)*ss(.046,.040,d)*(m>.5); body=ss(.040,.046,d); g=.90+.10*np.clip((fl+.2-y)/1.0,0,1)
    enamel(np.clip(body+(m>.5)*.0,0,1),.010*np.sin(np.clip(d/.16,0,1)*pi/2),V(C["cloud"])*(1 if i else .93),g,.34); raised(wire,.034,.014)
raised(ss(.0,.006,-f)*ss(.052,.046,-f),.040,.018)
# 小金星和尾迹
raised(fillp([starpts(L+a,b,q,s) for a,b,q,s in [(.62,2.62,.13,.3),(3.22,2.74,.17,-.25),(2.62,3.36,.10,.2),(1.12,3.30,.17,-.2),(.60,.62,.10,.1),(3.24,.60,.12,.4),(1.86,2.92,.09,0),(3.30,3.62,.08,.5),(.52,3.56,.08,0)]])*(f<-.06),.050,.05)
# 侧面：一条珐琅，一串金星
for c in (LD/2,LD+LW+LD/2):
    b=rrect(c,LH/2,.74,LH-.52,.37); m=ss(.004,-.004,b); v=np.sin(y*40)*.5+.5; enamel(m,v*.004,mix(V(C['mid']),V(C['edge']),ss(0,1,y/LH)[...,None]),.85+.25*v); raised(ss(.0,.006,-b)*ss(.040,.034,-b),.036,.014); raised(fillp([starpts(c,.72+i*.71,[.17,.10][i%2],.15*(-1)**i) for i in range(7)]),.045,.05)
# 背面：缎面，标志刻下去填粉色珐琅
b=rrect(BX,FY,LW-.40,LH-.40,.42); m=ss(0,-.006,b); br=cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),sigmaX=.7,sigmaY=60); br/=br.std(); h+=-m*.014+m*br*.0005; ro=mix(ro,.24,m)
def put(img,cx,cy,k): s=k*S; return cv2.warpAffine(img,np.array([[s,0,cx*S-img.shape[1]*s/2],[0,s,cy*S-img.shape[0]*s/2]],np.float32),(W,H),flags=cv2.INTER_AREA)
lg=cv2.imread(LOGO,-1)[...,3].astype(np.float32)/255; a=ss(.4,.6,put(lg,BX,3.02,2.55/lg.shape[1])); st=fillp([starpts(BX+a_,b_,q) for a_,b_,q in [(-.62,4.08,.09),(0,4.12,.14),(.62,4.08,.09)]]); a=np.maximum(a,ss(.4,.6,st)); d=np.clip(dist(a)/.02,0,1); h=mix(h,-.014-.026*d,a); col=mix(col,V(C['fill']),a[...,None]); ro=mix(ro,.12,a); cc=mix(cc,1,a)
# 镀层的细划痕和微微的不平，凹处积一点灰
sc=np.zeros((H,W),np.float32)
for i in range(420): x0,y0=rng.integers(0,W),rng.integers(0,round(LH*S)); q=rng.uniform(0,pi); l=rng.uniform(14,110); cv2.line(sc,(int(x0),int(y0)),(int(x0+np.cos(q)*l),int(y0+np.sin(q)*l)),float(rng.uniform(.15,.7)),1,cv2.LINE_AA)
ro=ro+cv2.GaussianBlur(sc,(0,0),.6)*(1-cc)*.14; wv=cv2.resize(cv2.GaussianBlur(rng.normal(0,1,(H//4,W//4)).astype(np.float32),(0,0),.55*S/4),(W,H),interpolation=cv2.INTER_CUBIC); h+=wv/wv.std()*.0010
pat=np.clip((cv2.GaussianBlur(h,(0,0),.05*S)-h)*22,0,1)*(1-cc); col*=(1-.42*pat)[...,None]
h=cv2.GaussianBlur(h.astype(np.float32),(0,0),.75); gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*S; enc=lambda v:np.sign(v)*np.abs(v)**.6*.5+.5; lim=lambda v:np.clip(v,-1.5,1.5)/1.5; to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8)
c=np.clip(col,0,1)**(1/2.2); cv2.imwrite(O+'zip-c.webp',to(c[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite(O+'zip-d.webp',to(np.block([[enc(lim(gx)),enc(lim(gy))],[ro,cc]])),[cv2.IMWRITE_WEBP_QUALITY,88]); cv2.imwrite('/tmp/zk.png',to(c[...,::-1])[:round(LH*S)])
