# 摆盒子、打光、拍照   python3 scene.py <版> <镜头> <输出> <宽> <高> <采样>
import bpy, sys, math, os, numpy as np
from mathutils import Vector, Matrix
VER,SHOT,OUT,PX,PY,SPP=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]); E=lambda k,d:float(os.environ.get(k,d)); D=os.environ.get('DTEX',f'/tmp/v120/tex/{VER}/'); TX='/tmp/v120/tex/'
L,W,T,LID=12.4,6.6,1.6,.82; WALL=.085; BEV=E('BEV',.030); HN,INS,NT=1.40,.105,.05   # 内框的高、缩进、厚
LEATHER=True; PORT=VER in ('2','4'); PBACK=VER in ('2','4')
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=SPP; c.use_denoising=True; c.max_bounces=6; c.caustics_reflective=c.caustics_refractive=False; c.sample_clamp_indirect=6; r.threads_mode='FIXED'; r.threads=int(E('T',4)); sc.view_settings.view_transform='Standard'; sc.view_settings.exposure=E('EXP',0)
def pbr(name,col=(.5,.5,.5),rough=.5,metal=0,spec=.4):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Specular IOR Level'].default_value=spec; return m,b,m.node_tree
def tex(name,path,bump=.010,spec=.35,fine=None,grain=0):
    m,b,t=pbr(name,spec=spec); N=t.nodes.new; K=t.links.new
    def im(s,nc):
        i=N('ShaderNodeTexImage'); i.image=bpy.data.images.load(path+s,check_existing=True); i.interpolation='Cubic'; i.extension='EXTEND'
        if nc: i.image.colorspace_settings.name='Non-Color'
        return i
    K(im('_c.png',0).outputs[0],b.inputs['Base Color']); q=N('ShaderNodeSeparateColor'); K(im('_mr.png',1).outputs[0],q.inputs[0]); K(q.outputs[0],b.inputs['Metallic']); K(q.outputs[1],b.inputs['Roughness'])
    bp=N('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=bump*4; K(im('_z.png',1).outputs[0],bp.inputs['Height']); last=bp
    if grain:   # 皮子的毛孔、纸的细纹
        co=N('ShaderNodeTexCoord'); v=N('ShaderNodeTexVoronoi') if grain=='skin' else N('ShaderNodeTexNoise'); v.inputs['Scale'].default_value=17 if grain=='skin' else 46; K(co.outputs['Object'],v.inputs['Vector']); b2=N('ShaderNodeBump'); b2.inputs['Strength'].default_value=E('GR',.36) if grain=='skin' else .10; b2.inputs['Distance'].default_value=.012 if grain=='skin' else .006
        if grain=='skin':
            v.feature='SMOOTH_F1'; v.inputs['Smoothness'].default_value=.25; w=N('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=3.5; w.inputs['Detail'].default_value=4; K(co.outputs['Object'],w.inputs['Vector']); mx=N('ShaderNodeMixRGB'); mx.inputs[0].default_value=.10; K(co.outputs['Object'],mx.inputs[1]); K(w.outputs[1],mx.inputs[2]); K(mx.outputs[0],v.inputs['Vector']); iv=N('ShaderNodeMath'); iv.operation='SUBTRACT'; iv.inputs[0].default_value=1; K(v.outputs[0],iv.inputs[1]); K(iv.outputs[0],b2.inputs['Height'])
            mk=N('ShaderNodeMath'); mk.operation='SUBTRACT'; mk.inputs[0].default_value=E('GR',.36); K(q.outputs[0],mk.inputs[1]); mk.use_clamp=True; K(mk.outputs[0],b2.inputs['Strength'])
        else: K(v.outputs[0],b2.inputs['Height'])
        K(bp.outputs[0],b2.inputs['Normal']); last=b2
    K(last.outputs[0],b.inputs['Normal']); return m
GRAIN='skin' if LEATHER else 'paper'
def M(n,**k): k.setdefault('bump',.010 if LEATHER else .0035); return tex(n,D+n,grain=k.pop('grain',GRAIN),**k)
FM=dict(front=M('front',bump=.0035 if VER=='3' else .011,grain=GRAIN if VER!='3' else 0),back=M('back',bump=.006 if VER in ('2','4') else .011,grain=0 if PBACK else GRAIN),open=M('open'),spine=M('spine'),end0=M('end0'),end1=M('end1'))
EC=tuple(float(v) for v in os.environ.get('EDGE','.085,.090,.100').split(',')); edge,_,_=pbr('edge',EC,.42,0,.5); inner,_,_=pbr('inner',tuple(float(v) for v in os.environ.get('INNER','.012,.012,.013').split(',')),.72,0,.3)
def tray(z0,z1,up,name):   # 一只浅盘。up=1：口朝上（盒身）；0：口朝下（盖子）
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,(z0+z1)/2)); o=bpy.context.object; o.scale=(L,W,z1-z0); bpy.ops.object.transform_apply(location=True,scale=True)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,(z0+z1)/2+(WALL if up else -WALL))); q=bpy.context.object; q.scale=(L-2*WALL,W-2*WALL,z1-z0); bpy.ops.object.transform_apply(location=True,scale=True)
    b=o.modifiers.new('b','BOOLEAN'); b.operation='DIFFERENCE'; b.object=q; b.solver='EXACT'; bv=o.modifiers.new('v','BEVEL'); bv.width=BEV; bv.segments=4; bv.limit_method='ANGLE'; bv.angle_limit=math.radians(40); bpy.context.view_layer.objects.active=o
    for n in ('b','v'): bpy.ops.object.modifier_apply(modifier=n)
    bpy.data.objects.remove(q); me=o.data; me.materials.clear(); names=['front','back','open','spine','end0','end1']
    for n in names: me.materials.append(FM[n])
    me.materials.append(inner); me.materials.append(LIDIN if not up else inner); me.materials.append(edge); uv=me.uv_layers.new(name='u') if not me.uv_layers else me.uv_layers[0]
    for p in me.polygons:
        p.use_smooth=True; n=p.normal; cc=p.center; out=max(abs(cc.x)-(L/2-BEV*1.01),abs(cc.y)-(W/2-BEV*1.01),(cc.z-(z1-BEV*1.01)) if not up else ((z0+BEV*1.01)-cc.z))>=-1e-4
        a=max(range(3),key=lambda i:abs(n[i])); k=6
        if out:
            if a==2 and ((n.z>0 and not up) or (n.z<0 and up)): k=0 if n.z>0 else 1
            elif a==1: k=2 if n.y<0 else 3
            elif a==0: k=4 if n.x>0 else 5
        elif a==2 and not up and n.z<0 and cc.z>z1-WALL*1.5: k=7
        if max(abs(n.x),abs(n.y),abs(n.z))<.985 and (cc.z>z1-.05 if up else cc.z<z0+.05 or cc.z>z1-.05): k=8 if out or True else k
        p.material_index=k
        for li in p.loop_indices:
            v=me.vertices[me.loops[li].vertex_index].co; x,y,z=v; u=(0,0)
            if k==1 and PBACK: u=(.5+y/W,x/L+.5)
            elif PORT:   # 竖着的书：合页在左，正上方是 +X
                if k==0: u=(.5-y/W,x/L+.5)
                elif k==7: u=(.5+y/(W-2*WALL),x/(L-2*WALL)+.5)
            else:
                if k==0: u=(x/L+.5,y/W+.5)
                elif k==1: u=(.5+x/L,.5-y/W)
                elif k==7: u=(x/(L-2*WALL)+.5,.5-y/(W-2*WALL))
            if k==2: u=(x/L+.5,z/T)
            elif k==3: u=(.5-x/L,z/T)
            elif k==4: u=(y/W+.5,z/T)
            elif k==5: u=(.5-y/W,z/T)
            uv.data[li].uv=u
    o.name=name; md=o.modifiers.new('wn','WEIGHTED_NORMAL'); md.keep_sharp=False; return o
LIDIN=tex('lidin',D+'lidin',bump=.004,spec=.3) if os.path.exists(D+'lidin_c.png') else inner
def foilpaper(name,col=(.86,.86,.88),rough=.34):   # 银色内衬纸：有轻微的皱
    m,b,t=pbr(name,col,rough,.92); N=t.nodes.new; K=t.links.new; co=N('ShaderNodeTexCoord'); n=N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; n.inputs['Detail'].default_value=3; n2=N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=90; K(co.outputs['Object'],n.inputs['Vector']); K(co.outputs['Object'],n2.inputs['Vector']); b1=N('ShaderNodeBump'); b1.inputs['Distance'].default_value=.10; b1.inputs['Strength'].default_value=.5; K(n.outputs[0],b1.inputs['Height']); b2=N('ShaderNodeBump'); b2.inputs['Distance'].default_value=.004; b2.inputs['Strength'].default_value=.5; K(n2.outputs[0],b2.inputs['Height']); K(b1.outputs[0],b2.inputs['Normal']); K(b2.outputs[0],b.inputs['Normal']); return m
def sheet(pts,x0,x1,mat,wob=.03,name='sheet',seed=1):   # 一张纸：沿 X 拉直，截面走 pts（y,z）
    import random; rg=random.Random(seed); n=len(pts); mx=40; V,F=[],[]
    for i in range(mx+1):
        t=i/mx; x=x0+(x1-x0)*t
        for j,(y,z) in enumerate(pts): s=j/(n-1); V.append((x,y+wob*s*math.sin(t*3.1+seed)*.6,z+wob*s*math.sin(t*5.3+seed*2)))
    for i in range(mx):
        for j in range(n-1): a=i*n+j; F.append((a,a+n,a+n+1,a+1))
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); [setattr(p,'use_smooth',True) for p in me.polygons]; o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); me.materials.append(mat); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.012; ss=o.modifiers.new('u','SUBSURF'); ss.levels=ss.render_levels=1; return o
_cm=None
def cigarette(dia=.42,ln=12.0):   # 沿 X 躺着，点火那头朝 -X
    global _cm
    if _cm is None: _cm=tex('cig',TX+'cig',bump=.0045,spec=.45)
    dia=dia; R=dia/2; ns=128; t0=9.70; te=.47; fl=.72   # 银尾巴：头上一道鼓起的箍，然后一路收细到尖，越到尖越扁
    bead=[(t0-.004,R),(t0+.012,R+.010),(t0+.035,R+.017),(t0+.065,R+.018),(t0+.095,R+.013),(t0+.118,R+.004),(t0+.135,R+.001)]
    tail=[(t0+.135+(ln-.03-t0-.135)*i/30,R*(1-(1-te)*(i/30)**1.06)) for i in range(1,31)]; e_=R*te
    rg_=4.6; k_=lambda c,w_,h_,n_=8:[(c+w_*math.cos(math.pi*(1-i/n_)),R+.004+h_*math.sin(math.pi*i/n_)) for i in range(n_+1)]
    ring=[(rg_-.131,R)]+k_(rg_-.094,.036,.020)+k_(rg_,.056,.014)+k_(rg_+.094,.036,.020)+[(rg_+.131,R)]   # 小银环
    prof=[(0,R-.05),(0,R-.012),(.012,R),(rg_-.15,R)]+ring+[(rg_+.15,R),(t0-.02,R)]+bead+tail+[(ln-.010,e_-.004),(ln,e_-.016),(ln,e_-.045),(ln-.05,e_-.045)]; V,F,UV,MI=[],[],[],[]
    for i in range(ns+1):
        a=2*math.pi*i/ns
        for x,rr in prof:
            t=min(1,max(0,(x-t0-.2)/(ln-t0-.5))); t=t*t*(3-2*t); V.append((x-ln/2,rr*(1-t*(1-fl))*math.cos(a),rr*math.sin(a)))
    k=len(prof)
    for i in range(ns):
        for j in range(k-1): q=i*k+j; F.append((q,q+1,q+k+1,q+k)); UV.append([(prof[j][0]/ln,1-i/ns),(prof[j+1][0]/ln,1-i/ns),(prof[j+1][0]/ln,1-(i+1)/ns),(prof[j][0]/ln,1-(i+1)/ns)]); MI.append(0)
    n0=len(V); V+=[(-ln/2+.02,0,0),(ln/2-.05,0,0)]
    for i in range(ns): F.append((n0,i*k,(i+1)*k)); UV.append([(0,0)]*3); MI.append(1); F.append((n0+1,(i+1)*k+k-1,i*k+k-1)); UV.append([(1,0)]*3); MI.append(2)
    me=bpy.data.meshes.new('cig'); me.from_pydata(V,[],F); uv=me.uv_layers.new()
    for p,u,mi in zip(me.polygons,UV,MI):
        p.use_smooth=mi==0; p.material_index=mi
        for li,w in zip(p.loop_indices,u): uv.data[li].uv=w
    if 'tob' not in bpy.data.materials:
        m,b,t=pbr('tob',(.16,.085,.035),.9); n=t.nodes.new('ShaderNodeTexVoronoi'); n.inputs['Scale'].default_value=16; cr=t.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(.30,.16,.06,1); cr.color_ramp.elements[1].color=(.03,.014,.006,1); cr.color_ramp.elements[1].position=.5; co=t.nodes.new('ShaderNodeTexCoord'); t.links.new(co.outputs['Object'],n.inputs['Vector']); t.links.new(n.outputs[0],cr.inputs[0]); t.links.new(cr.outputs[0],b.inputs['Base Color']); pbr('fil',(.82,.81,.78),.95)
    me.materials.append(_cm); me.materials.append(bpy.data.materials['tob']); me.materials.append(bpy.data.materials['fil']); o=bpy.data.objects.new('cig',me); sc.collection.objects.link(o); return o
def frame(mat):   # 盒身里那圈内框
    x,y=L-2*INS,W-2*INS; z0,z1=.05,HN
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,(z0+z1)/2)); o=bpy.context.object; o.scale=(x,y,z1-z0); bpy.ops.object.transform_apply(location=True,scale=True)
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,(z0+z1)/2+.05)); q=bpy.context.object; q.scale=(x-2*NT,y-2*NT,z1-z0); bpy.ops.object.transform_apply(location=True,scale=True)
    m=o.modifiers.new('b','BOOLEAN'); m.operation='DIFFERENCE'; m.object=q; m.solver='EXACT'; v=o.modifiers.new('v','BEVEL'); v.width=.014; v.segments=3; v.limit_method='ANGLE'; v.angle_limit=math.radians(40); bpy.context.view_layer.objects.active=o
    for n in ('b','v'): bpy.ops.object.modifier_apply(modifier=n)
    bpy.data.objects.remove(q); o.data.materials.clear(); o.data.materials.append(mat); [setattr(p,'use_smooth',True) for p in o.data.polygons]; w=o.modifiers.new('wn','WEIGHTED_NORMAL'); w.keep_sharp=False; o.name='frame'; return o
def paperm(name,col,rough=.62):
    m,b,t=pbr(name,col,rough,0,.35); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=60; n.inputs['Detail'].default_value=3; co=t.nodes.new('ShaderNodeTexCoord'); t.links.new(co.outputs['Object'],n.inputs['Vector']); bp=t.nodes.new('ShaderNodeBump'); bp.inputs['Distance'].default_value=.006; bp.inputs['Strength'].default_value=.35; t.links.new(n.outputs[0],bp.inputs['Height']); t.links.new(bp.outputs[0],b.inputs['Normal']); return m
NECK=paperm('neck',tuple(float(v) for v in os.environ.get('NECK','.0075,.0075,.0085').split(',')))
def groove(ny,pit,r,zc):   # 托着细烟的黑纸托：一根一道槽，烟陷进去一半，槽跟槽之间是圆的脊
    x=(L-2*INS-2*NT)/2; P=[]; k=18; top=zc+.035; f=.035
    for i in range(ny):
        y0=(i-(ny-1)/2)*pit; P.append((y0-pit/2,top)); P.append((y0-r-f,top)); P.append((y0-r-.010,top-.010)); P+= [(y0-r*math.cos(math.pi*t/k),zc-r*math.sin(math.pi*t/k)) for t in range(k+1)]; P.append((y0+r+.010,top-.010)); P.append((y0+r+f,top))
    P.append((ny*pit/2,top)); V=[(sx*x,y,z) for y,z in P for sx in (-1,1)]; F=[(2*a,2*a+1,2*a+3,2*a+2) for a in range(len(P)-1)]
    me=bpy.data.meshes.new('groove'); me.from_pydata(V,[],F); [setattr(p,'use_smooth',True) for p in me.polygons]; o=bpy.data.objects.new('groove',me); sc.collection.objects.link(o); me.materials.append(NECK); b=o.modifiers.new('w','WEIGHTED_NORMAL'); return o
def box(lid=0,cigs=True):   # lid：盖子翻开多少度
    e=bpy.data.objects.new('box',None); sc.collection.objects.link(e); g=.010; H1=T-LID; base=tray(0,H1-g,True,'base'); cap=tray(H1+g,T,False,'cap'); fr=frame(NECK); base.parent=e; fr.parent=e; h=bpy.data.objects.new('hinge',None); sc.collection.objects.link(h); h.parent=e; h.location=(0,W/2,H1); cap.parent=h; cap.location=(0,-W/2,-H1)
    if lid: h.location=(0,W/2+.01,H1+.05)
    h.rotation_euler=(-math.radians(lid),0,0); parts=[base,cap,fr]
    if lid:
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,W/2-.01,H1+.02)); k=bpy.context.object; k.scale=(L-.05,.03,.10); k.data.materials.append(NECK); k.parent=e
        R=.21; ny=int(E('NY',10)); pit=(W-2*INS-2*NT-.01)/ny; zc=HN-.10-R
        if E('GROOVE',1): g_=groove(ny,pit,R+.024,zc); g_.parent=e; parts.append(g_)
        if cigs:
            import random; rg=random.Random(4)
            for i in range(ny):
                q=cigarette(2*R); q.rotation_euler=(rg.uniform(-.07,.07)+.62+math.radians(90),0,rg.uniform(-.0006,.0006)); q.location=(rg.uniform(-.012,.012),(i-(ny-1)/2)*pit,zc+rg.uniform(-.004,.004)); q.parent=e; parts.append(q)
    return e,parts
def group(name,objs):   # 只照这些东西的灯用
    c=bpy.data.collections.new(name); [c.objects.link(o) for o in objs]; return c
def area(at,to,sx,sy,pw,col=(1,1,1),gl=True,only=None):
    l=bpy.data.lights.new('l','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=pw; l.color=col; o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=at; o.rotation_euler=(Vector(to)-Vector(at)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; o.visible_glossy=gl
    if only: o.light_linking.receiver_collection=only
    return o
def photocam():   # 元梁那张打开的照片：算出来的同一个机位
    import json
    from mathutils import Matrix as Mx, Vector as Ve, Quaternion
    v=json.load(open('/tmp/v120/cam.json')); rv=Ve(v[:3]); R3=Quaternion(rv.normalized(),rv.length).to_matrix(); t=Ve(v[3:6]); f=v[6]*1000; ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; C=-(R3.transposed()@t); M=(Mx(((1,0,0),(0,-1,0),(0,0,-1)))@R3).transposed().to_4x4(); M.translation=C; o.matrix_world=M; ca.sensor_fit='HORIZONTAL'; ca.sensor_width=36; ca.lens=36*f/1594; ca.clip_end=900; bpy.context.view_layer.update(); return o
def camera(at,to,span,aper=.1,focus=None,roll=0):
    ca=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',ca); sc.collection.objects.link(o); sc.camera=o; o.location=at; v=Vector(to)-Vector(at); o.rotation_euler=v.to_track_quat('-Z','Y').to_euler(); ca.sensor_fit='VERTICAL'; ca.sensor_height=36; ca.lens=36*v.length/span; ca.clip_end=900; ca.dof.use_dof=aper>0; ca.dof.focus_distance=focus or v.length-.6; ca.dof.aperture_fstop=ca.lens/1000/max(aper,1e-3); bpy.context.view_layer.update(); return o
def world(col,k): w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; n=w.node_tree.nodes['Background']; n.inputs[0].default_value=(*col,1); n.inputs[1].default_value=k
def floor(col=(.55,.55,.56),rough=.6,z=0,size=200):
    m,b,t=pbr('floor',col,rough,0,.3); bpy.ops.mesh.primitive_plane_add(size=size,location=(0,0,z)); bpy.context.object.data.materials.append(m); return m,b,t
def sph(d,az,el,t=(0,0,0)): a,e=math.radians(az),math.radians(el); return Vector(t)+Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))*d
exec(open(os.path.dirname(os.path.abspath(__file__))+'/shots.py').read())
r.resolution_x=PX; r.resolution_y=PY; r.filepath=OUT; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA' if r.film_transparent else 'RGB'; bpy.ops.render.render(write_still=True)
