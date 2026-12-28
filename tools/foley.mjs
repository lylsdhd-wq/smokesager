// node tools/foley.mjs [导出目录]。检查实际素材和所有变体，导出的 WAV 尚未经过播放总线。
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { ALL, FOLEY, LOOPS, SR, split, cook } from "../src/foley.js";

const file = fs.readFileSync(new URL("../assets/foley.wav", import.meta.url));
const clips = split(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
const dest = process.argv[2];
if (dest) fs.mkdirSync(dest, { recursive: true });

function exportWave(key, x) {
  const b = Buffer.alloc(44 + x.length * 2);
  file.copy(b, 0, 0, 44);
  b.writeUInt32LE(b.length - 8, 4);
  b.writeUInt32LE(b.length - 44, 40);
  x.forEach((v,i) => b.writeInt16LE(Math.round(v * 32767), 44 + 2*i));
  fs.writeFileSync(path.join(dest, key + ".wav"), b);
}

assert.equal(ALL.length, new Set(ALL).size);
const start = performance.now();
for (const key of ALL) {
  const loop = LOOPS.includes(key), x = cook(key, clips);
  const [,ms,limit,cap] = loop ? [1,4600,.14,.64] : FOLEY[key.replace(/\d+$/, "")];
  assert.equal(x.length, ms * SR / 1000, key);
  assert(x.every(Number.isFinite), key);
  let peak = 0, sum = 0, loudest = 0, delta = 0;
  const n = SR / 20;
  for (let i = 0; i < x.length; i++) {
    peak = Math.max(peak, Math.abs(x[i]));
    if (i) delta = Math.max(delta, Math.abs(x[i]-x[i-1]));
    sum += x[i] ** 2;
    if (i >= n) sum -= x[i-n] ** 2;
    loudest = Math.max(loudest, sum);
  }
  const rms = Math.sqrt(loudest/n);
  assert(peak > .001 && peak <= cap + 1e-6, key + " 峰值异常");
  assert(rms > .001 && rms <= limit + 1e-6, key + " 短时响度异常");
  if (loop) assert(Math.abs(x[0]-x.at(-1)) < delta, key + " 接缝突变");
  else assert(Math.abs(x[0]) + Math.abs(x.at(-1)) < .001, key + " 边缘突变");
  if (dest) exportWave(key, x);
}
console.log(Object.keys(clips).length + " 段素材，" + ALL.length + " 份波形检查通过，耗时 " + Math.round(performance.now()-start) + "ms");
