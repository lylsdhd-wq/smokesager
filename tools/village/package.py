"""把 box/、ready/ 里定稿的大图缩成装进应用的贴图。python3 package.py 全部重做；后面加 walls、sheets、rose、smokes 只做一样。

桌子在 stone.py，大厅背景和大厅的灯在 rooms.py（hall、light）。env-m.webp 是打火机和酒杯自己的光，跟着它们保留，不在这里重做。
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / 'assets' / 'village'
RESAMPLE = Image.Resampling.LANCZOS


def save(name, im, quality):
    im.save(OUT / f'{name}.webp', quality=quality, method=5)


def source(name, mode='RGB'):
    return Image.open(HERE / 'box' / f'{name}.webp').convert(mode)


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


WALLS = ('front', 'back', 'side-open', 'side-hinge', 'end-tip', 'end-logo')  # 盒子的六个外面，各配一张起伏
SHEETS = {'flap': (1446, 690, 89), 'card-jp': (1971, 911, 92), 'card-en': (1971, 911, 92)}  # 单张的纸：宽、高、压缩质量
MARKS = {'sign': ('lid-inside-metal', .6, 1, 88), 'flap-p': ('flap-metal', .5, 4.1, 89)}  # 哪里是银的：盖子里面的字和签名、银徽页的家徽。倍数：家徽在定稿里只记了四分之一的金属，提到满
SMOKES = {'slim-c': (482, 3072), 'slim-f': (482, 3072), 'slim-h': (320, 2048)}  # 细烟：颜色、质地、起伏。ready/ 里是大图，照手机上看得到的大小缩


def walls():
    for name in WALLS:
        im = source(name)
        save(name, im.resize([round(d * .8) for d in im.size], RESAMPLE), 89)
        relief(name)


def sheets():
    for name, (w, h, q) in SHEETS.items():
        save(name, source(name).resize((w, h), RESAMPLE), q)
    for name, (mask, k, gain, q) in MARKS.items():
        im = source(mask, 'L')
        save(name, im.resize([round(d * k) for d in im.size], RESAMPLE).point(lambda v: min(255, v * gain)).convert('RGB'), q)


def rose():  # 挡纸下角的一丛黑玫瑰：哪里上亮油、多厚。原图一边的叶子是被切断的，断口摆在纸边外面
    w, h = 320, 1536
    im = Image.open(HERE / 'rose-carved.webp').convert('RGBA').transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    wide = round(w * .98)
    tall = round(wide * im.height / im.width)
    strip = Image.new('RGBA', (w, h))
    strip.paste(im.resize((wide, tall), RESAMPLE), (round(w * .70 - wide / 2), round(h * .90 - tall / 2)))
    a = np.asarray(strip, np.float32) / 255
    tone = ((a[..., :3] @ np.float32([.3, .59, .11])) / .55).clip(0, 1) ** .8
    oil = a[..., 3] * (.10 + .90 * tone)
    save('rose-gloss', Image.fromarray(np.uint8(oil.clip(0, 1) * 255 + .5)).rotate(-90, expand=True).convert('RGB'), 88)  # 贴图里纸是横着的


def smokes():
    for name, size in SMOKES.items():
        save(name, Image.open(HERE / 'ready' / f'{name}.webp').convert('RGB').resize(size, RESAMPLE), 92)


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    jobs = {f.__name__: f for f in (walls, sheets, rose, smokes)}
    for name in sys.argv[1:] or jobs:
        jobs[name]()
    print('village', sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KiB')
