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


def panel(name, size, q):
    save(name, Image.open(HERE/'box'/(name+'.webp')).convert('RGB').resize(size, RESAMPLE), q)


def relief(name, scale=.64, q=46):
    """皮面的起伏。四格拼一张灰图：横斜率、纵斜率、粗糙度、金属。

    皮纹是一粒半毫米的小鼓包，直接存高低图，压缩的噪点比它还大，装进应用就成了一块黑板。
    斜率把这点起伏放大了存，压完还留得住九成。高低图按 README 的单位读：0 到 1 合 0.44 毫米。
    皮面那部分的粗糙度换成「沟有多深」：粒和粒之间的沟黑下去，离远了才看得出一粒一粒。
    定稿粗糙度里大片的深浅不带进来，转盒子时会变成一块块油斑。
    """
    from scipy.ndimage import gaussian_filter as blur
    def read(tag):
        return np.asarray(Image.open(HERE/'box'/f'{name}-{tag}.webp').convert('L'),np.float32)/255
    def fit(a):
        w,h = (round(d*scale/2)*2 for d in a.shape[::-1])
        return np.asarray(Image.fromarray(a).resize((w,h), RESAMPLE))
    z, rough, metal, tone = read('height'), read('rough'), read('metal'), np.asarray(Image.open(HERE/'box'/(name+'.webp')).convert('L'),np.float32)/255
    groove = blur(z,5)-z
    groove = (groove/np.percentile(groove,96)).clip(0,1)
    skin = blur(((metal<.05)&(blur(tone,1)<.3)).astype(np.float32),1)
    rough = rough*(1-skin)+(.34+.3*groove)*skin
    k, zz = .044*200*scale, fit(z)
    cells = np.gradient(zz,axis=1)*k*.5+.5, np.gradient(zz,axis=0)*k*.5+.5, fit(rough), fit(metal)
    atlas = np.block([[cells[0],cells[1]],[cells[2],cells[3]]]).clip(0,1)
    save(name+'-d', Image.fromarray(np.uint8(atlas*255+.5)).convert('RGB'), q)


def paper():
    for face in ('front','back','lid-inside','side-open','side-hinge','end-tip','end-logo','flap'):
        w,h = Image.open(HERE/'box'/(face+'.webp')).size
        panel(face, (round(w*.8), round(h*.8)), 89)
        if face != 'flap': relief(face)
    mask = Image.open(HERE/'box'/'flap-metal.webp').convert('L').resize((1060,506), RESAMPLE)
    save('flap-p', Image.merge('RGB', (Image.new('L',mask.size,128),mask.point(lambda p:151-p*43/255),mask)), 68)
    for lang in ('jp','en'):
        panel('card-'+lang,(1971,911),92)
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
    # 桌子短，桌沿后面就看得见大厅的地砖和楼梯，吊灯正好从盒子上头露出来。两边照着镜子接，上面暗下去。
    w,h = room.size
    k = w/40
    scene = cv2.remap(src, w*.5+x*k, np.clip(h*.945-y*k,0,h-1), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT_101)
    scene *= (1-.96*sky.ss(15.5,21.5,y))[...,None]
    # 原片很暗，把暗处提起来，护墙板和楼梯才认得出；灯和烛火再亮一截，虚化以后是一颗颗光斑。
    luma = scene @ sky.col(.30,.59,.11)
    scene *= (1.75*(luma+.004)**-.20+3.4*sky.ss(.20,.85,luma))[...,None]
    far = sky.ss(5,16,np.hypot(x*.7,y-6))[...,None]
    soft = sky.lens(scene,unit*.26)*(1-far)+sky.lens(scene,unit*.44)*far
    sky.save(str(OUT/'cave.webp'),soft*.92)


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
