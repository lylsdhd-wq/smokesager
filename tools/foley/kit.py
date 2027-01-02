"""拟音工具箱。所有声音都离线做好：真实录音剪出来，再修音、分层、放进一点房间，存成 out/<名字>_<第几份>.wav。
单位：时间用毫秒，音量用分贝，频率用赫兹。数组都是 32 kHz 单声道浮点。"""
import os, json, subprocess, hashlib, numpy as np
from scipy import signal
SR = 32000
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "out"); CACHE = "/tmp/foley-cache"; os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
n_ = lambda ms: int(round(ms * SR / 1000))
db = lambda d: 10 ** (d / 20)

def load(path, at=0, dur=None):
    """读一段录音（任何格式），at 从哪开始，dur 多长，都是毫秒。低频的手抖和桌子震动先去掉。"""
    key = os.path.join(CACHE, hashlib.sha1((os.path.abspath(path) + str(os.stat(path).st_mtime_ns)).encode()).hexdigest() + ".npy")
    if not os.path.exists(key):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
        np.save(key + ".%d.npy" % os.getpid(), np.frombuffer(raw, "<f4").astype(float)); os.replace(key + ".%d.npy" % os.getpid(), key)
    x = np.load(key); a = n_(at); x = x[a:] if dur is None else x[a:a + n_(dur)]; return x.copy()

def _sos(kind, hz, q=.707, gain=0):
    w = 2 * np.pi * min(hz, SR * .49) / SR; A = 10 ** (gain / 40); c, s = np.cos(w), np.sin(w); al = s / (2 * q)
    if kind == "lp": b, a = [(1 - c) / 2, 1 - c, (1 - c) / 2], [1 + al, -2 * c, 1 - al]
    elif kind == "hp": b, a = [(1 + c) / 2, -(1 + c), (1 + c) / 2], [1 + al, -2 * c, 1 - al]
    elif kind == "bp": b, a = [al, 0, -al], [1 + al, -2 * c, 1 - al]
    elif kind == "bell": b, a = [1 + al * A, -2 * c, 1 - al * A], [1 + al / A, -2 * c, 1 - al / A]
    else:
        r = 2 * np.sqrt(A) * al; k = 1 if kind == "low" else -1
        b = [A * ((A + 1) - k * (A - 1) * c + r), 2 * k * A * ((A - 1) - k * (A + 1) * c), A * ((A + 1) - k * (A - 1) * c - r)]
        a = [(A + 1) + k * (A - 1) * c + r, -2 * k * ((A - 1) + k * (A + 1) * c), (A + 1) + k * (A - 1) * c - r]
    return np.array([np.r_[np.array(b) / a[0], 1, a[1] / a[0], a[2] / a[0]]])
def eq(x, kind, hz, q=.707, gain=0): return signal.sosfilt(_sos(kind, hz, q, gain), x)   # kind：lp hp bp bell low high（后两个是搁架）
hp = lambda x, hz, q=.707: eq(x, "hp", hz, q); lp = lambda x, hz, q=.707: eq(x, "lp", hz, q); bp = lambda x, hz, q=1.: eq(x, "bp", hz, q); bell = lambda x, hz, gain, q=1.: eq(x, "bell", hz, q, gain)
shelf = lambda x, hz, gain: eq(x, "high", hz, .6, gain); low = lambda x, hz, gain: eq(x, "low", hz, .6, gain)

def speed(x, k): # 快慢连着音高一起变：k 大于 1 更短更尖
    m = max(2, int(len(x) / k)); return np.interp(np.arange(m) * k, np.arange(len(x)), x)
def stretch(x, k): # 只改长短不改音高。k=2 是拉长一倍。适合摩擦声，别用在碰撞上
    f, t, Z = signal.stft(x, SR, nperseg=1024, noverlap=896); rng = np.random.default_rng(1); T = int(Z.shape[1] * k); src = np.linspace(0, Z.shape[1] - 1, T); i = np.floor(src).astype(int); j = np.minimum(i + 1, Z.shape[1] - 1); M = abs(Z[:, i]) * (1 - (src - i)) + abs(Z[:, j]) * (src - i)
    ph = np.angle(Z[:, 0:1]); adv = np.angle(Z[:, 1:] * np.conj(Z[:, :-1])); adv = np.c_[adv, adv[:, -1:]][:, i]; P = ph + np.cumsum(adv, 1) + rng.normal(0, .35, M.shape)
    _, y = signal.istft(M * np.exp(1j * P), SR, nperseg=1024, noverlap=896); return y
def clean(x, floor_ms=120, over=1.6, keep=.06): # 去掉录音的底噪：拿最安静的一段当底子，低于它的压下去
    f, t, Z = signal.stft(x, SR, nperseg=512, noverlap=384); M = abs(Z); e = M.sum(0); k = max(3, int(floor_ms / 4)); q = np.argsort(e)[:k]; N = np.median(M[:, q], 1)[:, None] * over; G = np.clip(1 - (N / np.maximum(M, 1e-9)) ** 2, keep, 1); G = signal.convolve2d(G, np.ones((3, 3)) / 9, mode="same", boundary="symm"); _, y = signal.istft(Z * G, SR, nperseg=512, noverlap=384); return y[:len(x)]
def soften(x, amount=.5, fast=1.2, slow=18): # 把起头那一下磕碰磨圆。amount 0 到 1
    a = abs(x); f = signal.lfilter([1 - np.exp(-1 / n_(fast))], [1, -np.exp(-1 / n_(fast))], a); s = signal.lfilter([1 - np.exp(-1 / n_(slow))], [1, -np.exp(-1 / n_(slow))], a); return x / (1 + amount * np.maximum(0, f / np.maximum(s, 1e-7) - 1))
def drive(x, k=1.5): return np.tanh(x / max(abs(x).max(), 1e-9) * k) * abs(x).max() / np.tanh(k)

def curve(ms, *points): # 音量曲线：curve(300, (0,0),(60,1),(300,0))，点和点之间平滑过去
    t = np.arange(n_(ms)) * 1000 / SR; p = np.array(points, float); i = np.clip(np.searchsorted(p[:, 0], t, "right") - 1, 0, len(p) - 2); u = np.clip((t - p[i, 0]) / np.maximum(p[i + 1, 0] - p[i, 0], 1e-6), 0, 1); u = u * u * (3 - 2 * u); return p[i, 1] * (1 - u) + p[i + 1, 1] * u
def shape(x, *points): m = curve(len(x) * 1000 / SR, *points); k = min(len(m), len(x)); return x[:k] * m[:k]
def fade(x, a=3, b=40): x = x.copy(); i, o = min(n_(a), len(x)), min(n_(b), len(x)); x[:i] *= np.sin(np.linspace(0, np.pi / 2, i)) ** 2; x[len(x) - o:] *= np.cos(np.linspace(0, np.pi / 2, o)) ** 2; return x
def level(x, d=-20, win=50): # 最响的 50 毫秒定在 d 分贝。分层以前先统一，再用 mix 里的分贝数调比例
    w = min(n_(win), len(x)); e = np.sqrt(np.convolve(x * x, np.ones(w) / w, "same").max()); return x * db(d) / max(e, 1e-9)
def mix(ms, *layers): # mix(500, (x, 从第几毫秒, 分贝), ...)
    out = np.zeros(n_(ms))
    for x, at, g in layers: a = n_(at); k = min(len(x), len(out) - a); out[a:a + k] += x[:k] * db(g) if k > 0 else 0
    return out
def noise(ms, seed=1): return np.random.default_rng(seed).normal(0, .2, n_(ms))
def rub(ms, points, hz=(900, 4200), grit=.5, rate=340, seed=1):
    """两样东西轻轻擦过去：points 是手的快慢（音量曲线），快的时候更亮。grit 是颗粒感，rate 是每秒多少粒。"""
    r = np.random.default_rng(seed); v = curve(ms, *points); N = len(v); y = np.zeros(N); base = r.normal(0, 1, N); g = np.zeros(N); hits = r.random(N) < rate * v / SR; g[hits] = r.exponential(1, hits.sum()) * r.choice([-1, 1], hits.sum()); g = signal.lfilter([1], [1, -np.exp(-1 / (SR * .00045))], g)
    drift = signal.sosfiltfilt(signal.butter(2, 14, fs=SR, output="sos"), r.normal(0, 1, N + 4000))[2000:2000 + N]; drift = 1 + .45 * drift / max(drift.std(), 1e-9) * .6
    src = base * (1 - grit) * .5 + g * grit * 1.6; lo = signal.sosfilt(signal.butter(2, [hz[0], min(hz[0] * 2.6, hz[1])], "band", fs=SR, output="sos"), src); hi = signal.sosfilt(signal.butter(2, [hz[0] * 1.8, hz[1] * 1.9], "band", fs=SR, output="sos"), src); return (lo * (1 - .5 * v) + hi * v * .8) * v * np.clip(drift, .25, 1.9) * .2
def body(hit, modes, ms=400): # 有身子的东西被碰了一下：hit 是真实的碰触声或短噪声，modes 是 [(赫兹, 余音毫秒, 分贝), ...]。别用纯正弦，那就是电子音
    x = np.r_[hit, np.zeros(max(0, n_(ms) - len(hit)))]; y = np.zeros(len(x))
    for hz, t60, g in modes: r = np.exp(-6.91 / (SR * t60 / 1000)); w = 2 * np.pi * hz / SR; y += signal.lfilter([1 - r, 0, -(1 - r)], [1, -2 * r * np.cos(w), r * r], x) * db(g)
    return y
def room(x, wet=-20, ms=180, bright=4200, seed=7): # 一点点屋子：几下早反射加一小段越来越暗的尾巴。wet 是尾巴比原声低多少
    r = np.random.default_rng(seed); N = n_(ms); t = np.arange(N) / SR; ir = r.normal(0, 1, N) * np.exp(-6.91 * t / (ms / 1000)); ir = lp(ir, bright) * np.clip(t / .006, 0, 1); ir /= np.sqrt((ir ** 2).sum()) * 1.0
    for d, g in ((5.3, .5), (8.9, -.38), (13.7, .3), (21.1, -.2)): ir[n_(d)] += g
    return np.r_[x, np.zeros(N)] + np.r_[signal.fftconvolve(x, ir), 0][:len(x) + N] * db(wet)
def trim(x, d=-62, pad=6): # 两头的安静剪掉
    e = np.sqrt(np.convolve(x * x, np.ones(n_(2)) / n_(2), "same")); k = np.where(e > e.max() * db(d))[0]; return x[max(0, k[0] - n_(pad)):k[-1] + n_(pad)]
def loop(x, ms, over=400): # 做成接得上的循环：结尾跟开头等功率交叉
    a, b = n_(ms), n_(over); y = x[:a + b].copy(); u = np.linspace(0, np.pi / 2, b); z = y[:a].copy(); z[:b] = y[:b] * np.sin(u) + y[a:a + b] * np.cos(u); return z
def save(name, i, x, looped=False):
    from scipy.io import wavfile
    x = hp(x, 90) if not looped else x; x = x if looped else fade(x, 1.5, 25); assert np.isfinite(x).all() and abs(x).max() > 1e-6, name; x = x / abs(x).max() * .8; wavfile.write(os.path.join(OUT, "%s_%d.wav" % (name, i)), SR, x.astype("<f4")); return x

def aweight(f): f = np.maximum(f, 1e-3); a = 12194. ** 2 * f ** 4 / ((f ** 2 + 20.6 ** 2) * np.sqrt((f ** 2 + 107.7 ** 2) * (f ** 2 + 737.9 ** 2)) * (f ** 2 + 12194. ** 2)); return a * 1.2589
def loud(x, win=50): X = np.fft.rfft(x, len(x) + 2048); y = np.fft.irfft(X * aweight(np.fft.rfftfreq(len(x) + 2048, 1 / SR)))[:len(x)]; w = min(n_(win), len(x)); return 10 * np.log10(max(np.convolve(y * y, np.ones(w) / w, "same").max(), 1e-14)) # 耳朵听着最响的 50 毫秒

SOURCES = os.path.join(HERE, "src", "sources.json")
def take(name, path, at=0, dur=None):
    """从录音库里剪一段，第一次会把剪下来的这段存进 src/<name>.wav，出处记进 src/sources.json（全部 CC0）。以后直接读 src 里的，录音库不在也能重做。"""
    f = os.path.join(HERE, "src", name + ".wav"); want = "%s | %s | %s | CC0" % (path.split("/tmp/lib/")[-1], at, dur); book = json.load(open(SOURCES)) if os.path.exists(SOURCES) else {}
    if not os.path.exists(f) or book.get(name + ".wav") != want:
        from scipy.io import wavfile
        x = load(path, at, dur); wavfile.write(f, SR, (x / max(abs(x).max(), 1e-9) * .9 * 32767).astype("<i2")); book[name + ".wav"] = want; json.dump(book, open(SOURCES, "w"), ensure_ascii=False, indent=0, sort_keys=True)
    return _wav(f)
def _wav(f):
    from scipy.io import wavfile
    return wavfile.read(f)[1].astype(float) / 32767
