// node tools/foley.mjs [导出目录]。检查底片和对照表，再拿假的播放器把每个声音、每个循环都放一遍。导出的 WAV 已经按音量表放到滑杆 60 时的大小。
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url));
const file = read("assets/foley.bin"), bin = file.buffer.slice(file.byteOffset, file.byteOffset + file.length);
globalThis.addEventListener ??= () => {};
globalThis.location ??= { href: "https://test.invalid/" };
globalThis.fetch = async () => new Response(bin);
const { SOUNDS, SR, check, decode } = await import("../src/foley.js");
const { sfx, loop, lead, link, warm } = await import("../src/sound.js");
const names = Object.keys(SOUNDS), key = (x) => Buffer.from(x.buffer).toString("latin1"), whose = new Map();

// 底片跟对照表对得上，一份接一份，中间不空也不叠
check(bin);
for (const bad of [bin.slice(1), bin.slice(0, -1), bin.slice(0, 0)]) assert.throws(() => check(bad), /对不上/);
let end = 0;
for (const name of names) for (const [i, clip] of SOUNDS[name].entries()) {
  const id = name + "_" + i, [at, n, peak, gain, raw] = clip, loops = name.endsWith("Loop"), x = decode(bin, clip);
  assert.equal(at, end, id + " 没接着上一份"); end = at + 4 + (raw ? n * 2 : Math.ceil(n / 2));
  assert(file[at + 2] <= 88 && file[at + 3] === 0, id + " 起始状态不对");
  let top = 0, jump = 0;
  x.forEach((v, j) => { top = Math.max(top, Math.abs(v)); if (j) jump = Math.max(jump, Math.abs(v - x[j - 1])); });
  assert(top > .5 && top < .99, id + " 峰值 " + top);
  assert(peak >= 0 && peak < n / SR * 1000, id + " 到位的时刻不在里面");
  assert(gain > 0 && gain * top < 10 ** (-14 / 20), id + " 一个声音自己就顶到了限幅"); // engine.js 的 LIMIT
  if (loops) {
    assert(Math.abs(x[0] - x.at(-1)) <= jump, id + " 接缝突变");
  } else {
    const quiet = (a) => a.every((v) => Math.abs(v) < .004);
    assert(quiet(x.subarray(0, 4)) && quiet(x.subarray(-16)), id + " 首尾不安静");
  }
  assert(!whose.has(key(x)), id + " 跟 " + whose.get(key(x)) + " 一样");
  whose.set(key(x), name);
  if (process.argv[2]) save(path.join(process.argv[2], id + ".wav"), x, gain * .18);
}
function save(to, x, k) {
  const b = Buffer.alloc(44 + x.length * 2);
  b.write("RIFF"); b.writeUInt32LE(b.length - 8, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(b.length - 44, 40);
  x.forEach((v, i) => b.writeInt16LE(Math.round(v * k * 32767), 44 + 2 * i));
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, b);
}

// 假的播放器：只记下放的是哪一份、多大声、从哪截到哪
const played = [], param = () => ({ value: 0, setTargetAtTime() {}, setValueAtTime() {}, linearRampToValueAtTime(v) { this.top = Math.max(this.top ?? 0, v); } });
const node = (more) => ({ connect: (to) => to, disconnect() {}, ...more });
const ctx = {
  currentTime: 1, state: "running",
  createBuffer: (_, n, rate) => ({ duration: n / rate, copyToChannel(x) { this.name = whose.get(key(x)); } }),
  createBufferSource: () => node({ context: ctx, playbackRate: param(), start(_, from = 0) { this.from = from; played.push(this); }, stop(t) { this.to = t; } }),
  createGain: () => node({ gain: param() }),
  createStereoPanner: () => node({ pan: param() }),
  createBiquadFilter: () => node({ Q: param(), frequency: param() }),
};
const line = { ctx, out: node() };
const DISH = { stub: ["glass", "china", "brass", "tin", "wine"], dish: ["glass", "china", "brass", "tin", "goblet"], dishLand: ["glass", "china", "brass", "tin", "goblet"] };
for (const calm of [false, true]) {
  link(() => line, calm);
  assert(await warm(), "底片没读进来");
  played.length = 0;
  for (const [name, fn] of Object.entries(sfx)) for (const arg of DISH[name] ?? [20]) {
    const before = played.length; ctx.currentTime += 1; fn(arg); fn(arg);
    assert.equal(played.length - before, name === "damp" ? 0 : 1, name + " 没响，或者同一帧响了两次");
  }
  for (const kind of ["flame", "in", "out"]) { const l = loop(kind); l.set(1); l.stop(); assert(l.dead, kind + " 停不下来"); }
  assert.deepEqual(new Set(played.map((s) => s.buffer.name)), new Set(names), "有名字没人用，或者用了没有的名字");
  for (const s of played) if (s.from && !s.loop) assert(calm && s.from + .11 <= s.buffer.duration, s.buffer.name + " 截到外面去了");
  assert.equal(played.some((s) => s.from && !s.loop), calm);
}
// 提前量说的是哪份，接下来放的就是哪份
link(() => line);
for (let i = 0; i < 40; i++) { const at = lead("paperLay"); ctx.currentTime += 1; sfx.paperLay(); assert(SOUNDS.paperLay.some((c) => c[2] === at && c[1] / SR === played.at(-1).buffer.duration)); }
// 场景里叫到的名字都有，也没有没人叫的
const code = read("src/scene.js") + read("src/shelf.js");
for (const [, name] of code.matchAll(/\bsfx\.(\w+)/g)) assert(sfx[name], "sfx 里没有 " + name);
for (const name of Object.keys(sfx)) assert(code.includes("sfx." + name) || code.includes(`"${name}"`), name + " 没人叫");

console.log(`${names.length} 种声音 ${whose.size} 份检查通过，foley.bin ${Math.round(bin.byteLength / 1024)} KB`);
