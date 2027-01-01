# 烫进皮里的字和画：跟皮子长在一起
from lib import *
def stamp(F,m,col=(.74,.74,.76),rough=.34,deep=.55,wear=.55,seed=3,drop=.85):   # 热烫银：字凹下去，皮纹被压平一些但还透得出来，沟里没沾到箔
    z0=F.z.copy(); lo=G(z0,6); hi=z0-lo; rg=np.random.default_rng(seed); n=lambda s:(lambda v:v/v.std())(G(rg.normal(size=m.shape).astype(np.float32),s)); pit=smooth(-.05,-.34,hi)   # 沟
    a=m*(1-wear*pit)*(1-drop*smooth(2.3,3.0,n(1.6)+.55*n(9))); soft=G(m,1.6); F.z=z0*(1-soft)+(lo+hi*.42-deep)*soft; F.c=F.c*(1-a[...,None])+np.asarray(col,np.float32)*(1+.05*np.clip(n(14),-2,2))[...,None]*a[...,None]; F.m=np.maximum(F.m*(1-m),a*.92); F.r=F.r*(1-a)+(rough-.10*hi.clip(-.5,.5))*a
def rowmask(F,ls,x,y,pt,lead,tr=.02,al='left'): s=pt*PT; return F.mask(lambda d:[text(d,t,x,y+i*s*lead,s,tr=tr,al=al) for i,t in enumerate(ls)])
def titlemask(F,t,cx,y,cap,gap=.16,space=.55,al='center'):
    from title import word
    o,b,w=word(t,cap,gap,space); m=np.zeros_like(F.m); X,Y=round(cx*S-(w/2 if al=='center' else 0)),round(y*S-b); ys,xs=max(-Y,0),max(-X,0); q=o[ys:,xs:]; Y+=ys; X+=xs; h,wd=min(q.shape[0],m.shape[0]-Y),min(q.shape[1],m.shape[1]-X); m[Y:Y+h,X:X+wd]=q[:h,:wd]; return m,w/S
def spread(t,cap,width,space=.55):   # 大写多高、整行多宽都定了，字距该是多少
    from title import word
    a,b=word(t,cap,0,space)[2],word(t,cap,1,space)[2]; return (width*S-a)/(b-a)
def lic(n,vx,vy,L=14):   # 顺着笔触的方向把噪声拉长
    H,W=n.shape; yy,xx=np.mgrid[0:H,0:W].astype(np.float32); out=n.copy()
    for sg in (1,-1):
        x,y=xx.copy(),yy.copy()
        for _ in range(L):
            i=np.clip(y,0,H-1).astype(int); j=np.clip(x,0,W-1).astype(int); x+=sg*vx[i,j]; y+=sg*vy[i,j]; out+=nd.map_coordinates(n,[y,x],order=1,mode='reflect')
    return out/(2*L+1)
def paint(im,seed=5,k=2,calm=None):   # 一张真油画：笔触有厚薄，亮的地方颜料厚，底下是画布，面上一层老光油带细裂纹。k：缩小几倍算
    H,W=im.shape[:2]; h,w=H//k,W//k; a=resize(im,w,h); l=lum(a); rg=np.random.default_rng(seed); gx,gy=nd.sobel(G(l,2.2),1),nd.sobel(G(l,2.2),0); J=[G(gx*gx,7),G(gx*gy,7),G(gy*gy,7)]; th=.5*np.arctan2(2*J[1],J[0]-J[2])+np.pi/2; wv=G(rg.normal(size=(h,w)).astype(np.float32),26); wv/=wv.std(); coh=np.sqrt((J[0]-J[2])**2+4*J[1]**2)/(J[0]+J[2]+2e-4); th=th*1.0+(1-coh)*wv*.9; vx,vy=np.cos(th),np.sin(th)
    n=G(rg.normal(size=(h,w)).astype(np.float32),1.1); n/=n.std(); b=lic(n,vx,vy,13); b/=b.std(); b2=lic(G(rg.normal(size=(h,w)).astype(np.float32),2.4),vx,vy,22); b2/=b2.std(); up=lambda q: np.asarray(Image.fromarray(q.astype(np.float32),'F').resize((W,H),Image.BICUBIC))
    yy,xx=np.mgrid[0:H,0:W]; p=S*.030; can=(np.cos(xx/p*2*np.pi)*(np.sin(yy/p*np.pi)>0)+np.cos(yy/p*2*np.pi)*(np.sin(xx/p*np.pi)>0)).astype(np.float32)*.5
    from scipy.spatial import cKDTree
    P=rg.uniform(0,1,(int(W*H/(S*.16)**2),2))*[W,H]; wxy=up(G(rg.normal(size=(h,w)).astype(np.float32),9)); wxy=wxy/wxy.std()*S*.012; qx,qy=np.meshgrid(np.arange(0,W,2),np.arange(0,H,2)); d,_=cKDTree(P).query(np.c_[(qx+wxy[::2,::2]).ravel(),(qy*.8+wxy[::2,::2]*1.3+.1*H).ravel()],k=2,workers=4); cr=np.exp(-((d[:,1]-d[:,0])/2.0)**2).reshape(qx.shape); cr=np.asarray(Image.fromarray(cr.astype(np.float32),'F').resize((W,H),Image.BICUBIC))
    fade=smooth(-.2,1.2,wxy/wxy.std());
    if calm: fade=fade*smooth(.8,1.7,np.hypot((xx/W-calm[0])/calm[2],(yy/H-calm[1])/calm[3])); fade=np.where(fade<.02,-.34,fade)   # 脸上不裂
    cr=np.clip(np.clip(cr,0,1)*(.25+.75*fade),0,1); B=up(b*.62+b2*.55); li=up(l); thick=.35+1.15*li; c=np.clip(im*(1+(.050*B)[...,None])*(1-.30*cr[...,None]),0,1)
    z=.22*B*thick+.13*can*(1-.5*li)+.5*(G(li,1.5)-G(li,10)).clip(-.5,.5)-.45*cr; return c.astype(np.float32),z.astype(np.float32),(.30+.05*np.clip(B,-2,2)*-1+.18*cr).clip(.18,.7).astype(np.float32)

def brushed(im,m,col,seed=4,wob=1.):   # 用油彩写进画里的字：边上跟着画布毛一点，笔干的地方透出底下的画
    rg=np.random.default_rng(seed); n=lambda s:(lambda v:v/v.std())(G(rg.normal(size=m.shape).astype(np.float32),s)); yy,xx=np.mgrid[0:m.shape[0],0:m.shape[1]].astype(np.float32)
    w=nd.map_coordinates(m,[yy+n(5)*wob,xx+n(5)*wob],order=1,mode='nearest'); dry=smooth(1.5,2.6,n(1.3)*.55+n(7)*.9); a=np.clip(w*(.97-.55*dry*(.35+.65*wob)),0,1); c=np.asarray(col,np.float32)*(1+.07*np.clip(n(16),-2,2)+.03*n(2))[...,None]
    return np.clip(im*(1-a[...,None])+c*a[...,None],0,1),a

def white(F,m,col=(.90,.89,.86),rough=.52,deep=.45,wear=.20,seed=11):   # 压进皮里的白字：白漆填在压痕里，皮纹还透得出来，不反光
    z0=F.z.copy(); lo=G(z0,6); hi=z0-lo; pit=smooth(-.10,-.45,hi); a=m*(1-wear*pit); soft=G(m,1.4); F.z=z0*(1-soft)+(lo+hi*.45-deep)*soft; F.c=F.c*(1-a[...,None])+np.asarray(col,np.float32)*a[...,None]; F.m=F.m*(1-m); F.r=F.r*(1-a)+rough*a
def bar(F,x0,y0,x1,y1): return F.mask(lambda d:d.rectangle([x0*S,y0*S,x1*S,y1*S],fill=255))
