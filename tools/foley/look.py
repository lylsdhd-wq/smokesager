"""python3 look.py 图.png 声音1.wav 声音2.ogg ...   把声音画出来（上面波形，下面频谱，纵轴 0 到 14 kHz），并报数：长短、起音、亮度、各频段、有没有单音。耳朵不在场，靠这个看。"""
import sys, numpy as np
from PIL import Image, ImageDraw
from kit import *
def stats(x):
    X = abs(np.fft.rfft(x * np.hanning(len(x)), max(len(x), 8192))) ** 2; f = np.fft.rfftfreq(max(len(x), 8192), 1 / SR); T = X.sum(); e = np.sqrt(np.convolve(x * x, np.ones(n_(3)) / n_(3), "same")); p = int(e.argmax()); up = np.where(e[:p + 1] < e[p] * .1)[0]; a = (p - (up[-1] if len(up) else 0)) * 1000 / SR
    bands = [10 * np.log10(max(X[(f >= lo) & (f < hi)].sum() / T, 1e-9)) for lo, hi in ((0, 250), (250, 700), (700, 2000), (2000, 5000), (5000, 9000), (9000, 16000))]; S = signal.medfilt(np.log(X + 1e-20), 101); k = f > 150; tone = float(((np.log(X + 1e-20) - S)[k]).max() * 4.34); th = f[k][int((np.log(X + 1e-20) - S)[k].argmax())]
    after = np.where(e[p:] < e[p] * .1)[0]; return dict(长=len(x) * 1000 // SR, 最响在=p * 1000 // SR, 起音=round(a, 1), 收到十分之一=int(after[0] * 1000 // SR) if len(after) else -1, 亮度=int((X * f).sum() / T), 峰均比=round(20 * np.log10(abs(x).max() / np.sqrt((x * x).mean())), 1), 频段=" ".join("%.0f" % b for b in bands), 最突出的单音="%dHz +%.0fdB" % (th, tone))
if __name__ == "__main__":
    files = sys.argv[2:]; W, H = 360, 300; im = Image.new("RGB", (W * min(4, len(files)), H * ((len(files) + 3) // 4)), (16, 16, 18)); d = ImageDraw.Draw(im)
    for k, p in enumerate(files):
        x = load(p); m = abs(x).max() or 1; x0, y0 = (k % 4) * W, (k // 4) * H; c = x0 + np.linspace(0, W - 12, W - 12); seg = np.array_split(x / m, W - 12)
        for i, s in enumerate(seg):
            if len(s): d.line((x0 + i + 4, y0 + 46 - s.max() * 28, x0 + i + 4, y0 + 46 - s.min() * 28), fill=(214, 190, 140))
        f, t, Z = signal.stft(x, SR, nperseg=512, noverlap=448 if len(x) < SR * 2 else 256); L = 20 * np.log10(abs(Z) + 1e-9); L = np.clip((L - L.max() + 72) / 72, 0, 1)[f <= 14000][::-1]; g = Image.fromarray((L * 255).astype("uint8")).resize((W - 12, H - 84)); im.paste(Image.merge("RGB", (g, g.point(lambda v: int(v * v / 300)), g.point(lambda v: max(0, 70 - v // 3) if v else 0))), (x0 + 4, y0 + 80)); name = p.split("/")[-1]; d.text((x0 + 6, y0 + 2), name.encode("ascii", "replace").decode()[:44] + "  %dms" % (len(x) * 1000 // SR), fill=(235, 235, 235)); print(name, stats(x))
    im.save(sys.argv[1])
