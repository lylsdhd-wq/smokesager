# 细烟摊平的贴图。0 是点火那头，第 0 行是印字那面的正中（字跨在贴图上下两条边上）。   python3 cig.py
# 前 5.3 厘米是哑光黑烟纸，接着 5.3 厘米是黑滤嘴纸，末尾 1.4 厘米是干净的拉丝哑银嘴。银环是印在滤嘴纸上的一圈小家徽，离交界空开一点点
from lib import *
from title import word
def foil(F,M_,SC,seed=7):   # 烫银：薄薄一层银箔压在纸上，几乎不鼓。银面是匀的，只有压得轻重不一的一点点起伏，笔画边上偶尔缺一粒
    rg=np.random.default_rng(seed); N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=M_.shape).astype(np.float32),q,mode='wrap')); fine,mid,soft=N(1.3,1.3),N(5,8),N(26,60)
    a=M_*(1-.55*smooth(1.75,2.5,mid+.35*fine)); t=(.90+.045*soft+.05*mid+.035*fine).clip(.6,1.08)
    F.c=F.c*(1-a[...,None])+np.array([.97,.97,.98],np.float32)*t[...,None]*a[...,None]; F.m=np.maximum(F.m*(1-a),a*.64); F.r=F.r*(1-a)+(.33+.035*mid+.02*fine).clip(.22,.5)*a; F.z=F.z*(1-M_)+(.40+.05*mid+.03*fine)*M_
def crests(w,n,SC,at,high=.165,count=9):   # 一圈小家徽，立着，朝银嘴那头。印得这么小，只留外形和花瓣、叶子之间的黑缝
    a=np.asarray(Image.open(V+'crest-silver.webp'),np.float32)/255; l=a[...,:3].mean(-1); al=a[...,3]; ys,xs=np.where(al>.5); l,al=l[ys.min():ys.max()+1,xs.min():xs.max()+1],al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    q=20; loc=nd.gaussian_filter(l*al,q*3)/np.maximum(nd.gaussian_filter(al,q*3),1e-3); cut=smooth(-.10,-.02,nd.gaussian_filter(l,q*.35)-loc); m=al*cut; h=round(high*SC); wd=round(h*m.shape[1]/m.shape[0]); m=np.asarray(Image.fromarray(m,'F').resize((wd,h),Image.LANCZOS)).clip(0,1); m=np.rot90(m,-1)   # 转九十度：徽的头朝银嘴
    out=np.zeros((w,n),np.float32); x0=round(at*SC-m.shape[1]/2)
    for i in range(count):
        y0=round(w*i/count-m.shape[0]/2)
        for j in range(m.shape[0]): y=(y0+j)%w; out[y,x0:x0+m.shape[1]]=np.maximum(out[y,x0:x0+m.shape[1]],m[j])
    return out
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
THIN=.0016   # 字的笔画每边收进去多少厘米
def thin(o,px):   # 笔画收细，最细的地方留住不断
    d=nd.distance_transform_edt(o>.5)-.5; keep=nd.maximum_filter(d,round(px*3)|1)<=px*1.6; return np.where(keep,o,smooth(px-.8,px+.8,d)).astype(np.float32)
def cig(name='/tmp/v120/tex/cig',SC=600,dia=.60,body=5.30,tip=10.60,t='CASTLE DIMITRESCU'):
    # 位置都是照 real/open.jpg 和元梁放大的那张量的：滤嘴纸从 body 开始，先空一小截黑的，再是一圈徽，接着就是字，字占滤嘴一半多，后面三分之一什么都没有
    F_=tip-body; ring=body+.082*F_; tx=body+.130*F_; te=body+.670*F_; K=(dia/.42)**.65   # K 是银嘴小箍放大多少，跟 slim.js 同一个数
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
    g=lambda q,s_:np.exp(-((np.broadcast_to(x[None],(w,n))-q)/(s_*K))**2)
    # 银嘴：新的、干净的哑银。顺着长边极细的拉丝，光是柔的一片，不照人；箍根那道缝里压一点点暗
    a=x>=tip; br_,br2=N(1.3,90),N(3.2,160); sh=np.clip(g(tip+.140*K,.020)*.62+g(tip,.012)*.5,0,1)[:,a]
    c[:,a]=np.array([.640,.640,.645])*((1+.030*br_[:,a]+.028*br2[:,a])*(1-.55*sh))[...,None]; m[:,a]=1; r[:,a]=(.47+.012*br_[:,a]+.08*sh).clip(.42,.62); z[:,a]=.42+br_[:,a]*.014+br2[:,a]*.010
    F=Face(.01,.01); F.c,F.z,F.m,F.r=c,z,m,r
    cap=.108; gap=.5
    for _ in range(4): gap*=1+(((te-tx)*SC/word(t,cap*SC/S,gap,.75)[2])-1)*1.9   # 字距调到正好从 tx 到 te
    o,b,tw_=word(t,cap*SC/S,gap,.75); o=thin(o,THIN*SC); ys=np.where(o.max(1)>.4)[0]; cy=b-cap*SC/2; o=o[:, :round(tw_+.1*SC)]; M_=crests(w,n,SC,ring); x0=round(tx*SC); yy=np.arange(o.shape[0])-round(cy)
    for i,y in enumerate(yy): M_[y%w,x0:x0+o.shape[1]]=np.maximum(M_[y%w,x0:x0+o.shape[1]],o[i])
    print('字 %.2f 到 %.2f 厘米，字距 %.2f'%(x0/SC,x0/SC+tw_/SC,gap)); foil(F,M_,SC)
    F.c=np.clip(F.c,0,1); F.save(name); return F
def ready(F,out=V+'ready/',long=4096):   # 转成应用的方向：竖着放，顶上是银嘴，印字在正中那一列
    turn=lambda a:np.rot90(np.roll(a,a.shape[0]//2,0),1); wide=round(long*F.c.shape[0]/F.c.shape[1])
    fit=lambda a:(resize(turn(a),wide,long)*255+.5).astype(np.uint8); zero=np.zeros_like(F.m)
    Image.fromarray(fit(F.c)).save(out+'slim-c.webp',quality=92,method=6)
    Image.fromarray(fit(np.stack([zero,F.r,F.m],-1))).save(out+'slim-f.webp',quality=92,method=6)
    Image.fromarray(fit((F.z/3.2+.5).clip(0,1))).convert('RGB').save(out+'slim-h.webp',quality=92,method=6)
if __name__=='__main__': ready(cig())
