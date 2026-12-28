// 食蛇者 21mg（元梁选的 B）。图都是他给的，这里只排版：正面迷彩大脸，标志在盖子上；背面双人站在浅绿底上；雪茄叶卷的烟，套一圈雪茄标
import { W, H, D } from "../geo.js";
import { NOTICE_FRONT, NOTICE_BACK, AGE, inkOn, hexA, logo, makeCanvas } from "../print.js";

export const LOOK = { film: "gloss", amt: 0.42, base: "#234a1f", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "gold", liner: "gold", tape: "gold" };
export const FIXED = { brand: "SNAKE EATER", kana: "スネークイーター・21", maker: "FOX UNIT TOBACCO", tar: 21, nic: 1.9, count: 20, jan: "2000237", brandFx: "silver" }; // 21 和 1.9 照现实里同样重的ロングピース
export const COLORS = [["#234a1f", "丛林"], ["#6a5a2c", "枯草"], ["#8b7a58", "沙漠"], ["#3a4a55", "雨林夜"], ["#5a2a26", "红土"], ["#26282a", "夜战"]]; // 换的是迷彩的颜色
export const sources = ["logo", "logo-c", "three", "face", "duo", "camo", "strokes"], title = '"Slab",sans-serif', titleFile = ["Slab", "slab.woff2"];
export const frame = "#c9b45e", inside = "#b9c79a", emblem = "shell", holes = [], light = 1.25; // holes 空：这么重的烟不打透气孔；light：吐的烟更浓
export const label = "食蛇者", set = { smoke: [1, 1, 0.97], tray: 0xb98d45, trayInk: 0xe0bb70, beam: [0.085, 0.095, 0.07], amb: [0.2, 0.235, 0.19], stone: [0.011, 0.0135, 0.008, 0.044, 0.05, 0.032, 0.046, 0.058, 0.034] };
export const ink = (c) => (inkOn(c.base) === "#ffffff" ? "#f3f4e8" : "#12160d");
// 花瓣：锡纸、内衬上的小图案
export const motif = (g, x, y, r) => { g.save(); g.translate(x, y); g.rotate(0.5 + x * 0.7 + y * 0.3); g.beginPath(); g.moveTo(-r, 0.1 * r); g.quadraticCurveTo(-0.35 * r, -0.62 * r, 0.55 * r, -0.34 * r); g.quadraticCurveTo(0.95 * r, -0.2 * r, r, 0.12 * r); g.quadraticCurveTo(0.3 * r, 0.42 * r, -r, 0.1 * r); g.fill(); g.restore(); };

const DARK = "#0f2210", GREEN = "#aebd12", colour = (o, fn) => { if (o.plate === "color") { o.g.save(); fn(o.g); o.g.restore(); } };
const fade = (o, y0, y1, hex, stops) => colour(o, (g) => { const c = hexA(hex), q = g.createLinearGradient(0, y0, 0, y1); for (const [t, a] of stops) q.addColorStop(t, c(a)); g.fillStyle = q; g.fillRect(0, y0, W, H - y0); });
const says = (o, parts, y0) => o.notice(parts, y0, H - 0.27, { ink: "#ffffff", glow: "#12210d", edge: 0.05 });
const dim = (hex, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
const cuts = new Map(), tint = (g, im, x, y, w, h, col) => { let c = cuts.get(col); if (!c) { c = makeCanvas(im.width, im.height); const q = c.getContext("2d"); q.drawImage(im, 0, 0); q.globalCompositeOperation = "source-in"; q.fillStyle = col; q.fillRect(0, 0, c.width, c.height); cuts.set(col, c); } g.drawImage(c, x, y, w, h); };
// 元梁给的带描边的标志：字身烫银，3 烫成绿的
function name(o, cx, top, w) { const { g, plate, art } = o, im = art["logo-c"].img, h = (w * im.height) / im.width; g.save(); if (plate === "color") g.drawImage(im, cx - w / 2, top, w, h); else { g.fillStyle = plate === "foil" ? "#00ff00" : "#b00000"; logo(g, cx, top + h * 0.46, w); } g.restore(); }
// 迷彩：默认就是原图的颜色；换了盒色，花纹不动，只换颜色
const camo = (g, im, x, y, w, h, base) => { g.save(); if (base !== LOOK.base) { g.fillStyle = base; g.fillRect(x, y, w, h); g.globalAlpha = 0.82; g.globalCompositeOperation = "luminosity"; } g.drawImage(im, x, y, w, h); g.restore(); };

export function front(o) {
  const a = o.art.face, k = W / a.img.width; o.put({ ...a, fx: "none", k, x: W / 2, y: (a.img.height * k) / 2 });
  fade(o, 0, 2.6, DARK, [[0, 0.72], [0.6, 0.5], [1, 0]]); name(o, W / 2, 0.52, 4.76); fade(o, 5, H, DARK, [[0, 0], [0.25, 0.34], [1, 0.5]]); if (o.cfg.warnF) says(o, [[NOTICE_FRONT[o.cfg.nf], 14]], 5.72);
}
export function back(o) { // 双人图是白底，叠上去让浅绿底透过来；花瓣在图里是镂空的，单独补成白的
  const { cfg, art } = o, im = art.duo.img, k = W / 883, x = -61 * k, w = im.width * k, h = im.height * k; colour(o, (g) => {
    const t = makeCanvas(im.width, im.height), q = t.getContext("2d"); q.fillStyle = "#fff"; q.fillRect(0, 0, t.width, t.height); q.globalCompositeOperation = "destination-out"; q.drawImage(im, 0, 0);
    g.fillStyle = "#cfdcb4"; g.fillRect(0, 0, W, H); g.globalCompositeOperation = "multiply"; g.drawImage(im, x, 0.1, w, h); g.globalCompositeOperation = "source-over"; g.drawImage(t, x, 0.1, w, h);
  });
  if (cfg.warnB) { fade(o, 3.7, H, dim(cfg.base, 0.78), [[0, 0], [0.24, 0.62], [0.5, 0.84], [1, 0.95]]); says(o, [[NOTICE_BACK[cfg.nb], 14], [AGE, 13]], 4.5); }
}
export function side(o) { colour(o, (g) => camo(g, o.art.camo.img, 0, 0, 3.283, H, o.base)); }
export function top(o) { colour(o, (g) => { g.translate(0, D); g.rotate(-Math.PI / 2); camo(g, o.art.camo.img, 0, 0, D, W * 1.12, o.base); }); name(o, W / 2, 0.66, 3.7); }
export function mark(o, where) { if (o.plate !== "color") return; o.g.fillStyle = ink(o.cfg); where === "side" ? logo(o.g, 3.98, 0.72, 2.12) : logo(o.g, 2.78, 0.98, 1.4); }

/* 烟支：雪茄叶斜着卷，烟嘴裹迷彩，接口套一圈黑底金边的雪茄标 */
export const paper = "#583419";
export function cigTip({ g, both, foil, cw, tip, art, cfg }) {
  let s = 21; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647), ch = 2300; g.save(); g.beginPath(); g.rect(0, tip, cw, ch); g.clip(); g.fillStyle = paper; g.fillRect(0, tip, cw, ch);
  for (let i = 0; i < 1500; i++) { const x = R() * cw, y = tip + R() * (ch - tip), l = 20 + R() * 90; g.strokeStyle = R() < 0.5 ? `rgba(38,20,8,${0.05 + R() * 0.12})` : `rgba(196,140,86,${0.04 + R() * 0.1})`; g.lineWidth = 0.6 + R() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * 0.4, y + l * 0.62, x + l * 0.8, y + l * 1.5); g.stroke(); }
  const line = (y0, y1, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(0, y0); g.lineTo(cw, y1); g.stroke(); };
  for (let k = -3; k < 9; k++) { const y0 = tip + k * 330; line(y0, y0 + 330, "rgba(30,15,6,.55)", 3); line(y0 + 4, y0 + 334, "rgba(214,160,104,.28)", 2); for (let j = 1; j < 6; j++) { const u = j * 54 + R() * 14; g.strokeStyle = "rgba(40,21,9,.26)"; g.lineWidth = 1.6 + R(); g.beginPath(); g.moveTo(0, y0 + u); g.bezierCurveTo(cw * 0.3, y0 + u + 74, cw * 0.7, y0 + u + 250, cw, y0 + u + 316); g.stroke(); } } // 一道道接缝和叶脉
  g.restore(); for (const [x, k] of [[0, 1], [cw, -1]]) { g.save(); g.translate(x, 0); g.scale(k, 1); camo(g, art.strokes.img, 0, 0, cw / 2 + 1, tip, cfg.base); g.restore(); }
  both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, 20, cw, 10); });
}
export function cigBand({ g, f, both, foil, cw, tip }) {
  const y0 = tip - 70, y1 = tip + 96, path = (o, e) => { o.beginPath(); for (const dir of [0, 1]) for (let i = 0; i <= 80; i++) { const t = dir ? 1 - i / 80 : i / 80, b = Math.max(0, Math.cos(t * Math.PI * 4 + Math.PI)) ** 0.8 * 46; o[!dir && !i ? "moveTo" : "lineTo"](t * cw, dir ? y1 + b + e : y0 - b - e); } o.closePath(); };
  both((o, k) => { path(o, 12); o.fillStyle = foil(o, k); o.fill(); }); path(g, 0); g.fillStyle = "#0d120a"; g.fill(); path(f, 0); f.fillStyle = "#00c800"; f.fill(); both((o, k) => { path(o, -7); o.strokeStyle = foil(o, k); o.lineWidth = 2.5; o.stroke(); });
}
export function cigName({ g, both, foil, cw, tip, theme, art }) {
  const im = art.logo.img, w = 196, h = (w * im.height) / im.width; for (const x of [cw * 0.25, cw * 0.75]) if (theme) { both((o, k) => { o.fillStyle = k === "c" ? "#e9c877" : foil(o, k); logo(o, x, tip + 13 - h * 0.04, w); }); tint(g, art.three.img, x - w / 2, tip + 13 - h / 2, w, h, GREEN); } else { g.fillStyle = "#1c2a14"; logo(g, x, tip + 150, 200); }
}
