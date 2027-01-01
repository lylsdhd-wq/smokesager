# 盒上的英文：照元梁选的字母表，一个字母一个字母描成干净的轮廓
from lib import *
import string
from PIL import ImageDraw
_sh=np.asarray(Image.open(V+'font-alphabet.webp').convert('L'),np.float32)/255; BASE={0:75,1:195,2:315}; U=10
def _cell(ch,small):
    i=string.ascii_uppercase.index(ch); r,c=divmod(i,9); y0=(385 if small else 0)+r*120; x0=round(c*110.1); a=1-_sh[y0+24:y0+119,x0+3:min(x0+(330 if 0 else 109),990)]; a=np.where(a>.15,a,0); return a,(457-385 if small else 75)-24
_g={}
def glyph(ch,small=False):   # 返回放大过的轮廓、左边界、基线位置
    if (ch,small) in _g: return _g[ch,small]
    a,b=_cell(ch,small); a=np.pad(a,4); b+=4; im=np.asarray(Image.fromarray(a,'F').resize((a.shape[1]*U,a.shape[0]*U),Image.BICUBIC)); m=smooth(.40,.60,G(im,U*.42)); xs=np.where(m.max(0)>.5)[0]; body=m[:round(b*U)+4]; bx=np.where(body.max(0)>.5)[0]; _g[ch,small]=(m,xs[0],xs[-1],bx[-1],b*U); return _g[ch,small]
def word(t,capcm,gap=.16,space=.55):   # capcm：大写字母多高（厘米）。大写照大写，小写用小一号的那套。拖尾巴不占位置
    k=capcm*S/(38*U); H_=round(capcm*S*2.1); base=round(capcm*S*1.25); items=[]; x=0
    for ch in t:
        if ch==' ': x+=space*capcm*S; continue
        if ch=="'": items.append((None,x,0)); x+=(.14+gap)*capcm*S; continue
        m,x0,x1,bx,by=glyph(ch.upper(),ch.islower()); items.append((m,x-x0*k,by)); x+=(bx-x0)*k+gap*capcm*S
    W_=round(x+capcm*S*.9); out=np.zeros((H_,W_),np.float32)
    for m,ox,by in items:
        if m is None:   # 撇号字母表里没有，照它的尖尾巴画一个小楔子
            q=Image.new('L',(out.shape[1]*3,out.shape[0]*3),0); u=capcm*S*3; X=ox*3; Y=(base-capcm*S)*3; ImageDraw.Draw(q).polygon([(X+.02*u,Y),(X+.16*u,Y),(X+.03*u,Y+.34*u)],fill=255); out=np.maximum(out,np.asarray(q.resize((out.shape[1],out.shape[0]),Image.LANCZOS),np.float32)/255); continue
        q=np.asarray(Image.fromarray(m,'F').resize((round(m.shape[1]*k),round(m.shape[0]*k)),Image.LANCZOS)).clip(0,1); X,Y=round(ox),round(base-by*k); sx=max(-X,0); sy=max(-Y,0); q=q[sy:,sx:]; X+=sx; Y+=sy; h=min(q.shape[0],H_-Y); w=min(q.shape[1],W_-X); out[Y:Y+h,X:X+w]=np.maximum(out[Y:Y+h,X:X+w],q[:h,:w])
    return out,base,x-gap*capcm*S
def title(F,t,cx,y,cap,col=(.95,.95,.97),gap=.16,rough=.26,z=.5,space=.55):   # 居中，y 是基线
    o,b,w=word(t,cap,gap,space); m=np.zeros_like(F.m); X,Y=round(cx*S-w/2),round(y*S-b); ys,xs=max(-Y,0),max(-X,0); q=o[ys:,xs:]; Y+=ys; X+=xs; h,wd=min(q.shape[0],m.shape[0]-Y),min(q.shape[1],m.shape[1]-X); m[Y:Y+h,X:X+wd]=q[:h,:wd]
    sh=np.clip(G(m,.03*S)*1.2,0,1)*(1-m); F.c*=(1-.45*sh)[...,None]; F.z=F.z*(1-m)+z*m; F.foil(m,col,rough,0); return w/S
