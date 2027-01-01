# 细烟摊平的贴图。0 是点火那头，第 0 行是印字那面的正中（字跨在贴图上下两条边上）。   python3 cig.py
# 前 5.3 厘米是哑光黑烟纸，接着 5.3 厘米是黑滤嘴纸，末尾 1.4 厘米是干净的拉丝哑银嘴。三道棱的旧银环箍在滤嘴纸上，离交界空开一点点，不压在变色的那条线上；正面断开一小段，缺口里嵌一块菱形的银徽（crest-tile.webp）
from lib import *
from title import word
def foil(F,M_,SC,seed=7):   # 烫银：薄薄一层银箔压在纸上，几乎不鼓。银面是匀的，只有压得轻重不一的一点点起伏，笔画边上偶尔缺一粒
    rg=np.random.default_rng(seed); N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=M_.shape).astype(np.float32),q,mode='wrap')); fine,mid,soft=N(1.3,1.3),N(5,8),N(26,60)
    a=M_*(1-.55*smooth(1.75,2.5,mid+.35*fine)); t=(.90+.045*soft+.05*mid+.035*fine).clip(.6,1.08)
    F.c=F.c*(1-a[...,None])+np.array([.97,.97,.98],np.float32)*t[...,None]*a[...,None]; F.m=np.maximum(F.m*(1-a),a*.64); F.r=F.r*(1-a)+(.33+.035*mid+.02*fine).clip(.22,.5)*a; F.z=F.z*(1-M_)+(.40+.05*mid+.03*fine)*M_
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
SHY,GEM=.24,.42   # 银环离交界多远；菱形银徽顺着烟身量多长。跟 slim.js 一样
def gem(F,w,SC,at):   # 菱形银徽：原图的明暗当高低和新旧用，凹的地方黑，凸的地方亮。头朝银嘴
    im=Image.open(V+'crest-tile.webp'); h=round(GEM*SC); im=im.resize((round(h*im.width/im.height),h),Image.LANCZOS); a=np.rot90(np.asarray(im,np.float32)/255,-1); l=a[...,:3].mean(-1); al=a[...,3]; lo,hi=np.percentile(l[al>.9],[4,96]); g=((l-lo)/(hi-lo)).clip(0,1); g=g*g*(3-2*g)
    x0=round(at*SC-a.shape[1]/2); rows=(np.arange(a.shape[0])-a.shape[0]//2)%w; ix=np.ix_(rows,np.arange(x0,x0+a.shape[1])); k=al[...,None]
    F.c[ix]=F.c[ix]*(1-k)+((.03+.86*g)[...,None]*np.array([.97,.96,.94]))*k; F.m[ix]=F.m[ix]*(1-al)+(.60+.28*g)*al; F.r[ix]=F.r[ix]*(1-al)+(.52-.14*g)*al; F.z[ix]=F.z[ix]*(1-al)+(.80+.55*g)*al
THIN=.0016   # 字的笔画每边收进去多少厘米
def thin(o,px):   # 笔画收细，最细的地方留住不断
    d=nd.distance_transform_edt(o>.5)-.5; keep=nd.maximum_filter(d,round(px*3)|1)<=px*1.6; return np.where(keep,o,smooth(px-.8,px+.8,d)).astype(np.float32)
def cig(name='/tmp/v120/tex/cig',SC=600,dia=.60,body=5.30,tip=10.60,t='CASTLE DIMITRESCU'):
    # 位置照 real/open.jpg 和元梁放大的那张：滤嘴纸从 body 开始，先空一小截黑的，再是银环，接着就是字，后面三分之一什么都没有
    K=(dia/.42)**.65; hw=.13*K; ring=body+SHY+.131*K; tx=ring+GEM/2+.15; te=body+.670*(tip-body)   # K 是银环和银嘴小箍放大多少，SHY 是银环离交界多远，都跟 slim.js 同一个数
    n=round(12*SC); w=round(np.pi*dia*SC); rg=np.random.default_rng(5); x=(np.arange(n)+.5)/SC; N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=(w,n)).astype(np.float32),q,mode='wrap'))
    c=np.zeros((w,n,3),np.float32); m=np.zeros((w,n),np.float32); r=np.full((w,n),.6,np.float32); z=np.zeros((w,n),np.float32)
    # 黑烟纸：发灰的炭黑，一点不反光。纸薄，被烟丝顶得不平，东一块西一块地皱，皱的地方棱子磨得发亮一点。背面一条搭口
    a=x<body; lo,hi=fibres(w,n,SC,body); sp=N(3.2,4.6); cloud=N(60,90); lump=N(34,80); bil=lambda *q:1-np.abs(N(*q)).clip(0,2)/2   # bil：揉过的纸那种尖棱，粗细三层叠起来
    wr=bil(22,40)**3*1.0+bil(11,19)**3*.55+bil(5.5,9)**3*.28; wr=(wr-wr.mean())/wr.std(); pat=smooth(.55,1.7,N(46,95)); amp=.16+.95*pat; edge=(wr-nd.gaussian_filter(wr,(5,8),mode='wrap'))
    yy_=np.arange(w)-w//2; seam=nd.gaussian_filter(np.where((yy_>=0)&(yy_<.11*SC),1,0).astype(np.float32)[:,None],(1.2,0))
    tone=1+.045*cloud+.045*sp+.17*hi-.15*lo+.06*seam+amp*(.05*wr+.10*edge)
    c[:,a]=(np.array([.199,.199,.209],np.float32)*tone[...,None].clip(.55,1.55))[:,a]; r[:,a]=(.94-.10*pat*smooth(.6,2,wr))[:,a]
    z[:,a]=(np.clip(lump,-1.4,2.0)*.30+sp*.06+hi*.14-lo*.08+amp*wr*.40+seam*.16)[:,a]
    # 滤嘴纸：纯黑，平的，压过一道哑膜，只有很宽很软的一片光。贴在烟纸外面，所以交界是齐齐的一道边
    a=(x>=body)&(x<tip); fine2=N(3.0,3.4); big=N(26,52); c[:,a]=np.array([.040,.042,.050])*(1+.03*fine2[:,a]+.03*cloud[:,a]).clip(.7,1.3)[...,None]; r[:,a]=.60+fine2[:,a]*.012; z[:,a]=.75+big[:,a]*.014+fine2[:,a]*.014
    d=np.abs(x-body)<.004; c[:,d]*=.55
    # 旧银：发灰发暗，一块一块的深浅不匀，缝里和箍边积着黑，细细的划痕
    bl,md,gr,sc_=N(46,60),N(13,17),N(2.2,2.6),N(1.1,30); X=np.broadcast_to(x[None],(w,n)); g=lambda q,s_:np.exp(-((X-q)/(s_*K))**2)
    def old(a,crev):   # a 哪几列，crev 积垢多深 0 到 1
        t=np.clip(.30+.050*bl[:,a]+.060*md[:,a]+.055*gr[:,a]+crev[:,a]*.60,0,1); hi=np.array([.70,.695,.675]); lo=np.array([.075,.068,.058]); c[:,a]=hi*(1-t[...,None])+lo*t[...,None]; c[:,a]*=(1+.05*sc_[:,a])[...,None].clip(.8,1.2)
        m[:,a]=1-.25*t; r[:,a]=(.40+.24*t+.02*sc_[:,a]).clip(.34,.75); z[:,a]=.75+sc_[:,a]*.014+gr[:,a]*.022+md[:,a]*.03-t*.06
    # 银嘴：新的、干净的哑银。顺着长边极细的拉丝，光是柔的一片，不照人；箍根那道缝里压一点点暗
    a=x>=tip; br_,br2=N(1.3,90),N(3.2,160); sh=np.clip(g(tip+.140*K,.020)*.62+g(tip,.012)*.5,0,1)[:,a]
    c[:,a]=np.array([.640,.640,.645])*((1+.030*br_[:,a]+.028*br2[:,a])*(1-.55*sh))[...,None]; m[:,a]=1; r[:,a]=(.47+.012*br_[:,a]+.08*sh).clip(.42,.62); z[:,a]=.42+br_[:,a]*.014+br2[:,a]*.010
    keep=[q.copy() for q in (c,m,r,z)]; yd=np.minimum(np.arange(w),w-np.arange(w))[:,None]/SC; end=yd-(GEM*.465*(1-np.abs(X-ring)/(GEM/2)).clip(0)+.05); on=smooth(-.004,.004,end)   # 银环两头顺着菱形的边收口，留一样宽的一道黑
    a=np.abs(x-ring)<hw; old(a,(g(ring-.058*K,.014)+g(ring+.058*K,.014)+g(ring-hw,.012)+g(ring+hw,.012))*1.15-.16-(g(ring-.094*K,.014)+g(ring+.094*K,.014)+g(ring,.022))*.16+.10*md+.9*np.exp(-(end/.012)**2))   # 小银环：鼓起来的，两边各一道圆棱，中间一道；缝里黑。高低在 slim.js 的形状里
    for q,was in zip((c,m,r,z),keep): k=on[...,None] if q.ndim==3 else on; q[:,a]=(q*k+was*(1-k))[:,a]
    F=Face(.01,.01); F.c,F.z,F.m,F.r=c,z,m,r
    cap=.108; gap=.5
    for _ in range(4): gap*=1+(((te-tx)*SC/word(t,cap*SC/S,gap,.75)[2])-1)*1.9   # 字距调到正好从 tx 到 te
    o,b,tw_=word(t,cap*SC/S,gap,.75); o=thin(o,THIN*SC); ys=np.where(o.max(1)>.4)[0]; cy=b-cap*SC/2; o=o[:, :round(tw_+.1*SC)]; M_=np.zeros((w,n),np.float32); x0=round(tx*SC); yy=np.arange(o.shape[0])-round(cy)
    for i,y in enumerate(yy): M_[y%w,x0:x0+o.shape[1]]=np.maximum(M_[y%w,x0:x0+o.shape[1]],o[i])
    print('字 %.2f 到 %.2f 厘米，字距 %.2f'%(x0/SC,x0/SC+tw_/SC,gap)); foil(F,M_,SC); gem(F,w,SC,ring)
    F.c=np.clip(F.c,0,1); F.save(name); return F
def ready(F,out=V+'ready/',long=4096):   # 转成应用的方向：竖着放，顶上是银嘴，印字在正中那一列
    turn=lambda a:np.rot90(np.roll(a,a.shape[0]//2,0),1); wide=round(long*F.c.shape[0]/F.c.shape[1])
    fit=lambda a:(resize(turn(a),wide,long)*255+.5).astype(np.uint8); zero=np.zeros_like(F.m)
    Image.fromarray(fit(F.c)).save(out+'slim-c.webp',quality=92,method=6)
    Image.fromarray(fit(np.stack([zero,F.r,F.m],-1))).save(out+'slim-f.webp',quality=92,method=6)
    Image.fromarray(fit((F.z/3.2+.5).clip(0,1))).convert('RGB').save(out+'slim-h.webp',quality=92,method=6)
if __name__=='__main__': ready(cig())
