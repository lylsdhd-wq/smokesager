"""桌面：把 table-candle.jpg 里那张圆桌的石头芯摆正、去掉烛台和灯光，石花的位置、大小、深浅都是那张桌子上的；照片里看不清的细处再补。
R 底色深浅，G 石花，B 磨旧的程度。整张是 34 厘米见方，应用里照镜子接着铺。用法：python3 stone.py 输出.webp"""
import os, sys, cv2, numpy as np
here = os.path.dirname(os.path.abspath(__file__)); N = 1536; CM = N / 34
ss = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(np.clip((t - a) / (b - a), 0, 1))
rng = np.random.default_rng(12)

def noise(cell, oct=5, rough=.55, long=1.):  # cell 厘米一格；long 横着拉长几倍
    o = np.zeros((N, N), np.float32); k = 1.
    for _ in range(oct):
        h, w = int(34 / cell) + 4, int(34 / cell / long) + 4; a = cv2.resize(rng.normal(size=(h, w)).astype(np.float32), (int(w * N / (34 / cell / long)), int(h * N / (34 / cell))), interpolation=cv2.INTER_CUBIC)[:N, :N]
        o += a * k; k *= rough; cell /= 2
        if cell * CM < 1.2: break
    return o / o.std()

def table():  # 照片里椭圆的石头芯 → 正圆，取里面最大的正方形
    a = cv2.imread(os.path.join(here, 'table-candle.jpg')).astype(np.float32); k = 2.5; at = lambda x, y: (640 + x / k, 700 + y / k); n = 768; r = n / 1.36; c = n / 2
    src = np.float32([at(218, 352), at(1438, 338), at(806, 583), at(842, 75)]); dst = np.float32([(c - r, c), (c + r, c), (c, c + r), (c, c - r)])
    M = cv2.getPerspectiveTransform(src, dst); flat = cv2.warpPerspective(a, M, (n, n), flags=cv2.INTER_CUBIC)
    # 烛台的脚、脚中间的黑影：挖掉，用桌子上别处的石头补
    hole = np.zeros((n, n), np.uint8); pts = np.float32([[at(655, 300), at(820, 335), at(1050, 290), at(1050, 150), at(1010, -40), at(690, -40)]]); cv2.fillPoly(hole, [cv2.perspectiveTransform(pts, M).astype(np.int32)], 255)
    hole = cv2.dilate(hole, np.ones((9, 9), np.uint8)); l = flat @ np.array([.11, .59, .3], np.float32)
    keep = (hole == 0).astype(np.float32); blur = lambda v, s: cv2.GaussianBlur(v * keep, (0, 0), s) / np.maximum(cv2.GaussianBlur(keep, (0, 0), s), 1e-3)
    l = np.log(np.maximum(l, 8)); light = blur(l, 95); d = l - light; other = np.rot90(d, 2); okay = np.rot90(keep, 2); d = np.where(keep > 0, d, other * okay)
    soft = ss(.55, 1., cv2.GaussianBlur(keep, (0, 0), 20)); d = d * soft + (other * okay) * (1 - soft); return d / d.std()

def stone():
    d = table(); big = lambda v: cv2.resize(v, (N, N), interpolation=cv2.INTER_CUBIC); yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
    pull = lambda v, k: cv2.remap(v.astype(np.float32), xx + wx * k, yy + wy * k, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    # 石头压过、淌过：所有的纹路跟着同一股乱流走，大弯里套小弯
    wx = (noise(7, 2) * .55 + noise(1.6, 6, .6) * .20) * CM; wy = (noise(6, 2) * .35 + noise(1.6, 6, .6) * .13) * CM
    g = pull(big(cv2.GaussianBlur(d, (0, 0), 1.8)), .7); torn = pull(noise(1.5, 7, .76, 2.6), 1); mott = pull(noise(.40, 5, .8, 1.8), 1); bed = pull(noise(2.4, 7, .66, 3.0), 1.3)
    # 石花：哪儿有、多大看照片，边被乱流撕碎，芯里露出底色
    dark = -.80 * g + .72 * torn; body = ss(1.15, 1.75, dark) * np.clip(.50 + .30 * mott, .05, 1); halo = ss(.2, 2.2, dark) ** 1.5 * .26
    chips = ss(2.3, 2.6, pull(noise(.55, 6, .74, 1.7), 1) + .30 * dark) * .55; flower = np.clip(np.maximum(body, chips) + halo, 0, 1)
    # 细纹：几条长的浅色裂线，旁边贴一道暗线，时断时续
    line = np.zeros((N, N), np.float32); under = line.copy()
    for cell, w in ((9, .010), (6.5, .008), (5, .007)):
        v = pull(noise(cell, 4, .5, 1.6), 1.5); v = v / (np.hypot(*np.gradient(v)) * CM + .05) ; on = ss(.1, 1.1, noise(3.4, 4, .6)); wide = w * np.clip(1 + .6 * noise(1.5, 3), .4, 2.4); line += on * (np.exp(-(v / wide) ** 2) + .25 * np.exp(-np.abs(v) / (wide * 7))); under += on * np.exp(-((v - 2.2 * wide) / wide) ** 2)
    dust = noise(.07, 2); tone = .5 + .078 * bed + .035 * np.clip(g, -2, 2) + .028 * mott + .22 * np.clip(line, 0, 1.2) - .09 * under + .022 * dust
    wear = .54 + .09 * noise(2.6, 4) - .15 * flower + .05 * dust + .10 * np.clip(line, 0, 1)
    return np.stack([tone, flower, wear], -1).clip(0, 1)

if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '../../assets/village/stone.webp')
    cv2.imwrite(out, np.uint8(stone()[..., ::-1] * 255 + .5), [cv2.IMWRITE_WEBP_QUALITY, 88])
