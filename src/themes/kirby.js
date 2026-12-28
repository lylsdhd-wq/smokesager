// 星之卡比·奶油 1mg。图都是元梁给的，这里只排版。正面是一张大脸加粉色标志，背面是一大群卡比，每支烟嘴上都有一张脸
import { W, H, D } from "../geo.js";
import { NOTICE_FRONT, NOTICE_BACK, AGE, inkOn, hexA, logo, star } from "../print.js";

export const LOOK = { film: "gloss", amt: 0.42, base: "#f7a8bf", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "gold", liner: "silver", tape: "gold" };
export const FIXED = { brand: "KIRBY", kana: "星のカービィ・クリーム・1", maker: "DREAM LAND TOBACCO", tar: 1, nic: 0.1, count: 20, jan: "2000220", brandFx: "gold" };
export const COLORS = [["#f7a8bf", "粉"], ["#fbf0df", "奶油"], ["#e2506f", "草莓"], ["#9fd3f2", "天蓝"], ["#c3b1ee", "淡紫"], ["#1b1557", "夜蓝"]];
export const sources = ["logo", "logo-c", "logo-fx", "face", "crowd"], title = '"Round","Hiragino Maru Gothic ProN",sans-serif', titleFile = ["Round", "round.woff2"];
export const motif = (o, x, y, r) => star(o, x, y, r, 0.15), frame = "#f0c458", liner = "#eab8c6", inside = "#e9bb55", hollow = true, faceOut = true, light = 0.72; // hollow：滤嘴中间是空心星星；faceOut：盒里的烟脸朝前；light：口轻，烟也淡一点
export const label = "星之卡比", set = { smoke: [1.16, 1.03, 0.98], tray: 0xf89ab4, trayInk: "#ffe2a8", beam: [0.16, 0.085, 0.115], amb: [0.36, 0.22, 0.34], stone: [0.014, 0.0105, 0.016, 0.052, 0.04, 0.058, 0.058, 0.038, 0.056] };
export const emblem = "star";
const NAVY = "#241a6e"; export const ink = (c) => (inkOn(c.base) === "#ffffff" ? "#ffffff" : NAVY);

const at = (a, w, x, top, o = {}) => ({ ...a, fx: "none", k: w / a.img.width, x, y: top + (w * a.img.height) / a.img.width / 2, ...o });
const colour = (o, fn) => { if (o.plate === "color") { o.g.save(); fn(o.g); o.g.restore(); } };
const says = (o, parts, y0) => o.notice(parts, y0, H - 0.27, ink(o.cfg) === NAVY ? { ink: NAVY, glow: "#ffe9ef", edge: 0.03, blur: 0.7 } : { ink: "#ffffff", glow: o.base, edge: 0.05 });
const stars = (o, list) => o.plated((g) => { for (const [x, y, r, t] of list) star(g, x, y, r, t || 0); });
const glow = (g, x, y, r, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r), c = hexA("#ffe9ee"); q.addColorStop(0, c(a)); q.addColorStop(0.45, c(a * 0.55)); q.addColorStop(1, c(0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
function scatter(seed, n, w, h) { let s = seed; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647), out = []; for (let i = 0; i < n * 30 && out.length < n; i++) { const r = 0.05 + 0.08 * R() ** 2.2, x = 0.1 + (w - 0.2) * R(), y = 0.1 + (h - 0.2) * R(); if (!out.some((q) => Math.hypot(q[0] - x, q[1] - y) < q[2] + r + 0.28)) out.push([x, y, r, (R() - 0.5) * 0.9]); } return out; }
const quiet = (o, w, h, seed) => colour(o, (g) => { g.fillStyle = "rgba(255,255,255,.30)"; for (const [x, y, r, t] of scatter(seed, 26, w, h)) star(g, x, y, r, t); });

export function front(o) {
  const { cfg, art, plate } = o; colour(o, (g) => glow(g, 2.2, 3.4, 6, 0.7)); const f = at(art.face, 4.15, W / 2, 2.86); o.put(f); if (plate === "relief") o.put({ ...f, fx: "emboss" }); // 眼睛和嘴压凸上光
  const w = 3.7, h = (w * art["logo-c"].img.height) / art["logo-c"].img.width, y = 1.02; o.put({ ...at(art["logo-c"], w, W / 2, y - h / 2), fx: "auto", plate: art["logo-fx"].img }); if (plate === "relief") o.put({ ...at(art.logo, w, W / 2, y - h / 2), fx: "emboss" });
  /* 避开拆封带和开盖线 */ o.text("CREAM 1", W / 2 + 0.02, 2.72, 0.2, { font: title, weight: 800, align: "center", track: 0.14, fx: "gold" }); stars(o, [[W / 2 - 0.78, 2.655, 0.065, 0.2], [W / 2 + 0.78, 2.655, 0.065, -0.2]]);
  if (cfg.warnF) says(o, [[NOTICE_FRONT[cfg.nf], 14]], 5.72);
}
export function back(o) {
  const { cfg, art, base, plate } = o, im = art.crowd.img; colour(o, (g) => { const k = W / im.width; g.drawImage(im, 0, -0.35, W, im.height * k); });
  if (!cfg.warnB) return; colour(o, (g) => { const c = hexA(base), q = g.createLinearGradient(0, 3.45, 0, 4.8); q.addColorStop(0, c(0)); q.addColorStop(0.55, c(0.82)); q.addColorStop(1, c(1)); g.fillStyle = q; g.fillRect(0, 3.45, W, H); });
  if (plate === "relief") { const g = o.g, c = (v) => `rgba(0,255,0,${v})`, q = g.createLinearGradient(0, 4.1, 0, 4.8); q.addColorStop(0, c(0)); q.addColorStop(1, c(1)); g.fillStyle = q; g.fillRect(0, 4.1, W, H); }
  says(o, [[NOTICE_BACK[cfg.nb], 14], [AGE, 13]], 4.5);
}
export function side(o, which) { quiet(o, D, H, which === "left" ? 5 : 77); }
export function top(o) { quiet(o, W, D, 31); o.plated((x) => logo(x, W / 2, D / 2, 2.6)); stars(o, [[0.75, D / 2, 0.13, 0.2], [W - 0.75, D / 2, 0.13, -0.2]]); }
export function mark(o, where) { o.plated((x) => (where === "side" ? logo(x, 3.8, 0.68, 1.75) : logo(x, 2.78, 0.98, 1.2))); }

/* 烟支：烟嘴前后各一张脸，糖霜往下滴 */
export const holes = [1.18, 1.27, 1.36, 1.45]; // 口轻的烟靠多打透气孔把烟冲淡
export const paper = "#fff5e4";
export function cigTip({ g, both, foil, cw, art }) {
  const im = art.face.img, w = 250, h = (w * im.height) / im.width; both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, 20, cw, 12); }); for (const x of [cw * 0.25, cw * 0.75]) g.drawImage(im, x - w / 2, 104, w, h);
  both((o, k) => { o.globalAlpha = k === "c" ? 0.9 : 1; o.fillStyle = foil(o, k); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) star(o, ((i + (r % 2) / 2) * cw) / 6 + 30, 436 + r * 72, 14, 0.2); o.globalAlpha = 1; });
}
export function cigBand({ g, f, both, foil, cw, tip, cfg }) { // 粉色糖霜从烟嘴往烟纸上滴，一条一条长短不一，边上烫一道金线
  const len = [96, 172, 70, 132, 206, 84, 150, 110], n = len.length, u = cw / n, y0 = tip + 26, path = (o) => { o.beginPath(); o.moveTo(-4, tip - 40); o.lineTo(-4, y0); for (let i = 0; i < n; i++) { const x = i * u, r = u * 0.36, y = tip + len[i]; o.lineTo(x + u * 0.14, y - r); o.arc(x + u / 2, y - r, r, Math.PI, 0, true); o.lineTo(x + u * 0.86, y0); o.arc(x + u, y0, u * 0.14, Math.PI, 0); } o.lineTo(cw + 4, tip - 40); o.closePath(); };
  both((o, k) => { path(o); o.strokeStyle = foil(o, k); o.lineWidth = 9; o.stroke(); }); path(g); g.fillStyle = cfg.base; g.fill(); path(f); f.fillStyle = "#00c800"; f.fill(); g.fillRect(0, tip - 48, cw, 16); f.fillRect(0, tip - 48, cw, 16); // 接口上缘不要金线
}
export function cigName({ both, foil, cw, tip }) { both((o, k) => { o.fillStyle = foil(o, k); o.textAlign = "center"; o.font = `800 25px ${title}`; for (const x of [cw * 0.25, cw * 0.75]) { logo(o, x, tip + 290, 190); o.fillText("CREAM 1", x, tip + 380); [[0, 430, 20], [30, 486, 14], [-20, 536, 11], [11, 582, 8], [-7, 620, 6]].forEach(([dx, y, r], i) => star(o, x + dx, tip + y, r, i * 0.5)); } }); }
