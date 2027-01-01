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

if __name__ == '__main__': save(sys.argv[2], {'hall': hall, 'boudoir': boudoir}[sys.argv[1]](), 1.0)
