// 试版：整张展开的版先在外面排好，这里只负责落到每一面
import { W, H, D, PANEL } from "../geo.js"; import { NOTICE_FRONT, NOTICE_BACK, AGE, logo, makeCanvas } from "../print.js";
const V = globalThis.__VA || {}, INK = V.ink || "#111111";
export const LOOK = { film: "matte", amt: 0.42, base: "#46a7de", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "silver", liner: "silver", tape: "theme", ...V.look };
export const FIXED = { brand: "VA-11 HALL-A", kana: "ヴァルハラ・8", maker: "GLITCH CITY TOBACCO", tar: 8, nic: 0.6, count: 20, jan: "2000268", brandFx: "none", ...V.fixed };
export const COLORS = [["#46a7de", "蓝"], ["#f3f2ee", "白"]], sources = ["logo", "foot", "c", "f", "r", "fore"];
export const frame = V.frame || "#55585c", inside = V.inside || "#8d9196", card = V.card || "#dedcd6", emblem = "seal", faceOut = Math.PI / 2, insideW = 3.7, insideS = 160, label = "酒保", liner = "#c3c5c8", motif = () => {}, ink = () => INK, gild = V.gild ?? 0.7;
export const set = { smoke: [1, 1, 1], tray: 0x1a1a1c, trayInk: "#aeb2b8", glass: [0.13, 0.14, 0.12], lamp: [0xfffaf4, 1.06], beam: [0.075, 0.045, 0.085], amb: [0.2, 0.17, 0.27], stone: [0.0085, 0.0075, 0.012, 0.034, 0.028, 0.046, 0.05, 0.030, 0.062], ...(V.set || {}) };
const N = { color: "c", foil: "f", relief: "r" }, lay = (o, x, y) => o.g.drawImage(o.art[N[o.plate]].img, x, y, 2 * (W + D), H + 2 * D);
const says = (o, parts, y0, bk) => o.notice(parts, y0, H - 0.27, { ink: (bk && V.backInk) || V.words || INK, glow: (bk && V.backGlow) || V.glow || o.base, edgeInk: (bk && V.backGlow) || V.edgeInk || V.glow || o.base, edge: (bk && V.backEdge) ?? V.edge ?? 0.05, blur: (bk && V.backBlur) ?? V.blur ?? 0.8 });
export function front(o) { lay(o, -D, -D); if (o.cfg.warnF) says(o, [[NOTICE_FRONT[o.cfg.nf], 14]], 5.72); }
export function back(o) { lay(o, -2 * D - W, -D); if (o.cfg.warnB) says(o, [[NOTICE_BACK[o.cfg.nb], 14], [AGE, 13]], 4.5, true); }
export function side(o, w) { lay(o, w === "left" ? 0 : -D - W, -D); }
export function top(o) { lay(o, -D, 0); }
export function bottom(o) { if (o.plate === "color") o.g.drawImage(o.art.foot.img, 0, 0, W, D); }
export const neck = [0.6, 3.2]; export function collar() { return makeCanvas(8, 8); } export const tidy = { mid: 2.75, at: [4.625, 0.19], cap: 0.232, num: 0.262, step: 0.345 }; // 盒底：标志在正中，左边编码、右边日期一样宽，离标志一样远
export function mark(o, where) { if (V.oldmark && where !== "side" && o.plate === "color") { o.g.fillStyle = V.mark || INK; logo(o.g, 2.655, 0.62, 2.3); } }
export const paper = V.paper || "#f6f3ec", holes = [1.22, 1.32], bright = V.bright;
export function cigTip({ g, f, cw, tip, cfg }) { g.fillStyle = V.tip || cfg.base; g.fillRect(0, 0, cw, tip); f.fillStyle = "#008c00"; f.fillRect(0, 0, cw, tip); }
export function cigBand() {} export function cigName() {}
export const strip = { top: 2.115, h: 0.22, per: 3.12, from: 2.55 };
// 盖子里面整片黑，黑猫从烟后面探出来；身子那一半的盒子里还是灰白的卡纸。猫是原生像素，两个印刷像素一格，眼睛是金属的蓝
const NIGHT = "#0b000d";
export function lining(c, f, art) {
  const im = art.fore.img, S = 160, k = 2 / S, w = im.width * k, h = im.height * k, t = PANEL.top, slope = (g, x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, -0.1); g.lineTo(x1, -0.1); g.lineTo(x1, y1); g.lineTo(x0, y0); g.closePath(); g.fill(); };
  c.fillStyle = NIGHT; const F = 2.40, K = 1.10; c.fillRect(PANEL.front.x - 0.02, -0.1, W + 0.04, F + 0.1); c.fillRect(PANEL.back.x - 0.02, -0.1, W + 0.12, K + 0.1); slope(c, PANEL.left.x - 0.1, K, PANEL.left.x + D, F); slope(c, PANEL.right.x, F, PANEL.right.x + D, K); c.fillRect(t.x - 0.02, t.y - 0.02, t.w + 0.04, t.h + 0.04);
  const eyes = makeCanvas(im.width, im.height), e = eyes.getContext("2d"); e.drawImage(im, 0, 0); const d = e.getImageData(0, 0, im.width, im.height), q = d.data; for (let i = 0; i < q.length; i += 4) { const x = (i / 4) % im.width, y = (i / 4 / im.width) | 0, on = x > 70 && x < 180 && y > 50 && y < 100 && q[i + 2] > 140; q[i] = 0; q[i + 1] = 0x30; q[i + 2] = 255; q[i + 3] = on ? 255 : 0; } e.putImageData(d, 0, 0);
  for (const [g, pic] of [[c, im], [f, eyes]]) { g.save(); g.beginPath(); g.rect(t.x, t.y, t.w, t.h); g.clip(); g.translate(t.x + (t.w - w) / 2, t.y + t.h + 0.16); g.scale(1, -1); g.imageSmoothingEnabled = false; g.drawImage(pic, 0, 0, w, h); g.restore(); }
}
