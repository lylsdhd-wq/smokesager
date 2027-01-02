"""dish 组：烟灰缸滑进来（dishGlide_*，850 毫秒）和停稳（dishLand_*）。
画面上盘子走的是 900 毫秒的三次缓出，手的速度就是 (1-t) 的平方：一开头最快，半路已经只剩四分之一，最后两百毫秒几乎没在动。
1. 滑动：真的摩擦录音像一张纹路，快的时候读得快，慢的时候读得慢，所以拿速度去控制「读录音的快慢」，颗粒自己越走越疏、越走越暗；音量和高频再跟着收。
   录音里固定的那些共振先压平（plain），不然读慢的时候它们会一起往下掉，像磁带停机。
2. 分得出来：底子都是真的拖动声，再让它带动那样东西自己的真实余音（玻璃、盘子、锅盖、易拉罐的碰触录音）。余音压到十几毫秒，
   只染颜色，不成调。第一版玻璃那两条贯穿全程的横线（7.5 千和 9 千）就是玻璃余音太长，被摩擦一直吹着响。
3. 停稳：是「坐下」不是「敲」。沉的那层切掉低处只留一点分量，里面垫三十毫秒同一种料子的摩擦，第二下是另一边底沿轻轻坐实。"""
from kit import *
LIB = "/tmp/lib/CC0-Public-Domain-Sounds/"; PK = "/tmp/lib/game-sfx-skill/packs/"
FULL, GO = 900, 850
v_ = lambda ms=GO: np.clip(1 - np.arange(n_(ms)) * 1000 / SR / FULL, 0, 1) ** 2

def smooth(x, ms): k = np.hanning(n_(ms) | 1); return np.sqrt(np.maximum(np.convolve(x * x, k / k.sum(), "same"), 1e-14))
def around(P, o): # 频谱上每一点左右各半个 o 倍频程的平均
    k = np.arange(len(P)); c = np.r_[0, np.cumsum(P)]; a = np.maximum(1, (k * 2 ** (-o / 2)).astype(int)); b = np.minimum(len(P), np.maximum(a + 1, (k * 2 ** (o / 2)).astype(int) + 1)); a = np.minimum(a, b - 1); return (c[b] - c[a]) / (b - a)
def mineq(x, G, N=8192): # 按想要的幅度做一个最小相位的滤波：不会在声音前面带出回声
    c = np.fft.irfft(np.log(np.maximum(G, 1e-4)), N); c[1:N // 2] *= 2; c[N // 2 + 1:] = 0; h = np.fft.irfft(np.exp(np.fft.rfft(c)), N)[:N // 2]; return signal.fftconvolve(x, h)[:len(x)]
def tame(x, amt=.5, o=.5, N=8192): # 碰撞声里一条条特别尖的泛音，按比例削矮；amt 是削掉多少（按分贝算）
    X = abs(np.fft.rfft(x, N)) ** 2; return mineq(x, np.minimum(1, around(X, o) * 1.2 / np.maximum(X, 1e-14)) ** (amt / 2), N)
def plain(x, o=.5, N=2048): # 摩擦声里固定的共振和电流声压平，只留下大致的明暗
    _, P = signal.welch(x, SR, nperseg=N); return mineq(x, np.clip(around(P, o) / np.maximum(P, 1e-16), .02, 4) ** .5, N)
BAND = np.array([0, 250, 700, 2000, 5000, 9000, 16000.])
def unline(x, amt=.9): # 叠完以后还有哪条细线比左右高，就只削那条，别的不动
    _, P = signal.welch(x, SR, nperseg=1024); return mineq(x, np.minimum(1, around(P, .3) * 1.3 / np.maximum(P, 1e-16)) ** (amt / 2), 1024)
def toward(x, want, amt=.8, most=9, again=3): # 六个频段的比例往想要的样子推。几份变体、五样东西放在一起才像同一间屋子里的
    N = 8192; X = abs(np.fft.rfft(x * np.r_[np.ones(len(x) - 64), np.linspace(1, 0, 64)], max(N, len(x)))) ** 2; f = np.fft.rfftfreq(max(N, len(x)), 1 / SR); have = np.array([10 * np.log10(max(X[(f >= a) & (f < b)].sum() / X.sum(), 1e-9)) for a, b in zip(BAND, BAND[1:])])
    d = np.clip((np.array(want) - have) * amt, -2 * most, most); mid = np.log2([160, 420, 1200, 3200, 6700, 11500]); g = np.fft.rfftfreq(N, 1 / SR); y = mineq(x, db(np.interp(np.log2(np.maximum(g, 20)), mid, d)), N); return toward(y, want, amt, most, again - 1) if again else y
def even(x, ms=110, grain=.9, gms=4, lo=1200):
    """把录音里那只手的快慢抹平，只留下纹路；grain 把纹路里的颗粒拎出来，高处拎得多，低处几乎不动，所以是一粒一粒的细磨，不是一团嘶声。"""
    e = smooth(x, ms); y = x / np.maximum(e, e.max() * .03); a = lp(y, lo); b = y - a; r = smooth(b, gms) / smooth(b, 60); q = smooth(a, 9) / smooth(a, 80); return a * np.clip(q, .3, 2) ** .25 + b * np.clip(r, .2, 2.4) ** grain
def join(*xs, over=45): # 几段拖动首尾等功率接起来
    out = xs[0]; k = n_(over); u = np.linspace(0, np.pi / 2, k)
    for x in xs[1:]: out = np.r_[out[:-k], out[-k:] * np.cos(u) + x[:k] * np.sin(u), x[k:]]
    return out
def scan(x, v, slow, fast): # 按速度去读这段纹路
    at = np.cumsum(slow + (fast - slow) * v ** .5); at = at % (len(x) - 2); return np.interp(at, np.arange(len(x)), x)
def dim(x, fc, order=1.3): # 会动的低通：fc 是每个采样点的截止频率
    f, t, Z = signal.stft(x, SR, nperseg=256, noverlap=192); c = np.interp(t * SR, np.arange(len(fc)), fc); _, y = signal.istft(Z / (1 + (f[:, None] / c[None]) ** (2 * order)) ** .5, SR, nperseg=256, noverlap=192); return np.r_[y, np.zeros(len(x))][:len(x)]
def ring(hit, t60, lo=700, hi=9000): # 一件东西自己的余音，贴着桌面所以很快被压住
    h = tame(hit[int(abs(hit).argmax()):], .9); t = np.arange(len(h)) / SR; h = lp(hp(h, lo), hi) * np.exp(-6.91 * t / (t60 / 1000)); return h / np.sqrt((h * h).sum())
def calm(x, top=1.8, ms=4, over=150): # 走到一半突然「嗒」一下的那些硬点压回去：再响也只许比四周高三到五分贝。低中高三截分开压，不然低处一大，高处的硬点就漏过去了
    k = np.hanning(n_(over) | 1); a = lp(lp(x, 1100), 1100); c = hp(hp(x, 3600), 3600); y = np.zeros(len(x))
    for b in (a, x - a - c, c): e = np.log(smooth(b, ms)); y += b * np.exp(-np.maximum(0, e - signal.fftconvolve(np.pad(e, len(k) // 2, "edge"), k / k.sum(), "valid") - np.log(top)))
    return y
def steady(x, ms=100, k=.95): return x / smooth(x, ms) ** k   # 几层叠起来以后再把大起伏抹平一次，强弱就只听手的速度
def grains(x, k=1.6): # 只留下摩擦里那些「磕到一下」的瞬间，平的地方让开。余音由它们带动，才不会变成一条一直吹着的哨音
    e = smooth(x, 4); s = smooth(x, 60); return x * np.clip(e / s, 0, 2.5) ** k
def sway(ms, seed, d=1.2): # 桌面不会处处一样滑，底下总有轻一点重一点：每秒六七次。开头那一下不许被它压住
    r = np.random.default_rng(seed).normal(0, 1, n_(ms) + 16000); y = signal.sosfiltfilt(signal.butter(2, 6.5, fs=SR, output="sos"), r)[8000:8000 + n_(ms)]; return db(d * y / y.std() * np.clip(np.arange(len(y)) / n_(160), 0, 1))
def glide(bed, ir, wet, slow, fast, top, end, want, power=.9, air=-21, dust=None, seed=1, top_=1.8):
    """bed 是拖动的纹路，ir 是那样东西的余音，dust 是偶尔硌到的细小硬点（录音, 分贝）。slow 和 fast 是停下和最快时读纹路的速度，top 和 end 是最快和停下时的亮度，want 是六个频段想要的比例。"""
    v = v_(); x = level(scan(bed, v, slow, fast), -20); g = grains(x)
    if dust: q = level(soften(scan(dust[0], v, slow, fast), .9, .6, 30), -20); x = x + q * db(dust[1]); g = g + q * db(dust[1] + 4)
    r = level(signal.fftconvolve(g, ir)[:len(x)], -20); m = sway(GO, seed) * v ** power * (1 + .5 * np.exp(-np.arange(n_(GO)) / n_(100))); x = toward(steady(calm(unline(x + r * db(wet)), top_)) * m, want); x = dim(x, end + (top - end) * v ** .6)
    k = np.ones(len(x)); a = n_(28); k[:a] = np.sin(np.linspace(0, np.pi / 2, a)) ** 2; z = n_(160); k[-z:] = np.cos(np.linspace(0, np.pi / 2, z)) ** 2   # 28 毫秒里柔和进来，最后散掉
    return fade(room(x * k, air, 150)[:n_(GO)], 2, 90)

# ---- 录音 ----
M = PK + "motion/motion_"; PEN = LIB + "bb - Books, Paper, Writing (Jan 2021)/Pen Cap Lines "; CAN = LIB + "Micro Pack - Small Can/Small Can - "
tray1 = take("dish_tray1", M + "tray_slide-01.wav", 150, 800); tray2 = take("dish_tray2", M + "tray_slide-02.wav", 300, 690)       # 厨房里推拉托盘：沉、宽、匀
cap = [take("dish_cap%d" % i, PEN + "%d.wav" % f, a, d) for i, (f, a, d) in enumerate(((1, 1250, 290), (1, 2485, 290), (2, 805, 270), (2, 2465, 230)))]   # 硬笔帽在纸上拖：细、干，只取每一笔走稳的中段
knockA = take("dish_knockA", M + "glass_knock-02.wav", 241, 130); knockB = take("dish_knockB", M + "glass_knock-02.wav", 691, 130)   # 厚玻璃被碰一下：闷而实，没有杯子的叮
sweep = take("dish_sweep", M + "plate_sweep-01.wav", 290, 320)                # 盘子底真的在桌上蹭过去：瓷自己的细磨
wood = take("dish_wood", PK + "foley/foley_wood_shift-03.wav", 0, 330)        # 拖动木件，只要它的低处
run = take("dish_run", M + "metal_drawer-01.wav", 40, 500)                    # 铁皮抽屉在轨上走
can = take("dish_can", CAN + "Drag on Tile.wav", 775, 270)                    # 小铁罐在瓷砖上拖
grit = take("dish_grit", PK + "foley/foley_stone_roll-03.wav", 0, 640)        # 小石子滚过硬面：当作桌上偶尔硌到的一粒
glass4 = take("dish_glass4", LIB + "100-CC0-SFX/glass_04.ogg", 90, 200); clink = take("dish_clink", PK + "foley/foley_glass_clink-01.wav", 0, 145)   # 玻璃相碰
ice1 = take("dish_ice1", M + "ice_glass-01.wav", 28, 45); ice2 = take("dish_ice2", M + "ice_glass-02.wav", 18, 40)   # 冰块碰到装着水的玻璃杯：又薄又小，水把余音压住，跟装着酒的高脚杯最像
plateA = take("dish_plateA", M + "plate_set-01.wav", 5, 200); plateB = take("dish_plateB", M + "plate_set-02.wav", 160, 180)   # 餐盘放在木桌上
lid = take("dish_lid", M + "pan_lid-03.wav", 380, 260); lidB = take("dish_lidB", M + "pan_lid-01.wav", 405, 260)             # 厚锅盖，借它金属的密
tapA = take("dish_tapA", CAN + "Tap on Tile.wav", 215, 200); tapB = take("dish_tapB", CAN + "Tap on Tile.wav", 560, 240)     # 小铁罐轻放在瓷砖上
bell1 = take("dish_bell1", M + "dumbbell_set-03.wav", 232, 220); bell2 = take("dish_bell2", M + "dumbbell_set-01.wav", 45, 220)   # 哑铃放回木地板，只要它的分量

# ---- 滑动 ----
pv = lambda x: even(plain(x))
TRAY = join(even(calm(plain(tray1), 1.3)), even(calm(plain(tray2), 1.3))); CAPS = join(*[pv(hp(c, 250)) for c in cap]); SWEEP = pv(hp(sweep, 700)); SWEEP = join(SWEEP, SWEEP[::-1], SWEEP); RUN = join(pv(hp(run, 380)), pv(hp(run, 380))[::-1]); WOOD = pv(wood); WOOD = join(WOOD, WOOD[::-1], WOOD)
def blend(*parts): m = min(len(x) for x, _ in parts); return sum(level(x[:m], -20) * db(g) for x, g in parts)
B_glass = blend((TRAY, 0), (join(CAPS, CAPS[::-1]), -3)); B_china = blend((CAPS, 0), (SWEEP, -3)); B_brass = blend((join(even(calm(plain(shelf(tray1, 6000, -9)), 1.35), grain=.45), even(calm(plain(shelf(tray2, 6000, -9)), 1.35), grain=.45)), 0), (WOOD, -8)); B_tin = blend((RUN, 0), (join(pv(hp(can, 300)), pv(hp(can, 300))[::-1], pv(hp(can, 300)), pv(hp(can, 300))[::-1]), -5)); B_goblet = blend((SWEEP, 0), (CAPS[::-1], -1))
save("dishGlide_glass", 0, glide(B_glass, ring(bell(glass4, 7476, -14, 3), 14, 1500, 6500), -9, .55, 1.05, 9500, 1500, (-12, -9, -3.5, -5, -12, -21), dust=(grit, -17), seed=23, top_=1.3))
save("dishGlide_china", 0, glide(B_china, ring(plateB, 14, 900, 8000), -7, .6, 1.1, 10500, 1900, (-22, -11, -3.5, -4.5, -10, -18), dust=(grit, -15), seed=1))
save("dishGlide_brass", 0, glide(B_brass, ring(lid, 34, 600, 5000), -7, .5, .9, 6500, 1200, (-10, -6.5, -3, -7.5, -16, -27), seed=20, top_=1.35))
save("dishGlide_tin", 0, glide(B_tin, ring(bell(bell(tapB, 2468, -8, 5), 4890, -8, 6), 24, 500, 9000), -5, .6, 1.1, 10000, 1700, (-19, -7, -3.5, -5.5, -11, -19), dust=(grit, -14), seed=19))
save("dishGlide_goblet", 0, glide(B_goblet, ring(ice1, 16, 1800, 9000), -10, .65, 1.15, 10500, 2200, (-34, -16, -4, -4, -9, -17), power=1.05, dust=(grit, -14), seed=9))

# ---- 停稳 ----
def land(ms, scuff, want, *layers, air=-20, rest=34):
    """layers：(录音, 第几毫秒到, 分贝, 余音, 低切, 高切, 磨圆, 泛音削多少)。scuff 是（同一种料子的摩擦, 从第几毫秒取, 分贝），跟主体一起来、rest 毫秒散掉。"""
    y = np.zeros(n_(ms))
    for x, at, g, t60, lo, hi, s, cut in layers:
        x = tame(x, cut); p = int(abs(x).argmax()); x = x[max(0, p - n_(2.5)):]; x = soften(lp(hp(x, lo), hi), s, .6, 9); t = np.arange(len(x)) / SR; x = fade(x * np.exp(-6.91 * np.maximum(t - .006, 0) / (t60 / 1000)), 2, 20); x = level(x, -20, 20); a = n_(at); k = min(len(x), len(y) - a); y[a:a + k] += x[:k] * db(g)
    b, at, g = scuff; b = b[n_(at):n_(at + rest * 3.5)]; t = np.arange(len(b)) / n_(rest / 2.5); b = fade(level(dim(b, 1200 + 8800 * np.exp(-t / 1.6)) * np.exp(-t), -20, 20), 4, 30); y[:len(b)] += b * db(g); return fade(room(drive(soften(toward(y, want), .5, .5, 7), .9), air, 140)[:n_(ms)], 1.5, 60)
W = dict(glass=(-17, -9, -3.5, -5.5, -13, -26), china=(-25, -12, -3.5, -4.5, -12, -25), brass=(-15, -7.5, -3, -7.5, -17, -31), tin=(-26, -9, -3, -6.5, -12, -24), goblet=(-32, -14, -3.5, -5, -10, -23))
save("dishLand_glass", 0, land(200, (B_glass, 120, -7), W["glass"], (knockA, 0, 0, 48, 420, 7000, .85, .6), (plateA, 0, -7, 30, 900, 7000, .85, .7), (bell(glass4, 7476, -8, 4), 1, -19, 40, 1800, 6500, .9, .85), (knockB, 33, -17, 40, 500, 5000, .85, .6)))
save("dishLand_glass", 1, land(200, (B_glass, 460, -7), W["glass"], (knockB[n_(3):], 0, 0, 48, 420, 7000, .85, .6), (plateB, 0, -7, 30, 900, 7000, .85, .7), (clink, 1, -19, 40, 1800, 6500, .9, .85), (knockA, 27, -17, 40, 500, 5000, .85, .6)))
save("dishLand_china", 0, land(180, (B_china, 90, -8), W["china"], (plateA, 0, 0, 52, 500, 9000, .8, .6), (bell1, 0, -11, 45, 250, 1000, .8, .5), (plateB, 31, -16, 40, 700, 8000, .8, .5)))
save("dishLand_china", 1, land(180, (B_china, 380, -8), W["china"], (plateB, 0, 0, 52, 500, 9000, .8, .6), (bell2, 0, -11, 45, 250, 1000, .8, .5), (plateA, 36, -17, 40, 700, 8000, .8, .5)))
save("dishLand_brass", 0, land(220, (B_brass, 150, -8), W["brass"], (lid, 0, 0, 95, 420, 5500, .8, .5), (bell2, 0, -5, 65, 150, 1200, .8, .5), (lidB, 42, -16, 60, 500, 5000, .8, .5)))
save("dishLand_brass", 1, land(220, (B_brass, 330, -8), W["brass"], (lidB, 0, 0, 95, 420, 5500, .8, .5), (bell1, 0, -5, 65, 150, 1200, .8, .5), (lid, 33, -16, 60, 500, 5000, .8, .5)))
save("dishLand_tin", 0, land(240, (B_tin, 60, -9), W["tin"], (bell(tapA, 461, -6, 4), 0, 0, 85, 420, 9000, .85, .6), (tapB, 36, -16, 60, 500, 8000, .85, .6)))
save("dishLand_tin", 1, land(240, (B_tin, 300, -9), W["tin"], (drive(bell(tapB, 461, -6, 4), 1.5), 0, 0, 85, 420, 9000, .85, .6), (tapA, 44, -16, 60, 500, 8000, .85, .6)))
save("dishLand_goblet", 0, land(150, (B_goblet, 80, -6), W["goblet"], (bell(ice1, 1875, -9, 5), 0, 0, 18, 900, 8000, .9, .7), (bell(plateA, 1878, -6, 4), 0, -5, 20, 750, 2600, .85, .8), (clink, 2, -27, 24, 2000, 7000, .9, .7), rest=20, air=-23))
save("dishLand_goblet", 1, land(150, (B_goblet, 330, -6), W["goblet"], (ice2, 0, 0, 18, 900, 8000, .9, .7), (plateB, 0, -5, 20, 750, 2600, .85, .8), (glass4, 2, -27, 24, 2000, 7000, .9, .7), rest=20, air=-23))
