"""八尺夫人的两张远景：城堡大厅 hall，她自己的房间 boudoir。跟别的款一样用 tools/sky.py 的圆光圈虚化，先把烛火和金件提亮，再虚，亮点才会散成光斑。
用法：python3 rooms.py hall|boudoir 输出.webp。整张图对应场景里 34 x 25.4 厘米，最底下一行是地平线。"""
import sys, os, cv2, numpy as np
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, '..'))
from sky import W, H, U, X, Y, ss, lens, save
lum = lambda a: a @ np.array([.3, .59, .11], np.float32)

def frame(name, wide, at, line):  # 原图铺多宽（厘米）、哪一列放在正中、哪一行落在地平线
    a = (cv2.imread(os.path.join(here, name))[..., ::-1].astype(np.float32) / 255) ** 2.2; h, w = a.shape[:2]; k = w / wide
    m = np.float32([[k / U, 0, at * w - k * 17], [0, k / U, line * h - k * 25.4]])
    s = cv2.warpAffine(a, m, (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE).clip(0)
    top = line * h / k; s *= ss(top + 1.0, top - 8.5, Y)[..., None]  # 原图不够高的地方沉进黑里
    return s

def hot(s, lo, hi, gain):  # 烛火、金件：原图里已经压平了，按亮度还给它
    return s * (1 + gain * ss(lo, hi, lum(s)))[..., None]

def hall():  # 站在楼梯口往里看：吊灯在右上，烛台从左边一盏盏往里排
    s = frame('hall.jpg', 50, .385, .765); s = hot(s, .25, .85, 4) * 1.9
    far = ss(3, 13, Y)[..., None]; o = lens(s, U * .24) * (1 - far) + lens(s, U * .36) * far
    return o * np.array([1.06, .97, .86], np.float32)

def boudoir():  # 她的房间：左边是妆台的镜子和灯，往右是罗马柱、壁灯、描金的白墙板，最右露出衣柜
    at, line, wide = .395, .665, 47; s = frame('room-bright.jpg', wide, at, line) ** .86  # 原图压得太暗，把墙面提起来
    l = lum(s)[..., None]; s = (l + (s - l) * .62) * np.array([1.0, 1.13, .90], np.float32)  # 白墙板要看得出是奶白，不是橘色
    s = s * (1 - .30 * ss(4, 8, X) * ss(.10, .34, lum(s)))[..., None]; s = hot(s, .34, .80, 3.2 * ss(2, -1, X)) * 1.55
    for x0, y0, r, p in ((.3955, .300, .11, 20), (.4165, .290, .11, 24), (.3855, .306, .09, 15)):  # 壁灯三支蜡烛点上，照亮身后那片墙
        cx, cy = (x0 - at) * wide, (line - y0) * wide * 9 / 16; d = np.hypot(X - cx, (Y - cy) * .55); s += np.exp(-(d / r) ** 2)[..., None] * np.array([1, .70, .36], np.float32) * p; s *= (1 + 1.3 * np.exp(-(np.hypot(X - cx, Y - cy) / 3.6) ** 2) / 3)[..., None]
    far = ss(3, 13, Y)[..., None]; o = lens(s, U * .20) * (1 - far) + lens(s, U * .30) * far
    return o * (1 - .35 * ss(9, 17, np.abs(X)))[..., None]


def hearth(out):
    """大厅里的光：给盒子、烟、纸照亮用的一整圈环境。方向跟主灯 KEY 和 cave.webp 里的吊灯、烛台对得上。
    az 0 是看的人背后，180 是背景那面墙，-34 是主灯那边；el 是抬头多高。单位是相对亮度，存的时候压进 0 到 1。"""
    w, h = 1024, 512
    u, v = np.meshgrid((np.arange(w) + .5) / w, 1 - (np.arange(h) + .5) / h)
    th, el = (u - .5) * 2 * np.pi, (v - .5) * np.pi
    az = np.degrees(np.arctan2(np.cos(el) * np.cos(th), np.cos(el) * np.sin(th))); e = np.degrees(el)
    step = lambda a, b, t: (lambda k: k * k * (3 - 2 * k))(np.clip((t - a) / (b - a), 0, 1))
    off = lambda a: (az - a + 180) % 360 - 180
    wall = .030 + .050 * step(-5, 45, e) * (.7 + .3 * np.cos(np.radians(az * 6))) # 深色木墙，一格一格的
    light = wall[..., None] * np.array([1.0, .975, .94])
    floor = step(1.5, -3, e)[..., None]; light = light * (1 - floor) + floor * np.array([.108, .094, .083]) * (1.15 - .35 * step(-8, -70, e))[..., None] # 桌面返上来的光
    def soft(a, b, wide, tall, val, tint, edge): # 一大片柔光：远处一排蜡烛糊成的一块
        nonlocal light
        m = step(wide / 2 + edge, wide / 2 - edge, np.abs(off(a))) * step(tall / 2 + edge, tall / 2 - edge, np.abs(e - b)); light = light + (m * val)[..., None] * np.array(tint)
    def flame(a, b, size, val, tint=(1, .80, .56)): # 一个火头，竖着长
        nonlocal light
        light = light + (val * np.exp(-(off(a) * np.cos(np.radians(b)) / size) ** 2 - ((e - b) / (size * 2.1)) ** 2))[..., None] * np.array(tint)
    warm, pale = (1, .982, .950), (1, .996, .990)
    def crown(a, b, r, val): # 吊灯：三圈火头，里头一团亮
        soft(a, b, r * 1.7, r * 1.25, val * .16, warm, r * .5)
        for k, (n, q, up) in enumerate(((14, 1, -.35), (10, .68, .1), (6, .34, .55))):
            for i in range(n): t = 2 * np.pi * (i + .3 * k) / n; flame(a + r * q * np.sin(t), b + r * (up + .16 * np.cos(t) * q), r * .060, val, (1, .92, .80))
    def stand(a, b, n, val): # 烛台：一排高低不齐的蜡烛
        for i in range(n): flame(a + (i - (n - 1) / 2) * 3.1, b + (2.6 if i % 2 else 0) + 1.2 * np.sin(i * 2.4), .85, val)
    crown(-36, 40, 15, 9.0); crown(172, 24, 12, 5.0); crown(64, 46, 12, 5.0) # 主灯那盏、背景那盏、右边还有一盏
    stand(-166, 9, 5, 7); stand(150, 7, 4, 6); stand(-96, 12, 6, 9); stand(92, 12, 6, 9); stand(22, 10, 4, 5)
    soft(-86, 24, 4.4, 76, 5.4, warm, 1.3); soft(70, 20, 6.0, 84, 4.6, pale, 1.5) # 两边墙上通高的烛光，转起盒子来从皮面和银边上划过
    soft(-52, 26, 42, 54, .66, pale, 9); soft(24, 14, 18, 54, .50, pale, 8); soft(0, 82, 360, 18, 1.45, warm, 7); soft(4, -38, 70, 26, .40, (1, .90, .80), 9) # 迎面、头顶、桌面的大块柔光
    light = np.clip(light * 1.12, 0, 30).astype(np.float32); r = (light / (1 + light * .985)) ** (1 / 2.2); cv2.imwrite(out, cv2.cvtColor((r * 255 + .5).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 94]); print(out, light.mean((0, 1)).round(3))


if __name__ == '__main__': hearth(sys.argv[2]) if sys.argv[1] == 'light' else save(sys.argv[2], {'hall': hall, 'boudoir': boudoir}[sys.argv[1]](), 1.0)
