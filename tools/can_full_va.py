# VA-11 HALL-A 啤酒罐的完全体：没剪开、没压瘪的整罐，一张产品照。Blender 光线追踪（pip install bpy）。cd tools && python3 can_va.py /tmp/canva && python3 can_full_va.py <输出.png> [宽] [采样数]
#   尺寸照真的 350 毫升罐（厘米）：直径 6.6、高 12.2、站脚 4.8、罐口 5.4。标签是 can_va.py 排的整张（/tmp/can-label.png，半圈，正反两面一样），罐肩和罐底是光铝
import bpy, math, sys, os, numpy as np, cv2; from mathutils import Vector
OUT=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 1200; SPP=int(sys.argv[3]) if len(sys.argv)>3 else 128; FACE=3.95 # FACE：标签上离左边几厘米的地方正对镜头。3.95 时左边看得到白边上的酒名，右边是她的背影
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=True; c.max_bounces=9; c.transmission_bounces=6; c.glossy_bounces=5; c.sample_clamp_indirect=5; c.caustics_reflective=c.caustics_refractive=False; sc.view_settings.view_transform='Khronos PBR Neutral'; r.resolution_x=W; r.resolution_y=round(W*4/3); r.filepath=OUT; r.image_settings.file_format='PNG'
def mat(name,**k): m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; [setattr(b.inputs[a.replace('_',' ')],'default_value',v) for a,v in k.items()]; return m,m.node_tree,b
def obj(n,v,f,m,smooth=True,uv=None):
    me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); me.materials.append(m)
    if uv: l=me.uv_layers.new(); [setattr(l.data[i],'uv',uv[me.loops[i].vertex_index]) for i in range(len(me.loops))]
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def lathe(n,prof,m,N=256,uv=False): # prof：[半径, 高]，从下往上，外面朝外
    v=[];f=[];t=[]; k=len(prof)
    for i in range(N+1):
        a=-math.pi+i/N*2*math.pi
        for q,y in prof: v.append((math.sin(a)*q,-math.cos(a)*q,y)); t.append(((FACE+a*3.3)/10.365,(y-1.2)/9))
    for i in range(N):
        for j in range(k-1): a=i*k+j; b=a+k; f.append((a,b,b+1,a+1))
    return obj(n,v,f,m,uv=t if uv else None)
def bez(p,n=14): # 折线磨圆：Catmull-Rom
    p=[p[0]]+list(p)+[p[-1]]; o=[]
    for i in range(1,len(p)-2):
        a,b,c_,d=[np.array(q,float) for q in p[i-1:i+3]]
        for t in np.arange(n)/n: o.append(tuple(.5*((2*b)+(c_-a)*t+(2*a-5*b+4*c_-d)*t*t+(3*b-a-3*c_+d)*t**3)))
    return o+[tuple(p[-1])]
# 光铝：竖着极细的拉伸纹
alu,t,b=mat('alu',Base_Color=(.80,.81,.83,1),Metallic=1.,Roughness=.24); n=t.nodes; L=t.links.new; co=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(34,34,.35); L(co.outputs['Object'],mp.inputs[0]); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=3; L(mp.outputs[0],ns.inputs['Vector']); mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.17; mr.inputs['To Max'].default_value=.33; L(ns.outputs[0],mr.inputs[0]); L(mr.outputs[0],b.inputs['Roughness'])
lid,_,_=mat('lid',Base_Color=(.83,.84,.86,1),Metallic=1.,Roughness=.20); hole,_,_=mat('dark',Base_Color=(.25,.25,.26,1),Metallic=1.,Roughness=.35)
# 罐身：油墨印在铝上，透一点金属光，外面一层清漆
ink,t,b=mat('ink',Metallic=.30,Roughness=.34,Coat_Weight=.7,Coat_Roughness=.07); im=t.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load('/tmp/can-label.png'); im.extension='REPEAT'; im.interpolation='Cubic'; t.links.new(im.outputs[0],b.inputs['Base Color'])
foot=[(.001,1.04),(.6,1.02),(1.25,.92),(1.78,.70),(2.12,.40),(2.25,.21),(2.33,.06),(2.40,0.),(2.46,.045),(2.495,.15),(2.555,.27),(2.70,.41),(2.93,.59),(3.12,.79),(3.235,1.0),(3.288,1.14),(3.3,1.2)]
neck=[(3.3,10.2),(3.3,10.34),(3.268,10.52),(3.17,10.74),(3.02,10.98),(2.86,11.22),(2.735,11.45),(2.655,11.66),(2.615,11.82),(2.61,11.90)]
seam=[(2.61,11.90),(2.665,11.915),(2.70,11.95),(2.705,12.02),(2.70,12.12),(2.675,12.18),(2.62,12.205),(2.56,12.19),(2.525,12.14),(2.50,12.0),(2.43,11.72),(2.385,11.585),(2.33,11.545),(2.275,11.585),(2.245,11.70),(2.21,11.765),(2.14,11.785),(.001,11.79)]
lathe('foot',bez(foot,6),alu); lathe('body',[(3.3,1.2+9*i/60) for i in range(61)],ink,uv=True); lathe('neck',bez(neck,8),alu); lathe('end',bez(seam,8),lid)
# 罐口：开口的刻痕、铆钉、拉环。拉环是一片卷了边的铝，后半截一个指孔
def ring(pts,m,z,depth,ext=0.,cyc=True,fill='NONE',holes=()):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='2D' if fill!='NONE' else '3D'; cu.bevel_depth=depth; cu.bevel_resolution=4; cu.extrude=ext
    if fill!='NONE': cu.fill_mode=fill
    for q in (pts,)+tuple(holes): s=cu.splines.new('POLY'); s.points.add(len(q)-1); [setattr(s.points[i],'co',(*p,0,1)) for i,p in enumerate(q)]; s.use_cyclic_u=cyc
    o=bpy.data.objects.new('c',cu); sc.collection.objects.link(o); cu.materials.append(m); o.location=(0,0,z); return o
ell=lambda cx,cy,a,b_,p=2.,n_=96:[(cx+a*math.copysign(abs(math.cos(t))**(2/p),math.cos(t)),cy+b_*math.copysign(abs(math.sin(t))**(2/p),math.sin(t))) for t in np.linspace(0,2*math.pi,n_,endpoint=False)]
top=11.79; G=bpy.data.objects.new('top',None); sc.collection.objects.link(G); parts=[ring(ell(0,-1.02,.92,.98,2.3),lid,top+.004,.022),ring(ell(0,-1.02,.76,.82,2.3),lid,top-.004,.016),ring(ell(0,.10,.80,1.36,2.5),lid,top+.135,.045,.018,fill='BOTH',holes=(ell(0,.72,.46,.42,2.4),)),ring(ell(0,-.62,.40,.34),lid,top+.19,.02)]
bpy.ops.mesh.primitive_cylinder_add(radius=.23,depth=.22,location=(0,0,top+.10),vertices=48); rv=bpy.context.object; rv.data.materials.append(lid); d=rv.modifiers.new('b','BEVEL'); d.width=.05; d.segments=4; parts.append(rv)
for o in parts: o.parent=G
G.rotation_euler=(0,0,math.radians(28))
# 刚从冰箱里拿出来：罐身上挂着水珠，小的多大的少，互不重叠，大的往下坠一点
wat,t,b=mat('water',Base_Color=(1,1,1,1),Roughness=.0,IOR=1.333,Transmission_Weight=1.); lp,tr,mx=[t.nodes.new('ShaderNode'+q) for q in ('LightPath','BsdfTransparent','MixShader')]; t.links.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]); t.links.new(b.outputs[0],mx.inputs[1]); t.links.new(tr.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],t.nodes['Material Output'].inputs[0]) # 光要透得过去，不然底下是黑的
rng=np.random.default_rng(7); got=[]; V=[];F=[]; prof=[p for p in bez(neck,8)]
bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=1); s0=bpy.context.object; sv=np.array([v.co[:] for v in s0.data.vertices]); sf=[tuple(p.vertices) for p in s0.data.polygons]; bpy.data.objects.remove(s0)
rad=lambda z:3.3 if z<10.34 else float(np.interp(z,[p[1] for p in prof],[p[0] for p in prof]))
for k in range(5200):
    a=rng.uniform(-1.75,1.75); z=rng.uniform(1.15,11.5); q=.014+.088*rng.random()**5; q*=.8 if z>10.3 else 1.
    if len(got)>900: break
    if any(abs(z-g[1])<q+g[2]+.02 and math.hypot((a-g[0])*3.3,z-g[1])<q+g[2]+.02 for g in got): continue
    got.append((a,z,q)); R=rad(z); lo=(rad(z-.05)-rad(z+.05))/.1; nz=lo/math.hypot(1,lo); nr=1/math.hypot(1,lo); N_=np.array([math.sin(a)*nr,-math.cos(a)*nr,nz]); T_=np.array([math.cos(a),math.sin(a),0]); U_=np.cross(N_,T_); C_=np.array([math.sin(a)*R,-math.cos(a)*R,z]); st=1+.35*min(1,q/.1); w=sv.copy(); wob=1+.06*np.sin(3*np.arctan2(w[:,1],w[:,0])+rng.uniform(0,6)); P=C_+np.outer(w[:,0]*wob*q,T_)+np.outer(w[:,1]*wob*q*st,U_)+np.outer(w[:,2]*q*.46,N_); b0=len(V); V+=P.tolist(); F+=[tuple(i+b0 for i in p) for p in sf]
obj('drops',V,F,wat)
# 台面：吧台那种又暗又亮的石头；背景是应用里那张虚掉的夜城
tb,t,b=mat('table',Base_Color=(.012,.009,.018,1),Roughness=.16,Specular_IOR_Level=.6); n=t.nodes; ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=.9; ns.inputs['Detail'].default_value=6; mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.10; mr.inputs['To Max'].default_value=.27; t.links.new(ns.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Roughness']); obj('table',[(-90,-60,0),(90,-60,0),(90,58,0),(-90,58,0)],[(0,1,2,3)],tb,False)
bk,t,b=mat('back'); im=t.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.abspath('../assets/va/cave.webp')); em=t.nodes.new('ShaderNodeEmission'); em.inputs[1].default_value=1.15; t.links.new(im.outputs[0],em.inputs[0]); t.links.new(em.outputs[0],t.nodes['Material Output'].inputs[0]); uvn=t.nodes.new('ShaderNodeTexCoord'); sx=t.nodes.new('ShaderNodeSeparateXYZ'); fd=t.nodes.new('ShaderNodeMapRange'); fd.interpolation_type='SMOOTHSTEP'; [setattr(fd.inputs[a],'default_value',v) for a,v in (('From Min',0.),('From Max',.30),('To Min',.10),('To Max',1.2))]; t.links.new(uvn.outputs['UV'],sx.inputs[0]); t.links.new(sx.outputs[1],fd.inputs[0]); t.links.new(fd.outputs[0],em.inputs[1]); h=66; w=h*1280/956; obj('back',[(-w/2,57,-.5),(w/2,57,-.5),(w/2,57,h-.5),(-w/2,57,h-.5)],[(0,1,2,3)],bk,False,[(0,0),(1,0),(1,1),(0,1)])
# 灯：环境用应用里打金属的那张；左前一条长柔光，两边各一条霓虹勾边
e=(cv2.imread('../assets/ds/env.webp').astype(np.float32)/255)**2.2; e=e/(1-e*.985); cv2.imwrite('/tmp/can-env.hdr',e); wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; t=wd.node_tree; ev=t.nodes.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load('/tmp/can-env.hdr'); t.links.new(ev.outputs[0],t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value=.42
def lamp(p,sx,sy,power,col,to=(0,0,6.5)):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=power; l.color=col; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
lamp((-17,-25,17),7,24,9400,(1,.965,.92)); lamp((23,-13,12),5,22,2300,(.92,.93,1)); lamp((20,16,11),4,24,2600,(1,.12,.62)); lamp((-21,15,11),4,24,1500,(.16,.62,1)); lamp((0,-6,34),16,12,2300,(1,.97,.95))
ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; D=62.; el=math.radians(14.5); at=Vector((0,0,6.0)); o.location=at+Vector((0,-D*math.cos(el),D*math.sin(el))); o.rotation_euler=(at-o.location).to_track_quat('-Z','Y').to_euler(); ca.sensor_fit='VERTICAL'; ca.sensor_height=36; ca.lens=36*D/17.0; ca.dof.use_dof=True; ca.dof.focus_distance=D-3.2; ca.dof.aperture_fstop=1.1; ca.clip_end=500
bpy.ops.render.render(write_still=True)
