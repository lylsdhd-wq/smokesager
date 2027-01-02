"""挡纸 stripPull 和铝箔 foil。跑一遍就把 out/stripPull_0、1 和 out/foil_0、1 全做出来。
两个声音的底子都是真录音。自己加的只有三样：跟着手走的强弱、跟着手走的明暗、把尖刺磨圆。"""
from kit import *
from scipy.ndimage import maximum_filter1d
L = "/tmp/lib/CC0-Public-Domain-Sounds/"; P = "/tmp/lib/game-sfx-skill/packs/"; M = P + "motion/motion_"; K = L + "kenney_casinoaudio/Audio/"; C = L + "Micro Pack - Paper Cutter/"; B = L + "bb - Books, Paper, Writing (Jan 2021)/"

def power(x, ms): w = np.hanning(n_(ms)); p = min(len(w), len(x) - 1); return np.sqrt(signal.fftconvolve(np.pad(x * x, p, "reflect"), w / w.sum(), "same")[p:-p].clip(1e-14)) # 每一刻有多响，ms 是看多宽
def tame(x, top=3.2, ms=2.2): # 尖刺磨圆：比周围高出 top 倍的那一两毫秒，提前一点点压下来。只改个头，不改音色
    pk = maximum_filter1d(abs(x), n_(ms)); g = np.minimum(1, top * power(x, 50) / np.maximum(pk, 1e-9)); w = np.hanning(n_(ms)); return x * np.convolve(g, w / w.sum(), "same")
def cap(x, top=18): # 整段里最高的那几根：不许比整段平均高出 top 分贝，多出来的连前后两毫秒一起按下去
    for _ in range(3): c = np.sqrt((x[abs(x) > abs(x).max() * .002] ** 2).mean()) * db(top); g = np.minimum(1, c / np.maximum(maximum_filter1d(abs(x), n_(3)), 1e-9)); w = np.hanning(n_(3)); x = x * np.convolve(g, w / w.sum(), "same")
    return x
def grain(x, p=1., ms=(2.5, 45), most=3.): # 只留一粒一粒的：比周围响的留下，中间那层嘶嘶的底压下去
    return x * np.clip(power(x, ms[0]) / power(x, ms[1]), .02, most) ** p
def tint(x, fn): # 随时间变的明暗：fn(频率, 毫秒) 给出分贝
    f, t, Z = signal.stft(x, SR, nperseg=512, noverlap=448); _, y = signal.istft(Z * db(fn(f[:, None], t[None] * 1000)), SR, nperseg=512, noverlap=448); return y[:len(x)]
def up(f, lo, hi): return np.clip(np.log2(np.maximum(f, 20) / lo) / np.log2(hi / lo), 0, 1) # 从 lo 到 hi 慢慢升到 1
def hand(x, long, ms=8, deep=1.): # 一段真录音里忽强忽弱的样子，拿来当手劲
    e = np.clip(power(x, ms) / power(x, 90), .25, 2.4) ** deep; return np.interp(np.linspace(0, len(e) - 1, long), np.arange(len(e)), e)
def glide(x, *pts): # 跟 shape 一样是音量曲线，但点上写分贝。耳朵听的是分贝，这样淡进淡出才是斜着来的，频谱上不会有一刀切的竖边
    t = np.arange(len(x)) * 1000 / SR; p = np.array(pts, float); g = np.interp(t, p[:, 0], p[:, 1]); w = np.hanning(n_(28)); g = np.convolve(np.pad(g, len(w), "edge"), w / w.sum(), "same")[len(w):-len(w)]; return x * db(g)
def toward(x, *want, most=12): # 把一段录音整体的明暗调成想要的样子：want 是 (赫兹, 分贝)。几份变体用不同的录音，靠这个像同一只手、同一张纸
    f, S = signal.welch(x, SR, nperseg=1024, noverlap=768); lf = np.log2(np.maximum(f, 60)); S = np.array([(S * np.exp(-.5 * ((lf - c) / .22) ** 2)).sum() / np.exp(-.5 * ((lf - c) / .22) ** 2).sum() for c in lf]); w = np.array(want, float)
    g = np.interp(lf, np.log2(w[:, 0]), w[:, 1]) - 10 * np.log10(S + 1e-20); k = (f > 300) & (f < 9000); g = np.clip(g - np.median(g[k]), -most * 1.6, most); F = np.fft.rfftfreq(len(x) + 2048, 1 / SR); return np.fft.irfft(np.fft.rfft(x, len(x) + 2048) * db(np.interp(F, f, g)))[:len(x)]
def out(x, ms, wet, tail): return fade(room(x, wet, tail)[:n_(ms)], 2, 110) # 放进同一间屋子，按给定的长度收干净

# ---- 挡纸 ----
# 主体用真的「从纸盒里把牌抽出来」：纸边擦着纸板，跟这个动作是同一回事。录音本身太匀，像一团沙，所以拿裁刀走过纸面的手劲压上去，让它一紧一松。
# 底下垫一层裁刀走纸的中频，那是硬纸板的厚度；厚纸不嘶，所以 4 千赫兹以上往下收。
# 每一层都拉得很长、用分贝斜着进出，前一层还没走后一层已经在了：绷弯慢慢变成擦，擦慢慢变成一丝风，听不出接缝。
CARD = ((120, -14), (250, -6), (450, -1), (900, 0), (1700, -.5), (2600, -5), (3600, -9), (5200, -11), (7500, -13), (10000, -17), (14000, -24))
BEND = ((120, -8), (300, -1), (700, 0), (1400, -3), (2600, -9), (4500, -15), (8000, -22), (14000, -36))
def strip(i, pull, at, ride, grip, thick, bend, last, free, go, wind):
    x = clean(pull, 80, 1.3, .05)
    x = glide(grain(x, .7, (3, 40), 2.) * hand(grip, len(x), 9, 1.1), *ride); span = len(x) * 1000 / SR
    x = level(tame(toward(x, *CARD), 2.8), -20); x = tint(x, lambda f, t: -(5 - 5 * np.sin(np.pi * np.clip(t / span, 0, 1)) ** .8) * up(f, 1800, 9000)) # 抽得快的时候亮一点，慢的时候暗
    low_ = level(tame(toward(thick, *BEND), 2.6), -20); flex = level(tame(toward(bend, *BEND), 2.4), -20)
    y = mix(780, (x, at, 0), (low_, 190, -7), (flex, 8, -11.5), (level(tame(toward(last, *CARD[:5], (3600, -11), (5200, -15), (7500, -19), (14000, -32)), 2.6), -20), 455, -9), (level(tame(lp(hp(free, 260), 2600), 2.2), -20), go, -14), (level(lp(hp(wind, 500), 4600), -20), 440, -23)); save("stripPull", i, out(cap(y, 15), 800, -19, 170))
grip = take("strip_grip", C + "Dry Cut 1.wav", 300, 330); gust = take("strip_wind", B + "Page Turn 2.wav", 1950, 330)
free = [glide(take("strip_free%d" % k, C + "Floppy Paper.wav", at, 120), (0, -40), (36, 0), (70, -4), (120, -36)) for k, at in ((0, 1822), (1, 470))]
bend = [stretch(take("strip_bend%d" % k, C + f, at, 150), 2.5)[:n_(360)] for k, f, at in ((0, "Floppy Paper.wav", 168), (1, "Paper Flutter.wav", 88))]
FLEX = (0, -46), (70, -14), (150, -5), (230, 0), (290, -5), (360, -40)
thick = lambda g: glide(stretch(g, 1.35)[:n_(440)], (0, -48), (90, -12), (180, 0), (270, -2), (350, -14), (440, -55))
one, two = bell(take("strip_out1", K + "cardTakeOutPackage1.ogg", 0, 430), 4130, -6, 12), bell(bell(take("strip_out2", K + "cardTakeOutPackage2.ogg", 0, 480), 925, -9, 9), 2858, -9, 14) # 录音里纸盒自己有几条哼声，先按下去
last = lambda x: glide(clean(x, 80, 1.3, .05), (0, -36), (70, 0), (130, -7), (250, -48)) # 收尾那一截用另一份录音，斜着接上去
strip(0, one, 205, ((0, -44), (70, -18), (150, -3), (210, 0), (270, -1), (330, -9), (425, -50)), grip, thick(grip), glide(bend[0], *FLEX), last(two[n_(190):n_(440)]), free[0], 498, glide(gust, (0, -40), (120, 0), (200, -9), (330, -44)))
strip(1, two, 150, ((0, -46), (100, -18), (200, -4), (270, 0), (330, -1), (385, -9), (475, -50)), grip[::-1], thick(grip[::-1]), glide(bend[1], *FLEX), last(one[n_(110):n_(360)]), free[1], 512, glide(speed(gust, 1.08), (0, -40), (125, 0), (200, -9), (305, -44)))

# ---- 铝箔 ----
# 先是一声很短很细的撕口（真的撕纸，只留三十来毫秒），接着是疏疏落落的细碎声。
# 碎声不是一段录音铺过去，是从揉纸的录音里把一粒一粒的脆响单独挑出来，照着动作的快慢重新撒：手一上来最快，越来越慢，所以先密后疏、先响后轻，四百多毫秒就没了。
# 粒和粒之间垫一点点同一段录音的底，不然太干净，像电子的。金属感：让碎粒去碰几个很短、很高、不成和弦的小共振，碎粒停它就停，不会拖成哨音。
LEAF = ((200, -24), (500, -12), (1000, -7), (2000, -4), (3300, -6), (5500, -5), (7500, -8.5), (10000, -13), (14000, -21))
def pick(x, gap=11, over=2.2): # 挑出一粒一粒的脆响：前留两毫秒半，后留二十毫秒，自己淡掉
    h = hp(x, 900); e = power(h, 1.6); top, _ = signal.find_peaks(e, distance=n_(gap), height=over * np.median(e)); z = []
    for p in top:
        if p < n_(3) or p + n_(22) > len(h): continue
        g = h[p - n_(2.5):p + n_(20)]; w = np.minimum(np.linspace(0, 1, len(g)) * 9, 1) ** 2 * np.exp(-np.linspace(0, 1, len(g)) * 5) * np.linspace(1, 0, len(g)) ** .5; z.append(level(tame(g, 4, 1) * w, -20, 6))
    return z
def foil(i, rip, pools, bed, seed, many=26, long=450):
    r = np.random.default_rng(seed); z = [g for x in pools for g in pick(x)]; z = [z[k] for k in r.permutation(len(z))]; bits = np.zeros(n_(600)); at = []
    for k in range(many):
        t = long * (1 - (1 - np.clip((k + r.uniform(-.5, 1.5)) / many, .02, .985)) ** (1 / 1.9)); at.append(t) # 每一粒的时刻故意不匀：有时两三粒挤在一起，有时空一下
        u = t / long; g = -15 * u - 9 * u ** 4 - min(r.exponential(7), 20) # 越往后越轻；大多数是很小的碎屑，只有几粒是亮的
        s = speed(z[k % len(z)], r.uniform(.92, 1.1)) * db(g); s = s * np.exp(-np.linspace(0, 1, len(s)) * r.uniform(0, 4)) # 有的脆一点短一点，有的拖一点
        a = n_(40 + t); m = min(len(s), len(bits) - a); bits[a:a + m] += s[:m]
    bits = level(cap(toward(bits, *LEAF, most=8), 14.5), -20)
    rip = level(tame(grain(toward(hp(rip, 1700), *LEAF, most=8), 1.3, (1., 12)), 2.6, 1.6), -20, 20)
    ring = level(body(hp(bits, 2500), [(4630, 12, -4), (6180, 10, 0), (7940, 8, -1), (9870, 6, -5)], 600)[:len(bits)], -20)
    bed = level(tame(toward(grain(bed, 1.2, (2, 30), 2.4), *LEAF), 2.6), -20)
    y = toward(mix(600, (rip, 6, 0), (bits, 0, -8.5), (ring, 0, -20), (bed, 20, -17)), *LEAF, most=5)
    save("foil", i, out(cap(y, 17), 570, -20, 150)); return len(z), np.sort(np.round(at)).astype(int).tolist()
RIP = (0, -40), (10, -3), (18, 0), (26, -6), (52, -45); BED = (0, -30), (50, 0), (180, -5), (330, -15), (480, -42)
if __name__ == "__main__":
    print(foil(0, glide(take("strip_tear0", M + "paper_tear-01.wav", 226, 60), *RIP), [take("strip_bits0", P + "foley/foley_crumple-02.wav", 0, 440), take("strip_foil0", M + "wrap_rustle-02.wav", 218, 330)], glide(take("strip_foil0b", M + "paper_crumple_long-02.wav", 130, 480), *BED), 4))
    print(foil(1, glide(take("strip_tear1", M + "paper_tear-04.wav", 120, 62), *RIP), [take("strip_bits1", M + "wrap_rustle-01.wav", 440, 460), take("strip_foil1", M + "wrap_rustle-03.wav", 392, 330)], glide(take("strip_foil1b", M + "paper_crumple_long-01.wav", 420, 480), *BED), 11))
