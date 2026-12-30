# VA-11 HALL-A 打火机（女款）：底子是元梁那张紫色 Jill 的紫，做成珠光漆；人是贴上去的珐琅徽章，银边，跟真的「メタル貼り」女款一样，脑袋叠在盖子上；烟是贝壳嵌的；字是亮银的，位置照原图；背面纯色，什么都不放（元梁说的）
#   zip-c 颜色 zip-d 斜率、粗糙度、材料（0 漆 .5 露出来的银 1 贝壳）；mark-c、mark-d 徽章自己的一套（第四格 1 珐琅 0 银）；徽章的外形写进 src/lady-va.js。cd tools && python3 lighter_va.py [输出目录]
import cv2, numpy as np, os, sys, json
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/va').rstrip('/')+'/'; os.makedirs(O,exist_ok=True); SRC=cv2.imread('va/pink.webp',-1)[...,:3]; f=1852/1764
# 一、把压在人身上的白字拿掉，顺着发丝的方向从两头接过来补
def letters_off():
    y0,y1,x0,x1=round(880*f),round(1150*f),round(480*f),round(1310*f); c=SRC[y0:y1,x0:x1].astype(np.float32); h,w=c.shape[:2]
    t=np.zeros((h,w),bool); t[round(945*f)-y0:round(1085*f)-y0,round(545*f)-x0:round(1242*f)-x0]=True
    m=((c[...,1]>112)&(c[...,1]>c[...,2]*.55)&t).astype(np.uint8); m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))>0; ok=(~m).astype(np.float32)
    G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s); fill=np.dstack([G(c[...,i]*ok,9)/np.maximum(G(ok,9),1e-4) for i in range(3)]); base=np.where(m[...,None],fill,c); l=base@np.array([.2,.5,.3],np.float32); l=G(l,1.2)
    gx=cv2.Sobel(l,cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(l,cv2.CV_32F,0,1,ksize=3); v=cv2.erode(ok,np.ones((3,3))) # 只信没有字的地方的方向
    def field(s): J=[G(a*v,s)/np.maximum(G(v,s),1e-4) for a in (gx*gx,gy*gy,gx*gy)]; return .5*np.arctan2(2*J[2],J[0]-J[1])+np.pi/2
    th=field(8); Y,X=np.mgrid[0:h,0:w].astype(np.float32); out=np.zeros_like(c); W=np.zeros((h,w),np.float32); samp=lambda a,x,y:cv2.remap(a,x.astype(np.float32),y.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    okh=cv2.erode(ok,np.ones((3,3)))
    for da in np.linspace(-.22,.22,5): # 方向稍微左右摆几下取平均，接得自然
        col=[];dist=[]
        for sg in (1,-1):
            x,y=X.copy(),Y.copy(); d=np.zeros((h,w),np.float32); go=m.copy(); C=np.cos(th),np.sin(th); px,py=np.cos(th+da)*sg,np.sin(th+da)*sg
            for k in range(130):
                a=samp(C[0],x,y),samp(C[1],x,y); s=np.sign(a[0]*px+a[1]*py); s[s==0]=1; ux,uy=a[0]*s,a[1]*s; n=np.maximum(np.hypot(ux,uy),1e-3); ux,uy=ux/n,uy/n; ux,uy=.85*ux+.15*px,.85*uy+.15*py; px,py=ux,uy; x=np.where(go,x+ux,x); y=np.where(go,y+uy,y); d=np.where(go,d+1,d); go&=samp(okh,x,y)<.98
                if not go.any(): break
            col.append(samp(c,x,y)); dist.append(d)
        a,b=dist; k=np.exp(-(da/.16)**2)/(a+b+4)**1.5; out+=((col[0]*b[...,None]+col[1]*a[...,None])/np.maximum(a+b,1)[...,None])*k[...,None]; W+=k
    out/=np.maximum(W,1e-9)[...,None]; soft=np.clip(G(m,1.2)*1.3,0,1)[...,None]*m[...,None]; r=c*(1-soft)+out*soft; r=np.where(m[...,None],out,c); rng=np.random.default_rng(3); r+=(rng.normal(0,2.2,(h,w,1))*m[...,None]).astype(np.float32); bare=SRC.copy(); bare[y0:y1,x0:x1]=np.clip(r,0,255)
    return bare
# 二、把人、烟、字分开，坐标统一成「画心」的像素。脸的颜色跟底色几乎一样，靠描边围住：从画边往里灌，灌不进去的就是人
X0,X1,Y0,Y1=round(107*f),round(1677*f),round(94*f),round(1932*f); org=SRC[Y0:Y1,X0:X1].astype(np.float32); p=letters_off()[Y0:Y1,X0:X1].astype(np.float32); h,w=p.shape[:2]; k=h/1200 # 1200：看图量坐标时用的高
Y,X=np.mgrid[0:h,0:w].astype(np.float32); u,v=X/w*2-1,Y/h*2-1; P=np.stack([np.ones_like(u),u,v,u*u,u*v,v*v],-1)
b=np.zeros((h,w),bool); b[:,:round(130*f)]=1; b[:round(70*f)]=1; b[round(900*f):,round(1290*f):]=1; b[round(300*f):round(450*f),:round(600*f)]=1; b[round(1550*f):,:round(480*f)]=1
bg=np.dstack([(P@np.linalg.lstsq(P[b],p[...,i][b],rcond=None)[0]) for i in range(3)])
d=p-bg; n=np.sqrt((d**2).sum(-1))
poly=lambda pts:cv2.fillPoly(np.zeros((h,w),np.uint8),[np.round(np.array(pts)*k).astype(np.int32)],1)
wall=(n>20).astype(np.uint8)
# 烟：右上那一片，跟人的分界沿着额头、鼻子、嘴唇走
faceline=[(735,352),(752,392),(752,412),(766,432),(790,458),(786,482),(780,492),(792,503)]
smokezone=poly([(400,20),(1026,20),(1026,520),(864,500),(862,489),(800,506)]+faceline[::-1]+[(728,338),(700,318),(690,270),(400,200)])
def fig(th,close):
    m=wall*(1-smokezone); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close,close))); free=(1-m).astype(np.uint8); _,lab=cv2.connectedComponents(free,connectivity=4); e=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}; return (~np.isin(lab,list(e))).astype(np.uint8)
# 脸的边不能靠烟那边的墙，先把脸线画死
wl=wall.copy(); cv2.polylines(wl,[np.round(np.array(faceline)*k).astype(np.int32)],False,1,3); wall=wl; m=fig(20,3)
# 袖子左边那条浅边补上；底边封平
m|=poly([(352,985),(372,955),(380,1200),(352,1200),(348,1080)])
# 松散的细发丝去掉，脑袋和马尾之间露出底
thin=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))); cig=poly([(778,500),(856,508),(856,526),(778,518)]); m=thin|(cig&wall)
loops=((n<26)&(m>0)).astype(np.uint8); loops=cv2.morphologyEx(loops,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9))); cc,lab,st,ce=cv2.connectedComponentsWithStats(loops,connectivity=4)
# 三、徽章
S=190; LW,LH,LD=3.8,5.7,1.3; P=2*(LW+LD); SH=LH+.5; W,H=round(P*S),round(SH*S); zone=smokezone; clean=p/255; org=org/255; bg=bg.astype(np.float32)/255
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,q:a*(1-q)+b*q; el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n)); C=lambda *c:np.array(c,np.float32)
# 徽章的外形：松散发丝围出来的几块不要，马尾和脑袋之间留洞
for i in (5,6,10,13): m=np.where(cv2.dilate((lab==i).astype(np.uint8),el(13))>0,0,m)
cig=cv2.fillPoly(np.zeros((h,w),np.uint8),[np.round(np.array([(784,504.5),(852,510.5),(853,524),(784,517)])*k).astype(np.int32)],1); m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,el(17)); cc,l2,st,_=cv2.connectedComponentsWithStats(m,connectivity=4); m=(l2==1+np.argmax(st[1:,4])).astype(np.uint8); cc,l2,st,_=cv2.connectedComponentsWithStats(1-m,connectivity=4)
for i in range(1,cc): m=np.where((l2==i)&(st[i,4]<40000*k*k),1,m).astype(np.uint8) # 中间的小洞都填上：马尾和脖子之间那块是跟底子一样的紫珐琅，字压在上面才清楚
let=((org[...,1]>.5)&(Y0*0+1>0)); bx=np.zeros((h,w),bool); bx[round(555*k):round(645*k),round(284*k):round(742*k)]=1; let=(let&bx).astype(np.uint8)
K=237*k; ox,oy=113*k-.30*K,308*k-1.72*K # 画心像素 → 正面的厘米：x=(px-ox)/K
R=280; MX,MY,MW,MH=.16,1.60,3.48,4.04; nw,nh=round(MW*R),round(MH*R); A=np.float32([[R/K,0,(-ox/K-MX)*R],[0,R/K,(-oy/K-MY)*R]]); take=lambda a,i=cv2.INTER_AREA:cv2.warpAffine(cv2.GaussianBlur(a.astype(np.float32),(0,0),.45*K/R) if K>R else a.astype(np.float32),A,(nw,nh),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
sd=lambda q:(cv2.distanceTransform((q>.5).astype(np.uint8),cv2.DIST_L2,5)-cv2.distanceTransform((q<=.5).astype(np.uint8),cv2.DIST_L2,5))/R; G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
fig=take(m); L=np.clip(take(let),0,1); q=G(G(fig,6)>.5,2.5); d=np.maximum(np.maximum(sd(q)+.015,sd(take(cig))+.036),0); d=np.where(d<=0,np.minimum(-sd(1-(sd(q)>-.015)*1.)-0,sd(q)+.015),d); d=np.maximum(np.maximum(sd(q)+.015,sd(take(cig))+.036),-9); d=G(d,1.6); let_d=sd(L)+.003; body_d=np.minimum(d,5.485-(np.arange(nh)/R+MY)[:,None]).astype(np.float32); d=np.maximum(d,let_d) # d：离外形的边多远，里面是正的
yy=(np.arange(nh)/R+MY)[:,None]; d=np.minimum(d,5.485-yy).astype(np.float32); 
rim=.026; inside=ss(-.003,.003,body_d-rim); bead=np.sqrt(np.clip(1-((body_d-rim/2)/(rim/2))**2,0,1))*(body_d>0)*(body_d<rim)
c=np.clip(take(clean),0,1); lum=c@C(.114,.587,.299); fine=lum-G(lum,3.0); wide=lum-G(lum,14)
ink=ss(.35,.65,L); hh=.013*bead+inside*(-.004+.011*np.tanh(fine*11)+.006*np.tanh(wide*4)); dl=np.clip(cv2.distanceTransform((L>.5).astype(np.uint8),cv2.DIST_L2,5)/R/.010,0,1); hh=mix(hh,.012+.006*np.sin(dl*np.pi/2),ink); hh=G(hh,.8)
GAIN=1.55; SIL=C(.90,.905,.93)**.4545; PEARL=C(.93,.955,.97)**.4545; ena=inside*(1-ink); near=np.exp(-np.clip(-sd(L),0,1)/.007)*(L<.5); shade=mix(.42,1.,ss(0,.020,body_d-rim))*(1-.42*near); lin=np.clip(c,0,1)**2.2*(mix(.86,GAIN,ss(.13,.32,lum))*(1+1.1*np.clip(fine*7,0,1)*ss(.12,.3,lum)))[...,None]*shade[...,None]; lin[...,1]*=1+.55*ss(.26,.42,lum); col=mix(np.ones((nh,nw,1),np.float32)*SIL,np.clip(lin,0,1)**.4545,ena[...,None]); col=mix(col,PEARL,ink[...,None]); ro=mix(.17,.34,ena); ro=mix(ro,.40,ink)
def grid(hh,ro,cc,S): gx=cv2.Sobel(hh.astype(np.float32),cv2.CV_32F,1,0,ksize=3)/8*S; gy=cv2.Sobel(hh.astype(np.float32),cv2.CV_32F,0,1,ksize=3)/8*S; e=lambda v:np.sign(v)*np.abs(v)**.6*.5+.5; lim=lambda v:np.clip(v,-1.5,1.5)/1.5; return to(np.block([[e(lim(gx)),e(lim(gy))],[ro.astype(np.float32),cc.astype(np.float32)]]))
to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8); wr=lambda n,a,q=90:cv2.imwrite(O+n+'.webp',a,[cv2.IMWRITE_WEBP_QUALITY,q])
wr('mark-c',to(col),92); wr('mark-d',grid(hh,ro,ena,R),88)
# 外形的折线
D=np.ascontiguousarray(d,np.float32); cs,hi=cv2.findContours((D>0).astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); out=[]
for q,hh_ in zip(cs,hi[0]):
    q=q[:,0].astype(np.float32); 
    if len(q)<40 or (hh_[3]>=0 and cv2.contourArea(q)<.02*R*R): continue
    gx=cv2.Sobel(D,cv2.CV_32F,1,0,ksize=3)/8; gy=cv2.Sobel(D,cv2.CV_32F,0,1,ksize=3)/8; ix=q.astype(int); v=D[ix[:,1],ix[:,0]]; g=np.stack([gx[ix[:,1],ix[:,0]],gy[ix[:,1],ix[:,0]]],1); q=q-g*(v/np.maximum((g**2).sum(1),1e-6))[:,None]*0+(-g*(v/np.maximum((g**2).sum(1),1e-6))[:,None]).clip(-1.5,1.5)
    n=len(q); s=2.2 if n>800 else .8; t=np.arange(-8,9); kr=np.exp(-t*t/2/s/s); kr/=kr.sum(); q=np.stack([np.convolve(np.r_[q[-8:,i],q[:,i],q[:8,i]],kr,'valid') for i in (0,1)],1); a=cv2.approxPolyDP(q.astype(np.float32)[:,None],.55,True)[:,0]; out.append(dict(hole=int(hh_[3]>=0),p=[[round(float(x/R+MX),3),round(float(y/R+MY),3)] for x,y in a]))
open('../src/lady-va.js' if len(sys.argv)<2 else O+'lady-va.js','w').write('export default '+json.dumps(dict(at=[MX,MY,MW,MH],loops=[[o['hole']]+[round(v*1000) for q in o['p'] for v in q] for o in out]),separators=(',',':'))+';\n')
# 壳：整张是左侧、正面、右侧、背面；y=0 在顶上，盖缝在 2.18
Yy,Xx=np.mgrid[0:H,0:W].astype(np.float32); B=np.float32([[S/K,0,(-ox/K+LD)*S],[0,S/K,(-oy/K)*S]]); lay=lambda a:cv2.warpAffine(cv2.GaussianBlur(a.astype(np.float32),(0,0),.45*K/S),B,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
s=((clean-bg)@C(.3,.5,.2)); s=np.clip(s/.16,0,1)*cv2.GaussianBlur(zone.astype(np.float32),(0,0),2); sm=lay(s); shell=ss(.16,.30,cv2.GaussianBlur(sm,(0,0),.9))
BASE=C(236,92,240)/255; base=np.ones((H,W,3),np.float32)*BASE; veil=cv2.GaussianBlur(sm,(0,0),3)[...,None]; base=mix(base,C(1.,.62,.98),np.clip(veil*.9,0,.55)); col=mix(base,np.clip(mix(C(.88,.62,.95),C(.99,.93,1.),ss(.2,.8,sm)[...,None]),0,1),shell[...,None]); ro=mix(.36,.24,shell); cc=shell.copy(); hh=np.zeros((H,W),np.float32)-.0025*shell
wr('zip-c',to(col),92); wr('zip-d',grid(cv2.GaussianBlur(hh,(0,0),.7),ro,cc,S),88); print({n:os.path.getsize(O+n+'.webp')//1024 for n in ('zip-c','zip-d','mark-c','mark-d')})
