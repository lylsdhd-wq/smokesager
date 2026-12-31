# Lucy 桌上那只烟灰缸：厚方缸，四角斜切，角上各一道搁烟的槽，中间圆坑。比例照原声带封面量的，整只缩到 K 倍，槽还留着一支烟的宽度
#   四角、左右都对称，只存八分之一：assets/lucy/ash.bin，手机上翻出另外七份（src/block.js）。cd tools && python3 tray_lucy.py
#   pip install scikit-image fast-simplification
import numpy as np, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
K=.86; H,HW,SL=1.46*K,3.25*K,.20          # 高、底边半宽、每高 1 厘米往里收多少
C,RT,RB,FL=1.02*K,2.44*K,1.97*K,.28*K     # 斜切掉的角、坑口半径、坑底半径、坑底多高
NW,ND=.405,.50                            # 槽的半宽（烟半径 .374）、槽多深
def rmax(a,b,r): return np.minimum(-r,np.maximum(a,b))+np.hypot(np.maximum(r+a,0),np.maximum(r+b,0)) # 两个面相交，棱磨圆 r
def f(x,y,z): # z 朝上
    k=1/np.sqrt(1+SL*SL); ax,ay=np.abs(x),np.abs(y); side=lambda d,w:(d-w+SL*z)*k
    b=rmax(rmax(side(ax,HW),side(ay,HW),.05),side((ax+ay)/np.sqrt(2),(2*HW-C)/np.sqrt(2)),.06); b=rmax(b,z-H,.065); b=rmax(b,-z,.045)
    rr=np.hypot(x,y); s=(RT-RB)/(H-FL); well=(rr-RB-s*(z-FL))/np.sqrt(1+s*s); d=rmax(b,-rmax(well,FL-z,.14),.075)
    for g in (1,-1):
        u,v=(x+g*y)/np.sqrt(2),(x-g*y)/np.sqrt(2); zb=H-ND+NW; c=np.where(z<zb,np.hypot(v,z-zb),np.abs(v))-NW; d=rmax(d,-rmax(c,1.4*K-np.abs(u),.05),.055)
    return d
grad=lambda P,e=1.5e-3:np.stack([f(P[:,0]+e*a,P[:,1]+e*b,P[:,2]+e*c)-f(P[:,0]-e*a,P[:,1]-e*b,P[:,2]-e*c) for a,b,c in np.eye(3)],1)/(2*e)
# 只算 0 ≤ y ≤ x 那一瓣
h=.022; X=np.arange(-2*h,HW+.1,h); Z=np.arange(-.06,H+.06,h); x,y=np.meshgrid(X,X,indexing='ij'); v=np.stack([f(x,y,z) for z in Z],-1)
V,F,_,_=marching_cubes(v,0,spacing=(h,)*3); V=V+np.array([X[0],X[0],Z[0]]); c=V[F].mean(1); F=F[(c[:,1]>=0)&(c[:,0]>=c[:,1])&(c[:,2]>.02)] # 贴着桌子的底不要
def snap(V,F,tol): # 边上的点拉回对称面
    e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1); q,n=np.unique(e,axis=0,return_counts=True); B=np.unique(q[n==1]); V=V.copy(); p=V[B]; a=np.abs(p[:,1])<tol; d=(np.abs(p[:,0]-p[:,1])<tol*1.5)&~(a&(p[:,0]>.05)); p[a&~d,1]=0; m=(p[d,0]+p[d,1])/2; p[d,0]=p[d,1]=m; lo=p[:,2]<.05; p[lo,2]=0; V[B]=p; return V
u=np.unique(F); r=np.full(len(V),-1); r[u]=np.arange(len(u)); V,F=V[u],r[F]; V=snap(V,F,h*1.6)
n=int(sys.argv[1]) if len(sys.argv)>1 else 1500; V,F=fs.simplify(V.astype(np.float32),F.astype(np.int32),target_count=n,agg=3); V=V.astype(float)
for _ in range(3): g=grad(V); V-=(f(*V.T)/np.maximum((g*g).sum(1),.2))[:,None]*g # 拉回真正的面上
V=snap(V,F,.03); N=grad(V); N/=np.linalg.norm(N,axis=1,keepdims=True)
N[np.abs(V[:,1])<1e-6,1]=0; d=np.abs(V[:,0]-V[:,1])<1e-6; m=(N[d,0]+N[d,1])/2; N[d,0]=N[d,1]=m; N/=np.linalg.norm(N,axis=1,keepdims=True)
a,b,c=V[F].transpose(1,0,2); w=np.cross(b-a,c-a); bad=np.linalg.norm(w,axis=1)<1e-9; F=F[~bad]; w=w[~bad]; fl=(w*N[F].sum(1)).sum(1)<0; F[fl]=F[fl][:,::-1]
# 存成 y 朝上：位置 16 位（除以 8000 是厘米）、法线 8 位、面的编号 16 位
P=np.round(V[:,[0,2,1]]*8000).astype('<i2'); Q=np.round(N[:,[0,2,1]]*127).astype('i1'); F=F[:,::-1] # 换了轴，正反面跟着翻
buf=np.array([len(P),len(F)],'<u2').tobytes()+P.tobytes()+Q.tobytes(); buf+=b'\0'*(len(buf)%2)+F.astype('<u2').tobytes(); open('../assets/lucy/ash.bin','wb').write(buf)
print('点',len(P),'面',len(F),len(buf)//1024,'KB','离真面最远',np.abs(f(*V.T)).max().round(4),'高',H,'缸底',FL,'最宽',np.hypot(V[:,0],V[:,1]).max().round(3))
np.savez('/tmp/oct.npz',V=V,F=F,N=N)
