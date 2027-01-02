// 声音引擎：iPhone 要在手势里解锁；跟着静音键走、不打断正在听的音乐；切后台就停，回来卡住就整套重建。
import { silence } from "./sound.js";
const store = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let ctx = null, out = null, mark = null, woke = 0, sound = store("sager.sound", true);
const savedVolume = store("sager.volume", 60);
let master, volume = Number.isFinite(savedVolume) ? Math.min(100, Math.max(0, savedVolume)) : 60;
const gainForVolume = () => .18 * (volume / 60) ** 1.5;
export const getVolume = () => volume;
export function setVolume(value) {
  if (!Number.isFinite(value)) return;
  volume = Math.min(100, Math.max(0, value));
  if (ctx && master) master.gain.setTargetAtTime(gainForVolume(), ctx.currentTime, .018);
  try { localStorage.setItem("sager.volume", JSON.stringify(volume)); } catch {}
}
try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch {}
const stamp = () => (mark = ctx ? { t: ctx.currentTime, w: performance.now() } : null), frozen = () => !!(ctx && mark && performance.now() - mark.w > 400 && ctx.currentTime - mark.t < 0.02);
// 只有一条总线。限幅平时碰不到，几个声音偶然叠在一起才兜一下底。
// 浏览器会给压缩器自动补响度（按规范是满幅压掉的 0.6 次方），这里原样减回去，音量表里写多少就是多少。
const LIMIT = -14, RATIO = 12;
function make() {
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return null;
  try { ctx = new C({ latencyHint: "interactive" }); } catch { try { ctx = new C(); } catch { return null; } }
  out = ctx.createDynamicsCompressor();
  out.threshold.value = LIMIT;
  out.knee.value = 0;
  out.ratio.value = RATIO;
  out.attack.value = .001;
  out.release.value = .12;
  const even = ctx.createGain();
  even.gain.value = 10 ** (LIMIT * (1 - 1 / RATIO) * .6 / 20);
  master = ctx.createGain();
  master.gain.value = gainForVolume();
  out.connect(even).connect(master).connect(ctx.destination);
  stamp();
  return ctx;
}
function discard() {
  silence();
  ctx?.close?.().catch(() => {});
  ctx = out = master = mark = null;
}
function rebuild() { discard(); return make(); }
function unlock() { if (!sound || document.hidden) return; if (ctx?.state === "running") { if (!frozen()) return void stamp(); rebuild(); } if (!ctx || ctx.state === "closed") make(); if (!ctx) return; woke = performance.now(); ctx.resume().catch(() => {}); try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch {} stamp(); }
for (const e of ["touchend", "pointerup", "click", "keydown"]) addEventListener(e, unlock, { capture: true, passive: true });
function pause() {
  silence();
  ctx?.suspend().catch(() => {});
  mark = null;
}
addEventListener("pagehide", pause);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return pause();
  if (!sound || !ctx) return;
  const resumed = ctx;
  ctx.resume().catch(() => {});
  stamp();
  setTimeout(() => { if (!document.hidden && ctx === resumed && (ctx.state !== "running" || frozen())) rebuild(); }, 700);
});
// 刚解锁的那一下还没醒透，也先收着：第一声（撕拆封带）不会丢
export const line = () => (sound && !document.hidden && ctx && (ctx.state === "running" || performance.now() - woke < 600) ? { ctx, out } : null);
export const isOn = () => sound;
export function setSound(v) {
  sound = v;
  try { localStorage.setItem("sager.sound", JSON.stringify(v)); } catch {}
  if (v) unlock();
  else discard();
}
