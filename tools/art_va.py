# VA-11 HALL-A 蓝盒的底图，都从 tools/va/ 里元梁给的图拼出来：只裁、放、调明暗，字是排版。cd tools && python3 art_va.py [输出目录]，然后照手册重出印张
#   wrap 整张展开的颜色，plate 同样大小的工艺版（红起鼓、绿烫箔、蓝镭射）；neck 开盖以后露出来的内衬；tape 拆封带；fore 盒盖里面的黑猫；logo 平的标志；foot 盒底那一块，喷码在手机上现印
# 六面怎么分（元梁定的）：正面 Jill 和口味，人只在正面、到边截断，不溢到侧边；背面是坐在吧台上那张，整面铺满，警示文白字；左侧一枚小标签；右侧爆珠说明；盒顶、盒底是彩色像素标志；盒盖里面整片黑，黑猫从烟后面探出来
# 坐标都是厘米，原点在正面左上角：左侧 x<0，右侧 x>5.5，背面 x>7.8，盒顶 y<0，盒底 y>8.8
import cv2, numpy as np, os, sys
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import distance_transform_edt
A=os.path.dirname(os.path.abspath(__file__))+'/va/'; O=(sys.argv[1] if len(sys.argv)>1 else A+'../../assets/va').rstrip('/')+'/'; F=A; os.makedirs(O,exist_ok=True)
S=160; W,H,D=5.5,8.8,2.3; CW,CH=round((2*(W+D))*S),round((H+2*D)*S); BX=D+W; BLUE='#46a7de'; INK='#0c0a10'; RED='#ee1c56'; ROSE='#f01e5b'; NIGHT='#0b0614' # ROSE：红盒那个玫红，小标签用它，正红跟蓝不搭
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s); hexc=lambda h:np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32); LUM=np.array([.114,.587,.299],np.float32)
IY,IX=np.mgrid[0:CH,0:CW]; X=((IX+.5)/S-D).astype(np.float32); Y=((IY+.5)/S-D).astype(np.float32); FRONT=((X>0)&(X<W)&(Y>0)&(Y<H)).astype(np.float32); BODY=FRONT; BACK=((X>BX)&(X<BX+W)&(Y>0)&(Y<H)).astype(np.float32); NAME=dict(font='bebas',track=.02); _c={}
def rd(n):
    if n not in _c: p=cv2.imread(A+n+'.webp',-1).astype(np.float32)/255; _c[n]=p if p.shape[2]==4 else np.dstack([p,np.ones(p.shape[:2],np.float32)])
    return _c[n]
def bayer(n):
    m=np.zeros((1,1),np.float32)
    while m.shape[0]<n: m=np.block([[4*m,4*m+2],[4*m+3,4*m+1]])
    return (m+.5)/m.size
B8=bayer(8)
def paste(p,x,y,w,h=None,bk=False,flip=False,rot=0): # 图 p（BGRA）左上角放到 (x,y)，宽 w 厘米。返回整张大小的颜色和透明
    if flip: p=p[:,::-1]
    h=h or w*p.shape[0]/p.shape[1]; pw,ph=max(1,round(w*S)),max(1,round(h*S)); q=p.copy(); q[...,:3]*=q[...,3:]; q=cv2.resize(q,(pw,ph),interpolation=cv2.INTER_AREA if pw<p.shape[1] else cv2.INTER_CUBIC)
    if rot: M=cv2.getRotationMatrix2D((pw/2,ph/2),rot,1); q=cv2.warpAffine(q,M,(pw,ph),flags=cv2.INTER_CUBIC)
    q=np.clip(q,0,1); ox=round((x+D+(D+W+0 if bk else 0))*S)+(round((0)*S)); oy=round((y+D)*S); C=np.zeros((CH,CW,3),np.float32); a=np.zeros((CH,CW),np.float32)
    x0,y0=max(0,ox),max(0,oy); x1,y1=min(CW,ox+pw),min(CH,oy+ph)
    if x1>x0 and y1>y0: t=q[y0-oy:y1-oy,x0-ox:x1-ox]; a[y0:y1,x0:x1]=t[...,3]; C[y0:y1,x0:x1]=t[...,:3]/np.maximum(t[...,3:],1e-4)
    return np.clip(C,0,1),a
class Pack:
    def __init__(s,base): s.C=np.ones((CH,CW,3),np.float32)*hexc(base); s.F=np.zeros((CH,CW),np.float32); s.O=s.F.copy(); s.R=s.F.copy(); s.base=base
    def over(s,c,a): s.C=s.C*(1-a[...,None])+(hexc(c) if isinstance(c,str) else c)*a[...,None]; return s
    def foil(s,a): s.F=np.maximum(s.F*(1-0*a),a); return s
    def holo(s,a): s.O=np.maximum(s.O,a); return s
    def up(s,a): s.R=np.maximum(s.R,a); return s
    def flat(s,a): s.F*=1-a; s.O*=1-a; s.R*=1-a; return s # 盖住下面的箔
    def light(s,c): s.C=1-(1-s.C)*(1-c); return s
    def lighten(s,c): s.C=np.maximum(s.C,c); return s
def duo(c,lo,hi): l=(c@LUM)[...,None]; return hexc(lo)*(1-l)+hexc(hi)*l
def words(t,x,y,cap,font,align='l',track=0.,K=6): # y：大写字母的顶。返回整张大小的蒙版和字宽
    f=ImageFont.truetype(F+font+'.ttf',1000); b=f.getbbox('H',anchor='ls'); px=S*K; f=ImageFont.truetype(F+font+'.ttf',round(cap*px/(b[3]-b[1])*1000)); ws=[f.getlength(c)+track*px for c in t]; w=sum(ws)-track*px; h=round(cap*1.6*px); im=Image.new('L',(int(w)+20,h),0); d=ImageDraw.Draw(im); q=0
    for c,a in zip(t,ws): d.text((10+q,cap*1.25*px),c,255,font=f,anchor='ls'); q+=a
    m=np.asarray(im).astype(np.float32)/255; w/=px; x0=x-10/px-(w if align=='r' else w/2 if align=='c' else 0); _,a=paste(np.dstack([m*0,m*0,m*0,m]),x0,y-.25*cap,im.width/px); return a,w
sprite=lambda n:cv2.imread(A+f'glass-{n}.webp',-1).astype(np.float32)/255 # 酒单里的原版像素杯，一格一个像素
def glass(p,n,x,y,cell=4,align='c'): # x：中线（或左边），y：杯底；cell：一格几个印刷像素
    s=np.repeat(np.repeat(sprite(n),cell,0),cell,1); h,w=s.shape[:2]; X0=round((x+D)*S)-(w//2 if align=='c' else w if align=='r' else 0); Y0=round((y+D)*S)-h; a=np.zeros((CH,CW),np.float32); C=np.zeros((CH,CW,3),np.float32); a[Y0:Y0+h,X0:X0+w]=s[...,3]; C[Y0:Y0+h,X0:X0+w]=s[...,:3]; p.over(C,a); p.flat(a); p.up(a*.5); return w/S,h/S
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
def flat(p,c,x,y,w,foil=False,up=.6): # 平的标志
    _,a=paste(rd('logo-f'),x,y,w); p.over(c,a); p.flat(a); p.up(a*up); p.foil(a) if foil else None; return a
def place(q,x0,y0): o=np.zeros((CH,CW)+q.shape[2:],np.float32); o[y0:y0+q.shape[0],x0:x0+q.shape[1]]=q; return o
def jp(p,t,x,y,size,c=INK,align='l',K=6): # 日文：y 是字面框的顶
    f=ImageFont.truetype(F+'jp.ttf',round(size*S*K)); w=f.getlength(t); im=Image.new('L',(int(w)+40,round(size*1.5*S*K)),0); ImageDraw.Draw(im).text((20,round(size*.12*S*K)),t,255,font=f); m=np.asarray(im).astype(np.float32)/255; w/=S*K; x0=x-20/(S*K)-(w/2 if align=='c' else w if align=='r' else 0); _,a=paste(np.dstack([m*0,m*0,m*0,m]),x0,y-size*.12,im.width/(S*K)); p.over(c,a); return w
FOOT=(.255,(W-.84)/4.3161) # 盒底标志的上沿、高：跟正面的标志一样宽，左右对着喷码和日期的边。它、下面那行小字、盒边之间三处空一样大，小字的位置写在主题的 row
def colour(p,cx,cy,w,holo=True): # 彩色像素标志。上面那条黑条不要（元梁说的，留着就放不大），裁到字的四边，居中才准
    q=rd('logo-c')[286:]; ys,xs=[np.where((q[...,3]>.1).any(i))[0] for i in (1,0)]; q=q[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]; h=w*q.shape[0]/q.shape[1]; c,a=paste(q,cx-w/2,cy-h/2,w); p.over(c,a); p.flat(a); p.up(a*.35); cy_=((c[...,0]>.62)&(c[...,1]>.5)&(c[...,2]<.55)).astype(np.float32)*a
    if holo: p.holo(G(cy_,.6))
def lockup(p,x,y,cell=3): # 酒杯和两行字：字的顶跟杯口齐，字的底跟杯底齐
    w,h=glass(p,'fairy',x,y+32*cell/S,cell,align='l'); gap=.135; lead=.115; cap=(h-.02-lead)/2; t,_=words('BLUE FAIRY',x+w+gap,y+.01,cap,**NAME); p.over(INK,t); t,_=words('MENTHOL 8',x+w+gap,y+h-.01-cap,cap,**NAME); p.over(INK,t); return w,h
def front(bare=False,k=215,cx=3.55,cy=3.38,ly=1.135,top=.37,cup=(.05,.36),y0=4.55,y1=5.78): # bare：不要标志和字，内衬用
    p=Pack(BLUE); im=rd('jill'); c,a=paste(im,cx-1050/k,cy-625/k,im.shape[1]/k); a=a*FRONT; melt(p,c,a,4,y0,y1,.40,('#1c5f96','#b4e0f7'),('#3390ca','#74c3ed'))
    q=rd('cup'); c2,a2=paste(q,cx+(425-1050)/k+cup[0],cy+(285-625)/k+cup[1],q.shape[1]/k); a2=a2*FRONT; e=paste(np.dstack([rd('jill-edge')[...,:1]]*4),cx-1050/k,cy-625/k,im.shape[1]/k)[1]*FRONT; fizz(p,np.maximum(e,a2),4,y0,y1); p.over(c2,a2); wine=((c2[...,2]>.7)&(c2[...,1]<.35)&(c2[...,0]<.45)).astype(np.float32)*a2; p.foil(G(wine,.5))
    if not bare: flat(p,RED,.42,ly,4.66,foil=True); lockup(p,.42,top)
    return p
def back(p,k=212,x0=172):
    im=rd('bar'); zone=BACK; p.over(NIGHT,zone); p.flat(zone); c,a=paste(im,BX-x0/k,0,im.shape[1]/k); fall=1-.46*ss(4.35,5.5,Y); p.over(np.clip(c**.88*1.14,0,1)*fall[...,None],a*zone)
    for u,v,rx,ry in ((295,812,56,38),(263,934,58,38),(436,900,58,42)): p.up(np.clip((1-np.hypot((X-BX-(u-x0)/k)*k/rx,(Y-v/k)*k/ry))*12,0,1)*zone*.8) # 三杯酒面上一层亮油
def sticker(p,d=1.20,cx=1.21,top=.27): # 小标签：中线对着下面那几行字的中线，顶边跟另一侧回收标志的顶边一样高，整个在盖子上，不碰开盖线
    q=rd('round').copy(); base=np.array([36,25,236],np.float32)/255; t=hexc(ROSE); dist=np.sqrt(((q[...,:3]-base)**2).sum(-1)); w=np.clip((.42-dist)/.22,0,1)[...,None]; q[...,:3]=np.clip(q[...,:3]+w*(t-base),0,1) # 正红换成玫红，画不动
    c,a=paste(q,-D+cx-d/2,top,d); p.over(c,a); p.up(a*.6)
def capsule_note(p,a0=2.92,b0=.36): # 爆珠说明：跟正面一样的排法，酒杯加两行字
    K=S; L,Hh=3.45,.66; w_,h_=round(L*K),round(Hh*K); tmp=Pack('#ffffff'); mask=Pack('#000000')
    for q,ink_ in ((tmp,INK),(mask,'#ffffff')):
        gw,gh=glass(q,'fairy',0,.60,3,align='l'); x=gw+.13
        jp(q,'ブルーフェアリー カプセル搭載',x,.035,.215,c=ink_); jp(q,'火をつける前につぶしてください。',x,.345,.195,c=ink_)
    y0=x0=round(D*K); C=tmp.C[y0:y0+h_,x0:x0+w_]; ga=np.zeros((h_,w_),np.float32); s=np.repeat(np.repeat(sprite('fairy'),3,0),3,1); ga[round(.60*K)-s.shape[0]:round(.60*K),:s.shape[1]]=s[...,3]; ta=mask.C[y0:y0+h_,x0:x0+w_].mean(-1); ta[:,:s.shape[1]+4]=0; A=np.maximum(ga,ta); C=np.where((np.arange(w_)>s.shape[1]+4)[None,:,None],hexc(INK),C)
    C,A=cv2.rotate(C.astype(np.float32),cv2.ROTATE_90_COUNTERCLOCKWISE),cv2.rotate(A,cv2.ROTATE_90_COUNTERCLOCKWISE); X0=round((W+b0+D)*K); Y1=round((H-a0+D)*K); h2,w2=A.shape; p.over(place(C,X0,Y1-h2),place(A,X0,Y1-h2))
def ribbon(hi=.22,n=4): # 拆封带：他那块 OPEN 招牌的中间一段，上下的蓝边连成一条，字隔开一点
    q=cv2.imread(A+'open.webp',-1); k=q.shape[1]/2576; cut=lambda x0,x1:q[round(103*k):round(1184*k),round(x0*k):round(x1*k),:3]; word=cut(290,2290); gap=cut(765,845); Q=512*2; h=round(hi*Q); w=round(3.12*Q/n); a=round(word.shape[1]*h/word.shape[0]); t=np.hstack([cv2.resize(word,(a,h),interpolation=cv2.INTER_AREA),cv2.resize(gap,(w-a,h),interpolation=cv2.INTER_AREA)]); r=np.hstack([t]*n); cv2.imwrite(O+'tape.webp',cv2.resize(r,(r.shape[1]//2,h//2),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,101])
to=lambda a:(np.clip(a,0,1)*255+.5).astype(np.uint8); wr=lambda n,a:cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,101]) # 像素格子一压就花，存无损
if __name__=='__main__':
    bare=front(True); wr('neck',to(bare.C[round((D+.6)*S):round((D+3.2)*S)])); p=front(); back(p); colour(p,W/2,-D/2,W-.84); colour(p,W/2,H+FOOT[0]+FOOT[1]/2,W-.84); sticker(p); capsule_note(p)
    whole=to(p.C); cv2.imwrite(O+'wrap.webp',whole,[cv2.IMWRITE_WEBP_QUALITY,96]); wr('foot',whole[round((D+H)*S):,round(D*S):round((D+W)*S)]); wr('plate',to(np.dstack([p.O,p.F,p.R]))); ribbon(); wr('fore',cv2.imread(A+'fore.webp')); wr('logo',cv2.imread(A+'logo-f.webp',-1)); print({f:os.path.getsize(O+f)//1024 for f in sorted(os.listdir(O)) if f.split('.')[0] in ('neck','wrap','foot','plate','tape','fore','logo')})
