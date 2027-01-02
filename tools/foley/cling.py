"""Lucy 那只打火机的盖子：解扣 clingLift、开到头 cling、合上 clingShut。

想法：真的厚黄铜被碰一下，是所有余音同一瞬间一起响，头几毫秒最亮最乱，然后高的先走，最后只剩它自己的嗓子。
第一轮把每条余音从不同录音里单独抠出来再拼，各有各的起头，拼起来就慢慢鼓到七十多毫秒才最响，像弓拉的。
这一轮只有一次碰触：三毫秒多的真实轻碰，同时去碰整组共振，所以全体同相起步、四毫秒以内到顶，之后只许往下掉。
前几十毫秒的金属质感用整段真实的厨刀轻碰垫底，里面有几十条录下来的真余音，按高的快、低的慢把它收走。"""
from kit import *
LIB = "/tmp/lib/CC0-Public-Domain-Sounds/"; PACK = "/tmp/lib/game-sfx-skill/packs/foley/"
KNIFE = LIB + "Micro Pack - Kitchen Knives/Big Knife - Tap %d.wav"; TOOL = LIB + "bb - Toolbox Rummaging (Sept 2021)/"

def onset(x, pre=.5, th=.22): # 从碰到的那一下开始，前面只留半毫秒
    k = int(np.argmax(abs(x) > abs(x).max() * th)); return x[max(0, k - n_(pre)):]
def unit(x): return x / max(abs(x).max(), 1e-9)
def press(x, over=8, ratio=2., win=2.2): # 把最尖的几毫秒按矮一点：只压比顶低 over 分贝以上的部分。按的是对称的包络，原来在往下掉的还是在往下掉，不会像 soften 那样压成慢慢鼓起来
    w = np.hanning(n_(win)); e = np.sqrt(np.convolve(x * x, w / w.sum(), "same")); th = e.max() * db(-over); return x * np.maximum(e / th, 1) ** -(1 - 1 / ratio)
def damp(x, *points, at=0): # 按高低分快慢地收：points 是 (赫兹, 多少毫秒掉 60 分贝)。频谱上是一条斜坡，不是一刀
    f, t, Z = signal.stft(x, SR, nperseg=256, noverlap=224); p = np.array(points, float); T = np.exp(np.interp(np.log(np.maximum(f, 50)), np.log(p[:, 0]), np.log(p[:, 1])))
    _, y = signal.istft(Z * np.exp(-6.91 * np.maximum(t * 1000 - at, 0) / T[:, None]), SR, nperseg=256, noverlap=224); return y[:len(x)]
def ring(hit, rows, ms):
    """同一下真实的轻碰，同时碰响所有共振。rows 是 (赫兹, 余音毫秒, 分贝, 影子差几赫兹, 影子分贝)。
    每条头一小段掉得稍快（真的金属都这样）。影子是挨得很近的另一条，被同一下碰响，所以同相起步，慢慢才错开。
    隔一条翻一次正负：耳朵在盖子外面，各条振动有的朝外有的朝里，全朝一边就会叠出一根吓人的尖。"""
    y = np.zeros(n_(ms))
    for j, (hz, t60, g, off, sg) in enumerate(rows):
        m = [(hz, t60, 0), (hz, t60 * .2, -10)] + ([(hz + off, t60 * .85, sg)] if off else []); y += unit(body(hit, m, ms)) * db(g) * (1, 1, -1, -1)[j % 4]
    return y

# 第一把录音里其实碰了两下，只用 42 毫秒处的第二下
KN = [onset(take("cling_knife1", KNIFE % 1, 42, 420)), onset(take("cling_knife2", KNIFE % 2, 0, 420)), onset(take("cling_knife3", KNIFE % 3, 0, 420))]
TICK = [onset(take("cling_tick0", TOOL + "Click 1.wav", 3, 60)), onset(take("cling_tick1", TOOL + "Click 1.wav", 705, 60)), onset(take("cling_tick2", TOOL + "Click 2.wav", 1098, 60)), onset(take("cling_tick3", TOOL + "Click 2.wav", 3, 60))]
THUNK = take("cling_thunk", TOOL + "Good Thunk.wav", 0, 120); LATCH = [onset(take("cling_latch0", PACK + "foley_latch-03.wav", 119, 120)), onset(take("cling_latch1", PACK + "foley_clip-01.wav", 1, 120)), onset(take("cling_latch2", LIB + "kenney_rpgaudio/Audio/metalClick.ogg", 268, 120))]

def cling(i):
    """盖子开到头，厚黄铜碰到限位。2774 是它的嗓子，最长；上面每条都更轻更短，越高越先走。"""
    r = np.random.default_rng(40 + i); v = lambda: r.uniform(-1.2, 1.2); hit = fade(lp(soften(TICK[i][:n_(3.6)], .6), 9000), .3, 1.6)
    rows = [(1038, 380, -12, 2.1, -9), (1873, 680, -6, -3.4, -6), (2774, 980, 0, 2.3, -9), (3428, 680, -7, -4.1, -6), (4430, 430, -8, 4.3, -9), (5760, 280, -8, -5.2, -9), (7180, 190, -10, 7, -9), (8840, 120, -13, 0, 0), (10900, 70, -18, 0, 0)]
    m = ring(hit, [(hz, t, g + (v() if hz != 2774 else 0), o, s) for hz, t, g, o, s in rows], 1000)
    # 垫底的真录音：稍微改快慢，让厨刀最响的那条正好落在打火机自己的音上（1865 到 1873、5703 到 5760、4741 到 4430），两边就合成一件东西
    k = speed(KN[i], [1873 / 1865, 5760 / 5703, 4430 / 4741][i]); k = fade(hp(soften(k, .5, .5, 12), 700), .4, 60); k = damp(k, (700, 300), (2000, 240), (4500, 150), (8000, 85), (12000, 45))
    k = shelf(k, 9000, -4)
    c = unit(fade(hp(soften(TICK[i][:n_(7)], .6), 900), .3, 4)) # 碰到的那一点点质感
    x = mix(1000, (m, 0, 0), (unit(k), 0, -10), (c, 0, -17), (unit(body(hit, [(392, 80, 0), (655, 110, -2)], 200)), 0, -14)) # 最后一层是厚度，戴耳机的人能觉出它沉
    x = room(press(x), -22, 200)[:n_(1000)]; return shape(x, (0, 1), (560, 1), (1000, 0))

def lift(i):
    """解扣：拇指先顶到（很轻的一点），再过七八毫秒卡着的两块铜松开。就这一小下，后面是薄薄一层铜的余音。"""
    t = speed(TICK[(i + 1) % 4], .90 + .03 * i); t = unit(lp(hp(soften(t[:n_(9)], .6), 300), 8200)); t = bell(shelf(fade(t, .4, 5), 5500, -3), 2900, -4, .8) # 录音里跟着还有第二下，只留头一下
    pre = unit(fade(lp(hp(TICK[(i + 3) % 4][:n_(6)], 500), 5200), .8, 3.5)); gap = [7.5, 8.6, 6.8][i]
    m = ring(fade(t[:n_(4)], .3, 2), [(655, 60, -7, 0, 0), (1038, 80, -6, 0, 0), (1873, 110, -3, 5, -9), (2774, 120, -5, -6, -9), (3428, 90, -7, 0, 0), (4430, 70, -9, 0, 0), (5760, 52, -10, 0, 0), (7180, 36, -13, 0, 0)], 80)
    x = mix(85, (pre, .5, -19), (t, gap, -3), (unit(m), gap, -2)); return fade(room(x, -23, 60)[:n_(85)], .5, 45)

def shut(i):
    """合上：厚铜贴住厚铜。先挨到一点，三四毫秒后坐实，坐实的那一下最响。它被另一半捂着，所以每条共振都只剩一小截，高的几乎没有。"""
    k = hp(speed(LATCH[i], [.86, .88, .80][i]), 200); k = shelf(k, 3200, [5, 0, 3][i]); k = lp(soften(k, .6, .5, 12), 9000); hit = fade(k[:n_(5)], .3, 3)
    k = unit(fade(damp(k, (150, 50), (350, 80), (1000, 100), (4000, 70), (9000, 40)), .3, 40))
    m = ring(hit, [(392, 80, -7, 0, 0), (710, 120, -2, 4, -9), (1038, 110, -3, 0, 0), (1524, 100, -4, -5, -9), (1873, 95, -5, 0, 0), (2774, 90, -8, 0, 0), (3428, 64, -11, 0, 0), (4430, 48, -13, 0, 0), (5760, 36, -14, 0, 0), (7180, 26, -17, 0, 0)], 180)
    touch = unit(lp(soften(TICK[(i + 2) % 4], .6), 8500)); low_ = unit(damp(lp(hp(THUNK, 140), 420), (100, 90), (400, 110))); gap = [3.4, 4.0, 2.9][i]; tap = fade(touch[:n_(8)], .3, 5)
    x = mix(200, (tap, .5, -15), (tap, gap, -13), (k, gap, -4), (unit(m), gap, 0), (low_, gap - 2.5, -18)); return shape(room(press(x), -22, 120)[:n_(200)], (0, 1), (90, 1), (200, 0))

if __name__ == "__main__":
    for i in range(3): save("clingLift", i, lift(i)); save("cling", i, cling(i)); save("clingShut", i, shut(i))
