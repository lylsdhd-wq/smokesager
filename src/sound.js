// Small synthesised sounds: film, lid, foil paper, cigarette.
// 声音走 app 自己的声音引擎（CF.sfx.line）：iPhone 解锁、切回前台重建、静音开关都由那边管。
let host = () => null, ac = null, out = null;
export const link = (fn) => (host = fn);
const on = () => { const h = host(); ac = h?.ctx || null; if (h && out?.context !== ac) { out = ac.createGain(); out.gain.value = 0.55; out.connect(h.out); } return ac?.state === "running"; };
let buf = null;
const noise = () => { if (!buf) { buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(); s.buffer = buf; s.loop = true; return s; };
function hiss(at, len, f0, f1, q, vol, grain = 0) {
  if (!on()) return; const t = ac.currentTime + at, s = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
  f.type = "bandpass"; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t);
  if (grain) for (let k = 0; k < len * grain; k++) g.gain.linearRampToValueAtTime(vol * (0.15 + Math.random() ** 3), t + k / grain); else g.gain.linearRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len + 0.02);
}
function tock(at, f, vol, len = 0.05) { if (!on()) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.45, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len); }
function ring_(at, list, vol, len) { if (!on()) return; const t = ac.currentTime + at; for (const [f, v, l] of list) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * (1 + (Math.random() - 0.5) * 0.008); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * v, t + 0.0015); g.gain.exponentialRampToValueAtTime(0.0001, t + len * l); o.connect(g).connect(out); o.start(t); o.stop(t + len * l + 0.02); } }
// a held sound whose level can be steered: flame, breath, crackle
function loop(kind) {
  if (!on()) return { set() {}, stop() {} }; const s = noise(), f = ac.createBiquadFilter(), g = ac.createGain(); g.gain.value = 0; let timer = 0, level = 0;
  if (kind === "flame") { f.type = "lowpass"; f.frequency.value = 420; } else if (kind === "in") { f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 0.8; } else { f.type = "lowpass"; f.frequency.value = 900; }
  s.connect(f).connect(g).connect(out); s.start(0, Math.random());
  if (kind === "flame") timer = setInterval(() => g.gain.setTargetAtTime(level * (0.55 + Math.random() * 0.75), ac.currentTime, 0.05), 90);
  if (kind === "in") timer = setInterval(() => { if (level > 0.02) for (let i = 0; i < 1 + Math.random() * 4; i++) hiss(Math.random() * 0.08, 0.005 + Math.random() * 0.012, 2600 + Math.random() * 4800, 1800, 2.5, 0.10 + 0.5 * level * Math.random()); }, 70);
  return { set(v, tone) { level = v; if (kind !== "flame") g.gain.setTargetAtTime(v, ac.currentTime, 0.12); if (tone) f.frequency.setTargetAtTime(tone, ac.currentTime, 0.2); }, stop() { clearInterval(timer); g.gain.setTargetAtTime(0, ac.currentTime, 0.12); s.stop(ac.currentTime + 0.9); } };
}
export { loop };
export const sfx = {
  tape() { hiss(0, 0.75, 3200, 6200, 1.2, 0.5, 90); }, film() { hiss(0, 0.5, 5200, 3400, 0.8, 0.6, 60); },
  open() { hiss(0, 0.07, 1400, 700, 1, 0.5); tock(0.01, 520, 0.5); }, close() { hiss(0, 0.05, 1800, 900, 1, 0.7); tock(0, 360, 0.8, 0.07); },
  clink() { hiss(0, 0.012, 5200, 3200, 0.8, 1); ring_(0, [[2480, 0.5, 0.9], [3890, 0.42, 0.7], [5630, 0.3, 0.5], [8120, 0.2, 0.32]], 0.5, 0.34); ring_(0.075, [[3120, 0.4, 0.5], [6240, 0.25, 0.3]], 0.3, 0.16); tock(0, 900, 0.25, 0.03); },
  clack() { hiss(0, 0.02, 3000, 1400, 0.7, 1.1); ring_(0, [[1720, 0.6, 0.6], [2950, 0.4, 0.45], [4480, 0.25, 0.3]], 0.6, 0.2); tock(0, 300, 1, 0.07); },
  flint() { hiss(0, 0.115, 2600, 6800, 0.7, 1.1, 260); hiss(0.02, 0.07, 900, 1500, 1.2, 0.4, 200); }, whoomp() { hiss(0, 0.3, 160, 620, 0.6, 1.5); hiss(0.02, 0.18, 900, 400, 0.5, 0.35); },
  catchFire() { hiss(0, 0.5, 5200, 3000, 1, 0.5, 120); }, tap() { tock(0, 700, 0.35, 0.03); tock(0.15, 640, 0.32, 0.03); hiss(0.24, 0.16, 3600, 2200, 1, 0.1, 80); }, sizzle() { hiss(0, 0.9, 6800, 2600, 0.8, 0.6, 140); hiss(0, 0.16, 700, 300, 0.8, 0.7); },
  foil() { hiss(0, 0.55, 4200, 7400, 0.7, 0.8, 110); }, slide() { hiss(0, 0.32, 1500, 2600, 1.4, 0.3); }, put() { hiss(0, 0.25, 2400, 1300, 1.4, 0.26); tock(0.22, 240, 0.25); },
};
