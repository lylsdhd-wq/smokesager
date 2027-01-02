"""把 out/ 里做好的声音配平、压小，拼成 assets/foley.bin，再写出 src/foley-map.js。改了哪个声音或者音量表，就跑一遍：python3 bank.py，然后打包。
LEVEL 是音量滑杆在 60 时耳朵听到的响度（分贝，A 计权，看最响的 50 毫秒；循环看整段平均），越小越轻。只想让哪个声音大一点小一点，改这张表就行。"""
import glob, os, sys
from kit import *
from scipy.io import wavfile
LEVEL = dict(
    paperLift=-48, paperLay=-50, paperTuck=-50, stripPull=-48, foil=-47, tape=-47, film=-48,
    cigTake=-49.5, cigBack=-50, cigRest=-50, ashTap=-51, ash=-52, bead=-49.5,
    coverLift=-50.5, coverStop=-51.5, coverShut=-46, boxDown=-48, lidLift=-49, lidStop=-51, lidShut=-47.5, packDown=-48, packGlide=-50, pick=-49,
    zipLift=-49, zipStop=-43, zipShut=-45.5, zipGlide=-50, flint=-48, whoomp=-48.5, snuff=-50,
    clingLift=-50, cling=-44, clingShut=-46, roll=-50, stone=-49.5, gas=-51,
    crownPress=-50.5, crownStrike=-46.5, crownCatch=-50.5, crownReturn=-48, crownGlide=-50,
    catchFire=-51.5, flameLoop=-51.5, inhaleLoop=-49, exhaleLoop=-49,
    stub_glass=-50.5, stub_china=-50.5, stub_brass=-50.5, stub_tin=-50.5, stub_wine=-49, claw=-46,
    dishGlide_glass=-51, dishGlide_china=-51, dishGlide_brass=-51, dishGlide_tin=-50.5, dishGlide_goblet=-53,
    dishLand_glass=-50, dishLand_china=-50, dishLand_brass=-50, dishLand_tin=-49.5, dishLand_goblet=-51.5)
RAW = ("zipStop", "cling", "claw", "crownStrike") # 余音干净的金属声压缩以后听得出底噪，原样存
SEAT = dict(paperTuck=235, cigBack=190) # 这两个是一路擦进去，到底那一下反而轻，所以到位的毫秒数照 paper.py 和 cig.py 里排的写。别的声音最响的那一刻就是到位
BUS = .18 # engine.js 里滑杆 60 时的总音量
ROOT = os.path.join(HERE, "..", "..")

# IMA ADPCM，每个样本 4 比特。每份开头 4 个字节是起始状态：上一个样本（int16）、步长档位、0
STEP = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767]
TURN = [-1, -1, -1, -1, 2, 4, 6, 8]
def adpcm(pcm, last, k): # 回来：每个样本的 4 比特、解出来的波形、最后停在哪一档
    bits, out = [], []
    for v in pcm:
        s = STEP[k]; d = v - last; c = 0; e = s >> 3
        if d < 0: c = 8; d = -d
        if d >= s: c |= 4; d -= s; e += s
        if d >= s >> 1: c |= 2; d -= s >> 1; e += s >> 1
        if d >= s >> 2: c |= 1; e += s >> 2
        last = max(-32768, min(32767, last - e if c & 8 else last + e)); k = max(0, min(88, k + TURN[c & 7])); bits.append(c); out.append(last)
    return bits, np.array(out), k
def pack(x, looped):
    pcm = np.round(x * 32767).astype(int).tolist()
    if looped: _, y, k = adpcm(pcm, pcm[-1], 40); last = int(y[-1]) # 先空跑一圈，拿结尾的状态当开头，转回来就接得上
    else: last = 0; k = min(range(0, 21, 2), key=lambda k: ((adpcm(pcm[:400], 0, k)[1] - pcm[:400]) ** 2).sum()) # 起始档位不能高，不然第一个样本就是一声「嗒」
    bits, y, _ = adpcm(pcm, last, k); bits += [0] * (len(bits) % 2); b = np.array(bits, "u1")
    return np.array([last], "<i2").tobytes() + bytes([k, 0]) + (b[::2] | b[1::2] << 4).tobytes(), y / 32768
def raw(x): pcm = np.round(x * 32767).astype("<i2"); return bytes(4) + pcm.tobytes(), pcm / 32768
def heard(x): return np.fft.irfft(np.fft.rfft(x) * aweight(np.fft.rfftfreq(len(x), 1 / SR)), len(x))
def peak(x): e = heard(x) ** 2; return e, int(np.convolve(e, np.ones(n_(10)) / n_(10), "same").argmax() * 1000 / SR)

if __name__ == "__main__":
    files = {k: sorted(glob.glob(os.path.join(OUT, k + "_[0-9].wav"))) for k in LEVEL}; lost = [k for k, f in files.items() if not f]
    if lost: sys.exit("out/ 里缺：" + " ".join(lost))
    blob, rows = b"", []
    for name, want in LEVEL.items():
        looped, clips, says = name.endswith("Loop"), [], []
        for f in files[name]:
            sr, x = wavfile.read(f); assert sr == SR and x.ndim == 1 and x.dtype == np.float32 and np.isfinite(x).all(), f + " 不是 32 kHz 单声道浮点"
            for top in (.9, .8, .7, .6): # 起头太陡的，解出来会冲过头削顶，那就先压低一点再编
                x = x / abs(x).max() * top; data, y = raw(x) if name in RAW else pack(x, looped)
                if abs(y).max() < .99: break
            e, at = peak(y); at = SEAT.get(name, at); g = db(want - (10 * np.log10(e.mean()) if looped else loud(y))) / BUS
            clips.append("[%d, %d, %d, %.4g%s]" % (len(blob), len(y), at, g, ", 1" if name in RAW else "")); blob += data; says.append("%d 毫秒，到位在 %d，信噪 %d" % (len(y) * 1000 / SR, at, 10 * np.log10((x * x).sum() / ((y - x) ** 2).sum())))
        rows.append("  %s: [%s],\n" % (name, ", ".join(clips))); print("%-17s %d 分贝  %s" % (name, want, " | ".join(says)))
    open(os.path.join(ROOT, "assets/foley.bin"), "wb").write(blob)
    open(os.path.join(ROOT, "src/foley-map.js"), "w").write("// tools/foley/bank.py 写出来的，别手改。每份：[在 assets/foley.bin 的第几个字节, 多少个样本, 第几毫秒到位（最响，或者落定）, 放多大声, 1 是没压缩]\nexport const SR = %d;\nexport const SOUNDS = {\n%s};\n" % (SR, "".join(rows)))
    print("foley.bin 一共 %d 字节，%d 种 %d 份" % (len(blob), len(files), sum(map(len, files.values()))))
