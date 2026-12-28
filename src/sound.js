// 播放音效。波形由 foley.js 现算，开场后趁空闲一份份备好；每次随机挑一份，音高和响度再各抖一点，连着听也不一样。
import { FOLEY, ALL, cook } from "./foley.js"; import worker from "worker:./foley.worker.js";
const SOFT = 0.32, // 除了打火机盖子那声「叮」，别的都从这里过：压低、磨掉尖的部分（元梁嫌太大太刺耳）
  SR = 48000, bank = new Map(), last = new Map(); let host = () => null, ac = null, dry = null, mild = null, far = null, wet = null;
export const link = (fn) => (host = fn);
const need = (k, sr = SR) => { const id = k + "@" + sr; if (!bank.has(id)) bank.set(id, cook(k, sr)); return bank.get(id); };
// 开场就在后台线程全部算好；万一那边起不来，就等到要响的时候当场算
export function warm() { try { const url = URL.createObjectURL(new Blob([worker], { type: "text/javascript" })), w = new Worker(url); w.onmessage = ({ data: [k, x] }) => bank.has(k + "@" + SR) || bank.set(k + "@" + SR, x); w.onerror = () => w.terminate(); w.postMessage([ALL, SR]); setTimeout(() => URL.revokeObjectURL(url), 5000); } catch {} }
const wrap = (k, sr = SR) => { const m = (ac.bufs ||= new Map()); if (!m.has(k)) { const list = need(k, sr), b = ac.createBuffer(list.length, list[0].length, sr); list.forEach((x, c) => b.copyToChannel(x, c)); m.set(k, b); } return m.get(k); };
function on() {
  const h = host(); ac = h?.ctx || null; if (!ac) return false;
  if (dry?.context !== ac) { dry = ac.createGain(); dry.connect(h.out);  wet = ac.createGain(); const c = ac.createConvolver(); c.normalize = false; c.buffer = wrap("~room", ac.sampleRate); wet.connect(c).connect(h.out); const soft = (to) => { const f = ac.createBiquadFilter(), q = ac.createGain(); f.type = "lowpass"; f.frequency.value = 2700; f.Q.value = 0.5; q.gain.value = SOFT; f.connect(q).connect(to); return f; }; mild = soft(h.out); far = soft(wet); }
  return true;
}
const jit = (v) => 1 + (Math.random() - 0.5) * 2 * v;
function play(n, { at = 0, vol = 1, rate = 1, pan = 0, air = 0.16, loose = 0.025, crisp = false } = {}) {
  if (!on()) return; const f = FOLEY[n]; let i = (Math.random() * f.n) | 0; if (f.n > 1 && i === last.get(n)) i = (i + 1) % f.n; last.set(n, i);
  const s = ac.createBufferSource(), g = ac.createGain(), w = ac.createGain(), p = ac.createStereoPanner?.(), t = ac.currentTime + at; s.buffer = wrap(n + i); s.playbackRate.value = rate * jit(loose); g.gain.value = vol * jit(0.1); w.gain.value = air;
  s.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(crisp ? dry : mild); } else g.connect(crisp ? dry : mild); g.connect(w).connect(crisp ? wet : far); s.start(t); s.onended = () => { g.disconnect(); w.disconnect(); p?.disconnect(); };
}
// 一直响着的：火苗、吸气、吐气、阴燃。set(多响 0–1, 多亮 0–1)
const LOOP = { flame: { src: "flame", vol: 0.13, lo: 700, hi: 1700 }, in: { src: "inhale", vol: 0.24, lo: 1300, hi: 3400, spark: 40 }, out: { src: "exhale", vol: 0.36, lo: 600, hi: 2600 }, ember: { spark: 3 } };
export function loop(kind) {
  if (!on()) return { set() {}, stop() {}, dead: true }; const c = LOOP[kind], ctx = ac; let level = 0, bright = 0, s = null, f = null, g = null, timer = 0, next = ctx.currentTime;
  if (c.src) { s = ctx.createBufferSource(); f = ctx.createBiquadFilter(); g = ctx.createGain(); s.buffer = wrap("~" + c.src); s.loop = true; f.type = "lowpass"; f.Q.value = 0.5; f.frequency.value = c.lo; g.gain.value = 0; s.connect(f).connect(g).connect(mild); const w = ctx.createGain(); w.gain.value = 0.12; g.connect(w).connect(far); s.start(0, Math.random() * s.buffer.duration); }
  // 烟丝的噼啪：平时很稀，越用力吸越密；大多数很轻，偶尔来一颗响的
  if (c.spark) timer = setInterval(() => { if (ctx !== ac || ctx.state !== "running") return; const t = ctx.currentTime; next = Math.max(next, t); while (next < t + 0.16) { const per = c.spark * level ** 1.5; if (per < 0.05) { next = t + 0.16; break; } next += -Math.log(1 - Math.random() * 0.999) / per; if (next < t + 0.4) play("ember", { at: next - t, vol: Math.min(0.8, 0.12 * (1 - Math.random()) ** -0.6) * (0.4 + 0.6 * level), loose: 0.35, air: 0.1, pan: -0.1 + Math.random() * 0.2 }); } }, 80);
  return { get dead() { return host()?.ctx !== ctx; }, set(v, tone = v) { if (Math.abs(v - level) + Math.abs(tone - bright) < 0.02) return; level = v; bright = tone; if (!s) return; const t = ctx.currentTime; g.gain.setTargetAtTime(v * c.vol, t, v > 0.02 ? 0.11 : 0.09); f.frequency.setTargetAtTime(c.lo + (c.hi - c.lo) * tone, t, 0.14); }, stop() { clearInterval(timer); if (!s) return; const t = ctx.currentTime; g.gain.setTargetAtTime(0, t, 0.07); s.stop(t + 0.6); s = null; } };
}
const hard = (v, full) => Math.min(1, Math.max(0, v / full)) ** 0.8; // 撞得多重就多响
export const sfx = {
  tape: () => play("tape", { loose: 0.01, vol: 0.75 }), film: () => play("film", { vol: 0.75, pan: Math.random() * 0.5 - 0.25 }), foil: () => play("foil", { vol: 0.78 }),
  lidLift: () => play("lidLift"), lidStop: (v) => play("lidStop", { vol: hard(v, 2.4) }), lidShut: (v) => play("lidShut", { vol: hard(v, 6), air: 0.2 }),
  slide: () => play("slide", { vol: 0.8 }), slideIn: () => play("slideIn"), put: () => play("put", { air: 0.2 }), pick: () => play("pick", { air: 0.22 }),
  zipLift: () => play("zipLift", { air: 0.2, crisp: true }), zipStop: (v) => play("zipStop", { vol: hard(v, 6), air: 0.3, loose: 0.012, crisp: true }), zipShut: (v) => play("zipShut", { vol: hard(v, 5.5), air: 0.26, loose: 0.012, crisp: true }), zipGlide: () => play("zipGlide", { pan: 0.2 }), packGlide: () => play("packGlide", { pan: -0.2 }),
  flint: () => play("flint", { vol: 0.85, air: 0.14, loose: 0.05 }), whoomp: () => play("whoomp"), snuff: () => play("snuff"), catchFire: () => play("catchFire"),
  tap: () => play("tap"), ash: () => play("ash", { pan: -0.35, at: 0.01 }), stub: (dish) => play("stub_" + dish, { pan: -0.3, vol: 0.8 }), dish: (dish) => play("dish_" + dish, { pan: -0.3 }),
};
