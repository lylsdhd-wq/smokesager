"""黄铜镀铬的翻盖煤油打火机：推开、弹到头、合上、滑进来。跑一遍就重做全部：python3 zippo.py"""
from kit import *
L = "/tmp/lib/CC0-Public-Domain-Sounds/"; P = "/tmp/lib/game-sfx-skill/packs/"; MECH = L + "bb - Smol Mechanisms (May 2021)/"; BOX = L + "bb - Toolbox Rummaging (Sept 2021)/"; KNIFE = L + "Micro Pack - Kitchen Knives/"

def bite(x, before=.6): # 把碰到的那一瞬对到开头：从第一下够响的地方往前留一点点
    k = np.where(abs(x) > abs(x).max() * .16)[0][0]; return x[max(0, k - n_(before)):]
def damp(x, t60): return x * np.exp(-6.91 * np.arange(len(x)) * 1000 / SR / t60) # 手或机身压着，余音走得更快
def lid(hit, modes, ms, seed, vary=1.5):
    """盖子自己的嗓子。同一个盖子，音高永远是那几条，每次只是碰的位置不同，所以各条的轻重不同。
    拿真实的碰触去推每条共振，再各自定好轻重。每条都是两根挨得很近的弦，慢慢地互相抵消又加强，真的薄壳就是这样，单根就成了电子音。"""
    r = np.random.default_rng(seed); x = np.r_[hit, np.zeros(max(0, n_(ms) - len(hit)))][:n_(ms)]; y = np.zeros(len(x))
    for hz, t60, g in modes:
        for k, (det, sub, tk) in enumerate(((1, 0, 1), (1 + r.uniform(.0025, .0055), -6 + r.uniform(-2, 2), .8))):
            q = np.exp(-6.91 / (SR * t60 * tk / 1000)); w = 2 * np.pi * hz * det / SR; m = signal.lfilter([1, 0, -1], [1, -2 * q * np.cos(w), q * q], x)
            y += m / max(np.sqrt((m * m).sum() * 4 * 6.91 / (SR * t60 * tk / 1000)), 1e-9) * db(g + sub + r.uniform(-vary, vary)) # 轻重按整条余音的力气定，不按最高那一点：不然录音里碰巧哪个音多一点，几份之间就会差出十分贝
    return y
def press(x, over=5, near=1.2, k=.8):
    """把扎出来的尖峰按平：比最响那 20 毫秒的平均高出 over 分贝的地方往下压。前后各看 near 毫秒，压的时候是圆的，不会裂。压完更实，不是更响。"""
    from scipy.ndimage import maximum_filter1d
    w = min(n_(20), len(x)); t = np.sqrt(np.convolve(x * x, np.ones(w) / w, "same").max()) * db(over); h = np.hanning(n_(near) * 2 + 1); a = np.convolve(maximum_filter1d(abs(x), n_(near) * 2 + 1), h / h.sum(), "same"); return x * np.minimum(1, t / np.maximum(a, 1e-9)) ** k

# ---------- zipStop：盖子弹到头的「叮」 ----------
# 音高照旧的那一声量出来：2418 和 2433 是主音，挨着，互相慢慢拍；3025、3576、4092、4230、5560 是陪着的，1137、1545 是壳的身子。
# 旧的到 6 千赫兹就没了，所以像隔着电话。往上按薄壳的规律接着排，越高收得越快；主音旁边的几条也留久一点，尾巴才不会只剩一根单音。
DING = [(1137, 90, -14), (1545, 90, -16), (2418, 400, 0), (2433, 300, -10), (2591, 170, -17), (3025, 330, -7), (3576, 230, -12), (4092, 160, -13), (4230, 220, -9), (5560, 190, -9), (6735, 190, -11), (7890, 155, -12), (9270, 150, -14), (10840, 105, -16), (12350, 75, -18)]
def ding(i):
    # 碰到头的那一下：弹簧刀弹到限位的真实录音，机件跟打火机的凸轮弹簧是一回事
    f, at, rate = (("Spring Loaded Blade 1.wav", 26, 1.06), ("Spring Loaded Blade 2.wav", 11, 1.1), ("Spring Loaded Blade 4.wav", 135, 1.02))[i]
    hit = speed(bite(hp(clean(take("zippo_stop%d" % i, MECH + f, at, 260)), 300)), rate); tap = press(soften(damp(hit, 80), .5), 6)
    tap = shelf(bell(tap, 3600, -5, .7), 6500, 2)
    # 碰一次之后还有很轻的一两下回弹，间隔越来越短
    gap = ((11.5, 19), (14, 22.5), (9.5, 16))[i]; push = mix(40, (fade(hit[:n_(6)], .8, 3.5), 0, 0), (fade(hit[n_(1):n_(5)], .5, 3), gap[0], -15), (fade(hit[n_(2):n_(5)], .5, 2), gap[1], -23))
    ring = lid(push, DING, 560, 16, .8) # 三份用同一个种子：盖子是同一个，弦跟弦怎么拍也就一样，差别只来自碰的那一下。16 是从四十个里挑的，落下去的快慢最像他喜欢的旧声音
    # 亮晶晶的空气：刀背轻敲的真实余音，只留 5 千赫兹以上
    f, at, rate = (("Big Knife - Tap 1.wav", 0, 1.03), ("Big Knife - Tap 2.wav", 0, .965), ("Big Knife - Tap 3.wav", 0, .99))[i]
    air = fade(damp(hp(hp(speed(bite(take("zippo_air%d" % i, KNIFE + f, at, 420)), rate), 5200), 5200), 330), 1.5, 60)
    x = press(mix(540, (level(ring, -20), 0, 0), (level(tap, -20), 0, (-11, -14, -11)[i]), (level(air, -20), .2, -11)), 5.5)
    return fade(room(x, -21, 160)[:n_(580)], 2.2, 130)

# ---------- zipLift：拇指把盖子推离凸轮 ----------
HELD = [(760, 42, -5), (1370, 40, -6), (2270, 44, -5), (3150, 34, -8), (4230, 30, -9), (5560, 26, -12)] # 盖子还捏在手里：还是它的嗓子，但一出声就被指肚按住了
def lift(i):
    f, at, rate = ((BOX + "Metal Hinge 2.wav", 36, .94), (MECH + "Spring Loaded Blade 4.wav", 0, .96), (BOX + "Click 2.wav", 0, .96))[i]
    tick = speed(bite(hp(clean(take("zippo_lift%d" % i, f, at, 90)), 260)), rate); tick = bell(soften(damp(tick, (26, 34, 24)[i]), .4), 3000, (-9, -6, -5)[i], .7)
    tick = shelf(tick, 6500, (-14, -5, 0)[i]) # 三段录音本来一亮两暗，拉到同一只手上
    hum = lid(fade(tick[:n_(5)], .5, 3), HELD, 80, 51 + i, 1)
    slip = rub(30, [(0, .15), (7, 1), (30, 0)], (2200, 6500), .8, 1100, 40 + i) # 凸轮在弹簧上滑过去的那一点点，比「嗒」早一点点到
    return fade(room(press(mix(100, (level(slip, -20), 0, -17), (level(tick, -20), 5, 0), (level(hum, -20), 5, -4)), 6), -22, 60)[:n_(118)], 2, 50)

# ---------- zipShut：盖子合上 ----------
HUSH = [(340, 80, -8), (520, 95, -5), (760, 105, -3), (1137, 80, -6), (1370, 88, -4), (2270, 92, -6), (2418, 70, -10), (3150, 60, -10), (3780, 50, -11), (5560, 42, -14), (7890, 30, -18)] # 还是同一个盖子，被机身压住，几条都哑了。340 和 520 是塞满棉花的内胆：实心的，让它沉下去
def shut(i):
    f, at, rate = ((L + "kenney_rpgaudio/Audio/metalLatch.ogg", 38, .84), (P + "motion/motion_clip_press-01.wav", 134, .86), (MECH + "Spring Loaded Blade 2.wav", 11, .84))[i]
    hit = speed(bite(hp(clean(take("zippo_shut%d" % i, f, at, 180)), (200, 300, 200)[i])), rate); tap = bell(soften(damp(hit, 34), .5), 3400, -4, .7); tap = shelf(tap, 6000, (-7, -2, -3)[i])
    weight = lp(damp(bite(take("zippo_weight%d" % i, L + "metal_interactions/metal_button_press%d.wav" % (1 + i % 2), 18 if i != 1 else 0, 120)), 70), 800)
    spring = lp(hp(damp(take("zippo_spring%d" % i, MECH + "Spring Loaded Blade %d.wav" % (3, 5, 1)[i], (30, 46, 40)[i], 120), 130), 1800), 7000); spring = bell(bell(spring, 5742, -18, 7), 5742, -12, 4) if i == 1 else spring # 凸轮弹簧把盖子往回一拉，咬住，很轻。第二段里有一根 5742 的哨音，挖掉
    x = mix(180, (level(lid(fade(hit[:n_(3.5)], .4, 2.5), HUSH, 180, 31 + i, 1), -20), 0, 0), (level(tap, -20), 0, (-1, 2, 1)[i]), (level(weight, -20), 0, -6), (level(fade(spring, 8, 40), -20), (11, 13, 10)[i], -18))
    x = shelf(x, 4200, (-5, 4, 1)[i]) # 三段录音一亮两暗，叠完再拉齐
    return fade(room(press(x, 5), -23, 90)[:n_(200)], 2, 80)

# ---------- zipGlide：打火机顺着桌面滑进来 ----------
def even(x, ms=140, k=.9): e = np.sqrt(np.convolve(x * x, np.hanning(n_(ms)) / np.hanning(n_(ms)).sum(), "same")); return x / np.maximum(e, e.max() * .05) ** k # 录音里慢的起伏抹平，强弱交给手速；比十分之一秒快的颗粒留着，那才是木纹
def slow(x, pace): return np.interp(np.cumsum(pace), np.arange(len(x)), x) # 越滑越慢：同一段木纹走得越来越慢，颗粒自己就变稀、变低，不用另外画
def glide(i):
    """推出来那一下最快最响，620 毫秒里一路慢下来、暗下来、轻下来，停住的时候什么都没有：手稳的人放东西，到头是不磕的。
    沉的是木头（托盘在木桌上拖），细的是金属底（金属刮过去，只借它 500 到 3000 赫兹那点涩）。上面只留一丝，不然就成了砂纸。"""
    t = np.arange(n_(730)) * 1000 / SR; u = np.clip(t / 620, 0, 1); v = (1 - u) ** 1.5 * np.sin(np.clip(t / 34, 0, 1) * np.pi / 2) ** 2; pace = 1 - .36 * u
    fine = slow(clean(take("zippo_fine%d" % i, P + "motion/motion_metal_scrape-02.wav", (330, 640)[i], 660)), pace); wood = slow(clean(take("zippo_wood%d" % i, P + "motion/motion_tray_slide-0%d.wav" % (1 + i), (230, 300)[i], 660)), pace)
    out = np.zeros(len(t)) # 每一条：从哪到哪、跟手速跟得多紧（越亮跟得越紧，慢下来先丢掉亮的）、多响
    for src, lo, hi, p, g in ((wood, 170, 480, .9, -6), (wood, 450, 1300, 1, 0), (fine, 480, 1500, 1.1, -3), (fine, 1500, 3200, 1.45, -6), (fine, 3200, 6000, 1.8, -12), (fine, 6000, 11000, 2.2, -18)): out += level(even(lp(hp(src, lo), hi)), -20) * v ** p * db(g)
    grain = rub(730, [(0, 0), (34, 1), (200, .62), (400, .27), (560, .06), (620, 0), (730, 0)], (800, 2600), .85, 650, 60 + i) # 桌面的细粒，越慢越稀
    out += level(grain, -20) * db(-11); w = np.hanning(n_(80)); w /= w.sum(); near = lambda y: np.sqrt(np.convolve(y * y, w, "same")) + 1e-6
    out *= (near(v) / near(out)) ** .9 # 叠完再量一遍，把整体的起落按回手速：开头最响，后面一路往下，录音自己不许在半路又鼓起来
    return fade(room(press(out, 7, 2, 1), -22, 110)[:n_(730)], 3, 60)

if __name__ == "__main__":
    for i in range(3): save("zipStop", i, ding(i)); save("zipLift", i, lift(i)); save("zipShut", i, shut(i))
    for i in range(2): save("zipGlide", i, glide(i))
