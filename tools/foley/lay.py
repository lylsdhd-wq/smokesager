"""lay：一张硬挺的厚卡纸，被很稳的手放到木桌上。paperLay 三份，落选方向 paperLayAlt 两份。
一个动作里只有四件事，连成一口气，不许听成「沙……啪」：
  角  约 60 毫秒，一个纸角先碰到桌面，很小很圆
  气  纸往下贴，底下的空气被挤出去：慢慢涨起来，比贴平矮一大截，只是把人带过去
  平  约 150 毫秒，整张贴上桌面。拿真实的纸拍、翻书、写生本录音，起头磨成十来毫秒的圆坡；木桌只借一点点身子，用录音自己去敲，不用正弦
  擦  贴平以后手指从纸面上离开，3 到 7 千赫兹一丝细擦，七十几毫秒里散掉。好纸就好在这一丝
三份用三段不同的录音，但每一层都先对到同一条音色曲线上（same），所以是同一只手放了三次。
高处先收、低处后收（settle），频谱上是斜着散掉的，没有一刀切断的边。"""
from kit import *
B = "/tmp/lib/CC0-Public-Domain-Sounds/bb - Books, Paper, Writing (Jan 2021)/"; M = "/tmp/lib/game-sfx-skill/packs/motion/motion_"
f1 = take("lay_turn1", B + "Page Turn Fast.wav", 1860, 460); f5 = take("lay_turn2", B + "Page Turn Fast.wav", 5780, 420); k1 = take("lay_sketch1", M + "sketchbook-01.wav", 1130, 300); t3 = take("lay_turn3", B + "Page Turn 3.wav", 790, 360)
palm = take("lay_palm", B + "Page Turn 3.wav", 1900, 760); s1 = take("lay_slap1", M + "paper_slap-01.wav", 0, 400); q1 = take("lay_stack1", M + "paper_stack-01.wav", 530, 330)

def ear(x, d=-20): return x * db(d - loud(x)) # 按耳朵听着的响度对齐，再用 mix 里的分贝数调比例
def cut(x, a, b, i=8, o=30): return fade(x[n_(a):n_(b)], i, o)
def hump(x, ms): w = np.hanning(n_(ms) | 1); return np.sqrt(np.maximum(signal.fftconvolve(x * x, w / w.sum(), "same"), 1e-16))

# 音色曲线：每半个八度该有多少，（赫兹，分贝）
FLAT = ((90, -24), (140, -13), (220, -5), (360, -1), (600, 0), (1000, -1), (1800, -5), (3000, -10), (5000, -12), (8000, -17), (12000, -26), (16000, -40))
AIR = ((90, -50), (220, -30), (400, -15), (800, -5), (1400, 0), (2200, -2), (3400, -5), (5500, -5), (8000, -9), (12000, -19), (16000, -32))
def same(x, want, up=8, down=18): # 把一段录音的大轮廓推到同一条曲线上，只动轮廓，纸自己的细节不动
    N = 2 * len(x) + 8192; X = np.fft.rfft(x, N); f = np.maximum(np.fft.rfftfreq(N, 1 / SR), 20); u = np.log2(f); c = np.arange(6.2, 14.01, .25); P = abs(X) ** 2
    have = np.array([10 * np.log10((P * np.exp(-((u - k) / .3) ** 2)).sum() + 1e-15) for k in c]); aim = np.interp(c, [np.log2(h) for h, _ in want], [g for _, g in want]); g = aim - have; w = 10 ** (aim / 10); g -= (g * w).sum() / w.sum(); return np.fft.irfft(X * db(np.interp(u, c, np.clip(g, -down, up))), N)[:len(x)]

def calm(x, top=1.25, fast=5, slow=42): # 频谱上那种竖线：分三段频率，各自把冒出来的尖头压回到左右邻居的高度。前后对称着压，不会多出新的磕碰
    a = signal.sosfiltfilt(signal.butter(2, 800, fs=SR, output="sos"), x); b = signal.sosfiltfilt(signal.butter(2, 3000, fs=SR, output="sos"), x); y = 0
    for z in (a, b - a, x - b): y = y + z * np.minimum(1, top * hump(z, slow) / hump(z, fast)) ** .85
    return y

def even(x, k=.9, ms=26): return x / hump(x, ms) ** k * hump(x, ms).max() ** k # 录音自己忽高忽低，先摊平，强弱交给手的快慢去定；k 小一点就多留一点它自己的脾气

def settle(x, on, off): # 起头是低处先有、亮的后到；贴平以后亮的走得快、低的走得慢，按分贝一路斜下去，不留平台。on 和 off 是毫秒
    f, t, Z = signal.stft(x, SR, nperseg=384, noverlap=336); t = t * 1000; h = np.clip(f / 12000, 0, 1.2)[:, None]; begin = on + 34 * h; rate = .10 + .22 * h ** .7
    G = np.minimum(0, -(begin - t) * .8) + np.minimum(0, -(t - off) * rate); _, y = signal.istft(Z * db(G), SR, nperseg=384, noverlap=336); return np.r_[y, np.zeros(len(x))][:len(x)]

def grain(x, rate=240, seed=1, flat=.3): # 细擦不能是一片匀匀的嘶：纸纤维是一粒一粒过去的
    r = np.random.default_rng(seed); g = np.zeros(len(x))
    for _ in range(int(rate * len(x) / SR)): w = np.hanning(n_(r.uniform(3, 11))); a = r.integers(0, max(1, len(x) - len(w))); g[a:a + len(w)] += w * r.exponential(.55)
    return x * (flat + (1.1 - flat) * np.minimum(g, 1.3))

def corner(x, a, b): return ear(lp(hp(fade(calm(cut(x, a, b, 24, 32)), 20, 20), 300), 4200)) # 一个纸角
def air(x, ms, top, seed=2): return ear(calm(same(grain(even(hp(x[:n_(ms)], 300)), 170, seed, .72), AIR)) * curve(ms, (0, 0), (top * .35, .22), (top, 1), (ms, 0))) # 底下的空气
def fell(ms, peak, tau, quick=0): # 圆着起来，然后按比例落下去。quick 是先快快落掉的那一份：硬纸碰到桌子就停住了，不会绵绵地拖，没有它就像枕头
    t = np.arange(n_(ms)) * 1000 / SR; u = np.clip(t / peak, 0, 1); d = np.maximum(0, t - peak); return u * u * (3 - 2 * u) * (quick * np.exp(-d / 13) + (1 - quick) * np.exp(-d / tau))
def flat(x, a, b, peak=10, tau=42): # 整张贴平：起头是十来毫秒的圆坡，收得很快
    y = calm(same(even(hp(soften(x[n_(a):n_(b)], .9), 120), .6, 20), FLAT)); return ear(fade(y * fell(b - a, peak, tau, .68), 1, 25))
def wood(hit, k=1., ms=200): return ear(body(lp(hit, 1000), [(232 * k, 48, -3), (338 * k, 40, 0), (512 * k, 28, -2), (790 * k, 16, -5)], ms)) # 木桌的身子，矮矮的
def skim(a, ms, seed): return ear(grain(lp(hp(hp(palm[n_(a):n_(a + ms)], 2600), 2600), 6800), 330, seed, .5) * fell(ms, 18, 27) * curve(ms, (0, 1), (ms * .6, 1), (ms, 0))) # 手指离开纸面，很淡

def card(c, a, a_at, f, at, k, s): # 四件事摆好位置：at 是贴平开始的毫秒
    x = mix(480, (c, 43, -17), (a, a_at, -9), (f, at, 0), (wood(f, k), at + 2, -9), (s, at + 16, -11.5)); return same(x, WHOLE, 4, 7)
WHOLE = ((90, -25), (140, -14), (220, -6), (360, -2), (600, 0), (1000, -1), (1800, -4), (3000, -9), (5000, -9), (8000, -13), (12000, -22), (16000, -38))
def finish(x, off=168, wet=-20):
    y = settle(calm(room(x, wet, 160)[:n_(470)], 1.35), 40, off); e = hump(y, 5); k = min(len(y), np.where(e > e.max() * db(-62))[0][-1] + n_(40)); return fade(y[:k], 10, 90)

def lay0(): return card(corner(t3, 20, 78), air(palm[n_(90):], 110, 84), 52, flat(s1, 36, 150), 137, 1, skim(200, 92, 3))               # 纸拍桌一
def lay1(): return card(corner(q1, 54, 106), air(f1[n_(20):], 112, 92, 4), 46, flat(f1, 216, 318), 139, .96, skim(320, 98, 5)) # 快翻书一，书页落下的那一下
def lay2(): return card(corner(t3, 76, 128), air(f5[n_(90):], 110, 90, 6), 50, flat(k1, 86, 200), 138, 1.03, skim(430, 95, 8)) # 写生本合上
def soft(): # 落选一：几乎只有空气和木桌，没有纸面的细节，闭着眼睛听像布
    a = air(f5[n_(80):], 120, 96, 6); f = flat(k1, 92, 180, 18); return mix(480, (corner(t3, 20, 78), 50, -13), (lp(a, 3600), 42, -3), (wood(f, .95), 138, 0), (lp(f, 1500), 136, -5))
def slid(): # 落选二：放下以后再往前推正一点，动作多了一个，话也多了一句
    s = ear(calm(same(grain(palm[n_(200):n_(390)], 200, 11), AIR)) * curve(190, (0, 0), (45, .9), (80, .8), (130, .25), (190, 0))); f = flat(f1, 196, 290, 16); return mix(480, (corner(q1, 54, 106), 50, -13), (f, 92, -2), (wood(f), 96, -10), (s, 118, -6))
if __name__ == "__main__":
    for i, f in enumerate((lay0, lay1, lay2)): save("paperLay", i, finish(f()))
    for i, f in enumerate((soft, slid)): save("paperLayAlt", i, finish(f(), 190))
