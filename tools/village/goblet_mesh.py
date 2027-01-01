"""由 goblet.py 在 Blender 4.3 后台调用。保存的 .blend 带原图机位，渲染和导出共用网格。"""
import json
import sys
from math import asin, atan2, cos, exp, hypot, pi, sin, sqrt, tau
from pathlib import Path

import bpy
import bmesh
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index('--')+1:]
cache = Path(args[0])
folder = Path(__file__).resolve().parent
source = json.loads((cache/'source.json').read_text())
# NPZ 的下标读取会重建整张图。这里一次性载入，逐顶点查询时复用同一块数据。
with np.load(cache/'source.npz') as layers:
    grids = dict(layers)
unit = .013
lip = 890
cameras = source['cameras']
# 建模坐标为 x 向右，y 向上，z 朝观察者。转入 Blender 的 Z 向上坐标系。
basis = Matrix(((1,0,0),(0,0,-1),(0,1,0)))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = .01
scene.unit_settings.length_unit = 'CENTIMETERS'


def collection(name):
    group = bpy.data.collections.new(name)
    scene.collection.children.link(group)
    return group


silver = collection('01 · 一体银托与杯足')
filigree = collection('02 · 十字花与短珠')
crystal = collection('03 · 红玻璃与酒液')
photos = collection('04 · 仓库原片与校准相机')
studio = collection('05 · 棚灯')
pieces = []
materials = {}


def clamp(x,lo=0.,hi=1.):
    return max(lo,min(x,hi))


def ramp(x,a,b):
    t = clamp((x-a)/(b-a))
    return t*t*(3-2*t)


def sample(values,f):
    x = clamp(f,0,len(values)-1)
    i = min(int(x),len(values)-2)
    return values[i]+(x-i)*(values[i+1]-values[i])


def field(image,u,v):
    h,w = image.shape
    x,y = clamp(u)*(w-1),clamp(v)*(h-1)
    i,j = min(w-2,int(x)),min(h-2,int(y))
    dx,dy = x-i,y-j
    return ((1-dx)*image[j,i]+dx*image[j,i+1])*(1-dy)+((1-dx)*image[j+1,i]+dx*image[j+1,i+1])*dy


def cylindrical(a,h,r):
    return (sin(a)*r,h,cos(a)*r)


def front_pixel(p):
    x,y,z = p
    _,_,cx,cy,k,d,pitch,roll,yaw = cameras['front']
    X = x*cos(yaw)+z*sin(yaw)
    Z = z*cos(yaw)-x*sin(yaw)
    Y = (y-445)*cos(pitch)-Z*sin(pitch)
    s = k/(1-((y-445)*sin(pitch)+Z*cos(pitch))/d)
    return cx+s*(X*cos(roll)+Y*sin(roll)),cy+s*(X*sin(roll)-Y*cos(roll))


profile = source['profile']
wall_r,wall_y = np.array(profile).T
glass_r,glass_y = np.array(profile[::2]).T
border = source['border']
casting = grids['armature']


def wall(h):
    return float(np.interp(h,wall_y,wall_r))


def lower(h):
    return sample(source['flank'],(h-303)/2)


def foot(h):
    return sample(source['stem'], h-12)


def angle_uv(a):
    return abs(atan2(sin(a),cos(a)))/pi


def border_at(a):
    return sample(border,angle_uv(a)*(len(border)-1))


def outside(a,h):
    return lower(h)+field(casting,angle_uv(a),(628-h)/272)


def from_front(x,y,elevation):
    # 沿每个轮廓点的相机射线求交。正面尺寸固定，截面的厚度由侧面与俯视图限定。
    _,_,cx,cy,k,d,pitch,roll,yaw = cameras['front']
    dx,dy = x-cx,y-cy
    u,v = (dx*cos(roll)+dy*sin(roll))/k,(dx*sin(roll)-dy*cos(roll))/k
    c,s = cos(pitch),sin(pitch)
    fold = ramp(y,333,366)
    z = 174
    for _ in range(5):
        h = (v+z*(s-v*c/d))/(c+v*s/d)
        X = u*(1-(h*s+z*c)/d)
        r = wall(445+h)*(1-fold)+lower(445+h)*fold
        z = sqrt(max(.01,(r+elevation)**2-X*X))
    return (X*cos(yaw)-z*sin(yaw),445+h,X*sin(yaw)+z*cos(yaw))


def uv_at(key,xyz):
    x,h,z = xyz
    a = atan2(x,z)
    if key == 'cross':
        meta = source['parts']['cross']
        px,py = front_pixel(xyz)
        return ((px+.5-meta['left'])/meta['w'],(py+.5-meta['top'])/meta['h'])
    if key == 'apron':
        return abs(a)/pi,clamp((628-h)/272)
    if key == 'stem':
        return a/tau%1,clamp((408-h)/396)
    if key == 'plinth':
        return .5+x/314,.5+z/314
    if key == 'foot':
        return .5+asin(sin(a))/pi,clamp(1-h/12)
    return 0.,0.


def material(key):
    if key in materials:
        return materials[key]
    m = bpy.data.materials.new('酒杯 · '+key)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    link = m.node_tree.links.new
    p = nodes.get('Principled BSDF')
    out = nodes.get('Material Output')
    def set_input(label,value):
        p.inputs[label].default_value = value

    if key in ('outer','inner'):
        m.diffuse_color = (.31,.031,.016,.91)
        # 真正的双面厚壁，薄唇、杯肚和下层浸酒区域分别吸收不同光程。
        # 上唇的透色比杯肚浅。按杯壁高度调红釉浓度，保留双面玻璃的透射和吸收。
        coords = nodes.new('ShaderNodeTexCoord')
        coords.location = (-1170,822)
        axis = nodes.new('ShaderNodeSeparateXYZ')
        axis.location = (-938,822)
        lip_color = nodes.new('ShaderNodeValToRGB')
        lip_color.location = (-661,820)
        lip_color.color_ramp.interpolation = 'EASE'
        base,rim = lip_color.color_ramp.elements
        base.position,rim.position = .861,.988
        base.color,rim.color = (.818,.476,.366,1),(.591,.738,.647,1)
        lip_color.color_ramp.elements.new(.936).color = (.659,.505,.40,1)
        link(coords.outputs['Generated'],axis.inputs[0])
        link(axis.outputs['Z'],lip_color.inputs[0])
        link(lip_color.outputs[0],p.inputs['Base Color'])
        set_input('Transmission Weight',.987)
        set_input('Specular IOR Level',.45)
        set_input('IOR',1.524)
        set_input('Coat Weight',.119)
        set_input('Coat Roughness',.146)
        absorb = nodes.new('ShaderNodeVolumeAbsorption')
        absorb.location = (76,-374)
        absorb.inputs['Color'].default_value = (.952,.075,.029,1.)
        absorb.inputs['Density'].default_value = 6.65
        link(absorb.outputs[0],out.inputs['Volume'])
        coord = nodes.new('ShaderNodeNewGeometry')
        coord.location = (-1190,184)
        # 雕像透光层的细颗粒随金属结构一起以实物尺寸定位。
        noise = nodes.new('ShaderNodeTexNoise')
        noise.location = (-923,141)
        noise.inputs['Scale'].default_value = 46.
        noise.inputs['Detail'].default_value = 3.4
        link(coord.outputs['Position'],noise.inputs['Vector'])
        micro = nodes.new('ShaderNodeBump')
        micro.location = (-365,32)
        micro.inputs['Strength'].default_value = .063
        micro.inputs['Distance'].default_value = .0062
        link(noise.outputs['Fac'],micro.inputs['Height'])
        link(micro.outputs['Normal'],p.inputs['Normal'])
        rough = nodes.new('ShaderNodeMapRange')
        rough.location = (-625,433)
        rough.inputs['To Min'].default_value = .09
        rough.inputs['To Max'].default_value = .229
        link(noise.outputs['Fac'],rough.inputs[0])
        link(rough.outputs[0],p.inputs['Roughness'])
    elif key in ('wine','liquid'):
        m.diffuse_color = (.061,.003,.004,1)
        set_input('Base Color',(.043,.00087,.0021,1))
        set_input('IOR',1.337)
        set_input('Specular IOR Level',.61)
        set_input('Transmission Weight',.21)
        set_input('Roughness',.078)
        absorb = nodes.new('ShaderNodeVolumeAbsorption')
        absorb.location = (76,-374)
        absorb.inputs['Color'].default_value = (.361,.018,.033,1.)
        absorb.inputs['Density'].default_value = 2.72
        link(absorb.outputs[0],out.inputs['Volume'])
    else:
        m.diffuse_color = (.40,.396,.387,1)
        set_input('Metallic',.992)
        set_input('Base Color',(.364,.349,.323,1))
        set_input('Roughness',.176)
        if key in ('cross','stem','foot','apron','plinth'):
            values = grids[key].astype(np.float32)/255.
            h,w = values.shape
            # 银足的平面留着深氧化层，足根沿母线收亮，直立的倒角单独抛光。
            # 这里只标记银面的反射率，亮线由实体倒角的法线与灯位决定。
            if key=='plinth':
                values *= .99*(values/.138)**.41
            elif key=='stem':
                height = np.linspace(408,12,h)[:,None]
                t = np.clip((height-26)/39,0,1)
                values *= .141+.859*t*t*(3.-2.*t)
            elif key=='foot':
                height = (1.-(np.arange(h)+.5)/h)[:,None]*12*unit
                t = np.clip((height-.113)/.036,0,1)
                values += (.84-values)*t*t*(3.-2.*t)
            if key in ('stem','apron'):
                # 避开喇叭口交界的暗箍。两张 UV 在同一条母线上标定磨亮的过渡区。
                start,end = (408,12) if key=='stem' else (596,356)
                z = np.linspace(start,end,h)[:,None]
                values += .061*np.exp(-((z-407)/25.)**2)
            image = bpy.data.images.new('银面 · '+key,w,h,alpha=False)
            image.colorspace_settings.name = 'Non-Color'
            rgba = np.empty((h,w,4),np.float32)
            rgba[:,:,:3] = values[::-1,:,None]
            rgba[:,:,3] = 1
            image.pixels.foreach_set(rgba.ravel())
            image.pack()
            tex = nodes.new('ShaderNodeTexImage')
            tex.image = image
            tex.extension = 'EXTEND'
            tex.location = (-1020,160)
            tones = nodes.new('ShaderNodeValToRGB')
            tones.location = (-620,260)
            dark,body,edge,matte = {
                'stem':   (.003,.26,.964,.374),
                'plinth': (.001,.052,.480,.441),
                'foot':   (.031,.696,.970,.209),
            }.get(key,(.002,.292,.974,.369))
            tint = (1.,.969,.91) if key=='plinth' else (1.,.973,.892)
            tones.color_ramp.elements.new(.43)
            for stop,level in zip(tones.color_ramp.elements,(dark,body,edge)):
                stop.color = (*[level*c for c in tint],1.)
            link(tex.outputs[0],tones.inputs[0])
            link(tones.outputs[0],p.inputs['Base Color'])
            link(tones.outputs[0],p.inputs['Emission Color'])
            set_input('Emission Strength',.117 if key=='stem' else .087)
            rough = nodes.new('ShaderNodeMapRange')
            rough.location = (-570,-60)
            rough.inputs['To Min'].default_value = matte
            rough.inputs['To Max'].default_value = .116
            link(tex.outputs[0],rough.inputs[0])
            link(rough.outputs[0],p.inputs['Roughness'])
        noise = nodes.new('ShaderNodeTexNoise')
        noise.location = (-740,-420)
        geo = nodes.new('ShaderNodeNewGeometry')
        geo.location = (-960,-470)
        link(geo.outputs['Position'],noise.inputs['Vector'])
        noise.inputs['Scale'].default_value = 39.61
        noise.inputs['Detail'].default_value = 2.8
        bump = nodes.new('ShaderNodeBump')
        bump.location = (-330,-290)
        bump.inputs['Strength'].default_value = .113
        bump.inputs['Distance'].default_value = .009
        link(noise.outputs['Fac'],bump.inputs['Height'])
        link(bump.outputs['Normal'],p.inputs['Normal'])
    materials[key] = m
    return m


class Piece:
    def __init__(self,group,name,kind):
        self.group,self.name,self.kind = group,name,kind
        self.points,self.tone,self.faces,self.keys = [],[],[],[]

    def point(self,xyz,tone=1.):
        self.points.append(xyz)
        self.tone.append(tone)
        return len(self.points)-1

    def face(self,*ids,tag=None):
        self.faces.append(ids)
        self.keys.append(tag or self.kind)

    def bridge(self,a,b,tag=None):
        if len(a)==1:
            for j in range(len(b)):
                self.face(a[0],b[(j+1)%len(b)],b[j],tag=tag)
        elif len(b)==1:
            for j in range(len(a)):
                self.face(a[j],a[(j+1)%len(a)],b[0],tag=tag)
        elif len(a)==2*len(b):
            for j in range(len(b)):
                self.face(a[2*j],a[2*j+1],b[j],tag=tag)
                self.face(a[2*j+1],b[(j+1)%len(b)],b[j],tag=tag)
                self.face(a[2*j+1],a[(2*j+2)%len(a)],b[(j+1)%len(b)],tag=tag)
        elif len(b)==2*len(a):
            # 放大杯肩上有细浮雕的一圈，细柄和底盘不必一并加密。
            for j in range(len(a)):
                self.face(a[j],a[(j+1)%len(a)],b[2*j+1],tag=tag)
                self.face(a[j],b[2*j+1],b[2*j],tag=tag)
                self.face(a[(j+1)%len(a)],b[(2*j+2)%len(b)],b[2*j+1],tag=tag)
        else:
            assert len(a)==len(b)
            for j in range(len(a)):
                k = (j+1)%len(a)
                self.face(a[j],a[k],b[k],b[j],tag=tag)

    def lathe(self,rows,n):
        prev = None
        for radius,h,tone in rows:
            row = [self.point(cylindrical(j*tau/n,h,radius),tone) for j in range(n if radius else 1)]
            if prev:
                self.bridge(prev,row)
            prev = row

    def finish(self):
        m = bpy.data.meshes.new(self.name)
        m.from_pydata([(x*unit,-z*unit,h*unit) for x,h,z in self.points],[],self.faces)
        m.update()
        bm = bmesh.new()
        bm.from_mesh(m)
        assert all(e.is_manifold and e.is_contiguous for e in bm.edges), self.name
        assert bm.calc_volume(signed=True)>0, self.name
        bm.free()
        tags = list(dict.fromkeys(self.keys))
        for key in tags:
            m.materials.append(material(key))
        for face,key in zip(m.polygons,self.keys):
            face.material_index = tags.index(key)
            face.use_smooth = True
        m.attributes.new('银面','FLOAT','POINT').data.foreach_set('value',np.array(self.tone,dtype=np.float32))
        uv = m.uv_layers.new(name='银器展开')
        uv_list = []
        for f,key in zip(self.faces,self.keys):
            coords = [uv_at(key,self.points[i]) for i in f]
            cross = key=='stem' and max(p[0] for p in coords)-min(p[0] for p in coords)>.5
            for u,v in coords:
                uv_list.extend([u+int(cross and u<.5),1-v])
        uv.data.foreach_set('uv',np.array(uv_list,dtype=np.float32))
        obj = bpy.data.objects.new(self.name,m)
        self.group.objects.link(obj)
        if getattr(self,'raised',False):
            obj['起花'] = True
        pieces.append((obj,tags))
        return obj



def lining(n):
    # 内壁贴合实际用于玻璃外壳的截面。按每个四边形的六条候选边（含两种
    # 对角线），量出玻璃各折点相对于弦的凸出量，避免斜面穿过玻璃。
    top = np.array([border_at(j*tau/n)-2.4 for j in range(n)])
    rows = np.linspace(top,405.,16)
    radii = np.interp(rows,glass_y,glass_r)
    ids = np.arange(rows.size).reshape(rows.shape)
    next_col = np.roll(ids,-1,axis=1)
    corners = np.stack([ids[:-1],ids[1:],next_col[:-1],next_col[1:]])
    i,j = np.triu_indices(4,1)
    p,q = corners[i],corners[j]
    a,b = rows.ravel()[p],rows.ravel()[q]
    start,end = radii.ravel()[p],radii.ravel()[q]
    slope = np.divide(end-start,b-a,out=np.zeros_like(a),where=a!=b)
    extra = np.zeros_like(slope)
    for r,h in zip(glass_r,glass_y):
        if h>top.max():
            break
        inside = (a-h)*(b-h)<0
        gap = r-start-(h-a)*slope
        np.maximum(extra,gap*inside,out=extra)
    pad = np.zeros(rows.size)
    np.maximum.at(pad,p,extra)
    np.maximum.at(pad,q,extra)
    return rows,radii+pad.reshape(rows.shape)+.34



def back_relief(cup,first,last):
    # 背章的杵尖、叶脉和卷头只占原图一两个像素。沿托身局部加密，
    # 所有相邻四边形共用分段后的棱，背章与内外壁仍属同一张闭合曲面。
    faces = cup.faces[first:]
    del cup.faces[first:],cup.keys[first:]
    midpoints = {}
    def split(i,j,across):
        key = (min(i,j),max(i,j))
        if min(i,j)>=last:
            return None
        if key in midpoints:
            return midpoints[key]
        x,h,z = cup.points[i]
        u,k,w = cup.points[j]
        a,y = atan2(x+u,z+w),(h+k)*.5
        inside = pi-abs(a)
        use = (inside<.582 and 440<y<575) if across else (inside<.345 and 495<y<573)
        index = cup.point(cylindrical(a,y,outside(a,y))) if use else None
        midpoints[key] = index
        return index

    for face in faces:
        x,h,z = cup.points[face[0]]
        if len(face)!=4 or z>=0 or h<425 or h>590:
            cup.face(*face)
            continue
        m = [split(face[i],face[(i+1)%4],i%2==0) for i in range(4)]
        if not any(m):
            cup.face(*face)
        elif m[0] and m[2] and not m[1] and not m[3]:
            cup.face(face[0],m[0],m[2],face[3])
            cup.face(m[0],face[1],face[2],m[2])
        else:
            x,h,z = map(sum,zip(*(cup.points[i] for i in face)))
            a,h = atan2(x,z),h/4
            c = cup.point(cylindrical(a,h,outside(a,h)))
            if all(m):
                for j in range(4):
                    cup.face(face[j],m[j],c,m[j-1])
            else:
                for j in range(4):
                    left,right = face[j],face[(j+1)%4]
                    if m[j]:
                        cup.face(left,m[j],c)
                        cup.face(m[j],right,c)
                    else:
                        cup.face(left,right,c)



def silver_cup():
    # 同一张连续水密网格从盘底经过柄、杯肩、上翻口，最后回到托的内底。
    cup = Piece(silver,'银托 · 足、柄、托与内壁','apron')
    n = 192
    rings = [[cup.point((0,0,0))]]
    def add_ring(kind,coords):
        row = [cup.point(*coords(j*tau/n)) for j in range(n)]
        cup.bridge(rings[-1],row,kind)
        rings.append(row)
    # 两张正面和侧照的高光都落在盘面顶端的一道窄倒角上。
    for r,h in [(154.9,0),(156.32,.36),(157,1.27),(157.12,8.9),
                (157.08,10.38),(156.91,11.17),(156.49,11.72),(155.65,12)]:
        add_ring('foot',lambda a:(cylindrical(a,h,r),1.))
    for h in range(13,22):
        add_ring('plinth',lambda a:(cylindrical(a,h,foot(h)),1.))

    # 柄纹直接从杯足表面起伏，与柄身、足根没有几何接缝。
    # 细柱处半周长缩小，周向减为 96 点，沿高度加密保留回卷的收尖。
    def stalk(a):
        relief = field(grids['stalk'],a/tau,(408-h)/396)
        r = foot(h) if h<=303 else lower(h)
        return cylindrical(a,h,r+relief),1-clamp(relief/2.41)
    for h in range(22,59):
        add_ring('stem',stalk)
    n //= 2
    for h in np.linspace(59.2,375,257):
        add_ring('stem',stalk)
    n *= 2
    for h in (376.4,377.8,379.2,380.6,382,383.4,385,386.5,388,389.5,391,392.5,394,396,398,400,402,404,406,408):
        add_ring('stem',stalk)

    n *= 2
    # 先沿最陡的托底过渡到卷叶层，再向上跟着各处的口沿。每行都连续一周。
    def skin(a):
        edge = border_at(a)-2.4
        turn = 470+.255*(edge-488)
        y = 408+(turn-408)*i/53 if i<=53 else turn+(edge-turn)*(i-53)/41
        return cylindrical(a,y,outside(a,y)),1.
    first = len(cup.faces)
    for i in range(1,95):
        add_ring('apron',skin)
    back_relief(cup,first,rings[-1][0])

    rows,lining_r = lining(n)
    def rolled(a):
        y = border_at(a)-2.4
        inner = lining_r[0,round(a*n/tau)]
        r = inner+(outside(a,y)-inner)*(.5+.5*cos(t))
        return cylindrical(a,y+sin(t)*2.4,r),.89+.11*cos(t)
    for j in range(1,6):
        t = pi*j/5
        add_ring('apron',rolled)

    def inner(a):
        j = round(a*n/tau)
        return cylindrical(a,rows[i,j],lining_r[i,j]),.092
    for i in range(1,16):
        add_ring('apron',inner)
    cup.bridge(rings[-1],[cup.point((0,401.9,0),.1)])
    cup.finish()


def glass():
    n = 96
    bowl = Piece(crystal,'红玻璃 · 杯身与薄唇','outer')
    seam = []
    # 两面共用沿口顶点，玻璃底部在银托里面闭合。
    def add_row(r,h,kind):
        row = [bowl.point(cylindrical(j*tau/n,h,r)) for j in range(n if r else 1)]
        if seam:
            bowl.bridge(seam[-1],row,kind)
        seam.append(row)
    for r,h in [[0,405],*profile[::2],profile[-1],[129.5,884.4],[128.4,888.3],[127,lip],[125.4,889.6],[124.2,888.8]]:
        add_row(r,h,'outer')
    for r,h in [[123.7,887.3],[124.5,883],*[ [r-6.5,h] for r,h in profile[-1:0:-2] ],[0,411]]:
        add_row(r,h,'inner')
    bowl.finish()

    wine = Piece(crystal,'红酒 · 液面与弯月面','wine')
    # 沿玻璃内壁的真实截面收出弯月面。外缘与内壁同分段、同角度，
    # 只留压缩坐标所需的间隙，避免杯腰和酒液在掠射光下互相穿透。
    prev = None
    for key,section in [('liquid','side'),('wine','top')]:
        for r,h in source['wine'][section]:
            row = [wine.point(cylindrical(j*tau/n,h,r)) for j in range(n if r else 1)]
            if prev:
                wine.bridge(prev,row,key)
            prev = row
    liquid = wine.finish()
    liquid['液面高度 cm'] = source['wine']['line']*unit
    liquid['剩余酒量 ml'] = source['wine']['volume']
    liquid['原片酒量 ml'] = source['wine']['original']


def arch(x,y):
    # 两根耳臂的内侧先向前折，再由弧形外耳拉回。截面取自 top、top-2 的投影。
    dx = abs(x-334)
    spacing = dx-53-.54*(215-y)
    inside = 1-ramp(spacing,3.,21.)
    rise = ramp(dx,27,49)*(1-ramp(y,214,246))
    if x>334:
        fold = 10.6+(1-ramp(spacing,-6.,7.))*13.1
        fold *= (.51+.49*ramp(y,161,188))*(1-.32*ramp(y,193,218))
        loop = 5.1+6.9*ramp(y,184,204)-2.9*ramp(y,211,226)
        lift = 4.78*exp(-((x-413)/15)**2-((y-174)/21)**2)
    else:
        fold = 1.9+5.0*ramp(y,181,218)
        loop = 5.8+2.5*ramp(y,186,212)
        lift = 2.4*exp(-((x-246)/12)**2-((y-177)/9)**2)
    arm = ramp(dx,40,67)*ramp(y,215,250)*(1-ramp(y,252,294))
    side = ramp(y,249,282)*(1-ramp(y,299,328))*ramp(dx,30,64)*(1-ramp(dx,89,112))
    crown = (1-ramp(dx,25,48))*(1-ramp(y,192,224))
    cuff = 4.*exp(-((dx-56)/10.3)**2-((y-226)/11.)**2)
    tip = (5.7 if x<334 else 3.4)*exp(-((dx-110)/15.)**2-((y-278)/18.)**2)
    return (loop+inside*(fold-loop)+lift)*rise+arm*10.0+crown*4.3+side*6.5+cuff+tip


def base_height(x,y):
    # 最外段叶尖压住杯壁，下端扇叶则从银托前面翘出。
    dx = abs(x-334)
    fan = ramp(y,300,376)*(1-ramp(abs(x-327),17,52))
    center = (1-ramp(dx,18,90))*(1-ramp(abs(y-282),34,82))
    bloom = 8.5*(1-ramp(hypot(dx,y-282),8,101))+center*7.4
    shoulder = ramp(y,245,293)*(1-ramp(y,321,397))*(1-ramp(dx,57,89))
    relief = 5.8*exp(-((dx-46)/12.)**2-((y-326)/24.)**2)
    relief += 4.4*exp(-((x-287)/14.)**2-((y-313)/15.)**2)
    relief += 5.3*exp(-((x-379)/13.)**2-((y-343)/19.)**2)
    return 3.64+bloom+fan*13.6+arch(x,y)+shoulder*7.6+relief


def fineness(x,y):
    dx = abs(x-334)
    low = ramp(dx,56,91)*ramp(y,220,272)
    return 1.-.33*low-.12*(1-ramp(y,202,233))


def rosette():
    obj = Piece(filigree,'银花 · 轮廓和两侧环耳','cross')
    xy = grids['outline']
    count = len(xy)
    for (x,y),d in zip(xy,grids['inset']):
        z = base_height(x,y)-2.91*(1-ramp(d,0,6))
        # 扇叶的尖端向内弯折，弧形收进银托；珠下不留一截平直的切面。
        fall = y+15.6*ramp(abs(x-333),6,45)
        z += (-1.48-z)*ramp(fall,384,412)
        z *= fineness(x,y)
        obj.point(from_front(x,y,z),.53+.47*ramp(d,.24,1.5))
    for x,y in xy:
        # 从右耳上向下的斜筋背侧逐渐伏回壁上。下方叶尖保留窄倒角。
        flank = x-408.8+.38*(y-183)
        shoulder = 7.65*exp(-(flank/6.1)**2-((y-181)/24.)**2)
        shoulder += 3.7*exp(-((x-428)/11.5)**2-((y-260)/13.)**2)
        rear = max(0.,arch(x,y)*fineness(x,y)-shoulder)-1.95
        # 正面射线不动，背面在玻璃处贴着外壁走，落到银托时才埋进底材。
        X,H,Z = from_front(x,y,rear)
        gap = hypot(X,Z)-float(np.interp(H,wall_y[::2],wall_r[::2]))
        if gap<.21:
            X,H,Z = from_front(x,y,rear+.21-gap)
        obj.point((X,H,Z),.01)
    reverse = {}
    for a,b,c in grids['faces'].tolist():
        obj.face(a,c,b)
        obj.face(a+count,b+count,c+count)
        for i,j in [(a,c),(c,b),(b,a)]:
            if (j,i) in reverse:
                del reverse[j,i]
            else:
                reverse[i,j]=1
    # 沿外缘和两个透孔退刀倒圆。镶件侧边在斜视和俯视时应有一线银光。
    wing = {}
    back = {b:a for a,b in reverse}
    for a,b in reverse:
        x,y = xy[a]
        dx,dy = xy[b]-xy[back[a]]
        length = max(.1,hypot(dx,dy))
        r = obj.points[a]
        t = obj.points[a+count]
        outer = hypot(r[0],r[2])
        inner = hypot(t[0],t[2])
        width = clamp((outer-inner)*.093,.016,.52)
        # front 的垂直坐标向下，沿有向边的左侧是剖面外侧。
        q = from_front(x-dy*width/length,y+dx*width/length,0.)
        d = np.array(q)-np.array(from_front(x,y,0.))
        wing[a] = [obj.point(tuple(np.array(r)*(1-f)+np.array(t)*f+d),tone)
                   for f,tone in [(.22,.77),(.76,.49)]]
    for a,b in reverse:
        u,v = wing[a]
        i,j = wing[b]
        obj.face(b,a,u,i)
        obj.face(i,u,v,j)
        obj.face(j,v,a+count,b+count)
    obj.finish()


def loft(part,coords,place,around=8,steps=3,tone=1.,reverse=True):
    # 每个控制点为中心位置、半宽和隆起。横截面沿脊线转动，边部收进下层金属。
    part.raised = True
    coords = np.asarray(coords,float)
    nodes = []
    for i in range(len(coords)-1):
        p0,p1,p2,p3 = coords[[max(i-1,0),i,i+1,min(i+2,len(coords)-1)]]
        for t in np.linspace(0,1,steps,endpoint=False):
            nodes.append(p1+.5*t*((p2-p0)+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0))))
    nodes.append(coords[-1])
    prev = None
    for j,(x,y,width,height) in enumerate(nodes):
        dx,dy = (nodes[min(j+1,len(nodes)-1)]-nodes[max(j-1,0)])[:2]
        length = max(1e-4,hypot(dx,dy))
        ring = []
        for k in range(around):
            t = k*tau/around
            f = max(.12,width)*cos(t)/length
            h = max(.14,height)*sin(t)
            ring.append(part.point(place(x-dy*f,y+dx*f,h),tone*(.7+.3*sin(t))))
        if reverse:
            ring.reverse()
        if prev:
            part.bridge(prev,ring)
        else:
            part.face(*ring[::-1])
        prev = ring
    part.face(*prev)


def bead(part,t,h,r,rx,ry,rz,tone=1.,slices=12,rows=7):
    part.raised = True
    ca,sa = cos(t),sin(t)
    prev = None
    for j in range(rows+1):
        v = pi*(j/rows-.5)
        ring = []
        for i in range(slices if j not in (0,rows) else 1):
            u = tau*i/slices
            x,z = rx*sin(u)*cos(v),rz*cos(u)*cos(v)
            ring.append(part.point((x*ca+(r+z)*sa,h+ry*sin(v),(r+z)*ca-x*sa),tone))
        if prev:
            part.bridge(prev,ring)
        prev = ring



def set_in_silver(x,y,depth):
    # 指尖前露出的花梗要高于外托；下托弧度变化时，靠背仍贴紧银面。
    X,H,Z = from_front(x,y,depth)
    return from_front(x,y,depth+outside(atan2(X,Z),H)-lower(H))


def crest():
    # 原片正面 634×1018 的控制点。各叶片、束口与花蕊各有自己的截面。
    petal = Piece(filigree,'银花 · 四瓣冠、叶脉与横臂','cross')
    def layer(points,mirror=True,raise_by=1.4,steps=3):
        for sign in ([1,-1] if mirror else [1]):
            def place(x,y,z):
                # 同一条横臂在 front 中右端比左端低三个像素。
                height = base_height(x,y)+raise_by
                height += (-.35-height)*ramp(y,388,411)
                return from_front(x,y,(height+z)*fineness(x,y))
            pts = [(334+sign*(x-334), y+(x-334)*.029*(sign-1)/2, w,h) for x,y,w,h in points]
            loft(petal,pts,place,steps=steps)
    layer([(334,272,5,3),(334,257,4,5),(334,234,4.7,6),(334,214,7.8,6),(334,203,4,3.8),(334,199,.6,2)],False)
    layer([(334,241,1,1),(340,232,3.3,3.8),(357,222,4.3,3.5),(366,221,1,1.4)])
    layer([(335,226,1,1),(344,212,2.6,3.1),(352,205,2,3),(345,199,3.5,4),(336,199,.5,1)])
    layer([(334,194,1,2),(342,187,4.4,3.8),(350,181,4.1,3.7),(356,185,.6,1.3)])
    layer([(337,195,1,2),(350,192,3.5,3.2),(360,186.8,2.8,3.3),(365,190,.42,.5)])
    layer([(334,197,4,1),(334,184,6,4),(334,172,3,3),(334,167,.4,.2)],False)
    layer([(338,270,.45,1),(345,244,4.9,4.5),(359,232,3.45,5),(371,235,2.9,3.1),(375,243,.45,1.5)])
    layer([(344,263,1.,1),(351,248,2.36,3.6),(357.3,243.7,2.25,3.8),(361,249.2,1.91,3),(358,259,.45,1)])
    layer([(365,259,.5,1),(371,241,3.15,3.4),(367.2,232.25,2.05,3),(374,228.4,1.86,2.1)])
    layer([(350,280,3.5,3.6),(369,281,6.5,5.6),(395,282,5.1,5.7),(405,281,3,3.2)],raise_by=2.3)
    layer([(354,277,2,3),(374,267,5,4.7),(386,256,4.1,4.32),(393.45,255.8,1.67,3.24),(392,261,2.12,2.),(386.4,263.3,.42,.43)])
    layer([(370,279,2.8,2.5),(393,270,4.1,4.3),(402,261,3.12,4.1),(408,269,1.2,1.4)])
    layer([(358,288,1.6,2),(377,300,3.7,4.15),(385,309,4.37,4.6),(393,311,2.11,3.3),(395,306,.66,1.8)])
    layer([(370,286,2.4,2),(391,294,3.25,4.56),(401,303,3.23,2.67),(406,305,.69,1.62)])
    layer([(406,260,.8,1),(412,273,4.66,5.01),(413,285,4.73,4.6),(410,299,3.08,4.24),(404,305,.7,.9)])
    layer([(415,283,2.11,1.33),(425,283,6.54,5.18),(439,284,5.14,4.4),(443,285,1.1,1.24)])
    layer([(413,279,2.1,1),(419,269,4.17,3.4),(422,254,3.45,4.1),(424,247,.83,.77)])
    layer([(417,278,.48,.9),(428,270,3.68,3.62),(433,264,.4,.52)])
    layer([(412,289,2.2,1.4),(420,299,4.9,4.8),(424,312,3.1,4.1),(424,318,.75,.88)])
    layer([(416,287,1.15,1.15),(432,296,3.4,4.2),(434,303,.53,.51)])
    layer([(335,301,2.1,1.92),(345,322,3.37,4.37),(360,330,3.6,4),(373,331,1.43,1.38)])
    layer([(356,308,2.2,2.3),(371,316,3.4,4.45),(381,331,3.,3.8),(383,342,1.3,1.1)])
    layer([(363,341,2.13,2),(377,348,3.34,3.55),(383,363,2.9,3.2),(380,373,1.23,2)])
    layer([(335,369,2.5,2.6),(346,375,4.78,4.52),(352,382,1.56,1.77),(341,386,3.01,2.44),(335,397,1.16,1.1)])
    # 两个环耳的内、外轮廓分别建，反面也有实体。
    layer([(387,219,3.36,3),(397,199,4.65,4.48),(407,179,5.57,4.9),(413,166,3.52,4.55),(416,163,.8,1.1)])
    layer([(396,223,1,1),(414,214,2.23,2.64),(428,201,3.4,3.3),(433,185,3.68,3.86),(434,173,2.44,2.98)])
    layer([(371,210,2.2,2.84),(383,218,4.3,3.72),(393,225,4.23,3.96),(397,230,1,1)],raise_by=3)
    layer([(398,200,1.35,1.45),(403,195,2.72,2.85),(411,187,2.12,2.45),(410,182,.43,.46)])
    # 俯拍图中环耳两片末梢之间的窄横梁和稍厚的束口。
    layer([(413,173,.8,1.),(419,175,2.32,2.56),(426,177,2.24,2.22),(433,178,.9,1.25)],True,.61)
    layer([(430,180,1.61,1.27),(433,175,3.53,3.08),(433,171,3.34,3.27),(432,169,.8,.7)],True,.72)
    layer([(387,227,.82,1.26),(393,228,3.18,3.73),(397,229,2.64,2.82),(399,231,.5,.61)],True,1.3)
    # 下端银叶在两张俯拍都压在托的前沿。front 与 front-2 给出各片的开口与收尖。
    layer([(333,373,1.,.8),(332,379,4.16,3.52),(333,389,6.38,4.69),
           (334,395,3.,3.1),(333.2,398.2,.42,.8)],False,4.72)
    layer([(330,371,.68,1.32),(319,373,2.85,3.9),(310,376,3.7,3.93),
           (305,379,3.11,2.97),(302.4,381,.51,.95)],False,2.4)
    layer([(333,371,.66,.83),(343,372,2.4,2.8),(353,377,4.86,4.25),
           (355.55,381.,1.93,2.),(352,385,.58,.84)],True,2.17)
    layer([(334,373,.72,1.),(342,377,3.,3.53),(347,384,3.93,3.41),
           (346,390,.78,.72)],True,3.5)
    layer([(335,335,.35,.69),(345,348,2.2,2.85),(344,356,2.45,2.46),
           (337,366,1.85,1.9),(334,369,.6,.71)],True,1.86)
    # 下缘收口。左右两个回钩在手套上沿的转向、长度不同，沿两张正面片单独取点。
    def sprig(points,seat=1.26):
        loft(petal,points,lambda x,y,z:set_in_silver(x,y,seat+z))
    sprig([(319,401,.6,1.),(322,399.5,2.17,2.8),(328,401.3,1.86,2.94),
           (331,405,1.72,2.94),(329,409.8,1.96,2.5),(324,410.5,2.19,2.75),(321,409,.4,.74)],1.97)
    sprig([(330,404,.71,.78),(334.2,400.6,2.39,2.84),(338.2,398.7,1.62,2.42),
           (342,397,.57,.68)],2.23)
    sprig([(337,399,.56,.87),(336.3,404,1.61,2.24),(339.4,407.2,1.69,2.32),
           (344.4,405.1,1.62,2.43),(347.6,408,1.4,2.24),(345.3,413,1.73,1.94),
           (346.6,417,.34,.46)],1.48)
    sprig([(338,412,.29,.36),(340.3,408,1.16,1.67),(344.3,403,1.93,2.61),
           (346.8,402.7,.52,.8)],1.51)
    sprig([(321,393,.51,.63),(317,398,1.21,1.83),(312,405,1.79,2.31),
           (313,413,1.48,2.01),(317,416,.3,.49)])
    # 珠顶和外托之间的小叶。末端沿露出指尖的银边向内卷，不沿手套边缘切平。
    sprig([(289,405,.7,1.),(294,408,2.88,3.34),(300,411,3.6,3.27),
           (305,416,1.94,2.63),(309,418,.39,.55)],2.08)
    sprig([(291,405,.44,.72),(295,409.6,1.17,2.37),(300.2,413.6,1.19,2.57),
           (304.4,416.6,1.02,1.76),(307,417.9,.33,.46)],3.94)
    sprig([(365,413,.66,.91),(370.5,415.1,1.8,2.92),(376.6,415.4,2.62,3.73),
           (381.5,418,1.92,2.88),(383.7,422.6,.35,.65)],2.17)
    sprig([(370,423,.53,.67),(375,419.5,2.43,3.32),(380,420.4,1.81,2.48),
           (383.5,423.6,.5,.6)],2.22)
    petal.finish()
    center = Piece(filigree,'银花 · 花蕊与八枚小瓣','cross')
    for j in range(8):
        t = tau*j/8
        coords = []
        for r,offset,width,height in [(6,-1,2,3),(17,-5,4.16,4.3),(25,-3,4,5),(25,3,3.27,4),(16,6,3.07,3.5),(8,2,1.38,2.21)]:
            coords.append((334+r*cos(t)-offset*sin(t),282+r*sin(t)+offset*cos(t),width,height))
        loft(center,coords,lambda x,y,z:from_front(x,y,24.25+z),around=8,steps=3)
    x,h,z = from_front(334,282,29.2)
    bead(center,atan2(x,z),h,hypot(x,z),8.4,8.2,6.4,slices=16,rows=9)
    center.finish()


def pendants():
    # 从 front 原像素量两排珠子的中心、半宽和半高。右端被遮住，沿用左侧的收尖样式。
    obj = Piece(filigree,'银花 · 左右短珠','drops')
    left = [(288.3,334.2,7.52,6.1),(291.7,345.6,7.43,4.84),(291.5,356.8,7.67,5.31),
            (291.3,367.5,7.52,5.08),(291.1,377.7,7.37,5.5),(290.6,387.3,7.38,4.83),
            (289.3,396.7,7.47,5.1),(288.4,406.7,6.42,5.1),(286.7,415.8,4.85,3.24)]
    right = [(362.3,350.4,7.15,5.97),(363.5,361.3,7.5,5.42),(362.3,372.3,7.76,5.17),
             (362.5,382.6,7.,4.8),(362.6,392.5,7.4,5.29),(363.,402.6,7.2,4.91),
             (363.,412.,6.85,4.62),(364.5,420.5,5.27,3.72)]
    def place(x,y,z):
        depth = base_height(x,y)+3.63
        bottom = 10.55-1.83*ramp(x,304,355)
        depth += (bottom-depth)*ramp(y,369,410)
        if y>395:
            return set_in_silver(x,y,depth+z)
        return from_front(x,y,depth+z)
    for row,t in [(left,-1),(right,1)]:
        last = None
        for x,y,w,h in row:
            X,H,Z = place(x,y,0)
            bead(obj,atan2(X,Z),H,hypot(X,Z),w*.946,h*.955,w*.91,1.,16,9)
            if last:
                lx,ly = last
                loft(obj,[(lx,ly,2.7,3.4),(x,y,2.52,3.24)],place,steps=1)
            last = x,y
        # 末珠下的束口、下托上的斜接榫和三片小叶。两张正面可见左侧的小叶沿左下散开。
        def leaf(profile,level=0.,around=8):
            points = [(x+t*u,y+v,w,h) for u,v,w,h in profile]
            loft(obj,points,lambda a,b,z:place(a,b,z+level),around=around)
        def seat(a,b,z):
            return set_in_silver(a,b,4.44+z)
        loft(obj,[(x-t*2,y-9,.54,1.1),(x,y-1,3.99,6.6),(x+t*2,y+5.6,5.4,6.37),
                  (x+t*3.9,y+9.6,4.7,5.13),(x+t*5,y+12,.45,1.39)],seat)
        leaf([(0,0,2.65,2.9),(.56,2,4.23,4.14),(1.74,5.45,5.76,5.32),
              (3.3,8.66,6.37,5.53),(4.6,11.87,4.6,3.79),(6.52,13.75,.54,.79)],around=12)
        leaf([(-4.9,.87,.51,.77),(-2.4,.53,1.01,1.61),(.74,.45,1.05,1.64),
              (3.6,1.2,1.24,1.66),(4.23,2.1,.47,.56)],3.0)
        leaf([(0,1.64,.64,.84),(1.44,5.03,1.7,2.44),(3.3,9.87,1.82,2.53),
              (5.36,13.94,.48,.75)],3.91)
        leaf([(2.2,2,.69,1.12),(5,5.02,1.44,1.89),(7.92,8,1.65,1.71),
              (9.13,11.47,.35,.55)],2.69)
        leaf([(-2.62,1.22,.54,.84),(-4.2,6.42,1.28,1.89),(-2.56,10.11,1.47,1.86),
              (.26,11.84,.46,.67)],2.26)
    obj.finish()
    shoulders()
    centre_chain()


def shoulders():
    # 左珠穗之外的竖边。front (269,417) 至 (268,449)，front-2 (193,476) 至 (190,509)。
    # 环抱短穗的斜弧在托下方向外收，肩上与佩饰的接榫吻合。
    trim = Piece(filigree,'银花 · 穗下叶缘','apron')
    for side in [-1,1]:
        def rim(x,h,z):
            a = side*x/178
            return cylindrical(a,h,outside(a,h)+.49+z)
        def line(points):
            loft(trim,[(a*178,h,w,r) for a,h,w,r in points],rim,reverse=side<0)
        line([(.257,543,.55,.85),(.289,535,2.39,2.65),(.327,528,2.52,3.02),
              (.342,522,2.26,2.49),(.321,515,2.56,2.39),(.318,511,2.15,2.29),
              (.348,501,1.89,2.39),(.364,495,1.41,1.32),(.389,492,.45,.59)])
        line([(.288,533,.62,.88),(.301,527,1.21,1.78),(.305,521,1.16,1.82),
              (.286,516,1.54,1.67),(.253,514,.57,.85)])
    trim.finish()


def centre_chain():
    # 两张雕像正面均在扇片回钩处被手指遮住。按补充四视图补足中央垂链：
    # 杯口到足底 319px，末珠颈 y177，水滴 y178..185，最大正宽 5px、侧宽 4px。
    chain = Piece(filigree,'银花 · 中央垂链与水滴','drops')
    pivot = outside(0,538)+6.92
    def reach(h):
        return pivot+.089*(538-h)
    # 从小扇的背后收进托环。第一颗珠子从 front 的 y413 露出，避开两笔回钩。
    def seat(x,h,z):
        depth = reach(h)
        depth += (outside(0,h)+.56-depth)*ramp(h,531.8,536.9)
        return x,h,depth+z
    loft(chain,[(.58,544,.75,1.49),(.5,540,1.49,2.6),(.56,536.5,1.48,1.77),
                (.21,534,1.34,2.6),(0,531.6,1.11,1.42)],seat,around=12,reverse=False)
    # 珠线贯穿各颗珠子，珠腰之间留出真实间隙。
    loft(chain,[(0,533,.89,.89),(0,450,.89,.89)],
         lambda x,h,z:(x,h,reach(h)+z),around=9,steps=1,reverse=False)
    for j in range(9):
        h = 531.5-j*9.3
        bead(chain,0,h,reach(h),4.16,3.82,3.58,.88,16,9)
    bead(chain,0,452.,reach(452.),2.48,1.62,2.24,.83,14,7)
    bead(chain,0,450.25,reach(450.25),2.99,1.07,2.68,.91,14,6)
    # 窄颈、微扁的五道棱和圆腹是一体的。最下端圆收，避免变成锥形挂针。
    previous = None
    for h,r in [(429.75,0.),(430.2,2.21),(431.38,4.32),(433.34,5.85),
                (436.32,6.92),(439.81,6.64),(443.20,5.36),(446.86,3.62),
                (449.,2.32),(450.29,1.43),(451.28,0.)]:
        row = []
        for i in range(20 if r else 1):
            angle = tau*i/20
            groove = (.5-.5*cos(5*angle+.19*(h-437)/9))**2
            rad = r*(1-.158*groove)
            point = rad*sin(angle),h,reach(h)+.81*rad*cos(angle)
            row.append(chain.point(point,.97-.54*groove))
        if previous:
            chain.bridge(previous,row)
        previous = row
    chain.finish()


def scrolls():
    # 对齐 front-2 与 back-2 后，从两张照片分别沿涡卷脊线和章框运刀。
    # 每一组都是同一只雕像上的一段；其余的面用同一段反向排布。
    obj = Piece(silver,'银托 · 两侧卷草与侧章','apron')
    def trace(controls,mirror=False,width=2.7,rise=2.6):
        for side in [-1,1]:
            for back in ([False,True] if mirror else [False]):
                d = side*(-1 if back else 1)
                def point(x,y,z):
                    a = side*(pi-x/179 if back else x/179)
                    y = min(y,border_at(a)+.4)
                    r = outside(a,y)+.2
                    if z<0:
                        # 银卷的背侧压入托身，到玻璃前顺着银胎的实际厚度收浅。
                        room = max(.04,r-np.interp(y,glass_y,glass_r)-.73)
                        z /= hypot(1.,z/room)
                    return cylindrical(a,y,r+z)
                points = [(179*a,h,width*f,rise*f) for a,h,f in controls]
                loft(obj,points,point,around=7,steps=2,reverse=d<0)
    # 顶部两道叶筋和向内回旋的卷头
    trace([(.219,582,.47),(.294,573,.94),(.358,559,1.13),(.425,547,1.),(.49,534,.53)],True,3.1,2.55)
    trace([(.201,575,.27),(.268,565,.83),(.326,547,1.13),(.378,531,1.04),(.445,524,1.17),
           (.532,519,1.12),(.633,522,1.),(.671,528,1.),(.652,543,.95),(.620,549,.94),
           (.579,551,1.),(.53,550,.92),(.506,543,.99),(.524,537,1.1),(.567,535,.99),
           (.592,539,.91),(.571,543,.55)],True,3.92,4.39)
    trace([(.448,551,.18),(.481,557,.94),(.511,560,.71),(.536,555,.96),(.529,547,.23)],True,3.2,3.75)
    trace([(.575,528,.28),(.596,516,1.),(.643,513,.84),(.694,517,.66),(.728,509,.98),
           (.714,500,.87),(.652,499,.8),(.621,505,.81),(.654,507,.96)],True,2.65,3.3)
    trace([(.682,496,.27),(.764,500,1.),(.803,494,.92),(.824,483,.86),(.878,476,.75),
           (.932,481,.69),(1.007,493,.62),(1.067,494,.32)],True,2.48,2.56)
    # 侧章左右的相向涡卷
    trace([(.994,525,.21),(1.036,542,.87),(1.111,544,.93),(1.15,534,1.15),
           (1.155,525,1.),(1.092,515,.78),(1.032,518,.86),(1.034,529,.93),
           (1.07,535,.86),(1.092,528,1.17)],True,3.26,3.99)
    trace([(1.039,511,.27),(1.104,508,.94),(1.138,514,1.),(1.166,529,1.28),
           (1.199,539,1.),(1.184,550,.89),(1.161,554,.47)],True,3.6,3.7)
    trace([(1.15,537,.34),(1.194,521,1.07),(1.222,506,.91),(1.212,494,.8),
           (1.184,493,1.),(1.163,502,.31)],True,3.2,3.5)
    # quarter 的两个翻卷交点，及 front-2 右侧最亮的包口外沿。
    trace([(.782,494,.3),(.837,491,.96),(.872,487,1.19),(.898,486,1.12),
           (.977,497,.88),(1.021,508,.43)],True,3.16,4.2)
    trace([(1.05,543,.57),(1.115,548,.8),(1.158,555,.97),(1.171,547,.77),
           (1.132,540,.53)],True,3.24,4.9)
    trace([(1.185,549,.31),(1.236,544,.91),(1.274,547,1.18),(1.292,561,1.28),
           (1.333,562,.9),(1.367,557,.27)],True,3.1,3.9)
    trace([(1.236,515,.34),(1.211,486,.82),(1.166,478,1.05),(1.103,475,1.),
           (1.054,482,.81),(1.064,488,.93),(1.116,484,.29)],True,3.35,3.96)
    # 侧拍卷脚的圆润银边，峰顶沿 front-2 右侧银圈下缘连续往背面走。
    trace([(.991,520,.21),(.999,532,.64),(1.027,542,.95),(1.069,544,1.),
           (1.112,540,.69),(1.131,531,.92),(1.079,523,.75),(1.06,530,.84),
           (1.082,535,.66)],True,2.41,3.53)
    trace([(1.179,551,.26),(1.245,551,.81),(1.283,558,.91),(1.35,563,1.01),
           (1.42,574,.89),(1.497,581,1.),(pi/2,583,.9)],True,2.38,4.81)
    # back-2 侧章，原片中 (85,104) 起的区域放大四倍逐点反投。
    # 内部是一枚连续的侧章，不沿中线镜像成两朵花。
    trace([(1.323,559,.33),(1.405,569,1.),(1.485,579,.94),(1.552,578,1.1),
           (1.604,572,.89),(1.592,565,.94),(1.518,563,.93),(1.495,571,.86),
           (1.519,573,.6)],False,3.25,4.36)
    trace([(1.598,577,.38),(1.639,586,1.),(1.76,583,1.18),(1.887,551,.91),
           (1.988,527,1.),(2.028,500,1.12),(1.985,475,.89),(2.009,453,.33)],False,3.18,3.73)
    # 从 back-2 右侧的银束看，三片叶尖互相错开，最外侧往肩后回收。
    trace([(1.964,528,.22),(1.935,539,.83),(1.897,556,1.05),(1.887,572,1.14),
           (1.9,580,.32)],False,4.57,3.56)
    trace([(1.973,536,.38),(1.97,547,.95),(1.991,561,1.1),(2.008,571,1.18),
           (2.022,573,.3)],False,4.48,4.29)
    trace([(1.968,528,.36),(1.989,534,.95),(2.023,541,1.11),(2.073,550,.93),
           (2.098,564,.41)],False,3.66,4.72)
    # 侧章中间的叶片由 pressed_leaves 直接压进银胎。
    trace([(1.316,497,.38),(1.273,510,.86),(1.214,501,.94),(1.20,480,.93),
           (1.307,464,1.),(1.619,440,.91),(1.957,453,.24)],False,3.28,2.76)
    # front (420,487)、front-2 (341,558) 只在卷叶底下露出一小段暗边。
    # 其余三处沿同一对翻边回折。叶脚与暗结一体，上端埋回银胎。
    for side in [-1,1]:
        for back in [False,True]:
            def fold(x,h,z):
                a = side*(pi-x/136.22 if back else x/136.22)
                d = outside(a,h)+.46-136.22
                r = 136.22+.5*(d+hypot(d,1.42))
                return cylindrical(a,h,r+z)
            loft(obj,[(104.1,470.8,.58,.69),(102.3,467.1,2.14,2.49),
                      (100.8,462.4,2.39,2.17),(101.41,459.1,3.96,3.87),
                      (101.74,456.4,4.18,4.01),(101.64,453.5,3.15,3.01),
                      (101.68,451.62,.45,.46)],fold,around=12,tone=.14,reverse=(side<0)!=back)
    obj.finish()
    links = Piece(silver,'银托 · 卷草交点与包边','drops')
    for side in [-1,1]:
        for back in [0,1]:
            for a,h,r,s in [(.875,491,3.6,5.8),(.875,496,2.9,2.8),(.789,499,2.3,3.2),
                            (1.191,556,3.6,4.8),(1.255,548,2.7,3.6),(1.369,567,2.31,3.07)]:
                t = side*(pi-a if back else a)
                bead(links,t,h,outside(t,h)+3.33,r,s,r,1.,10,6)
    links.finish()


def add_camera(name,pose,reference=None):
    w,h,cx,cy,k,d,pitch,roll,yaw = pose
    lens = bpy.data.cameras.new(name)
    lens.sensor_fit = 'HORIZONTAL'
    lens.lens = 36*d*k/w
    lens.shift_x = (.5*w-cx)/w
    lens.shift_y = (cy-.5*h)/w
    lens.clip_start = .02
    lens.clip_end = 1500
    lens.display_size = 1.5
    cam = bpy.data.objects.new(name,lens)
    photos.objects.link(cam)
    cam['width'],cam['height'] = w,h
    R = Matrix.Rotation(-roll,3,'Z') @ Matrix.Rotation(pitch,3,'X') @ Matrix.Rotation(yaw,3,'Y')
    basis_cam = basis @ R.transposed()
    cam.rotation_euler = basis_cam.to_euler()
    cam.location = Vector((0,0,445*unit))+basis_cam@Vector((0,0,d*unit))
    if reference:
        image = bpy.data.images.load(str(reference))
        image.pack()
        lens.show_background_images = False
        plate = lens.background_images.new()
        plate.image = image
        plate.display_depth = 'FRONT'
        plate.alpha = .34
        plate.show_background_image = True
    return cam


def lighting():
    for name,pose in cameras.items():
        add_camera(name,pose,folder/f'goblet-{name}.jpg')
    add_camera('补图 1 · 侧章',[1280,588,563.824,470.715,.7922,3664.3,-.0395,.0884,-1.0106])
    add_camera('补图 2 · 侧下',[1280,588,726.92,443.63,.7426,1757.6,-.1923,.0341,-.6031])
    # 全杯机位只展示成品。校准相机仍保留原来的构图和原片尺寸。
    for name,angle in [('正面',0),('左侧',pi/2),('背章',pi),('右侧',-pi/2)]:
        add_camera('全杯 · '+name,[1080,1800,540,900,1.735,4900,.128,0,angle])
    scene.camera = bpy.data.objects['全杯 · 正面']
    scene.render.resolution_x,scene.render.resolution_y = 1080,1800
    scene.render.resolution_percentage = 100
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 224
    scene.cycles.adaptive_threshold = .014
    scene.cycles.max_bounces = 12
    scene.cycles.transmission_bounces = 10
    scene.cycles.use_denoising = False
    scene.cycles.sample_clamp_indirect = 1.12
    scene.cycles.blur_glossy = .87
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - High Contrast'
    world = bpy.data.worlds.new('中性摄影棚')
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (.283,.274,.266,1)

    def light(name,loc,width,height,watts,target=(0,0,7),
              color=(1.,.994,.973),spread=pi,receiver=None,shine=True):
        lamp = bpy.data.lights.new(name,'AREA')
        lamp.shape = 'ELLIPSE' if name in ('左条箱','右条箱','正面柔光','左柔光') else 'RECTANGLE'
        lamp.size,lamp.size_y = width,height
        lamp.energy = watts
        lamp.spread = spread
        lamp.color = color
        obj = bpy.data.objects.new(name,lamp)
        studio.objects.link(obj)
        obj.visible_glossy = shine
        if receiver is not None:
            obj.light_linking.receiver_collection = receiver
        obj.location = loc
        obj.rotation_euler = (Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
    # 按 front 三道反光的宽度和落点布灯。背灯照透厚玻璃，避开口沿的一圈白边。
    light('左条箱',(-9,1.44,11.71),.852,2.52,198,(0,0,9.6),spread=1.72)
    light('右条箱',(9,3.02,11.62),1.04,4.15,258,(0,0,9.6),spread=1.76)
    light('正面柔光',(6.57,-8.04,12.12),3.14,4.97,1055,(0,0,9.72),
          color=(1.,.811,.671),spread=1.74,receiver=crystal)
    light('左柔光',(-8,1.93,11.25),5.11,4.88,102,(0,0,9.4),color=(1.,.541,.385),receiver=crystal)
    light('顶沿',(-2,-2,18),3.97,1.61,142)
    light('透光',(0,6.41,9),8.7,8.7,597,color=(1.,.802,.673),shine=False)
    # 银件反光板分别照亮托底、长柄和银花，避免把灯箱的亮方块映到红玻璃中。
    light('大反光板',(0,6.42,9.31),9.41,8.82,567,receiver=silver)
    light('杯托长反光',(5.71,-7.63,11.68),2.61,6.21,381,(0,0,6.3),receiver=silver,spread=1.62)
    light('银足反光',(-6,-4,3.2),1.64,4.51,56,(0,0,3.13),spread=1.43,receiver=silver)
    light('右侧银柄',(5,-4,2.8),1.33,4.46,48,(0,0,2.85),spread=1.38,receiver=silver)
    light('托底左反光',(-1.91,-2.42,.71),2.36,2.28,2.81,(0,0,5.28),spread=.91,receiver=silver)
    light('托底右反光',(1.39,2.81,.55),4.87,3.16,4.12,(0,0,5.43),spread=1.02,receiver=silver)
    light('银花反光',(-3.35,-6.4,7.3),1.57,2.72,64,(0,0,6.59),spread=.98,receiver=filigree)
    light('花冠右',(3.81,-5.6,9.67),1.21,4.2,118,(0,0,7.4),spread=1.22,receiver=filigree)
    light('银足倒角',(0,-3.6,6.63),8.52,.85,37,(0,-1.25,.1),spread=.87,receiver=silver)
    # 只在 Blender 摄影棚中使用的无缝弧形背景。手机上由应用的桌面承接反射。
    profile = [(-100,-.007),(6,-.007)]
    for i in range(1,37):
        t = pi/2*i/36
        profile.append((6+11*sin(t),11*(1-cos(t))-.007))
    profile.append((17,88))
    points = [(x,y,z) for y,z in profile for x in (-98,98)]
    surface = bpy.data.meshes.new('哑光弧面')
    surface.from_pydata(points,[],[(i,i+1,i+3,i+2) for i in range(0,len(points)-2,2)])
    surface.update()
    for f in surface.polygons:
        f.use_smooth = True
    desk = bpy.data.objects.new('校样台 · 不导出',surface)
    studio.objects.link(desk)
    m = bpy.data.materials.new('校样台')
    m.diffuse_color = (.082,.071,.061,1.)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (.154,.145,.139,1)
    bsdf.inputs['Roughness'].default_value = .74
    bsdf.inputs['Specular IOR Level'].default_value = .23
    desk.data.materials.append(m)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                area.spaces.active.region_3d.view_perspective = 'CAMERA'
                area.spaces.active.overlay.show_overlays = False
                area.spaces.active.shading.color_type = 'MATERIAL'
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.update()


def shadowing():
    # 银花和卷边把一小片银托遮在阴影里。量真实几何在半球上挡住的立体角，
    # 让这种近距离的遮光跟着金属走，不随照片机位切换，也不需要屏幕空间模糊。
    points,faces = [],[]
    for obj,tags in pieces:
        m = obj.data
        m.calc_loop_triangles()
        offset = len(points)
        points.extend(v.co.copy() for v in m.vertices)
        faces.extend(tuple(offset+i for i in f.vertices) for f in m.loop_triangles)
    tree = BVHTree.FromPolygons(points,faces,all_triangles=True)
    rays = []
    for i in range(48):
        z = (i+.5)/24-1
        a = i*2.39996322973
        r = sqrt(1-z*z)
        rays.append(Vector((cos(a)*r,sin(a)*r,z)))
    for obj,tags in pieces:
        if not set(tags).intersection({'apron','cross','drops'}):
            continue
        m = obj.data
        sh = np.ones(len(m.vertices),np.float32)
        for v in m.vertices:
            if v.co.z<5.29:
                continue
            n = v.normal
            start = v.co+n*.0036
            closed,total = 0.,0.
            for direction in rays:
                c = n.dot(direction)
                if c<.035:
                    continue
                d = tree.ray_cast(start,direction,.391)[3]
                if d is not None:
                    closed += c*(1-ramp(d,.029,.391))
                total += c
            sh[v.index] = 1-closed/max(1.e-4,total)
        m.attributes.new('天光','FLOAT','POINT').data.foreach_set('value',sh)


def export():
    # 导出 Blender 求值后的面、法线、UV 和边缘权重。按材质分批，不在手机上再次建模。
    graph = bpy.context.evaluated_depsgraph_get()
    batches = {}
    for obj,tags in pieces:
        instance = obj.evaluated_get(graph)
        m = instance.to_mesh(preserve_all_data_layers=True,depsgraph=graph)
        m.calc_loop_triangles()
        uv = m.uv_layers.active.data
        patina = m.attributes['银面'].data
        sky = m.attributes.get('天光')
        raised = len(tags)==1 and obj.get('起花',False)
        table = {}
        for triangle in m.loop_triangles:
            key = tags[triangle.material_index]
            if key == 'liquid':
                continue
            vertices,indices = batches.setdefault(key,([],[]))
            for idx in triangle.loops:
                index = m.loops[idx].vertex_index
                u,v = uv[idx].uv
                x,y,z = m.vertices[index].co
                a,b,c = m.vertices[index].normal
                extra = round(255*clamp(patina[index].value))
                h = (key,index,round(u*65535),round(v*65535))
                if h not in table:
                    table[h] = len(vertices)
                    open_sky = round(255*clamp(sky.data[index].value)) if sky else 255
                    polish = 255 if raised else 0
                    if key=='apron' and not raised and extra>201:
                        polish = round(255*field(grids['buff'],u,1-v))
                    vertices.append([x,z,-y,a,c,-b,u,1-v,extra,open_sky,polish])
                indices.append(table[h])
        instance.to_mesh_clear()
    layouts = {}
    with (cache/'mesh.bin').open('wb') as f:
        for key,(verts,ids) in batches.items():
            n = len(verts)
            assert n < 65536
            print(f'{key:8} {n:6} vertices {len(ids)//3:6} triangles')
            layouts[key] = dict(n=n,i=len(ids))
            v = np.array(verts)
            assert np.isfinite(v).all() and np.max(np.abs(v[:,:3]))<13.64
            f.write(np.rint(v[:,:3]*2400).astype('<i2').tobytes())
            f.write(np.rint(np.clip(v[:,6:8],0,1)*65535).astype('<u2').tobytes())
            f.write(np.rint(v[:,3:6]*127).astype('i1').tobytes())
            f.write(v[:,8].astype('u1').tobytes())
            f.write(np.array(ids,dtype='<u2').tobytes())
        # 旧的顶点与索引块仍然连续；银件专用的两通道属性排在几何块之后。
        for key,(verts,_) in batches.items():
            if key in ('apron','cross','drops'):
                layouts[key]['relief'] = 2
                f.write(np.array(verts)[:,9:11].astype('u1').tobytes())
    (cache/'geometry.json').write_text(json.dumps(layouts))


silver_cup()
glass()
rosette()
crest()
scrolls()
pendants()
shadowing()
lighting()
export()
if len(args)>1:
    bpy.ops.wm.save_as_mainfile(filepath=args[1],compress=True)
