import cv2, numpy as np, os, sys, math
from PIL import Image, ImageDraw, ImageFont
from skimage.graph import MCP_Geometric # pip install scikit-image
# 死亡搁浅的印刷底图，都从 tools/ds/ 里元梁给的图拼出来。cd tools && python3 art_ds.py [输出目录]，然后照手册重出印张
#   front 正面的希格斯（底是透明的，露出盒色）；face 金面具，烫金用；hang 吊着的标志；logo 线往下流的标志，盒底和盖子里用；void 虚爆标志；kojima 工作室标志；small 小白手；band 烟嘴前面那道条上的字，从元梁那张胶带色卡上抠的
#   neck 开盖以后露出来的内衬；bead 爆珠洇开的手印；tape 拆封带；taste 正面标志下面那行口味；capsule 背面警示文上面那行爆珠说明
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/ds').rstrip('/')+'/'; os.makedirs(O,exist_ok=True); S=160; W,H,D=5.5,8.8,2.3; BASE='#fe7700'
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); hexc=lambda h:np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32); rd=lambda n:cv2.imread(f'ds/{n}.webp',-1).astype(np.float32)/255; mk=lambda n:rd(n)[...,0]; to=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8)
wr=lambda n,q,k=92:cv2.imwrite(O+n+'.webp',to(q),[cv2.IMWRITE_WEBP_QUALITY,k]); fit=lambda q,w:cv2.resize(q,(w,round(w*q.shape[0]/q.shape[1])),interpolation=cv2.INTER_AREA); mono=lambda a:np.dstack([np.zeros(a.shape[:2]+(3,),np.float32),a])
# 正面：兜帽的顶顶着盒子上沿。布料从黑到灰，左右两边压暗，警示文后面不压，衣服要透得出来；标志后面再暗一点，白字才跳
Y,X=np.mgrid[0:round(H*S),0:round(W*S)].astype(np.float32); X=(X+.5)/S; Y=(Y+.5)/S; k=.00384; w=1728*k; x0=2.75-880*k; ink=hexc('#0b0b0c')
def lay(q): # 整张图缩到印刷尺寸，截出正面这一块
    z=cv2.resize(q,(round(w*S),round(2304*k*S)),interpolation=cv2.INTER_AREA); a=-round(x0*S); return z[:round(H*S),a:a+round(W*S)]
him=rd('higgs'); g=mk('higgs-face'); G=lay(g); face=lay(him[...,:3]*g[...,None])/np.maximum(G,1e-3)[...,None]; A=lay(him[...,3]); cloth=lay(him[...,0]*(1-g))/np.maximum(1-G,1e-3)
t=np.where(G>.98,0,cloth)*ss(x0,x0+.7,X)*ss(x0+w,x0+w-.7,X)*(1+.12*ss(5.3,6.3,Y)); col=ink+(t*.74)[...,None]; col=col*(1-G[...,None])+np.clip(face.clip(0,1)**.82*1.05,0,1)*G[...,None]; shade=ss(2.35,1.1,Y); col=col*(1-.30*shade*(col.max(-1)<.55))[...,None]; a=1-(1-A)*(1-G)
wr('front',np.dstack([col,a]),92); lum=face@np.array([.114,.587,.299],np.float32); wr('face',mono(G*ss(.10,.28,lum)),90) # 金面具最暗的缝里不烫箔，不然会冒蓝点
base=hexc(BASE); neck=np.ones((round(2.6*S),round(2*(W+D)*S),3),np.float32)*base; y0=round(.6*S); q=(col*a[...,None]+base*(1-a[...,None]))[y0:y0+neck.shape[0]]; neck[:,round(D*S):round(D*S)+q.shape[1]]=q; wr('neck',neck,90)
# 标志。hang 的坐标：字宽 2359，字的左边 212，DEATH 的上沿 1631
h=mk('hang'); wr('hang',mono(h),95); c=mk('logo'); c=np.maximum(c,cv2.dilate(c,np.ones((3,3),np.uint8))*.9); wr('logo',mono(fit(c,1000)),97) # logo 是字在上、线往下流的那张。盖子里和盒底没有边可以吊，放吊着的那版看着像倒过来了。印得小，线描粗一点点
wr('void',mono(fit(mk('void'),1100)),92); wr('kojima',mono(cv2.rotate(fit(mk('kojima'),1200),cv2.ROTATE_90_COUNTERCLOCKWISE)),92)
# 手印：小白手先印好；bead 的三个通道是大手、墨先洇到哪后洇到哪、小手（用来闪一下）
p=rd('hand'); big,tiny=p[...,0],p[...,1]; wr('small',mono(fit(tiny,700)),92); wr('band',mono(fit(mk('band'),1280)),95); b,t=fit(big,384),fit(tiny,384); m=np.maximum(b,t)>.30; start=[tuple(v) for v in np.argwhere(t>.5)[::7]]; T=MCP_Geometric(np.where(m,1.,9.)).find_costs(start)[0]; T=cv2.dilate(np.where(m,T,0).astype(np.float32),np.ones((5,5),np.uint8)); T=np.clip(T/np.percentile(T[b>.5],99.7),0,1)**.85; wr('bead',np.dstack([t,T,b]),94)
# 拆封带：一段 3.12 × 0.30 厘米，绕一圈正好五段。大字、两行小字、一个点带三道线，都从元梁那条黄胶带上抠的，排成一行
def strip(Q=512,K=3,PER=3.12,HI=.30,CAP=.168):
    src=mk('tape'); f=src.shape[1]/1736; a=np.zeros((round(HI*Q)*K,round(PER*Q)*K),np.float32); px=Q*K; top=(HI-CAP)/2
    def put(box,x,y,cap,fat=0.): # 从胶带上抠一块字，左上角放在 x、y，字高 cap
        x0,y0,x1,y1=[round(v*f) for v in box]; q=src[y0:y1,x0:x1]; r,c=np.where(q>.4); q=cv2.copyMakeBorder(q[r.min():r.max()+1,c.min():c.max()+1],8,8,8,8,cv2.BORDER_CONSTANT); s=cap*px/(q.shape[0]-16); q=cv2.resize(cv2.GaussianBlur(q,(0,0),max(.01,.4/s)),None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC); q=np.clip((q-.5)*2.2+.5,0,1)
        if fat: n=max(1,round(fat*px)); q=cv2.dilate(q,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,2*n+1)))
        i,j=round(y*px-8*s),round(x*px-8*s); a[i:i+q.shape[0],j:j+q.shape[1]]=np.maximum(a[i:i+q.shape[0],j:j+q.shape[1]],q)
    put((2,50,1736,238),.10,top,CAP,.0015); put((0,270,540,326),1.80,top,.052); put((556,270,1066,326),1.80,top+CAP-.052,.052); p=lambda x,y:(round(x*px*8),round(y*px*8)); cv2.circle(a,p(2.59,HI/2),round(.034*px*8),1.,-1,cv2.LINE_AA,3)
    for d,L in ((-.052,.44),(0,.41),(.052,.38)): cv2.line(a,p(2.67,HI/2+d),p(2.67+L,HI/2+d),1.,round(.013*px),cv2.LINE_AA,3)
    return cv2.resize(a,(round(PER*Q),round(HI*Q)),interpolation=cv2.INTER_AREA).clip(0,1)[...,None]
a=strip(); wr('tape',hexc(BASE)*(1-a)+.0706*a,93); # 色卡上的 Orange 配它原来的黑字，跟盒子一个橙（元梁定的，黄、黑底橘字、红橙都做过）
# 口味和爆珠怎么标，照真的爆珠烟（元梁让查的）：正面是牌子下面一行细字，前头一颗小爆珠，后头跟着焦油数，像マールボロ「ICE BLAST 8」；背面警示文上面一行，炸开的爆珠图标、「○○ カプセル 搭載」、一个箭头框写什么时候捏，像メビウス オプション
def art(w,h,out,fn,K=3): # 按厘米画，裁掉空边，出 out 像素宽的蒙版
    s=out*K/w; im=Image.new('L',(out*K,round(h*s)),0); d=ImageDraw.Draw(im); fn(d,s); im=im.crop(im.getbbox()); w,h=im.width/s,im.height/s; return cv2.resize(np.asarray(im).astype(np.float32)/255,(out,round(h*s/K)),interpolation=cv2.INTER_AREA)
def words(d,s,t,x,base,cap,font,track=0.,fat=0.,fill=255,ref='H',mid=False): # x、base：左边、基线，厘米；cap：ref 这个字多高
    f=ImageFont.truetype(font,1000); b=f.getbbox(ref,anchor='ls'); f=ImageFont.truetype(font,round(cap*s/(b[3]-b[1])*1000)); w=[f.getlength(c)/s+track for c in t]; x-=sum(w)/2 if mid else 0
    for c,a in zip(t,w): d.text((x*s,base*s),c,fill,font=f,anchor='ls',stroke_width=round(fat*s)); x+=a
    return x-track
dot=lambda d,s,x,y,r,v=255:d.ellipse([(x-r)*s,(y-r)*s,(x+r)*s,(y+r)*s],fill=v)
def flavor(d,s): c=.125; dot(d,s,.125,c,.115); dot(d,s,.125,c,.094,0); dot(d,s,.125,c,.066); x=words(d,s,'SEA SALT CITRUS',.42,c+.085,.17,'ds/gruppo.ttf',.085,.006); words(d,s,'8',x+.28,c+.085,.17,'ds/gruppo.ttf',0,.006)
def crush(d,s):
    c=.40; dot(d,s,c,c,.105); go=lambda t,a:((c+math.cos(a)*t)*s,(c+math.sin(a)*t)*s)
    for i in range(16): a=2*math.pi*(i+.5)/16; k=.385*(1,.80,.94,.72)[i%4]; d.polygon([go(.165,a-.058),go(k,a-.105),go(k,a+.105),go(.165,a+.058)],fill=255)
    for i,t in enumerate(('海塩シトラス','カプセル','搭載')): words(d,s,t,.90,.250+.247*i,.215,'ds/gothic-b.ttf',.004,ref='塩')
    d.polygon([(q*s,r*s) for q,r in ((2.70,.40),(2.93,.04),(4.86,.04),(4.86,.76),(2.93,.76))],fill=255)
    for i,t in enumerate(('火をつける前に','つぶしてください')): words(d,s,t,3.875,.355+.285*i,.215,'ds/gothic-b.ttf',.004,fill=0,ref='塩',mid=True)
wr('taste',mono(art(5.3,.25,1440,flavor)),95); wr('capsule',mono(art(4.88,.80,1440,crush)),95)
print({f[:-5]:os.path.getsize(O+f)//1024 for f in ('front.webp','face.webp','neck.webp','hang.webp','logo.webp','void.webp','kojima.webp','small.webp','bead.webp','tape.webp','taste.webp','capsule.webp')})
