# VA-11 HALL-A 啤酒罐身的瘪和褶子。不是画的，是压出来的：一圈薄铝皮，下沿固定在罐底上，五根手指按进去，上沿再拧一点、压一点，Blender 的薄片物理自己算它怎么折，出来就是真瘪罐子那种一片一片的面和利棱（用算式切平面、自己写的弹簧都试过，一个像折纸，一个像拧毛巾）
#   cd tools && python3 crush_va.py [输出目录] [转到哪面]     从存好的 va/crush.npz 出图
#   cd tools && python3 crush_va.py press                     重新压一次（pip install bpy，约一分半）
#   can-d 四格灰图：朝向 x、朝向 y、朝向 z（罐子自己的坐标）、折得多厉害；can-h 三格灰图，从左到右是 x、y、z 各挪了多少，0.5 是没动
#   都是罐身摊开：横着一圈，从背后开始，正面在中间；竖着从 B0 到 TOP，第一行在最上面。K、R、B0、TOP、REACH 跟 src/can.js 对着
import numpy as np, os, sys
K=.74; R=3.3*K; B0=1.32*K; Y1=6.1; TOP=4.40; REACH=1.2; TAU=2*np.pi; NA,NY=272,90
def press(bend=120,twist=2,down=.30,frames=56,k=.68):
    import bpy, math; from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.gravity=(0,0,0); sc.frame_start=1; sc.frame_end=frames
    A,Y=np.meshgrid(-np.pi+np.arange(NA)/NA*TAU,np.linspace(B0,Y1,NY)); r=R+np.random.default_rng(3).normal(0,.0015,A.shape); P=np.stack([np.sin(A)*r,-np.cos(A)*r,Y],-1).reshape(-1,3) # Blender 里 z 朝上，正面朝 -y
    me=bpy.data.meshes.new('can'); me.from_pydata(P.tolist(),[],[(j*NA+i,j*NA+(i+1)%NA,(j+1)*NA+(i+1)%NA,(j+1)*NA+i) for j in range(NY-1) for i in range(NA)]); ob=bpy.data.objects.new('can',me); sc.collection.objects.link(ob); bpy.context.view_layer.objects.active=ob
    ob.vertex_groups.new(name='pin').add(list(range(2*NA))+list(range((NY-2)*NA,NY*NA)),1.0,'REPLACE'); ob.shape_key_add(name='Basis'); q=ob.shape_key_add(name='press'); c,s=math.cos(math.radians(twist)),math.sin(math.radians(twist))
    for v in range((NY-2)*NA,NY*NA): x,y,z=P[v]; q.data[v].co=(c*x-s*y,s*x+c*y,z-down-.02*x)
    q.value=0; q.keyframe_insert('value',frame=int(frames*.30)); q.value=1; q.keyframe_insert('value',frame=int(frames*.85))
    m=ob.modifiers.new('cloth','CLOTH'); q=m.settings; q.quality=10; q.mass=.15; q.air_damping=6; q.tension_stiffness=q.compression_stiffness=400; q.shear_stiffness=300; q.bending_model='ANGULAR'; q.bending_stiffness=bend; q.tension_damping=q.compression_damping=q.shear_damping=20; q.bending_damping=2; q.vertex_group_mass='pin'; q.pin_stiffness=50; m.collision_settings.collision_quality=3; m.collision_settings.distance_min=.01; m.collision_settings.use_self_collision=False; m.point_cache.frame_start=1; m.point_cache.frame_end=frames
    for a0,y0,reach,rad,f0,f1 in ((.92,2.6,1.05,.62,2,.60),(-1.75,3.3,.75,.58,4,.62),(-2.35,2.3,.75,.58,6,.66),(2.75,3.0,.75,.58,6,.66),(-.75,3.3,.55,.50,int(frames*.4),.90)): # 手指：朝哪边、多高、按多深、多粗、什么时候按
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=rad); o=bpy.context.object; o.scale=(1,1,1.35); d=Vector((math.sin(a0),-math.cos(a0),0))
        for fr,dd in ((1,R+rad+.15),(f0,R+rad+.05),(int(frames*f1),R+rad-reach*k)): o.location=d*dd+Vector((0,0,y0)); o.keyframe_insert('location',frame=fr)
        o.modifiers.new('col','COLLISION'); o.collision.thickness_outer=.01; o.collision.cloth_friction=2
    for n in range(1,frames+1): sc.frame_set(n)
    e=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); v=np.empty(len(e.vertices)*3,np.float32); e.vertices.foreach_get('co',v); v=v.reshape(-1,3); np.savez_compressed('va/crush.npz',p=np.stack([v[:,0],v[:,2],-v[:,1]],-1).astype(np.float16)); print('压好了')
if len(sys.argv)>1 and sys.argv[1]=='press': press(); sys.exit()
import cv2; from scipy.ndimage import gaussian_filter1d, map_coordinates
O=(sys.argv[1] if len(sys.argv)>1 else '../assets/va').rstrip('/')+'/'; os.makedirs(O,exist_ok=True); PH=float(sys.argv[2]) if len(sys.argv)>2 else 5.95; W,H=1536,352
# 换到圆筒自己的方向（沿圈、往上、往外），抹掉算出来的细噪点，再加密
p=np.load('va/crush.npz')['p'].astype(np.float64).reshape(NY,NA,3); A,Y=np.meshgrid(-np.pi+np.arange(NA)/NA*TAU,np.linspace(B0,Y1,NY)); d=p-np.stack([np.sin(A)*R,Y,np.cos(A)*R],-1); e=np.stack([d[...,0]*np.cos(A)-d[...,2]*np.sin(A),d[...,1],d[...,0]*np.sin(A)+d[...,2]*np.cos(A)],-1)
for i in range(3): e[...,i]=gaussian_filter1d(gaussian_filter1d(e[...,i],.85,axis=1,mode='wrap'),.85,axis=0,mode='nearest')
a=(np.arange(W)+.5)/W*TAU-np.pi; A,Y=np.meshgrid(a,TOP-(np.arange(H)+.5)/H*(TOP-B0)); q=np.concatenate([e[:,-6:],e,e[:,:6]],1); g=[map_coordinates(q[...,i],[(Y-B0)/(Y1-B0)*(NY-1),((A+PH+np.pi)%TAU)/TAU*NA+6],order=3,mode='nearest') for i in range(3)]
P=np.stack([np.sin(A)*(R+g[2])+np.cos(A)*g[0],Y+g[1],np.cos(A)*(R+g[2])-np.sin(A)*g[0]],-1)
def norm(P): du=np.roll(P,-1,1)-np.roll(P,1,1); dv=-np.gradient(P,axis=0); n=np.cross(du,dv); return n/np.linalg.norm(n,axis=-1,keepdims=True)
# 剪刀剪过的边跟着往里往外卷一点。接头的位置跟 src/can.js 的 nodes 是同一串随机数，剪口是照压瘪以后的高度剪的
seed=19; nodes=[]
def rnd():
    global seed; seed=(seed*16807)%2147483647; return seed/2147483647
for i in range(11):
    b=((i+.5+(rnd()-.5)*.7)/11)*TAU; h=(rnd()-.5)*.17; r=(rnd()-.5)*.13
    if rnd()<.55: rnd()
    rnd(); nodes.append((b,h,r))
def along(v,key):
    v=np.mod(v,TAU); o=np.zeros_like(v)
    for i,(b,*z) in enumerate(nodes): pb,*pz=nodes[i-1]; w=(b-pb)%TAU; s=np.mod(v-pb,TAU); f=s/w; f=f*f*(3-2*f) if key else f; o=np.where(s<=w,pz[key]+(z[key]-pz[key])*f,o)
    return o
rim=3.99-.24*np.cos(a)+along(a,0); N=norm(P); P=P+N*(np.clip(1-(rim[None]-P[...,1])/.55,0,1)**2*along(a,1)[None])[...,None]; N=norm(P)
# 折得多厉害：往两边各走 0.03，朝向差多少
px,py=TAU*R/W,(TOP-B0)/H; ix,iy=max(1,round(.03/px)),max(1,round(.03/py)); ang=lambda p,q:np.arccos(np.clip((p*q).sum(-1),-1,1)); Q=np.pad(N,((iy,iy),(0,0),(0,0)),mode='edge'); fold=np.maximum(ang(np.roll(N,ix,1),np.roll(N,-ix,1))/(2*ix*px)-1/R,ang(Q[2*iy:],Q[:-2*iy])/(2*iy*py)); print('折得最狠',round(float(np.percentile(fold,99.5)),1),'一般',round(float(np.median(fold)),2)); fold=np.clip(fold/10,0,1)
E8=lambda v:(np.clip(v,0,1)*255+.5).astype(np.uint8); cv2.imwrite(O+'can-d.webp',E8(np.block([[N[...,0]*.5+.5,N[...,1]*.5+.5],[N[...,2]*.5+.5,fold]])),[cv2.IMWRITE_WEBP_QUALITY,90])
d=P-np.stack([np.sin(A)*R,Y,np.cos(A)*R],-1); print('挪得最多',round(float(np.abs(d).max()),2),'离轴最近',round(float(np.hypot(P[...,0],P[...,2]).min()),2)); w,h=256,72; cv2.imwrite(O+'can-h.webp',E8(np.hstack([cv2.resize(d[...,i]/REACH*.5+.5,(w,h),interpolation=cv2.INTER_AREA) for i in range(3)])),[cv2.IMWRITE_WEBP_QUALITY,101]); print({n:os.path.getsize(O+n+'.webp')//1024 for n in ('can-d','can-h')})
