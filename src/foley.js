// 声音底片 assets/foley.bin：每份各是一段 IMA ADPCM，4 个字节的起始状态，后面每个样本 4 比特。几样金属余音是 PCM16。
// 哪份在哪、第几毫秒到位、放多大声都在 foley-map.js。两个文件由 tools/foley/bank.py 一起写出来。
import { SOUNDS, SR } from "./foley-map.js";
export { SOUNDS, SR };

const STEP = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118,
  130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060,
  1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484,
  7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767,
];
const TURN = [-1, -1, -1, -1, 2, 4, 6, 8];
const size = Math.max(...Object.values(SOUNDS).flat().map(([at, n, , , raw]) => at + 4 + (raw ? n * 2 : Math.ceil(n / 2))));

export function check(bin) {
  if (bin.byteLength !== size) throw Error("foley.bin 跟 foley-map.js 对不上");
  return bin;
}
export function decode(bin, [at, n, , , raw]) {
  const view = new DataView(bin, at), out = new Float32Array(n);
  if (raw) { for (let i = 0; i < n; i++) out[i] = view.getInt16(4 + i * 2, true) / 32768; return out; } // 余音干净的金属声没压缩
  let last = view.getInt16(0, true), k = view.getUint8(2);
  for (let i = 0; i < n; i++) {
    const c = view.getUint8(4 + (i >> 1)) >> (i & 1) * 4 & 15, s = STEP[k];
    const d = (s >> 3) + (c & 4 ? s : 0) + (c & 2 ? s >> 1 : 0) + (c & 1 ? s >> 2 : 0);
    last = Math.max(-32768, Math.min(32767, c & 8 ? last - d : last + d));
    k = Math.max(0, Math.min(88, k + TURN[c & 7]));
    out[i] = last / 32768;
  }
  return out;
}
