// Draws the flat print sheet: colour, foil plate (R gold, G silver, B holo) and relief plate.
import { W, H, D, PANEL, SHEET_W, SHEET_H } from "./geo.js";
import { jan8, dataMatrix } from "./codes.js";

export const HALF = 4.4; // on the back the notice covers the lower half
export const FACE_PT = Math.sqrt((W * H * 100) / 4831.75); // type grows with the face, as the labelling manual sets out
const PT = 0.03528; // one point in cm
const GOTHIC = '"Gothic","Hiragino Kaku Gothic ProN",sans-serif';
export const SERIF = '"Title","Times New Roman",serif'; const CODE = '"Code",monospace', NUM = '"Num","Futura",sans-serif';

// 「|」 marks where a line may break (between phrases).  Statutory wording, Tobacco Business Act Enforcement Regulations, tables 1 to 3
export const NOTICE_FRONT = [
  "たばこの煙は、|周りの|人の|健康に|悪影響を|及ぼします。|健康増進法で|禁じられている|場所では|喫煙できません。",
  "望まない|受動喫煙が|生じないよう、|屋外や|家庭でも|周囲の|状況に|配慮することが、|健康増進法上、|義務付けられて|います。",
  "たばこの煙は、|あなただけでなく、|周りの人が|肺がん、|心筋梗塞など|虚血性心疾患、|脳卒中になる|危険性も|高めます。",
  "たばこの煙は、|子供の|健康にも|悪影響を|及ぼします。|たばこの|誤飲を|防ぐため、|乳幼児の|手が|届かない|所に|保管・廃棄を。",
  "妊娠中の|喫煙は、|胎児の|発育不全の|ほか、|早産や|出生体重の|減少、|乳幼児|突然死|症候群の|危険性を|高めます。",
];
export const NOTICE_BACK = [
  "喫煙は、|様々な|疾病になる|危険性を|高め、|あなたの|健康寿命を|短くする|おそれが|あります。|ニコチンには|依存性が|あります。",
  "喫煙は、|肺がんを|はじめ、|あなたが|様々な|がんになる|危険性を|高めます。",
  "喫煙は、|動脈硬化や|血栓形成傾向を|強め、|あなたが|心筋梗塞など|虚血性心疾患や|脳卒中になる|危険性を|高めます。",
  "喫煙は、|あなたが|肺気腫など|慢性閉塞性|肺疾患|（ＣＯＰＤ）に|なり、|呼吸困難となる|危険性を|高めます。",
  "喫煙は、|あなたが|歯周病になる|危険性を|高めます。",
];
export const AGE = "20歳未満の|者の|喫煙は、|法律で|禁じられて|います。";
const INTAKE = ["ニコチン・タールの", "摂取量は、吸い方により", "製品に表示された", "値とは異なります。"]; // 按词断行，逗号不能跑到行首

export const makeCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); return c; };
const lum = (hex) => { const n = parseInt(hex.slice(1), 16), f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
export const inkOn = (hex) => (lum(hex) > 0.2 ? "#0b0b0d" : "#ffffff");

const CH = { gold: "#ff0000", silver: "#00ff00", holo: "#0000ff", none: "#000000", emboss: "#000000" };

export class Sheet {
  constructor(S, only = null) { // S：每厘米多少像素；only：只画这一面（换一包时只有盒底的编码要重印）
    this.S = S; this.only = only; const w = (only ? PANEL[only].w : SHEET_W) * S, h = (only ? PANEL[only].h : SHEET_H) * S;
    this.color = makeCanvas(w, h); this.foil = makeCanvas(w, h); this.relief = makeCanvas(w / 2, h / 2);
  }
  close() { for (const c of [this.color, this.foil, this.relief]) c.width = c.height = 0; }
  // run fn once per plate with cm units, clipped to a panel
  panel(name, fn) {
    if (this.only && this.only !== name) return; const p = PANEL[name], S = this.S, x0 = this.only ? p.x : 0, y0 = this.only ? p.y : 0;
    for (const [plate, cv, k] of [["color", this.color, S], ["foil", this.foil, S], ["relief", this.relief, S / 2]]) {
      const g = cv.getContext("2d");
      g.save(); g.setTransform(k, 0, 0, k, (p.x - x0) * k, (p.y - y0) * k); g.beginPath(); g.rect(0, 0, p.w, p.h); g.clip();
      g.imageSmoothingQuality = "high";
      fn(g, plate, p); g.restore();
    }
  }
  stamp(g, plate, L) { // one artwork layer
    const w = L.img.width * L.k * (L.kx || 1), h = L.img.height * L.k, x = L.x - w / 2, y = L.y - h / 2;
    if (plate === "color") { if (L.fx !== "emboss") g.drawImage(L.img, x, y, w, h); return; }
    if (plate === "relief") {
      if (L.fx !== "emboss") return;
      g.drawImage(this.tint(L, "#ff0000"), x, y, w, h); return;
    }
    if (L.fx === "emboss") return;
    g.drawImage(L.plate && L.fx === "auto" ? L.plate : L.edgePlate && L.fx !== "none" ? L.edgePlate : this.tint(L, CH[L.fx] || "#000"), x, y, w, h);
  }
  tint(L, color) {
    const key = color; L.cache ||= {};
    if (L.cache[key]) return L.cache[key];
    const sc = Math.min(1, 1000 / L.img.width), c = makeCanvas(L.img.width * sc, L.img.height * sc), g = c.getContext("2d");
    g.drawImage(L.img, 0, 0, c.width, c.height); g.globalCompositeOperation = "source-in"; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
    L.cache = { [key]: c }; return c;
  }
  draw(cfg, th, art) { // th：主题（themes.js），art：这个主题的图
    const base = cfg.base, ink = th.ink?.(cfg) || inkOn(base), TITLE = th.title || SERIF;
    const fill = (g, plate, p) => { g.fillStyle = plate === "color" ? base : "#000"; g.fillRect(0, 0, p.w, p.h); };
    const text = (g, plate, str, x, y, size, o = {}) => {
      const fx = o.fx || "none";
      g.font = `${o.weight || 500} ${size}px ${o.font || GOTHIC}`; g.textAlign = o.align || "left"; g.textBaseline = o.baseline || "alphabetic";
      if ("letterSpacing" in g) g.letterSpacing = (o.track || 0) * size + "px";
      const max = o.max; let sc = 1; const w = g.measureText(str).width; if (max && w > max) sc = max / w;
      g.save(); g.translate(x, y); g.scale(sc, o.keep ? 1 : sc);
      g.fillStyle = plate === "color" ? (fx === "none" ? o.color || ink : fx === "gold" ? "#e9c877" : "#dfe6ee") : plate === "foil" ? CH[fx] : fx === "none" ? "#000" : "#b00000";
      if (plate !== "relief" || fx !== "none") g.fillText(str, 0, 0);
      g.restore(); if ("letterSpacing" in g) g.letterSpacing = "0px";
      return Math.min(w, max || w);
    };
    const brand = (g, plate, x, y, size, max, o = {}) => text(g, plate, cfg.brand, x, y, size, { font: TITLE, weight: 700, fx: cfg.brandFx, align: "center", track: 0.04, max, ...o });

    const plated = (g, plate, fn) => { g.fillStyle = g.strokeStyle = plate === "color" ? (cfg.brandFx === "gold" ? "#e9c877" : "#e6edf5") : plate === "foil" ? CH[cfg.brandFx] : "#b00000"; fn(g); };
    const kit = (g, plate, p) => ({ g, plate, p, sheet: this, S: this.S, cfg, base, ink, art, put: (L) => this.stamp(g, plate, L), text: (...a) => text(g, plate, ...a), brand: (...a) => brand(g, plate, ...a), logo: (...a) => logo(g, ...a), plated: (fn) => plated(g, plate, fn), notice: (parts, y0, y1, o) => this.block(g, plate, parts, y0, y1, o) });
    this.panel("front", (g, plate, p) => { fill(g, plate, p); th.front(kit(g, plate, p)); });
    this.panel("back", (g, plate, p) => { fill(g, plate, p); th.back(kit(g, plate, p)); });
    // 侧面和顶面：底子由主题画，字的位置固定
    this.panel("left", (g, plate, p) => {
      fill(g, plate, p); th.side(kit(g, plate, p), "left"); if (th.whole) return; g.translate(D, 0); g.rotate(Math.PI / 2); // a: down from the top, b: back from the front edge
      INTAKE.forEach((ln, i) => text(g, plate, ln, 2.5, 0.665 + i * 0.35, 7.7 * PT, { track: 0.02 }));
      text(g, plate, "タール", 6.3, 0.98, 7.7 * PT); text(g, plate, cfg.tar + "mg", 8.52, 0.98, 7.7 * PT, { align: "right" });
      text(g, plate, "ニコチン", 6.3, 1.36, 7.7 * PT); text(g, plate, cfg.nic.toFixed(1) + "mg", 8.52, 1.36, 7.7 * PT, { align: "right" }); if (cfg.filter) text(g, plate, cfg.filter, 6.3, 1.74, 7.7 * PT, { max: 2.22 });
    });
    this.panel("right", (g, plate, p) => {
      fill(g, plate, p); th.side(kit(g, plate, p), "right"); if (th.whole) return; // whole：整张都是排好的画，字已经在里面
      if (plate === "color") { mark(g, 0.52, 0.56, ink, "紙", "箱"); mark(g, 1.42, 0.56, ink, "プラ", "フィルム"); }
      g.translate(0, H); g.rotate(-Math.PI / 2); // a: up from the bottom, b: back from the front edge
      if (plate === "color") {
        const j = jan8(cfg.jan), m = 0.0264, bw = j.bits.length * m, x = 0.52, y = 0.42;
        g.fillStyle = "#fff"; g.fillRect(x - 0.17, y - 0.07, bw + 0.34, 1.12); g.fillStyle = "#0b0b0d";
        [...j.bits].forEach((b, i) => { if (b === "1") g.fillRect(x + i * m, y, m * 1.02, i < 3 || i > 63 || (i > 30 && i < 36) ? 0.86 : 0.76); });
        for (const [k, s] of [[0, j.digits.slice(0, 4)], [1, j.digits.slice(4)]]) [...s].forEach((c, i) => text(g, plate, c, x + (k ? 36 : 3) * m + (i + 0.5) * 7 * m, y + 0.97, 0.235, { font: NUM, align: "center", color: "#0b0b0d" }));
      }
      text(g, plate, "お問い合わせ先  0120-000-000", 0.36, 1.86, 0.19, { max: 2.15 });
      th.mark(kit(g, plate, p), "side");
      const [r1, r2, r3] = cfg.pack ? [1.25, 1.54, 1.85] : [1.3, 1.3, 1.66]; if (cfg.pack) text(g, plate, cfg.kana, 2.92, r1, 0.22, { max: 3.5 }); // 商品名长的分两行
      text(g, plate, (cfg.pack || (cfg.kana ? cfg.kana + "・" : "") + "ボックス") + "  " + cfg.count + "本入", 2.92, r2, 0.22, { max: 3.4 });
      text(g, plate, cfg.maker, 2.92, r3, 0.2, { font: TITLE, weight: 700, track: 0.08, max: 3.4 });
    });
    this.panel("top", (g, plate, p) => { fill(g, plate, p); th.top(kit(g, plate, p)); });
    this.panel("bottom", (g, plate, p) => {
      fill(g, plate, p); th.bottom?.(kit(g, plate, p));
      const code = cfg.code.replace(/(...)(?=.)/g, "$1 "), dots = (x0, y0, s) => { if (plate !== "color" || !cfg.code) return; const m = dataMatrix(cfg.code), c = s / m.length; g.fillStyle = ink; m.forEach((r, y) => r.forEach((v, x) => { if (v) { g.beginPath(); g.arc(x0 + (x + 0.5) * c, y0 + (y + 0.5) * c, c * 0.46, 0, 7); g.fill(); } })); };
      if (th.row) { // 标志横着放开，喷码和日期在它下面收成一行：小字两行，上下跟点阵码齐。row：上沿、多高、字多大
        const { y, h, s } = th.row, cap = s * 0.73, R = W - 0.42, put = (t, x, b, o) => text(g, plate, t, x, b, s, { font: CODE, ...o }); th.mark(kit(g, plate, p), "bottom"); dots(0.42, y, h); put(code.slice(0, 7), 0.42 + h + 0.1, y + cap); put(code.slice(8), 0.42 + h + 0.1, y + h); text(g, plate, "BOX", W / 2 + 0.02, y + h, 0.2, { font: NUM, align: "center", track: 0.2 });
        const w = put(cfg.best, R, y + cap, { align: "right" }); if (w) text(g, plate, "賞味期限", R - w - 0.09, y + cap, s * 0.84, { align: "right", fx: cfg.brandFx }); put(cfg.lot, R, y + h, { align: "right" }); return;
      }
      dots(0.42, 0.42, 0.92);
      if (th.tidy) [code.slice(0, 7), code.slice(8)].forEach((t, i) => text(g, plate, t, 0.41, 1.62 + i * 0.26, 0.24, { font: CODE, max: 0.94, keep: true })); else text(g, plate, code, 0.4, 1.68, 0.24, { font: CODE, max: 1.6, keep: true });
      th.mark(kit(g, plate, p), "bottom"); text(g, plate, "BOX", th.tidy ? 2.66 : 2.78, th.tidy ? 1.92 : 1.5, 0.2, { font: NUM, align: "center", track: 0.2 });
      const [bx, by] = th.tidy ? [4.52, 0.42] : [4.45, 0]; text(g, plate, "賞味期限", bx, 0.72 + by, 0.25, { align: "center", fx: cfg.brandFx });
      text(g, plate, cfg.best, bx, 1.13 + by, 0.33, { font: CODE, align: "center" }); text(g, plate, cfg.lot, bx, 1.5 + by, 0.33, { font: CODE, align: "center" });
    });
  }
  // statutory text: broken between phrases, set as large as it can be without costing an extra line (never more than 1.5 pt under the standard size)
  block(g, plate, parts, y0, y1, { ink, glow, edge = 0.055, edgeInk = glow, blur = 1 }) {
    if (plate !== "color") return; const x = 0.34, w = W - 0.46, room = y1 - y0; let best = null;
    for (let cut = 0; cut <= 1.5; cut += 0.125) {
      const lines = parts.flatMap(([t, pt], i) => { const s = (pt - cut) * PT; g.font = `400 ${s}px ${GOTHIC}`; return phrases(g, t, w, s).map((ln, k) => ({ ln, s, gap: i && !k ? s * 0.34 : 0 })); }), h = lines.reduce((a, l) => a + l.s * 1.2 + l.gap, 0);
      if (!best || (best.h > room && h < best.h) || (h <= room && lines.length < best.lines.length)) best = { lines, h, pt: parts[0][1] - cut };
    }
    this.typePt = best.pt; const k = Math.min(1, room / best.h); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
    for (const pass of [0, 1, 2]) { let y = y1 - best.h * k; g.shadowColor = glow; g.shadowBlur = [0.34, 0.1, 0][pass] * this.S * blur; g.fillStyle = ink; g.globalAlpha = 1; for (const l of best.lines) { y += (l.s * 1.2 + l.gap) * k; g.font = `400 ${l.s}px ${GOTHIC}`; if (pass === 2) { g.strokeStyle = edgeInk; g.lineWidth = l.s * edge; g.strokeText(l.ln, x, y - l.s * 0.24); } g.fillText(l.ln, x, y - l.s * 0.24); } }
    g.shadowBlur = 0; g.shadowColor = "transparent";
  }
}
// 把一张透明底的图染成一个颜色
// 染色只在同步绘制期间复用。预算 16 MiB，超大的图只保留当前一张，不缩小原图。
const dyed = [], budget = 4 * 1024 * 1024;
let pixels = 0;
function discardOldest() {
  const { canvas } = dyed.shift();
  pixels -= canvas.width * canvas.height;
  canvas.width = canvas.height = 0;
}
export function clearDyes() { while (dyed.length) discardOldest(); }
export function dye(im, color) {
  const i = dyed.findIndex((d) => d.im === im && d.color === color);
  if (i >= 0) { const d = dyed.splice(i, 1)[0]; dyed.push(d); return d.canvas; }
  const area = im.width * im.height;
  while (dyed.length && pixels + area > budget) discardOldest();
  const canvas = makeCanvas(im.width, im.height), g = canvas.getContext("2d");
  g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = color;
  g.fillRect(0, 0, canvas.width, canvas.height);
  dyed.push({ im, color, canvas }); pixels += area;
  return canvas;
}
// 标志：主题给的原图，按当时的颜色套色。
let LOGO = null;
export const setLogo = (img) => { LOGO = img; };
export function logo(g, cx, cy, w) {
  if (!LOGO) return 0;
  const col = String(g.fillStyle), c = dye(LOGO, col[0] === "#" ? col : "#e9c877");
  const h = (w * LOGO.height) / LOGO.width; g.drawImage(c, cx - w / 2, cy - h * 0.46, w, h); return h;
}
function phrases(g, t, w, s) { // fewest lines first, then the most even ones; a closing mark may hang past the edge
  const q = t.split("|"), wide = (x) => g.measureText(x).width - (/[、。]$/.test(x) ? s * 0.3 : 0), best = Array(q.length + 1).fill(null); best[q.length] = [0, 0, []];
  for (let i = q.length - 1; i >= 0; i--) for (let j = i + 1, ln = ""; j <= q.length; j++) { ln += q[j - 1]; const v = wide(ln); if (v > w && j > i + 1) break; const n = best[j]; if (!n) continue; const c = [n[0] + 1, n[1] + (j === q.length ? 0 : ((w - v) / s) ** 2), [ln, ...n[2]]]; if (!best[i] || c[0] < best[i][0] || (c[0] === best[i][0] && c[1] < best[i][1])) best[i] = c; }
  return best[0][2];
}
export const hexA = (hex) => { const n = parseInt(hex.slice(1), 16); return (a) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// recycling marks: paper (rounded loop) and plastic (square loop)
function mark(g, x, y, ink, label, sub) {
  const r = 0.26, plastic = label === "プラ"; g.save(); g.translate(x, y); g.rotate(-Math.PI / 2);
  g.strokeStyle = g.fillStyle = ink; g.lineWidth = 0.05; g.lineJoin = "round";
  for (const s of [0, Math.PI]) {
    g.save(); g.rotate(s); g.beginPath();
    if (plastic) { g.moveTo(-r, 0.06); g.lineTo(-r, -r); g.lineTo(r - 0.1, -r); } else { g.arc(0, 0, r, Math.PI * 0.98, Math.PI * 1.78); }
    g.stroke(); g.beginPath();
    if (plastic) { g.moveTo(r + 0.03, -r); g.lineTo(r - 0.12, -r - 0.09); g.lineTo(r - 0.12, -r + 0.09); } else { g.translate(r * Math.cos(Math.PI * 1.78), r * Math.sin(Math.PI * 1.78)); g.rotate(Math.PI * 0.28); g.moveTo(0.12, 0); g.lineTo(-0.03, -0.09); g.lineTo(-0.03, 0.09); }
    g.closePath(); g.fill(); g.restore();
  }
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = `700 ${plastic ? 0.2 : 0.25}px ${GOTHIC}`; g.fillText(label, 0, 0.015);
  g.font = `500 0.12px ${GOTHIC}`; g.fillText(sub, 0, r + 0.12); g.restore();
}
// 重复出现的小图案（内衬、锡纸、烟支、烟灰缸）：雪花、星芒、圆角星
export function snow(o, x, y, r) {
  o.beginPath(); o.lineWidth = r * 0.13; o.lineCap = "round";
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, u = Math.cos(a), v = Math.sin(a); o.moveTo(x, y); o.lineTo(x + u * r, y + v * r); for (const [d, l] of [[0.5, 0.34], [0.76, 0.22]]) for (const t of [-1, 1]) { const b = a + t * 0.95; o.moveTo(x + u * r * d, y + v * r * d); o.lineTo(x + u * r * d + Math.cos(b) * r * l, y + v * r * d + Math.sin(b) * r * l); } }
  o.stroke();
}
export const starPath = (r, turn = 0, n = 12) => { // 胖胖的圆角五角星：尖和凹都用弧线收圆。返回一圈点
  const v = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2 + turn, q = r * (i % 2 ? 0.545 : 1.14); return [Math.cos(a) * q, Math.sin(a) * q]; }), out = [];
  v.forEach((p, i) => { const a = v[(i + 9) % 10], b = v[(i + 1) % 10], k = i % 2 ? 0.22 : 0.40, s = [p[0] + (a[0] - p[0]) * k, p[1] + (a[1] - p[1]) * k], e = [p[0] + (b[0] - p[0]) * k, p[1] + (b[1] - p[1]) * k]; for (let j = 0; j <= n; j++) { const t = j / n, u = 1 - t; out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]); } }); return out;
};
export function star(o, x, y, r, turn = 0) { o.beginPath(); starPath(r, turn, 5).forEach(([a, b], i) => o[i ? "lineTo" : "moveTo"](x + a, y + b)); o.closePath(); o.fill(); }
// 盒子里面：没涂布的白卡纸，墙角自己暗下去；盖子里侧烫一枚标志。返回颜色和「绿＝粗糙、蓝＝金属」
export function paintInside(ink = "#e8edf3", w = 2.5, card = "#e9e5dc", S = 90, paint = null) { // card：里面的卡纸什么颜色；S：每厘米多少像素
  const C = makeCanvas(SHEET_W * S, SHEET_H * S), F = makeCanvas(SHEET_W * S, SHEET_H * S), c = C.getContext("2d"), f = F.getContext("2d"); let s = 5; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  c.fillStyle = card; c.fillRect(0, 0, C.width, C.height); f.fillStyle = "#00d800"; f.fillRect(0, 0, F.width, F.height); for (const g of [c, f]) { g.setTransform(S, 0, 0, S, 0, 0); g.imageSmoothingQuality = "high"; }
  for (let i = 0; i < 5200; i++) { const x = rnd() * SHEET_W, y = rnd() * SHEET_H, a = rnd() * 6.3, l = 0.04 + rnd() * 0.16; c.strokeStyle = rnd() < 0.5 ? "rgba(255,255,255,.30)" : `rgba(${120 + rnd() * 50},${104 + rnd() * 40},${80 + rnd() * 30},.16)`; c.lineWidth = 0.008 + rnd() * 0.012; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.8) * l * 1.6, y + Math.sin(a + 0.8) * l * 1.6); c.stroke(); }
  for (const p of Object.values(PANEL)) for (const [x0, y0, x1, y1] of [[p.x, 0, p.x + 0.55, 0], [p.x + p.w, 0, p.x + p.w - 0.55, 0], [0, p.y, 0, p.y + 0.55], [0, p.y + p.h, 0, p.y + p.h - 0.55]]) { const r = c.createLinearGradient(x0, y0, x1, y1); r.addColorStop(0, "rgba(46,44,52,.42)"); r.addColorStop(0.35, "rgba(46,44,52,.14)"); r.addColorStop(1, "rgba(46,44,52,0)"); c.fillStyle = r; c.fillRect(p.x, p.y, p.w, p.h); }
  const t = PANEL.top; if (paint) { paint(c, f); return [C, F]; } // paint：主题自己画盖子里面，坐标是展开图的厘米
  for (const [g, col] of [[c, ink], [f, "#0030ff"]]) { g.save(); g.translate(t.x + t.w / 2, t.y + t.h / 2); g.rotate(INSIDE_TURN); g.scale(-1, 1); g.fillStyle = g.strokeStyle = col; logo(g, 0, 0, w); g.lineWidth = 0.018; g.strokeRect(-W / 2 + 0.42, -D / 2 + 0.34, W - 0.84, D - 0.68); g.restore(); }
  return [C, F];
}
const INSIDE_TURN = Math.PI;
export function motifTile(motif, ground, mark_, alpha) {
  const c = makeCanvas(256, 256), g = c.getContext("2d"); g.fillStyle = ground; g.fillRect(0, 0, 256, 256); g.fillStyle = g.strokeStyle = mark_; g.globalAlpha = alpha;
  for (const [x, y, r] of [[64, 64, 40], [192, 192, 40], [192, 64, 9], [64, 192, 9]]) motif(g, x, y, r); return c;
}
// Cigarette, unrolled, 84 mm long: v = 0 is the mouth end. 25 mm filter, tipping paper laps over the join.
const mix = (hex, to, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), a = p(hex), b = p(to); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
export const paperOf = (cfg, th) => (cfg.tip !== "theme" ? "#fbfaf6" : th.paper || mix(cfg.base, "#ffffff", 0.9)); // 烟纸什么颜色
// Returns the colour print and a plate for foil (blue = metal, green = roughness).
export function cigTexture(cfg, th, art) {
  const cw = 640, cm = 272, ch = Math.round(8.4 * cm), tip = 3.15 * cm, fine = th.fine || 1, C = makeCanvas(cw * fine, Math.round(ch * fine)), F = makeCanvas(cw, ch), g = C.getContext("2d"), f = F.getContext("2d"), theme = cfg.tip === "theme"; g.scale(fine, fine); // fine：图案特别小的主题，颜色那张印细一点
  const metal = { gold: ["#c08a35", "#ffe9ac", "#e2b458"], silver: ["#aeb9c6", "#ffffff", "#cfd8e2"], none: null }[cfg.ring], light = paperOf(cfg, th);
  const both = (fn, foil = true) => { fn(g, "c"); if (foil) fn(f, "f"); }, shine = (o, y0, y1) => { if (!metal) return mix(cfg.base, "#ffffff", 0.5); const q = o.createLinearGradient(0, 0, cw, 0); for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, metal[[0, 1, 2, 1][i % 4]]); return q; };
  const foil = (o, k) => (k === "c" ? shine(o) : metal ? "#0044bb" : "#00c800");
  g.fillStyle = light; g.fillRect(0, 0, cw, ch); f.fillStyle = "#00c800"; f.fillRect(0, 0, cw, ch);
  for (let y = tip; y < ch; y += 7) { g.fillStyle = `rgba(110,112,120,${y % 14 < 7 ? 0.045 : 0.085})`; g.fillRect(0, y, cw, 3); }
  g.fillStyle = { theme: cfg.base, cork: "#d98f45", white: "#fdfcf8", black: "#16161a" }[cfg.tip]; g.fillRect(0, 0, cw, tip);
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  if (cfg.tip === "cork") for (let i = 0; i < 620; i++) { g.fillStyle = rnd() < 0.68 ? "rgba(255,214,150,.42)" : "rgba(142,78,28,.3)"; g.beginPath(); g.ellipse(rnd() * cw, rnd() * tip, 4 + rnd() * 14, 4 + rnd() * 10, rnd() * 3, 0, 7); g.fill(); }
  if (theme) {
    const k = { g, f, both, foil, metal, light, cw, ch, tip, art, cfg }; th.cigTip(k); th.cigBand(k);
    for (let r = 0; r < 9; r++) for (let i = 0; i < 4; i++) { g.globalAlpha = 0.1; g.fillStyle = g.strokeStyle = cfg.base; th.motif(g, ((i + (r % 2) / 2) * cw) / 4 + 60, tip + 210 + r * 142, 30); g.globalAlpha = 1; } // 纸里的水印
  } else if (metal) both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, tip - 40, cw, 20); o.fillRect(0, tip - 12, cw, 6); });
  g.fillStyle = "rgba(0,0,0,.09)"; g.fillRect(cw / 2, 0, 2, ch); // glue seam
  g.fillStyle = theme || cfg.tip === "black" ? "rgba(255,255,255,.4)" : "rgba(60,36,14,.5)"; // laser ventilation holes, 12 to 13 mm from the mouth end
  for (const [i, y] of (th.holes || [1.22, 1.32]).entries()) for (let x = 6; x < cw; x += 20) { g.beginPath(); g.arc(x + (i % 2 ? 10 : 0), y * cm, 2.1, 0, 7); g.fill(); }
  const name = theme ? cfg.base : "#27406e"; g.textAlign = "center"; g.fillStyle = name;
  th.cigName({ g, both, foil, metal, name, cw, tip, theme, art, cfg });
  return { color: C, foil: F };
}
// 空心滤嘴：棉芯中间一个星形的洞，凹凸图上洞里是平的
export function hole(g, n, Z) { const m = Z / 2, k = Z / 256; n.fillStyle = "#8080ff"; star(n, m, m, 58 * k, 0); const q = g.createRadialGradient(m, m - 6 * k, 6 * k, m, m, 62 * k); q.addColorStop(0, "#3a2f2a"); q.addColorStop(0.7, "#7d6c60"); q.addColorStop(1, "#b9aa9b"); g.save(); g.shadowColor = "rgba(255,255,255,.9)"; g.shadowOffsetY = 3 * k; g.shadowBlur = 2 * k; g.fillStyle = q; star(g, m, m, 54 * k, 0); g.restore(); }
