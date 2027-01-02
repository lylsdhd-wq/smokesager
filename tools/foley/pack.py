"""烟盒一组：lidLift lidStop lidShut packDown pick packGlide。python3 pack.py 跑一遍全部重做。
想的是同一只盒子：薄卡纸、半空的壳、里面有一点重量。壳很小，闷不住，所以身子在 350 到 1300 赫兹，几十毫秒就没了。
碰触用真实的纸牌落下的录音；折缝用「把一叠牌捻开」里一粒一粒的卡纸弹动；摩擦用「把牌从卡纸盒里抽出来」，本来就是卡纸蹭卡纸。
第二轮的主意：摩擦不再是一条沙。木纹和纸纹是长在东西上的，所以起伏按「走到哪儿了」来算，不按时间算：手快时纹理过得密，手慢时一粒一粒地过。"""
from kit import *
L = "/tmp/lib/CC0-Public-Domain-Sounds/"; G = "/tmp/lib/game-sfx-skill/packs/"
CARD = L + "kenney_casinoaudio/Audio/"; BOOK = L + "bb - Books, Paper, Writing (Jan 2021)/"

def part(name, path, at, dur, a, b, i=1.5, o=12, over=1.6, keep=.05):
    """剪宽一点存进 src，先拿宽的那段去底噪，再留 a 到 b 毫秒这一小块（a b 从剪下来的开头算）。"""
    x = clean(hp(take("pack_" + name, path, at, dur), 70), over=over, keep=keep); return fade(x[n_(a):n_(b)], i, o)
def veil(x, v, lo, hi, slope=1.2):
    """跟着手速变亮变暗：v 是 0 到 1 的手速，慢的时候高处先没。lo hi 是最慢、最快时开始往下掉的频率。"""
    f, t, Z = signal.stft(x, SR, nperseg=256, noverlap=224); k = np.clip((t * SR).astype(int), 0, len(v) - 1); fc = lo * (hi / lo) ** np.clip(v[k], 0, 1); g = (1 + (f[:, None] / fc[None]) ** 2) ** (-slope / 2); _, y = signal.istft(Z * g, SR, nperseg=256, noverlap=224); return np.r_[y, np.zeros(len(x))][:len(x)]
def dark(x, t0, half, top=9000, end=700, slope=1.6):
    """碰完以后高处先散：t0 毫秒起，每 half 毫秒往下掉的频率减半，一直掉到 end。真的碰触就是先没亮处、最后剩一点身子，不会一层亮沙一刀切断。"""
    t = np.arange(len(x)) * 1000 / SR; fc = np.maximum(end, top * .5 ** (np.maximum(0, t - t0) / half)); return veil(x, np.log(fc / end) / np.log(top / end), end, top, slope)
def ride(x, v, slow, fast):
    """顺着手速放录音：手快的时候纹理过得快，手慢的时候一粒一粒过。真的摩擦就是这样慢下来的。"""
    r = slow + (fast - slow) * np.clip(v, 0, 1); p = np.cumsum(r) % (len(x) - 2); up = signal.resample_poly(x, 4, 1); return np.interp(p * 4, np.arange(len(up)), up)
def even(x, ms=70, k=.7): # 录音自己的大起伏压平一些，留着小的忽强忽弱，强弱交给手速
    w = np.hanning(n_(ms) | 1); e = np.sqrt(np.convolve(x * x, w / w.sum(), "same")) + 1e-6; return x / (e / e.max()) ** k
def grain(v, across, seed, deep=.75):
    """纹理长在东西上：先沿着路面铺一条粗细不一的纹路，再按走到哪儿去读它。across 是整段路有多少道粗纹。返回 0 到 1 多的起伏。"""
    r = np.random.default_rng(seed); way = np.cumsum(v); way = way / way[-1]; g = np.zeros(len(v))
    for k, a in ((1, 1.), (2.7, .75), (6.3, .5)): m = int(across * k) + 8; g += a * np.interp(way * (m - 6), np.arange(m), r.normal(0, 1, m))
    g = np.exp(deep * g / g.std()); return g / np.sqrt((g ** 2).mean())
_chips = None
def chips():
    """从「把牌捻开」里把一粒一粒的卡纸弹动单独摘出来，每粒 11 毫秒左右，调到一样响，一共几十粒，谁也不重复谁。"""
    global _chips
    if _chips is None:
        _chips = []
        for x in (take("pack_fan", CARD + "cardFan1.ogg", 20, 520), take("pack_fan2", CARD + "cardFan2.ogg", 330, 660)):
            x = lp(hp(hp(clean(hp(x, 70), over=1.5), 320), 320), 11000); e = np.sqrt(np.convolve(x * x, np.ones(n_(1)) / n_(1), "same")); pk, _ = signal.find_peaks(e, distance=n_(10), prominence=e.max() * .03)
            for p in pk:
                c = x[max(0, p - n_(2.2)):p + n_(9)]
                if len(c) > n_(8): c = fade(c, 1.2, 6.5); _chips.append(c / np.sqrt((c * c).sum()) * 2)
    return _chips
def crackle(v, n, seed, wild=.55, least=.25):
    """折缝弯过去：弯过同样的角度，卡纸就松开差不多那么多粒，所以弯得快就密，弯得慢就疏；每粒轻重不一样，间隔也故意不齐，齐了就成了拉链。least 是最慢的时候还剩多响。"""
    r = np.random.default_rng(seed); way = np.cumsum(v); way = way / way[-1]; C = chips(); y = np.zeros(len(v) + n_(20)); order = r.permutation(len(C)); u = (np.arange(n) + r.uniform(.02, .98, n)) / n
    for j, q in enumerate(u):
        p = int(np.searchsorted(way, q)); c = speed(C[order[j % len(C)]], r.uniform(.84, 1.16)); g = (least + (1 - least) * v[min(p, len(v) - 1)]) * np.exp(r.normal(0, wild)) * r.choice([-1, 1]); k = min(len(c), len(y) - p); y[p:p + k] += c[:k] * g
    return y[:len(v)]
def done(name, i, x, ms, wet=-20, tail=60, top=-3, rt=160, k=1.3):
    """先把冒出来的一两个尖顶压圆（k 越大越圆），再进同一间屋子，收一点 8 千赫兹以上的嘶。"""
    x = drive(x, k); y = shelf(room(x, wet, rt), 8000, top)[:n_(ms)]; y = np.r_[y, np.zeros(n_(ms) - len(y))]; save(name, i, fade(y, .5, tail))

# 盒子的身子。纸壳阻尼很大，每个峰都很宽，听不出音高，只听得出「空的、纸的」。
SHELL = [(420, 30, 0), (690, 24, -2), (1130, 17, -5), (1720, 12, -9)]
def shell(hit, k=1, ms=130, modes=SHELL): return body(lp(hit, 3200), [(hz * k, t, g) for hz, t, g in modes], ms)

def lid_lift():
    """拇指一顶，折缝弯过去。主角是折缝里一粒一粒松开的卡纸，底下垫一层很轻的盖边蹭内框。
    真的盖子 70 毫秒时最快，弯过六成以后盖边已经离开内框，所以声音 120 毫秒以内就说完，剩下只有屋子里的一点散。
    开头那一下松扣磨得几乎听不见，只当作第一粒。"""
    box1 = part("box1", CARD + "cardTakeOutPackage1.ogg", 0, 490, 40, 345); box2 = part("box2", CARD + "cardTakeOutPackage2.ogg", 0, 560, 30, 455); tick = part("place2", CARD + "cardPlace2.ogg", 0, 456, 138, 162, 3, 12)
    for i, (rubs, at, top, n, seed, k) in enumerate(((box1, 60, 54, 19, 3, 1.), (box2, 190, 48, 17, 11, 1.05), (box1, 140, 60, 16, 27, .96))):
        v = curve(150, (0, 0), (9, .22), (top, 1), (top + 34, .55), (118, .1), (150, 0))
        fold = soften(veil(crackle(v, n, seed, .42, .08), v, 1800, 7500), .35); edge = veil(ride(even(rubs)[n_(at):], v, .55, 1.), v, 1300, 5600) * v * grain(v, 9, seed + 50, .7); t = lp(soften(tick, .9), 4000)
        x = mix(190, (level(fold, -24, 30), 3, 0), (level(edge, -24, 30), 3, -7), (level(shell(fold, 1.1 * k, 170), -24, 30), 4, -4), (level(t, -24, 10), 1, -9))
        done("lidLift", i, bell(low(x, 260, -3), 3200, -2.5, .8), 230, -20, 70)

def lid_stop():
    """盖子开到头，卡纸自己弹住：一下很软的「哒」。壳比整盒小，所以高一点、短一点。没有第二下，回弹太轻，听不见才对。"""
    hits = [part("slide8", CARD + "cardSlide8.ogg", 120, 300, 145, 174, 3, 20), part("place4", CARD + "cardPlace4.ogg", 200, 400, 132, 160, 3, 20)]
    for i, (t, k) in enumerate(zip(hits, (1.32, 1.26))):
        t = low(soften(t, .8), 260, -6); v = curve(40, (0, 0), (5, 1), (16, .4), (36, 0)); f = crackle(v, 4, 31 + i, .3, .1)
        x = mix(110, (level(t, -24, 10), 1, 0), (level(shell(t, k, 80), -24, 14), 2, -2), (level(f, -24, 20), 4, (-3, -7)[i]))
        done("lidStop", i, dark(bell(x, 3000, -2.5, .8), 10, 17, 11000, 900), 140, -21, 55)

def lid_shut():
    """盖边扣进内框：小、脆、轻，一下就走。纸牌落下的那一下自带两次很近的接触，正好是盖子两个角先后到。高处 30 毫秒内散掉，后面不留沙。"""
    hits = [part("place3", CARD + "cardPlace3.ogg", 300, 400, 152, 190, 2.5, 22), part("place2", CARD + "cardPlace2.ogg", 0, 456, 193, 228, 2.5, 20), part("place4", CARD + "cardPlace4.ogg", 200, 400, 131, 168, 2.5, 20)]
    for i, k in enumerate((1., 1.05, .96)):
        h = shelf(hp(low(soften(hits[i], .9, .8, 14), 320, -8), 160), 4500, (-4, 0, 0)[i]); two = lp(speed(soften(hits[(i + 1) % 3], .9, .8, 14), 1.1), 6000)
        x = mix(130, (level(h, -24, 10), 0, 0), (level(shell(h, 1.12 * k, 100), -24, 14), 1, -4), (level(two, -24, 10), 9 + 2 * i, -8))
        done("lidShut", i, dark(bell(x, 3100, -3, .8), 9, 15, 12000, 1000, 1.4), 160, -21, 70, k=2.)

def pack_down():
    """一盒烟轻轻落在木架上：底边一头先碰，二十来毫秒后整个底放平，里面的烟跟着轻轻一挪，挪的是一两粒，不是一片沙。"""
    st = lambda a, b: part("stack", G + "motion/motion_paper_stack-01.wav", 540, 640, a, b, 4, 30); flat = [st(112, 175), st(566, 622)]; edge = [part("place4", CARD + "cardPlace4.ogg", 200, 400, 112, 132, 3, 12), part("slide3", CARD + "cardSlide3.ogg", 0, 300, 78, 104, 3, 14)]; wood = part("tap", BOOK + "Softcover Tap 1.wav", 0, 390, 0, 70, 1.5, 45)
    for i, (gap, k) in enumerate(((20, .8), (24, .76))):
        e = lp(soften(edge[i], .9), 7000); m = low(soften(flat[i], .8), 260, (-3, -8)[i]); v = curve(90, (0, 0), (18, 1), (50, .4), (90, 0)); s = lp(crackle(v, 6, 61 + i, .5), 7000)
        x = mix(170, (level(e, -24, 8), 1, -8), (level(m, -24, 20), gap, 0), (level(shell(m, k, 120), -24, 20), gap + 1, -1), (level(wood, -24, 15), gap + 1, -7), (level(s, -24, 20), gap + 14, -11))
        done("packDown", i, dark(bell(x, 3000, -2, .8), gap + 14, 24, 12000, 700), 210, -19, 80)

def pick():
    """拿起来：指头先贴上纸面（很轻、没有头），一提，盒底离开木头时松开一下，里面的烟挪一两粒，然后就没有了。"""
    grip = part("skin", L + "kenney_rpgaudio/Audio/handleSmallLeather2.ogg", 0, 307, 80, 240, 10, 40); box1 = part("box1", CARD + "cardTakeOutPackage1.ogg", 0, 490, 40, 345); off = [part("slide7", CARD + "cardSlide7.ogg", 150, 300, 180, 225, 4, 25), part("slide8", CARD + "cardSlide8.ogg", 120, 300, 140, 185, 4, 25)]
    for i, (at, top) in enumerate(((30, 92), (125, 100))):
        v = curve(170, (0, 0), (24, .4), (56, .3), (top, 1), (top + 30, .25), (170, 0)); s = veil(even(box1)[n_(at):][:len(v)], v, 1300, 5200) * v * grain(v, 10, 81 + i, .8); o = low(soften(off[i], .9), 240, -4); w = curve(80, (0, 0), (20, 1), (80, 0))
        x = mix(200, (level(lp(grip, 5000) * curve(160, (0, 0), (30, .8), (70, .45), (160, 0))[:len(grip)], -24, 30), 1, -10), (level(s, -24, 30), 2, -4), (level(o, -24, 12), top - 6, -4), (level(shell(o, .85, 90), -24, 20), top - 5, -4), (level(lp(crackle(w, 4, 91 + i, .3, .1), 5000), -24, 20), top + 16, -13))
        done("pick", i, dark(bell(low(x, 220, -3), 3000, -2, .8), top + 8, 20, 9000, 700), 240, -20, 80)

def pack_glide():
    """从画面外顺着木桌滑进来。头三分之一在画面外，声音跟着它靠近；露面时最快，往后一路减速，620 毫秒停稳。
    木纹按走过的路来算：快的时候一道一道连成片，慢下来就听得出一道一道，最后两三道几乎是数着过去的。停的时候没有「啪」，只是没了。"""
    tray = part("tray", G + "motion/motion_tray_slide-01.wav", 60, 900, 0, 900); box2 = part("box2", CARD + "cardTakeOutPackage2.ogg", 0, 560, 30, 455); cover = part("cover", G + "motion/motion_sketchbook-01.wav", 350, 650, 0, 650)
    for i, (c0, t0) in enumerate(((0, 60), (230, 330))):
        v = curve(640, (0, 0), (80, .3), (225, 1), (300, .85), (400, .45), (500, .17), (580, .05), (625, 0)); roll = lambda x, k: np.roll(x, -n_(k)); g = grain(v, 26, (134, 116)[i], .8)
        base = veil(ride(even(roll(tray, t0)), v, .45, 1.1), v, 500, 3200); skin = veil(ride(even(roll(cover, c0)), v, .4, 1.05), v, 800, 5200); air = hp(veil(ride(even(roll(box2, c0 / 2)), v, .35, .9), v, 900, 7000), 2200); nick = veil(crackle(v, 34, 111 + i, .7), v, 1200, 5500)
        loud_ = v; nick = nick * v ** 1.5; x = mix(640, (level(base * loud_ * g ** .8, -24), 0, -1), (level(skin * loud_ * g, -24), 0, 0), (level(air * loud_ ** 1.3 * g ** 1.3, -24), 0, -8), (level(nick, -24), 0, -5), (level(shell(nick, .8, 640), -24), 0, -7))
        done("packGlide", i, soften(bell(x, 3000, -2, .8), .4, 1.5, 30), 730, -19, 90, k=1.1)

if __name__ == "__main__": lid_lift(); lid_stop(); lid_shut(); pack_down(); pick(); pack_glide()
