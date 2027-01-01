"""python3 tools/village/goblet.py  用仓库原片测杯壁、银托、银花和侧章，导出顶点位移及材质采样。
依赖 Blender 4.3、numpy、scipy、Pillow。读原 JPG，不改原图。
加 --blend 路径可保留带原图机位、灯光、材质和建模部件的 Blender 文件。
"""
import argparse
import gzip
import json
import struct
import subprocess
import tempfile
from pathlib import Path
from goblet_capture import capture, gloves
from goblet_chasing import chasing
import numpy as np
from PIL import Image, ImageDraw
from scipy.interpolate import CubicSpline, PchipInterpolator, UnivariateSpline
from scipy.spatial import Delaunay
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.ndimage import distance_transform_edt, gaussian_filter, gaussian_filter1d, map_coordinates
from scipy.optimize import brentq

folder = Path(__file__).resolve().parent
dest = folder.parents[1] / 'assets/village/goblet.bin'


def source(name):
    return np.array(Image.open(folder / f'goblet-{name}.jpg'), dtype=np.float32)


front, second, side, back, top, quarter, other = map(
    source, ('front', 'front-2', 'side', 'back-2', 'top', 'quarter', 'top-2'))
# 从杯唇和足的椭圆、腹宽、花心、两耳尖、卷草端点联立反算。原片像素为单位。
# [中心 x 和 y, 比例, 距离, 俯仰, 滚转, 绕杯轴的角度]。以足为 0，杯口为 890。
views = {
    'front':   [321.9815296620341, 474.515128829119, 0.9977664212704569, 3140.512745523384, 0.16830469988563618, 0.02072861800751293, 0.03962083559567536],
    'front-2': [239.22, 539.18, 1.01605, 3079.0, 0.15392, 0.06993, 0.06422],
    'side':    [288.448977, 361.40256, 0.68848, 4032.751636, 0.398638, 0.023891, 0.812815],
    'quarter': [196.218197, 323.668203, 0.689913, 4693.08442, 0.646887, 0.073063, -0.793356],
    'back-2':  [172.02, 192.7, 0.40854, 4175.0, 0.127, 0.0416, -1.2176],
    'back':    [151.89, 210.3, 0.3341, 4822.0, -0.013, 0.097, -1.288],
    'top':     [282.095624, 482.285316, 1.283278, 3786.163834, 1.123151, 0.167108, -0.060909],
    'top-2':   [366.044823, 514.257417, 1.286791, 3975.78032, 1.148959, -0.156184, -0.468728],
}


def project(view, a, y, r, facing=False):
    cx, cy, k, D, pitch, roll, yaw = views[view]
    angle = a if facing else a + yaw
    X, Z = r*np.sin(angle), r*np.cos(angle)
    Y = (y-445)*np.cos(pitch) - Z*np.sin(pitch)
    s = k/(1-((y-445)*np.sin(pitch)+Z*np.cos(pitch))/D)
    return (cx+s*(X*np.cos(roll)+Y*np.sin(roll)), cy+s*(X*np.sin(roll)-Y*np.cos(roll)))
samples, chunks, fields = {}, [], {}
mesh = {}


def section(name, *layers, **coords):
    a = np.uint8(np.clip(np.stack(layers, axis=-1) + .5, 0, 255))
    h, w, n = a.shape
    fields[name] = (a, coords)
    if name in ("bracket","seal"):
        return
    if name not in ('glass','window','inner','claret','shoulder','low'):
        a = a[:,:,:1].copy()
        n = 1
    samples[name] = dict(w=w, h=h, channels=n, **coords)
    chunks.append(a.tobytes())


def read(a, x, y):
    return map_coordinates(a, np.broadcast_arrays(y, x), order=1, mode='nearest')


def luma(a):
    return a @ np.array([.28, .57, .15], dtype=np.float32)


def stencil(image, outline, holes=()):
    # 取样范围。红色反光和两处真正的透孔与金属分开。
    mask = Image.new('1', (image.shape[1], image.shape[0]))
    pen = ImageDraw.Draw(mask)
    pen.polygon(outline, fill=1)
    for hole in holes:
        pen.polygon(hole, fill=0)
    return np.asarray(mask)


def smoothstep(lo,hi,v):
    t = np.clip((v-lo)/(hi-lo),0.,1.)
    return t*t*(3-2*t)


def casting(name, image, outline, holes=(), zoom=1):
    fg = stencil(image, outline, holes)
    y, x = np.where(fg)
    a, b, c, d = x.min()-4, y.min()-4, x.max()+5, y.max()+5
    patch = image[b:d,a:c]
    fg = fg[b:d,a:c]
    r, g, blue = patch.transpose(2,0,1)
    distance = distance_transform_edt(fg)
    # 银花的窄梁只在两像素边缘内校色。银上有烛光，不用固定亮度硬切出白色光斑。
    fg = fg & ((r-np.maximum(g,blue) < .16*r+11) | (distance > (2.1 if name == 'cross' else 3.5)) | (g>144))
    if zoom!=1:
        yy, xx = np.mgrid[:len(fg)*zoom,:fg.shape[1]*zoom]/zoom
        alpha = read(fg.astype('f'),xx,yy)
        value = read(luma(patch),xx,yy)
    else:
        alpha, value = fg.astype('f'), luma(patch)
    mask = gaussian_filter(alpha, .52*zoom) > .44
    margin, nearest = distance_transform_edt(~mask, return_indices=True)
    lum = value[tuple(nearest)]
    # 厚度由实物边界和各处的截面决定。照片亮暗只用作银面色泽。
    if name == 'cross':
        hand = stencil(image,gloves['front'])[b:d,a:c]
        # 指尖边线在银叶下经过。遮挡处回到托的底色，不能把黑手套烘入底材。
        lum += (33.-lum)*(1.-smoothstep(1.,8.,distance_transform_edt(~hand)))
        outline_mesh(mask, a, b)
    section(name, np.where(margin<=2*zoom,lum,0), 255*mask, left=int(a), top=int(b), zoom=zoom)


def outline_mesh(mask, left, top):
    # 花的外缘与两处透孔采用同一套边界顶点，细化边缘，内部用稀疏三角形。
    f = gaussian_filter(mask.astype(float),1.35)
    y,x = np.indices(mask.shape)
    corners = []
    for axis in [0,1]:
        v = np.roll(f, -1, axis=axis)
        cut = (f>.5)!=(v>.5)
        t = (.5-f[cut])/(v[cut]-f[cut])
        corners.append(np.stack([x[cut]+(1-axis)*t, y[cut]+axis*t],axis=1))
    keep = []
    taken = np.zeros_like(mask)
    for i,j in np.vstack(corners):
        ix,iy = int(i+.5),int(j+.5)
        if not taken[iy,ix]:
            taken[iy-1:iy+2,ix-1:ix+2] = True
            keep.append((i,j))
    dist = distance_transform_edt(mask)
    interior = (dist>2.32)&((x+2*(y//4%2))%4==0)&(y%4==0)
    vertices = np.vstack([keep,np.stack([x[interior],y[interior]],axis=1)])
    triangles = Delaunay(vertices).simplices
    a,b,c = vertices[triangles].transpose(1,2,0)
    inside = read(f,*((a+b+c)/3))>.467
    for mid in [(a+b)/2,(b+c)/2,(a+c)/2]:
        inside &= read(f,*mid)>.29
    # 半像素反光会产生只在一个顶点接触主体的小碎面。保留整条边相连的区域。
    edges,adjacent = {},[]
    triangles = triangles[inside]
    for i,(a,b,c) in enumerate(triangles):
        for j,k in ((a,b),(b,c),(c,a)):
            if (k,j) in edges:
                adjacent.append([i,edges[k,j]])
            edges[j,k] = i
    graph = coo_matrix((np.ones(len(adjacent)),np.asarray(adjacent).T),shape=(len(triangles),)*2)
    _,group = connected_components(graph,directed=False)
    selected = triangles[group==np.bincount(group).argmax()]
    used,ids = np.unique(selected.ravel(),return_inverse=True)
    vertices = vertices[used]
    # Delaunay 在细弧上可能留下锯齿。沿边界按相邻弦长滑动，保持各孔闭合。
    tri = ids.reshape((-1,3))
    outer = np.vstack([tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]])
    _,starts,counts = np.unique(np.sort(outer,axis=1),axis=0,return_index=True,return_counts=True)
    i,j = outer[starts[counts==1]].T
    prev = np.arange(len(vertices))
    nxt = prev.copy()
    prev[j],nxt[i] = i,j
    for _ in range(3):
        u,v = vertices[prev]-vertices,vertices[nxt]-vertices
        du,dv = np.linalg.norm(u,axis=1),np.linalg.norm(v,axis=1)
        d = np.maximum(.01,du+dv)
        delta = (u*(dv/d)[:,None]+v*(du/d)[:,None])*.49
        test = vertices+delta
        q,r,t = test[tri].transpose(1,0,2)
        r,t = r-q,t-q
        invalid = (r[:,0]*t[:,1]-r[:,1]*t[:,0])<.025
        test[tri[invalid]] = vertices[tri[invalid]]
        vertices = test
    mesh['outline'] = vertices + [left,top]
    mesh['faces'] = tri
    mesh['inset'] = read(dist,*vertices.T)




# 以原片中的点划分不同曲面。正中央一块一直连到下方的银托，两截珠链压在银托上。
casting('cross', front, [
    (219,276),(222,272),(227,270),(232,260),(238,257),(236,245),(244,244),(255,258),
    (261,252),(271,253),(277,250),(283,243),(291,244),(284,231),(277,226),(245,211),
    (232,195),(229,181),(228,166),(239,166),(241,171),(247,168),(247,158),(256,157),
    (268,170),(282,198),(292,199),(303,210),(313,204),(306,199),(317,198),(303,190),
    (301,182),(306,179),(316,179),(318,174),(327,173),(332,166),(337,166),(344,175),
    (353,175),(356,180),(366,181),(369,189),(356,200),(361,202),(353,211),(362,213),
    (373,202),(384,200),(395,181),(401,171),(409,161),(417,160),(419,166),(426,171),(431,167),
    (439,171),(440,180),(438,193),(430,208),(417,218),(401,226),(398,232),(387,234),(379,245),
    (392,251),(398,256),(404,254),(409,258),(418,247),(428,246),(427,258),(435,264),
    (435,270),(443,277),(445,286),(440,295),(436,298),(436,305),(429,309),(426,319),
    (419,321),(413,314),(410,310),(397,314),(385,314),(381,320),(380,324),(390,337),
    (385,351),(385,365),(380,388),(378,410),(384,419),(384,425),(374,424),
    (353,417),(322,416),(305,421),(291,421),(274,433),
    (276,411),(281,393),(280,377),(283,353),(278,337),(280,327),(285,320),(277,315),
    (257,310),(250,316),(241,318),(236,312),(236,306),(230,301),(229,295),(220,291)
],[
    [(240,179),(247,174),(254,175),(258,179),(254,188),(256,191),(260,195),(270,207),(274,218),(265,214),(249,203),(242,196)],
    [(393,220),(400,198),(406,196),(412,193),(415,186),(412,177),(421,176),(428,181),(427,194),(421,204),(410,212)],
    [(303,217),(307,209),(317,216),(320,222),(310,220)],
    [(352,216),(359,214),(361,219),(353,220)]
])

# front-2 右侧露出手指背后的双涡卷和下横边。左右两组独立落到真实弧长上。
casting('bracket',second,[
    (301,412),(312,421),(319,427),(324,427),(328,431),(336,433),(340,439),
    (350,435),(354,440),(362,438),(363,449),(371,451),(379,456),(382,469),
    (376,480),(371,490),(383,497),(393,501),(398,509),(378,523),(361,539),
    (344,547),(320,551),(296,550),(302,538),(313,527),(319,507),(325,472),
    (316,467),(305,467)
])
# 背侧圆章连同内部的起伏直接从 back-2 量，不用烟盒上的徽标。
casting('seal',back,[
    (155,162),(160,158),(164,158),(166,153),(169,153),(175,155),(177,151),(181,151),
    (188,146),(198,141),(203,142),(206,140),(215,142),(222,147),(228,146),(233,150),
    (238,153),(236,166),(238,172),(229,181),(226,188),(215,197),(206,201),(188,201),
    (179,199),(172,194),(167,186),(163,179),(157,173)
],zoom=2)

# 两张正面中逐行找玻璃的左右边缘。滚转不一样，先把同一高度投到两条轮廓线上。
def outline():
    h = np.arange(582, 884, dtype=float)
    rough = np.interp(h, [582,612,652,692,742,802,852,882], [185,186,184,180,171,155,140,130])
    pairs = []
    for view, picture in [('front',front),('front-2',second)]:
        grad = gaussian_filter(np.linalg.norm(np.diff(picture, axis=1), axis=-1), (2, .62))
        both = []
        for sign in [-1,1]:
            x,y = project(view, sign*np.pi/2, h, rough, True)
            delta = np.arange(-7,8)
            choices = x[:,None] + delta - .5
            strength = read(grad, choices, y[:,None]) * np.exp(-(delta/6.3)**2)
            both.append(delta[np.argmax(strength, axis=1)]*sign/views[view][2])
        pairs.extend(both)
    r = gaussian_filter1d(rough+np.median(pairs, axis=0), 9)
    return np.column_stack([r[::8], h[::8]]).round(3)


measured = outline()
# 从雕像两张正面各自露在手套外的右边缘恢复银胎。轮廓处的成像射线
# 在车削面的切平面内，平面法线的水平分量就给出了切点的方位。
def silver_profile(view, photo, controls):
    cx,cy,k,d,pitch,roll,_ = views[view]
    c,s = np.cos(pitch),np.sin(pitch)
    rows,cols = np.array(controls).T
    y = np.arange(rows[0],rows[-1]+1)
    x = PchipInterpolator(rows,cols)(y)
    delta = np.arange(-12,12)
    trial = x.round().astype(int)[:,None]+delta
    grad = np.linalg.norm(np.diff(photo,axis=1),axis=2)
    contrast = np.sqrt(grad[y[:,None],trial])*np.exp(-((trial-x[:,None])/9.5)**2)
    edge_x = trial[np.arange(len(y)),np.argmax(contrast,axis=1)]+.5
    x = UnivariateSpline(y,edge_x,s=8*len(y))(y)
    u = ((x-cx)*np.cos(roll)+(y-cy)*np.sin(roll))/k
    v = ((x-cx)*np.sin(roll)-(y-cy)*np.cos(roll))/k
    slope = np.gradient(u,v)
    zx = s*slope+(u-slope*v)*c/d
    a,b = v/(c+v*s/d),(s-v*c/d)/(c+v*s/d)
    X = u*(1-a*s/d)/(1+u*(b*s+c)/d*zx)
    return 445+a+b*zx*X, np.hypot(X,zx*X)


def socket():
    a = silver_profile('front',front,[
        (334,517),(344,519),(380,510),(394,506),(410,503),(423,495),(435,485),
        (449,475),(460,463),(470,451),(481,431),(488,411),(495,391),(501,376)])
    b = silver_profile('front-2',second,[
        (407,443),(417,450),(432,445),(448,438),(465,432),(478,423),(492,415),
        (507,403),(522,390),(536,374),(547,359),(555,344),(561,328),(566,314),(570,301)])
    # 只在双方都可见的地方平均。口沿的回卷另建，扣掉它在剪影中的厚度。
    y = np.arange(424,590,6)
    r = np.mean([np.interp(y,h[::-1],radius[::-1]) for h,radius in (a,b)],axis=0)
    r -= np.interp(y,[424,460,516,588],[0,2,3,4.65])
    # 两张底缘的斜率向内接到 front、front-2 露出的柄头。遮挡段只有这一段插值。
    t = np.linspace(0.,1.,30,endpoint=False)
    h = 303+(y[0]-303)*t
    start = 19.6+.018*(h-303)
    end = (r[0]-start[-1])/(y[0]-303)
    power = np.clip(((r[1]-r[0])/6-.018)/end,2,6)
    radius = start+(r[0]-19.6-.018*(y[0]-303))*t**power
    return PchipInterpolator(np.r_[h,y,603],np.r_[radius,r,190.4])


belly = socket()
bottom = np.arange(405,582,5)
inside = belly(bottom)-np.interp(bottom,[405,435,515,550,582],[14,7,6,4,2.4])
wall = np.vstack((np.column_stack([inside, bottom]), measured))
radius = PchipInterpolator(wall[:,1],wall[:,0],extrapolate=True)

# 624 是雕像原片的液位，只用于测光和计算初始酒量。应用中只留原酒量的一半。
photo_line = 624


def pour(profile, fraction):
    r,h = np.asarray(profile[1::2]).T
    def wet(y):
        return float(np.interp(y,h,r))-6.6

    def rings(line):
        # 与杯内壁共用分段。在最外侧向上收口，算体积时也计入弯月面。
        edge = line+4.6
        width = wet(line)
        side = [[0,412],[wet(412),412],*[[wet(y),y] for y in h if 412<y<edge],[wet(edge),edge]]
        top = [[width-.61,line+2.4],[width-1.35,line+.85],[width-4,line+.24],
               [width-9,line],[width*.74,line],[width*.46,line],[0,line]]
        return side,top

    def volume(line):
        side,top = rings(line)
        radii,heights = np.asarray(side+top).T
        a,b = radii[:-1],radii[1:]
        # 沿封闭轮廓对相邻两道 96 边形之间的台体求和，向下的部分取负。
        return float(np.dot(np.diff(heights),a*a+a*b+b*b)/3*48*np.sin(np.pi/48)*.013**3)

    original = volume(photo_line)
    line = brentq(lambda y: volume(y)-fraction*original,423,photo_line)
    side,top = rings(line)
    print(f'红酒 {original:.3f} → {volume(line):.3f} ml，液面高 {line*.013:.5f} cm',flush=True)
    return dict(line=line,side=side,top=top,volume=volume(line),original=original)


def glass_scan():
    # 以杯口、水平液面和视线方位配准反光。每片上下留相同的边，手机上
    # 远看时 mipmap 也不会混进相邻一片。下半部深酒色只存反光的明度。
    high = np.linspace(885,photo_line,144)[:,None]
    u = np.linspace(-.993,.993,240)[None,:]
    a = np.arcsin(u)
    reflections = []
    for name,photo in [('front',front), ('front-2',second), ('side',side),
                       ('quarter',quarter), ('back-2',back), ('back',source('back'))]:
        x,y = project(name,a,high,radius(high),True)
        pix = np.stack([read(photo[...,i],x-.5,y-.5) for i in range(3)], axis=-1)
        red, green, blue = pix.transpose(2,0,1)
        # 正视的环耳会挡光，换角度后它的阴影不能印在玻璃上。采样整段让开
        # 银花及花影，从同一束光在耳上方、两侧的轨迹延续亮度。
        if name=='front':
            cut = (x>219)&(x<451)&(y>149)
        elif name=='front-2':
            cut = (x>145)&(x<385)&(y>204)
        elif name=='side':
            cut = (x>308)&(y>151)
        elif name=='quarter':
            cut = ((x<136)&(y>139))|((x<192)&(y>190))
        elif name=='back-2':
            cut = (x<143)&(y>53)
        else:
            cut = (x<133)&(y>91)
        _,_,_,dist,pitch,_,_ = views[name]
        # 边缘的相切线以外已是背景。射线穿过酒面时另取液体的反射。
        incidence = (dist*np.cos(pitch)*np.cos(a)-radius(high)
                     -radius.derivative()(high)*(445+dist*np.sin(pitch)-high))
        # 用真实视线与酒面求交。斜俯视时剩余的窄亮带决定了杯唇到酒面的层次。
        eye = 445+dist*np.sin(pitch)
        t = (high-photo_line)/np.maximum(.01,eye-high)
        through = np.hypot(radius(high)*u*(1+t),radius(high)*np.cos(a)*(1+t)-t*dist*np.cos(pitch))
        cut |= ((through<radius(photo_line)+2.)&(high<eye)) | (incidence < 63) | (green > red*1.13)
        # 在前侧贴壁处射线会再次离开酒面圆盘，但那段不再是干玻璃。
        cut |= high < (652 if name=='back' else 637)
        # 从上向下延续亮带，同时沿圆周压低被遮住处的高频，避免纵向拉丝。
        rows = np.arange(len(high))[:,None]
        end = np.maximum(0,np.max(np.where(cut,-1,rows),axis=0))
        gap = np.maximum(0,rows-end)
        coord = np.minimum(rows,end)
        value = pix[coord,np.arange(u.size)]
        sample = gaussian_filter(value,(1.,1.4,0))
        broad = gaussian_filter(sample,(4.8,6.,0))
        sample += (broad-sample)*smoothstep(2,27,gap)[...,None]
        # 正面与背面在高光下方能看见红色漆面。用两侧未被挡住的红色衔接。
        floor = 1.02*gaussian_filter(np.quantile(value,.28,axis=1),(6.,0))
        falloff = smoothstep(3.,73. if name.startswith('front') else 47.,gap)
        sample += (floor[:,None,:]-sample)*falloff[...,None]*.86
        # 窗光穿过两枚环耳，从上方和空隙处实测光带向下的偏移与衰减。
        if name.startswith('front') or name=='side':
            centers = {'front':(.366,.307), 'front-2':(.284,.239), 'side':(.431,.467)}
            base,tip = centers[name]
            center = base+(tip-base)*(1-smoothstep(651,789,high))
            length = {'front':(651,728), 'front-2':(644,712), 'side':(693,791)}[name]
            width = .116 if name!='side' else .103
            glare = np.exp(-((u-center)/width)**2)*smoothstep(*length,high)
            gain = np.array([247.,210.,188.] if name!='side' else [217.,169.,144.])
            weight = (.69 if name=='front' else .82)*glare*smoothstep(2.,26.,gap)
            sample += (gain-sample)*weight[...,None]
        data = np.where((gap>0)[...,None],sample,value)
        if name.startswith('front'):
            # 三通道共用的亮度细节补偿两次插值的软化。仅在真实反光处保留，
            # 避免把紧靠银花的边线带入补出的透光。
            light = data.mean(axis=2)
            detail = np.clip(light-gaussian_filter(light,1.08),-20.,20.)
            strength = .94 if name=='front' else .55
            data += (detail*smoothstep(1.,6.,distance_transform_edt(~cut))*strength)[...,None]
        # 斜向取样时让亮度过渡跨列，不留下银花边缘的切线。
        soft = gaussian_filter(data,(1.13,2.33,0))
        transition = gaussian_filter(cut.astype('f'),2.1)
        data += (soft-data)*transition[...,None]

        # 液面底下选玻璃反射。深红接近黑色，保留暗部，剔除金属、手套与环境。
        h = np.linspace(photo_line-1,486,len(high))[:,None]
        x,y = project(name,a,h,radius(h),True)
        red,green,blue = [read(photo[...,i],x-.5,y-.5) for i in range(3)]
        ok = ((red>green*1.22)&(red>blue*1.15)) | (red<7)
        if name=='front':
            ok &= ((x<214)|(x>448)|((x<275)&(y>320))|((x>389)&(y>325)))&(y<361)
        elif name=='front-2':
            ok &= ((x<145)|(x>382)|((x<193)&(y>380))|((x>315)&(y>383)))&(y<423)
        elif name=='side':
            ok &= (x<309)&(y<290+(x-161)*.23)
        elif name=='quarter':
            ok &= (x>193)&(y<347-np.abs(x-210)*.52)
        elif name=='back-2':
            ok &= (x>143)&(y<138)
        else:
            ok = (x>130)&(x<216)&(y<159)
        safe = ok&((1.-np.abs(u))>.038)
        dx,indices = distance_transform_edt(~safe,return_indices=True)
        lum = red[tuple(indices)]
        lum += (gaussian_filter(lum,(4,6))-lum)*smoothstep(0,8,dx)
        base = {'front':17.,'front-2':23.,'side':5.,'quarter':3.,'back-2':24.,'back':33.}[name]
        lum += (base*(.72+u*u*.32)-lum)*smoothstep(5,44,dx)
        skin = gaussian_filter(lum,(1.,1.3))
        # 酒液经厚壁传出时，低处没有清晰的棱线。
        lum = skin+(gaussian_filter(lum,(4.,5.))-skin)*(1.-smoothstep(574.,620.,h))
        # 两种高度坐标在液面处相接。向下时只读逆序存放的 A 通道，
        # 不用第二次查贴图，在接触处取到的两侧反光也连续。
        sample = np.dstack([gaussian_filter(data,(.38,.38,0)),lum[::-1]])
        reflections.append(np.pad(sample,((4,4),(0,0),(0,0)),mode='edge'))

    section('glass',*np.concatenate(reflections,axis=0).transpose(2,0,1))

    # 俯视时，杯肩上两道斜光来自不同方向。逐点把顶面两张的色值还原在外壁上。
    # 这时朝向相机的区域已经超过半周，用角度而非横坐标，防止剪影处被拉花。
    height = np.linspace(887,524,128)[:,None]
    arc = np.linspace(-2.46,2.46,252)[None,:]
    overhead = []
    for name,img in [('top',top),('top-2',other)]:
        x,y = project(name,arc,height,radius(height),True)
        v = views[name]
        # 相切线以外的像素已经属于背景、手套或金属，不能再投回来。
        incidence = (v[3]*np.cos(v[4])*np.cos(arc)-radius(height)
                     -radius.derivative()(height)*(445+v[3]*np.sin(v[4])-height))
        red,green,blue = [read(img[...,i],x,y) for i in range(3)]
        keep = (incidence>99)&(red>green*1.18+2)&(red>blue*1.18+1)
        if name=='top':
            keep &= ((x<123)|(x>211)|(y<426))&((x<242)|(x>420)|(y<480))
            keep &= ((x<114)|(x>405)|(y<493))
        else:
            keep &= ((x<139)|(x>211)|(y<454))&((x<192)|(x>421)|(y<527))
        keep &= (y<616)&((height>597)|(np.abs(arc)<1.39))
        gap,nearest = distance_transform_edt(~keep,return_indices=True)
        for plane in [red,green]:
            values = plane[tuple(nearest)]
            # 只补被花遮住的反光。离采样点远处留下玻璃的底色。
            limit = 19 if plane is red else 3.6
            soft = gaussian_filter(values,(4.3,5.1))
            values += (soft-values)*smoothstep(0,5,gap)
            values += (limit-values)*smoothstep(14,38,gap)
            overhead.append(gaussian_filter(values,(.39,.46)))
    section('shoulder',*overhead)


# 足和柄共用一条曲面，纹路跟着原片从脚根过渡到横截面。
# front 的 610..860 行、front-2 的 690..930 行和左右两张侧照的柄边共同拟合。
# 先拟合柄身的母线。卷纹在这条曲面上隆起，到足根沿盘面展开。
shaft = np.array([[12,155.65],[13,145.4],[14,130.6],[16,105.5],[19,78.75],
                  [23,63.5],[27,52.6],[33,44.29],[42,38.7],[54,31.78],[68,26.11],
                  [83,22.91],[107,20.08],[153,18.14],[215,17.89],[265,18.15],
                  [286,18.75],
                  [303,19.6]], dtype=float)
foot_radius = PchipInterpolator(shaft[:,0],shaft[:,1])


def stem_relief(h, a):
    # front 左下卷心约在 (287,873)，side 移至 (286,621)，quarter 同时看到
    # (147,544) 和 (197,555)。反投到柱面后，相邻两瓣的方位相隔约 120 度。
    from scipy.spatial import cKDTree

    def point(theta, y):
        radius = np.where(y<303,foot_radius(y),belly(y))
        return np.stack(np.broadcast_arrays(np.sin(theta)*radius,y,np.cos(theta)*radius),axis=-1)

    def raised(path, width, rise, copies=3):
        # 沿杯柄曲面量到脊线的距离，包含圆周的收放和喇叭口自身的斜率。
        path = np.array(path)
        t = np.arange(len(path))
        theta,y,f = CubicSpline(t,path,bc_type='natural')(np.linspace(0,t[-1],len(t)*35)).T
        k = (h[:,0]>y.min()-13)&(h[:,0]<y.max()+13)
        points = point(theta[None,:]+np.arange(copies)[:,None]*2*np.pi/copies,y[None,:])
        tree = cKDTree(points.reshape(-1,3))
        dist,idx = tree.query(point(a,h[k]))
        scale = np.clip(f[idx%len(f)],.075,1.35)
        shape = dist/(width*scale)
        ridge = np.exp(-1.35*shape**2)*scale
        # 叠合处取连续的圆脊，不相互穿插。暗部只沿根部的收边走。
        lift[k] += (rise*ridge)**4
        dark[k] = np.maximum(dark[k],np.exp(-((shape-1.21)/.46)**2)*np.minimum(1.,scale))

    def single(path, width, rise):
        raised(path,width,rise,copies=1)

    def bead(theta, y, rx, ry, depth, copies=3):
        # 端珠连在卷头上，银边压进柄身，掠过剪影时要露出半圆的边线。
        arc = (a-theta+np.pi/copies)%(2*np.pi/copies)-np.pi/copies
        rho = foot_radius(y) if y<303 else belly(y)
        d2 = (arc*rho/rx)**2+((h-y)/ry)**2
        lift[:] += depth**4*np.maximum(0,1-d2)**2
        dark[:] = np.maximum(dark,.96*np.exp(-((d2-1.14)/.48)**2))

    lift = np.zeros((len(h),a.size))
    dark = np.zeros_like(lift)
    # 主卷心从 front 的左下移到 side 的正中。俯看 quarter 时能同时看到
    # 这朵卷草的侧边、旁边沿足面伸出的回钩和右边一朵的正面。
    raised([(-.21,83,.24),(-.29,68,.77),(-.29,55,.91),(-.48,49,1.02),
            (-.70,50,.91),(-.9,47,1.),(-.99,41,.92),(-.93,35,.97),
            (-.74,33,1.05),(-.56,35,1.01),(-.49,40,.97),(-.55,44,.95),
            (-.69,45,.87),(-.77,42,.81),(-.70,39,.63),(-.64,40,.21)],2.93,2.43)
    raised([(-1.31,29,.14),(-1.19,34,.85),(-1.09,44,1.),(-.95,53,.89),
            (-.87,62,1.12),(-.98,67,.88),(-1.11,64,.72),(-1.09,57,.25)],2.82,2.26)
    raised([(-.81,88,.29),(-.70,79,.79),(-.71,71,1.),(-.59,65,1.13),
            (-.43,59,.91),(-.47,55,.31)],2.28,1.88)
    raised([(-.52,57,.18),(-.49,70,.93),(-.32,77,1.),(-.09,78,.93),
            (.02,69,.96),(.05,54,.94),(.17,44,.25)],2.17,1.77)
    # quarter 右边卷头上方两片分开的银叶和侧面探出的收尖。
    raised([(-.69,50,.32),(-.53,56,.86),(-.34,58,1.07),(-.19,54,.96),
            (-.06,45,.92),(.03,34,.87),(.17,29,.25)],2.80,2.21)
    raised([(-.78,35,.18),(-.73,31,.88),(-.60,27,1.02),(-.39,28,1.),
            (-.28,32,.86),(-.31,37,.75),(-.43,39,.28)],2.91,2.02)
    raised([(.11,51,.27),(.18,45,.92),(.16,39,1.05),(.26,34,.96),
            (.40,37,1.),(.42,43,.96),(.33,45,.77),(.29,41,.3)],2.43,1.76)
    # front、front-2 两侧剪影和 quarter 的银叶外缘相接，足根不留一道平环。
    raised([(-.92,96,.28),(-.97,82,.92),(-1.16,69,1.06),(-1.36,60,.96),
            (-1.45,49,1.09),(-1.53,41,.94),(-1.46,36,.27)],2.48,2.46)
    raised([(-1.47,96,.32),(-1.39,86,.91),(-1.26,79,.96),(-1.14,70,.32)],2.19,1.82)
    raised([(-.53,60,.29),(-.64,68,.9),(-.58,76,.92),(-.33,81,1.),
            (-.05,81,.29)],2.26,1.59)
    # front (325,763) 的小钩向下绕过 (322,824)，side (281,586) 是紧邻的反卷。
    raised([(.44,144,.28),(.46,152,.97),(.29,153,1.),(.17,143,.86),
            (.25,128,.96),(.49,115,1.06),(.68,101,1.05),(.53,92,1.08),
            (.16,88,1.07),(-.04,91,.96),(-.10,98,.91),(.04,104,.39)],2.72,2.18)
    raised([(-.04,100,.32),(.06,96,.88),(.24,99,.95),(.37,107,.99),
            (.19,117,.97),(-.04,125,.9),(-.22,131,.22)],2.04,1.41)
    raised([(-1.17,123,.27),(-1.28,109,.84),(-1.27,99,1.12),(-1.02,92,1.09),
            (-.76,94,1.),(-.67,102,.91),(-.81,106,.73),(-.97,102,.23)],2.68,2.18)
    raised([(-1.04,103,.31),(-.90,111,.98),(-.73,122,.95),(-.45,129,.25)],1.91,1.57)
    # 细长的内叶在 front-2 的 790 至 853 行，靠右一边在 827 行有一点突起。
    raised([(.53,202,.24),(.46,190,.91),(.38,173,.94),(.39,161,.69),
            (.56,157,.72),(.60,143,1.),(.72,136,.96),(.88,145,.87),
            (.79,158,.89),(.77,174,.92),(.83,192,.25)],2.27,1.96)
    bead(.72,158,2.72,3.05,2.54)
    # 两张正面和左侧照的下半卷。短钩和长边之间有一条更窄的回线。
    raised([(-1.08,164,.25),(-1.23,157,.91),(-1.42,146,1.1),(-1.45,135,1.),
            (-1.16,128,.97),(-.91,127,1.1),(-.62,131,.99),(-.30,139,1.05),
            (-.06,155,.94),(-.09,163,.89),(-.33,171,.33)],2.57,2.15)
    raised([(-1.26,145,.21),(-1.08,153,.82),(-.67,159,.91),(-.41,157,.85),
            (-.41,149,.79),(-.65,142,.7),(-.93,139,.22)],2.11,1.46)
    bead(-1.23,163,2.74,3.1,2.24)
    # front (312,738) 与 side (289,531) 能看到同一颗圆珠和从下方兜住它的两条弧。
    raised([(-.92,193,.37),(-.83,182,.88),(-.61,175,1.04),(-.31,171,1.1),
            (.0,174,.97),(.14,184,.86),(.04,194,.26)],2.73,2.23)
    raised([(-.63,173,.25),(-.47,169,.96),(-.27,167,1.),(-.08,169,.81),
            (.05,174,.32)],1.92,1.61)
    bead(-.31,179.5,4.83,5.32,3.91)
    # 紧贴大珠的向内卷起的花舌，内眼接一颗较小的凸珠，另一瓣从侧边露头。
    raised([(-.12,190,.27),(-.12,201,.86),(-.46,211,1.07),(-.79,211,1.09),
            (-1.01,205,.98),(-1.02,196,.99),(-.85,189,.94),(-.58,190,1.),
            (-.42,197,.91),(-.52,202,.73),(-.67,199,.28)],2.69,2.32)
    bead(-.66,197.5,2.86,3.13,2.46)
    bead(-1.12,181,2.91,3.55,2.86)
    raised([(-1.09,203,.25),(-1.23,196,.82),(-1.17,188,.91),
            (-1.00,181,.79),(-1.08,170,.29)],2.22,1.87)
    # 两条斜脊从中段连接到手套边的大卷，背照在手指下方露出其翻起的边。
    raised([(-.41,178,.24),(-.27,192,.8),(-.19,202,.95),(.29,214,1.12),
            (.69,223,.91),(.89,231,.29)],2.36,2.07)
    raised([(-.85,210,.24),(-.96,223,.91),(-.84,240,.89),(-.80,253,.89),
            (-.99,269,.32)],1.93,1.59)
    raised([(.53,213,.2),(.50,222,.86),(.34,236,1.),(.32,253,.99),
            (.52,269,.87),(.74,282,.19)],2.12,1.86)
    # front-2 (232,757) 一圈的外边、内边和向内翻起的叶尖。
    raised([(.23,291,.31),(.45,283,.93),(.84,273,1.1),(1.03,261,.98),
            (.99,246,1.02),(.74,235,1.12),(.32,230,1.11),(-.07,233,1.),
            (-.38,244,.94),(-.40,258,1.),(-.24,264,.78),(-.30,274,.32)],2.66,2.25)
    raised([(-.22,243,.3),(.01,238,.89),(.33,236,.92),(.66,239,.94),
            (.83,246,.81),(.78,257,.25)],1.94,1.51)
    raised([(-.40,256,.24),(-.23,262,.96),(.02,262,1.),(.15,254,.91),
            (.09,246,.97),(-.05,242,.91),(-.16,246,.31)],2.17,1.70)
    # front 透出手套下的一圈双边，side 也露出它最底下的一段。
    single([(-.38,326,.24),(-.67,317,1.04),(-.88,300,1.),(-.76,282,.94),
            (-.44,271,1.1),(-.08,268,.98),(.28,271,1.04),(.57,282,.93),
            (.78,298,.88),(.88,311,.31)],2.71,2.15)
    single([(-.54,305,.25),(-.49,293,.91),(-.29,282,1.),(-.06,278,1.02),
            (.23,280,1.),(.48,289,.92),(.51,303,.24)],2.28,1.84)
    # front-2 的 664 至 689 行可逐条辨认出三重卷边与外侧的一粒小结。
    single([(-.52,325,.26),(-.40,313,.92),(-.1,305,1.08),(.23,300,1.04),
            (.53,302,1.),(.74,310,.94),(.78,320,.32)],2.45,2.06)
    single([(-.34,325,.31),(-.19,315,.91),(.07,309,1.),(.31,307,1.07),
            (.51,309,.91),(.62,315,.34)],2.02,1.66)
    single([(-.17,329,.24),(-.12,324,.96),(.03,319,.94),(.23,315,1.1),(.44,316,.25)],1.86,1.63)
    bead(.59,315,2.65,2.97,2.28,copies=1)
    # 雕像被手套压住的最上段，按补充的四面图分别走线，向下接实拍露出的卷边。
    # 四面横坐标 73、237、399、550，杯唇 y20，足底 y339。
    # 正面 y216..224 的小椭圆向右下扭回，末端落在三重压边里。
    single([(-.13,377,.61),(-.14,365,.96),(-.05,353,.94),(.04,339,.94),
            (-.08,325,.95),(-.29,322,.92),(-.43,330,.89),(-.36,340,.96),
            (-.17,343,1.02),(-.08,336,.89),(-.17,330,.2)],2.34,1.84)
    single([(-.13,321,.29),(.15,317,.82),(.49,311,.94),(.55,306,.87),
            (.4,298,.91),(.14,290,.21)],1.97,1.54)
    # 背面的外卷从左上伸到右边，向左绕一圈收进内眼，左边再加一道压边。
    single([(2.30,382.2,.64),(2.72,380.7,.93),(3.25,376.6,.99),
            (3.62,365.5,1.09),(3.61,356,.97),(3.40,348.7,1.),(3.01,348,.97),
            (2.75,354.3,.91),(2.77,365.5,.94),(3.04,369,.91),(3.19,363,.23)],2.71,2.07)
    single([(2.23,379,.49),(2.4,370,.91),(2.44,356,.99),(2.67,344,.92),
            (3.1,340,.87),(3.53,344,.7),(3.77,356,.21)],2.16,1.65)
    # 背面从 y219 向下至 y244 的深长回转。
    single([(2.68,344,.2),(2.57,333,.91),(2.54,310,1.),(2.56,289,.87),
            (2.68,272,.94),(3.04,265,1.03),(3.44,269,.96),(3.67,285,1.),
            (3.73,312,.91),(3.69,334,.78),(3.51,342,.24)],2.64,2.09)
    # 左面从 y203 向左卷下，y215 至 y219 在侧边回钩。
    single([(-.69,379.4,.61),(-1.06,375,.92),(-1.69,365.5,1.09),
            (-1.78,355,.95),(-1.57,349,.88),(-1.31,346,.98),
            (-1.19,340,.92),(-1.30,334.8,.74),(-1.47,338,.28)],2.48,1.99)
    single([(-1.05,355,.27),(-.91,344,.89),(-.98,331,.89),(-1.37,317,.92),
            (-1.65,299,.81),(-1.88,279,.98),(-2.18,264,.26)],2.13,1.68)
    # 右面两道浅脊，向下收进 back-2 手指下露出的那一截细边。
    single([(.76,347,.2),(.87,338,.82),(1.17,321,.86),(1.45,300,.92),
            (1.63,283,.94),(1.5,269,.91),(1.19,253,.22)],2.11,1.34)
    single([(1.81,344,.3),(1.79,330,.79),(1.97,311,.86),
            (2.16,296,.91),(2.31,278,.79),(2.18,255,.27)],1.89,1.21)
    # 杯托背阴处沿着同一根柄的三处露头，先顺着喇叭口放宽再收平。
    # 见补图前、左、后视中的 196..206 行。这里不加一圈横箍。
    single([(-.143,369,.19),(-.131,376,.75),(-.109,382,.81),(-.074,388,.63),
            (.008,394,.42),(.098,399,.1)],2.42,1.29)
    single([(-.852,377,.18),(-.676,379,.63),(-.551,383,.68),(-.501,389,.53),
            (-.434,395,.24),(-.351,398,.07)],2.35,1.21)
    single([(2.46,382,.22),(2.30,382.5,.64),(2.23,385,.86),(2.16,391,.59),
            (2.11,396,.25),(2.08,400,.09)],2.63,1.26)
    fade = smoothstep(22,29,h)*(1-smoothstep(392,403,h))
    lift = gaussian_filter(lift**.25,(.59,.53),mode=('nearest','wrap'))*fade
    slope = np.where(h<303,foot_radius.derivative()(h),belly.derivative()(h))
    # 高度沿柱面法线量，按实际斜率转为同一截面上的径向位移。
    shape = lift*np.sqrt(1+np.minimum(2.,slope*slope))
    mesh['stalk'] = np.hstack((shape,shape[:,:1]))
    return lift,dark*fade


def stem():
    # 纹样固定在柱面上。依照从底盘向上走的母线，把不同角度的实拍还原到同一根柱上。
    h = np.linspace(408,12,625)[:,None]
    # 一周只采一遍 0° 的经线。滤波后给位移和颜色补同一列，0° 与 360° 连续。
    a = np.linspace(0,2*np.pi,288,endpoint=False)[None,:]
    height = np.minimum(h,297)
    distance = foot_radius(height)
    amount = np.zeros((len(h),a.size))
    silver = np.zeros_like(amount)
    for name,img,bias in [('front',front,-.65),('side',side,.47),('quarter',quarter,-.6),
                          ('front-2',second,.78)]:
        # 只在各自镜头正对的区域取样，移到邻瓣，避免把剪影、手指拉成贯穿柄身的直纹。
        yaw = views[name][6]
        angle = np.arctan2(np.sin(3*(a+yaw)),np.cos(3*(a+yaw)))/3
        x,y = project(name,angle,height,distance*.943,True)
        x += bias
        v = read(luma(img),x,y)
        weight = np.broadcast_to(1-smoothstep(.44,1.02,abs(angle)),amount.shape).copy()
        if name=='quarter':
            weight *= 1-smoothstep(93,129,h)
        elif name=='side':
            weight *= 1-smoothstep(210,253,h)
        elif name=='front':
            weight *= (1.-smoothstep(192,293,h))*1.75+.28
        else:
            weight *= .19+1.5*smoothstep(175,249,h)
        hand = stencil(img,gloves[name])
        clearance = distance_transform_edt(~hand)
        weight *= smoothstep(4,15,read(clearance,x,y))
        amount += weight
        silver += weight*v
    # 柄头被遮挡的部分，只延续同一段氧化银底的细纹。卷草有独立的弧线与实体高度。
    ramp = np.minimum(1,amount/.35)
    sample = silver/np.maximum(.0001,amount)
    z = np.clip(308.-(h-280)*1.32,129.,292.)
    theta = .72*np.sin(3*a+.015*h)
    u,v = project('front-2',theta,z,foot_radius(z)*.92,True)
    fine = read(luma(second),u,v)
    grain = fine-gaussian_filter(fine,(.955,1.97),mode=('nearest','wrap'))
    substrate = 61+10.*np.tanh(grain/17.5)-14*smoothstep(316,408,h)
    raw = substrate+(sample-substrate)*ramp*(1-smoothstep(273,302,h))
    # 收掉被灯直接打白的部分，转到不同方向以后由浮雕的法线重新点亮。
    broad = gaussian_filter(raw,(5.1,8.8),mode=('nearest','wrap'))
    light = 66.+10.*(1-smoothstep(89,152,h))-21.*smoothstep(271,408,h)
    fine = raw-gaussian_filter(raw,(1.31,2.04),mode=('nearest','wrap'))
    ridge,shadow = stem_relief(h,a)
    tone = light+.24*(broad-light)+.21*(raw-broad)+.76*fine
    detail = np.gradient(ridge,axis=0)
    tone += 12.*ridge-29.*shadow-31.*detail
    section("stem",np.clip(np.hstack((tone,tone[:,:1])),11,210))


def foot():
    # 先取足沿立面，不把上方的亮棱烘在下沿。亮棱由极窄的倒角捕光。
    a = np.linspace(-1.42,1.42,312)[None,:]
    h = np.linspace(7.6,2.1,18)[:,None]
    x,y = project('front',a,h,156.74,True)
    value = read(luma(front),x,y)
    detail = value-gaussian_filter(value,(2.4,11.4))
    section("foot",np.clip(32+.17*value+.74*detail,14,86))



# 包口沿轮廓的方位和高度。前两道卷草之间的谷底由补图 (552,438)、(763,403)
# 两个视角一起限定；背章两端以 back-2 的 (155,162)、(203,142) 配准。
border = np.array([
    [0,589],[.18,590],[.23,586],[.30,580],[.365,575],[.416,561],
    [.455,573],[.484,575],[.509,570],[.526,570],[.549,562],[.571,558],
    [.619,558],[.65,555],[.68,544],[.704,528],[.721,522],
    [.752,518],[.768,511],[.816,503],[.851,491],[.879,489],[.91,493],
    [.947,502],[.978,511],[.988,523],[.997,537],[1.021,546],[1.072,548],
    [1.106,551],[1.135,558],[1.175,561],[1.204,556],[1.225,557],
    [1.24,551],[1.266,556],[1.299,566],[1.323,566],[1.34,567],
    [1.40,576],[1.49,583],[1.532,584],[np.pi/2,586],
    # 正面转过侧章最高点后，两张背照都能辨出多一瓣向上翻起的银叶。
    # 这一段按背照实测高度走，不能沿侧章中线作镜像。
    [1.61,590],[1.65,591],[1.703,589],[1.78,583],[1.846,576],
    [1.881,580],[1.904,581],[1.94,569],[1.99,576],[2.024,574],[2.05,569],
    [2.073,564],[2.11,566],[2.13,557],[2.15,541],[2.17,514]
])
tail = border[border[:,0]<.963][::-1].copy()
# 四视图第二只杯的拱顶，中央 y=119，向左右经过 y=125、135，再接实物卷头。
tail = tail[tail[:,0]>=.416]
tail = np.vstack([tail,[(.39,564),(.348,568),(.319,575),(.278,578),(.245,585),
                        (.196,593),(.132,603),(.081,610),(.046,613),(0,615)]])
tail[:,0] = np.pi-tail[:,0]
border = np.vstack([border,tail])
edge = PchipInterpolator(*border.T)


def applique(name, photo, angle, h, r):
    im,meta = fields[name]
    x,y = project(photo, angle, h, r)
    u,v = (x-meta['left'])*meta['zoom'], (y-meta['top'])*meta['zoom']
    return [map_coordinates(z, (v,u),order=1, mode='constant')/255.
            for z in im.transpose(2,0,1)]


def pressed_leaves(x,y):
    # back-2 侧章的叶片。描的是每片隆起的中脊与各段半宽，在杯身上冲压成一整片银面。
    # 直接以原片坐标刻模。先放大六倍量横截面，最后才投向真实杯面。
    scale = 6
    die = np.zeros((57*scale,55*scale),'f')
    def press(points,height):
        t = np.arange(len(points))
        spine = CubicSpline(t,points)(np.linspace(0,t[-1],len(points)*10))
        for cx,cy,rad in spine:
            cx,cy,r = (cx-174)*scale,(cy-139)*scale,max(1.,rad*scale)
            x0,y0 = max(0,int(cx-r)),max(0,int(cy-r))
            x1,y1 = min(int(cx+r)+1,die.shape[1]),min(int(cy+r)+1,die.shape[0])
            xx,yy = np.ogrid[y0:y1,x0:x1]
            dist = ((xx-cy)**2+(yy-cx)**2)/(r*r)
            stamp = np.maximum(0.,1.-dist)**.69*height
            face = die[y0:y1,x0:x1]
            np.maximum(face,stamp,out=face)
    press([(202,151,.52),(201.2,155,1.5),(201.8,162,1.91),(200.8,168,2.12),
           (198.6,175,1.82),(196,181,1.27),(194,185,.43)],4.12)
    press([(199,167,.43),(197.8,163,1.55),(197,159,1.89),(198,157,.44)],3.62)
    press([(199,169,.49),(195.4,166.9,1.51),(191,165,2.05),(188,164,.43)],4.15)
    press([(197.3,171,.56),(192,171.4,1.68),(186.8,169.8,2.1),(185.4,167.7,.38)],4.16)
    press([(199,173,.52),(195,173.9,1.62),(192,176,1.91),(191.4,177,.45)],2.75)
    press([(202.8,166,.54),(206.4,161.3,2.31),(209.9,159,2.14),(211.1,158.4,.38)],4.22)
    press([(204,168,.57),(210.1,165.5,2.05),(213,166,1.87),(215,167,.52)],3.73)
    press([(204,171,.38),(210,170.7,1.6),(216.4,169.4,2.03),(218.3,167,.43)],4.08)
    press([(204,173,.5),(208.4,174.8,1.95),(212,174,1.65),(214,173.2,.59)],3.4)
    press([(203,172,.51),(204.9,177,2.),(206.6,183.8,2.2),(210,189,2.),(211,191,.56)],3.8)
    press([(212,187,.62),(215,181,1.85),(219,176,2.67),(220.6,175,.4)],4.5)
    press([(179,185,.45),(184.9,184.5,1.57),(185.7,181.3,1.7),(184.3,179.7,.4)],3.16)
    return read(gaussian_filter(die,2.05),(x-174)*scale,(y-139)*scale)


def apron():
    # 圆周展开坐标。底托、涡卷、圆章和下缘用同一张曲面，共用位置和法线。
    # 采用一半的正背银托，左右沿中线对称。相邻卷草没有几何接缝。
    w, rows = 400, 290
    a,h = np.meshgrid(np.linspace(0,np.pi/2,w),np.linspace(628,356,rows))
    r = belly(h)
    blaze, relief = applique('bracket','front-2',a,h,r+6)
    med, cast = applique('seal','back-2',a,h,r+5)
    # 胸章的边光从侧面和斜俯的同一条卷边量，正面样本避开黑手套。
    sx,sy = project('side',-a,h,r+5)
    qx,qy = project('quarter',a,h,r+5)
    sideLight = read(luma(side),sx,sy)/255.
    topLight = read(luma(quarter),qx,qy)/255.
    # 拍侧面时手套在卷草下面。只在手套上方的银面取样。
    sideFactor = smoothstep(.906,1.038,a)*smoothstep(480,519,h)
    photo = smoothstep(.23,.42,a)*(1-smoothstep(.728,.844,a))*smoothstep(.04,.32,relief)
    photo *= smoothstep(.29,.59,a)+smoothstep(515,546,h)*(1-smoothstep(.29,.59,a))
    medal = smoothstep(.933,1.016,a)*smoothstep(.06,.37,cast)
    med = med+(sideLight-med)*sideFactor*.68
    high = sideFactor*smoothstep(534,557,h)
    med += (topLight-med)*.31*high
    # 取不同照明下依然可见的纹路，抵消亮斑对表面高度的影响。
    height = gaussian_filter(photo*4.1+medal*4.7,(3.4,4.2))
    ink = photo*blaze+medal*med
    coverage = np.maximum(photo, medal)

    def ridge(points, width, amount, weight=1.):
        points = np.array(points,dtype=float)
        t = np.arange(len(points))
        theta,y = CubicSpline(t,points)(np.linspace(0,t[-1],120)).T
        loc = np.zeros_like(a,dtype=bool)
        u,v = (theta*2/np.pi*(w-1)).round().astype(int),((628-y)*(rows-1)/272).round().astype(int)
        valid = (u>=0)&(u<w)&(v>=0)&(v<rows)
        loc[v[valid],u[valid]] = True
        # 以杯面真实弧长计算刀口半径。靠近杯底时弧长收窄。
        d = distance_transform_edt(~loc,sampling=(1.23,.67))
        bump = gaussian_filter(np.exp(-.5*(d/width)**2),.71)
        height[:] += amount*bump*weight

    # 摹自 front-2 中的两道回卷、补充侧图 2 靠近拇指的下沿。把纹路延续到包底。
    ridge([(.20,588),(.295,578),(.42,557),(.49,536),(.57,521),(.675,521)],2.7,3.5)
    ridge([(.27,562),(.344,563),(.434,545),(.491,531),(.59,522)],1.35,2.6)
    ridge([(.606,536),(.587,542),(.621,545),(.65,538),(.642,532),(.605,527),
           (.551,535),(.565,548),(.631,552),(.675,545),(.685,536),(.654,522),
           (.626,517),(.637,510),(.673,509)],1.9,3.8)
    ridge([(.668,517),(.707,517),(.70,509),(.657,503),(.657,498),(.695,496),
           (.723,502),(.707,507)],1.68,3.6)
    ridge([(.667,503),(.734,499),(.794,489),(.814,478),(.861,474),(.94,481),
           (.984,493),(1.028,503),(1.093,506)],2.06,4.5)
    ridge([(.96,482),(1.07,470),(1.19,460),(1.35,454),(1.50,450),(1.571,449)],2.1,3.3)
    ridge([(.988,508),(1.038,502),(1.071,505),(1.056,510),(1.014,510),
           (.995,518),(1.028,523),(1.109,530),(1.098,538),(1.068,539)],1.75,2.8)
    ridge([(0,578),(.116,578),(.22,570),(.31,558),(.373,538),(.405,519),
           (.484,503)],1.76,2.8)
    # 正面手套右边仍可见的哑光银面，连贯延伸到两串珠之间，沿用实物的明暗。
    xx,yy = project('front-2',a,h,r+3)
    edge_x = np.interp(yy,[421,454,480,504,520,544,553],[311,320,316,311,309,303,300])
    span = np.maximum(3,np.interp(yy,[421,450,478,501,529,550],[311,335,349,353,337,325])-edge_x)
    col = edge_x+np.mod(.79*np.abs(xx-edge_x)+1.7,span)
    shade = read(luma(second),col,np.clip(yy,445,551))/255.
    metal = gaussian_filter(shade,(.73,1.19))
    # 凿口的根阴与亮边。外表面在杯底渐渐回到同一条车削母线。
    rear_rim = 2.7*np.exp(-((edge(np.pi-a)-h-2.7)/2.5)**2)
    front_rim = 2.7*np.exp(-((edge(a)-h-2.7)/2.5)**2)
    height += front_rim
    height *= smoothstep(406,440,h)
    height = gaussian_filter(height,(.66,.96))
    gradY,gradX = np.gradient(height,1.1,.65)
    cavity = gaussian_filter(height,3.3)-height
    frontSilver = np.clip((.182+.038*height-.11*cavity-.051*gradY+.045*gradX),.037,.71)
    area = (1-smoothstep(.32,.535,a))*smoothstep(433,464,h)
    # 后侧没有珠子的压影。只沿用银面的氧化斑，不把照片边界拖成多道镜像折线。
    shade_fade = 1.-smoothstep(523,542,h)
    fine = np.clip(metal-gaussian_filter(metal,1.93),-.048,.048)
    # 珠下的银面保留 front-2 的氧化斑，避开指尖和影子。不把小片硬铺在整个托上。
    x0 = np.sin(5.4*a+.024*h)*10.6+.6*np.sin(.219*h)*np.cos(15.*a)
    y0 = np.cos(13.7*a-.045*h)*9.7
    grain = read(luma(second),323+x0,491+y0)/255.
    patina = smoothstep(452,497,h)*(1-smoothstep(540,577,h))*area
    frontSilver += area*(fine*.85*shade_fade-.01)+patina*(.076+.45*(grain-.17))
    frontSilver += area*(1-smoothstep(.06,.25,a))*.018
    glow = ink+(ink-gaussian_filter(ink,1.42))*.39
    coverage = gaussian_filter(coverage,(1.05,1.5))
    value = frontSilver*(1-coverage*.87)+np.clip(glow,0,1)*coverage*.87
    # 确定侧章上的起伏后，统一写入整张银胎的高度。
    # front-2 右缘能看清侧章末端、涡卷肩及收箍的形态。投回背章看不到的朝前小面。
    x,y = project('front-2',a,h,r+6)
    loose = stencil(second,[
        (373,525),(391,502),(400,471),(407,465),(415,462),(414,455),(416,446),
        (420,440),(427,435),(431,411),(435,407),(449,408),(451,415),(446,439),
        (440,455),(429,478),(421,490),(410,508),(395,522),(364,543)])
    more = read(luma(second),x,y)/255.
    mask = gaussian_filter(read(loose.astype(float),x,y),1.4)
    # 正面相机在侧章最外端只能看见很薄的一条边。在接近切线之前交给侧拍。
    mask *= smoothstep(.865,.951,a)*(1-smoothstep(1.,1.136,a))*.76
    value += mask*(more-value)
    # 侧拍可辨的卷头、侧章和高亮包边。用斜上方原照的刃口代替相切的横纹。
    exposed = smoothstep(.893,1.046,a)*smoothstep(484,523,h)
    edge_distance = edge(a)-h
    high = sideLight+(sideLight-gaussian_filter(sideLight,1.37))*.32
    value += (high-value)*.56*exposed
    bevel = (1-smoothstep(2.15,8.,edge_distance))*exposed
    value += (topLight-value)*.54*bevel
    # 用 back-2 完整的侧章跨过侧面中线，避免双重中心。
    far = np.pi-a[:,::-1]
    sample, detail = applique('seal','back-2',far,h,r+5)
    fade = (1-smoothstep(1.79,2.09,far))*smoothstep(.08,.42,detail)
    opposite = value[:,::-1]
    side_x,side_y = project('side',-far,h,r+5)
    otherSide = read(luma(side),side_x,side_y)/255.
    span = smoothstep(505,540,h)*(1-smoothstep(1.842,1.966,far))
    sample += (otherSide-sample)*span*.75
    # 圆章顶的两半来自同一片银的连续表面，正、反两张采样在中线平滑交接。
    fade *= smoothstep(np.pi/2,1.626,far)
    opposite = opposite+(sample+.35*(sample-gaussian_filter(sample,1.4))-opposite)*fade*.96
    # 侧拍下半部有手套的投影，借另一机位上同一枚侧章恢复低频亮度。
    full = np.hstack([value,opposite])
    cast_y,cast_x = np.hstack([h,h]),np.hstack([a,far])
    label,valid = applique('seal','back-2',cast_x,cast_y,belly(cast_y)+5)
    reg = smoothstep(.939,1.15,cast_x)*(1-smoothstep(1.85,2.,cast_x))*valid
    broad = gaussian_filter(label,3.2)-gaussian_filter(full,3.2)
    full += np.clip(broad,-.04,.145)*reg*.69
    # 镜头越过侧面中线时，顶上两个不对称的卷头和叶片仍为同一幅浮雕。
    main = smoothstep(1.16,1.31,cast_x)*(1.-smoothstep(1.88,2.024,cast_x))
    main *= smoothstep(432,466,cast_y)*smoothstep(.05,.48,valid)
    px,py = project('back-2',cast_x,cast_y,belly(cast_y)+5.3)
    petals = pressed_leaves(px,py)*main
    # 顺着同一张实拍里的银底、凹槽和叶边取色，避免两张不同方向的高光叠成重影。
    silver = label+.49*(label-gaussian_filter(label,2.03))
    # 将压纹高光留在脊面上，反面是同一截面自然形成的窄阴影。
    rim = gaussian_filter(petals,3.2)-petals
    dy,dx = np.gradient(petals,1.06,.696)
    keystone = np.exp(-1.64*((dx-.22)**2+(dy-.48)**2))
    pick = smoothstep(.02,.33,gaussian_filter(petals,2.36))
    relief = .164+.043*petals-.124*rim+.066*dy-.08*dx
    relief += .26*keystone*smoothstep(.9,2.1,petals)
    # 逆光下仍能看见的压痕很浅，不能像贴上去的独立花签。
    silver = .84*silver+.038+(.333*relief-.337*silver-.019)*pick
    full += (np.clip(silver,.029,.96)-full)*main
    rear_height = height + gaussian_filter(rear_rim-front_rim,(.66,.96))
    # 背部的拱顶比正面高。去掉从正面镜过去的横棱，只保留原有银面的氧化细斑。
    arch = (1-smoothstep(.19,.44,a))*smoothstep(494,543,h)
    rear_height += arch*(gaussian_filter(rear_rim,(.66,.96))-rear_height)
    rear_silver = .186+.53*(grain-.15)+.042*rear_rim+.66*fine
    full[:,w:] += (arch*(rear_silver-full[:,w:][:,::-1]))[:,::-1]
    stock = np.hstack([height,rear_height[:,::-1]])
    # 原片正面露出的是卷边的最外沿。银胎的厚度不能再多算一层侧章。
    flank = smoothstep(1.14,1.35,cast_x)*(1.-smoothstep(1.71,1.97,cast_x))
    stock *= 1.-flank*smoothstep(435,474,cast_y)*.51
    full,mesh['armature'],mesh['buff'] = chasing(cast_x,cast_y,belly,full,stock+.52*petals)
    section('apron',255*full)



def cuvette():
    # 俯视两张的液面反射。对每个液面点，从相机向它反投，判断射线是否穿过杯口。
    # 截掉口沿、指套和杯外部分。采的两组红、绿强度是动态水面的照明环境。
    level = photo_line
    span = np.interp(level,wall[1::2,1],wall[1::2,0])-6.60
    z,x = np.mgrid[-1:1:288j,-1:1:288j]*span
    angle = np.arctan2(x,z)
    rad = np.hypot(x,z)
    channels = []
    for view,photo in [('top',top),('top-2',other)]:
        _,_,_,D,pitch,_,_ = views[view]
        a = (890-level)/(445+D*np.sin(pitch)-level)
        opening = np.hypot(x*(1-a),z*(1-a)+a*D*np.cos(pitch))
        through = 1-smoothstep(118,124,opening)
        px,py = project(view,angle,level,rad,True)
        for i,floor in [(0,9),(1,1.8)]:
            # 接到内壁的液面在实拍中还有红色反光。保留弯月面这段，避免断成一道黑边。
            light = read(photo[...,i],px-.5,py-.5)
            detail = light-gaussian_filter(light,.94)
            light += np.clip(detail,-41.,41.)*.42
            channels.append(gaussian_filter(light*through+floor*(1-through),.36))
    section('window',*channels)
    # 从同一组照片反投杯内壁。a 为相对相机的圆周角，取壁上反光，不混入酒面。
    h = np.linspace(886,photo_line+1,108)[:,None]
    q = np.linspace(-1,1,200)[None,:]
    channels = []
    for view,photo in [('top',top),('top-2',other)]:
        r = radius(h)-6.4
        a = np.pi-np.arcsin(q)
        px,py = project(view,a,h,r,True)
        _,_,_,D,pitch,_,_ = views[view]
        t = (890-h)/(445+D*np.sin(pitch)-h)
        visible = np.hypot(r*q*(1-t),r*np.cos(a)*(1-t)+t*D*np.cos(pitch))
        scale = 1-smoothstep(120,124,visible)
        for i,floor in [(0,37),(1,12)]:
            light = read(photo[...,i],px-.5,py-.5)
            channels.append(gaussian_filter(light*scale+floor*(1-scale),.52))
    section('inner',*channels)
    # 两个较低的角度能看见内沿由暗红逐渐变成暖琥珀色。只采穿过口沿的射线。
    channels = []
    for view,photo in [('side',side),('quarter',quarter)]:
        px,py = project(view,a,h,r,True)
        _,_,_,D,pitch,_,_ = views[view]
        t = (890-h)/(445+D*np.sin(pitch)-h)
        dist = np.hypot(r*q*(1-t),r*np.cos(a)*(1-t)+t*D*np.cos(pitch))
        margin,near = distance_transform_edt(dist>114,return_indices=True)
        for i in [0,1]:
            im = read(photo[...,i],px,py)[tuple(near)]
            im += (gaussian_filter(im,(2.6,3.6))-im)*smoothstep(0.,7.,margin)
            channels.append(gaussian_filter(im,.68)[::2,::2])
    section('low',*channels)


def wine_glow():
    # 平视时玻璃后方可见酒面的另一侧。把酒面四周的透射亮度按液面的真实坐标取回。
    z,x = np.mgrid[-1:1:176j,-1:1:176j]*180
    r,a = np.hypot(x,z),np.arctan2(x,z)
    bands = []
    for key,img in [('front',front),('side',side),('quarter',quarter),('back-2',back)]:
        u,v = project(key,a,photo_line,r,True)
        red,green,blue = [read(img[:,:,i],u,v) for i in range(3)]
        mask = ((red-blue)<red*.20)|(green>110)|(r>180)
        if key=='front':
            mask |= (u>215)&(u<449)
        elif key=='side':
            mask |= (u>305)
        elif key=='quarter':
            mask |= (u<190)
        else:
            mask |= (u<141)
        # 金属挡住的区域只延续同一深度的酒液亮度。
        enough = (~mask).sum(axis=1)>3
        for j in np.flatnonzero(enough):
            ok = np.where(~mask[j])[0]
            red[j] = np.interp(np.arange(len(x)),ok,red[j,ok])
        # 最远一段可能全部被正中银花遮住。由相邻有样本的行延续，避免一道横线。
        nearest, = distance_transform_edt(~enough,return_distances=False,return_indices=True)
        red = red[nearest]
        soft = gaussian_filter(red,(4.,6.))
        red += (soft-red)*smoothstep(.0,5.,distance_transform_edt(mask))
        bands.append(gaussian_filter(np.clip(red,3,238),1.03))
    section('claret',*bands)


def plinth():
    # 盘面用平面坐标直接展开。先在每张俯拍中挑出干净的银面，沿圆周错开采样。
    # 手套裁边、柄的影子和靠近桌布的圆边全部避开。交接处只混合氧化细纹。
    z,x = np.mgrid[-1:1:352j,-1:1:352j]*157
    d = np.hypot(x,z)
    a = np.arctan2(x,z)
    h = np.interp(d,shaft[::-1,1],shaft[::-1,0])
    total = np.zeros_like(d)
    power = np.zeros_like(d)
    residual = np.zeros_like(d)
    for key,photo in [('top',top),('top-2',other)]:
        level = luma(photo)
        fine = level-gaussian_filter(level,3.44)
        for turn in np.arange(6)*np.pi/3:
            u,v = project(key,a+turn,h,d)
            if key=='top':
                k = (1-smoothstep(278,305,u))*smoothstep(734,754,v)
                k += (1-smoothstep(127,158,u))*smoothstep(658,710,v)*(1-smoothstep(732,752,v))
            else:
                k = (1-smoothstep(357,381,u))*smoothstep(764,786,v)
                k += smoothstep(503,522,u)*smoothstep(617,654,v)
            k *= 1-smoothstep(143,150,d)
            total += k
            power += k*k
            residual += k*read(fine,u,v)
    # 只用可见实银的颗粒补足无视角覆盖的窄圈，不在圆形中心使用极坐标纹理。
    tile = luma(top)[757:814,155:271]
    grain = tile-gaussian_filter(tile,3.8)
    zz,xx = np.indices(d.shape)
    dust = map_coordinates(grain,(zz+.128*xx,xx-.128*zz),order=1,mode='reflect')
    value = residual/np.sqrt(np.maximum(.01,power))
    amount = smoothstep(.13,.64,total)
    intensity = np.interp(d,[0,35,57,85,132,157],[68,61,47,38,28,21])
    section('plinth', np.clip(intensity+.91*(amount*value+(1-amount)*dust),5,132))



def profile():
    # 纹理和网格复用同一条母线，防止银箍穿进玻璃。数据字节在文件开头。
    field = np.arange(303,619,2)
    pedestal = np.arange(12,304)
    margin = edge(np.linspace(0,np.pi,385))
    return dict(parts=samples, profile=wall.round(3).tolist(),
                stem=foot_radius(pedestal).round(3).tolist(),
                flank=belly(field).round(3).tolist(),
                border=margin.round(3).tolist())


def compress(data, offset, parts, meshes):
    # 在最终交付的整数布局上按通道差分。保留第一个值，后续相减按原位宽回绕。
    # 银面采样、Blender 和原图投影都已完成，不对中间建模数据做任何变换。
    def delta(count, channels=1, dtype='u1'):
        nonlocal offset
        a = np.frombuffer(data,dtype,count*channels,offset).reshape(count,channels)
        a[1:] -= a[:-1]
        offset += a.nbytes

    for part in parts.values():
        delta(part['w']*part['h'],part['channels'])
    offset = (offset+3)&~3
    for mesh in meshes.values():
        n = mesh['n']
        delta(n,3,'<i2')  # 位置
        delta(n,2,'<u2')  # UV
        delta(n,3,'i1')   # 法线
        delta(n)          # 银面
        delta(mesh['i'],1,'<u2')
    for mesh in meshes.values():
        if mesh.get('relief'):
            delta(mesh['n'],mesh['relief'])
    assert offset == len(data)
    return gzip.compress(data,compresslevel=9,mtime=0)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--blend',type=Path)
    args = parser.parse_args()
    glass_scan()
    stem()
    foot()
    apron()
    plinth()
    cuvette()
    wine_glow()
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        data = profile()
        data['wine'] = pour(data['profile'],.5)
        data['cameras'] = {name: [*Image.open(folder / f'goblet-{name}.jpg').size,*pose]
                           for name,pose in views.items()}
        (tmp/'source.json').write_text(json.dumps(data))
        np.savez(tmp/'source.npz', **mesh, **{name: fields[name][0][:,:,0] for name in samples})
        build = ['blender','--background','--factory-startup','--python-exit-code','1',
                 '--python',str(folder/'goblet_mesh.py'),'--',str(tmp)]
        if args.blend:
            build += [str(args.blend.resolve())]
        subprocess.run(build, check=True)
        layout = json.loads((tmp/'geometry.json').read_text())
        records = capture(views,source,tmp/'mesh.bin',layout,dest.with_name('goblet-silver.webp'))
        head = json.dumps(dict(parts=samples,meshes=layout,profile=data['profile'],captures=records,
                               line=data['wine']['line']),
                          separators=(',',':')).encode()
        raw = b''.join(chunks)
        padding = bytes(-(len(head)+len(raw))%4)
        payload = bytearray(struct.pack('<I',len(head))+head+raw+padding+(tmp/'mesh.bin').read_bytes())
        dest.write_bytes(compress(payload,4+len(head),samples,layout))
    print(dest.name, dest.stat().st_size,'bytes',list(samples))


if __name__ == '__main__':
    main()
