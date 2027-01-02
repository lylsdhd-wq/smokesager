"""火：打火机的小火苗，和烟头被点着的那一刻。小火苗几乎没有声音，只有一点点空气在动，所以这一组全部是「气」，没有一下是「碰」。
python3 flame.py 一遍做完。录音第一次从库里剪，之后读 src/。"""
from kit import *
L = "/tmp/lib/CC0-Public-Domain-Sounds/"; N = "/tmp/lib/game-sfx-skill/packs/nature/"
AIR = L + "bb - Bottle Plops (Apr 2021)/Plop - Airy %d.wav"; FIRE = L + "80-CC0-RPG-SFX/spell_fire_07.ogg"; WIND = L + "Micro Pack - Organic Wooshes/"; CAMP = N + "nature_campfire.ogg"; SILK = ("Classic Swish 1.wav", "Classic Swish 2.wav", "Gentle Swish.wav")

def even(x, win=45, to=.8):
    """把录音自己原来的起伏抹平，只留细小的抖动，这样强弱的形状才完全由手里的曲线说了算。to 是抹平多少。"""
    w = n_(win); e = np.sqrt(signal.fftconvolve(x * x, np.hanning(w) / np.hanning(w).sum(), "same").clip(1e-12)); return x / (e / e.max()).clip(.03) ** to
def dark(x, a, b, tail=.5):
    """越往后越暗：空气停下来的时候，高的先没。a 是开头的低通，b 是结尾的低通。"""
    u = np.linspace(0, 1, len(x)) ** tail; return lp(x, a) * (1 - u) + lp(x, b) * u
def dry(x, over=2.2, ms=1.2):
    """只留噼啪，压掉篝火自己的呼呼声。用往下的扩展器，不用频谱降噪，因为频谱降噪会把一粒两毫秒的噼啪抹糊。"""
    e = np.sqrt(np.convolve(x * x, np.ones(n_(ms)) / n_(ms), "same")); f = np.median(e) * over; return x * np.clip((e / f) ** 2, .02, 1)
def end(x, ms, out=40): return fade(x[:n_(ms)], 2, out)   # 过完屋子按工单的最长时间收住
def press(x, over=4.5, ms=3):
    """冒出来的单根尖峰按回去：比周围 24 毫秒高出 over 倍的那一点点才动，动的时候连着前后 ms 毫秒一起缓缓压下去，听不出来。"""
    e = np.sqrt(np.convolve(x * x, np.ones(n_(24)) / n_(24), "same")); g = np.minimum(1, over * .6 * e / np.maximum(abs(x), 1e-9)); w = n_(ms); g = signal.order_filter(g, np.ones(w | 1), 0); return x * np.convolve(np.pad(g, w, mode="edge"), np.hanning(w) / np.hanning(w).sum(), "same")[w:-w]
def tint(x, *points, amount=.8, top=12):
    """把颜色往一条定好的曲线上靠：points 是 (赫兹, 分贝)，按三分之一倍频程算。几份录音的底子亮暗不一，过一遍就像同一只手做的；瓶口的口哨、录音里的嗡声这种鼓包也一起平掉。
    只动长相，不动颗粒。零相位，所以声音的位置不会挪。循环也能用，因为它是绕着圈算的，不会弄出接缝。"""
    N = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(N, 1 / SR); P = np.cumsum(np.r_[0, abs(X) ** 2]); c = np.geomspace(90, 15500, 90); k = lambda h: np.clip(np.searchsorted(f, h), 0, len(f)); w = 2 ** (1 / 6)
    e = 10 * np.log10(np.maximum(P[k(c * w)] - P[k(c / w)], 1e-15)); p = np.array(points, float); g = np.interp(np.log(c), np.log(p[:, 0]), p[:, 1]) - e; q = np.interp(np.log(c), np.log(p[:, 0]), p[:, 1]); g -= np.average(g, weights=db(q)); g = np.clip(g * amount, -top * 1.6, top)
    return np.fft.irfft(X * db(np.interp(np.log(np.maximum(f, 20)), np.log(c), g)), N)

# ---------- gas：龙森侧轮打火机拨到头，一小口油气着了 ----------
# 这只打火机点着时只有这一声（后面不接 whoomp），所以它自己要把「有气」和「着了」都说完：先是很轻的一口气，底下跟着一点火的圆身子。
# 气是嘴对着瓶口轻轻吹的真录音，本来就是「一小口气」，瓶口的口哨压掉；身子是真火被风吹鼓的那一段。两千到五千赫兹让开，只留气的身子和顶上一点点空气。
def gas():
    for i, (n, at, k, whistle) in enumerate(((3, 18, .86, 8200), (4, 8, .80, 7300), (1, 70, .90, 7930))):
        a = take("flame_gas%d" % i, AIR % n, at, 190); a = speed(even(a, 16, .8), k); a = bell(a, whistle * k, (-11, -11, -15)[i], 1.8)
        w = take("flame_silk%d" % i, WIND + SILK[i], (36, 20, 36)[i], 170); w = speed(even(w, 16, .8), .9)   # 绸子掠过的那层气，软的
        f = speed(even(take("flame_fire%d" % i, FIRE, (175, 232, 290)[i], 300), 24, .7), 1.25)
        h = tint(mix(150, (level(soften(a, .6, .8, 14), -20), 0, 0), (level(soften(bp(w, 1050, .55), .6, .8, 14), -20), 0, -2)), (150, -34), (400, -14), (750, -4), (1200, 0), (2000, -3), (3200, -7), (4800, -7), (7000, -6), (9500, -10), (13000, -20))
        b = tint(f[:n_(150)], (120, -22), (250, -6), (420, 0), (700, -2), (1200, -10), (2500, -22), (6000, -40))
        y = mix(150, (level(shape(h, (0, 0), (25, 1), (56, .5), (100, .13), (150, 0)), -20), 0, 0), (level(shape(b, (0, 0), (38, 1), (66, .62), (82, .55), (118, .16), (150, 0)), -20), 0, -3.5)); save("gas", i, end(room(press(dark(y, 10500, 2800, .9)), -21, 120), 178, 50))

# ---------- whoomp：火苗着了，像绸子柔柔地鼓起来一下 ----------
# 两层。身子是一团真的火被风吹鼓的低声（只用最圆的那一段），收着点，不发闷。上面是绸子掠过的一层很淡的空气，主要在一千到三千赫兹，只在起头六十毫秒里，
# 手机外放靠它听见「鼓」的那一下。绸子先到、先走，火慢几毫秒跟上来，再自己抖一下散掉。
def whoomp():
    for i, (at, k, sk) in enumerate(((175, .96, .66), (232, 1.04, .62), (290, .9, .70))):
        f = take("flame_fire%d" % i, FIRE, at, 300); f = speed(even(f, 24, .7), k); f = tint(f, (110, -24), (200, -12), (350, -4), (600, 0), (950, -2), (1600, -10), (3000, -20), (6000, -36))
        w = take("flame_silk%d" % i, WIND + SILK[i], (36, 20, 36)[i], 170); w = soften(speed(even(w, 20, .7), sk), .5, .8, 14); w = tint(w, (250, -36), (600, -12), (1000, -2), (1600, 0), (2400, 0), (3200, -4), (5000, -9), (7500, -11), (10000, -17), (14000, -29))
        b = shape(f, (0, 0), (36, 1), (70, .62), (88, .5), (112, .47), (170, .18), (250, .04), (300, 0)); t = shape(w, (0, 0), (24, 1), (46, .52), (66, .3), (110, .1), (190, 0))
        y = mix(330, (level(b, -20), 0, 0), (level(t, -20), 0, 1)); save("whoomp", i, end(room(press(soften(dark(y, 11000, 1700, .8), .6, .6, 12)), -19, 170), 335, 90))

# ---------- snuff：盖子盖住火，一小口气被收回去 ----------
# 倒过来的形状：气慢慢往里收，最响的地方靠后，然后一下子没了。用的是瓶口往里抽气的那一段录音，方向本来就是对的；下面垫一点倒放的火。
def snuff():
    for i, (n, at, k) in enumerate(((1, 905, .86), (3, 1010, .92))):
        a = take("flame_sip%d" % i, AIR % n, at, 170); a = soften(speed(even(a, 16, .8), k), .5, .8, 14); a = bell(a, 8100 * k, -11, 1.8)
        f = take("flame_fire%d" % (i + 1), FIRE, (232, 290)[i], 300)[:n_(150)][::-1]
        y = tint(mix(130, (level(hp(a, 480), -20), 0, 0), (level(bp(even(f, 16, .7), 620, .6), -20), 0, -4)), (120, -26), (260, -11), (450, -3), (800, 0), (1300, -2), (2200, -7), (3500, -12), (5500, -12), (8000, -16), (12000, -27), amount=.9, top=18)
        y = shape(y, (0, 0), (38, .3), (76, 1), (98, .34), (124, 0)); save("snuff", i, end(room(press(dark(y, 10000, 1500, 1.4)), -20, 120), 168, 45))

# ---------- catchFire：烟头凑到火上被点着 ----------
# 元梁以前定过：点燃时只留气流，不要噼啪。一小股气跟着吸的力气鼓起来又落下去，中间最亮，低低地贴着火。吸气另有一条循环在放，这里只是它底下那一点暖。
def catch():
    smoke = take("flame_bed", CAMP, 44900, 2700); f, t, Z = signal.stft(smoke, SR, nperseg=1024, noverlap=768); M = abs(Z); m = np.median(M, 1)[:, None] * 1.9; Z = Z * np.minimum(1, m / np.maximum(M, 1e-9)); _, smoke = signal.istft(Z, SR, nperseg=1024, noverlap=768)   # 先把篝火里的裂声压平，只剩气
    for i, at in enumerate((120, 760, 1400)):
        t = np.arange(n_(1000)) / n_(1000); s = np.sin(np.pi * t ** (.85 + .15 * i)); x = even(hp(smoke[n_(at):][:n_(1000)], 300), 60, .9); x = tint(x, (150, -34), (400, -10), (800, 0), (1600, -1), (2600, -5), (4000, -13), (6000, -24), (9000, -40), amount=1, top=24); x = lp(x, 1300) * (1 - .4 * s) - hp(x, 1300) * s
        save("catchFire", i, end(room(x * s ** 1.4, -21, 150), 1040, 90))

# ---------- flameLoop：火苗烧着时的底噪 ----------
# 篝火最安静的一段。先把里面的噼啪和突起压平，正着放一遍、倒着放一遍，接成 4.6 秒，再首尾相接。自己原来的强弱全部抹掉，换成一圈刚好闭合的慢晃，所以找不到重复的点。
def flame():
    x = take("flame_bed", CAMP, 44900, 2700); f, t, Z = signal.stft(x, SR, nperseg=1024, noverlap=768); M = abs(Z); m = np.median(M, 1)[:, None] * 1.9; Z = Z * np.minimum(1, m / np.maximum(M, 1e-9)); _, x = signal.istft(Z, SR, nperseg=1024, noverlap=768)
    x = even(hp(bell(x, 256, -6, 12), 170)[n_(40):n_(2660)], 200, 1); k = n_(300); u = np.linspace(0, np.pi / 2, k); z = np.r_[x[:-k], x[-k:] * np.cos(u) + x[::-1][:k] * np.sin(u), x[::-1][k:]]
    y = loop(z, 4600, 300); y = tint(y, (100, -30), (180, -14), (300, -5), (480, 0), (900, 0), (1500, -5), (2500, -14), (4500, -27), (8000, -46), (15000, -70), amount=1, top=24); y = np.fft.irfft(np.fft.rfft(y) / (1 + (np.fft.rfftfreq(len(y), 1 / SR) / 3600) ** 6), len(y))   # 定一条圆的曲线：不嗡，手机外放也还有东西
    r = np.random.default_rng(9); th = np.arange(len(y)) / len(y) * 2 * np.pi; g = sum(r.normal(0, 1) * np.cos(q * th + r.uniform(0, 6.28)) / q ** .5 for q in range(1, 15)); q = sum(r.normal(0, 1) * np.cos(q * th + r.uniform(0, 6.28)) for q in range(38, 62))
    save("flameLoop", 0, y * db(.75 * g / g.std() + .4 * q / q.std()), looped=True)

if __name__ == "__main__": gas(); whoomp(); snuff(); catch(); flame()
