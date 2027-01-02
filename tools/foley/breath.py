"""呼吸这一组：夫人长按吸一口、松手慢慢吐出来。两个都是 4.6 秒、首尾接得上的循环。

旧的两条是一整块均匀的噪声，像对着麦克风吹气。这次换一个听法：
  吸：一条细而凉的气流从嘴唇间收进去，很轻。没有烟丝的噼啪，元梁不要。
  吐：嘴唇之间松松地放出一缕烟，暖、软、近，往上只有一层很软的气息。
程序会随力度改音量，所以两条都要匀，不能自己忽大忽小。"""
from kit import *
from scipy.ndimage import maximum_filter1d
LIB = "/tmp/lib/"; SFX = LIB + "CC0-Public-Domain-Sounds/100-cc0-sfx-2/"
MS = 4600; N = n_(MS)

# ---------- 在圆环上做事：循环的末尾就是开头，滤波、房间、起伏都绕着圈做，接缝处才不会有痕迹 ----------
def ring(x, f): return f(np.r_[x, x, x])[N:2 * N]   # 铺三遍，处理完拿中间那遍
def spectrum(x, f): return np.fft.irfft(np.fft.rfft(x) * f(np.fft.rfftfreq(len(x), 1 / SR)), len(x))
def tint(pts): p = np.array(pts, float); return lambda f: db(np.interp(np.log2(np.maximum(f, 20)), np.log2(p[:, 0]), p[:, 1]))   # 一条音色曲线：(赫兹, 分贝)
def flat(x, hz=30):   # 把录音自己的音色熨平，只留下它真实的紊乱，再重新上色
    X = np.fft.rfft(x); w = int(hz * len(x) / SR) | 1; P = np.convolve(np.pad(abs(X) ** 2, w // 2, "reflect"), np.ones(w) / w, "valid"); y = np.fft.irfft(X / np.sqrt(P), len(x)); return y / y.std()
def sway(depth, lo, hi, seed):   # 慢慢的起伏，单位分贝。每 4.6 秒转整数圈，绕回来还是原来的地方
    r = np.random.default_rng(seed); t = np.arange(N) / N; k = np.arange(int(np.ceil(lo * MS / 1000)), int(hi * MS / 1000) + 1); y = sum(r.normal() * np.sin(2 * np.pi * (j * t + r.random())) / np.sqrt(j) for j in k); return depth * np.tanh(y / y.std() * .7)
def weave(x, seed, piece=260, n=4):   # 从一小段真的气流里反复取不同位置的一片，正反都用，织成听不出重复的长条
    r = np.random.default_rng(seed); w = n_(piece); W = np.hanning(w + 2)[1:-1]; h = w // n; L = n_(MS + 500); y = np.zeros(L + 2 * w); last = []
    for a in range(0, L + w, h):
        for _ in range(40):
            p = int(r.integers(0, len(x) - w))
            if all(abs(p - q) > n_(70) for q in last[-n:]): break
        last.append(p); g = x[p:p + w]; g = g[::-1] if r.random() < .5 else g; y[a:a + w] += g / max(g.std(), 1e-9) * W
    return loop(y[w:], MS, 400)
def steady(x, k=.5, ms=45):   # 把细小的忽大忽小压平一些：k 是压多少
    e = np.sqrt(np.maximum(ring(x * x, lambda v: np.convolve(v, np.hanning(n_(ms)) / np.hanning(n_(ms)).sum(), "same")), 1e-12)); return x * (e / e.mean()) ** -k

def hear(x): return spectrum(x, aweight)   # 耳朵听到的轻重
def even(x, k=.85, ms=420):   # 按耳朵听到的轻重把长长的鼓包压平，短的晃动留着：循环起来才听不出周期
    e = np.sqrt(ring(hear(x) ** 2, lambda v: signal.fftconvolve(v, np.hanning(n_(ms)) / np.hanning(n_(ms)).sum(), "same"))); return x * (e / e.mean()) ** -k

def seam(x):   # 整圈本来就没有缝，只挑一个切口：前后都没有颗粒、轻重平常、正好过零的地方，不挑最静的坑，那样一圈一圈听得出来
    e = ring(x * x, lambda v: np.convolve(v, np.ones(n_(24)) / n_(24), "same")); c = np.where((x >= 0) & (np.roll(x, 1) < 0))[0]; near = ring(abs(x), lambda v: maximum_filter1d(v, n_(12)))
    want = np.percentile(e, 30); return np.roll(x, -int(c[np.argmin(abs(np.log(e[c] / want)) + near[c] / x.std() * .1 + (x[c] - x[c - 1]) / x.std())]))

def inhale():
    """吸。元梁以前定过：吸气只有呼吸，不要烟头燃烧的噼啪。一条从嘴唇间收进去的细气流，比吐气窄一点、亮一点、凉一点，匀匀的，不嘶。"""
    valve = take("breath_valve", SFX + "sfx100v2_air_01.ogg", 60, 1150); wind = take("breath_wind", SFX + "sfx100v2_loop_ambient_02.ogg", 0, 2990); u = lambda v: v / v.std()
    air = u(spectrum(flat(weave(valve, 5)), tint([(150, -40), (350, -22), (600, -9), (900, -2), (1300, 0), (2000, -1), (2900, -4), (4200, -10), (6000, -18), (9000, -30), (14000, -46)])))
    under = u(spectrum(flat(weave(wind, 17, 340)), tint([(120, -34), (260, -12), (450, -2), (700, 0), (1100, -4), (1800, -12), (3000, -24), (6000, -42)])))
    air = steady(air, .6) * db(sway(1.1, .8, 4, 8)); x = air + steady(under, .6, 60) * db(sway(1., 2, 7, 27)) * db(-5)
    x = ring(x, lambda v: room(v, -20, 180)[:len(v)]); x = even(x); return np.tanh(x / x.std() / 4.5)

def exhale():
    """吐。底子是一段真的风，织长、熨平，再按松开的嘴唇重新上色：身子在 350 到 1200 赫兹，往上一路缓缓地斜下去，到 2 到 4 千赫兹还有一层很软的气息，6 千以上很快就没了。
    中间没有断崖也没有另外鼓起来的一层，所以是一口气，不是「风」加「嘶」。嘴里那个空腔小幅地来回变（三种口型），气息自己晃自己的，但总的轻重按耳朵压平。"""
    wind = flat(weave(take("breath_wind", SFX + "sfx100v2_loop_ambient_02.ogg", 0, 2990), 11, 340)); valve = flat(weave(take("breath_valve", SFX + "sfx100v2_air_01.ogg", 60, 1150), 23)); u = lambda v: v / v.std()
    lips = lambda c, g, c2: u(spectrum(wind, lambda f: tint([(70, -36), (130, -19), (220, -7), (380, -1), (620, 0), (1000, -3), (1700, -9.5), (2800, -18), (4500, -28), (8000, -44), (14000, -60)])(f) * db(g * np.exp(-(np.log2(np.maximum(f, 20) / c) / .5) ** 2) + 4 * np.exp(-(np.log2(np.maximum(f, 20) / c2) / .2) ** 2))))   # c 是口腔，c2 是嘴唇前面那一小截，有了它才像嘴，不像窗缝
    shapes = [lips(480, 2, 1350), lips(690, 3, 1600), lips(950, 3.5, 1900)]; m = np.clip(1 + sway(1., .6, 2.4, 31), 0, 2); body_ = shapes[0] * np.clip(1 - m, 0, 1) + shapes[1] * (1 - abs(m - 1)) + shapes[2] * np.clip(m - 1, 0, 1)
    soft = u(spectrum(valve, tint([(700, -30), (1300, -9), (2000, -1), (2700, 0), (3600, -3), (4800, -10), (6500, -20), (9000, -32), (14000, -50)]))); soft = steady(soft, .5, 40) * db(sway(1.3, .8, 5, 77))
    x = steady(body_, .6, 60) * db(sway(1.3, 2.2, 8, 52)) + soft * db(sway(.9, 2.5, 9, 53)) * db(-13.5)
    x = ring(x, lambda v: room(v, -19, 200)[:len(v)]); x = even(x); return np.tanh(x / x.std() / 4.5)   # 最尖的几个毛刺轻轻压一下

save("inhaleLoop", 0, inhale(), looped=True); save("exhaleLoop", 0, exhale(), looped=True)
