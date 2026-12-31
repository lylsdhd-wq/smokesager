# Lucy（边缘行者）：盒子、烟支、内框、盖子里、封条都是排好的定稿，这里只裁、只压，不排版。cd tools && python3 art_lucy.py [输出目录]
#   底稿都在 tools/lucy/：print 整张印张（每厘米 320 像素）、cig 空白的烟、mark 和 mark-p 烟嘴上的图案（捏破前后，元梁手绘）、neck 开盖后的内框、lid 盖子里那张画、board 灰纸板、tape 封条
#   这一款不走 prints.mjs：警示文、焦油、尼古丁都是画的一部分，不能再由 print.js 补一遍（主题里的 whole）
import cv2, numpy as np, os, sys
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/lucy').rstrip('/')+'/'; os.makedirs(O,exist_ok=True)
rd=lambda n:cv2.imread(f'lucy/{n}.webp',cv2.IMREAD_COLOR); rz=lambda a,w,h:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
def wr(n,a,q): cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]); print(n,a.shape[1::-1],os.path.getsize(O+n+'.webp')//1024,'KB')
FOIL=(74,74,82)
W,H,D,S=5.5,8.8,2.3,160; px=lambda v:int(round(v*S))
# 盒子六面。盒底的喷码每一盒都要现印，foot 是没有喷码的盒底
P=rz(rd('print'),2496,1776); base=np.median(P[300:420,20:200].reshape(-1,3),0).astype(np.uint8); print('底色 #%02x%02x%02x'%tuple(int(v) for v in base[::-1]))
wr('sheet-c',P,91); wr('sheet-f',np.zeros((1110,1560),np.uint8),80) # 没有烫、没有鼓
x0,y0=px(2*D+W),px(H); F=P[y0:y0+px(D),x0:x0+px(W)].copy(); F[px(1.57):]=base; wr('foot',F,92)
# 烟支：cig 是空白的烟（纸纹、接口的两道灰线），mark 和 mark-p 是元梁手绘的图案（捏破前后），一张正好半圈宽，两张拼起来绕烟嘴一圈
MW,MY=480,int(round(.303*408)); mk=lambda n:cv2.imread(f'lucy/{n}.webp',cv2.IMREAD_UNCHANGED).astype(np.float32)/255; EL=lambda d:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(d,d))
A=mk('mark'); AP=mk('mark-p'); hard=(A[...,3]>.5).astype(np.uint8); fat=cv2.morphologyEx(hard,cv2.MORPH_OPEN,EL(9)); thin=hard*(1-cv2.dilate(fat,EL(5))); thin=cv2.morphologyEx(thin,cv2.MORPH_OPEN,np.ones((1,1),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(thin); thin=np.isin(lab,[k for k in range(1,n) if st[k,4]>120]).astype(np.uint8) # 两边的细线：缩到烟上只剩一根头发，描粗到两倍
body=cv2.connectedComponentsWithStats(fat)[1]; body=(body==np.bincount(body[body>0]).argmax()).astype(np.uint8); body=cv2.dilate(body,EL(7))*hard
def down(c,a): a=a[...,None]; q=cv2.resize(np.dstack([c*a,a]),(MW,int(round(c.shape[0]*MW/c.shape[1]))),interpolation=cv2.INTER_AREA); return q[...,:3],q[...,3]
def fatten(I,core): # 在原画底下垫一条粗的；捏破以后那几条是空心的，中间留着他的浅粉
    c,a=I[...,:3].copy(),I[...,3].copy(); w=cv2.GaussianBlur(cv2.dilate(thin,EL(7)).astype(np.float32),(0,0),.8)*(1-body); c=c*(1-w[...,None])+w[...,None]*(np.array([.045,.035,.045]) if core else 0.); a=np.maximum(a,w)
    if core: k=cv2.GaussianBlur(cv2.dilate(thin,EL(3)).astype(np.float32),(0,0),.7)*(1-body)*.98; c=c*(1-k[...,None])+k[...,None]*np.array([.91,.82,.98])
    return c,a
def wrap(dst,q,a): # 正面背面各一张，烟身的 0.72 和 0.22 圈
    for u in (.72,.22):
        x=(int(round(u*960))-MW//2+np.arange(MW))%960; r=dst[MY:MY+q.shape[0]]; r[:,x]=r[:,x]*(1-a[...,None])+q
P0=np.roll(rd('cig'),round((.72-.25)*rd('cig').shape[1]),1); P0=rz(P0,960,3428).astype(np.float32)/255
c,a=fatten(AP,True); X=P0.copy(); wrap(X,*down(c,a)); wr('cig-p',(X*255+.5).clip(0,255).astype(np.uint8),94)
# 捏破前是缎面的黑箔：cig-f 压在 .5 以下，再高就会撒上烫银的亮砂，把棱全盖住；他画的棱翻成高低和深浅：高光最高最亮，勾边的缝最低最暗
c,a=fatten(A,False); L=c.max(2)*255; bar=cv2.morphologyEx(((L<12)&(hard>0)).astype(np.uint8),cv2.MORPH_OPEN,EL(9)); body=body*(1-cv2.dilate(bar,EL(3))) # 横杠是实心的一条，不当成勾边的缝
tone=np.where(body>0,np.interp(L,[4,20,42,85],[.16,.42,.80,1.75]),.24); lift=np.where(body>0,np.interp(L,[4,20,42,85],[.14,.37,.49,.58]),.40)
X=P0.copy(); wrap(X,*down(np.array(FOIL[::-1],np.float32)/255*tone[...,None].astype(np.float32),a)); wr('cig-c',(X*255+.5).clip(0,255).astype(np.uint8),94)
F0=np.zeros((3428,960,3),np.float32); wrap(F0,*down(np.repeat(lift[...,None],3,2).astype(np.float32)*.86,a)); wr('cig-f',(F0[...,0]*255+.5).astype(np.uint8),90)
# 内框：正面的 Lucy 往上接，旁边纯黑；离盒顶 0.70 到 2.50 厘米
wr('neck',rz(rd('neck'),2496,288),91)
# 盒子里面：没过光的灰纸板，墙角暗下去；盖子里是 Lucy 夹烟那张，画的上沿朝开口
SI=160; w,h=round(15.6*SI),round(11.1*SI); b=rd('board'); k=SI/440; b=cv2.resize(b,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); b=np.vstack([np.hstack([b,b[:,::-1]]),np.hstack([b[::-1],b[::-1,::-1]])]); I=np.tile(b,(h//b.shape[0]+1,w//b.shape[1]+1,1))[:h,:w].astype(np.float32)
X=(np.arange(w)+.5)/SI; Y=(np.arange(h)+.5)/SI; edge=lambda d:np.interp(d,[0,.19,.55],[.42,.14,0]) # 跟 print.js 的 paintInside 同一套暗角
def corner(x,y,a,c):
    m=np.ix_((Y>=y)&(Y<y+c),(X>=x)&(X<x+a)); xx,yy=X[(X>=x)&(X<x+a)],Y[(Y>=y)&(Y<y+c)]
    for d,ax in ((xx-x,1),(x+a-xx,1),(yy-y,0),(y+c-yy,0)): t=edge(d); t=t[None,:,None] if ax else t[:,None,None]; I[m]=I[m]*(1-t)+np.array([52,44,46],np.float32)*t
for r in ((0,0,D,H),(D,0,W,H),(D+W,0,D,H),(2*D+W,0,W,H),(D,H,W,D),(2*D+W,H,W,D)): corner(*r)
L=rd('lid'); lw,lh=round(5.43*SI),round(2.23*SI); L=rz(L,lw,lh)[::-1]; x,y=round((D+(W-5.43)/2)*SI),round((H+(D-2.23)/2)*SI); I[y:y+lh,x:x+lw]=L
wr('inside-c',np.clip(I,0,255).astype(np.uint8),80); wr('inside-f',np.zeros((111,156),np.uint8),80)
# 封条：一轮 7.8 厘米，四句，绕一圈正好两轮
wr('tape',rz(rd('tape'),2048,58),93)
g=cv2.imread('lucy/logo.png',cv2.IMREAD_UNCHANGED); wr('logo',g,90)
# 货架图（shop.py）要的印张：盒底补上没有喷码的那块就行，没有烫
os.makedirs('/tmp/p-lucy',exist_ok=True); cv2.imwrite('/tmp/p-lucy/sheet.png',P); cv2.imwrite('/tmp/p-lucy/foil.png',np.zeros((111,156,3),np.uint8))
