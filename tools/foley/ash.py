"""烟灰缸这一组：ash（烟灰落下碎开）、stub_glass / china / brass / tin（把烟头按灭捻两下）、bead（捏破滤嘴里的小爆珠）。
思路：声音的底子全是真录音剪下来的。烟头是纸和干烟丝，所以用干树叶、揉纸、踩霜的录音；缸的材质不另外配一声「叮」，
而是拿真的玻璃杯、盘子、锅、小铁罐被碰的那一下当「身子」，把捻动的声音送进去过一遍，余音按手指压住的样子收得很短，所以材质只在底下透出来。"""
from kit import *
F = "/tmp/lib/game-sfx-skill/packs/foley/"; M = "/tmp/lib/game-sfx-skill/packs/motion/"; C = "/tmp/lib/CC0-Public-Domain-Sounds/"
unit = lambda x: x / np.sqrt((x ** 2).sum())                       # 能量归一，当身子用的录音先统一大小
def dish(x, ir, t60): # 把 x 送进一件真东西里响一遍。ir 是那件东西被碰一下的录音，t60 是压住以后还剩多长余音
    t = np.arange(len(ir)) * 1000 / SR; h = ir * np.exp(-6.91 * t / t60); return signal.fftconvolve(x, unit(fade(h, .3, 10)))
def finish(x, ms, wet=-20, tail=150): # 放进同一间屋子，再在规定长度以内干净地散掉
    y = room(x, wet=wet, ms=tail)[:n_(ms)]; return fade(y, 1.5, min(70, ms * .3))
def onset(x): # 一份录音从它真正响起来的地方开始
    e = np.sqrt(np.convolve(x * x, np.ones(n_(1)) / n_(1), "same")); return x[max(0, int(np.argmax(e > e.max() * .25)) - n_(1)):]

# ---------- 缸的身子：四件真东西各碰一下 ----------
IR = dict(
    glass=onset(take("ash_ir_glass", M + "motion_jar_twist-01.wav", 505, 110)),     # 玻璃罐子磕了一下
    clear=onset(take("ash_ir_clear", F + "foley_glass_clink-03.wav", 20, 110)),     # 薄玻璃杯，只借一点清亮
    china=onset(take("ash_ir_china", M + "motion_plate_set-02.wav", 160, 110)),     # 盘子放下
    brass=onset(take("ash_ir_brass", C + "kenney_rpgaudio/Audio/metalPot1.ogg", 95, 160)),  # 厚金属锅
    tin=onset(take("ash_ir_tin", C + "Micro Pack - Small Can/Small Can - Dent 1.wav", 0, 110)))   # 小铁罐按瘪

# ---------- 按灭：纸和烟丝 ----------
# 一小撮干烟丝被压实、碾碎，最像的真录音是踩霜和踩硬雪：一团松脆的东西，低处是压实的闷声，上面是一粒一粒碎开。
# 但那是一只靴子，所以连着音高加快一点，把它缩成烟头那么大。纸的褶子另外从慢慢揉纸的录音里拿，垫得很轻，只给一点细节。
PRESS = [(F + "foley_frost_run-04.wav", 0, 90), (F + "foley_frost_run-01.wav", 0, 90), (F + "foley_frost_land-01.wav", 0, 90), (F + "foley_frost_run-02.wav", 4, 90),
         (F + "foley_frost_land-02.wav", 0, 90), (F + "foley_dirt_walk-02.wav", 0, 90), (F + "foley_frost_run-03.wav", 0, 90), (F + "foley_frost_walk-02.wav", 18, 90)]
CRUSH = [(F + "foley_hard_snow_walk-04.wav", 30, 320), (F + "foley_hard_snow_walk-02.wav", 60, 320), (F + "foley_frost_walk-01.wav", 20, 320), (F + "foley_hard_snow_walk-01.wav", 20, 320),
         (F + "foley_frost_walk-03.wav", 20, 320), (F + "foley_hard_snow_walk-03.wav", 90, 320), (F + "foley_frost_walk-04.wav", 40, 320), (F + "foley_hard_snow_walk-02.wav", 150, 320)]
FOLD = [(M + "motion_paper_crumple_long-01.wav", 180 + 170 * k, 160) for k in range(8)]
def crumble(x, p=.7): # 跟 soften 反着来：把颗粒之间的沙沙底噪往下让，留出一粒一粒的空隙，这样才不是一团均匀的噪声
    f = np.sqrt(np.convolve(x * x, np.ones(n_(2.5)) / n_(2.5), "same")); s = np.sqrt(np.convolve(x * x, np.ones(n_(40)) / n_(40), "same")); return x * np.clip(f / np.maximum(s, 1e-7), .05, 1.7) ** p

# 烟头是软的。纸和烟丝被压扁，声音应该待在 400 到 3000 赫兹，再往上一路斜着暗下去，7 千以上只剩一点空气。
# 八段录音各有各的明暗，先都往这条线上靠一靠，两份才像同一只手做的，材质的差别也才看得出来。
SOFT = ((200, -17), (315, -9), (500, -3), (800, 0), (1300, 0), (2000, -3), (3000, -7), (4500, -12), (6500, -17), (9000, -25), (13000, -38))
def like(x, target=SOFT, much=.85, most=14): # 把一段声音的明暗（三分之一倍频程）往 target 上靠，much 靠多少，most 最多动几分贝
    N = len(x) + n_(40); X = np.fft.rfft(x, N); f = np.fft.rfftfreq(N, 1 / SR); hz = 160 * 2 ** (np.arange(20) / 3)
    have = np.array([10 * np.log10((abs(X[(f >= h / 1.19) & (f < h * 1.19)]) ** 2).sum() + 1e-12) for h in hz]); want = np.interp(np.log(hz), np.log([t[0] for t in target]), [t[1] for t in target])
    k = (hz > 400) & (hz < 3000); g = want - have; g -= g[k].mean(); g = np.clip(g * much, -most, most); G = np.interp(np.log(np.maximum(f, 1)), np.log(hz), g); return np.fft.irfft(X * db(G), N)[:len(x)]
def by_hand(x, *points): # 手越快越亮：低处跟着手走，越高的地方越晚起、越早收，所以两头都是斜着淡出去，不是一刀
    v = curve(len(x) * 1000 / SR, *points)[:len(x)]; N = len(x) + n_(40); X = np.fft.rfft(x, N); o = np.log2(np.maximum(np.fft.rfftfreq(N, 1 / SR), 1)); cut = np.log2([700, 1500, 2900, 5200, 8500]); y = np.zeros(len(x)); rest = np.ones(len(o))
    for c, p in zip(list(cut) + [99], (.9, 1.2, 1.7, 2.4, 3.3, 4.5)):
        u = np.clip((o - c) / .7 + .5, 0, 1); keep = rest * (1 - u * u * (3 - 2 * u)); rest = rest - keep; y += np.fft.irfft(X * keep, N)[:len(x)] * v ** p
    return y

# 动画里碰到缸底那一帧开始响：先压住（十几毫秒），手腕顺势拧过去，再拧回来的时候最快是两百毫秒左右，力气已经松了。
# 第一下是加力、顿一顿、碾过去再松；第二下轻得多，来得慢、散得也慢。
TWIST = [(0, 116, ((0, 0), (16, .22), (36, 1), (50, .6), (62, .66), (90, .2), (116, 0))), (92, 122, ((0, 0), (22, .3), (44, 1), (62, .5), (84, .3), (122, 0)))]
def twist(k, which):
    at, ms, hand = TWIST[which]; crush = crumble(speed(level(take("ash_crush%d" % k, *CRUSH[k]), -20), 1.42))[n_(at):n_(at + ms)]; fold = crumble(level(take("ash_fold%d" % k, *FOLD[k]), -20), .9)[n_(at * .35):n_(at * .35 + ms)]
    return level(soften(by_hand(like(soften(mix(ms, (crush, 0, 0), (fold, 0, -9)), .6, .6, 10)), *hand), .5, 1.5, 22), -20)

# 缸的材质不喊出来。每件真东西只留它自己那几个响的地方（800 到 4000 赫兹之间各不相同），垫在纸声底下：
# 玻璃清，一处在 1.3 千、一处在 3.8 千；瓷紧，在 2.1 千和 3 千；铜厚，在 460 和 840，余音长一点；马口铁空，在 1.5 千和 2.7 千，低处没有身子。
def stub(name, i, k, ir, t60, g, modes, low_, press=-1):
    squash = lp(soften(speed(level(take("ash_press%d" % k, *PRESS[k]), -20), 1.2), .6), 2400); squash = level(by_hand(like(squash, much=.6), (0, 0), (13, 1), (30, .55), (64, 0)), -20)
    dry = lp(bell(mix(262, (squash, 2, press), (twist(k, 0), 44, -3)), 3300, -2, .8), 9500)
    under = dish(mix(262, (squash, 2, press + 1), (twist(k, 0), 44, -4)), ir, t60)
    for hz, d in modes: under = bell(under, hz, d, 2.2)
    under = lp(hp(under, 320), 6500)[:n_(292)]; x = low(mix(210, (dry, 0, 0), (level(under, -20), 0, g)), 420, low_)   # 元梁以前定过：掐灭只留第一下，不要反复碾
    save("stub_" + name, i, finish(drive(x, 1.1), 230))   # 只把最尖的几根压圆，强弱不动

for i in range(2):
    stub("glass", i, i, unit(IR["glass"]) + 1.1 * np.r_[unit(IR["clear"]), np.zeros(9999)][:len(IR["glass"])], 58, -5, ((700, -8), (1320, 4), (3000, -3), (3850, 7)), -2)
    stub("china", i, 2 + i, IR["china"], 42, -5, ((1000, -6), (2100, 5), (3060, 1)), 0)
    stub("brass", i, 4 + i, IR["brass"], 95, -5, ((460, -4), (850, 5), (1000, 2), (1700, -3), (3600, -10)), 2)
    stub("tin", i, 6 + i, IR["tin"], 34, -4, ((464, -10), (1500, 4), (2750, 5)), -5)

# ---------- 一截烟灰掉下来碎开 ----------
def grain(x, at, ms=9, a=1.6): return fade(x[n_(at - 1.5):n_(at - 1.5) + n_(ms)], a, ms * .7)   # 从真录音里拈一小粒，起头揉软
def ticks(x, n, gap=8): # 找出一段录音里最清楚的 n 粒
    e = np.sqrt(np.convolve(x * x, np.ones(n_(2)) / n_(2), "same")); out = []
    for p in np.argsort(e)[::-1]:
        t = p * 1000 / SR
        if all(abs(t - q) > gap for q in out) and 4 < t < len(x) * 1000 / SR - 16: out.append(t)
        if len(out) == n: break
    return out
DUST = [(F + "foley_crumple-02.wav", 0, 330), (F + "foley_leaves_walk-01.wav", 130, 330), (M + "motion_paper_crush-03.wav", 430, 330)]
SNOW = [(F + "foley_snow_walk-02.wav", 120, 80), (F + "foley_snow_walk-01.wav", 150, 80), (F + "foley_snow_walk-03.wav", 120, 80)]
FALL = [(25, 37, 54, 82, 121), (24, 41, 50, 77, 112), (27, 36, 59, 88, 127)]   # 每一粒落下的时刻，越来越稀
# 灰比纸还轻，几乎没有声音：先是整截软软地坐下去，那是一小口闷的气；再散开五粒，一粒比一粒轻、一粒比一粒暗，起头都揉圆，没有一粒是「嗒」。
GREY = ((200, -26), (400, -10), (700, -2), (1500, 0), (2500, -2), (4000, -6), (6000, -11), (9000, -20), (13000, -40))   # 干、轻，所以比烟头亮一点点，低处几乎没有
for i in range(3):
    r = np.random.default_rng(40 + i); d = soften(take("ash_dust%d" % i, *DUST[i]), .9, .5, 8); at = ticks(d, 5); r.shuffle(at); t = np.array(FALL[i])
    puff = by_hand(hp(like(soften(level(speed(take("ash_snow%d" % i, *SNOW[i]), 1.15), -20), .8), GREY), 380), (0, 0), (15, 1), (28, .38), (56, 0))
    g = -5 - 12 * (t - 24) / 100 + r.normal(0, 1, 5); dust = mix(200, *[(lp(level(grain(d, a, 13, 3), -24, 6), 6500 - 30 * q), q, v) for a, q, v in zip(at, t, g)])
    x = mix(200, (level(puff, -20), 6, 0), (like(dust, GREY, .9), 0, 2)); x = x + .25 * np.r_[dish(x, IR["china"], 22), np.zeros(99)][:len(x)]   # 缸底，一点点回应
    save("ash", i, finish(drive(soften(x, .4, .8, 14), 1.1), 236, -18, 130))

# ---------- 捏破小爆珠 ----------
# 真的是湿泥里冒出来的小泡破掉的那一下，本来就是闷的、带水的。三个泡大小不一样，先调到差不多大（六百多赫兹），才是同一颗珠子。
# 光有泡会像水滴，所以破之前棉芯先被捏紧一点点，破的时候也有棉芯的闷声裹着；高处压下去，只留一点点湿的细响。
POP = [(F + "foley_mud_drop-02.wav", 33, 34), (F + "foley_mud_drop-03.wav", 53, 34), (F + "foley_mud_pop-05.wav", 73, 34)]
WET = [(F + "foley_ooze-02.wav", 268, 80), (F + "foley_mud_drop-03.wav", 118, 80), (F + "foley_ooze-01.wav", 90, 80)]
COTTON = ((200, -14), (350, -4), (600, 0), (1000, -3), (1700, -9), (3000, -17), (5000, -26), (9000, -40)); DAMP = ((250, -20), (600, -6), (1200, 0), (2500, -3), (4500, -9), (7000, -18), (11000, -36))
def bubble(x): # 三个泡用同一个起落：六毫秒鼓起来，二十几毫秒散掉。响的那一点对齐，手感才一样
    e = np.sqrt(np.convolve(x * x, np.ones(n_(3)) / n_(3), "same")); x = np.r_[np.zeros(n_(8)), x, np.zeros(n_(40))]; return shape(x[int(e.argmax()):][:n_(40)], (0, 0), (7, 1), (13, .75), (22, .22), (38, 0))
for i in range(3):
    pop = soften(speed(take("ash_pop%d" % i, *POP[i]), (.60, 1.04, 1.08)[i]), .6, .8, 9); pop = lp(lp(hp(bubble(pop), 260), 2600), 4200)
    wad = like(soften(speed(level(take("ash_press%d" % i, *PRESS[i]), -20), 1.1), .8), COTTON); wad = level(by_hand(wad, (0, 0), (9, .35), (15, 1), (26, .4), (50, 0)), -20, 12)
    wet = level(by_hand(like(soften(level(take("ash_wet%d" % i, *WET[i]), -20), .8), DAMP), (0, 0), (18, 1), (38, .4), (74, 0)), -20)
    x = like(mix(112, (level(pop, -20, 12), 8, 0), (wad, 2, -5), (hp(wet, 500), 24, -19)), COTTON, .55)
    save("bead", i, finish(drive(x, 1), 138, -22, 110))
