"""从已定稿的 box/ 生成移动端的贴图。运行 python3 tools/village/package.py。"""
from pathlib import Path
from PIL import Image
import numpy as np
from shutil import copyfile
import sys

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'assets' / 'village'
OUT.mkdir(exist_ok=True)
RESAMPLE = Image.Resampling.LANCZOS


def save(name, im, quality):
    im.save(OUT / (name+'.webp'), quality=quality, method=5)


def panel(name, size, scales, q):
    # 皮面三通道依次是高低、粗糙度、金属。
    def read(suffix=''):
        im = Image.open(HERE/'box'/(name+suffix+'.webp')).convert('L' if suffix else 'RGB')
        return im
    save(name, read().resize(size, RESAMPLE), q)
    if scales:
        dims = tuple(round(d*scales) for d in size)
        if name == 'flap':
            mask = read('-metal').resize(dims, RESAMPLE)
            data = Image.merge('RGB', (Image.new('L',dims,128),mask.point(lambda p:151-p*43/255),mask))
        else:
            data = Image.merge('RGB', tuple(read('-'+tag).resize(dims, RESAMPLE) for tag in ('height','rough','metal')))
        save(name+'-p', data, 68)


def paper():
    for face in ('front','back','lid-inside','side-open','side-hinge','end-tip','end-logo','flap'):
        w,h = Image.open(HERE/'box'/(face+'.webp')).size
        panel(face, (round(w*.8), round(h*.8)), .68 if face != 'flap' else .55, 89)
    for lang in ('jp','en'):
        panel('card-'+lang,(1971,911),0,92)
    # 细烟已按应用方向排好，三张图原样复制，保留字面和银纹的分辨率。
    for tag in ('c', 'f', 'h'):
        name = f'slim-{tag}.webp'
        copyfile(HERE/'ready'/name, OUT/name)


def backdrop(room):
    # 与其他主题共用 sky.py 的取景单位、圆光圈和高光压缩。只虚化大厅远景，保留原片给银器反射。
    import cv2
    sys.path.insert(0, str(HERE.parent))
    try:
        import sky
    finally:
        sys.path.pop(0)
    x, y, unit = sky.X, sky.Y, sky.U
    src = (np.asarray(room,dtype=np.float32)/255)**2.2
    # 大厅地面在桌面以下。上方延续拱顶的暗色，不把吊灯镜像到天花板。
    w,h = room.size
    k = w/34
    scene = cv2.remap(src, w*.5+x*k, h*.775-y*k, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    scene *= (1-.90*sky.ss(11,16,y))[...,None]
    luma = scene @ sky.col(.30,.59,.11)
    scene *= (.60+3.1*sky.ss(.21,.90,luma))[...,None]
    far = sky.ss(3.5,12,np.hypot(x*.75,y-4))[...,None]
    soft = sky.lens(scene,unit*.56)*(1-far)+sky.lens(scene,unit*.78)*far
    soft *= (1-.38*np.exp(-(x/4.6)**2-((y-3.5)/5.2)**2))[...,None]
    sky.save(str(OUT/'cave.webp'),soft*.80)


def setting():
    room = Image.open(HERE/'hall.jpg').convert('RGB')
    backdrop(room)
    for key in ('env','env-m'):
        light = np.asarray(Image.open(OUT.parent/(key+'.webp')).convert('RGB'),np.float32)/255
        light = light**2.2
        light /= 1-.985*light
        # 银面要能同时映出浅色大理石、灯管和暖烛点，不把整个灯棚染黄。
        light = (light@np.array([.3,.59,.11]))[...,None]*np.array([1.008,1,.99])
        h,w = light.shape[:2]
        v,u = np.mgrid[0:h,0:w]/np.array([h,w])[:,None,None]
        a = np.asarray(room.resize((w//2,h//2),RESAMPLE),np.float32)/255
        hdr = np.concatenate((a,a[:,::-1]),1)**2.2
        k = np.clip((v-.49)*36,0,1)[...,None]
        light = light*(1-.46*k)+k*np.array([.118,.087,.067])
        light[:h//2] += hdr*1.24
        if key == 'env-m':
            for x,y in ((.11,.43),(.132,.44),(.18,.39),(.39,.35),(.68,.435),(.70,.42),(.91,.38)):
                light += np.exp(-((u-x)/.004)**2-((v-y)/.016)**2)[...,None]*[6.2,3.66,1.68]
        light = light.clip(0,40)
        save(key,Image.fromarray(np.uint8(255*(light/(1+light*.985))**(1/2.2)+.5)),94)


if __name__ == '__main__':
    if len(sys.argv)==1 or 'paper' in sys.argv: paper()
    if len(sys.argv)==1 or 'setting' in sys.argv: setting()
    if len(sys.argv)==1 or 'stone' in sys.argv:
        from stone import stone
        stone(OUT)
    print('village', sum(p.stat().st_size for p in OUT.iterdir())//1024, 'KiB')
