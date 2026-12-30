# VA-11 HALL-A 啤酒罐的完全体：没剪开、没压瘪的整罐，一张产品照。Blender 光线追踪（pip install bpy）。cd tools && python3 can_va.py /tmp/canva && python3 can_full_va.py <输出.png> [宽] [采样数]
#   python3 can_full_va.py lid|base <输出.png> [宽] [采样数]：只拍罐盖、罐底，正对着，透明底，画面 6.8 厘米见方。展开平面图用，拼图在 can_sheet_va.py
#   尺寸照真的 350 毫升罐（厘米）：直径 6.6、高 12.2、站脚 4.8、罐口 5.4。标签是 can_va.py 排的整张（/tmp/can-label.png，半圈，正反两面一样），罐肩和罐底是光铝
import bpy, math, sys, os, numpy as np, cv2; from mathutils import Vector
PART=sys.argv.pop(1) if sys.argv[1] in ('lid','base') else ''; OUT=sys.argv[1]; W=int(sys.argv[2]) if len(sys.argv)>2 else 1200; SPP=int(sys.argv[3]) if len(sys.argv)>3 else 128; FACE=3.95 # FACE：标签上离左边几厘米的地方正对镜头。3.95 时左边看得到白边上的酒名，右边是她的背影
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=True; c.max_bounces=9; c.transmission_bounces=6; c.glossy_bounces=5; c.sample_clamp_indirect=5; c.caustics_reflective=c.caustics_refractive=False; sc.view_settings.view_transform='Khronos PBR Neutral'; r.resolution_x=W; r.resolution_y=W if PART else round(W*4/3); r.film_transparent=bool(PART); r.image_settings.color_mode='RGBA' if PART else 'RGB'; r.filepath=OUT; r.image_settings.file_format='PNG'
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
body=[lathe('foot',bez(foot[:9],6),alu if not PART else alu),lathe('foot2',bez(foot[8:],6),alu),lathe('body',[(3.3,1.2+9*i/60) for i in range(61)],ink,uv=True),lathe('neck',bez(neck,8),alu),lathe('end',bez(seam[:-1],8),lid)]
# 罐盖：照三得利客服页上那张盖子的图做的。中间一块往下压的水滴形，拉环和开口都在里面；开口一圈 C 形的筋和刻痕；拉环上方是凸起的点字「おさけ」，让看不见的人知道这是酒
top=11.785; ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); hyp=np.hypot
def lidz(x,y): # 盖面的高低，开口朝右
    u,w=x+1.16,np.abs(y); L_,r1,r2=2.02,.70,1.16; b_=(r1-r2)/L_; a_=math.sqrt(1-b_*b_); k_=w*-b_+u*a_; drop=np.where(k_<0,hyp(u,w)-r1,np.where(k_>a_*L_,hyp(u-L_,w)-r2,w*a_+u*b_-r1)); z=-.075*(1-ss(-.10,.02,drop))+.022*np.exp(-((drop-.05)/.045)**2)
    q=hyp((x-1.02)/.72,y/.86); an=np.arctan2(y,x-1.02); z+=.034*np.exp(-((q-.72)/.085)**2)*ss(2.75,2.35,np.abs(an)); z-=.022*np.exp(-((q-1.02)/.022)**2) # 筋；刻痕
    z+=.06*(1-ss(.20,.34,hyp(x,y)))
    for cx,dots in ((-.62,((0,1),(1,0))),(-.02,((0,0),(1,1),(1,2))),(.58,((0,0),(0,1),(1,0),(1,2)))): # お 2・4，さ 1・5・6，け 1・2・4・6
        for i,j in dots: z+=.042*np.sqrt(np.clip(1-(hyp(x-cx-.24*(i-.5),y-1.62+.24*(j-1))/.066)**2,0,1))
    return z
g=np.linspace(-2.2,2.2,520); gx,gy=np.meshgrid(g,g); rr=hyp(gx,gy); k=np.where(rr>2.14,2.14/np.maximum(rr,1e-6),1); px,py=gx*k,gy*k; pz=top+lidz(px,py)*ss(2.14,2.05,hyp(px,py)); n_=len(g); keep=rr<2.17; F_=[(i*n_+j,i*n_+j+1,(i+1)*n_+j+1,(i+1)*n_+j) for i in range(n_-1) for j in range(n_-1) if keep[i,j] and keep[i,j+1] and keep[i+1,j] and keep[i+1,j+1]]
def plate(pts,m,z,h,bev,holes=()): # 一片铝，边是圆的
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.bevel_depth=bev; cu.bevel_resolution=5; cu.extrude=h
    for q in (pts,)+tuple(holes): sp=cu.splines.new('POLY'); sp.points.add(len(q)-1); [setattr(sp.points[i],'co',(*p,0,1)) for i,p in enumerate(q)]; sp.use_cyclic_u=True
    o=bpy.data.objects.new('c',cu); sc.collection.objects.link(o); cu.materials.append(m); o.location=(0,0,z); return o
def rrect(x0,x1,h,q,n=14): # 圆角长方形，q 是左、右两头的圆角
    o=[]
    for cx,cy,a0,q_ in ((x1-q[1],h-q[1],0,q[1]),(x0+q[0],h-q[0],90,q[0]),(x0+q[0],-h+q[0],180,q[0]),(x1-q[1],-h+q[1],270,q[1])): o+=[(cx+q_*math.cos(math.radians(a0+90*i/n)),cy+q_*math.sin(math.radians(a0+90*i/n))) for i in range(n+1)]
    return o
slot=[(.47*math.cos(t),.47*math.sin(t)) for t in np.linspace(.75,2*math.pi-.75,60)]+[(.38*math.cos(t),.38*math.sin(t)) for t in np.linspace(2*math.pi-.75,.75,60)]
G=bpy.data.objects.new('top',None); sc.collection.objects.link(G); parts=[obj('panel',np.stack([px,py,pz],-1).reshape(-1,3).tolist(),F_,lid),plate(rrect(-1.62,.72,.70,(.42,.66)),lid,top+.055,.020,.040,holes=(rrect(-1.44,-.74,.47,(.26,.16)),slot)),plate(rrect(-.60,.58,.545,(.12,.50)),lid,top+.100,.006,.012,holes=(rrect(-.54,.52,.485,(.10,.44)),))]
bpy.ops.mesh.primitive_cylinder_add(radius=.19,depth=.20,location=(0,0,top+.05),vertices=64); rv=bpy.context.object; rv.data.materials.append(lid); d=rv.modifiers.new('b','BEVEL'); d.width=.055; d.segments=5; [setattr(p,'use_smooth',True) for p in rv.data.polygons]; parts.append(rv)
for o in parts: o.parent=G
if not PART: G.rotation_euler=(0,0,math.radians(-62))
if PART=='base': # 罐底喷的字：赏味期限和制造年月，一点一点的喷墨
    from PIL import Image, ImageDraw, ImageFont
    f=ImageFont.truetype('va/dot.ttf',16); Q=1600; im_=Image.new('RGB',(Q,Q),(204,207,212)); dr=ImageDraw.Draw(im_); cell=15; lines=('賞味期限 2027.09','製造 2026.12/V11')
    for r_,t_ in enumerate(lines): # 一个字一个字排，数字之间空两个点，不然会粘在一起
        x_,at_=0,[]
        for ch in t_: at_.append((x_,ch)); x_+=5 if ch==' ' else round(f.getlength(ch))+(2 if ord(ch)<128 else 1)
        m_=Image.new('1',(x_+2,18)); [ImageDraw.Draw(m_).text((q,0),ch,1,font=f) for q,ch in at_]; u_=cell*.53; x0=Q/2-x_*u_/2; y0=Q/2-140+r_*165
        for j,i in zip(*np.where(np.asarray(m_))): cx_,cy_=x0+i*u_,y0+j*u_; dr.ellipse((cx_-4.1,cy_-4.1,cx_+4.1,cy_+4.1),fill=(24,24,30))
    im_.save('/tmp/can-base-ink.png'); bm,t,b=mat('dome',Metallic=1.,Roughness=.27); ti=t.nodes.new('ShaderNodeTexImage'); ti.image=bpy.data.images.load('/tmp/can-base-ink.png'); ti.extension='EXTEND'; t.links.new(ti.outputs[0],b.inputs['Base Color']); mt=t.nodes.new('ShaderNodeMath'); mt.operation='GREATER_THAN'; mt.inputs[1].default_value=.3; bw=t.nodes.new('ShaderNodeRGBToBW'); t.links.new(ti.outputs[0],bw.inputs[0]); t.links.new(bw.outputs[0],mt.inputs[0]); t.links.new(mt.outputs[0],b.inputs['Metallic'])
    o=body[0]; o.data.materials[0]=bm; l=o.data.uv_layers.new(); [setattr(l.data[i],'uv',(.5+o.data.vertices[o.data.loops[i].vertex_index].co.x/4.8,.5-o.data.vertices[o.data.loops[i].vertex_index].co.y/4.8)) for i in range(len(o.data.loops))]
# 刚从冰箱里拿出来：罐身上挂着水珠，小的多大的少，互不重叠，大的往下坠一点
wat,t,b=mat('water',Base_Color=(1,1,1,1),Roughness=.0,IOR=1.333,Transmission_Weight=1.); lp,tr,mx=[t.nodes.new('ShaderNode'+q) for q in ('LightPath','BsdfTransparent','MixShader')]; t.links.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]); t.links.new(b.outputs[0],mx.inputs[1]); t.links.new(tr.outputs[0],mx.inputs[2]); t.links.new(mx.outputs[0],t.nodes['Material Output'].inputs[0]) # 光要透得过去，不然底下是黑的
rng=np.random.default_rng(7); got=[]; V=[];F=[]; prof=[p for p in bez(neck,8)]
bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=1); s0=bpy.context.object; sv=np.array([v.co[:] for v in s0.data.vertices]); sf=[tuple(p.vertices) for p in s0.data.polygons]; bpy.data.objects.remove(s0)
rad=lambda z:3.3 if z<10.34 else float(np.interp(z,[p[1] for p in prof],[p[0] for p in prof]))
for k in range(0 if PART else 5200):
    a=rng.uniform(-1.75,1.75); z=rng.uniform(1.15,11.5); q=.014+.088*rng.random()**5; q*=.8 if z>10.3 else 1.
    if len(got)>900: break
    if any(abs(z-g[1])<q+g[2]+.02 and math.hypot((a-g[0])*3.3,z-g[1])<q+g[2]+.02 for g in got): continue
    got.append((a,z,q)); R=rad(z); lo=(rad(z-.05)-rad(z+.05))/.1; nz=lo/math.hypot(1,lo); nr=1/math.hypot(1,lo); N_=np.array([math.sin(a)*nr,-math.cos(a)*nr,nz]); T_=np.array([math.cos(a),math.sin(a),0]); U_=np.cross(N_,T_); C_=np.array([math.sin(a)*R,-math.cos(a)*R,z]); st=1+.35*min(1,q/.1); w=sv.copy(); wob=1+.06*np.sin(3*np.arctan2(w[:,1],w[:,0])+rng.uniform(0,6)); P=C_+np.outer(w[:,0]*wob*q,T_)+np.outer(w[:,1]*wob*q*st,U_)+np.outer(w[:,2]*q*.46,N_); b0=len(V); V+=P.tolist(); F+=[tuple(i+b0 for i in p) for p in sf]
if V: obj('drops',V,F,wat)
# 台面：吧台那种又暗又亮的石头；背景是应用里那张虚掉的夜城
if not PART:
    tb,t,b=mat('table',Base_Color=(.012,.009,.018,1),Roughness=.16,Specular_IOR_Level=.6); n=t.nodes; ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=.9; ns.inputs['Detail'].default_value=6; mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.10; mr.inputs['To Max'].default_value=.27; t.links.new(ns.outputs[0],mr.inputs[0]); t.links.new(mr.outputs[0],b.inputs['Roughness']); obj('table',[(-90,-60,0),(90,-60,0),(90,58,0),(-90,58,0)],[(0,1,2,3)],tb,False)
    bk,t,b=mat('back'); im=t.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.abspath('../assets/va/cave.webp')); em=t.nodes.new('ShaderNodeEmission'); em.inputs[1].default_value=1.15; t.links.new(im.outputs[0],em.inputs[0]); t.links.new(em.outputs[0],t.nodes['Material Output'].inputs[0]); uvn=t.nodes.new('ShaderNodeTexCoord'); sx=t.nodes.new('ShaderNodeSeparateXYZ'); fd=t.nodes.new('ShaderNodeMapRange'); fd.interpolation_type='SMOOTHSTEP'; [setattr(fd.inputs[a],'default_value',v) for a,v in (('From Min',0.),('From Max',.30),('To Min',.10),('To Max',1.2))]; t.links.new(uvn.outputs['UV'],sx.inputs[0]); t.links.new(sx.outputs[1],fd.inputs[0]); t.links.new(fd.outputs[0],em.inputs[1]); h=66; w=h*1280/956; obj('back',[(-w/2,57,-.5),(w/2,57,-.5),(w/2,57,h-.5),(-w/2,57,h-.5)],[(0,1,2,3)],bk,False,[(0,0),(1,0),(1,1),(0,1)])
# 灯：环境用应用里打金属的那张；左前一条长柔光，两边各一条霓虹勾边
e=(cv2.imread('../assets/ds/env.webp').astype(np.float32)/255)**2.2; e=e/(1-e*.985); cv2.imwrite('/tmp/can-env.hdr',e); wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; t=wd.node_tree; ev=t.nodes.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load('/tmp/can-env.hdr'); t.links.new(ev.outputs[0],t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value=.42
def lamp(p,sx,sy,power,col,to=(0,0,6.5)):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=power; l.color=col; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
if PART:
    up=1 if PART=='lid' else -1; mid=(0,0,11.8 if up>0 else .5); t.nodes['Background'].inputs[1].default_value=.50; lamp((-17,15,mid[2]+up*24),17,17,4300,(1,.99,.97),mid); lamp((17,-11,mid[2]+up*20),6,20,1300,(.95,.97,1),mid); [lamp((44*math.cos(q),44*math.sin(q),mid[2]+up*3),52,26,w_,(.97,.98,1),mid) for q,w_ in ((2.4,4300),(.8,1700),(-.8,3300),(-2.4,1500))]; lamp((-16,11,mid[2]-up*24),60,60,7200,(.97,.98,1),mid); lamp((26,-22,mid[2]-up*20),34,34,900,(.97,.98,1),mid); up<0 and lamp((3,-4,mid[2]+up*66),64,64,7000,(1,1,1),mid) # 四周和背后围一圈柔光，罐肩才不是黑的；罐底是凹的，正对面也要有一块
    ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; D=70.; o.location=(0,0,mid[2]+up*D); o.rotation_euler=(0,0,0) if up>0 else (math.pi,0,0); ca.sensor_width=36; ca.lens=36*D/6.8; ca.clip_end=500; bpy.ops.render.render(write_still=True); sys.exit()
lamp((-17,-25,17),7,24,9400,(1,.965,.92)); lamp((23,-13,12),5,22,2300,(.92,.93,1)); lamp((20,16,11),4,24,2600,(1,.12,.62)); lamp((-21,15,11),4,24,1500,(.16,.62,1)); lamp((0,-6,34),16,12,2300,(1,.97,.95))
ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; D=62.; el=math.radians(14.5); at=Vector((0,0,6.0)); o.location=at+Vector((0,-D*math.cos(el),D*math.sin(el))); o.rotation_euler=(at-o.location).to_track_quat('-Z','Y').to_euler(); ca.sensor_fit='VERTICAL'; ca.sensor_height=36; ca.lens=36*D/17.0; ca.dof.use_dof=True; ca.dof.focus_distance=D-3.2; ca.dof.aperture_fstop=1.1; ca.clip_end=500
bpy.ops.render.render(write_still=True)
