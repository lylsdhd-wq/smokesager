"""纸：大张硬卡纸从盒里抽起来（paperLift）、轻轻放回去（paperTuck）。跑一遍就全部做出来。

上一版像一个「沙」字，是因为把录音的起伏抹平了再套一个大鼓包。这一版反过来：
- 底子换成本来就忽强忽弱、带颗粒的真纸录音，不抹平；
- 手的快慢 v 一条线管到底（drag）：手快，纸就响一点、亮一点、颗粒密；手慢，就轻、暗、颗粒疏。方向感是从这里来的，不是画出来的音量包；
- 抽起来是一边先挑起，擦过盒口两三下，离开时先没了身子，只剩一丝气；
- 放回去是擦着盒壁越走越慢、越走越暗，慢到最后自己化进底下那口气里，没有「啪」。
三份用不同的录音，同一只手做了三次。"""
from kit import *
LIB = "/tmp/lib/CC0-Public-Domain-Sounds/"; BOOK = LIB + "bb - Books, Paper, Writing (Jan 2021)/"; CUT = LIB + "Micro Pack - Paper Cutter/"; SWISH = LIB + "Micro Pack - Organic Wooshes/"; SFX = LIB + "100-CC0-SFX/"

# ---- 自己的小工具 ----
def tame(x, top=2.6, win=14): # 压住冒尖的小刺：比周围响太多的那几粒按下去，别的不动
    w = np.hanning(n_(win)); e = np.sqrt(np.convolve(x * x, w / w.sum(), "same")); k = np.hanning(n_(1.2)); p = np.convolve(abs(x), k / k.sum(), "same") * 1.25; return x / np.maximum(1, p / np.maximum(e * top / 2, 1e-9))
def settle(x, win=150, amount=.5): # 只把录音自己的大起大落收一半，十几毫秒一下的忽强忽弱全留着
    w = np.hanning(n_(win)); e = np.sqrt(np.convolve(x * x, w / w.sum(), "same")); return x / np.maximum(e, e.max() * .05) ** amount
def tune(x, want, amount=.8): # 音色往 want（赫兹, 分贝）这条线上靠，整段一个样，不动细节
    N = len(x) + 4096; X = np.fft.rfft(x, N); f = np.fft.rfftfreq(N, 1 / SR); c = 100 * 2 ** (np.arange(0, 22.5) / 3); P = np.array([10 * np.log10((abs(X[(f >= a / 1.2) & (f < a * 1.2)]) ** 2).mean() + 1e-20) for a in c]); W = np.interp(np.log(c), np.log([a for a, _ in want]), [b for _, b in want]); g = W - P; g = np.clip(g - np.median(g[6:18]), -24, 15) * amount; g = np.convolve(np.r_[g[0], g, g[-1]], [.25, .5, .25], "valid"); return np.fft.irfft(X * 10 ** (np.interp(np.log(np.maximum(f, 20)), np.log(c), g) / 20), N)[:len(x)]
def drag(x, ms, v, slow, fast, power): # 手的快慢 v（0 到 1）同时管响不响和录音走多快：慢下来的时候颗粒自己散开、变暗
    v = curve(ms, *v); pos = np.cumsum(slow + (fast - slow) * v) * 4; y = signal.resample_poly(x, 4, 1); assert pos[v > .02][-1] < len(y), "录音不够长"; return np.interp(pos, np.arange(len(y)), y, right=0) * v ** power
def veil(x, high, floor=None, slope=2.2): # 会动的遮挡：high 是（毫秒, 能透出来多高），floor 是（毫秒, 从多低开始有）。两头都是斜着走，不会一刀切
    f, t, Z = signal.stft(x, SR, nperseg=256, noverlap=224); way = lambda p: np.exp(np.interp(t * 1000, [q[0] for q in p], np.log([q[1] for q in p]))); G = 1 / np.sqrt(1 + (f[:, None] / way(high)[None]) ** (2 * slope))
    if floor: G = G / np.sqrt(1 + (way(floor)[None] / np.maximum(f, 20)[:, None]) ** 3)
    _, y = signal.istft(Z * G, SR, nperseg=256, noverlap=224); return y[:len(x)] if len(y) >= len(x) else np.r_[y, np.zeros(len(x) - len(y))]
def board(x): return body(x, [(430, 16, 0), (760, 11, -2), (1240, 7, -5)], len(x) * 1000 / SR) # 厚卡纸自己的身子：被擦的时候整张板子跟着轻轻发声，余音十几毫秒，听不出音高
def place(x, ms, out, wet=-20): x = room(x, wet, 170); return shape(np.r_[x, np.zeros(n_(ms))][:n_(ms)], (0, 1), (ms - out, 1), (ms, 0)) # 同一间屋子，尾巴在限定长度里散干净

# 纸的音色：500 到 1500 是纸板的身子，2 到 5 千让开，6 到 9 千留一层很薄的气
SKIN = [(100, -18), (250, -7), (500, -1), (900, 0), (1500, -1), (2400, -7), (4000, -12), (7000, -10), (9500, -14), (15000, -26)]

LIFTED = [(100, -22), (250, -10), (500, -2), (900, 0), (1500, -2), (2400, -7), (4000, -11), (7000, -11), (9500, -16), (15000, -28)]; TUCKED = [(100, -20), (250, -7), (450, 0), (800, 0), (1500, -4), (2500, -9), (4500, -13), (7500, -16), (10000, -22), (15000, -34)]  # 三份最后各往同一条线上靠一半，像同一张纸

# ---- 抽起来 ----
def lift(sheet, grit, edge, air, v, gone):
    """v 是手的快慢，gone 是离开盒口的那一刻。"""
    s = settle(tame(tune(sheet, SKIN, .7), 4.5), 150, .4); r = drag(s, 480, v, .55, 1.1, 1.5)
    b = level(r, -20) + level(board(r), -20) * db(-7)
    g = drag(tame(tune(grit, SKIN, .6), 5), 480, v, .5, 1.15, 1.2)  # 纸面一粒一粒挂过盒口，快的时候密，慢的时候疏
    k = len(edge) * 1000 / SR; e = shape(lp(hp(tame(soften(edge, .5), 4), 320), 5200), (0, 0), (26, 1), (k - 30, .8), (k, 0))  # 一边先挑起：纸角离开时的两三粒轻响
    a = shape(hp(tune(air, SKIN, .3), 2000), (0, 0), (110, .08), (gone - 60, .5), (gone - 8, 1), (gone + 30, .34), (gone + 80, .07), (gone + 155, 0))  # 带起来的一丝气，纸走了它才散
    y = mix(480, (b, 0, 0), (level(g, -20, 20), 0, -4), (level(e, -20, 20), 8, -14), (level(a, -20), 0, -18))
    return place(veil(soften(tune(y, LIFTED, .5), .3), ((0, 3600), (90, 4600), (gone - 70, 8500), (gone + 30, 9500), (480, 6000)), ((0, 180), (gone - 40, 200), (gone + 30, 900), (480, 1500)), 1.3), 520, 130)

# ---- 放回去 ----
def tuck(sheet, grit, puff, air, v, land):
    """v 是纸边往下滑的快慢，land 是落定。"""
    s = settle(tame(tune(sheet, SKIN, .7), 3), 110, .45); r = drag(s, 330, v, .42, 1.05, 1.75)
    g = drag(tame(tune(grit, SKIN, .6), 4.5), 330, v, .34, 1.1, 1)  # 纸边一粒一粒挂过盒壁：越慢，粒和粒离得越远
    u = drag(lp(s, 1300), 330, ((0, 0), (40, .1), (land - 100, .3), (land - 46, .58), (land, 1), (land + 18, .66), (land + 48, .2), (land + 80, 0)), .42, .7, 1.2)  # 最后那一下还是它自己的擦，只剩闷的那半边
    p = shape(lp(hp(tame(soften(puff, .8), 2), 170), 1300), (0, 0), (60, .3), (100, 1), (116, .62), (142, .18), (170, 0))  # 底下那层气被慢慢挤出来
    a = shape(hp(tune(air, SKIN, .3), 2400), (0, 0), (70, .15), (116, .7), (140, 1), (170, .3), (215, 0))  # 从纸边漏出来的一丝
    y = mix(340, (level(r, -20), 0, 0), (level(g, -20, 20), 0, -4.5), (level(u, -20), 0, -8), (level(p, -20), land - 96, -8.5), (level(a, -20), land - 140, -20))
    return place(veil(soften(tune(y, TUCKED, .5), .3), ((0, 7000), (60, 7500), (130, 5200), (land - 10, 3200), (land + 40, 2200), (340, 1500)), ((0, 260), (land, 160), (340, 140)), 1.2), 370, 90)

P1 = take("paper_grain1", SFX + "paper_02.ogg", 80, 465); P2 = take("paper_grain2", SFX + "paper_03.ogg", 105, 440); P3 = take("paper_grain3", SFX + "paper_04.ogg", 55, 550); E1 = take("paper_edge", SFX + "paper_01.ogg", 0, 415)
A1 = take("paper_palm1", BOOK + "Page Turn 2.wav", 2040, 560); A2 = take("paper_palm2", BOOK + "Page Turn 1.wav", 2230, 560); A3 = take("paper_palm3", BOOK + "Page Turn 3.wav", 2000, 560)
F = take("paper_flex", CUT + "Floppy Paper.wav", 1600, 420); W = take("paper_swish", SWISH + "Gentle Swish.wav", 30, 200)
cut = lambda x, a, ms: x[n_(a):n_(a + ms)]
# 手的快慢：先轻轻试一下，再两三下擦过盒口，最后一抽就空了。三次的节奏不一样
V1 = ((0, 0), (50, .20), (82, .26), (116, .62), (140, .34), (188, 1), (220, .42), (244, .36), (284, .72), (318, .14), (344, 0), (480, 0))
V2 = ((0, 0), (42, .18), (86, .40), (112, .22), (160, .66), (188, .32), (230, 1), (262, .36), (294, .60), (326, .12), (350, 0), (480, 0))
V3 = ((0, 0), (56, .24), (94, .54), (122, .26), (176, 1), (204, .44), (228, .72), (254, .36), (290, .74), (322, .14), (346, 0), (480, 0))
# 放下去：进去那一下最快，然后一路慢下来
D1 = ((0, 0), (44, .98), (86, .80), (134, .64), (184, .46), (232, .20), (272, 0), (330, 0)); D2 = ((0, 0), (34, .88), (54, 1), (82, .70), (102, .58), (134, .62), (184, .44), (238, .18), (276, 0), (330, 0)); D3 = ((0, 0), (48, .98), (80, .74), (106, .78), (152, .56), (198, .40), (232, .18), (270, 0), (330, 0))
if __name__ == "__main__":
    for i, a in enumerate(((P1, E1, cut(E1, 66, 84), A1, V1, 312), (P2, np.r_[cut(E1, 120, 285), cut(E1, 60, 120)], cut(E1, 168, 84), A2, V2, 320), (P3, np.r_[cut(E1, 220, 185), cut(E1, 62, 200)], cut(E1, 292, 84), A3, V3, 316))): save("paperLift", i, lift(*a))
    for i, a in enumerate(((cut(P1, 235, 230), cut(E1, 60, 300), W, A1, D1, 234), (cut(P2, 176, 264), cut(E1, 110, 300), cut(F, 200, 190), A2, D2, 240), (cut(P3, 296, 250), cut(E1, 160, 255), cut(F, 20, 190), A3, D3, 230))): save("paperTuck", i, tuck(*a))
