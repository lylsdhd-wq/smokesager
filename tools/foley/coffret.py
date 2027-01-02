"""书式硬盒（仿皮哑光黑、14 × 8 × 2 厘米）的四个声音：揭盖、翻到头、合上、放回桌上。
想法：这只盒子是一件有肉的东西，纸板外面裹着皮，所以没有一声是「点击」。手慢，接触是一条边陆续贴上去的，起头几毫秒是铺开的。
碰到东西的三声（翻到头、合上、放下）都是同样的三层：硬壳书皮的录音给身子（戴耳机才听全），皮鞋和皮件的录音给 900 到 2500 赫兹那层皮面贴合的质感（手机外放全靠它），布的录音给 3000 到 6000 赫兹很淡的一口气。
三层同一个时刻起，越高的散得越快，每个频率都是斜着落下去的指数尾巴，没有一层是突然停的。揭盖没有碰触，只有一口气和折缝弯一下。四个声音共用同一批书皮、皮件和布，听起来才是同一只盒子。"""
from kit import *
LIB = "/tmp/lib/CC0-Public-Domain-Sounds/"; BOOK = LIB + "bb - Books, Paper, Writing (Jan 2021)/Hardcover "; RPG = LIB + "kenney_rpgaudio/Audio/"; FOLEY = "/tmp/lib/game-sfx-skill/packs/foley/foley_"; STEP = FOLEY + "step_leather-0%d.wav"
def T(k, path, at, ms, out=.35): x = hp(take("coffret_" + k, path, at, ms), 70); return fade(x, 1, ms * out) # 剪下来的每一段都自己收尾

def press(name, taps, k, gaps, w=(.55, 1, .8, .45)): # 一条边陆续贴上：几次不同的硬壳书皮轻敲，隔两三毫秒接着来，合起来是一声，没有尖，也没有同一下重复几遍的梳子味
    return mix(130, *[(level(speed(T("%s%d" % (name, i), BOOK + f, at - 3, 90), k * (1 + .03 * (i - 1)))), gaps[i], 20 * np.log10(w[i])) for i, (f, at) in enumerate(taps)])
def swell(x, ms): x = x.copy(); k = n_(ms); x[:k] *= np.sin(np.linspace(.08, 1, k) * np.pi / 2) ** 2; return x # 真录音的第一下磕碰放进一个几毫秒的坡里
def damp(x, at, hi, lo): # 皮和绒把声音吃掉：从 at 毫秒起，8 千赫兹在 hi 毫秒里散掉 60 分贝，200 赫兹在 lo 毫秒里，中间按比例。画出来是一道斜坡
    f, t, Z = signal.stft(x, SR, nperseg=256, noverlap=224); u = np.clip(np.log(np.maximum(f, 200) / 200) / np.log(40), 0, 1.2); t60 = np.exp(np.log(lo) * (1 - u) + np.log(hi) * u)[:, None]; late = np.maximum(0, t * 1000 - at); late = late * late / (late + 8); _, y = signal.istft(Z * 10 ** (-3 * late / t60), SR, nperseg=256, noverlap=224); return y[:len(x)]
def own(x, ms): return np.sqrt(signal.sosfiltfilt(signal.butter(1, 400 / ms, fs=SR, output="sos"), x * x).clip(1e-12)) # 一段声音自己的强弱
def ride(x, env, k=.85, ms=9): # 录音里原来的磕碰先抹平，再照手的快慢重新给强弱。比 ms 更细的颗粒留着，那是皮子的纹理；k 小一点就多留些原来的起伏
    n = min(len(x), len(env)); x = x[:n]; e = own(x, ms); return x * (np.median(e) / np.maximum(e, e.max() * .02)) ** k * env[:n]
def touch(ms, rise, t60, hold=0): # 接触的强弱：rise 毫秒里柔着起来，停 hold 毫秒，然后照指数散掉
    t = np.arange(n_(ms)) * 1000 / SR; d = np.maximum(0, t - rise - hold); return np.where(t < rise, np.sin(np.minimum(t / rise, 1) * np.pi / 2) ** 2, 10 ** (-3 * d * d / (d + 6) / t60))
def split(x, hz): l = signal.sosfiltfilt(signal.butter(2, hz, fs=SR, output="sos"), x); return l, x - l
def even(x, k=.6, lo=1200, fast=3.5): # lo 以上的那层如果某一瞬间整条竖着亮一下，就是一声「嗒」：把它抹开
    l, h = split(x, lo); return l + h * np.minimum(1, (1.15 * own(h, 30) / own(h, fast)) ** k)
MID = np.array([125, 200, 315, 500, 800, 1250, 2000, 3150, 5000, 8000, 12000.])
def tone(x, want, how=.85, most=10): # 照着想要的音色曲线（每段占多少分贝）轻轻配平，几份变体才像同一只盒子
    N = 2 * max(len(x), 8192); X = np.fft.rfft(x, N); f = np.fft.rfftfreq(N, 1 / SR); P = abs(X) ** 2; have = np.array([10 * np.log10(P[(f >= c / 1.26) & (f < c * 1.26)].sum() / P.sum() + 1e-12) for c in MID]); d = np.array(want, float) - have; d -= np.average(d, weights=10 ** (np.array(want) / 10)); d = np.clip(d * how, -most, most)
    return np.fft.irfft(X * db(np.interp(np.log(np.maximum(f, 1)), np.log(MID), d)), N)[:len(x)]
def meat(x, rise, t60): l, h = split(soften(x, .8), 1400); e = touch(len(x) * 1000 / SR, rise, t60, 2); return swell(l, rise * .8) + ride(h, e, .8, 4) # 真的合书、放书：低的那半只把起头磨圆，高的那半照接触的强弱重新给，录音里硬碰硬的那一下就没有了
skin = lambda x, env, k=.7: ride(lp(hp(x, 850, .8), 2700, .8), env, k)          # 皮面
breath = lambda x, env, k=.9: ride(lp(hp(x, 2600, .8), 6000, .6), env, k)       # 一口气

# ---- 合上：盒口整条贴上的同时把盒里的空气挤出去，软、密、低，没有余响。十几毫秒到主体，皮面那层 90 毫秒里散完 ----
SHUT = [-14, -9, -5.5, -6.5, -8, -9, -11, -15.5, -19.5, -25, -31]
def shut(i, taps, k, book, leather, air, whump):
    b = press("shut%d" % i, taps, k, (0, 2.5, 5.5, 9), (.5, 1, .8, .35)); f = meat(T("shutbook%d" % i, *book), 10, 110)  # 身子；真的书合上那一下的肉和细节
    s = skin(T("shutskin%d" % i, *leather), touch(110, 11, 105, 3)); a = breath(T("air%d" % i, *air), touch(90, 14, 80, 3))         # 皮贴上皮；被压出去的一小口气，比皮晚两三毫秒
    w = lp(T("whump%d" % i, *whump), 400) * touch(100, 12, 110)                                                                      # 空气垫那一下的闷，只给戴耳机的人，很快就没有，不嗡
    x = mix(230, (b, 0, 0), (level(f), 1, -2), (level(s), 1, -7), (level(a), 1, -15), (level(w), 0, -7)); return room(damp(tone(swell(even(even(soften(x, .5, 1.5, 20)), .9, 4000, 1.5), 8), SHUT), 15, 75, 190), -22, 150)
shuts = [shut(0, (("Taps 3.wav", 483), ("Tap 1.wav", 7), ("Taps 4.wav", 438), ("Taps 1.wav", 310)), 1.26, (RPG + "bookClose.ogg", 72, 120), (STEP % 2, 0, 110), (RPG + "cloth2.ogg", 96, 90), (FOLEY + "cloth_drop-02.wav", 8, 100)),
         shut(1, (("Taps 4.wav", 2477), ("Taps 2.wav", 6), ("Taps 3.wav", 163), ("Taps 4.wav", 1534)), 1.22, (RPG + "bookPlace1.ogg", 56, 120), (STEP % 3, 0, 110), (RPG + "cloth4.ogg", 70, 90), (FOLEY + "cloth_drop-01.wav", 36, 100)),
         shut(2, (("Taps 4.wav", 2744), ("Taps 1.wav", 614), ("Tap 2.wav", 3), ("Taps 2.wav", 460)), 1.3, (RPG + "bookPlace3.ogg", 36, 120), (STEP % 4, 0, 110), (RPG + "cloth1.ogg", 385, 90), (FOLEY + "cloth_drop-03.wav", 24, 100))]
for i, x in enumerate(shuts): save("coverShut", i, x[:n_(270)])

# ---- 揭起：严丝合缝的盒口松开，一小口气柔着起、柔着收；盖子在 0.2 秒上下翻得最快，那时只有皮面折缝低低地弯一下，轻得像没有 ----
PUFF = [-24, -16, -10, -7.5, -7, -8, -10, -13.5, -17, -22, -29]; BEND = [-14, -8, -5, -6, -9, -13, -17, -23, -28, -33, -40]
def lift(i, puff, puff2, hide, fold):
    w = lambda x, hz: ride(lp(hp(x, 350), hz), touch(190, 42, 260, 4), .95, 7)                                                     # 布擦过去的气，磕碰全抹平，只剩气。两段不同的叠着，听不出布
    p = damp(tone(mix(200, (level(w(T("puff%d" % i, *puff), 7000)), 0, 0), (level(w(T("puffb%d" % i, *puff2), 4500)), 5, -2)), PUFF), 50, 180, 380)
    slow = curve(380, (0, 0), (80, .15), (212, 1), (290, .4), (378, 0)) ** 1.3                                                    # 照盖子转的快慢
    h = ride(lp(T("hide%d" % i, *hide, .15), 1500), slow[n_(20):], .85, 25); c = ride(hp(T("fold%d" % i, *fold, .15), 600), slow[n_(45):], .35, 25)   # 皮的身子；折缝一粒一粒让开，颗粒留着
    y = damp(tone(even(lp(mix(390, (level(h), 20, 0), (level(c), 45, -7)), 4000), .8), BEND), 205, 140, 420); return room(mix(400, (level(p), 0, 0), (level(y), 0, -14)), -21, 150)
lifts = [lift(0, (RPG + "cloth1.ogg", 372, 190), (RPG + "cloth4.ogg", 150, 170), (RPG + "dropLeather.ogg", 40, 330), (RPG + "handleSmallLeather2.ogg", 20, 280)),
         lift(1, (RPG + "cloth4.ogg", 190, 180), (RPG + "cloth2.ogg", 130, 170), (RPG + "cloth3.ogg", 60, 340), (RPG + "handleSmallLeather.ogg", 20, 280))]
for i, x in enumerate(lifts): save("coverLift", i, x[:n_(390)])

# ---- 翻到头：被折缝软软地拉住，只有一点皮和纸板受力，没有碰撞 ----
STOP = [-13, -8, -5, -6, -8.5, -11, -14, -19, -23, -28, -34]
def stop(i, tug, taps, leather):
    t = ride(T("tug%d" % i, *tug), touch(130, 15, 170), .8, 14); b = lp(press("stop%d" % i, taps, 1.45, (2, 6, 11, 17), (.4, 1, .7, .3)), 2200) * touch(130, 1, 150, 14); s = skin(T("strain%d" % i, *leather), touch(120, 18, 130, 6), .5)
    x = mix(170, (level(t), 0, -2), (b, 0, -3), (level(s), 2, -9)); return room(damp(tone(swell(even(soften(x, .5, 1.5, 20)), 12), STOP), 22, 80, 180), -21, 130)
stops = [stop(0, (RPG + "dropLeather.ogg", 160, 130), (("Taps 1.wav", 432), ("Taps 3.wav", 95), ("Taps 2.wav", 169), ("Taps 4.wav", 2205)), (RPG + "handleSmallLeather2.ogg", 120, 120)),
         stop(1, (RPG + "cloth3.ogg", 60, 130), (("Taps 4.wav", 2205), ("Taps 1.wav", 614), ("Taps 2.wav", 79), ("Taps 3.wav", 310)), (RPG + "handleSmallLeather2.ogg", 84, 120))]
for i, x in enumerate(stops): save("coverStop", i, x[:n_(200)])

# ---- 放回木桌：底角先轻轻碰到，五六十毫秒后整个底面放平，底下的空气被压出来一点，桌子应一声就完 ----
DOWN = [-13, -8, -5, -6, -7.5, -9, -11.5, -16.5, -20.5, -26, -32]
def down(i, corner, flat, taps, leather, air, gap):
    c = swell(soften(T("corner%d" % i, *corner), .8), 6); f = meat(T("flat%d" % i, *flat), 13, 130); b = swell(press("down%d" % i, taps, 1.18, (0, 3, 7, 12)), 6)
    s = skin(T("downskin%d" % i, *leather), touch(110, 12, 105, 3)); a = breath(T("under%d" % i, *air), touch(90, 26, 80))                 # 皮面贴上桌子；底下那口气在贴平以前就开始往外走
    x = mix(260, (level(c), 2, -12), (b, 4, -17), (level(f), gap, 0), (b, gap, -2), (level(s), gap, -7), (level(a), gap - 13, -16)); return room(damp(tone(even(even(x), .9, 4000, 1.5), DOWN), gap + 16, 80, 210), -20, 150)
downs = [down(0, (RPG + "bookPlace3.ogg", 10, 24), (RPG + "bookPlace3.ogg", 36, 130), (("Taps 2.wav", 460), ("Taps 4.wav", 1893), ("Taps 3.wav", 310), ("Taps 2.wav", 295)), (STEP % 1, 0, 110), (RPG + "cloth4.ogg", 200, 90), 54),
         down(1, (RPG + "bookPlace2.ogg", 34, 30), (RPG + "bookPlace2.ogg", 78, 130), (("Taps 3.wav", 310), ("Taps 4.wav", 829), ("Taps 1.wav", 175), ("Taps 4.wav", 1177)), (STEP % 4, 100, 110), (RPG + "cloth2.ogg", 200, 90), 61)]
for i, x in enumerate(downs): save("boxDown", i, x[:n_(270)])
