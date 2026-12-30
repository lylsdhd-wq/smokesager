# VA-11 HALL-A 烟盒正面的六款试版（options.webp 是拍出来的样子，编号对应 p1 到 p6）。图都是元梁给的原图，只裁、放、调明暗，字是排版
# python3 packs.py p1 → /tmp/va/p1/ 里出 c（颜色）、f（箔）、r（起鼓）三张整版。定了哪款，就照这里的数字写进 src/themes/
from comp import *
from PIL import Image, ImageDraw, ImageFont
import sys
F=A; LUM=np.array([.114,.587,.299],np.float32); BAY=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],np.float32)/16+1/32
RED,BLU,GRN='#e2223c','#4a82de','#7ece3c'
FRONT=((X>0)&(X<W)&(Y>0)&(Y<H)).astype(np.float32); LEFT=((X<0)&(Y>0)&(Y<H)).astype(np.float32); RIGHT=((X>W)&(X<W+D)&(Y>0)&(Y<H)).astype(np.float32); BODY=np.maximum(np.maximum(FRONT,LEFT),RIGHT); TOP=((Y<0)&(X>0)&(X<W)).astype(np.float32)
def dither(m,cell): # 浓度变成一格一格的像素
    i=np.floor((X+D)/cell).astype(int); j=np.floor((Y+D)/cell).astype(int); cy=np.clip(((j+.5)*cell*S).astype(int),0,CH-1); cx=np.clip(((i+.5)*cell*S).astype(int),0,CW-1); return (m[cy,cx]>BAY[j%4,i%4]).astype(np.float32)
def duo(c,lo,hi): l=(c@LUM)[...,None]; return hexc(lo)*(1-l)+hexc(hi)*l
def key(im,rgb,t0=.10,t1=.30): d=np.sqrt(((im[...,:3]-np.array(rgb[::-1],np.float32)/255)**2).sum(-1)); return np.clip((d-t0)/(t1-t0),0,1)
def words(t,x,y,cap,font,align='l',track=0.,K=6): # y：大写字母的顶。返回整张大小的蒙版和字宽
    f=ImageFont.truetype(F+font+'.ttf',1000); b=f.getbbox('H',anchor='ls'); px=S*K; f=ImageFont.truetype(F+font+'.ttf',round(cap*px/(b[3]-b[1])*1000)); ws=[f.getlength(c)+track*px for c in t]; w=sum(ws)-track*px; h=round(cap*1.6*px); im=Image.new('L',(int(w)+20,h),0); d=ImageDraw.Draw(im); q=0
    for c,a in zip(t,ws): d.text((10+q,cap*1.25*px),c,255,font=f,anchor='ls'); q+=a
    m=np.asarray(im).astype(np.float32)/255; w/=px; x0=x-10/px-(w if align=='r' else w/2 if align=='c' else 0); _,a=paste(np.dstack([m*0,m*0,m*0,m]),x0,y-.25*cap,im.width/px); return a,w
from scipy.ndimage import distance_transform_edt
sprite=lambda n:cv2.imread(A+f'glass-{n}.webp',-1).astype(np.float32)/255 # 酒单 PDF 里的原版像素杯，一格一个像素
def glass(p,n,x,y,cell=4,align='c'): # x：中线（或左边），y：杯底；cell：一格几个印刷像素
    s=np.repeat(np.repeat(sprite(n),cell,0),cell,1); h,w=s.shape[:2]; X0=round((x+D)*S)-(w//2 if align=='c' else w if align=='r' else 0); Y0=round((y+D)*S)-h; a=np.zeros((CH,CW),np.float32); C=np.zeros((CH,CW,3),np.float32); a[Y0:Y0+h,X0:X0+w]=s[...,3]; C[Y0:Y0+h,X0:X0+w]=s[...,:3]; p.over(C,a); p.flat(a); p.up(a*.5); return w/S,h/S
def bayer(n):
    m=np.zeros((1,1),np.float32)
    while m.shape[0]<n: m=np.block([[4*m,4*m+2],[4*m+3,4*m+1]])
    return (m+.5)/m.size
B8=bayer(8); IY,IX=np.mgrid[0:CH,0:CW]
def cells(c,a,n): # 整张按 n 个印刷像素一格取平均，再放回原大小；透明的地方一刀切，边是一格一格的
    h,w=CH//n*n,CW//n*n; pm=np.dstack([c*a[...,None],a])[:h,:w]; q=cv2.resize(pm,(w//n,h//n),interpolation=cv2.INTER_AREA); al=q[...,3]; col=q[...,:3]/np.maximum(al,1e-3)[...,None]; col=col+(col-cv2.GaussianBlur(col,(0,0),1.))*.9; o=np.zeros((CH,CW,4),np.float32); o[:h,:w]=np.repeat(np.repeat(np.dstack([col.clip(0,1),(al>.5).astype(np.float32)]),n,0),n,1); return o[...,:3],o[...,3]
def melt(p,c,a,n,y0,y1,mid,deep,faint): # 人往下化进盒色里。从上到下四层：原色、偏盒色、同色深浅、淡淡的一层；相邻两层之间用 8×8 的网点过渡，格子跟酒杯的像素一样大
    pc,pa=cells(c,a,n); v=3*ss(y0,y1,((IY//n)*n+n/2)/S-D); v=np.where(FRONT>0,v,3.); k=np.floor(v); lev=np.clip(k+(v-k>B8[(IY//n)%8,(IX//n)%8]),0,3); d1,d2=duo(pc,*deep),duo(pc,*faint)
    p.over(d2,pa*BODY*(lev==3)); p.over(d1,pa*BODY*(lev==2)*.92); p.over(pc*(1-mid)+d1*mid,pa*BODY*(lev==1)); p.over(c,a*BODY*(lev==0)); p.up(a*(lev==0)*FRONT*.10)
def fizz(p,a,n,y0,y1,num=80,reach=.60,seed=11,cols=('#ffffff','#d6effc','#9fd8f5')): # 小气泡：只有浅色，贴着身体的边往上冒，越远越少越小
    pa=cells(np.zeros((CH,CW,3),np.float32),a,n)[1]; H_,W_=CH//n,CW//n; A=pa[:H_*n:n,:W_*n:n]>.5; d=distance_transform_edt(~A)*n/S; gy=((np.arange(H_)*n+n/2)/S-D)[:,None]; gx=((np.arange(W_)*n+n/2)/S-D)[None]; below=np.zeros_like(d)
    for k in range(1,int(.9*S/n)): below[:-k]=np.maximum(below[:-k],(A[k:]*(1-k/(.9*S/n))).astype(np.float32)) # 正下方不远有身体的地方，气泡从那里冒上来
    w=(d>.04)*np.exp(-d/(reach*.4))*(d<reach)*ss(y0-1.15,y0+.2,gy)*ss(y1-.30,y1-.75,gy)*(gx>.12)*(gx<W-.16)*(.15+below); w=w/w.sum(); rng=np.random.default_rng(seed); got=[]
    for idx in rng.choice(w.size,size=num*6,replace=False,p=w.ravel()):
        j,i=divmod(int(idx),W_); 
        if len(got)>=num: break
        if any(abs(j-q[0])<3 and abs(i-q[1])<3 for q in got): continue
        z=2 if rng.random()<.22 and d[j,i]<.28 else 1; 
        if A[j:j+z,i:i+z].any(): continue
        got.append((j,i)); c=cols[min(2,int(rng.random()*1.2+d[j,i]/reach*2.2))]; m=np.zeros((CH,CW),np.float32); m[j*n:(j+z)*n,i*n:(i+z)*n]=1; p.over(c,m)
def flat(p,c,x,y,w,foil=False,up=.6):
    _,a=paste(rd('logo-f'),x,y,w); p.over(c,a); p.flat(a); p.up(a*up); p.foil(a) if foil else None; return a
def neon(p,x,y,w,holo=True,tag=False): # 彩色像素标志；天蓝的描边做镭射，转起来像灯管
    q=rd('logo-c'); q=q if tag else q[300:]; c,a=paste(q,x,y,w); p.over(c,a); p.flat(a); cy=((c[...,0]>.62)&(c[...,1]>.5)&(c[...,2]<.55)).astype(np.float32)*a; p.up(a*.45)
    if holo: p.holo(G(cy,.6))
    return a
T=dict(film='matte',amt=.42)
INKB='#0c0a10'; NAME=dict(font='bebas',track=.02)
def p1(ly=.78,n=4,y0=4.10,y1=5.72):
    B='#46a7de'; p=Pack(B); k,cx,cy=215,3.05,2.90; im=rd('float'); c,a=paste(im,cx-1050/k,cy-625/k,im.shape[1]/k); melt(p,c,a,n,y0,y1,.40,('#1c5f96','#b4e0f7'),('#3390ca','#74c3ed')); fizz(p,a,n,y0,y1)
    wine=((c[...,2]>.7)&(c[...,1]<.35)&(c[...,0]<.45)&(X<1.4)&(Y<3.2)).astype(np.float32)*a; p.foil(G(wine,.5)); flat(p,'#ee1c56',.42,ly,4.66,foil=True); w,h=glass(p,'fairy',.42,ly+.257,align='l'); t,_=words('BLUE FAIRY 8',.42+w+.085,ly-.275,.205,**NAME); p.over(INKB,t); flat(p,'#ee1c56',.95,-1.55,3.6,foil=True)
    p.save('p1',dict(ink=INKB,glow=B,edge=.03,blur=.5,mark=INKB,gild=.28,fixed=dict(kana='ヴァルハラ・ブルーフェアリー・8'),look=dict(base=B,**T)))
def p2(ly=.78,n=4,y0=4.10,y1=5.72):
    B='#f01e5b'; p=Pack(B); k,cx,cy=163,2.45,2.82; im=rd('red').copy(); im[...,3]=key(im,(240,30,91)); im[:,1300:,3]=0; c,a=paste(im,cx-500/k,cy-460/k,im.shape[1]/k); melt(p,c,a,n,y0,y1,.40,('#8f0b34','#ffc6d6'),('#c81048','#f8658f')); fizz(p,(a>.5).astype(np.float32),n,y0,y1,cols=('#ffffff','#ffdbe5','#ff9dba'))
    wine=((c[...,1]>.6)&(c[...,2]<.5)&(c[...,0]<.5)&(X>4)&(Y<3.2)).astype(np.float32)*a; p.foil(G(wine,.5)); flat(p,INKB,.42,ly,4.66); w,h=glass(p,'sugar',4.83,ly+.257); t,_=words('SUGAR RUSH 8',4.83-w/2-.085,ly-.275,.205,align='r',**NAME); p.over(INKB,t); flat(p,INKB,.95,-1.55,3.6)
    p.save('p2',dict(ink=INKB,glow=B,edge=.03,blur=.5,mark=INKB,gild=.28,fixed=dict(kana='ヴァルハラ・シュガーラッシュ・8'),look=dict(base=B,**T)))
def p3(k=158,hy=1.52,cx=2.76,sk=171):
    B='#1a0a15'; p=Pack(B); s=rd('scene'); f=rd('walk'); x0=2.75-848/sk; y0=hy-470/sk; c,a=paste(s,x0,y0,s.shape[1]/sk); dim=.30+.58*ss(1.3,3.0,Y)*ss(8.4,5.4,Y); dim=np.where((X<0)|(X>W),.34,dim)[...,None]; edge=ss(-D,-D+.5,X)*ss(W+D,W+D-.4,X); p.over(c*dim+hexc(B)*(1-dim)*.6,a*BODY*edge)
    gl,ga=paste(f,cx-825/k,hy-48/k,f.shape[1]/k); g=G(ga,10); p.C*=(1-(g*(1-ga)*.45*FRONT)[...,None]); low=1-.30*ss(5.4,6.6,Y); p.over(gl*low[...,None],ga*FRONT); p.up(ga*FRONT*.08)
    neon(p,.3,.72,4.9); w,h=glass(p,'moon',.37,.976,align='l'); t,_=words('MOONBLAST 8',.37+w+.09,.47,.20,'vt',track=.03); p.over('#a5dfe6',t); neon(p,.85,-1.72,3.8)
    p.save('p3',dict(ink='#f4eef2',glow='#12060f',edgeInk='#12060f',edge=.09,blur=.6,mark='#f4eef2',fixed=dict(kana='ヴァルハラ・ムーンブラスト・8'),look=dict(base=B,**T)))
def p4(k=222,x0=176,dy=1.24):
    B='#0b0614'; p=Pack(B); im=rd('bar').copy(); h,w=im.shape[:2]; im[...,3]*=np.clip(np.arange(h)/190,0,1)[:,None]**1.2*np.clip(np.arange(w)/170,0,1)[None]**1.2; c,a=paste(im,-x0/k,dy,w/k); fall=(1-.40*ss(5.3,6.8,Y))*np.where(X>W,.80,1); c=np.clip(c**.86*1.16,0,1); p.over(c*fall[...,None],a*BODY)
    liq=np.zeros_like(X)
    for u,v,rx,ry in ((295,812,56,38),(263,934,58,38),(436,900,58,42)): liq=np.maximum(liq,np.clip((1-np.hypot((X-(u-x0)/k)*k/rx,(Y-dy-v/k)*k/ry))*12,0,1))
    p.up(liq*.8*(X>0)); neon(p,.3,.72,4.9); w,h=glass(p,'moon',.37,.976,align='l'); t,_=words('MOONBLAST 8',.37+w+.09,.47,.20,'vt',track=.03); p.over('#a5dfe6',t); neon(p,.85,-1.72,3.8)
    p.save('p4',dict(ink='#f4eef8',glow='#070310',edgeInk='#070310',edge=.09,blur=.7,mark='#f4eef8',fixed=dict(kana='ヴァルハラ・ムーンブラスト・8'),look=dict(base=B,**T)))
def p5(k=163,x0=1372,y=4.38):
    B='#5fafba'; C='#f6efd6'; p=Pack(B); im=rd('smoke').copy(); im[...,3]=key(im,(95,175,186),.06,.20); c,a=paste(im,-x0/k,0,im.shape[1]/k); low=1-.22*ss(5.4,6.4,Y); p.over(c*low[...,None],a*FRONT); sm=a*FRONT*(c.min(-1)>.6)*(X<2.4)*(Y<4.4); p.up(sm*.7)
    flat(p,C,.42,y,4.66); w,h=glass(p,'spike',5.08,.88,align='r'); t,_=words('CREVICE SPIKE 8',5.08-w-.09,.675,.205,align='r',**NAME); p.over('#1d1a33',t); flat(p,C,.95,-1.55,3.6)
    p.save('p5',dict(ink='#1d1a33',words='#fbf6e6',glow='#1d1a33',edgeInk='#1d1a33',edge=.10,blur=.35,mark='#1d1a33',fixed=dict(kana='ヴァルハラ・クレヴァススパイク・8'),look=dict(base=B,**T)))
def p6(d=4.70,y=.80):
    B='#f5f2ea'; p=Pack(B); c,a=paste(rd('round'),(W-d)/2,y,d); p.over(c,a); p.up(a*.35); w,h=glass(p,'sugar',.40,.88,align='l'); t,_=words('SUGAR RUSH 8',.40+w+.085,.60,.205,**NAME); p.over('#e01424',t); flat(p,'#e01424',.95,-1.55,3.6)
    p.save('p6',dict(ink='#17131a',glow=B,edge=.02,blur=.3,mark='#e01424',fixed=dict(kana='ヴァルハラ・シュガーラッシュ・8'),look=dict(base=B,**T)))
if __name__=='__main__':
    for n in sys.argv[1:]: globals()[n]()
