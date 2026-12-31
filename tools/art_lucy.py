# Lucy（边缘行者）：盒子、烟支、内框、盖子里、封条都是排好的定稿，这里只裁、只压，不排版。cd tools && python3 art_lucy.py [输出目录]
#   底稿都在 tools/lucy/：print 整张印张（每厘米 320 像素）、cig 空白的烟、mark 烟嘴上的图案（元梁手绘）、neck 开盖后的内框、lid 盖子里那张画、board 灰纸板、tape 封条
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
# 烟支：cig 是空白的烟（黑滤嘴、粉紫的分界线、纸纹），mark 是元梁手绘的图案，中间的心和剑照他的原样，一张正好半圈宽，正面背面各一个，正中间在离嘴 1.35 厘米（标准的爆珠位置）
#   细线照他的原画，全用他的粉色，见下面的 LN
#   cig-c 捏破前；cig-p 捏破后：像义肢通电，图案透光，线最亮（发光在 capsule.js 的 SOFT）
EW,EY=726,-17; EL=lambda d:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(d,d)); V3=lambda *v:np.array(v[::-1],np.float32)/255
M=cv2.imread('lucy/mark.webp',cv2.IMREAD_UNCHANGED).astype(np.float32)/255; c,a=M[...,:3].copy(),M[...,3].copy(); hard=(a>.5).astype(np.uint8); fat=cv2.morphologyEx(hard,cv2.MORPH_OPEN,EL(9))
body=cv2.connectedComponentsWithStats(fat)[1]; body=(body==np.bincount(body[body>0]).argmax()).astype(np.uint8); k=np.clip((.70-c.max(2))/.62,0,1); bar=cv2.dilate(cv2.morphologyEx((k*body>.9).astype(np.uint8),cv2.MORPH_OPEN,EL(9)),EL(3)); a=a*cv2.dilate(body,EL(11))*(1-bar) # 只留心和剑；最上面的横线另画
k=np.where((a>0)&(body==0)&(c.min(2)>.8),1,k); pink=np.clip((c[...,2]-c[...,0])/.10+.5,0,1); val=c.max(2)/np.where(pink>.5,.98,.85); K3=k[...,None]; val=np.where(k>.5,1,val)
PINK,GLOW=V3(243,190,206),V3(255,150,190); paint=np.power(c,1.05)*(1-K3)+V3(104,74,150)*K3
lit=(V3(255,190,214)*pink[...,None]+V3(198,170,246)*(1-pink[...,None]))*np.clip(val,.6,1.05)[...,None]; neon=lit*(1-K3)+V3(255,206,228)*K3
lift=(.13+.06*pink+.35*(np.clip(val,.7,1.1)-1)).clip(.04,.24)*(1-k)+.03*k
# 细线：(离中线几像素, 离嘴几像素)，左右对称画，正面背面各一遍；240 是侧面的接缝，过了 240 就绕到对面那张的地方，压在心和剑底下
#   分界线的细边在 1113，116 以内折下去到 1158。RY：最上面那圈横线，剑到这里为止，不出头（元梁 21:40 "给它框进去"）
RY=27; fx=[-344.9,-318.4,-294.1,-263.3,-240]; arc=np.polyfit(fx,[781.9,810.6,828.4,841.9,847.8],3); W1,W2=7.5,11
LN=[(W1,((-250,RY),(250,RY)))]; BX=[] # 1：只有一圈横线
if int(os.environ.get('PLAN',4))==4: # 4：元梁原画的细线，照坐标描，整张跟着放大。两张在侧面自己咬合：翅膀交叉，底下的弧、菱形、两条腿拼成一个整的
    LN+=[(W1,((-219.9,137.5),(-212.8,166.7),(-193.4,172),(-186.9,206.6),(-209.6,250.9),(-188,267))),(W1,((-218,396),(-252.8,477.8),(-354.4,503.7))),
         (W1,((-354.6,793.8),*[(x,float(np.polyval(arc,x))) for x in np.linspace(-344.9,-240,24)],(-262.5,888),(-240,923.5),(-211.5,904.5),(-193.4,1011.5))),(W2,((-194.5,1008),(-171,1113)))]
    BX+=[(-44,186.6,-19.2,194.8),(-105.1,615,-70,628),(-105.1,897.5,-70,911)]+[(-240-w,y,-240+w,y+9.5) for w,y in ((15,151),(15,165.3),(20,197.5),(20,212))]
Q=4; ln=np.zeros((1300*Q,960*Q),np.uint8); pt=lambda x,y,g:(int(round((480+g*x)*Q*16)),int(round(y*Q*16)))
def stroke(w,l,g): # 方头尖角，不要圆头
    P=np.array(l,float)*(g,1); P[:,0]+=480; P*=Q; w=w*Q/2; d=np.diff(P,axis=0); d/=np.hypot(*d.T)[:,None]; N=np.stack([-d[:,1],d[:,0]],1); M=np.vstack([N[:1],(N[:-1]+N[1:])/(1+(N[:-1]*N[1:]).sum(1))[:,None],N[-1:]])
    for a0,a1,m0,m1 in zip(P[:-1],P[1:],M[:-1],M[1:]): cv2.fillPoly(ln,[np.round(np.array([a0+m0*w,a1+m1*w,a1-m1*w,a0-m0*w])*16).astype(np.int32)],255,cv2.LINE_AA,4)
for g in (-1,1):
    for w,l in LN: stroke(w,l,g)
    for x0,y0,x1,y1 in BX: cv2.fillPoly(ln,[np.array([pt(x0,y0,g),pt(x1,y0,g),pt(x1,y1,g),pt(x0,y1,g)],np.int32)],255,cv2.LINE_AA,4)
ln=cv2.resize(ln,(960,1300),interpolation=cv2.INTER_AREA).astype(np.float32)/255; ln=np.maximum(np.roll(ln,round(.72*960)-480,1),np.roll(ln,round(.22*960)-480,1))[...,None]
def down(x): x=x if x.ndim==3 else np.repeat(x[...,None],3,2); q=cv2.resize(np.dstack([x*a[...,None],a]).astype(np.float32),(EW,int(round(a.shape[0]*EW/a.shape[1]))),interpolation=cv2.INTER_AREA); return q[...,:3],q[...,3]
def wrap(dst,x,col): # 正面背面各一张，烟身的 0.72 和 0.22 圈：先画线，图案压在上面
    q,m=down(x); q,m=q[-EY:],m[-EY:,:,None]; top=(np.arange(len(q))>=RY-W1/2)[:,None,None]; q,m=q*top,m*top; dst[:1300]=dst[:1300]*(1-ln)+col*ln
    for u in (.72,.22): e=(int(round(u*960))-EW//2+np.arange(EW))%960; r=dst[:len(q)]; r[:,e]=r[:,e]*(1-m)+q
    return dst
new=lambda:np.zeros((3428,960,3),np.float32); P0=np.roll(rd('cig'),round((.72-.25)*rd('cig').shape[1]),1); P0=rz(P0,960,3428).astype(np.float32)/255; u8=lambda x:(x*255+.5).clip(0,255).astype(np.uint8)
wr('cig-c',u8(wrap(P0.copy(),paint,PINK)),94); wr('cig-f',u8(wrap(new(),lift,V3(26,26,26)))[...,0],90)
G=np.hstack([wrap(new(),neon,GLOW)]*3); HA=(cv2.GaussianBlur(G,(0,0),5)*.45+cv2.GaussianBlur(G,(0,0),16)*.45)[:,960:1920] # 旁边一小圈光，只落在黑滤嘴上
wr('cig-p',u8(wrap(1-(1-P0)*(1-HA*np.clip((.85-P0.max(2,keepdims=True))/.3,0,1)),neon,GLOW)),94)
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
