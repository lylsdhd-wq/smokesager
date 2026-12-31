# Lucy（边缘行者）：盒子、烟支、内框、盖子里、封条都是排好的定稿，这里只裁、只压，不排版。cd tools && python3 art_lucy.py [输出目录]
#   底稿都在 tools/lucy/：print 整张印张（每厘米 320 像素）、cig 空白的烟、back 烟嘴上的 Lucy 背影、mark 元梁手绘的旧图案（现在不用）、neck 开盖后的内框、lid 盖子里那张画、board 灰纸板、tape 封条
#   这一款不走 prints.mjs：警示文、焦油、尼古丁都是画的一部分，不能再由 print.js 补一遍（主题里的 whole）
import cv2, numpy as np, os, sys
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/lucy').rstrip('/')+'/'; os.makedirs(O,exist_ok=True)
rd=lambda n:cv2.imread(f'lucy/{n}.webp',cv2.IMREAD_COLOR); rz=lambda a,w,h:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
def wr(n,a,q): cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q]); print(n,a.shape[1::-1],os.path.getsize(O+n+'.webp')//1024,'KB')
W,H,D,S=5.5,8.8,2.3,160; px=lambda v:int(round(v*S))
# 盒子六面。盒底的喷码每一盒都要现印，foot 是没有喷码的盒底
P=rz(rd('print'),2496,1776); base=np.median(P[300:420,20:200].reshape(-1,3),0).astype(np.uint8); print('底色 #%02x%02x%02x'%tuple(int(v) for v in base[::-1]))
wr('sheet-c',P,91); wr('sheet-f',np.zeros((1110,1560),np.uint8),80) # 没有烫、没有鼓
x0,y0=px(2*D+W),px(H); F=P[y0:y0+px(D),x0:x0+px(W)].copy(); F[px(1.57):]=base; wr('foot',F,92)
# 烟支：cig 是空白的烟（黑滤嘴、粉紫的分界线、纸纹），back 是元梁给的 Lucy 背影（back_lucy.py 拼的），铺满整个滤嘴，正面背面各一张；背面那张左右翻过来，两条接缝才接得上
#   cig-c 捏破前：没通电的屏幕，收成一种灰粉；cig-p 只有滤嘴那一截，是她原来的颜色，捏破以后浮起来的那层屏幕用它（src/holo.js）
#   元梁手绘的心和剑在 mark.webp，排法见 920d6f8
V3=lambda *v:np.array(v[::-1],np.float32)/255; u8=lambda x:(x*255+.5).clip(0,255).astype(np.uint8); FH=1224 # 滤嘴的黑到这里为止（3 厘米，跟 holo.js 的 TALL 一样）
P0=np.roll(rd('cig'),round((.72-.25)*rd('cig').shape[1]),1); P0=rz(P0,960,3428).astype(np.float32)/255
# 分界线：传统的直线，绕一圈。cig 里原来画的是折线和小短线，元梁 12 月 31 日 22:47 要"改成传统分界线，不要玩花招"，里侧那道小细线留着。粗细、间距、颜色都照原来的，粗线的下沿正好在 3.15 厘米
E=1285; P0[1200:E]=V3(79,71,90); P0[E:1340]=P0[1340:1340+1340-E][::-1]; P0[E-12:E]=V3(189,165,220); P0[E-31:E-26]=V3(241,190,217)
B=rz(rd('back'),480,FH).astype(np.float32)/255
B=np.roll(np.hstack([B,B[:,::-1]]),round(.72*960)-240,1); 
lum=np.clip(B[...,2]*.25+B[...,1]*.45+B[...,0]*.30,0,1)[...,None]; edge=np.clip((FH-np.arange(FH))/60,0,1)[:,None,None] # 最底下收进黑里，跟分界线接上
C=P0.copy(); C[:FH]=C[:FH]+(V3(236,186,212)-C[:FH])*(lum**1.1*.72*edge); wr('cig-c',u8(C),94)
F=np.zeros((3428,960),np.float32); F[:FH]=(.06+.16*lum*edge)[...,0]; wr('cig-f',u8(F),90)
# 分界线也在浮起来的那层上（元梁 22:01 "也得一起抖动"）：从 cig 里把两道粉紫的线单独取出来，接在画底下，线以外是黑的
T=int(3.25*408); L=P0[:T]; sat=L.max(2)-L.min(2); m=np.clip((sat-.10)/.06,0,1)*np.clip((L.max(2)-.5)/.12,0,1); m[:FH-2]=0; Q=np.zeros((T,960,3),np.float32); Q[:FH]=B*edge; Q=np.maximum(Q,L*m[...,None]); wr('cig-p',u8(Q),94)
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
for k in ('red','violet','gold','deep'): wr('tape-'+k,rz(rd('tape-'+k),2048,58),93) # 外观里可以换的几条，颜色都是 2077 界面手册的，排法跟青的一样
g=cv2.imread('lucy/logo.png',cv2.IMREAD_UNCHANGED); wr('logo',g,90)
# 货架图（shop.py）要的印张：盒底补上没有喷码的那块就行，没有烫
os.makedirs('/tmp/p-lucy',exist_ok=True); cv2.imwrite('/tmp/p-lucy/sheet.png',P); cv2.imwrite('/tmp/p-lucy/foil.png',np.zeros((111,156,3),np.uint8))
