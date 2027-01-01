# 桌面：照元梁给的圆桌面。红棕老漆磨得发哑，细细的斜纹，几片软软的深色，零星浅色擦痕。没有水渍、没有漆裂、没有桌边。60 × 45 厘米
import numpy as np; from PIL import Image, ImageDraw; from scipy import ndimage as nd
from scipy.spatial import cKDTree
K=60; H,W=45*K,60*K; rg=np.random.default_rng(21); f32=np.float32
def nz(h,w,sy,sx): v=nd.gaussian_filter(rg.normal(size=(h,w)).astype(f32),(sy,sx),mode='wrap',truncate=3); return v/v.std()
def up(v): return np.asarray(Image.fromarray(v.astype(f32)).resize((W,H),Image.BICUBIC))
big=lambda sy,sx: up(nz(H//10,W//10,sy,sx))
S=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
yy,xx=np.mgrid[0:H,0:W].astype(f32); warp=big(16,40)*6; W_=lambda a: nd.map_coordinates(a,[(yy+warp)%H,xx],order=1,mode='wrap')
b1=big(30,30); b2=big(11,12); b3=big(4,4.4); b4=big(1.3,1.6); cloud=.60*b1+.42*b2+.16*b3+.05*b4
grain=W_(nz(H,W,1.0,16)); ribbon=W_(up(nz(H//4,W//4,1.6,16))); pore=S(1.75,2.5,W_(nz(H,W,.62,4.2)))
# 漆色：深的地方是积了多年的蜡和污，亮的地方透出红
dark=np.array([.235,.098,.068]); mid=np.array([.400,.178,.108]); red=np.array([.470,.190,.100]); bare=np.array([.600,.395,.270])
t=S(-2.3,.75,cloud*.95+.06*ribbon+.03*grain)[...,None]; c=dark*(1-t)+mid*t; u=(S(.1,2.1,b2+.25*b3+.05*ribbon)*.50)[...,None]; c=c*(1-u)+red*u
# 磨秃的地方：一片片短短的擦痕，露出发白的木头
im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im); m=np.clip(.05+.8*S(.7,2.3,.75*big(7,8)+.55*b3),0,1); cand=rg.integers(0,[W,H],(34000,2)); keep=cand[rg.random(len(cand))<m[cand[:,1],cand[:,0]]]
for x,y in keep: a=rg.normal(.0,.55)+(1.35 if rg.random()<.28 else 0); l=rg.gamma(2.0,6.5); d.line([(x,y),(x+l*np.cos(a),y+l*np.sin(a))],fill=int(rg.uniform(60,235)),width=int(rg.choice([1,1,2,2,3])))
scuff=nd.gaussian_filter(np.asarray(im,f32)/255,.7)*(1-.4*S(.2,1.2,-grain)); haze=(m-.05).clip(0,1)*(.05+.06*grain+.04*ribbon).clip(0,.25); w=np.clip(scuff*.40+haze,0,.6)[...,None]; c=c*(1-w)+bare*w
st=0.
# 磕出来的小坑、长划痕
im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im)
for _ in range(60): x,y=rg.integers(0,W),rg.integers(0,H); r=rg.uniform(.8,2.4); d.ellipse([x-r*rg.uniform(1,2.4),y-r,x+r,y+r],fill=int(rg.uniform(90,255)))
dent=nd.gaussian_filter(np.asarray(im,f32)/255,.9); im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im)
for _ in range(150):
    x,y=rg.uniform(0,W),rg.uniform(0,H); a=rg.uniform(-.7,.7)+(np.pi/2 if rg.random()<.2 else 0); p=[(x,y)]
    for _ in range(rg.integers(4,12)): a+=rg.normal(0,.05); x+=14*np.cos(a); y+=14*np.sin(a); p.append((x,y))
    d.line(p,fill=int(rg.uniform(50,200)),width=1)
scr=nd.gaussian_filter(np.asarray(im,f32)/255,.55); c=c*(1-.55*scr[...,None])+bare*.9*.55*scr[...,None]; c*=(1-.6*dent)[...,None]
cr=0.
c*=(1+.040*np.clip(grain,-2.5,2.5)+.018*np.clip(ribbon,-2,2))[...,None]; c*=(1-.34*pore*(1-.4*t[...,0]))[...,None]
c=c*np.array([1.06,1.20,1.36]); c=c+(c.mean(2,keepdims=True)-c)*.06
rough=np.clip(.40+.063*b3+.05*b2+.30*w[...,0]+.25*pore+.2*cr+.25*dent+.12*st-.02*grain,.2,.9); z=np.clip(.6+.035*grain-.16*pore-.10*cr-.35*dent-.16*scr-.08*w[...,0]+.05*b3+.05*b2,0,1)
Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).save('/tmp/v120/tex/wood_c.png'); Image.fromarray((rough*255).astype(np.uint8)).save('/tmp/v120/tex/wood_r.png'); Image.fromarray((z*65535).astype(np.uint16)).save('/tmp/v120/tex/wood_z.png')
