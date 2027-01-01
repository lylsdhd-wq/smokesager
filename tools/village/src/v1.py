import os
from PIL import Image, ImageDraw
# 一号：横版，黑皮子，压花边，银花包角
import sys; from faces import *
from hide import leatherbox, hide, shade
from title import title
D='/tmp/v120/tex/1/'; SV=(1,1,1.03)
def signature(F,cx,cy,w,col=(.86,.86,.88)):   # 她的签名，烫银，磨掉的地方露出皮子
    a=load('signature.webp','RGBA')[...,3]; k=w*S/a.shape[1]; q=resize(a,a.shape[1]*k,a.shape[0]*k); hh,wd=q.shape; X,Y=round(cx*S-wd/2),round(cy*S-hh/2); m=np.zeros_like(F.m); m[Y:Y+hh,X:X+wd]=q; F.z=F.z*(1-m*.75); F.foil(m,col,.27,-.12)
from press import *
N3=['たばこの煙は、周りの人の健康に悪影響を及ぼします。','健康増進法で禁じられている場所では喫煙できません。']
N4=['たばこの煙は、周りの人の','健康に悪影響を及ぼします。','健康増進法で禁じられている','場所では喫煙できません。']
def front(k='a'):
    F=leatherbox(L,W,3,metal=True)
    if k=='a':   # 家徽压在上边花边正中，跟四个银花角连成一圈框；中间只有字
        crest(F,L/2,1.02,1.62,k=1.2,h=1.0); m,_=titlemask(F,'CASTLE DIMITRESCU',L/2,3.36,.50); m=np.maximum(m,rowmask(F,N3,L/2,4.46,9.0,1.62,tr=.03,al='center'))
    if k=='b':   # 家徽在左边立着，字在右边靠左对齐
        crest(F,3.0,W/2,2.5,k=1.2,h=1.0); m,_=titlemask(F,'CASTLE',5.2,2.55,.50,al='left'); m=np.maximum(m,titlemask(F,'DIMITRESCU',5.2,3.38,.50,al='left')[0]); m=np.maximum(m,rowmask(F,N4,5.22,4.06,8.6,1.5,tr=.02)) 
    if k=='c':   # 一条中线：家徽大，标题在它脚下，警示文最小
        crest(F,L/2,2.22,2.15,k=1.2,h=1.0); stamp(F,titlemask(F,'CASTLE DIMITRESCU',L/2,4.20,.44)[0]); stamp(F,rowmask(F,N3,L/2,4.92,7.4,1.60,tr=.02,al='center'),seed=7,wear=.18,drop=.25); return F
    if k=='r':   # 照真盒分上下两半：上半家徽和标题，一道银线，下半只放警示文。家徽压在上边花边正中，跟四个银花角连成一圈
        crest(F,L/2,1.13,1.46,k=1.2,h=1.0); stamp(F,titlemask(F,'CASTLE DIMITRESCU',L/2,2.80,.43)[0],wear=.35,drop=.5); stamp(F,bar(F,.80,3.32,L-.80,3.42),seed=9,wear=.12,drop=.15); white(F,rowmask(F,NF3,L/2,4.10,14.6,1.26,tr=.01,al='center'),col=(.90,.90,.88),wear=.26,deep=.6); return F
    if k=='d':   # 标题在上，家徽压在下边花边正中
        crest(F,L/2,W-1.02,1.62,k=1.2,h=1.0); m,_=titlemask(F,'CASTLE DIMITRESCU',L/2,2.45,.50); m=np.maximum(m,rowmask(F,N3,L/2,3.58,9.0,1.62,tr=.03,al='center'))
    stamp(F,m); return F
CREAM=(.90,.84,.68); GILT=(.95,.80,.50)
def vrow(d,t,x,y,s):   # 竖排一行，x 是这一行的中线，y 是字头；20 横着并在一格里
    f=font('gothic',s*S)
    if t[:2]=='20': d.text((x*S,(y+s*.5)*S),'20',font=f,fill=255,anchor='mm'); t=t[2:]; y+=s*1.04
    for ch in t: d.text((x*S,y*S),ch,font=f,fill=255,anchor='mt',direction='ttb',features=['vert']) if 0 else d.text((x*S-s*S/2,y*S),ch,font=f,fill=255,direction='ttb'); y+=s*1.04
def back(k='v'):   # 油画铺满一整面，警示文是画里的题字，跟油彩一起起伏、一起开裂
    a=load('portrait-full.webp')[3:-3,3:-3]; s=L*S/a.shape[0]; im=resize(a,a.shape[1]*s+1,L*S); off=int((im.shape[1]-W*S)*{'b':.42}.get(k,1.)); F=Face(W,L); hh,ww=F.m.shape; im=im[:hh,off:off+ww]; im=np.clip(im+(im-G(im,1.8))*.8,0,1)
    g=lambda fx: fx*a.shape[1]*s/S-off/S   # 画上的位置换成盒上的厘米
    if k=='a': m=rowmask(F,T1,3.98,.60,7.6,1.50,tr=0)
    if k=='v': m=F.mask(lambda d:[vrow(d,t,x,.44,7.0*PT) for t,x in zip(['20歳未満の者の喫煙は、法律で禁じられています。','喫煙は、様々な疾病になる危険性を高め、','あなたの健康寿命を短くするおそれがあります。','ニコチンには依存性があります。'],[6.25,5.85,5.50,5.10])])
    if k=='h': m=rowmask(F,['20歳未満の者の喫煙は、','法律で禁じられています。'],3.98,.62,6.6,1.5,tr=0)+rowmask(F,['喫煙は、様々な疾病に','なる危険性を高め、','あなたの健康寿命を','短くするおそれが','あります。ニコチンには','依存性があります。'],3.98,1.42,6.6,1.5,tr=0)
    if k=='b': m=rowmask(F,AG2,.56,7.02,13.0,1.42)+rowmask(F,NB5,.56,8.62,13.0,1.42)
    if k=='p':   # 照真盒：下半面一圈白线框住，里面只放警示文，大字横排。油画从框里透出来，盖一层深色老光油
        y0=6.10; yy=np.arange(im.shape[0])[:,None]/S; q=np.repeat(np.clip((yy-y0)/.02,0,1),im.shape[1],1).astype(np.float32); im=im*(1-.80*q[...,None])*np.where(q[...,None]>0,np.array([1.06,.98,.90],np.float32),1)   # 真盒背面：上半面是图，一道白线，下半面只有大白字
        m=bar(F,.28,y0,W-.28,y0+.10)+rowmask(F,AG2,W/2,y0+.86,12.8,1.40,tr=0,al='center')+rowmask(F,NB5,W/2,y0+2.38,12.8,1.40,tr=0,al='center')
        from common import jan8; dg,bits=jan8(); m_=.0264; bw=len(bits)*m_; bx,by=.30,.30   # 条码竖着，左上角
        sq=F.mask(lambda d: d.rectangle([bx*S,by*S,(bx+.98)*S,(by+bw+.26)*S],fill=255)); im=im*(1-sq[...,None])+np.array([.80,.76,.66],np.float32)*sq[...,None]
        def br(d):
            for i,b_ in enumerate(bits):
                if b_=='1': d.rectangle([(bx+.24)*S,(by+.13+i*m_)*S,(bx+.90)*S,(by+.13+(i+1)*m_)*S-1],fill=255)
        bk=F.mask(br); tl=Image.new('L',(int((bw+.26)*S),int(.24*S)),0); dd=ImageDraw.Draw(tl)
        for kk,sx in ((0,3),(4,36)):
            for i,c_ in enumerate(dg[kk:kk+4]): text(dd,c_,.13+(sx+(i+.5)*7)*m_,.20,.21,'num','center')
        tl=np.asarray(tl.rotate(90,expand=True),np.float32)/255; y0_,x0_=int(by*S),int((bx+.01)*S); bk[y0_:y0_+tl.shape[0],x0_:x0_+tl.shape[1]]=np.maximum(bk[y0_:y0_+tl.shape[0],x0_:x0_+tl.shape[1]],tl); im=im*(1-bk[...,None])+.05*bk[...,None]
    if k=='s':   # 竖排大字，写在书架上，外面一圈细白线
        m=F.mask(lambda d:[vrow(d,t,x,.50,8.0*PT) for t,x in zip(['20歳未満の者の喫煙は、法律で禁じられています。','喫煙は、様々な疾病になる危険性を高め、','あなたの健康寿命を短くするおそれがあります。','ニコチンには依存性があります。'],[6.22,5.83,5.44,5.05])])
    if k=='c': m=rowmask(F,['20歳未満の者の喫煙は、法律で禁じられています。'],W/2,10.30,7.4,1.5,tr=0,al='center')+rowmask(F,['喫煙は、様々な疾病になる危険性を高め、','あなたの健康寿命を短くするおそれがあります。','ニコチンには依存性があります。'],W/2,10.92,7.4,1.55,tr=0,al='center')
    im,t=brushed(im,np.clip(m,0,1),wob=.28 if k in 'ps' else 1.,col=GILT if k in 'vh' else (.93,.92,.89) if k in 'ps' else CREAM); c,z,r=paint(im,calm=(g(.525)/W,.155,.095,.062)); F.c=np.clip(c*1.18,0,1); F.z=z*.8+.55*G(t,2.2); F.r=r; F.m[:]=0; return F
T1=['20歳未満の者の','喫煙は、法律で','禁じられています。','喫煙は、様々な','疾病になる危険性','を高め、あなたの','健康寿命を短くする','おそれがあります。','ニコチンには','依存性があります。']
WT=(.90,.92,.95)
ARROW=[(0,-.105),(.135,.012),(.080,.012),(.080,.105),(-.080,.105),(-.080,.012),(-.135,.012)]   # 照元梁给的日版单盒照片：头扁扁的，柄短短的、宽宽的
def ends(D):   # 四个侧面，照单盒照片：前侧面只有 OPEN，银烟嘴那头一行滤嘴和支数，另一头只有标志
    O=hide(L,T,3); stamp(O,O.mask(lambda d: text(d,'OPEN',L/2,LID+(T-LID)*.5+.11,.30,'serif','center',.14)),wear=.1,drop=.1)
    stamp(O,O.mask(lambda d: d.polygon([((L/2+x)*S,(LID/2+y)*S) for x,y in ARROW],fill=255)),wear=.08,drop=.05); O.save(D+'open')   # 盖子那条边正中的小箭头，指着正面，意思是从这里往上掀
    P=hide(L,T,4)
    def q(d):
        for i,t in enumerate(['20 cigarettes with long holder filter','MANUFACTURED BY THE HOUSE OF DIMITRESCU','Castle Dimitrescu, The Village','UNDER THE CONTROL OF MOTHER MIRANDA','RESIDENT EVIL VILLAGE']): text(d,t,.24,.965+i*.132,3.7*PT,'num')
        X,R=10.25,11.86; s=6.0*PT
        for i,(k_,v_) in enumerate((('タール','6mg'),('ニコチン','0.6mg'))): text(d,k_,X,.36+i*.245,s); text(d,v_,R,.36+i*.245,s,al='right')
        text(d,'ニコチン・タールの摂取量は、吸い方により',8.02,1.15,5.7*PT); text(d,'製品に表示された値とは異なります。',8.02,1.40,5.7*PT)
    white(P,P.mask(q),col=WT,wear=.12); P.save(D+'spine')
    for n,tx in (('end0',0),('end1',1)):
        E_=hide(W,T,5+tx); y=LID+(T-LID)*.5
        if tx: continue   # 标志那头在 e1.py 里做
        if not tx: white(E_,E_.mask(lambda d: text(d,'ロング・ホルダー・フィルター付20本入',W/2,y+.09,7.0*PT,al='center')),col=WT,wear=.15)
        E_.save(D+n)
def sheetface(w,h,seed,c=.020):   # 黑纸：很细的纸纹
    F=Face(w,h,rough=.55); F.c[:]=c; return paper(F,seed)
def flap(D):   # 掀开盖子先看到的黑纸片，正中一个家徽
    F=sheetface(12.05,5.75,21,.018); crest(F,12.05/2,5.75/2,1.9,k=1.9,h=.30); F.m*=.45; F.save(D+'flap')
