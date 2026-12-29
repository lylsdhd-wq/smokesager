# BT 的墨粒：不自己捏人形，直接从元梁给的图上取。图里每一笔墨的位置、粗细、长短、朝向、深浅都量下来，再按轮廓撑出前后厚度，存成 assets/ds/bt.bin。
#   两个身子：0 是墨迹图那个（tools/ds/bt/ink.webp），1 是游戏截图里被扯得不成人形的那个（far.png）。脐带也是从墨迹图里那三条上量的。src/shades.js 读它
# 用法：python3 bt_ds.py [预览图前缀]
import cv2, numpy as np, sys, os, struct
from scipy import ndimage as nd; from scipy.sparse import csr_matrix; from scipy.sparse.linalg import spsolve
H = os.path.dirname(os.path.abspath(__file__)); rng = np.random.default_rng(7); G = lambda a, s: cv2.GaussianBlur(a, (0, 0), s); at = lambda a, x, y, m=cv2.INTER_LINEAR: cv2.remap(a.astype(np.float32), x.astype(np.float32).reshape(-1, 1), y.astype(np.float32).reshape(-1, 1), m, borderMode=cv2.BORDER_REPLICATE)[:, 0]

def field(ink, tone, fine, wide):  # 每一点的笔往哪边走：先看这一笔自己的边，墨实的地方再看里面深浅的纹路
    def T(a, s, k): gx, gy = cv2.Sobel(a, cv2.CV_32F, 1, 0, ksize=3), cv2.Sobel(a, cv2.CV_32F, 0, 1, ksize=3); m = [G(gx * gx, k), G(gx * gy, k), G(gy * gy, k)]; e = m[0] + m[2] + 1e-6; return [c / (e + s) for c in m]
    a, b, c = (x + 0.6 * y + 0.35 * z for x, y, z in zip(T(G(ink, fine), .02, wide), T(G(tone, fine), .0008, wide), T(G(ink, fine * 2), .02, wide * 2.5))); return 0.5 * np.arctan2(2 * b, a - c) + np.pi / 2

def strokes(ink, tone, on, wmax, lmax, fine=1.2, wide=3.0, cover=.86):  # 一笔一笔地把墨盖满。出来的每行：中心 x y、朝向、半长、半宽
    dt = cv2.distanceTransform(on.astype(np.uint8), cv2.DIST_L2, 5); th = field(ink, tone, fine, wide); done = np.zeros(on.shape, np.uint8); ys, xs = np.nonzero(on); o = rng.permutation(len(ys)); out = []; hh, ww = on.shape
    for y0, x0 in zip(ys[o], xs[o]):
        if done[y0, x0]: continue
        if dt[y0, x0] < wmax * .55: r = 4; a, b = max(0, y0 - r), max(0, x0 - r); q = dt[a:y0 + r + 1, b:x0 + r + 1]; i = np.unravel_index(np.argmax(q), q.shape); y, x = a + i[0], b + i[1]
        else: y, x = y0, x0
        w = min(float(dt[y, x]), wmax * rng.uniform(.7, 1.)); t = th[y, x] + rng.normal(0, .10); cs, sn = np.cos(t), np.sin(t); L = lmax * rng.uniform(.35, 1.); e = []
        for s in (1, -1):
            d = 0.
            while d < L:
                X, Y = int(round(x + s * cs * (d + 1))), int(round(y + s * sn * (d + 1)))
                if not (0 <= X < ww and 0 <= Y < hh) or dt[Y, X] < .5 * w: break
                d += 1.
            e.append(d)
        c = (e[0] - e[1]) / 2; cx, cy, l = x + cs * c, y + sn * c, (e[0] + e[1]) / 2; a, b = (int(round(cx - cs * l)), int(round(cy - sn * l))), (int(round(cx + cs * l)), int(round(cy + sn * l))); cv2.line(done, a, b, 1, max(1, int(round(2 * w * cover)))); done[y0, x0] = 1; out.append((cx, cy, t % np.pi, l + w, w))
    return np.array(out, np.float32)

def poly(shape, pts, k=1): M = np.zeros(shape, np.uint8); cv2.fillPoly(M, [np.array(pts, np.int32) * k], 1); return M > 0

def lift(on, blur, bones, near):  # 撑出厚度：轮廓里解一个泊松方程，开方就是圆鼓鼓的高度；bones 是照着图点的关节，最后一个数是它往前伸多少
    E = G(on.astype(np.float32), blur) > .40; lab, n = nd.label(E); a = nd.sum(E, lab, range(1, n + 1)); E = np.isin(lab, 1 + np.nonzero(a > .02 * a.max())[0]); q = 4; e = cv2.resize(E.astype(np.float32), None, fx=1 / q, fy=1 / q, interpolation=cv2.INTER_AREA) > .5; id = -np.ones(e.shape, int); ys, xs = np.nonzero(e); id[ys, xs] = range(len(ys)); R, C, V = [range(len(ys))], [range(len(ys))], [np.full(len(ys), 4.)]
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)): j = id[np.clip(ys + dy, 0, e.shape[0] - 1), np.clip(xs + dx, 0, e.shape[1] - 1)]; k = np.nonzero(j >= 0)[0]; R.append(k); C.append(j[k]); V.append(np.full(len(k), -1.))
    u = np.zeros(e.shape, np.float32); u[ys, xs] = spsolve(csr_matrix((np.concatenate(V), (np.concatenate(R), np.concatenate(C)))), np.full(len(ys), 2.6 * q * q)); u = G(cv2.resize(u, on.shape[::-1], interpolation=cv2.INTER_LINEAR), 3); gx, gy = cv2.Sobel(u, cv2.CV_32F, 1, 0, ksize=3) / 8, cv2.Sobel(u, cv2.CV_32F, 0, 1, ksize=3) / 8
    out, (iy, ix) = nd.distance_transform_edt(~E, return_indices=True)
    def f(d):
        x, y = d[:, 0], d[:, 1]; X, Y = np.clip(np.round(x).astype(int), 0, on.shape[1] - 1), np.clip(np.round(y).astype(int), 0, on.shape[0] - 1); far = out[Y, X]; bx, by = ix[Y, X].astype(np.float32), iy[Y, X].astype(np.float32); W = Z = 0
        for ax, ay, az, cx, cy, cz in bones: dx, dy = cx - ax, cy - ay; k = np.clip(((bx - ax) * dx + (by - ay) * dy) / (dx * dx + dy * dy), 0, 1); w = np.exp(-(((bx - ax - k * dx) ** 2 + (by - ay - k * dy) ** 2) / near ** 2)) + 1e-9; W = W + w; Z = Z + w * (az + k * (cz - az))
        h = np.sqrt(np.maximum(at(u, x, y), 0)); n = np.c_[-at(gx, x, y) / 2, -at(gy, x, y) / 2, h + .5]; return Z / W, h, n / np.linalg.norm(n, axis=1, keepdims=True), far
    return f

def soft(ink, on, s, n, lo):  # 边上晕开的淡墨：没被笔盖住、可是图上发灰的地方
    f = G(ink * ~on, s); f[f < lo] = 0; c = np.cumsum(f.ravel()); i = np.searchsorted(c, rng.random(n) * c[-1]); y, x = np.unravel_index(i, f.shape); return x.astype(np.float32), y.astype(np.float32), f[y, x]

def pack(d, sh, kind, f, S, cx, cy, squash, under=0):  # 14 字节一粒：x y z（1/16000 身高）、法线 x y、朝向、半长（1/4000）、半宽（1/16000）、深浅和种类、这里有多厚（1/2000）、离身子多远。under：前面这么多笔是垫底的
    z0, h, n, far = f(d); loose = (far > 0) & (kind == 0); kind = np.where(loose, 1, kind); hh = h / (1 + h / squash); hh[:under] *= .86; z = z0 + np.where(kind == 0, hh, 0) + (kind == 3) * (hh + 1.5) + (kind == 1) * rng.normal(0, .35, len(d)) * np.minimum(far, .06 * S) + (kind == 2) * rng.uniform(-1, 1, len(d)) * hh; q = lambda v, k, a, b: np.clip(np.round(v * k), a, b).astype(int); fr = np.clip(far / (.12 * S), 0, 1)
    A = [q((d[:, 0] - cx) / S, 16000, -32767, 32767), q((cy - d[:, 1]) / S, 16000, -32767, 32767), q(z / S, 16000, -32767, 32767), q(n[:, 0], 127, -127, 127), q(-n[:, 1], 127, -127, 127), q((-d[:, 2]) % np.pi / np.pi, 256, 0, 255), q(d[:, 3] / S, 4000, 1, 255), q(d[:, 4] / S, 16000, 1, 255), (q(sh, 63, 0, 63) | (kind.astype(int) << 6)), q(hh / S, 2000, 0, 255), q(np.where(loose, fr, 0), 255, 0, 255)]
    o = np.lexsort((rng.random(len(d)), np.where(np.arange(len(d)) < under, -1, kind == 3))); return len(d), b"".join(struct.pack("<hhhbbBBBBBB", *(int(v[i]) for v in A)) for i in o)

def along(line, r=30):  # 沿着脐带走：先照着图点几个点，再往墨最多的地方靠，得出一条中线
    p = np.array(line, np.float32); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; u = np.arange(0, s[-1], 4.); c = np.c_[np.interp(u, s, p[:, 0]), np.interp(u, s, p[:, 1])].astype(np.float32); v = np.arange(-r, r + 1, dtype=np.float32)
    for _ in range(3): c = np.c_[nd.gaussian_filter1d(c[:, 0], 5, mode="nearest"), nd.gaussian_filter1d(c[:, 1], 5, mode="nearest")]; t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); n = np.c_[-t[:, 1], t[:, 0]]; a = np.stack([at(G(ink, 4), c[:, 0] + n[:, 0] * k, c[:, 1] + n[:, 1] * k) for k in v], 1) ** 2 + 1e-4; o = (a * v).sum(1) / a.sum(1); c = c + n * nd.gaussian_filter1d(o, 4)[:, None]
    t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); return c, t, np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))]

if __name__ == "__main__":
    pre = sys.argv[1] if len(sys.argv) > 1 else "/tmp/bt"; body = []
    # 墨迹图。右边和底下那几条是脐带，单独量
    r = cv2.imread(H + "/ds/bt/ink.webp", -1).astype(np.float32); al = r[..., 3] / 255; lum = r[..., :3].mean(2) / 255; ink = al * (1 - np.clip(lum * 1.2, 0, 1)); tone = G(lum * al, .8)
    M = poly(ink.shape, [(640, 240), (1330, 240), (1370, 520), (1330, 640), (1335, 740), (1270, 860), (1235, 960), (1240, 1130), (1250, 1290), (1190, 1380), (1100, 1420), (1100, 1690), (960, 1720), (880, 1705), (800, 1690), (752, 1700), (745, 1980), (560, 1980), (560, 1500), (500, 1350), (480, 800), (560, 500)])
    raw = ink > .22 + .34 * G(np.clip(ink * 1.1, 0, 1), 9); lb, n = nd.label(raw); raw &= np.r_[0, nd.sum(raw, lb, range(1, n + 1))][lb] > 5; on = raw & M; d = strokes(ink, tone, on, 4.4, 14); d = d[~((d[:, 1] > 1560) & (d[:, 0] > 772) & (d[:, 0] < 925) & (rng.random(len(d)) < (d[:, 1] - 1560) / 110)) & ~((d[:, 1] > 1640) & (d[:, 0] > 745) & (rng.random(len(d)) < (d[:, 1] - 1640) / 60))]; sh = at(tone, d[:, 0], d[:, 1]) * 2.2; f = lift(on, 9, [(1030, 330, 10, 1030, 440, 0), (1030, 440, 0, 985, 1000, 0), (900, 520, 0, 795, 645, 25), (795, 645, 25, 705, 790, 75), (705, 790, 75, 690, 900, 90), (1150, 540, 0, 1290, 720, -45), (1290, 720, -45, 1200, 880, 10), (880, 1040, 0, 740, 1350, 80), (740, 1350, 80, 725, 1690, -20), (725, 1690, -20, 650, 1960, -60), (1010, 1080, 0, 1000, 1290, 10), (1000, 1290, 10, 965, 1690, -50), (1000, 1190, 0, 1180, 1250, -20)], 45)
    u = strokes(ink, tone, cv2.erode((on & (G(ink, 4) > .80)).astype(np.uint8), np.ones((5, 5))) > 0, 7.5, 17, cover=.8); us = at(tone, u[:, 0], u[:, 1]) * 1.6; lt = (tone - G(tone, 7) > .022) & (G(ink, 6) > .8) & M; l = strokes(tone, tone, lt, 1.6, 12, .8, 3); ls = at(tone, l[:, 0], l[:, 1]) * 2.2; x, y, a = soft(al * M, on, 7, 420, .05); s = np.c_[x, y, 0 * x, 62 + 0 * x, 62 + 0 * x]  # 墨实的地方里头那些细的亮丝，压在最上面；边上发灰的地方
    body.append(pack(np.r_[u, d, l, s], np.r_[us, sh, ls, a * .55], np.r_[np.zeros(len(u) + len(d)), np.full(len(l), 3), np.full(len(s), 2)], f, 1400., 985., 1000., 200., len(u))); print("墨迹图", len(d), "笔，垫底", len(u), "亮丝", len(l), "淡墨", len(s)); c0 = (ink, d, l, sh, ls)
    # 脐带：三条接起来，拉直，存成（走了多远、偏多少、跟绳子的夹角、半长、半宽、深浅）
    cd = strokes(ink, tone, raw, 4.4, 14); S = 0; C = []
    for ln in ([(770, 1705), (850, 1740), (950, 1772), (1050, 1795), (1150, 1805), (1250, 1820), (1350, 1840), (1450, 1855), (1550, 1862), (1650, 1863), (1750, 1855), (1850, 1845)], [(2026, 215), (1955, 334), (1836, 405), (1717, 489), (1621, 560), (1526, 656), (1430, 739), (1371, 822), (1335, 882)], [(1311, 1049), (1383, 1132), (1478, 1192), (1573, 1240), (1669, 1287), (1776, 1359), (1907, 1430), (2026, 1502)]):
        c, t, s = along(ln); D = np.hypot(cd[:, None, 0] - c[None, :, 0], cd[:, None, 1] - c[None, :, 1]); i = D.argmin(1); m = (D.min(1) < 62) & (i > 0) & (i < len(c) - 1) & ~((cd[:, 0] < 1100) & (cd[:, 1] < 1690) & (cd[:, 1] > 1300)); k = i[m]; e = cd[m]; dx, dy = e[:, 0] - c[k, 0], e[:, 1] - c[k, 1]; C.append(np.c_[S + s[k] + dx * t[k, 0] + dy * t[k, 1], dx * -t[k, 1] + dy * t[k, 0], (np.arctan2(t[k, 1], t[k, 0]) - e[:, 2]) % np.pi, e[:, 3], e[:, 4], at(tone, e[:, 0], e[:, 1]) * 2.2]); S += s[-1] + 6
    C = np.concatenate(C); C = C[np.argsort(rng.random(len(C)))]; q = lambda v, k, a, b: np.clip(np.round(v * k), a, b).astype(int); A = [q(C[:, 0] / S, 65535, 0, 65535), q(C[:, 1] / 1400, 2000, -127, 127), q(C[:, 2] / np.pi, 256, 0, 255), q(C[:, 3] / 1400, 4000, 1, 255), q(C[:, 4] / 1400, 16000, 1, 255), q(C[:, 5], 255, 0, 255), 0 * q(C[:, 5], 1, 0, 1)]; cord = b"".join(struct.pack("<HbBBBBB", *(int(v[i]) for v in A)) for i in range(len(C))); print("脐带", len(C), "笔，总长", round(S / 1400, 2), "个身高")
    # 游戏截图：全是小点，稀的地方门槛放低，不漏掉那些快看不见的
    b = cv2.imread(H + "/ds/bt/far.png").astype(np.float32); K = 3; g = cv2.resize(b.mean(2), None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC); dk = np.clip(1 - g / 226, 0, 1); M = poly(dk.shape, [(5, 5), (460, 5), (460, 450), (360, 556), (212, 556), (150, 480), (5, 370)], K); on = (dk > .10 + .52 * G(dk, 7)) & M & (G(dk, 7) > .035); d = strokes(dk, 1 - dk, on, 2.1, 3.4, .8, 2.2, .96); sh = at(1 - dk, d[:, 0], d[:, 1]) * .25
    f = lift((dk > .4) & M, 7, [tuple(v * K for v in p) for p in [(305, 40, 8, 250, 100, 0), (250, 100, 0, 265, 195, 0), (225, 210, 0, 222, 300, 14), (222, 300, 14, 210, 350, 8), (210, 350, 8, 215, 440, 0), (215, 440, 0, 240, 560, -16), (240, 320, 8, 270, 405, 30), (290, 190, 0, 330, 260, -14), (330, 260, -14, 375, 320, -34), (375, 320, -34, 340, 400, -20), (210, 180, 0, 110, 175, 22), (335, 160, 0, 380, 165, -14)]], 16 * K); x, y, a = soft(dk * M, on, 9, 300, .06); s = np.c_[x, y, 0 * x, 52 + 0 * x, 52 + 0 * x]; u = strokes(dk, 1 - dk, cv2.erode((on & (G(dk, 5) > .62)).astype(np.uint8), np.ones((3, 3))) > 0, 6, 12, .9, 2.6, .8); us = at(1 - dk, u[:, 0], u[:, 1]) * .2
    body.append(pack(np.r_[u, d, s], np.r_[us, sh, a * .45], np.r_[np.zeros(len(u) + len(d)), np.full(len(s), 2)], f, 434. * K, 262. * K, 255. * K, 62. * K, len(u))); print("游戏截图", len(d), "笔，垫底", len(u))
    o = H + "/../assets/ds/bt.bin"; open(o, "wb").write(struct.pack("<4I", 0x31544231, body[0][0], body[1][0], len(C)) + body[0][1] + body[1][1] + cord); print(o, os.path.getsize(o) // 1024, "KB")
    def draw(sz, d, v, c=None): c = np.full(sz, 244, np.float32) if c is None else c; [cv2.line(c, (int((x - np.cos(t) * (l - w)) * 8), int((y - np.sin(t) * (l - w)) * 8)), (int((x + np.cos(t) * (l - w)) * 8), int((y + np.sin(t) * (l - w)) * 8)), float(k), max(1, int(round(2 * w))), cv2.LINE_AA, 3) for (x, y, t, l, w), k in zip(d, v)]; return c
    ink, e, l, a1, a2 = c0; c = draw(ink.shape, l, a2 * 116, draw(ink.shape, e, a1 * 116)); im = r[..., :3].mean(2) * al + 244 * (1 - al); cv2.imwrite(pre + "-a.png", np.hstack([im[230:1980, 460:1380], c[230:1980, 460:1380]]).astype(np.uint8)); cv2.imwrite(pre + "-b.png", np.hstack([g, draw(dk.shape, d, sh * 180)]).astype(np.uint8))
    y = 200; c = np.full((400, 2920), 244, np.float32); draw(None, np.c_[C[:, 0], y + C[:, 1], (-C[:, 2]) % np.pi, C[:, 3], C[:, 4]], C[:, 5] * 116, c); cv2.imwrite(pre + "-c.png", c.astype(np.uint8))
