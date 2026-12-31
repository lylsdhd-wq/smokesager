# Lucy 的打火机：先 `mkdir -p /tmp/lucy-lighter/tex && cd /tmp/lucy-lighter && python3 <仓库>/tools/lighter_lucy_tex.py` 画贴图，再在同一个目录：
#   EXPORT=<仓库>/assets/lucy/star.bin python3 <仓库>/tools/lighter_lucy.py x.png close 10 10 1   写出应用用的形状（要 Blender 的 bpy）
#   python3 <仓库>/tools/lighter_lucy.py 出图.png close|open 1500 1500 64                          只渲一张看看。单位 1 = 1 厘米，正面朝 -Y
# 应用里的 neb.webp（质量 90）、stars.webp（960 宽，亮 1.12 倍，质量 78）是贴图脚本写的 tex/neb.png、tex/stars.png 压的
import bpy, bmesh, sys, math, os, numpy as np
from mathutils import Vector, Matrix
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from lighter_lucy_tex import fil, BODY, LID
out,cam=sys.argv[1:3]; W,H,N=map(int,sys.argv[3:6]); T=os.environ.get('TEX','/tmp/lucy-lighter/tex/')
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
BW,BH,BD=4.22,7.05,1.24; SEAM=5.42; PV=(.150,SEAM)
def link(me,n): o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); return o
def prism(P,y0,y1,n='p',ax='y'):   # P：(x,z)，沿 y 拉
    f={'y':lambda p,t:(p[0],t,p[1]),'z':lambda p,t:(p[0],p[1],t)}[ax]; k=len(P)
    a=sum(P[i][0]*P[(i+1)%k][1]-P[(i+1)%k][0]*P[i][1] for i in range(k)); P=P if a>0 else P[::-1]
    vs=[f(p,y0) for p in P]+[f(p,y1) for p in P]; F=[tuple(range(k)),tuple(range(2*k-1,k-1,-1))]+[(i,k+i,k+(i+1)%k,(i+1)%k) for i in range(k)]
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],F); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); return link(me,n)
def box(x0,x1,y0,y1,z0,z1,b=0,seg=5,n='b'):
    me=bpy.data.meshes.new(n); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=((x0+x1)/2+v.co.x*(x1-x0),(y0+y1)/2+v.co.y*(y1-y0),(z0+z1)/2+v.co.z*(z1-z0))
    if b: bmesh.ops.bevel(bm,geom=list(bm.edges),offset=b,segments=seg,profile=.5,affect='EDGES')
    bm.to_mesh(me); return link(me,n)
def disc(c,r,y0,y1,n=96): return prism([(c[0]+r*math.cos(2*math.pi*i/n),c[1]+r*math.sin(2*math.pi*i/n)) for i in range(n)],y0,y1)
def boo(o,t,op='DIFFERENCE'):
    m=o.modifiers.new('b','BOOLEAN'); m.object=t; m.operation=op; m.solver='EXACT'; apply(o); bpy.data.objects.remove(t)
def apply(o):
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data=me
def soft(o,w,seg=3):
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.dissolve_limit(bm,angle_limit=math.radians(.4),verts=bm.verts,edges=bm.edges); bm.to_mesh(o.data)
    m=o.modifiers.new('v','BEVEL'); m.width=w; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(35); m.harden_normals=True; m.use_clamp_overlap=True; m.miter_outer='MITER_ARC'
    for p in o.data.polygons: p.use_smooth=True
    apply(o)
cm=lambda P:[(a/10,b/10) for a,b in P]
# —— 材质
def mat(n): m=bpy.data.materials.new(n); m.use_nodes=True; return m,m.node_tree.nodes,m.node_tree.links
def tex(ns,ls,f,vec,data=True):
    t=ns.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+f,check_existing=True); t.interpolation='Cubic'; t.extension='EXTEND'
    if data: t.image.colorspace_settings.name='Non-Color'
    ls.new(vec,t.inputs[0]); return t
def metal(n,rough,ax=None,brush=None,amt=.0,img=None,col=(.875,.88,.888)):
    m,ns,ls=mat(n); b=ns['Principled BSDF']; b.inputs['Metallic'].default_value=1; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough
    tc=ns.new('ShaderNodeTexCoord').outputs['Object']; last=None
    if brush:
        mp=ns.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=brush; ls.new(tc,mp.inputs[0]); no=ns.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1; no.inputs['Detail'].default_value=5; no.inputs['Roughness'].default_value=.7; ls.new(mp.outputs[0],no.inputs['Vector'])
        mr=ns.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.3; mr.inputs[2].default_value=.7; mr.inputs[3].default_value=rough*.72; mr.inputs[4].default_value=rough*1.32; ls.new(no.outputs[0],mr.inputs[0]); ls.new(mr.outputs[0],b.inputs['Roughness'])
        bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=amt; bp.inputs['Distance'].default_value=.002; ls.new(no.outputs[0],bp.inputs['Height']); last=bp
    if img:
        sx=ns.new('ShaderNodeSeparateXYZ'); ls.new(tc,sx.inputs[0]); cb=ns.new('ShaderNodeCombineXYZ')
        for k,(i,(off,s)) in enumerate(zip((ax,2),((0,1/BW) if ax==0 else (BD/2,1/BD),(0,1/BH)))):
            q=ns.new('ShaderNodeMath'); q.operation='MULTIPLY_ADD'; q.inputs[1].default_value=s; q.inputs[2].default_value=off*s; ls.new(sx.outputs[i],q.inputs[0]); ls.new(q.outputs[0],cb.inputs[k])
        t=tex(ns,ls,img,cb.outputs[0]); bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=.016 if ax==0 else .030; ls.new(t.outputs[0],bp.inputs['Height'])
        if last: ls.new(last.outputs[0],bp.inputs['Normal'])
        last=bp
    if last: ls.new(last.outputs[0],b.inputs['Normal'])
    return m
FR=metal('front',.21,0,(230,230,3.2),.016,'front.png'); SI=metal('side',.21,1,(230,230,3.2),.016,'side.png'); TP=metal('top',.22,None,(30,120,120),.03); PO=metal('polish',.075); IN=metal('inside',.30,None,(4,200,200),.25,None,(.62,.60,.57)); BR=metal('burner',.20,None,(2.2,160,230),.35)
DK=metal('dark',.42,None,None,0,None,(.045,.045,.05)); BRASS=metal('brass',.22,None,None,0,None,(.80,.60,.30))
def faces(o,ms=(FR,SI,TP,PO)):
    o.data.materials.clear(); [o.data.materials.append(m) for m in ms]
    for p in o.data.polygons:
        a=[abs(v) for v in p.normal]; p.material_index=0 if a[1]>.9995 else 1 if a[0]>.9995 else 2 if a[2]>.9995 else 3
# —— 壳子
EX=os.environ.get('EXPORT')
full=lambda:box(0,BW,-BD/2,BD/2,0,BH,.085,6)
body=full(); boo(body,box(-1,6,-2,2,SEAM,9)); k=disc(PV,.285,-BD/2+.012,BD/2-.012); boo(k,box(-2,.012,-2,2,0,9)); boo(body,k,'UNION')
lid=full(); boo(lid,box(-1,6,-2,2,-1,SEAM+.016)); boo(lid,box(.075,BW-.075,-BD/2+.075,BD/2-.075,SEAM-1,BH-.075,.05,3)); boo(lid,disc(PV,.302,-2,2))
boo(body,prism(cm(BODY),-2,-BD/2+.052)); boo(lid,prism(cm(LID),-2,-BD/2+.052))
if EX:
    from lighter_lucy_tex import BACK
    mir=lambda P:[(BW-a/10,b/10) for a,b in P][::-1]
    boo(body,prism(mir(BACK),BD/2-.052,2)); boo(lid,prism(mir(LID),BD/2-.052,2))
RX,RY,RR=3.797,-.196,.418; Z0,Z1=2.24,SEAM
boo(body,box(3.352,5,-2,.245,Z0,9)); 
soft(body,.021); soft(lid,.021); faces(body); faces(lid)
for p in lid.data.polygons:
    c=p.center
    if .06<c.x<BW-.06 and abs(c.y)<BD/2-.06 and c.z<BH-.06 and not (c.y<-BD/2+.06): p.material_index=4
lid.data.materials.append(IN)
body.data.materials.append(metal('slot',.36,None,None,0,None,(.52,.52,.53)))
for p in body.data.polygons:
    c=p.center
    if c.x>3.351 and c.z>Z0-.001 and c.y<.2455 and (abs(p.normal.x)>.99 and p.normal.x>0 and c.x<3.36 or p.normal.y<-.99 and c.y>.2 or p.normal.z>.99 and c.z<Z0+.01): p.material_index=4
# —— 漆：底下是画，上面一层清漆
def lacquer(P,n):
    m,ns,ls=mat('sky'); b=ns['Principled BSDF']; sx=ns.new('ShaderNodeSeparateXYZ'); ls.new(ns.new('ShaderNodeTexCoord').outputs['Object'],sx.inputs[0]); cb=ns.new('ShaderNodeCombineXYZ')
    for i,s,k in((0,1/BW,0),(2,1/BH,1)): q=ns.new('ShaderNodeMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=s; ls.new(sx.outputs[i],q.inputs[0]); ls.new(q.outputs[0],cb.inputs[k])
    t=tex(ns,ls,'sky.png',cb.outputs[0],False); ls.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.6; b.inputs['Specular IOR Level'].default_value=.0
    ls.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=.62
    a=prism(cm(P),-BD/2+.047,-BD/2+.06,n); a.data.materials.append(m)
    g,ns,ls=mat('clear'); ns.clear(); o=ns.new('ShaderNodeOutputMaterial'); mx=ns.new('ShaderNodeMixShader'); tr=ns.new('ShaderNodeBsdfTransparent'); gl=ns.new('ShaderNodeBsdfAnisotropic'); gl.inputs['Roughness'].default_value=.035; fr=ns.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.24
    no=ns.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1.6; bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.05; bp.inputs['Distance'].default_value=.02; ls.new(ns.new('ShaderNodeTexCoord').outputs['Object'],no.inputs['Vector']); ls.new(no.outputs[0],bp.inputs['Height']); ls.new(bp.outputs[0],gl.inputs['Normal'])
    ls.new(fr.outputs[0],mx.inputs[0]); ls.new(tr.outputs[0],mx.inputs[1]); ls.new(gl.outputs[0],mx.inputs[2]); ls.new(mx.outputs[0],o.inputs[0])
    c=prism(cm(P),-BD/2+.010,-BD/2+.0101,n+'c'); bm=bmesh.new(); bm.from_mesh(c.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.normal.y>-.5],context='FACES'); bm.to_mesh(c.data); c.data.materials.append(g); return [a,c]
lb=lacquer(BODY,'lb'); ll=lacquer(LID,'ll')
# —— 滚轮
def roller():
    zs=[];nT=1440; L=Z1-Z0-.05; z0=Z0+.03; cap=.47
    prof=[(z0,RR-.035),(z0+.010,RR-.012),(z0+.030,RR)]+[(z0+cap-.05,RR),(z0+cap-.044,RR-.014),(z0+cap-.026,RR-.014),(z0+cap-.02,RR-.004)]
    mid=[(z,RR-.004) for z in np.linspace(z0+cap,z0+L-cap,240)]; top=[(2*z0+L-z,r) for z,r in prof[::-1]]; P=prof+mid+top
    th=np.linspace(0,2*np.pi,nT,endpoint=False); vs=[]; K=27
    for i,(z,r) in enumerate(P):
        rr=np.full(nT,r)
        if len(prof)<=i<len(prof)+240:
            u=((th*K/(2*np.pi)+(z-z0)*10.2)%1); g=np.abs(u-.5)*2; k=min(1,min(z-(z0+cap),z0+L-cap-z)/.02); rr=r+k*(.004-.040*g**1.9)
        vs+= [(RX+a*math.cos(t),RY+a*math.sin(t),z) for a,t in zip(rr,th)]
    F=[(i*nT+j,i*nT+(j+1)%nT,(i+1)*nT+(j+1)%nT,(i+1)*nT+j) for i in range(len(P)-1) for j in range(nT)]+[tuple(range(nT))[::-1],tuple(range((len(P)-1)*nT,len(P)*nT))]
    me=bpy.data.meshes.new('roll'); me.from_pydata(vs,[],F); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(metal('roll',.30,None,None,0,None,(.80,.805,.81))); return link(me,'roll')
if not EX: roller()
# —— 盖子里面：底座、机芯、压杆、火石轮
def part(P,y,b,m,seg=4):
    o=prism(P,-y,y); soft(o,b,seg); o.data.materials.clear(); o.data.materials.append(m)
    if m is BR:
        o.data.materials.append(PO)
        for p in o.data.polygons: p.material_index=0 if max(abs(v) for v in p.normal)>.999 else 1
    return o
pin=disc(PV,.052,-BD/2-.004,BD/2+.004,48); pin.data.materials.append(PO); soft(pin,.008)
part(fil([(.47,SEAM),(4.10,SEAM),(4.10,SEAM+.30),(.47,SEAM+.30)],.03),.515,.022,BR)
ch=part([(.50,SEAM+.28),(3.32,SEAM+.28),(3.32,SEAM+.93),(.50,SEAM+.93)],.50,.016,BR)
q=np.linspace(0,1,26); ss=lambda a,b,t:a+(b-a)*(3*t*t-2*t**3)
topc=[(.50,6.74),(1.9,6.735)]+[(1.9+1.05*t,ss(6.735,6.815,t)) for t in q[1:]]+[(2.95+.16*t,6.80) for t in (.5,1)]+[(3.11+.34*t,ss(6.80,6.605,t)) for t in q[1:]]+[(4.02,6.60)]
lever=prism([(.50,6.375),(4.02,6.375)]+topc[::-1],-.505,.505); boo(lever,prism(fil([(1.02,-.17),(1.98,-.17),(1.98,.17),(1.02,.17)],.165),6.45,7.2,ax='z')); soft(lever,.026,4); lever.data.materials.append(PO)
lever.data.materials.clear(); lever.data.materials.append(PO); lever.data.materials.append(BR)
for p in lever.data.polygons: p.material_index=1 if abs(p.normal.y)>.9995 else 0
sl=prism(fil([(1.01,-.18),(1.99,-.18),(1.99,.18),(1.01,.18)],.17),6.44,6.47,ax='z'); sl.data.materials.append(DK)
for x in(1.34,1.66): bpy.ops.mesh.primitive_cylinder_add(radius=.058,depth=.16,vertices=48,location=(x,0,6.52)); j=bpy.context.object; j.data.materials.append(BRASS); bpy.ops.mesh.primitive_cylinder_add(radius=.026,depth=.163,vertices=32,location=(x,0,6.52)); bpy.context.object.data.materials.append(DK)
def wheel():
    n=360; vs=[]; Z=np.linspace(SEAM+.33,SEAM+.92,60); r0=.345
    for z in Z:
        for a in range(n): t=2*math.pi*a/n; k=.5+.5*math.cos(t*44); h=.5+.5*math.cos((z-SEAM)*2*math.pi/.062); r=r0-.022*(1-k*h); vs.append((3.70+r*math.cos(t),-.02+r*math.sin(t),z))
    F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(59) for j in range(n)]; me=bpy.data.meshes.new('w'); me.from_pydata(vs,[],F); me.materials.append(DK); [setattr(p,'use_smooth',True) for p in me.polygons]; return link(me,'w')
if not EX: wheel()
else:
    import json
    J=[]; B=b''; NAME={'front':'frame','side':'frame','top':'frame','polish':'frame','inside':'inside','slot':'slot','burner':'burner','dark':'dark','brass':'brass'}
    for o in list(bpy.data.objects):
        if o.type!='MESH' or any(m and m.name.split('.')[0] in('sky','clear') for m in o.data.materials): continue
        me=o.data; me.transform(o.matrix_world); me.calc_loop_triangles(); cn=[tuple(c.vector) for c in me.corner_normals]; grp='lid' if o==lid else 'body'; by={}
        for t in me.loop_triangles:
            m=me.materials[t.material_index].name.split('.')[0]; k=NAME[m]; k='burner' if m=='polish' and any(q and q.name.startswith('burner') for q in me.materials) else k
            V,I,ix=by.setdefault(k,({},[],[]))
            for l in t.loops:
                p=me.vertices[me.loops[l].vertex_index].co; n=cn[l]; key=(round((p.x-BW/2)/8*32767),round(p.z/8*32767),round(-p.y/8*32767),round(n[0]*127),round(n[2]*127),round(-n[1]*127))
                if key not in V: V[key]=len(I); I.append(key)
                ix.append(V[key])
        for k,(V,I,ix) in by.items():
            a=np.array(I); pos=a[:,:3].astype('<i2').tobytes(); nor=np.concatenate([a[:,3:],np.zeros((len(a),1),int)],1).astype('i1').tobytes(); assert len(a)<65536
            J.append([grp,k,len(a),len(ix)]); B+=pos+(b'\0'*(-len(pos)%4))+nor+np.array(ix,'<u2').tobytes()+(b'\0\0' if len(ix)%2 else b'')
    win=[[g,sd,[[round(sgn*(a/10-BW/2),3),round(b/10,3)] for a,b in P]] for g,sd,P,sgn in(('body',1,BODY,1),('lid',1,LID,1),('body',-1,BACK,1),('lid',-1,LID,1))]
    h=json.dumps({'parts':J,'win':win},separators=(',',':')).encode(); h+=b' '*(-len(h)%4); open(EX,'wb').write(np.array([len(h)],'<u4').tobytes()+h+B); print(J,len(B)); sys.exit()
if cam=='open':
    M=Matrix.Translation((PV[0],0,PV[1]))@Matrix.Rotation(-math.radians(78),4,'Y')@Matrix.Translation((-PV[0],0,-PV[1]))
    for o in [lid]+ll: o.matrix_world=M
# —— 光：影棚，白天花板、两边灯箱、镜头后面留一块暗
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; ns,ls=w.node_tree.nodes,w.node_tree.links; hh,ww=512,1024
el=(.5-np.arange(hh)/hh)[:,None]*180; az=(np.arange(ww)/ww-.5)[None]*360      # az 0 = +X? 下面按方向算
x,y,z=[a for a in (np.cos(np.radians(el))*np.cos(np.radians(-az)),np.cos(np.radians(el))*np.sin(np.radians(-az)),np.sin(np.radians(el))*np.ones_like(az))]
E=np.full((hh,ww,3),.62); 
def soft_box(d,su,sv,pw,ed=.05,col=(1,1,1)):
    d=np.array(d,float); d/=np.linalg.norm(d); u=np.cross(d,[0,0,1]); u/=np.linalg.norm(u); v=np.cross(u,d); f=x*d[0]+y*d[1]+z*d[2]; a=(x*u[0]+y*u[1])/np.maximum(f,1e-3); b=(x*v[0]+y*v[1]+z*v[2])/np.maximum(f,1e-3)
    g=lambda t,s:1/(1+np.exp(np.clip((np.abs(t)-s)/ed,-40,40))); k=np.where(f>0,g(a,su)*g(b,sv),0)[...,None]; return k,np.array(col)*pw
def put(k,c):
    global E; E=E*(1-k)+c*k
put(*soft_box((0,-1,.10),.75,.75,.70,.10)); put(*soft_box((-1,-.75,.55),.45,.8,2.6,.06)); put(*soft_box((1,-.30,.35),.28,.9,2.2,.05)); put(*soft_box((.55,-1,.30),.10,.9,.10,.05)); put(*soft_box((-.42,-1,.0),.07,.9,.16,.05)); put(*soft_box((0,.05,1),.9,.9,1.7,.10)); put(*soft_box((1,.45,.1),.25,.9,.08,.06)); put(*soft_box((-1,.4,.1),.3,.9,.10,.08))
eld=np.degrees(np.arcsin(np.clip(z,-1,1))); azd=np.degrees(np.arctan2(x,-y))                       # 桌面：近处亮、远处暗，斜着过渡，金属面才有明暗
yc=0 if cam=='close' else -38; t_=np.clip((-eld-(2 if cam=='close' else 8))/17+(azd-yc)*.028,0,1); t_=t_*t_*(3-2*t_)
E=np.where(z[...,None]<-.02,(.50+.42*t_)[...,None]*np.array([.985,.995,1.015]),E)
import cv2; cv2.imwrite(T+f'env_{cam}.hdr',E[...,::-1].astype('f4')); im=bpy.data.images.load(T+f'env_{cam}.hdr'); im.colorspace_settings.name='Non-Color'
e=ns.new('ShaderNodeTexEnvironment'); e.image=im; ls.new(e.outputs[0],ns['Background'].inputs[0]); ns['Background'].inputs[1].default_value=1
def area(p,t,s,pw):
    l=bpy.data.lights.new('a','AREA'); l.energy=pw; l.size=s; l.use_shadow=True; o=bpy.data.objects.new('a',l); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); o.visible_glossy=False
area((13,-7,15),(2,0,2),9,420)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.002)); fl=bpy.context.object; fl.is_shadow_catcher=True; fl.visible_glossy=False
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co
if cam=='close': tgt=Vector((2.11,0,3.55)); yaw,pit,dist,fov=0,10,60,11.4
else: tgt=Vector((1.55,0,4.55)); yaw,pit,dist,fov=38,17,60,12.2
if os.environ.get('CAM'): yaw,pit,fov,tx,tz=map(float,os.environ['CAM'].split(',')); tgt=Vector((tx,0,tz))
yr,pr=math.radians(yaw),math.radians(pit); d=Vector((math.sin(yr)*math.cos(pr),-math.cos(yr)*math.cos(pr),math.sin(pr))); co.location=tgt+d*dist; co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); c.sensor_fit='HORIZONTAL'; c.sensor_width=36; c.lens=36*dist/fov
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=N; cy.use_denoising=True; cy.denoising_input_passes='RGB_ALBEDO_NORMAL'; cy.denoising_prefilter='ACCURATE'; cy.max_bounces=8; cy.sample_clamp_indirect=6; sc.render.film_transparent=True; sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.threads_mode='AUTO'
sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'; sc.render.image_settings.color_depth='16'; sc.render.filepath=out; bpy.ops.render.render(write_still=True)
