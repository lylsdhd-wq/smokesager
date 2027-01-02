"""Ronson Crown 桌上打火机。五个声音是同一件东西：沉的镀银圆身、一只小银帽、一条细齿扇、一根短簧。
银器的颜色来自两次真的银餐具轻碰（crown_silver0/1，泛音在 1170、1950、3100 赫兹），机身的泛音 BODY 全组共用，听起来才是同一只打火机做了几次。
碰触一律不用 soften：它把起头压平，十几毫秒的碰触会糊成一团噪声。要柔就改起头的圆角和高频。"""
from kit import *
CC = "/tmp/lib/CC0-Public-Domain-Sounds/"; PK = "/tmp/lib/game-sfx-skill/packs/"
SMOL = CC + "bb - Smol Mechanisms (May 2021)/"; WOOSH = CC + "Micro Pack - Organic Wooshes/"; MO = PK + "motion/motion_"; FO = PK + "foley/foley_"

BODY = [(880, 46, -1), (1930, 27, -5), (3060, 20, -10)]                      # 到位时银身应的一声：三个音，三四十毫秒就没了。机身里塞着棉花，不会叮
SEATED = [(425, 62, 1), (880, 54, 0), (1410, 38, -6), (2350, 24, -12)]      # 盖帽时整只都吃住了，低一层，还是同一个 880

def split(x, *hz):                                                           # 切成几层，加回去跟原来一样
    out = []
    for f in hz: lo = lp(x, f, .6); out.append(lo); x = x - lo
    return out + [x]
def dusk(x, slow, quick, at=0, hz=(500, 1500, 4500)):                        # 散的时候亮的先走：最低一层 slow 毫秒散尽，最高一层 quick 毫秒。频谱上是斜的，不会竖着断
    t = np.maximum(np.arange(len(x)) * 1000 / SR - at, 0); b = split(x, *hz); return sum(y * 10 ** (-3 * t / (slow * (quick / slow) ** (k / (len(b) - 1)))) for k, y in enumerate(b))
def touch(x, pre=.5, soft=.5):                                               # 找到真正碰上的那一刻，从那里开始
    e = np.sqrt(np.convolve(x * x, np.ones(n_(.4)) / n_(.4), "same")); a = max(0, int(np.argmax(e > e.max() * .3)) - n_(pre)); return fade(x[a:], soft, 6)
def near(x, ms, wet=-21, tail=140, out=40): return fade(room(x, wet, tail, 3400)[:n_(ms)], .3, out)    # 进屋子，收在规定的长度里
def teeth(x, gap=7):                                                         # 棘轮录音里一颗一颗的齿，按起头的时刻找出来
    e = np.sqrt(np.convolve(hp(x, 900) ** 2, np.ones(n_(.6)) / n_(.6), "same")); out = []
    for p in signal.find_peaks(e, height=e.max() * .22, distance=n_(gap))[0]:
        a = p - n_(.8); b = a + n_(6.5)
        if a >= 0 and b < len(x): out.append(x[a:b])
    return out

# 真的棘轮：三段录音，闷的那一种，细密像上表弦。低于 300 赫兹的是录音的嗡声，去掉；9 千赫兹有一点尖，压下去。
pawl = [take("crown_pawl0", SMOL + "Ratchet Muted 2.wav", 0, 290), take("crown_pawl1", SMOL + "Ratchet Muted 4.wav", 310, 330), take("crown_pawl2", SMOL + "Ratchet Muted 1.wav", 15, 125)]
TOOTH = [teeth(bell(hp(x, 300), 9000, -8, 1.5), 7 if i < 2 else 4) for i, x in enumerate(pawl)]
silver = [hp(take("crown_silver%d" % i, MO + "cutlery_scrape-0%d.wav" % (i + 1), 0, 110), 500) for i in range(2)]
flint = take("crown_flint", MO + "metal_scrape-02.wav", 190, 110)            # 金属细细刮过，当火石
lever = take("crown_lever", MO + "lever-01.wav", 170, 130)                   # 一根真的压杆在走
spring = take("crown_spring", CC + "100-CC0-SFX/spring_07.ogg", 24, 130)     # 一根真的小簧，弹完还在自己抖

def even(x, hz=9): return x / np.sqrt(np.maximum(signal.sosfiltfilt(signal.butter(1, hz, fs=SR, output="sos"), np.r_[x[::-1], x, x[::-1]] ** 2)[len(x):2 * len(x)], 1e-12))     # 把录音自己的快慢抹平，再换成这只手的
def ring(a, b): x = mix(112, (level(touch(silver[0]), -20, 5), 0, a), (level(touch(silver[1]), -20, 5), 0, b)); return x     # 两次真银器叠在一起，每回偏向其中一次：还是同一件，只是碰的地方差一点
def tick(x, ms=2.6, top=7500): return fade(lp(hp(x[:n_(ms)], 1700), top), .3, ms * .7)    # 一颗齿只留头上两三毫秒

# ---- 压下去 ----
def press(i):
    r = np.random.default_rng(40 + i); t = TOOTH[1 - i]
    give = lp(dusk(touch(ring(*((0, -5), (-4, -2))[i]), .5, 1.6), 34, 8), 2400)                  # 拇指吃上劲，松动量走完：银杆在座上轻轻一靠，起头磨圆
    creep = shelf(bell(bell(bell(bell(lp(hp(lever[n_(4 + 20 * i):][:n_(98)], 560), 7000), 690, -7, 2), 1240, -4, 4), 3900, -9, 3), 2900, -5, .9), 6000, -2)     # 录音里 690、1240、3900 有几条线，压平
    creep = shape(creep, (0, 0), (26, .3), (70, 1), (98, 0))                # 簧越压越紧：压杆自己的细响慢慢起来
    fine = [(level(tick(t[5 + k + i], 3, 6000), -20, 3), ((46, 63, 76), (41, 57, 72))[i][k] + r.uniform(-1, 1), (-18, -16, -15)[k]) for k in range(3)]   # 齿扇预备，三粒几乎听不见的小齿
    return near(mix(106, (level(give, -20, 6), 2 + i, -4), (level(creep, -20, 20), 3, -13.5), *fine), 108, -22, 110, 24)

# ---- 打火 ----
HIT = [take("crown_hit0", MO + "latch_close-02.wav", 94.5, 60), take("crown_hit1", FO + "latch-03.wav", 119, 60), take("crown_hit2", FO + "clip-01.wav", .5, 60)]
def stop(x, tone, modes, slow, quick, mel, sil, soft=.5):                    # 一次碰触：真录音只留头十几毫秒，真银器给颜色，机身跟着应一声
    x = level(dusk(touch(shelf(hp(x, 250), 6500, -7), .5, soft), slow * .5, quick * .6), -20, 5); tone = level(dusk(touch(tone, .5, soft), slow, quick), -20, 5); knock = np.sin(np.linspace(0, np.pi, n_(.35))) ** 2; kick = mix(4, (level(knock, -20, 4), 0, 0), (level(x[:n_(4)], -20, 4), 0, -7))     # 敲机身的那一下每回一样重，只掺一点这回的录音，三份的身子才一样
    return drive(mix(130, (x, 0, -4), (tone, .1, sil), (level(dusk(body(kick, modes, 120), slow * 1.7, quick * 1.3), -20, 6), .2, mel)), 2.1)     # drive 只圆掉尖顶，不动起头
def strike(i):
    r = np.random.default_rng(70 + i); t = [g for p in zip(TOOTH[0], TOOTH[2], TOOTH[1]) for g in p]; r.shuffle(t); at, run, k = 1.2, [], 0
    while at < 37:                                                           # 手越压越快，齿越来越密：从四毫秒一颗到不足两毫秒一颗，也越来越轻巧
        u = at / 37; run.append((level(tick(t[k % len(t)], 2.6 - 1.1 * u), -20, 2), at, -12.5 + 3.5 * np.sin(np.pi * min(u * .62, 1)) + r.uniform(-1.6, 1.6))); at += (4.0 - 2.15 * u) * r.uniform(.9, 1.1); k += 1
    spark = shape(lp(hp(flint[n_(18 * i):n_(18 * i + 46)], 3800), 8500), (0, 0), (30, 1), (46, 0))
    hit = stop(HIT[i], ring(*((0, -4), (-3, -2), (-1, -5))[i]), BODY, 60, 24, -1, -1, 1.)      # 到位：一下，干净，一点点银身子
    return near(shelf(mix(150, *run, (level(spark, -20, 10), 0, -25), (hit, 39.2, 0)), 8500, -5), 158)

# ---- 点着 ----
def catch(i):
    w = np.arange(n_(230)) * 1000 / SR; flick = 1 + .22 * np.sin(2 * np.pi * (23 + 3 * i) * w / 1000 + 2 * i) * np.clip(w / 50, 0, 1) * np.exp(-w / 110)     # 火苗刚立起来会抖两下
    veil = take("crown_veil%d" % i, MO + "blanket-01.wav", (250, 1420)[i], 235)[::1 - 2 * i]; b = take("crown_breath%d" % i, WOOSH + ("Swish 4.wav" if i else "Swish 5.wav"), 10 if i else 25, 170)
    def puff(x, peak, tau): e = (w / peak) ** 1.6 * np.exp(1.6 * (1 - w / peak)); e = np.where(w < peak, e, np.exp(-(w - peak) / tau)); return x[:len(w)] * e
    lay = [level(puff(even(lp(hp(veil, a), c), 22), p, q), -20, 40) for a, c, p, q in ((280, 800, 52, 40), (800, 2300, 38, 31), (2300, 6000, 25, 20))]     # 先是一丝气碰着火，再是一小口火鼓起来：越低的越晚到、越晚走
    x = mix(230, (lay[0], 0, -2.5), (lay[1], 0, -1), (lay[2], 0, -8), (level(dusk(lp(b, 3000), 200, 90, 40), -20, 40), 4, -8)) * flick
    return near(x, 228, -19, 140, 60)

# ---- 松手 ----
SEAT = [take("crown_seat0", FO + "clip-03.wav", 8.5, 70), take("crown_home0", FO + "latch-02.wav", 52, 70), take("crown_seat2", FO + "latch-02.wav", 4, 46)]
def back(i):
    x = stop(bell(SEAT[i], 3300, -4), speed(ring(*((0, -4), (-3, -2), (-1, -3))[i]), .76), SEATED, 74, 26, 1, -4, 1.1)     # 小帽合上，只有一下。银器放慢四分之一，就是更沉的一件
    hum = dusk(hp(spring[n_(9 * i):], 900), 150, 60)                         # 一丝弹簧：压杆被簧拉回去，簧自己抖几下就没了
    return near(mix(160, (x, 1, 0), (level(hum, -20, 20), 9 + 2 * i, -15)), 190, -20, 150, 60)

# ---- 滑进来 ----
def along(x, v, lo=.62, hi=1.2): r = lo + (hi - lo) * v; s = np.cumsum(r); return np.interp(s, np.arange(len(x)), x)     # 录音按手的快慢放：手慢下来，声音自己就沉下去
def grain(v, per, depth, seed):                                              # 木纹：起伏跟着走过的路走，不跟着时间走，所以快的时候密、慢的时候疏
    s = np.cumsum(v) / SR * 1000 / per; p = np.random.default_rng(seed).normal(0, 1, int(s[-1]) + 4); g = np.interp(s, np.arange(len(p)), p); return np.exp(depth * g - depth ** 2 / 2)
def glide(i):
    cloth = take("crown_felt%d" % i, MO + "blanket-0%d.wav" % (1 + i), (900, 620)[i], 700); tray = take("crown_wood%d" % i, MO + "tray_slide-0%d.wav" % (1 + i), (430, 290)[i], 700)
    t = np.arange(n_(700)) * 1000 / SR; v = np.clip(1 - t / 620, 0, 1) ** 1.9 * np.sin(np.pi / 2 * np.clip(t / 42, 0, 1)) ** 2       # 一上来最快，一路慢下来
    gw = grain(v, 9, .26, 5 + i) * grain(v, 2.6, .24, 15 + i); gf = grain(v, 14, .22, 25 + i)
    a = [even(y, 16) * gw * .05 * k for y, k in zip(split(along(hp(tray, 110), v), 420, 1300, 3200), (1, .9, .55, .2))]; b = [even(y, 16) * gf * .05 * k for y, k in zip(split(hp(along(cloth, v), 350), 1100, 2600, 5200), (.8, .6, .4, .3))]     # 每一层各自抹平，录音里零星的磕碰就不会竖在那儿
    x = a[0] * v * db(-5) + a[1] * v ** 1.3 * db(1) + a[2] * v ** 1.8 * db(3) + a[3] * v ** 2.8 * db(-4) + b[0] * v ** 1.2 * db(-5) + b[1] * v ** 1.8 * db(-5) + b[2] * v ** 2.2 * db(1) + b[3] * v ** 2.8 * db(-3)   # 越亮的收得越早
    return near(x, 728, -20, 150, 60)

for i in range(2): save("crownPress", i, press(i)); save("crownCatch", i, catch(i)); save("crownGlide", i, glide(i))
for i in range(3): save("crownStrike", i, strike(i)); save("crownReturn", i, back(i))
