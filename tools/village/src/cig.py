# 细烟摊平的贴图。0 是点火那头，第 0 行是印字那面的正中（字跨在贴图上下两条边上）。   python3 cig.py
# 4.85 厘米处一圈脏银环：前面是哑光黑烟纸，后面是又黑又滑的纸，末尾 2.3 厘米是干净的拉丝哑银嘴
from lib import *
from hide import grain
from title import word
def flow(F,M_,SC,x0,wd,seed=7,g=.0062):   # 烫银流沙：字是一粒粒细银砂铺的，每粒朝的方向不一样，转起来一闪一闪；砂子顺着字斜着流，有密有疏
    from scipy.spatial import cKDTree
    R_=round(.14*SC); H=M_.shape[0]; rows=np.r_[H-R_:H,0:R_]; cols=np.s_[x0-12:x0+wd+12]; m=M_[rows][:,cols]; h_,w_=m.shape; rg=np.random.default_rng(seed); yy,xx=np.mgrid[0:h_,0:w_]/SC
    nx,ny=int((w_/SC+.05)/g),int((h_/SC+.05)/g); gx,gy=np.meshgrid(np.arange(nx),np.arange(ny)); px=(gx+rg.uniform(-.1,1.1,gx.shape)).ravel()*g; py=(gy+rg.uniform(-.1,1.1,gx.shape)).ravel()*g; d,i=cKDTree(np.c_[px,py]).query(np.c_[xx.ravel(),yy.ravel()],k=2,workers=4); e=(d[:,1]-d[:,0]).reshape(h_,w_)/g; i=i[:,0]
    n=px.size; tx,ty=rg.normal(size=(2,n))*.34; lv=rg.random(n); w1=rg.uniform(0,6.28,3); u=(px*.55-py*2.4); fl=.5+.5*np.sin(u*5.2+w1[0]+1.1*np.sin(px*3.1+w1[1])+.6*np.sin(py*30+px*2)); q=lambda v:v[i].reshape(h_,w_)   # fl：流动的密和疏
    hot=lv<(.05+.17*fl); tl=np.where(hot,1.0,.30); br=np.where(hot,1.35,(.74+.30*rg.random(n))*(.62+.50*fl))   # 底是一层匀的银，上面撒着亮砂；砂子多的地方亮，少的地方沉下去
    a=m; gap=np.clip(e/.20,0,1); ox=(xx.ravel()-px[i]).reshape(h_,w_); oy=(yy.ravel()-py[i]).reshape(h_,w_)
    col=np.array([.93,.93,.95],np.float32)*q(br)[...,None]*(.72+.28*gap)[...,None]; zz=(q(tx*tl)*ox+q(ty*tl)*oy)/.0045+.30
    ix=np.ix_(rows,np.arange(F.c.shape[1])[cols]); F.c[ix]=F.c[ix]*(1-a[...,None])+col*a[...,None]; F.m[ix]=np.maximum(F.m[ix]*(1-a),a); F.r[ix]=F.r[ix]*(1-a)+(.30+.10*q(rg.random(n))-.14*q(hot*1.))*a; F.z[ix]=F.z[ix]*(1-m)+(.42+zz)*m
def cig(name='/tmp/v120/tex/cig',SC=600,dia=.60,ring=4.85,tip=9.70,tx=None,cap=.128,gap=.52,t='CASTLE DIMITRESCU'):   # tx：字从哪开始，不写就在黑滤嘴正中间
    K=(dia/.42)**.65   # 银环和小箍跟着粗细放大，跟 slim.js 的 K 是同一个数
    n=round(12*SC); w=round(np.pi*dia*SC); rg=np.random.default_rng(5); x=(np.arange(n)+.5)/SC; N=lambda *q:(lambda v:v/v.std())(nd.gaussian_filter(rg.normal(size=(w,n)).astype(np.float32),q,mode='wrap')); fine,big=N(1.4,48),N(26,52)
    c=np.zeros((w,n,3),np.float32); m=np.zeros((w,n),np.float32); r=np.full((w,n),.6,np.float32); z=np.zeros((w,n),np.float32)
    a=x<ring; fb2=N(2.0,18); sp=N(4.4,6.4); lump=N(40,90)   # 银环前面：卡比龙那种哑光的黑烟纸，干干的，细纸纹，里面烟丝顶出一点不平
    lp=np.clip(lump,-.6,2.2)+.35*N(16,34); z[:,a]=fb2[:,a]*.085+sp[:,a]*.075+lp[:,a]*.42; c[:,a]=np.array([.088,.090,.097])*(1+.09*fb2[:,a]+.07*sp[:,a]+.07*lump[:,a]).clip(.5,1.5)[...,None]; r[:,a]=.68+.02*sp[:,a]
    a=(x>=ring)&(x<tip); c[:,a]=(.0135,.0135,.015); r[:,a]=.35+fine[:,a]*.010; z[:,a]=.42+big[:,a]*.015   # 银环后面：包滤嘴的那种，又黑又滑
    # 旧银：发灰发暗，一块一块的深浅不匀，缝里和箍边积着黑，细细的划痕
    bl,md,gr,sc_=N(46,60),N(13,17),N(2.2,2.6),N(1.1,30); X=np.broadcast_to(x[None],(w,n))
    def old(a,crev):   # a 哪几列，crev 积垢多深 0 到 1
        t=np.clip(.30+.050*bl[:,a]+.060*md[:,a]+.055*gr[:,a]+crev[:,a]*.60,0,1); hi=np.array([.70,.695,.675]); lo=np.array([.075,.068,.058]); c[:,a]=hi*(1-t[...,None])+lo*t[...,None]; c[:,a]*=(1+.05*sc_[:,a])[...,None].clip(.8,1.2)
        m[:,a]=1-.25*t; r[:,a]=(.40+.24*t+.02*sc_[:,a]).clip(.34,.75); z[:,a]=.42+sc_[:,a]*.014+gr[:,a]*.022+md[:,a]*.03-t*.06
    g=lambda q,s_:np.exp(-((X-q)/(s_*K))**2)
    # 银嘴：新的、干净的哑银。顺着长边极细的拉丝，光是柔的一片，不照人；箍根那道缝里压一点点暗
    a=x>=tip; br_,br2=N(1.3,90),N(3.2,160); sh=np.clip(g(tip+.140*K,.020)*.62+g(tip,.012)*.5,0,1)[:,a]
    c[:,a]=np.array([.68,.675,.67])*((1+.045*br_[:,a]+.030*br2[:,a])*(1-.62*sh))[...,None]; m[:,a]=1; r[:,a]=(.40+.014*br_[:,a]+.10*sh).clip(.36,.6); z[:,a]=.42+br_[:,a]*.022+br2[:,a]*.012
    hw=.13*K; a=np.abs(x-ring)<hw; old(a,(g(ring-.058*K,.014)+g(ring+.058*K,.014)+g(ring-hw,.012)+g(ring+hw,.012))*1.15-.16-(g(ring-.094*K,.014)+g(ring+.094*K,.014)+g(ring,.022))*.16+.10*md)   # 小银环：鼓起来的，两边各一道圆棱，中间一道；缝里黑。高低在 scene.py 的模型里
    F=Face(.01,.01); F.c,F.z,F.m,F.r=c,z,m,r
    o,b,tw_=word(t,cap*SC/S,gap,.75); ys=np.where(o.max(1)>.4)[0]; cy=b-cap*SC/2; o=o[:, :round(tw_+.1*SC)]; M_=np.zeros((w,n),np.float32); tx=(ring+hw+tip-tw_/SC)/2 if tx is None else tx; x0=round(tx*SC); yy=(np.arange(o.shape[0])-round(cy))
    for i,y in enumerate(yy): M_[y%w,x0:x0+o.shape[1]]=np.maximum(M_[y%w,x0:x0+o.shape[1]],o[i])
    print('字宽 %.2f 厘米，到 %.2f'%(tw_/SC,x0/SC+tw_/SC)); flow(F,M_,SC,x0,o.shape[1]); F.c=np.clip(F.c,0,1); F.save(name); return F
def ready(F,out=V+'ready/',long=4096):   # 转成应用的方向：竖着放，顶上是银嘴，印字在正中那一列
    turn=lambda a:np.rot90(np.roll(a,a.shape[0]//2,0),1); wide=round(long*F.c.shape[0]/F.c.shape[1])
    fit=lambda a:(resize(turn(a),wide,long)*255+.5).astype(np.uint8); zero=np.zeros_like(F.m)
    Image.fromarray(fit(F.c)).save(out+'slim-c.webp',quality=92,method=6)
    Image.fromarray(fit(np.stack([zero,F.r,F.m],-1))).save(out+'slim-f.webp',quality=92,method=6)
    Image.fromarray(fit((F.z/3.2+.5).clip(0,1))).convert('RGB').save(out+'slim-h.webp',quality=92,method=6)
if __name__=='__main__': ready(cig())
