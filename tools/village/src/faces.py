# 四版共用：纸、皮、画、家徽、警示文的写法
from common import *
WH=(.93,.93,.92); SI=(.84,.85,.87); GO=(.86,.70,.40)
def paper(F,seed,k=1):
    rg=np.random.default_rng(seed); n=F.c.shape[:2]; a=nd.gaussian_filter(rg.normal(size=n).astype(np.float32),(1.2,2.6)); a/=a.std(); b=G(rg.normal(size=n).astype(np.float32),.8); b/=b.std(); F.c*=(1+k*(.035*a+.02*b))[...,None]; F.z+=.07*a+.03*b; return F
def line(F,y,t=.04,col=SI): F.foil(F.mask(lambda d: d.rectangle([0,(y-t/2)*S,F.w*S,(y+t/2)*S],fill=255)),col,.28,-.1)
def cap(F,t,cx,y,s,tr,f='serif',al='center',col=SI): F.foil(F.mask(lambda d: text(d,t,cx,y,s,f,al,tr)),col,.25,-.15)
NF3=['たばこの煙は、周りの人の健康に悪影響を','及ぼします。健康増進法で禁じられて','いる場所では喫煙できません。']
NF6=['たばこの煙は、','周りの人の健康に','悪影響を及ぼします。','健康増進法で','禁じられている場所では','喫煙できません。']
AG2=['20歳未満の者の喫煙は、','法律で禁じられています。']; NB5=['喫煙は、様々な疾病になる','危険性を高め、あなたの','健康寿命を短くする','おそれがあります。ニコチン','には依存性があります。']
NB5=['喫煙は、様々な疾病になる','危険性を高め、','あなたの健康寿命を','短くするおそれがあります。','ニコチンには','依存性があります。']
def dark(a,k=.62): return np.clip((a-.02)*k,0,1)
def crest(F,cx,cy,w,n='crest-silver.webp',k=1.15,h=.9):   # 立体家徽，金属嵌在面上
    a=sprite(n,w); hh,wd=a.shape[:2]; X,Y=round(cx*S-wd/2),round(cy*S-hh/2); m=np.zeros_like(F.m); c=np.zeros_like(F.c); z=np.zeros_like(F.z); m[Y:Y+hh,X:X+wd]=a[...,3]; c[Y:Y+hh,X:X+wd]=a[...,:3]; l=lum(a); z[Y:Y+hh,X:X+wd]=G(l,2.0)*a[...,3]
    sh=np.clip(G(m,.05*S)*1.3,0,1)*(1-m); F.c*=(1-.55*sh)[...,None]; lc=lum(c); met=m*np.clip((lc-.10)/.16,.15,1)
    F.c=F.c*(1-m[...,None])+np.clip(c*k,0,1)*m[...,None]; F.m=F.m*(1-m)+met; F.r=F.r*(1-m)+.34*m; F.z=F.z*(1-m)+(z*h*1.9+.25)*m
