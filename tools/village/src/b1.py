# 背面（横版，照单盒背面）和盖子内衬（油画压成灰黑）
import math
import os,sys
from v1 import *
from common import jan8
def silver_tile(F,cx,cy,w):   # 菱形牌：去掉发黄的旧铜味，凹处深、凸处亮银
    a=sprite('crest-tile.webp',w); l=lum(a); lo,hi=np.percentile(l[a[...,3]>.9],[3,97]); g=np.clip((l-lo)/(hi-lo),0,1); g=g*g*(3-2*g); t=(.05+.90*g)[...,None]*np.array([.95,.97,1.0],np.float32)
    hh,wd=l.shape; X,Y=round(cx*S-wd/2),round(cy*S-hh/2); k=np.s_[Y:Y+hh,X:X+wd]; m=np.zeros_like(F.m); m[k]=a[...,3]; c=np.zeros_like(F.c); c[k]=t; z=np.zeros_like(F.z); z[k]=G(g,1.2)*a[...,3]; met=np.zeros_like(F.m); met[k]=np.clip(.35+.6*g,0,1)*a[...,3]
    sh=np.clip(G(m,.04*S)*1.2,0,1)*(1-m); F.c*=(1-.5*sh)[...,None]; F.c=F.c*(1-m[...,None])+c*m[...,None]; F.m=F.m*(1-m)+met; F.r=F.r*(1-m)+.30*m; F.z=F.z*(1-m)+(z*1.5+.25)*m
def marks(F,x,y,col=WT):   # 回收标志两行，右边写材质，照单盒
    def d1(d):
        for k,(lb,a,b) in enumerate((('紙','箱','アルミ紙'),('プラ','フィルム：','PP'))):
            cx,cy=x*S,(y+k*.66)*S; R=.235*S; lw=int(.04*S)
            if k:
                for s in (1,-1): d.line([(cx-R*s,cy+.3*R*s),(cx-R*s,cy-R*s),(cx+.55*R*s,cy-R*s)],fill=255,width=lw); d.polygon([(cx+R*1.02*s,cy-R*s),(cx+.5*R*s,cy-R*1.34*s),(cx+.5*R*s,cy-R*.66*s)],fill=255)
            else:
                for s in (0,180): d.arc([cx-R,cy-R,cx+R,cy+R],180+s,318+s,fill=255,width=lw); q=np.radians(322+s); px,py=cx+R*np.cos(q),cy+R*np.sin(q); t=q+np.pi/2; u=np.array([np.cos(t),np.sin(t)]); v=np.array([np.cos(q),np.sin(q)]); p=np.array([px,py]); d.polygon([tuple(p+u*R*.5),tuple(p-v*R*.36-u*R*.08),tuple(p+v*R*.36-u*R*.08)],fill=255)
            text(d,lb,x,y+k*.66+.075,.235 if not k else .165,al='center'); text(d,a,x+.36,y+k*.66-.05,.175); text(d,b,x+.36,y+k*.66+.19,.175)
    white(F,F.mask(d1),col=col,wear=.1)
def barcode(F,x,y):   # 竖着的条码，数字在左边
    dg,bits=jan8(); m_=.0264; bh=len(bits)*m_; F.c=F.c; sq=F.mask(lambda d:d.rectangle([x*S,y*S,(x+.98)*S,(y+bh+.28)*S],fill=255)); soft=G(sq,1.2); F.z=F.z*(1-.8*soft)-.3*soft; F.c=F.c*(1-sq[...,None])+.84*sq[...,None]; F.m*=(1-sq); F.r=F.r*(1-sq)+.55*sq
    def br(d):
        for i,b_ in enumerate(bits):
            if b_=='1': d.rectangle([(x+.30)*S,(y+.14+i*m_)*S,(x+.90)*S,(y+.14+(i+1)*m_)*S-1],fill=255)
    bk=F.mask(br); tl=Image.new('L',(int((bh+.28)*S),int(.26*S)),0); dd=ImageDraw.Draw(tl)
    for kk,sx in ((0,3),(4,36)):
        for i,c_ in enumerate(dg[kk:kk+4]): text(dd,c_,.14+(sx+(i+.5)*7)*m_,.205,.235,'num','center')
    t=np.asarray(tl.rotate(-90,expand=True),np.float32)/255; Y,X=int(y*S),int((x+.03)*S); bk[Y:Y+t.shape[0],X:X+t.shape[1]]=np.maximum(bk[Y:Y+t.shape[0],X:X+t.shape[1]],t); F.c=F.c*(1-bk[...,None])+.04*bk[...,None]
B4=['20歳未満の者の喫煙は、法律で禁じられています。','喫煙は、様々な疾病になる危険性を高め、あなた','の健康寿命を短くするおそれがあります。ニコチン','には依存性があります。']
def backh(k='1',sig='c'):   # 照单盒背面横着排：左上条码和回收标志，正中台词、菱形牌，一道银线，下面四行大白字
    F=hide(L,W,8); y0=3.26; cx=L/2; barcode(F,.42,.42); marks(F,2.0,1.72)
    q={'1':("A RAT cAn'T Run","FRoM THE DRAGon's CLAws"),'2':("I wILL HunT You","AnD I wILL BREAK You")}[k]; q=[t.upper() for t in q]
    stamp(F,np.maximum(titlemask(F,q[0],cx,.66,.235,gap=.20)[0],titlemask(F,q[1],cx,1.13,.235,gap=.20)[0]),wear=.12,drop=.25,rough=.28)
    if sig=='c': silver_tile(F,cx,1.80,1.02); signature(F,cx,2.78,1.75)
    elif sig=='r': silver_tile(F,cx,2.20,1.55); signature(F,10.45,2.30,2.7)
    else:
        m0=F.m.copy(); silver_tile(F,cx,2.28,1.26); k=(np.abs(F.m-m0)>.02); F.c=np.where(k[...,None],np.clip(F.c*1.25+.02,0,1),F.c); F.m=np.where(k,F.m*.30,F.m); F.r=np.where(k,.42,F.r)
    stamp(F,bar(F,0,y0+.02,L,y0+.08),seed=9,wear=.12,drop=.1); white(F,np.clip((G(rowmask(F,B4,1.22,4.02,12.1,1.66,tr=.045),1.0)-.42)/.58*1.9,0,1),col=(.93,.95,.98),wear=.16,deep=.45); return F
def flapt():
    F=sheetface(12.05,5.75,21,.036); silver_tile(F,12.05/2,5.75/2,1.9); k=(F.m>.02)[...,None]; F.c=np.where(k,np.clip(F.c*1.25+.02,0,1),F.c); F.m*=.30; F.r=np.where(k[...,0],.42,F.r); return F   # 真盒那张是印银，不是嵌金属，平看也要亮
# 盖子里面每一行在哪、多大，从 real/open.jpg 上量的：先拿盒子的尺寸算出照片的拍摄角度，把盖子里面那张纸拉正再量。单位厘米
LIDTEXT=(('CASTLE DIMITRESCU',None,.84,.24,5.93,1.),('Long Slims',None,4.53,.225,2.05,.5),('LONG HOLDER FILTER',None,4.975,.21,4.25,.6),('ORIGINAL',10.53,5.945,.225,1.80,.5))   # 字、中线、基线、大写多高、整行多宽、词距
LIDARMS,LIDSIGN=(1.425,.43),(2.90,4.65)   # 小家徽：中心、多高；签名：中心、多长
from cig import arms
from f1 import autograph
def lidsig():   # 盖子里面：平整的黑卡纸，照 real/lid.jpg 排。最上面一行字，下面小家徽，正中她的签名，再是两行规格，右下角一行小字
    w,h=L-.17,W-.17; I=Face(w,h,rough=.55); I.c[:]=.030; I=paper(I,9); m=np.zeros_like(I.m)
    for t,x,y,cap,wide,sp in LIDTEXT: m=np.maximum(m,titlemask(I,t,x or w/2,y,cap,gap=spread(t,cap,wide,sp),space=sp)[0])
    a,lit=arms(LIDARMS[1]*S); Y,X=round(LIDARMS[0]*S-a.shape[0]/2),round(w/2*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=np.maximum(m[Y:Y+a.shape[0],X:X+a.shape[1]],a*(.80+.20*lit)); I.foil(m,(.90,.90,.91),.30,-.10); q=autograph(LIDSIGN[1]); k=np.zeros_like(I.m); Y,X=round(LIDSIGN[0]*S-q.shape[0]/2),round(w/2*S-q.shape[1]/2); k[Y:Y+q.shape[0],X:X+q.shape[1]]=q; I.foil(k,(.86,.86,.88),.27,-.12); return I
def plastic(w,h):   # 说明卡是塑料的：平、哑光里带一点滑，没有纸纹
    F=Face(w,h,rough=.33); F.c[:]=.042; F.r=F.r+.015*(lambda n:n/n.std())(G(np.random.default_rng(4).normal(size=F.m.shape).astype(np.float32),2)); return F
WN=['20歳未満の者の喫煙は、法律で禁じられています。','たばこの煙は、周りの人の健康に悪影響を及ぼします。健康増進法で禁じられている場所では喫煙できません。','喫煙は、様々な疾病になる危険性を高め、あなたの健康寿命を短くするおそれがあります。ニコチンには依存性があります。']
LIB=ImageFont.truetype
def sans(px,bold=False): return ImageFont.truetype(HERE+'/fonts/sans.ttf',px)
def cells(d,t,x,y,s,cw,pad=0):   # 等宽排：一个字一格，标点靠格子一边；pad：标点后面多空一点（真卡的警示文就是这样）
    f=font('gothic',s*S); px=x
    for ch in t:
        w_=f.getlength(ch)/S
        if ch in '0123456789': d.text((px*S,y*S),ch,font=f,fill=255,anchor='ls'); px+=w_; continue
        lo=ch in '、。」）'; hi=ch in '「（'; off=0 if lo else (cw-w_ if hi else (cw-w_)/2); d.text(((px+off)*S,y*S),ch,font=f,fill=255,anchor='ls'); px+=cw+(pad if ch in '、。' else 0)
    return px
def sline(d,t,x,y,s,al='left',tr=0):
    f=sans(round(s*S)); w_=sum(f.getlength(c) for c in t)/S+tr*(len(t)-1); x-= {'left':0,'center':w_/2,'right':w_}[al]
    for c in t: d.text((x*S,y*S),c,font=f,fill=255,anchor='ls'); x+=f.getlength(c)/S+tr
def justify(d,t,x0,x1,y,s):
    f=sans(round(s*S)); ws=t.split(' '); lw=[f.getlength(q)/S for q in ws]; gp=(x1-x0-sum(lw))/(len(ws)-1); x=x0
    for q,l in zip(ws,lw): d.text((x*S,y*S),q,font=f,fill=255,anchor='ls'); x+=l+gp
def cigart(F,cx,cy,w,tilt=2.6):   # 卡上那支烟：跟 ready/ 里的细烟一个比例。哑黑烟纸、黑滤嘴纸、断开的细银环和小家徽、短短的银嘴；外面一圈淡淡的光边，微微往上斜
    hh,ww=F.m.shape; yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32)/S; t=math.radians(tilt); X=(xx-cx)*math.cos(t)-(yy-cy)*math.sin(t)+w/2; Y=(xx-cx)*math.sin(t)+(yy-cy)*math.cos(t); k=w/12; r=.30*k
    sm,tp=5.3*k,10.6*k; aa=lambda v: np.clip(.5-v*S/1.3,0,1); q=np.clip((X-tp)/(w-tp),0,1); R=np.where(X>tp,r*(1-.38*q),r); R=np.where((X>tp-.004)&(X<tp+.050),r*1.07,R); body=aa(np.abs(Y)-R)*aa(-X)*aa(X-w); v=np.clip(Y/R,-1,1)
    g=np.random.default_rng(3); n_=lambda s:(lambda u:(u-u.mean())/u.std())(G(g.random(X.shape).astype(np.float32),s)); rim=np.clip((np.abs(v)-.80)/.20,0,1)
    hi=lambda c_,s_:np.exp(-((v-c_)/s_)**2)
    paper=.34+.14*hi(-.3,.55)+.030*n_(1.0)+.030*n_(3.5); stem=.085+.16*hi(-.35,.40)+.26*rim; tail=.58+.42*hi(-.30,.36)-.20*hi(.62,.28)
    tone=np.where(X<sm,paper,np.where(X<tp,stem,tail)); tone=np.where(np.abs(X-tp-.050)<.0055,.10,tone); arc=np.arcsin(v)*.30
    for a_,b_ in ((5.62,5.663),(5.689,5.78)): m_=aa(a_*k-X)*aa(X-b_*k)*aa((.24-np.abs(arc))*k); tone=tone*(1-m_)+(.80+.15*hi(-.5,.4))*m_
    m_,lit=(np.rot90(v_,-1) for v_ in arms(.39*k*S*3)); px=(X/k-5.70)/.39+.5*m_.shape[1]/m_.shape[1]; iy=arc/.39*m_.shape[1]+m_.shape[0]/2; ix=px*m_.shape[1]; d_=nd.map_coordinates(G(m_,1.2),[iy,ix],order=1,mode='constant'); tone=tone*(1-d_)+(.80+.16*hi(-.5,.4))*d_
    ex,ey=.30,.30; wav=.045*np.sin(Y/ey*math.pi); u0,u1=-ex+.0+wav,w+ex-.05+wav; bx=np.maximum(np.maximum(u0-X,X-u1),np.abs(Y)-ey); fr=np.clip(1-np.abs(bx)*S/2.2,0,1)*.62   # 外面那圈像一张小纸条的细框，两头是波浪
    a=np.clip(np.maximum(body*np.clip(tone,0,1),fr*(1-body)),0,1); k_=np.maximum(body,fr)[...,None]; F.c=F.c*(1-k_)+np.asarray(WT,np.float32)*a[...,None]
def cards(D):   # 说明卡：真卡两面拉正以后，一个位置一个位置照着摆
    w,h=11.9,5.5
    for lang in ('jp','en'):
        F=plastic(w,h)
        if lang=='jp':
            P=['このたばこは、ドミトレスク夫人が愛用する「シガレットホルダー」をイメージしたデザインです。黒い紙巻きに艶を抑えた長いホルダー部分を合わせ、銀のリングと紋章、銀の吸い口をあしらいました。','また、この長いホルダーにより、煙が十分に冷やされる為、＊喫煙中、熱を指先に感じることが少なくなるという特徴があります。','ドミトレスク城の地下醸造庫で熟成させた赤ワイン「サン・ヴィエルジェ」とともに、ごゆっくりお楽しみください。']
            J=[]
            for p in P:
                while p: 
                    n=38
                    if len(p)>n and p[n] in '、。」）': n+=1
                    J.append(p[:n]); p=p[n:]
            print(len(J),[len(j) for j in J]); cw=.2375; s=.232
            def body(d):
                for i,t in enumerate(J): cells(d,t,1.31,.54+i*.302,s,cw)
                y=.54+len(J)*.302; cells(d,'＊',1.16,y,s,cw); cells(d,'喫煙者により個人差が生じる場合があります。',1.42,y,s,cw)
                for i,t in enumerate(WN): cells(d,t,.50,4.55+i*.353,.190,.1885,.10)
            F.ink(np.clip(G(F.mask(body),.9)*1.55,0,1),WT,.42); px,py,lx,ly,line=5.33,3.02,10.15,3.42,4.19; wc=3.75
        else:
            E1=[('Drawn after the long holder that never leaves her hand, this piece joins black paper',1),('to a slender stem of matte black, marked with a silver ring and crest. The smoke has',1),('a long way to travel, and it arrives cool.',0),('Our exclusive silver mouthpiece, polished in the halls of Castle Dimitrescu, finishes',1),('the piece as she would have it. Best enjoyed slowly, by candlelight, beside a glass',1),('of red.',0)]
            def en(d):
                sline(d,'LONG SLIMS. AN INSTANCE OF HER TASTE',5.72,.50,.285,'center')
                for i,(t,j) in enumerate(E1):
                    y=1.13+i*.357+(.07 if i>2 else 0); justify(d,t,.60,11.12,y,.285) if j else sline(d,t,.60,y,.285)
            F.ink(F.mask(en),WT,.42); px,py,lx,ly,line=5.70,3.45,10.42,4.00,4.79; wc=3.65
            b_=bar(F,.19,5.00,w-.27,5.38); t_=F.mask(lambda d: sline(d,'SMOKING KILLS',5.63,5.285,.305,'center',.012)); F.ink(np.clip(b_-t_,0,1),WT,.45)
        F.ink(F.mask(lambda d:text(d,'LONG HOLDER FILTER',px,py,.172,'serif','center',.06)),WT,.42); cigart(F,px+.05,py+.50,wc)
        a=np.pad(autograph(2.0),12); a=np.clip(G(a,1.8)*2.1,0,1); m=np.zeros_like(F.m); Y,X=round(ly*S-a.shape[0]/2),round(lx*S-a.shape[1]/2); m[Y:Y+a.shape[0],X:X+a.shape[1]]=a; F.ink(m,WT,.42)   # 真卡两面右下角都是那个手写标志，我们的标志是她的签名。印得小，笔画描粗一点，细的地方才不断
        if lang=='en': F.ink(F.mask(lambda d:sline(d,'RESIDENT EVIL VILLAGE',10.42,4.50,.115,'center',.008)),WT,.42)   # 真卡英文面标志底下有一行很小的网址，日文面没有
        F.ink(bar(F,0,line-.013,w,line+.013),WT,.42); F.save(D+'card_'+lang)
if __name__=='__main__':
    D='/tmp/v120/tex/1/'; w=sys.argv[1]
    {'lid':lambda:lidsig().save(D+'lidin'),'b1':lambda:backh('1','n').save(D+'back'),'flap':lambda:flapt().save(D+'flap'),'ends':lambda:ends(D),'cards':lambda:cards(D)}[w]()
