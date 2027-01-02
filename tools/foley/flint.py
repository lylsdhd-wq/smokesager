"""滚花砂轮和火石：flint（一把搓到底）、roll（手指慢慢拨一小段）、stone（火石擦出火星那一下）。
想法：砂轮不是「一片沙」，是一颗一颗的钢齿从指腹和火石上过去。所以底子用真的棘轮录音，把每一颗齿单独剪下来，
再按拇指的快慢重新排队：手起步慢，齿就疏；手快了，齿就密、就亮。火星用锯齿剪刀咬合和钢丝刷弹开的那十几毫秒，又干又细。"""
from kit import *
L = "/tmp/lib/CC0-Public-Domain-Sounds/"; M = L + "bb - Smol Mechanisms (May 2021)/"; T = L + "bb - Toolbox Rummaging (Sept 2021)/"; P = "/tmp/lib/game-sfx-skill/packs/motion/"
unit = lambda g: g / np.sqrt((g * g).sum())
to = lambda x, ms: np.r_[x, np.zeros(max(0, n_(ms) - len(x)))][:n_(ms)]

def teeth(x, ring, gap=7, long=6.5, floor=.10):
    """把一段棘轮录音拆成一颗一颗的齿。ring 是这把棘轮自己的那声「叮」，先挖掉，不然连起来像锉刀。
    每颗都调到一样重，轻重以后由手来定；起头留圆角，太尖的那一两个采样压平。"""
    x = bell(hp(x, 380), ring, -6, 4); e = np.sqrt(np.convolve(x * x, np.ones(n_(.8)) / n_(.8), "same")); pk, _ = signal.find_peaks(e, height=e.max() * floor, distance=n_(gap)); out = []
    for p in pk:
        a = p - n_(1.2); b = p + n_(long)
        if a < 0 or b > len(x): continue
        g = soften(fade(x[a:b], .9, long * .8), .6, .3, 3); m = 2.5 * np.sqrt((g * g).mean()); out.append(unit(np.tanh(g / m) * m))
    return out

def unring(bank, most=9): # 同一把棘轮的每颗齿都带着它自己的那几声共鸣，连起来就成了一条音。算出这一把的平均音色，把冒出来的尖削到跟周围一样高
    N = 1024; A = np.sqrt(np.mean([abs(np.fft.rfft(g, N)) ** 2 for g in bank], 0)); L = 20 * np.log10(A + 1e-9); f = np.arange(len(L)); wide = np.array([L[int(k * .68):int(k * 1.45) + 2].mean() for k in f]); G = db(-np.clip((L - wide) * .85, 0, most)); G = np.convolve(np.r_[G[2:0:-1], G, G[-2:-4:-1]], [.1, .2, .4, .2, .1], "valid")
    return [unit(np.fft.irfft(np.fft.rfft(g, N) * G)[:len(g)] * np.r_[np.ones(len(g) - 32), np.linspace(1, 0, 32)]) for g in bank]

def wheel(ms, t0, t1, first, last, bank, seed, loudness, pitch=(1.05, 1.35), uneven=1.7, short=1.):
    """砂轮转过去：t0 到 t1 之间，齿距从 first 毫秒收到 last 毫秒，loudness 是手劲的曲线。滚花本来就不匀，每颗轻重、早晚都差一点。
    越密的地方每颗齿收得越快（short），齿和齿之间才留得出缝，一格一格的。"""
    r = np.random.default_rng(seed); y = np.zeros(n_(ms) + n_(20)); t = t0; k = int(r.integers(len(bank))); at = []
    while t < t1:
        u = (t - t0) / (t1 - t0); k += 1 + int(r.integers(3)); g = speed(bank[k % len(bank)], pitch[0] + (pitch[1] - pitch[0]) * u + r.uniform(-.05, .05)); step = first + (last - first) * u ** .8
        g = g * np.exp(-np.maximum(0, np.arange(len(g)) / n_(1) - 1.6) / max(.6, step * .28 * short)); g = unit(g)
        v = loudness(u) * db(np.clip(r.normal(0, uneven), -3.5, 2)); a = n_(t); y[a:a + len(g)] += g[:len(y) - a] * v * r.choice([1, 1, -1]); at.append((t, v, step)); t += step * (1 + r.normal(0, .08))
    return y[:n_(ms)], at

def follow(x, at, base=.12): # 把连着的摩擦声刻成一格一格：每颗齿过去时打开，齿和齿之间几乎合上
    t = np.arange(len(x)) * 1000 / SR; g = np.zeros(len(x))
    for a, v, step in at: d = t - a - .9; g = np.maximum(g, v * np.exp(-np.where(d < 0, -d / .7, d / (step * .33))))
    return x * (base * g.max() * np.clip(t / 30, 0, 1) * (t < at[-1][0] + 5) + (1 - base) * g)

def spark(ms, at, burst, tail, bank, seed, n=22, spread=13, last=42, dust=.5, second=.34, crumb=.30):
    """火星：先是火石被咬下一点粉（burst，十来毫秒），十来毫秒后再崩一小撮，然后几粒更细的碎屑越来越稀、越来越轻地散掉。干的，只有一点点身子。"""
    r = np.random.default_rng(seed); y = np.zeros(n_(ms) + n_(40)); b, c = unit(burst[0]), unit(burst[1]); a = n_(at); y[a:a + len(b)] += b; y[a + n_(11):a + n_(11) + len(c)] += c * second; w = unit(tail); y[a + n_(2):a + n_(2) + len(w)] += w * dust
    for d in 4 + np.sort(r.exponential(spread, n)):
        g = bank[int(r.integers(len(bank)))]; g = unit(fade(hp(speed(g, r.uniform(1.45, 2.)), 3600)[:n_(2.4)], .4, 1.7)); p = a + n_(d)
        if d < last and p + len(g) < len(y): y[p:p + len(g)] += g * crumb * np.exp(-d / 26) * r.uniform(.5, 1.15)
    return hp(y[:n_(ms)], 900, .6)

def split(x, *hz): # 按频率切成几层，加起来还是原来那份（前后都滤一遍，不错位）
    lows = [signal.sosfiltfilt(signal.butter(2, h, fs=SR, output="sos"), x) for h in hz]; return [lows[0]] + [b - a for a, b in zip(lows, lows[1:])] + [x - lows[-1]]
def scatter(x, at, times, hz=(2600, 6000)):
    """从 at 毫秒起斜着散：越细越亮的先没，身子后没。times 是低、中、高三层各用多少毫秒落下 20 分贝。频谱上是一道斜坡，不是一刀。"""
    t = np.maximum(0, np.arange(len(x)) * 1000 / SR - at); return sum(b * 10 ** (-t / k) for b, k in zip(split(x, *hz), times))
def glow(x, m, hz=3000): # m 是 0 到 1 的亮暗曲线：手慢的时候闷一点，快了才亮
    a, b = split(x, hz); k = min(len(x), len(m)); return a[:k] + b[:k] * m[:k]
def cased(x, top=-8): # 砂轮嵌在小钢壳里：1.5 到 4 千是它的身子，8 千往上被壳子挡掉一大半
    return lp(shelf(bell(bell(x, 2100, 3, .7), 5600, -2.5, .9), 7800, top), 11500)
def flat(x, win=14, most=5): # 录音自己的起伏先抹平（最多抬 most 倍），强弱由后面的曲线重新给，不然录音的衰减叠上我的衰减，火星一下就没了
    w = np.hanning(n_(win)); e = np.sqrt(np.convolve(x * x, w / w.sum(), "same")); return x / np.maximum(e, e.max() / most) * e.max()
def tame(x): return bell(x, 3300, -2, .8)   # 齿本来就偏亮，3 千出头那一带稍微按一点，不扎
def blunt(x, k=3.): # 太冒尖的那几下往回收：整颗齿一起变轻，不削平波形，所以不会多出毛刺。k 是允许高过最响 50 毫秒平均劲头多少倍
    from scipy.ndimage import maximum_filter1d
    m = k * np.sqrt(np.convolve(x * x, np.ones(n_(50)) / n_(50), "same").max()); w = np.hanning(n_(1.2)); e = np.convolve(maximum_filter1d(abs(x), n_(1.2)), w / w.sum(), "same"); return x / (1 + (e / m) ** 4) ** .25
def finish(x, ms, wet=-20, out=45, k=3.): # 过同一间屋子，再按份内的长度干净收掉
    return fade(room(blunt(x, k), wet, 140)[:n_(ms)], .5, out)

if __name__ == "__main__":
    R = [unring(teeth(clean(take("flint_rat%d" % i, M + "Ratchet Muted %d.wav" % i, 0, d)), ring)) for i, d, ring in ((2, 420, 4900), (3, 900, 3420), (4, 900, 3550), (5, 1000, 3520))]
    zipp = [hp(take("flint_zip1", P + "motion_zipper-01.wav", 0, 130), 220), hp(take("flint_zip3", P + "motion_zipper-03.wav", 120, 190), 220)]   # 拉链头走过齿：低处有身子，也是齿和齿之间那层连着的摩擦
    bite = [take("flint_bite%d" % i, M + "Jagged Scissors %d.wav" % i, a, d) for i, a, d in ((1, 150, 60), (2, 120, 60), (3, 340, 80))]   # 锯齿剪刀咬合：十几毫秒里几十颗细齿连着崩
    wire = [bell(bell(hp(take("flint_wire%d" % i, T + "Big Metal Brush %d.wav" % i, a, 110), 1500), 2150, -12, 4), 4150, -9, 5) for i, a in ((2, 1870), (3, 1900))]   # 钢丝刷的钢丝弹开：细、散；钢丝自己那两声「嗡」（2150、4150）挖掉
    cut = lambda x, a, b: shape(x[n_(a):n_(b)], (0, 0), (3.2, 1), (9, .5), (b - a, 0))   # 咬合的包络：来得快、散得慢
    B = [cut(bite[0], 9, 31), cut(bite[1], 8.5, 30), cut(bite[2], 18, 36), cut(bite[2], 44, 63)]
    W = [shape(flat(hp(w, 1900))[n_(a):n_(a + 52)], (0, 0), (5, 1), (24, .62), (51, 0)) for w, a in ((wire[0], 22), (wire[1], 25), (wire[1], 50), (wire[0], 32))]
    skin = [shape(np.r_[z, z[::-1]], (0, 1), (900, 1)) for z in (zipp[0][n_(25):n_(95)], zipp[1][n_(70):n_(165)])]   # 取拉链中间最匀的一段，正着接反着，够长

    # flint：0 到 110 毫秒齿距从 10 收到 5 毫秒，手劲在四分之三处最足；110 毫秒火石崩开，细屑散到 150 以后，亮的先没、身子后没。
    for i in range(4):
        push = lambda u: (.32 + .60 * np.sin(np.pi / 2 * min(1, u / .78)) ** 1.5) * (1 - .22 * max(0, u - .78) / .22)
        w, at = wheel(220, 5, 109, 10.4 - i * .3, 4.9 + i * .12, R[i], 21 + i, push); z = follow(to(speed(zipp[i % 2], (1.06, 1.25, .96, 1.36)[i])[:n_(116)], 220), at)
        hand = curve(220, (0, 0), (14, .42), (82, 1), (108, .9), (150, 0), (220, 0))                     # 拇指的快慢
        steel = body(w, ((390 + 25 * i, 16, 2), (710 + 40 * i, 11, 0), (1530 - 50 * i, 8, 0), (2450 + 90 * i, 3.5, -5)), 220)[:len(w)]   # 小钢壳轻轻跟着响，余音十毫秒就没了
        bed = glow(bell(hp(to(skin[i % 2], 220), 700), 2300, 4, .7), .4 + .6 * hand, 3200) * hand          # 齿和齿之间不许死寂：皮肤和滚花一直贴着，垫一层很淡的、连着的擦
        fine = follow(to(shape(np.r_[np.zeros(n_(44)), wire[i % 2][n_(18):n_(92)]], (0, 0), (40, 0), (98, 1), (118, 0)), 220), at, .4)   # 火石越磨越快，粉越来越细：从半路慢慢进来
        teeth_ = cased(mix(220, (tame(level(glow(w, .45 + .55 * hand), -20)), 0, 0), (level(fine, -20), 0, -8), (level(steel, -20), 0, -8)), (-9, -9, -8, -6.5)[i])
        fire = spark(220, 107.5, (B[i], B[(i + 2) % 4]), W[i], R[(i + 1) % 4], 31 + i, n=26, spread=19, last=60, dust=1.9, second=.5, crumb=.42)
        fire = scatter(shelf(bell(bell(fire, 2500, 7.5, .6), 6500, -2.5, .8), 8200, -11) * curve(220, (0, 0), (107, 0), (113, 1), (220, 1)), 116, (60, 44, 28))
        y = mix(220, (blunt(teeth_, 2.5), 0, 0), (lp(level(z, -20), 6000), 0, -8), (level(bed, -20), 0, -13), (level(fire, -20, 20), 0, 1.8))
        save("flint", i, finish(soften(y, .35, .5, 8), 220, -20, 60))

    # roll：慢慢拨一小段，六七颗齿从指腹上过去。齿磨得更圆，中间垫一层皮肤擦过滚花的细颗粒。
    # 会连着播很多次，所以四份是四种拨法：早早使劲再松、匀匀地带过去、越拨越快、先快后慢顿一下。头尾都是软的，尾巴上留一点皮肤还贴着的细擦，接得住下一份。
    way = (((9.8, 10.6), ((0, 0), (9, .34), (30, 1), (60, .66), (86, .26), (109, 0))), ((11.3, 10.8), ((0, 0), (10, .30), (36, .84), (64, .92), (88, .32), (109, 0))),
           ((11.6, 8.4), ((0, 0), (12, .26), (40, .62), (66, 1), (86, .40), (109, 0))), ((8.8, 11.6), ((0, 0), (8, .40), (27, .90), (46, .62), (63, .86), (88, .26), (109, 0))))
    for i, ((first, last), grip) in enumerate(way):
        hand = curve(110, *grip); w, at = wheel(110, 5 + (0, 2.5, 1, 1.5)[i], 90, first, last, R[(i + 2) % 4], 51 + i, lambda u: 1, pitch=(1.02, 1.1), uneven=1.8, short=.9)
        s = follow(rub(110, ((0, 0), (40, .8), (104, .5), (110, 0)), (1300, 4600), .8, 1400, 61 + i), at, .45); z = follow(to(speed(zipp[i % 2], .9 + .07 * i)[n_(18):n_(108)], 110), at, .25); bed = bell(hp(to(skin[(i + 1) % 2][n_(9 * i):], 110), 600), 2200, 3, .7)
        y = mix(110, (cased(tame(level(glow(w, .4 + .6 * hand), -20)), -3), 0, 0), (cased(level(s, -20), -3), 0, -8), (lp(level(z, -20), 4500), 0, -11)); y = blunt(soften(y, .5, .4, 8), 2.6) * hand   # 先磨圆再上手劲的曲线，不然尾巴上那颗齿会被抬起来
        y = y + lp(level(bed, -20), 7000)[:len(y)] * db(-14) * hand ** .5
        save("roll", i, finish(scatter(shelf(y, 5200, 2.5), 76 + (0, 4, 4, 2)[i], (40, 30, 22)), 110, -20, 24, 3.2))

    # stone：手指慢慢拨到头，火石轻轻崩一下。比 flint 里的火星更小、更短、更暗：只咬一口，没有第二撮，碎屑只剩三五粒。
    for i in range(3):
        w, at = wheel(80, 1, 8, 4.4, 3.6, R[(i + 1) % 4], 71 + i, lambda u: .6 + .4 * u, pitch=(1.05, 1.15))
        nip = spark(80, 3.5, (shape(B[(i + 1) % 4], (0, 1), (4.5, 1), (10, .45), (22, 0)), B[i]), W[(i + 2) % 4], R[i], 81 + i, n=6, spread=8, last=28, dust=.62, second=.10, crumb=.24)
        nip = scatter(shelf(bell(bell(nip, 2500, 4, .8), 7000, -3, .8), 8500, -9), 7, (24, 16, 10.5))
        ring = bp(body(w, ((1180 + 90 * i, 8, 0), (2150 - 80 * i, 6, 0)), 80), 1600, .6)
        y = mix(80, (cased(tame(level(w, -20, 20)), -7), 0, -4), (level(nip, -20, 20), 0, 0), (level(ring, -20, 20), 0, -11))
        save("stone", i, finish(soften(y, .4, .5, 8), 80, -21, 40, 3.2))
