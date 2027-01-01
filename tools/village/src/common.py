# 每一版都一样的部分：侧面的固定小字、内衬纸、长烟支
from lib import *
def logo_foil(F,cx,cy,w,village_only=False,rough=.24,z=-.3,tone=None):
    a=sprite('logo.webp',w,(0,0,902,330) if village_only else None); h,wd=a.shape[:2]; x,y=cx-wd/S/2,cy-h/S/2; m=np.zeros_like(F.m); c=np.zeros_like(F.c); al=a[...,3]
    f=Face(.01,.01); T_=type('T',(),{})(); X,Y=round(x*S),round(y*S); H_,W_=m.shape; x0,y0=max(X,0),max(Y,0); x1,y1=min(X+wd,W_),min(Y+h,H_); m[y0:y1,x0:x1]=al[y0-Y:y1-Y,x0-X:x1-X]; c[y0:y1,x0:x1]=a[y0-Y:y1-Y,x0-X:x1-X,:3]
    if tone is not None: c=np.where(m[...,None]>0,lum(c)[...,None]*np.asarray(tone,np.float32)*1.35,0)
    F.foil(m,np.clip(c*1.12,0,1),rough,z)
def split_logo(F,cx,tone=None,w=1.98):   # 标志本来就是两行，盖缝从两行中间走：VILLAGE 在盖子上，RESIDENT EVIL 在盒身上
    a=sprite('logo.webp',w,(0,0,902,330)); h=a.shape[0]/S; logo_foil(F,cx,LID/2+.01,w,True,tone=tone)
    s=sprite('logo.webp',w,(0,340,902,442)); hh,wd=s.shape[:2]; m=np.zeros_like(F.m); X,Y=round(cx*S-wd/2),round((LID+(T-LID)/2)*S-hh/2); m[Y:Y+hh,X:X+wd]=s[...,3]; F.foil(m,(.86,.87,.89),.25,-.2)
TAR,NIC=6,0.6
def spine(F,col,logo=True,tone=None):   # 合页那条长边：大标志、条码、回收标志、品名
    if logo: split_logo(F,L/2,tone)
    dg,bits=jan8(); m_=.0264; bw=len(bits)*m_; x=L-.5-bw; y=.30
    F.ink(F.mask(lambda d: d.rectangle([(x-.15)*S,(y-.08)*S,(x+bw+.15)*S,(y+1.08)*S],fill=255)),(.95,.95,.94),.7)
    def bar(d):
        for i,b in enumerate(bits):
            if b=='1': d.rectangle([(x+i*m_)*S,y*S,(x+(i+1)*m_)*S-1,(y+(.84 if i<3 or i>63 or 30<i<36 else .75))*S],fill=255)
        for k,sx in ((0,3),(4,36)):
            for i,c in enumerate(dg[k:k+4]): text(d,c,x+(sx+(i+.5)*7)*m_,y+.98,.22,'num','center')
    F.ink(F.mask(bar),(.03,.03,.03),.7)
    def nm(d):
        s=6.2*PT; text(d,'ヴィレッジ・ドミトレスク・6・ボックス',.42,.58,s); text(d,'20本入',.42,.86,s); text(d,'お問い合わせ先 0120-000-000',.42,1.14,s)
    F.ink(F.mask(nm),col)
