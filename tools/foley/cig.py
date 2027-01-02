"""细烟这一组：抽出来、插回去、横着搁下、点一下弹灰。python3 cig.py 跑一遍全部重做。
选料的想法：细烟就是一根六毫米的轻纸管，所以底子几乎全用「笔帽、笔杆碰纸擦纸」的真实录音，它们本来就是一根细管子轻轻碰着桌上的纸；干燥的颗粒用一叠纸互相错开的录音。
第二轮的想法：细的东西声音也是窄的。擦的声音只留一条会走的窄带（抽出来往亮处走，插回去往暗处走），上面只飘一丝空气，这样才是一支烟，不是一本书。"""
from kit import *
LIB = "/tmp/lib/CC0-Public-Domain-Sounds/bb - Books, Paper, Writing (Jan 2021)/"
CAP1, CAP2, SOFT1, SOFT3, PEN1, PEN2 = (LIB + f + ".wav" for f in ("Pen Cap Lines 1", "Pen Cap Lines 2", "Softcover Taps 1", "Softcover Taps 3", "Pen Writing 1", "Pen Writing 2"))
STACK = "/tmp/lib/game-sfx-skill/packs/motion/motion_paper_stack-02.wav"

def env(x, ms): w = signal.windows.hann(n_(ms) | 1); h = len(w) // 2; return np.sqrt(np.convolve(x * x, w / w.sum())[h:h + len(x)])
def even(x, slow, fast, grit): # 把录音里那一笔自己的大起伏抹平，只留细颗粒，再把颗粒之间的空隙拉开一点（grit），这样大的强弱就全听手的
    s = env(x, slow); y = x / np.maximum(s, s.max() * .03); f = env(y, fast); return y * np.clip(f / np.median(f), .15, 2.4) ** grit
def calm(x, top=2.): # 硬尖：比周围高出太多的那一两毫秒按回去，颗粒还在，不再扎
    for fast, slow in ((1.2, 24), (3, 40)): x = x * np.minimum(1, top * env(x, slow) / np.maximum(env(x, fast), 1e-9))
    return x
def plain(x): # 去掉录音里桌子和本子自己的音高：把频谱上细细的尖峰削到跟左右一样高，只留大轮廓
    N = 8192; X = np.fft.rfft(x, N); P = abs(X) ** 2 + 1e-12; s = lambda w: np.exp(np.convolve(np.pad(np.log(np.convolve(np.pad(P, 20, mode="edge"), np.ones(9) / 9, "same")[20:-20]), w, mode="edge"), np.ones(2 * w + 1) / (2 * w + 1), "valid")); return np.fft.irfft(X * np.clip(np.sqrt(s(150) / s(12)), .25, 1.6), N)[:len(x)]
def travel(x, f0, f1, u, q=.75): # 一条会走的窄带：中心从 f0 走到 f1，u 是走到哪了（0 到 1）。用五条固定的带子接力，听不出换手
    c = np.geomspace(f0, f1, 5); p = u * 4; return sum(bp(bp(x, h, q), h, q) * np.clip(1 - abs(p - j), 0, 1) ** .5 for j, h in enumerate(c))
def touch(x, k=1., soft=.6, lo=260): return fade(soften(hp(speed(clean(x, 20), k), lo), soft, .8, 14), 1.5, 9) # 一下轻碰：提一点音高让它更小，尖头磨圆，剪口收干净
def press(x, peak, ms, top=1.5): x = drive(calm(x, top), 2.2); x = x[:n_(ms)]; w = len(x) * 1000 / SR; return shape(x, (0, 0), (peak, 1), (peak + (w - peak) * .45, .42), (w, 0)) # 肉的、有分量的一下：慢慢压上去，再慢慢松，没有尖
def round_(x, a): x = x.copy(); k = min(n_(a), len(x)); x[:k] *= np.linspace(0, 1, k) ** 1.5; return x # 起头再圆一点
def tube(h, modes, ms, wet=.4, dry=.5): h = np.r_[h, np.zeros(max(0, n_(ms) - len(h)))][:n_(ms)]; return body(h * wet, modes, ms)[:n_(ms)] + h * dry # 碰触的原声，加上它激起来的那一点身子
def end(x, total, wet=-20, ms=160, out=70): return fade(room(x, wet, ms, 3000)[:n_(total)], 2, out)

def slide(stroke, grains, hand, k, f0, f1, air): # 两层真的摩擦走同一只手：笔帽划纸给「细管子」的身子，错开的纸给干的颗粒。窄带跟着露出来的那一截走；空气只在手最快的时候飘一下
    a = even(speed(clean(stroke), k), 90, 5, .8); b = calm(even(hp(clean(grains, 40, 1.2, .1), 900), 90, 4, 1.), 1.5); m = min(len(a), len(b), n_(hand[-1][0])); v = curve(hand[-1][0], *hand)[:m]; a, b = a[:m], b[:m]
    u = np.cumsum(v); u = u / u[-1]; core = calm(travel(level(a, -20) + level(b, -20) * db(-5), f0, f1, u)) * v; wisp = calm(lp(hp(hp(b, 4600), 4600), 7600)) * v ** 2.2
    return fade(lp(hp(level(core, -20), 700) + level(wisp, -20) * db(air), 9000), 14, 26)

# ---- 抽出来：挤着的邻居先松开一点点（几乎没有的一下），再是越抽越快、越来越亮，最后悄悄离开。最响在一百三十毫秒上下，不给「啪」 ----
def takeOut(i, stroke, grains, n1, hand):
    s = slide(stroke, grains, hand, 1.35, 1550, 3100, -14)
    give = lp(tube(touch(n1, 1.3, .9, 420), [(980, 12, 0), (1650, 9, -4)], 60, .4, .5), 3000)
    save("cigTake", i, end(mix(360, (s, 28, 0), (round_(level(give, -20, 10), 4), 26, -15)), 345, -21, 150))

# ---- 插回去：手先快后慢，越往里越暗、越窄，快到底的时候几乎没声了。到底那下是指腹点软皮书，缩小了，只留软软的一团 ----
def pushIn(i, stroke, grains, pad, hand, seat, k=1.25, f=1.):
    s = slide(stroke, grains, hand, k, 3100 * f, 1650 * f, -16)
    t = lp(lp(press(plain(touch(pad, 1.6, .95, 300)), 10, 30), 1900), 2800)
    save("cigBack", i, end(mix(300, (s, 4, 0), (level(t, -20, 15), seat - 9, -6)), 288, -21, 150, 70))

# ---- 搁在桌上：一头先挨到，很轻；手跟着放下去，整支躺平，柔一点宽一点；然后只有若有若无的一下，是它滚了一点点。一百六十毫秒以内说完 ----
def layDown(i, a, b, pad, c, drag, gap, lean):
    wood = [(430 * lean, 15, 0), (760 * lean, 11, -2), (1230 * lean, 8, -5)]
    p = lp(tube(round_(touch(a, 1.2, .9, 320), 3), wood, 70, .2, .6), 3600); q = tube(press(plain(touch(b, 1.1, .85, 220)), 12, 46), wood, 90, .3, .6); q = lp(lp(q, 2900), 5200); s = lp(press(plain(touch(pad, 1.4, .95, 240)), 13, 40), 1100); r = lp(round_(touch(c, 1.25, .95, 380), 4), 2400)
    lean_ = lp(bp(even(speed(clean(drag), 1.2), 40, 5, .5), 1700, .8), 3600); lean_ = shape(lean_[:n_(gap + 16)], (0, 0), (gap * .7, 1), (gap + 16, 0)) # 两下中间那一点点蹭，把它们连成同一个动作
    save("cigRest", i, end(mix(200, (level(p, -20, 12), 6, -10), (level(lean_, -20, 12), 8, -19), (level(q, -20, 20), 6 + gap, 0), (level(s, -20, 20), 5 + gap, -5), (level(r, -20, 10), 48 + gap, -18)), 184, -23, 110, 60))

# ---- 弹灰：指腹碰纸筒。先是肉压上去的软软一团，再是指腹离开时蹭到纸的一点点，慢半拍、很轻。有这个「离开」才像手指，没有就是敲；不许有音高 ----
def flickAsh(i, tap, pad, skin, k, bright, flesh, rub_):
    a = lp(press(plain(touch(tap, k, .9, 260)), 8, 26), bright); b = lp(press(plain(lp(touch(pad, 1.5, .95, 200), 1300)), 9, 26), 1800); c = lp(lp(bp(even(speed(clean(skin), 1.1), 30, 4, .5), 1700, .8), 3400), 5000); c = shape(c[:n_(38)], (0, 0), (14, 1), (38, 0))
    save("ashTap", i, end(mix(130, (level(a, -20, 12), 3, -2), (level(b, -20, 12), 3, flesh), (level(c, -20, 12), 15, rub_)), 122, -25, 90, 55))

if __name__ == "__main__":
    t = lambda key, f, at, dur: take("cig_" + key, f, at, dur)
    pen1, pen2, pen3, pen4 = t("pen_a", PEN1, 694, 24), t("pen_b", PEN1, 6079, 24), t("pen_c", PEN2, 1358, 24), t("pen_d", PEN2, 3604, 24)
    pull = [t("pull_a", CAP1, 2450, 420), t("pull_b", CAP2, 762, 360), t("pull_c", CAP1, 1190, 380)]
    takeOut(0, pull[0], t("dry_a", STACK, 1150, 290), pen1, [(0, 0), (22, .34), (42, .24), (78, .6), (104, 1), (132, .66), (150, .7), (188, .26), (236, 0)])
    takeOut(1, pull[1], t("dry_b", STACK, 560, 290), pen3, [(0, 0), (18, .3), (46, .36), (62, .3), (100, 1), (128, .74), (160, .42), (182, .4), (230, 0)])
    takeOut(2, pull[2], t("dry_c", STACK, 850, 290), pen2, [(0, 0), (30, .32), (52, .34), (80, .7), (92, .62), (114, 1), (160, .52), (198, .3), (236, 0)])
    pushIn(0, t("push_a", CAP2, 2450, 380), t("dry_d", STACK, 20, 260), t("pad_a", SOFT1, 612, 40), [(0, 0), (34, .38), (46, .42), (74, 1), (98, .66), (120, .7), (160, .28), (206, 0)], 190, 1.25, 1.04)
    pushIn(1, t("push_b", CAP1, 246, 275), t("dry_e", STACK, 1750, 260), t("pad_b", SOFT3, 856, 40), [(0, 0), (30, .34), (62, 1), (88, .6), (108, .66), (150, .26), (202, 0)], 186, 1.25, 1.12)
    pushIn(2, t("push_c", CAP2, 1586, 226), t("dry_f", STACK, 300, 260), t("pad_c", SOFT3, 1338, 40), [(0, 0), (28, .36), (44, .46), (76, 1), (110, .64), (142, .46), (180, .2), (210, 0)], 194, 1.02, .97)
    layDown(0, pen2, t("lay_a", CAP2, 12, 50), t("pad_b", SOFT3, 856, 40), pen4, pull[0][n_(150):], 40, 1.)
    layDown(1, pen3, t("lay_b", CAP2, 712, 46), t("pad_c", SOFT3, 1338, 40), pen1, pull[1][n_(120):], 35, 1.07)
    flickAsh(0, t("press_a", PEN2, 2640, 34), t("pad_d", SOFT1, 1106, 34), pull[2][n_(60):], 1.15, 3600, -7, -14)
    flickAsh(1, t("press_b", CAP1, 2362, 34), t("pad_e", SOFT3, 408, 34), pull[0][n_(210):], 1.25, 2300, 0, -16)
    flickAsh(2, t("press_c", PEN2, 2334, 24), t("pad_f", SOFT3, 1692, 34), pull[1][n_(200):], 1.05, 2100, 0, -18)
