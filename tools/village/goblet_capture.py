"""雕像银器各角度的反射采样。用导出后的网格作深度测试，图片只取银器表面。"""
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter


# 仓库原片的手套轮廓。背侧的高光属于银件，手的投影与遮挡不烘到模型上。
gloves = {
    'front': [
        (0,379),(109,383),(145,413),(161,427),(168,423),(173,399),(180,382),(185,375),
        (198,370),(213,368),(226,369),(236,373),(244,382),(247,395),(248,445),(258,448),
        (272,460),(284,448),(295,425),(305,417),(321,417),(338,416),(355,415),(368,417),
        (380,426),(384,439),
        (379,466),(374,503),(427,516),(536,611),(435,682),(346,616),(334,598),(326,600),
        (302,614),(281,618),(0,747),
    ],
    'front-2': [
        (0,413),(70,445),(87,486),(96,455),(113,433),(127,426),(153,425),(165,432),
        (170,448),(170,472),(168,503),(192,511),(218,497),(234,481),(271,479),(289,482),(302,493),
        (306,501),(303,526),(289,572),(370,590),(463,704),(347,761),(263,676),(243,663),
        (233,665),(218,675),(176,686),(0,720),
    ],
    'side': [
        (0,253),(128,263),(159,261),(156,314),(162,333),(179,346),(198,363),(213,379),
        (219,392),(235,393),(248,391),(268,386),(278,369),(295,351),(313,343),(327,340),(340,343),(353,333),
        (357,353),(360,364),(375,356),(392,349),(406,339),(507,397),(481,489),(314,470),(300,461),
        (278,464),(273,471),(0,531),
    ],
    'quarter': [
        (0,192),(62,286),(76,296),(87,320),(113,342),(170,365),(187,370),(204,375),
        (241,367),(271,350),(302,326),(326,299),(374,272),(382,282),(380,372),(288,405),
        (244,425),(211,466),(194,491),(189,501),(168,518),(0,560),
    ],
    'back-2': [
        (0,127),(80,134),(95,150),(115,169),(142,186),(170,203),(201,203),(228,197),
        (240,183),(235,160),(243,145),(252,135),(280,116),(320,137),(318,315),(231,276),
        (181,248),(152,241),(0,261),
    ],
    'back': [
        (0,109),(80,132),(86,150),(94,171),(121,194),(147,208),(175,212),(194,209),
        (206,201),(201,182),(207,169),(239,161),(310,219),(275,288),(169,236),(132,233),
        (0,235),
    ],
    'top': [
        (0,238),(37,301),(33,394),(51,447),(80,506),(124,561),(164,594),(185,623),
        (202,651),(222,657),(240,676),(257,668),(274,675),(303,662),(344,661),(389,641),
        (455,588),(468,620),(433,686),(400,843),(379,877),(357,893),(322,891),(297,876),
        (269,814),(276,735),(240,731),(217,718),(180,707),(148,685),(109,649),(0,655),
    ],
    'top-2': [
        (0,303),(97,355),(96,423),(110,489),(137,544),(156,565),(230,647),(287,671),
        (304,698),(331,698),(366,699),(406,687),(426,668),(451,647),(492,631),(511,768),
        (493,850),(471,880),(431,894),(394,886),(367,853),(338,779),(285,773),(233,719),
        (202,713),(0,694),
    ],
}

# 每块只保留银件。玻璃与酒面走单独的透射/反射，沿用 goblet.py 实测的色场。
# 各图中裁框的 x、y、宽、高和在图集中的左上角。
swatches = {
    'front':   (110,140,430,826,0,0),
    'front-2': (26,197,442,842,430,0),
    'side':    (138,144,304,554,872,0),
    'quarter': (47,124,304,520,1176,0),
    'back':    (61,73,166,311,1176,520),
    'back-2':  (71,40,200,358,1132,842),
    'top':     (18,293,556,600,0,842),
    'top-2':   (77,363,558,561,556,842)
}
atlas_size = 1480,1442


def projection(cam):
    # 以厘米为单位的物点 -> (u*w, v*w, 沿光轴的有符号深度, w)，u/v 仍为实拍像素。
    cx,cy,k,d,pitch,roll,yaw = cam
    c,s = np.cos(pitch),np.sin(pitch)
    x = np.array([np.cos(yaw),0,np.sin(yaw),0])
    z = np.array([-np.sin(yaw),0,np.cos(yaw),0])
    y = np.array([0,1,0,-445.])
    vertical = y*c-z*s
    depth = y*s+z*c
    scale = np.array([0.,0.,0.,1.])-depth/d
    px = cx*scale+k*(x*np.cos(roll)+vertical*np.sin(roll))
    py = cy*scale+k*(x*np.sin(roll)-vertical*np.cos(roll))
    return np.stack([px,py,depth,scale])


def mesh_data(bin_path,layout):
    with bin_path.open('rb') as f:
        for tag,spec in layout.items():
            n = spec['n']
            xyz = np.fromfile(f,'<i2',n*3).reshape(-1,3)/(2400*.013)
            f.seek(n*8,1)
            tri = np.fromfile(f,'<u2',spec['i']).reshape(-1,3)
            yield tag,np.column_stack([xyz,np.ones(n)]),tri


def raster(target,vertices,triangles):
    # 与 WebGL 一样剔除背面、采像素中心、透视插值。用分块限制生成时的峰值内存。
    width = target.shape[1]
    height = target.shape[0]
    for start in range(0,len(triangles),3072):
        faces = vertices[triangles[start:start+3072]]
        a,b,c = faces.transpose(1,0,2)
        u,v = b-a,c-a
        det = u[:,0]*v[:,1]-v[:,0]*u[:,1]
        low = np.maximum(0,np.ceil(faces[:,:,:2].min(1))).astype(int)
        high = np.minimum((width-1,height-1),np.floor(faces[:,:,:2].max(1))).astype(int)
        size = np.maximum(0,high-low+1)
        count = size[:,0]*size[:,1]*(det< -1.e-8)
        if not count.any():
            continue
        face = np.repeat(np.arange(len(count)),count)
        pixel = np.arange(len(face))-(np.cumsum(count)-count)[face]
        x = low[face,0]+pixel%size[face,0]
        y = low[face,1]+pixel//size[face,0]
        dx,dy = x-a[face,0],y-a[face,1]
        p = (dx*v[face,1]-dy*v[face,0])/det[face]
        q = (dy*u[face,0]-dx*u[face,1])/det[face]
        ok = (p>=-1.e-6)&(q>=-1.e-6)&(p+q<=1.000001)
        t = a[face,2:]+p[:,None]*u[face,2:]+q[:,None]*v[face,2:]
        np.maximum.at(target,(y[ok],x[ok]),t[ok,0]/t[ok,1])


def plate(photo,mesh,name,cam):
    left,top,w,h,x,y = swatches[name]
    matrix = projection(cam)
    metal,glass = np.full((2,h,w),-2048.,'f')
    for kind,verts,tri in mesh:
        v = verts@matrix.T
        v[:,:3] /= v[:,3,None]
        v[:,3] = 1/v[:,3]
        v[:,:2] -= (left+.5,top+.5)
        raster(glass if kind in ('outer','inner','wine') else metal,v,tri)
    image = photo[top:top+h,left:left+w].copy()
    # 拍摄时环境的漫反射保留在银中，只屏蔽明显的红玻璃与手指。
    hand = Image.new('1',(w,h))
    ImageDraw.Draw(hand).polygon([(i-left,j-top) for i,j in gloves[name]],1)
    visible = (metal>glass)&(metal> -700)
    red,green,blue = image.transpose(2,0,1)
    grace = distance_transform_edt(visible)
    ruby = (red-np.maximum(green,blue)>.237*red+9)&(green<152)
    visible &= ~ruby | (grace>5)
    clearance = distance_transform_edt(~np.array(hand,dtype=bool))
    visible &= clearance>2.45
    # 斜拍时，最外圈有时会把金色椅背和米色衣料当成银边。保留反光的明度，
    # 屏蔽整片过暖的背景。压暗的下沿仍然留在模型上。
    warm = (red-blue>23)&(blue<.68*red)&(red-green>10)
    visible &= ~warm | (grace>5.5)
    # 相邻像素外扩一点，避免双线性采样给细珠与卷边混入黑边。
    distance,near = distance_transform_edt(~visible,return_indices=True)
    rgb = image[tuple(near)]
    if name=='back':
        # 这张为窗边逆光。只借它补侧章细线，不把环境的蓝色雾光带进暖光场景。
        mid = rgb.mean(axis=2)
        mono = np.maximum(1,mid-41)*1.27
        rgb = mono[:,:,None]*np.array([1.01,1.,.935])
    # 预补移动端多级纹理过滤会损失的细节，禁止放大 JPEG 的色度噪声。
    lum = rgb@np.array([.28,.57,.15])
    sharp = np.clip(lum-gaussian_filter(lum,.78),-34,34)
    rgb += sharp[:,:,None]*.53
    # 指尖附近的银面逐渐交回雕刻的底材。偏移只往镜头方向，绝不会让被遮住
    # 的后层误用前层。0.021 的上限大于片元着色器的深度容差。
    feather = np.clip(9.8*cam[2],5.2,12.8)
    fade = np.clip((feather-clearance[tuple(near)])/(feather-2.6),0.,1.)
    z_bias = fade*.021
    tex = np.zeros((h,w,4),'f')
    tex[:,:,:3] = rgb
    tex[:,:,3] = 255*(.54+metal[tuple(near)]/1250+z_bias)
    tex[distance>1.51] = 0
    tex[:3] = tex[-3:] = tex[:,:3] = tex[:,-3:] = 0

    width,height = atlas_size
    lens = matrix.copy()
    lens[0] = (matrix[0]+(x-left)*matrix[3])/width
    lens[1] = (matrix[1]+(y-top)*matrix[3])/height
    lens[2] = matrix[2]/1250 + np.array([0.,0.,0.,.54])
    lens[:,:3] /= .013
    record = dict(direction=matrix[2,:3].round(7).tolist(),matrix=lens.ravel().round(9).tolist(),
                  bounds=[x/width,y/height,(x+w)/width,(y+h)/height])
    return np.uint8(np.clip(tex+.5,0,255)),record


def capture(views,source,mesh_file,layout,path):
    mesh = list(mesh_data(mesh_file,layout))
    atlas = np.zeros((*atlas_size[::-1],4),'u1')
    records = []
    for name,(_,_,w,h,x,y) in swatches.items():
        data,record = plate(source(name),mesh,name,views[name])
        records.append(record)
        atlas[y:y+h,x:x+w] = data
    Image.fromarray(atlas).save(path,quality=97,method=6)
    return records
