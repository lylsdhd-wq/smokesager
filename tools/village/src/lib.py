# 八尺夫人 120s 扁盒：画每一面的公共部分。单位厘米，S 是每厘米多少像素
import numpy as np, io, os
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from fontTools.ttLib import TTFont
HERE=os.path.dirname(os.path.abspath(__file__)); V=HERE+'/../'; S=300; PT=.03528
L,W,T=12.4,6.6,1.6; LID=.82   # 照元梁给的日版黑盒量出来的比例：长、宽、厚；盖子的边高
def ttf(p):
    f=TTFont(p); f.flavor=None; b=io.BytesIO(); f.save(b); return b.getvalue()
_R={'gothic':ttf(HERE+'/fonts/gothic.woff2'),'num':ttf(HERE+'/../../../fonts/num.woff2')}
for k in ('serif','garamond'): _R[k]=ttf(f'{HERE}/fonts/{k}.woff2')
_c={}
def font(n,px):
    k=(n,round(px,1))
    if k not in _c: _c[k]=ImageFont.truetype(io.BytesIO(_R[n]),k[1])
    return _c[k]
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
G=lambda a,s: nd.gaussian_filter(a,(s,s)+(0,)*(a.ndim-2)) if s>0 else a
def load(n,mode='RGB'): return np.asarray(Image.open(V+n).convert(mode),np.float32)/255
def resize(a,w,h):
    f=lambda c: np.asarray(Image.fromarray(c.astype(np.float32),'F').resize((int(w),int(h)),Image.LANCZOS))
    return np.clip(f(a) if a.ndim==2 else np.stack([f(a[...,i]) for i in range(a.shape[2])],-1),0,1)
lum=lambda a: a[...,0]*.3+a[...,1]*.59+a[...,2]*.11
class Face:   # 一面：颜色、高低、金属、粗糙
    def __init__(s,w,h,col=(0,0,0),rough=.5):
        s.w,s.h=w,h; n=(round(h*S),round(w*S)); s.c=np.empty(n+(3,),np.float32); s.c[:]=col; s.z=np.zeros(n,np.float32); s.m=np.zeros(n,np.float32); s.r=np.full(n,rough,np.float32)
    def put(s,a,x,y,arr,which='c'):   # 左上角放在 x,y 厘米。a 是遮罩
        X,Y=round(x*S),round(y*S); H_,W_=a.shape; x0,y0=max(X,0),max(Y,0); x1,y1=min(X+W_,s.c.shape[1]),min(Y+H_,s.c.shape[0])
        if x1<=x0 or y1<=y0: return
        sl=np.s_[y0:y1,x0:x1]; q=np.s_[y0-Y:y1-Y,x0-X:x1-X]; t=getattr(s,which); A=a[q]; v=arr[q] if hasattr(arr,'shape') and np.ndim(arr)>=2 else np.asarray(arr,np.float32)
        if t.ndim==3: t[sl]=t[sl]*(1-A[...,None])+v*A[...,None]
        else: t[sl]=t[sl]*(1-A)+v*A
    def mask(s,fn):
        im=Image.new('L',(s.c.shape[1],s.c.shape[0]),0); fn(ImageDraw.Draw(im)); return np.asarray(im,np.float32)/255
    def ink(s,m,col,rough=.55,z=0): s.c=s.c*(1-m[...,None])+np.asarray(col,np.float32)*m[...,None]; s.m*=1-m; s.r=s.r*(1-m)+rough*m; s.z+=z*m
    def foil(s,m,col,rough=.2,z=-.25): s.c=s.c*(1-m[...,None])+np.asarray(col,np.float32)*m[...,None]; s.m=np.maximum(s.m*(1-m),m); s.r=s.r*(1-m)+rough*m; s.z+=z*m
    def save(s,name):
        os.makedirs(os.path.dirname(name),exist_ok=True)
        Image.fromarray((np.clip(s.c,0,1)*255+.5).astype(np.uint8)).save(name+'_c.png',compress_level=1)
        z=s.z; lo,hi=-2.,2.; Image.fromarray((np.clip((z-lo)/(hi-lo),0,1)*65535).astype(np.uint16)).save(name+'_z.png',compress_level=1)
        Image.fromarray((np.stack([s.m,s.r,s.m*0],-1).clip(0,1)*255+.5).astype(np.uint8)).save(name+'_mr.png',compress_level=1)
def tw(t,f,s,tr=0): return font(f,s*S).getlength(t)/S+tr*s*(len(t)-1)
def text(d,t,x,y,s,f='gothic',al='left',tr=0):   # 基线
    w=tw(t,f,s,tr); x-= w/2 if al=='center' else w if al=='right' else 0; F=font(f,s*S)
    if not tr: d.text((x*S,y*S),t,font=F,fill=255,anchor='ls'); return
    for ch in t: d.text((x*S,y*S),ch,font=F,fill=255,anchor='ls'); x+=F.getlength(ch)/S+tr*s
def phrases(t,w,s,tr=0):
    q=t.split('|'); n=len(q); b=[None]*(n+1); b[n]=(0,0,[])
    for i in range(n-1,-1,-1):
        ln=''
        for j in range(i+1,n+1):
            ln+=q[j-1]; v=tw(ln,'gothic',s,tr)-(s*.5 if ln[-1] in '、。' else 0)
            if v>w and j>i+1: break
            c=(b[j][0]+1,b[j][1]+(0 if j==n else ((w-v)/s)**2),[ln]+b[j][2])
            if b[i] is None or c[:2]<b[i][:2]: b[i]=c
    return b[0][2]
NF="たばこの|煙は、|周りの|人の|健康に|悪影響を|及ぼします。|健康|増進法で|禁じられて|いる|場所では|喫煙|できません。"
AGE="20歳未満の者の|喫煙は、|法律で|禁じられて|います。"
NB="喫煙は、|様々な|疾病になる|危険性を|高め、|あなたの|健康寿命を|短くする|おそれが|あります。|ニコチンには|依存性が|あります。"
def notice(F,paras,x,w,y0,y1,pt,col=(.93,.93,.92),lead=1.34,tr=.02,al='left',cy=True,glow=None,rough=.6):
    s=pt*PT; L_=[]; 
    for i,t in enumerate(paras):
        for k,ln in enumerate(phrases(t,w,s,tr)): L_.append((ln,s*.45 if i and not k else 0))
    h=sum(s*lead+g for _,g in L_)-s*(lead-1); y=(y0+y1-h)/2 if cy else y1-h
    def dr(d):
        yy=y
        for ln,g in L_: yy+=g; text(d,ln,x if al=='left' else x+w/2,yy+s*.88,s,tr=tr,al=al); yy+=s*lead
    m=F.mask(dr)
    if glow is not None:
        c,a=glow
        for sg,k in ((.16,1.3),(.05,1.5)): g=np.clip(G(m,sg*S)*k*a,0,1); F.c=F.c*(1-g[...,None])+np.asarray(c,np.float32)*g[...,None]
    F.ink(m,col,rough); print('notice lines',len(L_),'h %.2f'%h,'y %.2f-%.2f'%(y,y+h)); return y,y+h
# 标志：原图带透明，金属感交给渲染，颜色取原图的深浅
def sprite(n,wcm,box=None):
    a=np.asarray(Image.open(V+n).convert('RGBA'),np.float32)/255
    if box: a=a[box[1]:box[3],box[0]:box[2]]
    al=a[...,3]; ys,xs=np.where(al>.08); a=a[ys.min():ys.max()+1,xs.min():xs.max()+1]; w=round(wcm*S); return resize(a,w,a.shape[0]*w/a.shape[1])
# JAN 短码、回收标志
JL=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"]
def jan8(c7='4906021'):
    c7=c7[:7]; s=sum(int(c)*(3 if i%2==0 else 1) for i,c in enumerate(c7)); d=c7+str(-s%10)
    return d,"101"+"".join(JL[int(c)] for c in d[:4])+"01010"+"".join("".join('10'[int(b)] for b in JL[int(c)]) for c in d[4:])+"101"
