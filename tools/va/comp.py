# 把版摆到一整张展开的盒子上。坐标都是厘米，原点在正面左上角；左侧 x<0，右侧 x>5.5，盒顶 y<0，盒底 y>8.8；背面单独一套坐标（bk=True）
import cv2,numpy as np,json,os,sys
A=os.path.dirname(os.path.abspath(__file__))+'/'; S=160; W,H,D=5.5,8.8,2.3; CW,CH=round((2*(W+D))*S),round((H+2*D)*S)
ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); G=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
Y,X=np.mgrid[0:CH,0:CW].astype(np.float32); X=(X+.5)/S-D; Y=(Y+.5)/S-D # 每个像素的厘米坐标（正面那套）
_c={}
def rd(n):
    if n not in _c:
        p=cv2.imread(A+n+'.webp',-1).astype(np.float32)/255; _c[n]=p if p.shape[2]==4 else np.dstack([p,np.ones(p.shape[:2],np.float32)])
    return _c[n]
hexc=lambda h:np.array([int(h[i:i+2],16)/255 for i in (5,3,1)],np.float32)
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
    def save(s,v,cfg):
        o=f'/tmp/va/{v}/'; os.makedirs(o,exist_ok=True); w=lambda n,a:cv2.imwrite(o+n+'.webp',(np.clip(a,0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,96])
        w('c',s.C); z=np.zeros_like(s.F); w('f',np.dstack([s.O,s.F,z])); w('r',np.dstack([z,z,s.R])); lum=s.C@np.array([.114,.587,.299],np.float32); k=ss(.52,.40,G(lum,1.2)); a=np.dstack([z,z,z,k]); w('k',a) # k：暗的地方，字在这里要变白
        f=s.C[round((D+H)*S):,round(D*S):round((D+W)*S)]; w('foot',f); json.dump(cfg,open(o+'cfg.json','w'),ensure_ascii=False); print(v,'ok')
def strung(k,n='logo',cut=640): # 标志的字不动，下面的绳子拉长 k 倍
    p=rd(n); a=p[:cut]; b=p[cut:]; b=cv2.resize(b,(b.shape[1],round(b.shape[0]*k)),interpolation=cv2.INTER_CUBIC); return np.clip(np.vstack([a,b]),0,1)
def ink(p,c): q=p.copy(); q[...,:3]=hexc(c) if isinstance(c,str) else c; return q
