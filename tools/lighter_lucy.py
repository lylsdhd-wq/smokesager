# 从仓库根目录导出：EXPORT=assets/lucy/star.bin blender -b --factory-startup --python-exit-code 1 -P tools/lighter_lucy.py
# 仅作离线打光参考：在 /tmp/lucy-lighter/ 下建 tex/，运行 python3 <仓库>/tools/lighter_lucy_tex.py，再运行
#   python3 <仓库>/tools/lighter_lucy.py 出图.png close|open 1500 1500 64                          只渲一张看看。单位 1 = 1 厘米，正面朝 -Y
# 应用里的 neb.webp（质量 90）、stars.webp（960 宽，亮 1.12 倍，质量 78）是贴图脚本写的 tex/neb.png、tex/stars.png 压的
import bpy, bmesh, sys, math, os, numpy as np
sys.dont_write_bytecode=True
from mathutils import Vector, Matrix
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from lighter_lucy_tex import fil, BODY, LID
EX=os.environ.get('EXPORT')
if not EX: out,cam=sys.argv[1:3]; W,H,N=map(int,sys.argv[3:6])
T=os.environ.get('TEX','/tmp/lucy-lighter/tex/')
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
BW,BH,BD=4.22,7.05,1.24; SEAM=5.46; PV=(.169,SEAM)
def link(me,n): o=bpy.data.objects.new(n,me); sc.collection.objects.link(o); return o
def prism(P,y0,y1,n='p',ax='y'):   # P：(x,z)，沿 y 拉
    f={'x':lambda p,t:(t,p[0],p[1]),'y':lambda p,t:(p[0],t,p[1]),'z':lambda p,t:(p[0],p[1],t)}[ax]; k=len(P)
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
    if img and not EX:
        sx=ns.new('ShaderNodeSeparateXYZ'); ls.new(tc,sx.inputs[0]); cb=ns.new('ShaderNodeCombineXYZ')
        for k,(i,(off,s)) in enumerate(zip((ax,2),((0,1/BW) if ax==0 else (BD/2,1/BD),(0,1/BH)))):
            q=ns.new('ShaderNodeMath'); q.operation='MULTIPLY_ADD'; q.inputs[1].default_value=s; q.inputs[2].default_value=off*s; ls.new(sx.outputs[i],q.inputs[0]); ls.new(q.outputs[0],cb.inputs[k])
        t=tex(ns,ls,img,cb.outputs[0]); bp=ns.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=1; bp.inputs['Distance'].default_value=.016 if ax==0 else .030; ls.new(t.outputs[0],bp.inputs['Height'])
        if last: ls.new(last.outputs[0],bp.inputs['Normal'])
        last=bp
    if last: ls.new(last.outputs[0],b.inputs['Normal'])
    return m
FR=metal('front',.21,0,(230,230,3.2),.016,'front.png'); SI=metal('side',.21,1,(230,230,3.2),.016,'side.png'); TP=metal('top',.22,None,(30,120,120),.03); PO=metal('polish',.075); IN=metal('inside',.30,None,(4,200,200),.25,None,(.62,.60,.57)); BR=metal('burner',.20,None,(2.2,160,230),.35)
DK=metal('dark',.42,None,None,0,None,(.045,.045,.05))
def faces(o,ms=(FR,SI,TP,PO)):
    o.data.materials.clear(); [o.data.materials.append(m) for m in ms]
    for p in o.data.polygons:
        a=[abs(v) for v in p.normal]; p.material_index=0 if a[1]>.9995 else 1 if a[0]>.9995 else 2 if a[2]>.9995 else 3
# —— 壳子
full=lambda:box(0,BW,-BD/2,BD/2,0,BH,.085,6)
body=full(); boo(body,box(-1,6,-2,2,SEAM,9)); k=disc(PV,.285,-BD/2+.012,BD/2-.012); boo(k,box(-2,.012,-2,2,0,9)); boo(body,k,'UNION')
lid=full(); boo(lid,box(-1,6,-2,2,-1,SEAM+.016)); boo(lid,box(.075,BW-.075,-BD/2+.075,BD/2-.075,SEAM-1,BH-.075,.05,3)); boo(lid,disc(PV,.302,-2,2))
boo(body,prism(cm(BODY),-2,-BD/2+.052)); boo(lid,prism(cm(LID),-2,-BD/2+.052))
if EX:
    from lighter_lucy_tex import BACK
    mir=lambda P:[(BW-a/10,b/10) for a,b in P][::-1]
    boo(body,prism(mir(BACK),BD/2-.052,2)); boo(lid,prism(mir(LID),BD/2-.052,2))
RX,RY,RR=3.82,-.196,.395; Z0,Z1=2.24,SEAM
boo(body,box(3.395,5,-2,.232,Z0,9))
soft(body,.019); soft(lid,.019); faces(body); faces(lid)
for p in lid.data.polygons:
    c=p.center
    if .06<c.x<BW-.06 and abs(c.y)<BD/2-.06 and c.z<BH-.06 and not (c.y<-BD/2+.06): p.material_index=4
lid.data.materials.append(IN)
body.data.materials.append(metal('slot',.36,None,None,0,None,(.52,.52,.53)))
for p in body.data.polygons:
    c=p.center
    if c.x>3.394 and c.z>Z0-.001 and c.y<.233 and (abs(p.normal.x)>.99 and p.normal.x>0 and c.x<3.41 or p.normal.y<-.99 and c.y>.2 or p.normal.z>.99 and c.z<Z0+.01): p.material_index=4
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
if not EX: lb=lacquer(BODY,'lb'); ll=lacquer(LID,'ll')
# 正面的刻花和图案都做成有侧壁的零件。上下盖各有自己的顶点，开盖不会拉长图案。
HATCH=metal('hatch',.25)
BADGE=metal('relief',.12)
RIM=metal('recess',.32)
def edge_offset(P,d):
    # 平行偏移，尖角的延伸量有限，保留细尖和两个负形。
    a=np.array(P)
    q=np.roll(a,-1,0)-a
    n=q[:,::-1]*np.array([1,-1])
    n*=np.sign(np.sum(a[:,0]*q[:,1]-a[:,1]*q[:,0]))
    n/=np.linalg.norm(n,axis=1)[:,None]
    bis=n+np.roll(n,1,0)
    return a+bis*d/np.maximum(.45,np.sum(bis*n,axis=1))[:,None]

def detail(o,material,w=0,cap=False):
    if w: soft(o,w,2)
    o.data.materials.clear(); o.data.materials.append(material)
    if cap: o['cap']=True
    return o

def bezel(P,cap=False,back=False):
    # 切窗以后壳体总倒角会被铰链的小间隙钳住。独立车出一圈窄亮边，
    # 从缎面缓缓收进漆层，正反都使用与漆片同一条折线。
    vs=[]; faces=[]; n=len(P)
    for i,(offset,z) in enumerate(((.022,.619),(.013,.623),(.005,.624),(-.003,.617),(-.008,.606))):
        vs.extend((x,z if back else -z,y) for x,y in edge_offset(P,offset))
        if not i: continue
        for j in range(n):
            a=(i-1)*n+j; b=(i-1)*n+(j+1)%n
            face=(a,b,b+n,a+n)
            faces.append(face[::-1] if back else face)
    me=bpy.data.meshes.new('bezel'); me.from_pydata(vs,[],faces)
    for p in me.polygons: p.use_smooth=True
    detail(link(me,'bezel'),PO,cap=cap)

bezel(cm(BODY))
bezel(cm(LID),cap=True)
if EX:
    bezel(mir(BACK),back=True)
    bezel(mir(LID),cap=True,back=True)

def insignia():
    # 用户图中的外轮廓与两处镂空。原图为 554 方图，尖端留在金属座内。
    shape=[(270,18),(276,94),(281,189),(283,289),(401,373),(322,421),
           (416,537),(293,421),(358,373),(282,324),(280,391),(276,460),
           (270,531),(262,455),(257,381),(255,311),(139,232),(224,185),
           (139,120),(263,81)]
    holes=[[(185,134),(261,110),(257,175),(242,179)],[(189,236),(256,188),(254.5,271.5)]]
    def trace(P):
        return [(BW/2+(x-270)*.00202, SEAM+.008+(282-y)*.00202) for x,y in P]
    for cap in (False,True):
        for d,m,top in ((.011,RIM,-.625),(0,BADGE,-.653)):
            o=prism(edge_offset(trace(shape),d),top,-.60,'mark')
            for hole in holes: boo(o,prism(edge_offset(trace(hole),-d),-.7,-.5))
            boo(o,box(1,3,-1,0,*((4,SEAM+.018) if cap else (SEAM-.002,6.5))))
            detail(o,m,.004 if d else .009,cap)
insignia()

# 三角刻面沿盖缝断开，左下和右下两块顺着星漆的折角收边。
def facet(P,cap=False):
    plate=prism(fil(P,.023,4),-.632,-.597,'engine-turning')
    if cap and P[0][0]<1:
        # 固定铰座上的斜纹与盖角对齐，独立于活动件。
        pin=prism(fil(P,.023,4),-.630,-.60,'pin')
        boo(pin,disc(PV,.280,-.7,-.59,48),'INTERSECT')
        boo(pin,disc(PV,.08,-.7,-.59,32))
        detail(pin,HATCH,.004)
        boo(plate,disc(PV,.303,-.70,-.59,48))
    detail(plate,HATCH,.009,cap)
facet([(.154,5.497),(.712,5.497),(.154,6.055)],True)
facet([(.154,5.417),(.154,4.852),(.719,5.417)])
facet([(3.493,5.602),(4.063,5.602),(4.063,6.172)],True)
facet([(.152,.151),(.738,.151),(.738,1.40),(.152,1.986)])
facet([(3.46,2.08),(3.46,1.64),(4.06,1.04),(4.06,2.08)])
def sideplate(x,a,b,z0,z1,cap=False):
    detail(box(x-.016,x+.016,a,b,z0,z1,.013,2),HATCH,cap=cap)
sideplate(BW-.005,-.465,.465,.752,2.045)
sideplate(.005,-.465,.465,.752,2.045)
detail(box(3.08,4.058,-.443,.443,BH-.02,BH+.012,.014,2),HATCH,cap=True)

def eye(x,y,z,r,side=False,cap=False):
    # 光亮的倒角包住中央凹点。
    profile=[(1.04,-.003),(.94,.006),(.74,.013),(.51,.006),(.40,.001),(0,.001)]
    vs=[]; fs=[]; n=16
    for i,(radius,depth) in enumerate(profile):
        for j in range(n):
            u=r*radius*math.cos(j*math.tau/n); v=r*radius*math.sin(j*math.tau/n)
            vs.append((x+depth,y+u,z+v) if side else (x+u,y-depth,z+v))
            if i:
                a=(i-1)*n+j; b=(i-1)*n+(j+1)%n
                fs.append((a,b,b+n,a+n) if radius else (a,b,b+n))
    me=bpy.data.meshes.new('eye'); me.from_pydata(vs,[],fs)
    detail(link(me,'eye'),BADGE,cap=cap)
for j in range(3):
    eye(.226+.198*j,-.62,2.314-.198*j,.048)
    eye(BW,-.408+.408*j,.562,.04,True)
for z in (.18,.37):
    for y in (-.408,.408): eye(BW,y,z,.04,True)
for x in (1.24,1.50,2.46,2.72):
    detail(box(x-.057,x+.057,-.049,.049,BH-.01,BH+.006,.007,2),BADGE,cap=True)
# —— 滚轮
def roller():
    zs=[];nT=1440; L=Z1-Z0-.05; z0=Z0+.03; cap=.47
    prof=[(z0,RR-.035),(z0+.010,RR-.012),(z0+.030,RR)]+[(z0+cap-.05,RR),(z0+cap-.044,RR-.014),(z0+cap-.026,RR-.014),(z0+cap-.02,RR-.004)]
    mid=[(z,RR-.004) for z in np.linspace(z0+cap,z0+L-cap,240)]; top=[(2*z0+L-z,r) for z,r in prof[::-1]]; P=prof+mid+top
    th=np.linspace(0,2*np.pi,nT,endpoint=False); vs=[]; K=27
    for i,(z,r) in enumerate(P):
        rr=np.full(nT,r)
        if len(prof)<=i<len(prof)+240:
            u=((th*K/(2*np.pi)-(z-z0)*9.8)%1); g=np.abs(u-.5)*2; k=min(1,min(z-(z0+cap),z0+L-cap-z)/.02); rr=r+k*(.004-.017*g**1.9)
        vs+= [(RX+a*math.cos(t),RY+a*math.sin(t),z) for a,t in zip(rr,th)]
    F=[(i*nT+j,i*nT+(j+1)%nT,(i+1)*nT+(j+1)%nT,(i+1)*nT+j) for i in range(len(P)-1) for j in range(nT)]+[tuple(range(nT))[::-1],tuple(range((len(P)-1)*nT,len(P)*nT))]
    me=bpy.data.meshes.new('roll'); me.from_pydata(vs,[],F); [setattr(p,'use_smooth',True) for p in me.polygons]; me.materials.append(metal('roll',.30,None,None,0,None,(.80,.805,.81))); return link(me,'roll')
if not EX: roller()
# —— 盖子里面：底座、机芯、压杆、火石轮
# 铰链销和空心盖的内缘，右端避开机芯。
detail(disc(PV,.078,-.634,.634,40),PO,.009)
detail(disc(PV,.053,-.648,.648,32),BR,.009)
for y in (-.544,.544):
    detail(box(.482,4.094,y-.011,y+.011,5.526,5.56,.006,2),PO,cap=True)
detail(box(.21,.32,-.44,.44,5.783,5.922,.04,3),IN,cap=True)
# 台阶底托、两段机芯与换石滑钮。顶桥右端在磨轮上方留出间隙。
detail(box(.458,4.119,-.522,.522,SEAM,5.723,.052,4),PO)
# 机芯从底托上表面起独立成组。合盖时保留外露的底托、滚轮和整个铰座。
housing=set(bpy.data.objects)
# C16768。正面左铰链，滚轮在右，喷头在同一端、火石轮靠背漆的一侧。
# 位置依据 Ligne 2 016 说明书第 2 页及 0129/2001、0290/2001 实拍。
# 机芯跟随本应用的机身比例。细部为视觉估算，不代表原厂加工尺寸。
GR=.244
G0,G1=5.769,6.207
NX,NY,NZ=3.704,.326,5.936
PORT=.074
# 转为 Three.js 局部坐标，和顶点一起交给火星、双焰与烟头碰撞检测。
head={'axle':[RX-BW/2,-RY],'wheel':[GR,G0,G1],
      'nozzle':[NX-BW/2,NZ,-NY],'halfGap':PORT}

def post(x,y,r,z0,z1,m,b=.007,n=32):
    ring=[(x+r*math.cos(a*math.tau/n),y+r*math.sin(a*math.tau/n)) for a in range(n)]
    return detail(prism(ring,z0,z1,ax='z'),m,b)

# 侧滚筒通过轴套带动上方火石轮。黑轮上下各留一道很窄的活动缝。
detail(box(.481,4.090,-.493,.493,5.704,5.755,.018,2),BR)
post(RX,RY,.207,5.393,5.51,PO)
post(RX,RY,.171,5.74,G0+.008,PO)
post(RX,RY,.125,G1-.008,6.265,PO)
# 前侧火石槽、压簧锁销。短火石沿槽伸出，在黑轮左侧与齿尖相切。
# 石槽正面三条横向切纹，斜面在转动时反射不同方向的光。
channel=[(-.476,5.746),(-.49,5.771)]
for z in (5.884,5.986,6.088):
    channel.extend([(-.49,z-.014),(-.475,z-.003),(-.475,z+.003),(-.49,z+.014)])
channel.extend([(-.49,6.202),(-.471,6.219),(.068,6.219),(.068,5.746)])
for a,b in ((.495,1.674),(1.877,3.475)):
    rail=prism(channel,a,b,ax='x')
    soft(rail,.009,2)
    rail.data.materials.append(PO); rail.data.materials.append(BR)
    for p in rail.data.polygons: p.material_index=int(abs(p.normal.y)>.9995)
    detail(box(a+.015,b-.017,-.498,.078,5.768,5.808,.013,2),PO)
detail(box(1.674,1.877,-.437,.009,5.75,6.202,.012,2),DK)
detail(box(1.662,1.89,.008,.069,5.756,6.218,.007,2),BR)
post(1.776,-.403,.103,5.859,6.202,PO,.012)
post(1.776,-.403,.078,5.755,5.865,BR)
flint=[(RY+.101*math.cos(a*math.tau/24),(G0+G1)*.5+.101*math.sin(a*math.tau/24)) for a in range(24)]
detail(prism(flint,3.46,RX-GR-.003,ax='x'),DK,.009)
# 背面挡风板在石槽旁向喷头收低，给点火和火焰根部让出空间。
ramp=[(.489,5.741),(3.476,5.741),(3.476,5.778)]
for t in np.linspace(0,1,21):
    ramp.append((3.461-1.86*t,5.78+.438*(.16*t+.84*t*t)))
ramp.append((.489,6.218))
shield=prism(ramp,.05,.493)
soft(shield,.022,3)
shield.data.materials.append(PO); shield.data.materials.append(BR)
for p in shield.data.polygons: p.material_index=int(abs(p.normal.y)>.9995)

# 换石滑盖只覆盖前侧石槽和黑轮。连续的横向防滑齿在掠射光下依次反光。
topc=[(.499,6.619),(1.47,6.619)]
for i in range(14):
    for u,d in ((.16,.003),(.39,.028),(.61,.028),(.84,.003),(1.,0)):
        t=(i+u)/14
        topc.append((1.47+1.575*t,6.619+.105*t**2-d))
# 末端台阶压住火石轮上轴，外侧沿翻盖轨迹圆滑收角。
topc += [(3.142,6.728),(3.19,6.718),(3.225,6.687),(3.243,6.651),
         (3.253,6.552),(3.272,6.525),(3.305,6.515),(3.906,6.515),
         (3.944,6.503),(3.966,6.469),(4.037,6.292),(4.026,6.251)]
lever=prism([(.499,6.237),(3.993,6.237)]+topc[::-1],-.495,.079)
soft(lever,.019,3)
lever.data.materials.append(PO); lever.data.materials.append(BR)
for p in lever.data.polygons: p.material_index=int(abs(p.normal.y)>.9995)

# 共用一个低矮的银色喷头。两股气流由同一顶面的小孔起焰。
post(NX,NY,.172,5.742,5.78,DK)
post(NX,NY,.157,5.77,5.826,PO,.011)
post(NX,NY,.142,5.815,5.881,BR)
cap=post(NX,NY,.151,5.862,NZ,PO,0,48)
for x in (NX-PORT,NX+PORT):
    bore=post(x,NY,.031,NZ-.052,NZ+.03,DK,0,20)
    boo(cap,bore)
    post(x,NY,.03,NZ-.055,NZ-.024,DK,.002,20)
soft(cap,.006,2)

def wheel():
    n=240; vs=[]; Z=np.linspace(G0,G1,49)
    for i,z in enumerate(Z):
        for j in range(n):
            a=math.tau*j/n
            r=GR-.021*(.5-.5*math.cos(a*30)*math.cos(i*math.pi/4))
            vs.append((RX+r*math.cos(a),RY+r*math.sin(a),z))
    F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(Z)-1) for j in range(n)]
    me=bpy.data.meshes.new('w'); me.from_pydata(vs,[],F)
    detail(link(me,'w'),DK)

def check_fit(parts):
    # 用导出后的坐标检查合盖、开盖和中间行程。两轮由前端现车，
    # 用它们最外面的齿尖、圆钉扫过的柱面核对各自的转动间隙。
    from mathutils.bvhtree import BVHTree
    def tree(vertices,faces):
        return BVHTree.FromPolygons(vertices.tolist(),faces.tolist(),all_triangles=True)
    def gather(cap):
        verts=[]; faces=[]
        for (group,kind),(_,points,idx) in parts.items():
            if (group=='lid') != cap: continue
            faces.extend(np.array(idx).reshape(-1,3)+len(verts))
            verts.extend(np.array(points)[:,:3]*(8/32767))
        return np.array(verts),np.array(faces)
    body,tri=gather(False)
    top,lid_tri=gather(True)
    fixed=tree(body,tri)
    n=64
    for name,x,z,r,lo,hi in [('侧轮',RX,-RY,RR+.011,2.27,SEAM-.027),
                              ('火石轮',RX,-RY,GR,G0,G1)]:
        ring=np.array([(x-BW/2+r*math.cos(t),y,z+r*math.sin(t))
                       for y in (lo,hi) for t in np.arange(n)*math.tau/n])
        sides=[]
        for i in range(n):
            j=(i+1)%n
            sides.extend([(i,j,i+n),(i+n,j,j+n)])
        sides=np.array(sides)
        assert not fixed.overlap(tree(ring,sides)),name+' 与机芯或壳体相交'
        tri=np.vstack((tri,sides+len(body)))
        body=np.vstack((body,ring))
    fixed=tree(body,tri)
    # 两个孔的正上方都应畅通。检查量化后的几何，避免滑盖或齿轮压住火焰。
    for side in (-1,1):
        x=NX-BW/2+side*PORT
        hit=fixed.ray_cast((x,NZ+.001,-NY),(0,1,0),3.28)
        if hit[0] is not None: raise ValueError('出火口被机芯遮挡')
    pin=np.array((PV[0]-BW/2,PV[1],0))
    for angle in np.linspace(0,1.36,181):
        c,s=math.cos(angle),math.sin(angle)
        moved=(top-pin)@np.array(((c,s,0),(-s,c,0),(0,0,1)))+pin
        if fixed.overlap(tree(moved,lid_tri)):
            raise ValueError(f'盖子在 {math.degrees(angle):.2f} 度与机身相交')

if not EX: wheel()
else:
    import json
    J=[]; B=b''
    # 多个小刻面合批，盖子和机身仍可独立运动。
    by={}; NAME={'front':'frame','side':'frame','top':'frame'}
    bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.type!='MESH' or any(m and m.name.split('.')[0] in('sky','clear') for m in o.data.materials): continue
        me=o.data; me.transform(o.matrix_world); me.calc_loop_triangles()
        cn=[tuple(c.vector) for c in me.corner_normals]
        grp='lid' if o==lid or o.get('cap') else 'body' if o in housing else 'core'
        for t in me.loop_triangles:
            m=me.materials[t.material_index].name.split('.')[0]; k=NAME.get(m,m)
            V,I,ix=by.setdefault((grp,k),({},[],[]))
            for l in t.loops:
                p=me.vertices[me.loops[l].vertex_index].co; n=cn[l]; key=(round((p.x-BW/2)/8*32767),round(p.z/8*32767),round(-p.y/8*32767),round(n[0]*127),round(n[2]*127),round(-n[1]*127))
                if key not in V: V[key]=len(I); I.append(key)
                ix.append(V[key])
    check_fit(by)
    for (grp,k),(V,I,ix) in by.items():
        a=np.array(I); pos=a[:,:3].astype('<i2').tobytes(); nor=np.concatenate([a[:,3:],np.zeros((len(a),1),int)],1).astype('i1').tobytes(); assert len(a)<65536
        J.append([grp,k,len(a),len(ix)]); B+=pos+(b'\0'*(-len(pos)%4))+nor+np.array(ix,'<u2').tobytes()+(b'\0\0' if len(ix)%2 else b'')
    win=[[g,sd,[[round(sgn*(a/10-BW/2),3),round(b/10,3)] for a,b in P]] for g,sd,P,sgn in(('body',1,BODY,1),('lid',1,LID,1),('body',-1,BACK,1),('lid',-1,LID,1))]
    h=json.dumps({'parts':J,'win':win,'head':head},separators=(',',':')).encode(); h+=b' '*(-len(h)%4); open(EX,'wb').write(np.array([len(h)],'<u4').tobytes()+h+B); print(J,len(B)); sys.exit()
if cam=='open':
    M=Matrix.Translation((PV[0],0,PV[1]))@Matrix.Rotation(-math.radians(78),4,'Y')@Matrix.Translation((-PV[0],0,-PV[1]))
    for o in [lid]+ll+[a for a in bpy.data.objects if a.get('cap')]: o.matrix_world=M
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
