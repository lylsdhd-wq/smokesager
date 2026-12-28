// 声音引擎：iPhone 要在手势里解锁；跟着静音键走、不打断正在听的音乐；切后台就停，回来卡住就整套重建。
const store = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let ctx = null, out = null, mark = null, woke = 0, sound = store("sager.sound", true);
try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch {}
const stamp = () => (mark = ctx ? { t: ctx.currentTime, w: performance.now() } : null), frozen = () => !!(ctx && mark && performance.now() - mark.w > 400 && ctx.currentTime - mark.t < 0.02);
function make() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ctx = new C({ latencyHint: "interactive" }); } catch { ctx = new C(); } const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -7; comp.knee.value = 6; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.12; out = ctx.createGain(); out.gain.value = 1.2; out.connect(comp).connect(ctx.destination); stamp(); return ctx; }
function rebuild() { const old = ctx; ctx = out = null; old?.close?.().catch(() => {}); return make(); }
function unlock() { if (!sound) return; if (ctx?.state === "running") { if (!frozen()) return void stamp(); rebuild(); } if (!ctx || ctx.state === "closed") make(); if (!ctx) return; woke = performance.now(); ctx.resume().catch(() => {}); try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch {} stamp(); }
for (const e of ["touchend", "pointerup", "click", "keydown"]) addEventListener(e, unlock, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) { ctx.suspend().catch(() => {}); mark = null; } else if (sound) { ctx.resume().catch(() => {}); stamp(); setTimeout(() => { if (!document.hidden && ctx && (ctx.state !== "running" || frozen())) rebuild(); }, 700); } });
// 刚解锁的那一下还没醒透，也先收着：第一声（撕拆封带）不会丢
export const line = () => (sound && ctx && (ctx.state === "running" || performance.now() - woke < 600) ? { ctx, out } : null);
export const isOn = () => sound;
export function setSound(v) { sound = v; try { localStorage.setItem("sager.sound", JSON.stringify(v)); } catch {} v ? unlock() : ctx?.suspend().catch(() => {}); }
