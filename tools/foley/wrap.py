"""塑封两声：tape 撕拆封带（2 份），film 抽走玻璃纸（3 份）。跑一遍全做出来：python3 wrap.py"""
from kit import *
MO = "/tmp/lib/game-sfx-skill/packs/motion"; CARD = "/tmp/lib/CC0-Public-Domain-Sounds/kenney_casinoaudio/Audio"
CRINKLE = "/tmp/lib/CC0-Public-Domain-Sounds/bb - Toolbox Rummaging (Sept 2021)/Crinkly Plastic.wav"; VELCRO = MO + "/motion_velcro-01.wav"; FLAP = MO + "/motion_bag_flap-01.wav"; PULL = MO + "/motion_tape_pull-0%d.wav"; RUSTLE = MO + "/motion_wrap_rustle-0%d.wav"

# ---- 本组自己的小工具 ----
def env(x, ms): w = n_(ms); w += 1 - w % 2; h = np.hanning(w + 2)[1:-1]; return np.sqrt(np.maximum(signal.fftconvolve(x * x, h / h.sum(), "same"), 1e-14))
def ride(x, pts, hold=90): # 先把录音自己的大起伏抹平，再换成我们这只手的快慢。颗粒不动，只换走势
    ms = len(x) * 1000 / SR; e = env(x, hold); return x / np.maximum(e, e.max() * .06) * curve(ms, *pts)[:len(x)]
def crisp(x, k=.6, lo=.25, hi=2.5): # 把连成一片的摩擦重新拨出颗粒：比周围响的瞬间留着，缝隙往下压
    return x * np.clip(env(x, 2.2) / env(x, 28), lo, hi) ** k
def hush(x, under=-26, ratio=1.6, ms=5): # 颗粒之间的底噪往下让，停顿才是真的停顿
    e = env(x, ms); g = np.minimum(1, (e / (e.max() * db(under))) ** ratio); return x * env(g, 3)
def tame(x, crest=19): # 把冒出来的尖一个个按圆，按到整段的峰均比是 crest。看前看后各一毫秒半，按下去和松开都是圆的，不留棱
    w = n_(3) | 1; h = np.hanning(w + 2)[1:-1]; e = np.convolve(np.lib.stride_tricks.sliding_window_view(np.pad(abs(x), w // 2), w).max(1), h / h.sum(), "same"); lo, hi = np.log(e.max() * .02), np.log(e.max())
    for _ in range(14): T = np.exp((lo + hi) / 2); y = x * np.minimum(1, T / np.maximum(e, 1e-9)); c = 20 * np.log10(abs(y).max() / np.sqrt((y * y).mean())); lo, hi = (lo, np.log(T)) if c > crest else (np.log(T), hi)
    return y
def even(g, keep=.5): # 单个裂口：响轻差别收掉一半（剩下一半是录音自己的），尖的磨圆一点，免得一粒一粒像指甲敲桌子
    g = soften(g, .7, .25, 5); return g * (np.sqrt((g * g).sum()) + 1e-9) ** (keep - 1)
def centroid(x): X = abs(np.fft.rfft(x * np.hanning(len(x)))) ** 2; return (X * np.fft.rfftfreq(len(x), 1 / SR)).sum() / X.sum()
def tint(x, hz): # 几份调到同一个亮度，才像同一张膜：只动 4 千赫兹以上那一头
    lo, hi = -20., 8.
    for _ in range(12): g = (lo + hi) / 2; lo, hi = (lo, g) if centroid(shelf(x, 4200, g)) > hz else (g, hi)
    return shelf(x, 4200, g)
def cracks(x, up=5, gap=4.5, most=13): # 把一段真的撕开声拆成一个个小裂口，连同它在录音里的先后和轻重。返回 [(第几毫秒, 声音), ...]
    h = hp(x, 1500); q = 20 * np.log10(env(h, 1.2) / env(h, 40)); at = signal.find_peaks(q, height=up, distance=n_(gap))[0]; out = []
    for i, a in enumerate(at):
        b = min(len(x), a + n_(most), (at[i + 1] - n_(.8)) if i + 1 < len(at) else len(x)); g = x[max(0, a - n_(1.6)):b]
        if len(g) > n_(4): out.append((a * 1000 / SR, fade(g, 1.2, len(g) * 1000 / SR * .6)))
    return out

# ---- tape：撕拆封带 ----
# 膜是一下一下裂开的，裂口之间的距离跟着膜走，不跟着时间走。所以拿一段真的撕开声，把里面每个裂口连同先后、轻重、间距原样拆下来，
# 当成贴在盒子一圈上的一道缝，再按这只手真正的快慢（画面里是三次方缓入缓出：慢、中间很快、慢）走过去：
# 手快，裂口就密、就响、就亮；手慢，就一粒一粒地数得出来；头尾手几乎没动，就真的没有声音。过盒子四个棱的时候膜绷住一下，再补一个大一点的裂口。
# 底下垫一层很薄的真撕胶带声当空气，比裂口低得多。
T = np.arange(n_(1190)) * 1000 / SR; HAND = np.where(T < 1150, np.minimum(2 * T / 1150, 2 - 2 * np.minimum(T, 1150) / 1150) ** 2, 0); WAY = np.cumsum(HAND) / HAND.sum(); EDGES = (.17, .33, .67, .84)
SEAM = [[(VELCRO, 90, 340)], [(VELCRO, 440, 215), (PULL % 3, 40, 190)]] # 两份是两段不同的撕开声
def tape(i):
    N = len(T); pace = HAND ** .8; bump = np.zeros(N)
    for e in EDGES: c = T[np.searchsorted(WAY, e)]; pace = pace * (1 - .85 * np.exp(-((T - c + 12) / 11) ** 2)); bump += np.exp(-((T - c - 4) / 6) ** 2)
    far = np.cumsum(pace) / pace.sum(); seam, x0 = [], 0
    for k, (path, at, dur) in enumerate(SEAM[i]):
        s = ride(hp(take("wrap_seam_%d%d" % (i, k), path, at, dur), 700), ((0, 1), (dur, 1)), 70); seam += [(x0 + a, g) for a, g in cracks(s)]; x0 += dur
    r = np.random.default_rng(5 + i); bits = np.zeros(N)
    for a, g in seam:
        j = min(N - 1, np.searchsorted(far, a / x0)); v = HAND[j]
        g = lp(np.r_[g, np.zeros(n_(3))], 2600 + 6500 * v ** .6 * r.uniform(.6, 1.15), .6); g = even(g) * (.03 + .97 * v ** 1.1) * np.exp(r.normal(0, .42)) * (1 + .3 * bump[j]) # 慢的时候闷一点、轻一点
        b = min(N, j + len(g)); bits[j:b] += g[:b - j]
    bed = [take("wrap_bed_0", PULL % 3, 110, 690), take("wrap_bed_1", PULL % 2, 60, 690)][i]; bed = ride(hp(bed, 500), ((0, 0), (170, 1), (520, 1), (690, 0)), 60); bed = np.r_[np.zeros(n_(230)), bed, np.zeros(N)][:N]; bed = lp(crisp(bed, 1.2, .2, 2), 7500, .6) * pace ** 1.5
    tear = level(bits, -20) + level(bed, -30.5)
    wood = body(tear, [(560, 12, 0), (930, 9, -1), (1650, 6, -4)], 1190)[:N]; tear = tear + level(wood, -27) # 膜绷在硬盒子上，盒子跟着轻轻响一点，不然是飘着的
    run = tear + bp(tear, 1500, 1.6) * (1 - WAY) * .7 + bp(tear, 2500, 1.6) * WAY * .7 # 越撕，剩下绷着的膜越短，声音的重心慢慢往上走，听得出它在往前跑
    nail = lp(fade(hp(take("wrap_nail_%d" % i, RUSTLE % [1, 3][i], [373, 405][i], 22), 500), 2, 12), 5200, .6) # 指甲把带子头挑起来，很轻的一下
    off = lp(fade(hp(take("wrap_off_%d" % i, FLAP, [1104, 1178][i], 45), 350), 4, 26), 5000, .6) # 带子脱开
    x = mix(1190, (run, 0, 0), (level(nail, -45, 10), 26, 0), (level(off, -43, 10), 1068, 0))
    x = bell(x, 3100, -3, .9); x = shelf(x, 9000, -7); x = tame(tint(x, 3900), 21)
    return room(x, -20, 150)[:N]

# ---- film：抽走玻璃纸 ----
# 三段连着走，没有哪一段是拿来证明自己的：
# 一、膜贴着盒子滑出去，薄薄一层很顺的真滑擦，不撒颗粒；二、离开盒子那一下膜塌进手里，用的是一整段真塑料纸揉下去再松开的录音，大大小小的折响、前密后疏都是它自己的；
# 三、最后剩四下又小又远的，也是这卷录音里安静处真有的折响：有单的有成串的，有硬的有软的，间隔一路拉开，越来越轻、越来越暗，后面就真的没有了。
SLIDE = [("/cardTakeOutPackage1.ogg", 20, 400), ("/cardTakeOutPackage2.ogg", 130, 400), ("/cardTakeOutPackage1.ogg", 60, 400)]
FOLD = [(1462, 340), (2655, 395), (5950, 360)]
LAST = [((3170, 255), [(130, 62, 548, 0, .25), (10, 36, 628, -5, .9), (190, 60, 738, -8, .5), (44, 32, 921, -13, 1)]), # 每一下：从这段的第几毫秒起、多长、放在第几毫秒、多响、多软（0 到 1）
        ((1775, 175), [(39, 54, 606, -3, .15), (4, 32, 683, -8, 1), (85, 22, 806, -7, .5), (144, 22, 985, -14, .9)]),
        ((4508, 215), [(122, 30, 560, -1, .35), (4, 64, 612, -6, .7), (80, 44, 752, -7, 1), (150, 52, 898, -12, .6)])]
def film(i):
    N = n_(1100); path, at, dur = SLIDE[i]
    s = ride(hp(clean(take("wrap_slide_%d" % i, CARD + path, at, dur), 20), 900), ((0, 0), (90, .22), (215, 1), (290, .6), (400, 0)), 60); s = lp(s, 6500, .6)
    f = hp(take("wrap_fold_%d" % i, CRINKLE, *FOLD[i]), [420, 420, 620][i]); ms = len(f) * 1000 / SR; f = crisp(hush(f, -24, 1.3, 3), .6, .3, 1.8); w = curve(ms, (0, 0), (140, 1), (ms, 1))[:len(f)]; v = curve(ms, (40, 0), (230, 1), (ms, 1))[:len(f)] ** 1.5; d, m = lp(f, 1800, .6), lp(f, 5200, .6); f = (d + (m - d) * w + (f - m) * v) * curve(ms, (0, 0), (115, 1), (190, .85), (ms, .3))[:len(f)] # 先暗后亮地塌进来，不是一刀切进来
    cut, folds = LAST[i]; l = hp(take("wrap_last_%d" % i, CRINKLE, *cut), 500); layers = []
    for k, (a, n, when, loudness, soft) in enumerate(folds):
        g = l[max(0, n_(a - 2 - 5 * soft)):n_(a + n)]; g = hush(fade(g, 1.5 + 6 * soft, n * .7), -11, 1.5, 2.5); g = np.r_[lp(g, 8000 - 3600 * soft - 700 * k, .6), np.zeros(n_(4))]; layers.append((level(tame(g, 17 - 3 * soft), -30 + loudness, 10), when, 0)) # 折响里头的缝也留着，别压成一块一块的噪声
    x = mix(1100, (level(s, -36), 0, 0), (level(f, -20), 185, 0), *layers)
    x = bell(x, 3200, -3, .9); x = shelf(x, 9000, -5); x = tint(tame(x, 19.5), 3500)
    return room(x, -21, 180)[:N]

if __name__ == "__main__":
    for i in range(2): save("tape", i, tape(i))
    for i in range(3): save("film", i, film(i))
