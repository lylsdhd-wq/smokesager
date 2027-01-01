"""卧室米色大理石的透色层。表面是磨光的平面，倒影和高光单独在渲染时计算。"""
import numpy as np
from PIL import Image
from pathlib import Path
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates


def candle():
    # 按 table-candle.jpg 的内沿反投影。保留成片石花和磨蚀，剔除烛台、金边和投影。
    shot = Path(__file__).with_name('table-candle.jpg')
    light = np.asarray(Image.open(shot).convert('L'), np.float32)
    assert light.shape == (1206,2120)
    z,x = np.mgrid[-.86:.86:576j,-.86:.86:576j]
    u = 970.5 + (240*x-5*z)/(1-.185*z)
    v = 830.5 + (102*(z-.185)-4.8*x)/(1-.185*z)
    boundary = np.interp(u,[890,903,925,952,1010,1060,1120,1159],
                           [752,825,834,846,832,820,805,748])
    clean = (x*x+z*z < .927**2) & (v>boundary)
    # 不让前方两粒圆形污点被复制到多个位置。
    for a,b in [(968,871),(774,882)]:
        clean &= (u-a)**2+(v-b)**2>11**2
    lum = np.log(map_coordinates(light,[v,u]).clip(1))
    cols = np.stack([np.ones_like(x),x,z,x*x,z*z,x*z],axis=-1)
    used = clean.copy()
    for _ in range(4):
        residual = lum-cols@np.linalg.lstsq(cols[used],lum[used],rcond=None)[0]
        used = clean & (abs(residual)<.1)
    # 烛台挡住的地方从旁边两处裸露的石面接起来。亮暗取颜色，不能直接当高度。
    clean[[0,-1],:] = clean[:,[0,-1]] = False
    dist = distance_transform_edt(clean)
    total = np.zeros_like(x)
    ratio = np.zeros_like(x)
    for dx,dz,angle in ((.49,.31,-.41),(-.56,.26,.75),(-.29,.60,1.52),(.38,.59,.26),(-.48,-.06,-.87)):
        c,s = np.cos(angle),np.sin(angle)
        coords = [((c*z+s*x+dz)/1.72+.5)*575,((c*x-s*z+dx)/1.72+.5)*575]
        k = np.minimum(1,map_coordinates(dist,coords,order=1)/28)**2
        total += k*map_coordinates(residual,coords)
        ratio += k
    weight = np.minimum(1,dist/24)
    layer = residual*weight + total/np.maximum(.001,ratio)*(1-weight)
    return np.tanh(layer/.128).astype(np.float32)


def stone(out,n=1536):
    # 长脉给石质感，烛台下面的原片给旧石花，细小磨痕只改变局部光泽。
    z,x = (np.mgrid[:n,:n].astype(np.float32)+.5)/n-.5
    rng = np.random.default_rng(1689)
    def field(long,short):
        a = rng.standard_normal((short,long),dtype=np.float32)
        return map_coordinates(a,[(z-.29*x)*short,x*long],mode='grid-wrap')
    def band(d,w):
        return np.exp(-np.square(d/w))
    # 半透明的层理、细芯和渐隐的分叉。
    large = field(4,6)
    mid = field(11,20)
    fine = field(27,71)
    dust = field(138,310)
    slip = .018*large + .009*mid + .0046*fine + .0021*field(64,150) + .00087*dust + .00053*field(310,630)
    w = 1.04+.66*np.tanh(.56*field(6,17)+.56*fine+.29*dust)
    split = .028*field(6,9)+.009*mid+.0037*field(41,59)
    # 矿脉有的透出石英白，有的呈暖灰。走势各不相同，浅色和烟褐色都随晶体宽窄断续。
    a = z - .295*x - .293 + slip + .020*large
    b = z - .478*x - .018 + slip - .038*field(4,5)
    c = z + .29*x + .19 + slip*.69 - .087*large
    d = z - .61*x + .29 + .96*slip + .011*mid
    def seam(d):
        strength = np.clip(.72+.27*field(5,9)+.15*mid+.095*fine+.043*dust,.06,1)
        return strength*(.44*band(d,.028*w)+.57*band(d,.0058*w)
            + .70*band(d,.0018*w) + .47*band(d+split,.00095*w) + .34*band(d-.55*split,.0012))
    ivory = .78*seam(a) + .48*seam(b-.024*w) + .52*seam(c+split) + .32*seam(d)
    smoke = .78*seam(b) + .45*seam(c) + .28*seam(a+.041+.28*split) + .43*seam(d-.021)
    bed = .054*large + .032*mid + .014*fine + .003*dust
    tilted = np.stack(((z-.42*x+slip*.68)*420,x*380))
    # 不同深度的晶体相互掩映，层次从较宽的半透明色带逐渐过渡到发丝般细的脉。
    for size,weight in ((7,.07),(16,.047),(35,.032),(76,.019),(152,.009)):
        grain = rng.standard_normal((size*2,size),dtype=np.float32)
        sheet = map_coordinates(grain,tilted*size/350,mode='grid-wrap')
        bed += weight*np.tanh(sheet*1.6+mid*.28)
    bed += .041*np.tanh(1.36*field(8,36) + 78*slip)
    # 近处石花在旧乳白底下透出。小尺度轮廓柔化，避免将照片的压缩杂点重复放大。
    source = candle()
    def sample(a,dx=0,dz=0):
        return map_coordinates(a,[(z+.5+dz)*575,(x+.5+dx)*575],mode='reflect')
    plate = sample(gaussian_filter(source,2.45))
    fleck = sample(source-gaussian_filter(source,4.7))
    # 细小的钙质斑、风化的哑光区和交错擦痕。它们不凿进表面，也不直接扭曲物件倒影。
    fine2 = field(213,224)
    fine3 = field(472,592)
    salt = .52*fine + .36*dust + .24*fine2 + .21*fine3
    patch = .5+.48*np.tanh(-plate*1.83 + .51*mid + .39*field(16,18) + salt*.94)
    scratch = np.zeros_like(plate)
    for _ in range(n//2):
        cx,cz = rng.integers(0,n,2)
        length = rng.uniform(9,105)
        angle = rng.uniform(-1.5,1.5)
        a = np.arange(-length,length)
        cols = np.rint(cx+np.cos(angle)*a).astype(int)%n
        rows = np.rint(cz+np.sin(angle)*a+a*a*rng.uniform(-.00059,.00059)).astype(int)%n
        scratch[rows,cols] = (1-(a/length)**2)*rng.uniform(.25,1)
    scuff = gaussian_filter(scratch,.74)
    frost = np.maximum(salt-.28,0)*patch
    wear = np.clip(.12+.68*patch+.08*fine2+.055*fine3+.65*scuff,0,1)
    density = bed + .477*ivory - .50*smoke
    density += .249*plate + .151*fleck + .029*salt + .012*fine2 + .009*fine3 + .054*frost + .079*scuff
    # RG 透色和包浆，B 旧石面的失光程度。反照率、色温和灯影由场景计算。
    tex = .5+density*.65
    packed = np.stack([tex,tex-.115*plate,wear],axis=-1)
    Image.fromarray(np.uint8(np.clip(packed,0,1)*255+.5)).save(out/'stone.webp',quality=84,method=5)
