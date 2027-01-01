# 六面展开图（横版）：合页边、正面、前侧面、背面从上到下，两头贴在正面左右；最底下是烟支摊平；右边一列是盖子里面、黑纸片、说明卡两面
from faces import *; from hide import shade
from multiprocessing.pool import ThreadPool
D='/tmp/v120/tex/1/'; K=95; g=.32
def o(a):
    n,w,h,rot=a; F=Face.__new__(Face); cg=n=='../cig'; sz=(round(w*K*2),round(h*K*2)); R=lambda i: i.resize(sz,Image.LANCZOS)
    F.c=np.asarray(R(Image.open(D+n+'_c.png').convert('RGB')),np.float32)/255; mr=np.asarray(R(Image.open(D+n+'_mr.png').convert('RGB')),np.float32)/255; F.m,F.r=mr[...,0],mr[...,1]
    F.c=np.clip(F.c*(1+.55*F.m[...,None]),0,1)
    F.z=np.asarray(R(Image.fromarray((np.asarray(Image.open(D+n+'_z.png')).astype(np.float32)/65535*4-2),'F')))
    if cg: F.c,F.m,F.r,F.z=[np.roll(v,v.shape[0]//2,axis=0) for v in (F.c,F.m,F.r,F.z)]   # 印字转到正中
    im=shade(F).resize((round(w*K),round(h*K)),3).point(lambda v:min(255,int(v*1.18))); return im.rotate(rot,expand=True) if rot else im
J=[('spine',L,T,0),('front',L,W,0),('open',L,T,0),('back',L,W,0),('end1',W,T,90),('end0',W,T,-90),('lidin',L-.17,W-.17,0),('flap',12.05,5.75,0),('card_jp',10.95,5.06,0),('card_en',10.95,5.06,0),('../cig',12,1.32,0)]
q=dict(zip([j[0] for j in J],ThreadPool(4).map(o,J))); x0=g*2+T; W_=x0+L+g+T+g*2+L+g; ys=[g,g*2+T,g*3+T+W,g*4+2*T+W]; H_=ys[3]+W+g
hr=(5.75+5.06*2+W-.17); H2=hr+g*5; H_=max(H_,H2); im=Image.new('RGB',(round(W_*K),round(H_*K)),(74,66,60)); put=lambda n,x,y: im.paste(q[n],(round(x*K),round(y*K)))
CG=1.32; dy=(H_-(ys[3]+W+g*3+CG+g))/2; put('../cig',x0+(L-12)/2,ys[3]+W+g*3+dy)
for n,y in zip(('spine','front','open','back'),ys): put(n,x0,y+dy)
put('end1',g,ys[1]+dy); put('end0',x0+L+g,ys[1]+dy); xr=x0+L+g+T+g*2; gg=(H_-hr)/5; y=gg
for n,h in (('lidin',W-.17),('flap',5.75),('card_jp',5.06),('card_en',5.06)): put(n,xr+(L-q[n].width/K)/2,y); y+=h+gg
im.save('/tmp/v120/flat_1.png'); print(im.size)
