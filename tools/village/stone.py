"""卧室圆桌的石芯，照 table-candle.jpg：浅桃色的旧大理石，成片的橄榄褐石花边缘是撕开的，中间穿着细细的浅色纹。
R 底色深浅，G 石花，B 磨旧的程度。四边连得上。表面是磨平的，这里不出高低。"""
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter


def smooth(a, b, x):
    t = np.clip((x-a)/(b-a), 0, 1)
    return t*t*(3-2*t)


def stone(out, n=1536, seed=41):
    rng = np.random.default_rng(seed)
    z, x = (np.mgrid[:n,:n].astype(np.float32)+.5)/n
    def field(c, a=1., u=x, v=z):  # c 一边几格，a 横向拉长多少
        cells = rng.standard_normal((c, max(1,round(c/a))), dtype=np.float32)
        return map_coordinates(cells, [v*cells.shape[0], u*cells.shape[1]], order=3, mode='grid-wrap')
    def cloud(c, a=1., octaves=5, rough=.55, **at):
        s = sum(field(c*2**i, a, **at)*rough**i for i in range(octaves))
        return s/s.std()
    # 石头受过挤压，纹路先横着淌，再被小一号的乱流扯碎。
    flow = dict(u=x+.030*cloud(4,octaves=3)+.0055*cloud(13,octaves=2), v=z+.018*cloud(5,octaves=3)+.0040*cloud(17,octaves=2))
    bed = .50*cloud(3,1.6,6,**flow) + .30*cloud(18,1.5,5,.75,**flow) + .22*cloud(90,1.2,4,.8)
    # 石花：大致在哪几片由低频定，轮廓由高频撕开。里面深浅不匀，外面散着几粒碎的。
    where = cloud(5,1.4,2,**flow)
    torn = cloud(19,1.5,6,.76,**flow)
    shape = .70*torn + .66*where
    body = smooth(1.22,1.48,shape)
    halo = smooth(.35,1.10,shape)*.22
    inside = np.clip(.62+.26*cloud(44,1.3,5,.8,**flow), .12, 1)
    chips = smooth(2.05,2.25,cloud(48,1.4,5,.74,**flow)+.35*where)*.6
    flower = np.clip(np.maximum(body*inside, chips)+halo, 0, 1)
    # 细纹是一条条穿过去的，不绕圈，绕了圈就像坑。走向各不相同，被乱流推弯，时断时续。
    pale = np.zeros_like(x); dark = np.zeros_like(x)
    for down,over,bend,w in ((3,1,.060,.00085),(4,-1,.045,.00070),(5,2,.034,.00060),(2,-3,.050,.00075)):
        wander = bend*cloud(3,1.5,4,.42)+bend*.16*cloud(21,1.3,4,.6)
        phase = down*(z+wander)+over*x+rng.random()
        d = (phase-np.round(phase))/np.hypot(down,over)
        width = w*np.clip(1+.55*cloud(9),.35,2.2)
        gate = smooth(.25,1.35,cloud(7,1.6,4,.65))
        pale += gate*(.80*np.exp(-(d/width)**2)+.30*np.exp(-np.abs(d)/(width*7)))
        dark += gate*np.exp(-((d-2.1*width)/width)**2)
    dust = .6*field(300)+.4*field(620)
    tone = .5 + .115*bed + .24*np.clip(pale,0,1.2) - .10*dark + .022*dust
    # 擦痕和哑掉的地方只改光泽，整片都是旧石头的柔光，不会有一块亮得像镜子。
    scratch = np.zeros_like(x)
    for _ in range(n//3):
        cx, cz = rng.integers(0,n,2); length = rng.uniform(12,110); angle = rng.uniform(-1.5,1.5)
        a = np.arange(-length,length)
        cols = np.rint(cx+np.cos(angle)*a).astype(int)%n
        rows = np.rint(cz+np.sin(angle)*a+a*a*rng.uniform(-.0006,.0006)).astype(int)%n
        scratch[rows,cols] = (1-(a/length)**2)*rng.uniform(.25,1)
    wear = .55 + .10*cloud(6,1.3,4) - .16*flower + .05*dust + .40*gaussian_filter(scratch,.7)
    packed = np.stack([tone,flower,wear],axis=-1)
    Image.fromarray(np.uint8(np.clip(packed,0,1)*255+.5)).save(out/'stone.webp',quality=86,method=6,use_sharp_yuv=True)
