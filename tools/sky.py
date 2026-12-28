"""三款的背景。先画一张清楚的、带真实亮度的场景，再像镜头一样用圆光圈去虚化：亮点自己变成光斑，暗处保持干净，所以是透的。
用法：python3 sky.py [queen kirby snake]。整张图对应场景里 34 x 25.4 厘米，最底下一行是地平线。"""
import sys, cv2, numpy as np
W, H = 1280, 956; U = W / 34; y, x = np.mgrid[0:H, 0:W].astype(np.float32); X = x / U - 17; Y = (H - y) / U  # 厘米：X 从中间往两边，Y 从地平线往上
ss = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(np.clip((t - a) / (b - a), 0, 1)); col = lambda *c: np.array(c, np.float32)
def fbm(rng, sx, sy, oct=5):
    o = np.zeros((H, W), np.float32); k = 1.0
    for i in range(oct):
        n = rng.random((max(2, int(H / sy) + 3), max(2, int(W / sx) + 3))).astype(np.float32); o += k * cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC); k *= .5; sx /= 2; sy /= 2
    return (o - o.min()) / (o.max() - o.min())
def lens(im, r, ring=.35):  # 圆光圈，边上略亮一圈，边缘抗锯齿
    n = int(r + 2); a, b = np.mgrid[-n:n + 1, -n:n + 1].astype(np.float32); d = np.hypot(a, b); k = np.clip(r + .5 - d, 0, 1) * (1 + ring * ss(r * .72, r * .98, d)); return cv2.filter2D(im, -1, k / k.sum(), borderType=cv2.BORDER_REFLECT)
def sparks(rng, n, where, power, colors, radii=(.13, .24, .40, .62)):  # 高光点，分远近几层，每层只虚化一次；越虚越大也越淡。where(rng) 给位置（厘米）
    tot = np.zeros((H, W, 3), np.float32)
    for q, share in zip(radii, (.42, .30, .20, .08)):
        o = np.zeros((H, W, 3), np.float32)
        for _ in range(int(n * share)):
            X0, Y0 = where(rng); c = colors[rng.integers(len(colors))] * power * (.10 + rng.random() ** 3); cv2.circle(o, (int((X0 + 17) * U * 8), int((H - Y0 * U) * 8)), int(1.3 * 8), [float(v) for v in c], -1, cv2.LINE_AA, 3)
        tot += lens(o, U * q) * (U * q / 6) ** 1.25
    return tot
def save(name, im, peak=1.0):
    im = im / (1 + np.maximum(im - .72, 0) * .8); rng = np.random.default_rng(1); s = np.clip(im * peak, 0, 1) ** (1 / 2.2) * 255 + rng.random((H, W, 1)) - .5; cv2.imwrite(name, np.clip(s[..., ::-1], 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90]); print(name, im.mean((0, 1)), im.max())

def queen():  # 她卡面背后那座冰宫：往前走一步，冰柱认得出来，只是没对上焦
    a = (cv2.imread('../assets/bg.webp')[..., ::-1].astype(np.float32) / 255) ** 2.2; h, w = a.shape[:2]; hz = .505 * h; k = w * .80 / 34; m = np.float32([[k / U, 0, w * .5 - k * 17], [0, k / U, hz - k * 25.4 * 1.0]]); s = cv2.warpAffine(a, m, (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REFLECT).clip(0)
    l = s @ col(.3, .59, .11); s = s * (.62 + 4.2 * ss(.22, .85, l)[..., None]); rng = np.random.default_rng(5); o = np.zeros_like(s); far = ss(4, 15, np.hypot(X * .8, Y - 3))[..., None]; o = lens(s, U * .24) * (1 - far) + lens(s, U * .5) * far
    o *= (1 - .42 * np.exp(-(X / 6.) ** 2 - (Y / 3.4) ** 2))[..., None]; o += np.exp(-((X / 3.6) ** 2 + ((Y - 6) / 6.5) ** 2))[..., None] * col(.018, .085, .14)
    o += sparks(rng, 150, lambda r: (r.normal(0, 9), abs(r.normal(3.5, 6.0))), 7.5, [col(.50, .82, 1), col(.35, .7, 1), col(.8, .93, 1)]); return o
def kirby():  # 傍晚的天：干净的渐变，一团团圆云，背后有光，天上有几颗星
    rng = np.random.default_rng(8); v = Y / 25.4; stops = [(0, (1.0, .56, .44)), (.10, (.98, .40, .42)), (.26, (.72, .20, .42)), (.48, (.33, .085, .36)), (.72, (.12, .035, .24)), (1, (.035, .014, .12))]; o = np.stack([np.interp(v, [a for a, _ in stops], [c[i] for _, c in stops]) for i in range(3)], -1).astype(np.float32); o += np.exp(-((X - 2.5) / 8) ** 2 - (Y / 5) ** 2)[..., None] * col(.55, .30, .16)
    for depth, (n, base, r, lit, dark) in enumerate([(9, 7.6, 1.5, (.98, .52, .60), (.42, .13, .36)), (11, 3.4, 1.7, (1.5, .84, .80), (.56, .17, .42)), (12, .2, 1.9, (1.75, 1.12, .98), (.80, .28, .46))]):  # 三层云，越近越亮
        hgt = np.zeros((H, W), np.float32); mask = np.zeros((H, W), np.float32); xs = np.linspace(-17, 17, n) + rng.normal(0, .7, n)
        for i, cx in enumerate(xs):
            if depth < 2 and rng.random() < .34: continue
            top = base + rng.normal(0, .5)
            for _ in range(16):
                a, b, q = cx + rng.normal(0, 1.9), top + rng.normal(0, .5), r * (.30 + .75 * rng.random() ** 1.5); d = np.hypot(X - a, (Y - b) * 1.12) / q; z = np.sqrt(np.clip(1 - d * d, 0, 1)) * q; hgt = np.maximum(hgt, z + (b - top) * .5 * (z > 0)); mask = np.maximum(mask, np.clip((1 - d) * q * U, 0, 1))
        floor = ss(base - 1.9, base - .3, Y); mask *= floor; hgt = cv2.GaussianBlur(hgt, (0, 0), 9); mask = cv2.GaussianBlur(mask, (0, 0), 5); gx = cv2.Sobel(hgt, -1, 1, 0) * U / 8; gy = -cv2.Sobel(hgt, -1, 0, 1) * U / 8; nn = np.sqrt(gx ** 2 + gy ** 2 + 1); li = np.clip((-gx * -.25 - gy * .82 + .5) / nn, 0, 1.2) ** 1.4; c = col(*dark) + (col(*lit) - col(*dark)) * li[..., None]; o = o * (1 - mask[..., None] * .92) + c * mask[..., None] * .92
    wisp = ss(.56, .80, fbm(rng, 620, 110)) * ss(5, 11, Y) * ss(25, 15, Y); o += wisp[..., None] * col(.30, .11, .26) * .8
    far = ss(5, 14, Y)[..., None]; o = lens(o, U * .27) * (1 - far) + lens(o, U * .46) * far
    o += sparks(rng, 150, lambda r: (r.normal(0, 9), r.uniform(2, 24)), 9.0, [col(1, .80, .9), col(1, .9, .72), col(.88, .78, 1)]); return o * .74
def snake():  # 雨林里往上看：树干、一层层叶子，日光从叶缝里漏下来
    rng = np.random.default_rng(12); sunX, sunY = 3.2, 11.5; toSun = np.hypot((X - sunX) * .8, Y - sunY); air = np.exp(-(toSun / 6.5) ** 2) * .62 + np.exp(-(toSun / 14) ** 2) * .20; o = air[..., None] * col(.24, .27, .11) + ss(8, 0, Y)[..., None] * col(.020, .032, .012) + col(.006, .010, .004)
    holes = np.zeros((H, W, 3), np.float32); n1, n2 = fbm(rng, 150, 150), fbm(rng, 420, 420, 3); gap = ss(.56, .80, n1 * .62 + n2 * .38 + .16 * np.exp(-(toSun / 8) ** 2)) * ss(1.5, 6, Y); o += gap[..., None] * air[..., None] * col(1.0, .98, .42) * .62
    warm = [col(1, .98, .58), col(.80, 1, .46), col(1, .95, .74), col(.55, .85, .34)]; far = lens(o, U * .55); far += sparks(rng, 620, lambda r: (sunX + r.normal(0, 8), 9 + r.normal(0, 6)), 9.5, warm, (.18, .30, .46, .66)) * (.12 + 1.1 * air[..., None])
    for cx, wd, lean, k in [(-9.5, 1.25, .05, .85), (-4.6, .55, -.03, .62), (7.9, .85, -.06, .75), (12.6, 1.6, .03, .9), (.9, .36, .05, .42), (-14, 1.1, .02, .85)]:  # 树干，两边透一点光
        e = np.abs(X - cx - lean * Y - .12 * np.sin(Y * .7 + cx)); m = ss(wd + .30, wd - .30, e) * k; far = far * (1 - m[..., None]) + m[..., None] * (col(.010, .014, .007) + ss(wd * .35, wd, e)[..., None] * air[..., None] * col(.09, .10, .035))
    fern = np.zeros((H, W), np.float32)
    for _ in range(420):  # 近处的叶子剪影
        cx, cy = rng.uniform(-17, 17), rng.choice([rng.normal(.4, 1.0), rng.normal(23, 2.0)]); an, ln = rng.uniform(0, 180), rng.uniform(.5, 1.7); cv2.ellipse(fern, (int((cx + 17) * U), int(H - cy * U)), (int(ln * U), int(ln * U * .17)), an, 0, 360, float(rng.uniform(.4, 1)), -1, cv2.LINE_AA)
    fern = lens(np.repeat(fern[..., None], 3, 2), U * .30)[..., :1] * .86; far = far * (1 - fern) + fern * col(.008, .013, .005)
    ang = np.arctan2(X - sunX + 3, sunY + 9 - Y); ray = np.zeros_like(ang)
    for c, w, k in [(-.62, .040, .5), (-.44, .060, .9), (-.27, .030, .6), (-.10, .055, .8), (.08, .035, .5), (.22, .050, .6)]: ray += k * np.exp(-((ang - c) / w) ** 2)
    far += (ray * np.exp(-(toSun / 13) ** 2) * ss(-1, 5, Y) * .060)[..., None] * col(.92, 1, .56); return far * .92
out = dict(queen='../assets/cave.webp', kirby='../assets/kirby/cave.webp', snake='../assets/snake/cave.webp')
if __name__ == '__main__':
    for k in sys.argv[1:] or out: save(out[k], globals()[k]())
