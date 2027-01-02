"""灭烟两声。claw：夫人五根薄钢爪横着一挥，切下带火的一小截。stub_wine：那一小截掉进红酒里熄灭。
跑一遍 python3 claw.py 就全部重做，录音剪好的片段在 src/claw_*.wav。"""
from kit import *
CC = "/tmp/lib/CC0-Public-Domain-Sounds/"; GS = "/tmp/lib/game-sfx-skill/packs/foley/"
KN = CC + "Micro Pack - Kitchen Knives/"; PC = CC + "Micro Pack - Paper Cutter/"; OW = CC + "Micro Pack - Organic Wooshes/"; WS = CC + "40-cc0-water-splash-slime-sfx/"
CUT = 88 # 程序里刀刃碰到烟的时刻

def dying(x, t60): return x * 10 ** (-3 * np.arange(len(x)) / SR * 1000 / t60) # 再多收一点余音
def round_(x, over=9, ms=3):
    """磨圆：先量出 20 毫秒里的平均有多响，超过它 over 分贝的尖，提前 ms 毫秒就慢慢让下去。增益是平滑的，所以只去掉硬，不去掉细节。"""
    e = np.sqrt(np.convolve(x * x, np.ones(n_(20)) / n_(20), "same")); g = np.minimum(1, np.maximum(e, e.max() * .05) * db(over) / np.maximum(abs(x), 1e-9)); w = n_(ms); pad = np.pad(g, w, mode="edge")
    g = np.lib.stride_tricks.sliding_window_view(pad, 2 * w + 1).min(1); h = np.hanning(2 * w + 1); return x * np.convolve(np.pad(g, w, mode="edge"), h / h.sum(), "valid")
def blade(x, k, swell, t60, seed=0):
    """一片刃的余音。取敲刀录音里「敲」已经过去、只剩刀身自己在颤的那一截，所以没有锵的一下；
    swell 毫秒里慢慢起来（刃是被烟带着颤的，不是被敲的）。k 大于 1 是比菜刀更窄更薄的刃，音更高更透明。"""
    y = dying(speed(x, k), t60); m = n_(swell); y[:m] *= np.sin(np.linspace(0, np.pi / 2, m)) ** 2; return fade(y, 0, 130)
def cool(x): # 余音的颜色：把最扎耳朵的 4 千赫兹让开，留 5 到 7 千赫兹的清冷，2 千多的那两三条线提一点，合起来是一把刃而不是一声哨子，再往上收几分贝，不然是玻璃碴
    x = hp(hp(x, 1300), 900); x = bell(x, 2500, 1.5, .9); x = bell(x, 4200, -5, 1.2); x = bell(x, 6000, -2.5, .9); return lp(shelf(x, 7300, -7), 11000, .6)

# 五片刃，每份用不同的几把刀、不同的起点；快慢差千分之几，叠在一起会很慢地闪，那就是「颤」
# 每行：名字、录音、从哪、多长、加快多少、几毫秒起来、余音、比第一片晚几毫秒、多响。五根指头一根接一根过去，所以一片比一片晚五六毫秒
BLADES = [
    [("tap3", KN + "Big Knife - Tap 3.wav", 24, 640, 1.172, 9, 1300, 0, 0), ("scr5", KN + "Small Knife - Scrape 5.wav", 506, 340, 1.02, 10, 1500, 5, -2), ("tap2", KN + "Big Knife - Tap 2.wav", 30, 640, 1.1742, 12, 1300, 11, -1), ("uns1", KN + "Big Knife - Unsheath 1.wav", 1408, 480, 1.1698, 13, 1400, 17, -2), ("clink", GS + "foley_tool_clink-01.wav", 104, 300, .94, 15, 1200, 24, -5)],
    [("tap2b", KN + "Big Knife - Tap 2.wav", 46, 640, 1.148, 10, 1300, 0, 0), ("scr3", KN + "Small Knife - Scrape 3.wav", 318, 340, .985, 9, 1500, 6, -2), ("tap1", KN + "Big Knife - Tap 1.wav", 34, 640, 1.1502, 13, 1100, 11, -1), ("uns2", KN + "Big Knife - Unsheath 2.wav", 1152, 360, 1.1455, 14, 1400, 18, -3), ("scr1", KN + "Big Knife - Scrape 1.wav", 534, 300, 1.21, 15, 1300, 24, -4)],
]
AIR = [("air0", OW + "Classic Swish 3.wav", 34, 84), ("air1", OW + "Classic Swish 1.wav", 36, 88)] # 挥动录音里最响的那一截
SLICE = [("slice0", PC + "Cut Paper 1.wav", 560, 90), ("slice1", PC + "Cut Paper 7.wav", 800, 90)]
NICK = [("nick0", PC + "Cut Paper 1.wav", 1304, 40, 9), ("nick1", PC + "Cut Paper 4.wav", 2752, 50, 17)]
LEAF = [("leaf0", GS + "foley_step_leaves-01.wav", 60, 60), ("leaf1", GS + "foley_crumple-02.wav", 20, 60)]

def wind(i):
    """薄刃破风。真的挥动录音拉长，去掉肚子，再分成五缕：五片刃一前一后差几毫秒，粗细不同，所以音色也各差一点。
    手是越来越快的，所以声音从听不见慢慢长出来，越快越亮；切到烟的那一下让开，切完还有一点带过去的风。"""
    nm, p, a, d = AIR[i]; w = stretch(hp(hp(take("claw_" + nm, p, a, d), 1100), 800), 3.6); w = w / np.sqrt(np.convolve(w * w, np.ones(n_(25)) / n_(25), "same") + 1e-12); w = w[n_(20):]; out = np.zeros(n_(300)) # 先压平，强弱重新按手的快慢给
    v = ((0, 0), (22, .05), (50, .26), (76, .85), (84, 1), (CUT + 4, .42), (CUT + 30, .30), (CUT + 80, .12), (CUT + 150, 0))
    for j, (hz, g) in enumerate(((2300, -7), (3300, -5), (4800, -2), (6600, 0), (8600, -4))):
        hz *= 1 + .05 * i; y = bp(w[n_(j * 3):][:n_(240)], hz, 1.5); y = y / y.std(); m = curve(len(y) * 1000 / SR, *v); m = m[:len(y)] ** (1 + .22 * j); out += mix(300, (y * m, j * 2.2, g))
    return out

def snick(i):
    """切：极薄极利的刃过一卷纸。不是砍，是「嗞」地滑过去：纸皮先被压一点，三毫秒里才切开，中间几粒烟丝，出来再过一层纸皮，一共十几毫秒。
    纸皮那两下原来是两根直上直下的尖，现在只当滑过去的那一下的一点边。"""
    nm, p, a, d, c = NICK[i]; k = take("claw_" + nm, p, a, d); k = lp(lp(hp(hp(k, 1400), 900), 7000), 9000)[n_(c - 3):]; k = soften(k, .8, .5, 10); k1 = shape(k, (0, 0), (5, 1), (8, .5), (14, 0)); k2 = shape(speed(k, 1.15), (0, 0), (3, 1), (6, .4), (12, 0))
    nm, p, a, d = SLICE[i]; s = speed(hp(hp(take("claw_" + nm, p, a, d), 800), 600), 1.35); s1 = shape(shelf(lp(hp(s, 3600), 9000), 6500, -4), (0, 0), (6, 1), (10, .75), (16, .25), (26, 0)); s2 = shape(bell(lp(s[n_(20):], 4200), 3200, -5), (0, 0), (7, .9), (12, .45), (21, .12), (32, 0))
    nm, p, a, d = LEAF[i]; lf = shape(lp(hp(speed(take("claw_" + nm, p, a, d), 1.4), 1600), 7500), (0, 0), (4, 1), (10, .6), (20, 0))
    x = mix(70, (level(k1, -20, 6), 0, -7), (level(s1, -20, 12), .5, 0), (level(s2, -20, 12), 1.5, -4), (level(lf, -20, 12), 4, -8), (level(k2, -20, 6), 10, -10)); return round_(shelf(x, 7000, -4), 7, 1.5)

def claw(i):
    ring = np.zeros(n_(900)) # 五片刃的余音，一片接一片醒过来
    for nm, p, a, d, k, sw, t60, late, g in BLADES[i]: ring += mix(900, (level(cool(blade(take("claw_" + nm, p, a, d), k, sw, t60)), -20), late, g))
    x = mix(700, (level(wind(i), -20, 20), 0, -10), (level(snick(i), -20, 12), CUT - 2, 0), (level(ring, -20), CUT + 1, -6.5))
    return room(round_(x, 8), -18, 200, 5600, 11 + i)[:n_(720)]

LD = GS + "foley_water_land-0%d.wav"; WD = GS + "foley_water_drop-0%d.wav"; LB = WS + "loop_bubbles_1.ogg"
# 一滴：录音里音高很稳的单个水珠（不是往上滑的那种），加快以后个头就小了。每行：录音、从哪、多长、加快多少
DROP = [("drop0", WD % 2, 152, 78, 1.45), ("drop1", CC + "100-CC0-SFX/plop_02.ogg", 102, 100, 1.95), ("drop2", LD % 3, 260, 90, 1.75)]
TOUCH = [("touch0", WD % 1, 0, 30), ("touch1", WD % 2, 0, 30), ("touch2", LD % 1, 8, 30)] # 纸卷碰到酒面那一点点湿的接触
HISS = [("hiss0", GS + "foley_hiss-02.wav", 40, 200, WS + "splash_01.ogg", 330), ("hiss1", GS + "foley_hiss-01.wav", 24, 200, WS + "splash_01.ogg", 560), ("hiss2", GS + "foley_hiss-02.wav", 150, 200, WS + "splash_01.ogg", 430)]
# 气泡。每行：录音、从哪、多长、开头多少赫兹、结尾多少赫兹、第几毫秒冒出来、多响、最高留到多少赫兹。
# 录音里的气泡个个都往上滑，卡通就卡通在这里。所以先量出它每一刻的音高，边放边变速把滑音抵平，再给它一点点自己的走向：多数微微往下，一份里最多一粒微微往上。
BUB = [[(LB, 1232, 50, 1680, 1560, 121, -13, 2600), (WD % 2, 178, 34, 1190, 1180, 172, -17, 2200), (LB, 1110, 50, 1900, 2060, 251, -21, 2400)],
       [(LB, 1110, 50, 1380, 1300, 116, -13, 2400), (LB, 457, 50, 2080, 1900, 188, -17, 2800), (LD % 1, 282, 46, 1120, 1180, 264, -21, 2000)],
       [(LB, 192, 50, 1820, 1720, 110, -14, 2600), (LD % 1, 282, 46, 1290, 1240, 146, -17, 2200), (LB, 457, 50, 1500, 1630, 236, -21, 2200)]]
def steady(x, f0, f1):
    """把一粒气泡的音高改成从 f0 平平走到 f1：量瞬时频率（响的地方说了算），再按比例变速重放。颗粒和水的质感还是录音的。"""
    z = signal.hilbert(hp(hp(lp(x, 1500), 350), 350)); w = abs(z) ** 2; h = np.hanning(n_(9)); df = np.angle(z[1:] * np.conj(z[:-1])) * SR / 2 / np.pi; f = np.convolve(df * w[1:], h, "same") / np.maximum(np.convolve(w[1:], h, "same"), 1e-12); f = np.clip(f, 350, 1600)
    pos = [0.]; N = len(x)
    while pos[-1] < N - 3: u = pos[-1] / N; pos.append(pos[-1] + np.clip((f0 + (f1 - f0) * u) / f[int(pos[-1])], .7, 4.5))
    return np.interp(pos, np.arange(N), x)

def wine(i):
    """烧着的一小截掉进酒里，很小的一件事，三样东西一样接一样，不叠在一起。
    一，一滴：一颗很小很圆的水珠声，起头三毫秒，前面只有一丝湿的接触。酒比水厚，杯口在上面，所以三千赫兹往上都收暗。
    二，水珠落下去十几毫秒，火才碰到酒：又细又短的一声「嗤」，亮的先没、暗的后没，第九十毫秒以前就没了。
    三，三粒小气泡，个头不一样，有的平有的往下落，隔着酒，一粒比一粒远。"""
    nm, p, a, d, k = DROP[i]; w = soften(lp(hp(speed(take("claw_" + nm, p, a, d), k), 500), 3600), .6, .8, 12); q = curve(len(w) * 1000 / SR, (0, 1), (6, 1), (12, 0), (900, 0))[:len(w)]; w = w * q + lp(hp(w, 800), 1500, .9) * (1 - q); w = shape(w, (0, 0), (4, 1), (16, .75), (50, 0)) # 头十毫秒留全部细节，后面只留水珠自己那一条音，别的溅水声不要
    nm, p, a, d = TOUCH[i]; c = shape(lp(hp(hp(speed(take("claw_" + nm, p, a, d), 1.3), 1500), 1100), 4500), (0, 0), (2.5, 1), (6, .4), (14, 0))
    nm, p, a, d, p2, a2 = HISS[i]; h = mix(200, (level(take("claw_" + nm, p, a, d), -20, 30), 0, 0), (level(take("claw_" + nm + "w", p2, a2, 200), -20, 30), 0, -2)); h = hp(hp(h, 2200), 1800)
    h1 = shape(lp(hp(h, 4200), 7200), (0, 0), (9, 1), (22, .42), (42, .1), (60, 0)); h2 = shape(bell(lp(lp(h, 4200), 5200), 3000, -3), (0, 0), (13, .8), (30, .42), (52, .12), (72, 0))
    L = [(level(w, -20, 12), 1, 0), (level(c, -20, 8), 0, -13), (level(h1, -20, 15), 15, -11), (level(h2, -20, 15), 16, -13)]
    for j, (p, a, d, f0, f1, at, g, top) in enumerate(BUB[i]): b = lp(lp(hp(hp(steady(take("claw_bub%d%d" % (i, j), p, a, d), f0, f1), f0 * .6), f0 * .6), top), top); L.append((level(shape(fade(b, 4, 12), (0, 1), (10, 1), (40, .15), (60, 0)), -20, 12), at, g))
    return room(round_(mix(380, *L), 6), -19, 150, 3200, 21 + i)[:n_(420)]

if __name__ == "__main__":
    for i in range(2): save("claw", i, claw(i))
    for i in range(3): save("stub_wine", i, wine(i))
