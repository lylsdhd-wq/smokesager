# 细烟摊平的贴图。0 是点火那头，第 0 行是印字那面的正中（字跨在贴图上下两条边上）。   python3 cig.py
# 前 5.3 厘米是哑光黑烟纸，接着 5.3 厘米是黑滤嘴纸，末尾 1.4 厘米是干净的拉丝哑银嘴。滤嘴纸上先空一小截黑的，再是烫银的细环：一宽一窄两道，正反两面各断开一处：正面断口里是家徽，翻过去那面是她的签名
from lib import *
from title import word
def foil(F,M_,SC,seed=7):   # 烫银：薄薄一层银箔压在纸上，几乎不鼓。银面是匀的，只有压得轻重不一的一点点起伏，笔画边上偶尔缺一粒
    rg=np.random.default_rng(seed); N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=M_.shape).astype(np.float32),q,mode='wrap')); fine,mid,soft=N(1.3,1.3),N(5,8),N(26,60)
    a=M_*(1-.55*smooth(1.75,2.5,mid+.35*fine)); t=(.90+.045*soft+.05*mid+.035*fine).clip(.6,1.08)
    F.c=F.c*(1-a[...,None])+np.array([.97,.97,.98],np.float32)*t[...,None]*a[...,None]; F.m=np.maximum(F.m*(1-a),a*.64); F.r=F.r*(1-a)+(.33+.035*mid+.02*fine).clip(.22,.5)*a; F.z=F.z*(1-M_)+(F.z*.9+.05*mid+.03*fine)*M_
def press(w,n,SC,end,high=.33,pitch=1.42):   # 压在烟纸上的暗纹：一支上隔一段一枚小家徽，绕着错开。照 real/open.jpg、strip.jpg 里烟纸上那几处淡淡的印子。回来两张：鼓起来的、边上的一圈
    a=np.asarray(Image.open(V+'crest-silver.webp'),np.float32)/255; l=a[...,:3].mean(-1); al=a[...,3]; ys,xs=np.where(al>.5); q=np.s_[ys.min():ys.max()+1,xs.min():xs.max()+1]; l,al=l[q],al[q]
    d=20; loc=nd.gaussian_filter(l*al,d*3)/np.maximum(nd.gaussian_filter(al,d*3),1e-3); m=al*smooth(-.12,-.02,nd.gaussian_filter(l,d*.5)-loc); h=round(high*SC); m=np.asarray(Image.fromarray(m,'F').resize((round(h*m.shape[1]/m.shape[0]),h),Image.LANCZOS)).clip(0,1); m=np.rot90(m,-1); out=np.zeros((w,n),np.float32)
    for j in range(3):
        for i in range(-1,5):
            x0=round(((i+.35+j/3)*pitch)*SC); y0=round(w*(j+.18)/3-m.shape[0]/2)
            if x0<4 or x0+m.shape[1]>(end-.12)*SC: continue
            for k in range(m.shape[0]): out[(y0+k)%w,x0:x0+m.shape[1]]=m[k]
    f=nd.gaussian_filter(out,2.2); return f,np.clip(nd.gaussian_filter(out,1.2)-nd.gaussian_filter(out,6),-1,1)
def fibres(w,n,SC,end,seed=23):   # 纸浆里的纤维：细细弯弯的短丝，大多顺着长边。回来两张：发暗的、发亮的，0 到 1
    from PIL import Image as I, ImageDraw as D
    rg=np.random.default_rng(seed); out=[]
    for count,lo_,hi_ in ((int(end*520),.03,.15),(int(end*420),.03,.17)):
        im=I.new('L',(n,w*3),0); d=D.Draw(im)
        for _ in range(count):
            px,py=rg.uniform(-.1,end)*SC,rg.uniform(0,w)+w; ang=rg.normal()*.42; bend=rg.normal()*.055; step=rg.uniform(lo_,hi_)*SC/7; pts=[(px,py)]
            for _ in range(7): px+=np.cos(ang)*step; py+=np.sin(ang)*step; ang+=bend; pts.append((px,py))
            d.line(pts,fill=int(rg.uniform(70,255)),width=int(rg.choice([2,3,3,4])))
        v=np.asarray(im,np.float32)/255; out.append(nd.gaussian_filter(np.maximum(np.maximum(v[:w],v[w:2*w]),v[2*w:]),.8))
    return out
RING,OPEN=(.32,.16),.03   # 银环：离交界多远、多宽；断开的地方离家徽、签名多远。环宽照 real/open.jpg 放大量的，是烟粗的四分之一多一点
ARMS,NAME=.39,(.13,1.20)   # 正面家徽多高，烟竖着拿它是正的，剑柄朝银嘴；背面签名离交界多远、多长。大小照元梁给的金版照片：徽和标志都占烟粗的六成
def hoop(w,n,SC,a,b,front,back):   # 银环：靠烟纸那道窄，靠字那道宽，中间一丝黑。正反两面各断开一处，front、back 是断口的上下两头（厘米，正面中线、背面中线算零）
    x=(np.arange(n)+.5)/SC; per=w/SC; y=np.arange(w)[:,None]/SC; e=.0016; m=np.zeros((w,n),np.float32); z=m.copy(); t=b-a
    wrap=lambda v: (v+per/2)%per-per/2; hole=lambda v,g: smooth(-e,e,v-g[0])*smooth(-e,e,g[1]-v); cut=(1-hole(wrap(y),front))*(1-hole(wrap(y-per/2),back))
    for u,v in ((a,a+t*.27),(a+t*.43,b)): q=smooth(-e,e,x-u)*smooth(-e,e,v-x); m=np.maximum(m,q[None]*cut); z=np.maximum(z,(np.sin(np.pi*((x-u)/(v-u)).clip(0,1))**.6)[None]*.5*cut)
    return m.astype(np.float32),z.astype(np.float32)
def arms(h):   # 家徽做成烫箔的样子：亮的是一整片箔，花瓣、叶脉、剑柄的沟是刻出来的黑线。照片直接缩小就糊成一团灰，这样再小也清楚。回来两张：箔在哪、箔上的明暗
    a=np.asarray(Image.open(V+'crest-silver.webp').convert('RGBA'),np.float32)/255; al=a[...,3]; ys,xs=np.where(al>.5); a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]; H=1000; W_=round(H*a.shape[1]/a.shape[0])
    l=np.pad(resize(a[...,:3].mean(-1)*a[...,3],W_,H),30); al=np.pad(resize(a[...,3],W_,H),30)>.5; al&=nd.gaussian_filter(l,2)>.13; lab,k=nd.label(~al); big=nd.sum(~al,lab,range(1,k+1)); al|=np.isin(lab,1+np.where(big<500)[0])
    s=nd.gaussian_filter(l,3.); f=al.astype(np.float32); loc=nd.gaussian_filter(s*f,24)/np.maximum(nd.gaussian_filter(f,24),.05); d=(loc-s)/np.maximum(loc,.05); g=(d>.22)&nd.binary_erosion(al,iterations=8); lab,k=nd.label(g,np.ones((3,3))); g=np.isin(lab,1+np.where(nd.sum(g,lab,range(1,k+1))>160)[0])
    m=nd.binary_dilation(al,iterations=3)&~(nd.distance_transform_edt(~g)<2.5); k=h/H; fit=lambda v: resize(v.astype(np.float32),v.shape[1]*k,v.shape[0]*k); return fit(m),fit((.5+(s-loc)*1.6).clip(0,1))
def autograph(SC):   # 她的签名（元梁放平的那张），笔画稍微描粗，细的地方才不断
    gap,long=NAME; a=Image.open(V+'signature-flat.webp').convert('RGBA').getchannel('A'); a=a.crop(a.point(lambda v:255*(v>60)).getbbox()); k=3; w_=round(long*SC*k); a=np.pad(resize(np.asarray(a,np.float32)/255,w_,w_*a.height/a.width),20)
    on=nd.gaussian_filter(a,1.2)>.42; lab,c=nd.label(~on); on|=np.isin(lab,1+np.where(nd.sum(~on,lab,range(1,c+1))<90)[0])   # 原图上磨花的小坑填平
    grow=.0016*SC*k; d=nd.distance_transform_edt(~on); a=smooth(grow+1.2,grow-1.2,d); return resize(a.astype(np.float32),a.shape[1]/k,a.shape[0]/k)
THIN=.0016   # 字的笔画每边收进去多少厘米
def thin(o,px):   # 笔画收细，最细的地方留住不断
    d=nd.distance_transform_edt(o>.5)-.5; keep=nd.maximum_filter(d,round(px*3)|1)<=px*1.6; return np.where(keep,o,smooth(px-.8,px+.8,d)).astype(np.float32)
def cig(name='/tmp/v120/tex/cig',SC=600,dia=.60,body=5.30,tip=10.60,t='CASTLE DIMITRESCU'):
    # 位置照 real/open.jpg 和元梁放大的那张：滤嘴纸从 body 开始，先空一小截黑的，再是银环，接着就是字，后面三分之一什么都没有
    K=(dia/.42)**.65; ra,rb=body+RING[0],body+RING[0]+RING[1]; ring=(ra+rb)/2; tx=body+.74; te=body+.670*(tip-body)+.07   # K 是银嘴小箍放大多少，跟 slim.js 同一个数
    n=round(12*SC); w=round(np.pi*dia*SC); rg=np.random.default_rng(5); x=(np.arange(n)+.5)/SC; N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=(w,n)).astype(np.float32),q,mode='wrap'))
    c=np.zeros((w,n,3),np.float32); m=np.zeros((w,n),np.float32); r=np.full((w,n),.6,np.float32); z=np.zeros((w,n),np.float32)
    # 黑烟纸：发灰的炭黑，一点不反光。纸薄，被烟丝顶得有一点不平，上面压着淡淡的暗纹，要凑近、有光扫过去才看得见。背面一条搭口
    a=x<body; lo,hi=fibres(w,n,SC,body); sp=N(3.2,4.6); cloud=N(60,90); lump=N(34,80); emb,rim=press(w,n,SC,body)
    yy_=np.arange(w)-w//2; seam=nd.gaussian_filter(np.where((yy_>=0)&(yy_<.11*SC),1,0).astype(np.float32)[:,None],(1.2,0))
    tone=1+.045*cloud+.045*sp+.17*hi-.15*lo+.06*seam+.16*emb+.30*rim
    c[:,a]=(np.array([.199,.199,.209],np.float32)*tone[...,None].clip(.55,1.55))[:,a]; r[:,a]=(.94-.22*emb)[:,a]
    z[:,a]=(np.clip(lump,-1.4,2.0)*.30+sp*.06+hi*.14-lo*.08+emb*.75+seam*.16)[:,a]
    # 滤嘴纸：纯黑，平的，压过一道哑膜，只有很宽很软的一片光。贴在烟纸外面，所以交界是齐齐的一道边
    a=(x>=body)&(x<tip); fine2=N(3.0,3.4); big=N(26,52); c[:,a]=np.array([.040,.042,.050])*(1+.03*fine2[:,a]+.03*cloud[:,a]).clip(.7,1.3)[...,None]; r[:,a]=.60+fine2[:,a]*.012; z[:,a]=.75+big[:,a]*.014+fine2[:,a]*.014
    d=np.abs(x-body)<.004; c[:,d]*=.55
    X=np.broadcast_to(x[None],(w,n)); g=lambda q,s_:np.exp(-((X-q)/(s_*K))**2)
    # 银嘴：新的、干净的哑银。顺着长边极细的拉丝，光是柔的一片，不照人；箍根那道缝里压一点点暗
    a=x>=tip; br_,br2=N(1.3,90),N(3.2,160); sh=np.clip(g(tip+.140*K,.020)*.62+g(tip,.012)*.5,0,1)[:,a]
    c[:,a]=np.array([.640,.640,.645])*((1+.030*br_[:,a]+.028*br2[:,a])*(1-.55*sh))[...,None]; m[:,a]=1; r[:,a]=(.47+.012*br_[:,a]+.08*sh).clip(.42,.62); z[:,a]=.42+br_[:,a]*.014+br2[:,a]*.010
    F=Face(.01,.01); F.c,F.z,F.m,F.r=c,z,m,r
    cap=.108; gap=.5
    for _ in range(4): gap*=1+(((te-tx)*SC/word(t,cap*SC/S,gap,.75)[2])-1)*1.9   # 字距调到正好从 tx 到 te
    o,b,tw_=word(t,cap*SC/S,gap,.75); o=thin(o,THIN*SC); ys=np.where(o.max(1)>.4)[0]; cy=b-cap*SC/2; o=o[:, :round(tw_+.1*SC)]; x0=round(tx*SC); yy=np.arange(o.shape[0])-round(cy)
    A_,lit=(np.rot90(v,-1) for v in arms(ARMS*SC)); G_=autograph(SC); ax=round(ring*SC-A_.shape[1]/2); gx=round((body+NAME[0])*SC); h_=A_.shape[0]/SC/2+OPEN-.03*ARMS
    band=G_[:,max(0,round((ra-.02)*SC)-gx):round((rb+.02)*SC)-gx].max(1); ys=np.where(band>.4)[0]; c0=G_.shape[0]//2; gone=((ys[0]-c0)/SC-OPEN,(ys[-1]-c0)/SC+OPEN)   # 签名压在环上的那一段多高，环就断多长
    M_,dome=hoop(w,n,SC,ra,rb,(-h_,h_),gone); dim=np.ones((w,n),np.float32)
    def lay(a,y0,x0):
        ix=np.ix_((np.arange(a.shape[0])+y0)%w,np.arange(x0,x0+a.shape[1])); M_[ix]=np.maximum(M_[ix],a); return ix
    lay(o,-round(cy),x0); dim[lay(A_,-(A_.shape[0]//2),ax)]=.80+.36*lit; lay(G_,w//2-c0,gx)
    print('字 %.2f 到 %.2f 厘米，字距 %.2f；签名 %.2f × %.2f，背面环断 %.2f'%(x0/SC,x0/SC+tw_/SC,gap,G_.shape[1]/SC,G_.shape[0]/SC,gone[1]-gone[0])); F.z+=dome; foil(F,M_,SC); F.c*=(1+(dim-1)*M_)[...,None]; F.r=np.where(dome>.02,.43,F.r)
    F.c=np.clip(F.c,0,1); F.save(name); return F
def ready(F,out=V+'ready/',long=4096):   # 转成应用的方向：竖着放，顶上是银嘴，印字在正中那一列
    turn=lambda a:np.rot90(np.roll(a,a.shape[0]//2,0),1); wide=round(long*F.c.shape[0]/F.c.shape[1])
    fit=lambda a:(resize(turn(a),wide,long)*255+.5).astype(np.uint8); zero=np.zeros_like(F.m)
    Image.fromarray(fit(F.c)).save(out+'slim-c.webp',quality=92,method=6)
    Image.fromarray(fit(np.stack([zero,F.r,F.m],-1))).save(out+'slim-f.webp',quality=92,method=6)
    Image.fromarray(fit((F.z/3.2+.5).clip(0,1))).convert('RGB').save(out+'slim-h.webp',quality=92,method=6)
if __name__=='__main__': ready(cig())
