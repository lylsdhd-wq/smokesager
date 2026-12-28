// Draws the flat print sheet: colour, foil plate (R gold, G silver, B holo) and relief plate.
import { W, H, D, PANEL, SHEET_W, SHEET_H } from "./geo.js";
import { jan8, dataMatrix } from "./codes.js";

export const HALF = 4.4; // on the back the notice covers the lower half
export const FACE_PT = Math.sqrt((W * H * 100) / 4831.75); // type grows with the face, as the labelling manual sets out
const PT = 0.03528; // one point in cm
const GOTHIC = '"Gothic","Hiragino Kaku Gothic ProN",sans-serif';
const TITLE = '"Title","Times New Roman",serif', CODE = '"Code",monospace', NUM = '"Num","Futura",sans-serif';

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
const AGE = "20歳未満の|者の|喫煙は、|法律で|禁じられて|います。";
const INTAKE = "ニコチン・タールの摂取量は、吸い方により製品に表示された値とは異なります。";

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
  draw(cfg, faces) {
    const base = cfg.base, ink = inkOn(base), bg = faces.front.find((l) => l.kind === "bg" && l.on);
    const bbg = faces.back.find((l) => l.kind === "bg" && l.on) || bg;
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
    // The picture sinks into its own scene towards the bottom, and the notice is set on that haze.
    const haze = (g, plate, layers, y0, full) => {
      const S = this.S, t = (this.tmp ||= makeCanvas(W * S, H * S)), q = t.getContext("2d"), scene = layers.filter((l) => l.on && l.kind === "bg");
      const ramp = (o, stops, col) => { const r = o.createLinearGradient(0, y0 - full, 0, H); for (const [y, v] of stops) r.addColorStop(Math.min(1, Math.max(0, (y - (y0 - full)) / (H - y0 + full))), col(v)); return r; };
      if (plate !== "color") { g.fillStyle = ramp(g, [[y0 - full, 0], [y0, 0.66], [H, 1]], (v) => (plate === "relief" ? `rgba(0,255,0,${v})` : `rgba(0,0,0,${v})`)); g.fillRect(0, y0 - full, W, H); return; }
      if (scene.length) {
        q.setTransform(S, 0, 0, S, 0, 0); q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, W, H); q.imageSmoothingQuality = "high"; for (const L of scene) this.stamp(q, plate, L);
        q.globalCompositeOperation = "destination-in"; q.fillStyle = ramp(q, [[y0 - full, 0], [y0 - full * 0.3, 0.05], [y0 + 0.6, 0.16], [H - 0.9, 0.3], [H, 0.72]], (v) => `rgba(0,0,0,${v})`); q.fillRect(0, 0, W, H); q.globalCompositeOperation = "source-over"; g.drawImage(t, 0, 0, W, H);
      }
      g.fillStyle = ramp(g, [[y0 - full, 0], [y0 - full * 0.35, 0.16], [y0 + 0.25, 0.36], [H - 0.8, 0.46], [H, 0.76]], hexA(base)); g.fillRect(0, y0 - full, W, H);
    };
    this.panel("front", (g, plate, p) => {
      fill(g, plate, p); for (const L of faces.front) if (L.on) this.stamp(g, plate, L);
      if (plate === "color") { const c = hexA(base), r = g.createLinearGradient(0, 0, 0, 2.7); r.addColorStop(0, c(0.94)); r.addColorStop(0.5, c(0.62)); r.addColorStop(1, c(0)); g.fillStyle = r; g.fillRect(0, 0, W, 2.7); } // the name lives on the lid, clear of the figure
      plated(g, plate, (o) => lockup(o, cfg, W / 2, 0.56, 1));
      const y0 = H - 3.1; if (plate === "relief" && cfg.warnF) { const c = (v) => `rgba(0,255,0,${v})`, r = g.createLinearGradient(0, y0 - 0.5, 0, H); r.addColorStop(0, c(0)); r.addColorStop(0.2, c(0.9)); r.addColorStop(1, c(1)); g.fillStyle = r; g.fillRect(0, y0 - 0.5, W, 4); }
      if (cfg.warnF) this.block(g, plate, [[NOTICE_FRONT[cfg.nf], 14]], y0 - 0.9, H - 0.27, "#ffffff", base);
    });
    this.panel("back", (g, plate, p) => {
      fill(g, plate, p); for (const L of faces.back) if (L.on) this.stamp(g, plate, L);
      haze(g, plate, faces.back, cfg.warnB ? HALF : H - 0.6, cfg.warnB ? 1.0 : 0.8); const y = cfg.warnB ? HALF - 0.12 : H - 0.45;
      plated(g, plate, (o) => logo(o, W / 2, y - 0.2, 1.5));
      if (cfg.warnB) this.block(g, plate, [[NOTICE_BACK[cfg.nb], 14], [AGE, 13]], HALF + 0.1, H - 0.27, "#ffffff", base);
    });
    // sides carry the background, sunk into the box colour
    const under = (g, plate, L, dx) => {
      if (plate !== "color" || !L) return; const k = Math.max(H / L.img.height, W / L.img.width), w = L.img.width * k, h = L.img.height * k; g.save(); g.globalAlpha = 0.32; g.translate(dx, 0); g.scale(-1, 1); g.drawImage(L.img, W / 2 - w / 2, H / 2 - h / 2, w, h); g.restore();
    };
    const over = (g, plate, dx) => { if (cfg.warnF) return; g.save(); g.translate(dx, 0); for (const L of faces.front) if (L.on && pops(L)) this.stamp(g, plate, L); g.restore(); };
    this.panel("left", (g, plate, p) => {
      fill(g, plate, p); under(g, plate, bg, D); over(g, plate, D); g.translate(D, 0); g.rotate(Math.PI / 2); // a: down from the top, b: back from the front edge
      wrap(INTAKE, 13).forEach((ln, i) => text(g, plate, ln.join(""), 2.5, 0.84 + i * 0.35, 7.7 * PT, { track: 0.02 }));
      text(g, plate, "タール", 6.65, 0.98, 7.7 * PT); text(g, plate, cfg.tar + "mg", 8.52, 0.98, 7.7 * PT, { align: "right" });
      text(g, plate, "ニコチン", 6.65, 1.36, 7.7 * PT); text(g, plate, cfg.nic.toFixed(1) + "mg", 8.52, 1.36, 7.7 * PT, { align: "right" });
    });
    this.panel("right", (g, plate, p) => {
      fill(g, plate, p); under(g, plate, bg, D); over(g, plate, -W);
      if (plate === "color") { mark(g, 0.52, 0.56, ink, "紙", "箱"); mark(g, 1.42, 0.56, ink, "プラ", "フィルム"); }
      g.translate(0, H); g.rotate(-Math.PI / 2); // a: up from the bottom, b: back from the front edge
      if (plate === "color") {
        const j = jan8(cfg.jan), m = 0.0264, bw = j.bits.length * m, x = 0.52, y = 0.42;
        g.fillStyle = "#fff"; g.fillRect(x - 0.17, y - 0.07, bw + 0.34, 1.12); g.fillStyle = "#0b0b0d";
        [...j.bits].forEach((b, i) => { if (b === "1") g.fillRect(x + i * m, y, m * 1.02, i < 3 || i > 63 || (i > 30 && i < 36) ? 0.86 : 0.76); });
        for (const [k, s] of [[0, j.digits.slice(0, 4)], [1, j.digits.slice(4)]]) [...s].forEach((c, i) => text(g, plate, c, x + (k ? 36 : 3) * m + (i + 0.5) * 7 * m, y + 0.97, 0.235, { font: NUM, align: "center", color: "#0b0b0d" }));
      }
      text(g, plate, "お問い合わせ先  0120-000-000", 0.36, 1.86, 0.19, { max: 2.15 });
      brand(g, plate, 2.9, 0.92, 0.47, 3.4, { align: "left" });
      text(g, plate, (cfg.kana ? cfg.kana + "・" : "") + "ボックス  " + cfg.count + "本入", 2.92, 1.3, 0.22, { max: 3.4 });
      text(g, plate, cfg.maker, 2.92, 1.66, 0.2, { font: TITLE, weight: 700, track: 0.08, max: 3.4 });
    });
    this.panel("top", (g, plate, p) => {
      fill(g, plate, p); under(g, plate, bg, D * 2 + 1); brand(g, plate, W / 2, D / 2 - 0.02, 0.6, W - 1); plated(g, plate, (o) => logo(o, W / 2, D / 2 + 0.36, 1.3));
      if (plate !== "relief") { g.fillStyle = plate === "color" ? "#dfe6ee" : CH[cfg.brandFx]; g.fillRect(0.45, 0.42, W - 0.9, 0.025); g.fillRect(0.45, D - 0.445, W - 0.9, 0.025); }
    });
    this.panel("bottom", (g, plate, p) => {
      fill(g, plate, p);
      if (plate === "color") {
        const m = cfg.code ? dataMatrix(cfg.code) : [], c = 0.92 / m.length; g.fillStyle = ink;
        m.forEach((r, y) => r.forEach((v, x) => { if (v) { g.beginPath(); g.arc(0.42 + (x + 0.5) * c, 0.42 + (y + 0.5) * c, c * 0.46, 0, 7); g.fill(); } }));
      }
      text(g, plate, cfg.code.replace(/(...)(?=.)/g, "$1 "), 0.4, 1.68, 0.24, { font: CODE, max: 1.6, keep: true });
      brand(g, plate, 2.78, 1.12, 0.36, 1.75); text(g, plate, "BOX", 2.78, 1.5, 0.2, { font: NUM, align: "center", track: 0.2 });
      text(g, plate, "賞味期限", 4.45, 0.72, 0.25, { align: "center", fx: cfg.brandFx });
      text(g, plate, cfg.best, 4.45, 1.13, 0.33, { font: CODE, align: "center" }); text(g, plate, cfg.lot, 4.45, 1.5, 0.33, { font: CODE, align: "center" });
    });
  }
  // statutory text: broken between phrases, set as large as it can be without costing an extra line (never more than 1.5 pt under the standard size)
  block(g, plate, parts, y0, y1, ink, glow) {
    if (plate !== "color") return; const x = 0.34, w = W - 0.46, room = y1 - y0; let best = null;
    for (let cut = 0; cut <= 1.5; cut += 0.125) {
      const lines = parts.flatMap(([t, pt], i) => { const s = (pt - cut) * PT; g.font = `400 ${s}px ${GOTHIC}`; return phrases(g, t, w, s).map((ln, k) => ({ ln, s, gap: i && !k ? s * 0.34 : 0 })); }), h = lines.reduce((a, l) => a + l.s * 1.2 + l.gap, 0);
      if (!best || (best.h > room && h < best.h) || (h <= room && lines.length < best.lines.length)) best = { lines, h, pt: parts[0][1] - cut };
    }
    this.typePt = best.pt; const k = Math.min(1, room / best.h); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
    for (const pass of [0, 1, 2]) { let y = y1 - best.h * k; g.shadowColor = glow; g.shadowBlur = [0.34, 0.1, 0][pass] * this.S; g.fillStyle = ink; g.globalAlpha = 1; for (const l of best.lines) { y += (l.s * 1.2 + l.gap) * k; g.font = `400 ${l.s}px ${GOTHIC}`; if (pass === 2) { g.strokeStyle = glow; g.lineWidth = l.s * 0.055; g.strokeText(l.ln, x, y - l.s * 0.24); } g.fillText(l.ln, x, y - l.s * 0.24); } }
    g.shadowBlur = 0; g.shadowColor = "transparent";
  }
}
// 盒名（元梁选的第四版，去掉了皇冠）：一行名字拉满版心，左边跟警示文对齐；下面两条细线夹着 BROWN DUST II 的标志（元梁给的原图）。k = 1 时宽 4.82 厘米，颜色由外面先设好
let LOGO = null; const LOGOS = new Map();
export const setLogo = (img) => { LOGO = img; LOGOS.clear(); };
export function logo(g, cx, cy, w) { // cy：字身的中线
  if (!LOGO) return 0; const col = String(g.fillStyle); let c = LOGOS.get(col); if (!c) { c = makeCanvas(LOGO.width, LOGO.height); const o = c.getContext("2d"); o.drawImage(LOGO, 0, 0); o.globalCompositeOperation = "source-in"; o.fillStyle = col; o.fillRect(0, 0, c.width, c.height); LOGOS.set(col, c); }
  const h = (w * LOGO.height) / LOGO.width; g.drawImage(c, cx - w / 2, cy - h * 0.46, w, h); return h;
}
export function spark(g, x, y, r) { g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x + r * 0.1, y - r * 0.1, x + r, y); g.quadraticCurveTo(x + r * 0.1, y + r * 0.1, x, y + r); g.quadraticCurveTo(x - r * 0.1, y + r * 0.1, x - r, y); g.quadraticCurveTo(x - r * 0.1, y - r * 0.1, x, y - r); g.fill(); }
export function lockup(g, cfg, cx, top, k) {
  const sp = "letterSpacing" in g, s = 0.69 * k, tr = 0.018 * s; g.font = `${s}px ${TITLE}`; g.textAlign = "left"; g.textBaseline = "alphabetic"; if (sp) g.letterSpacing = tr + "px"; const w = g.measureText(cfg.brand).width - (sp ? tr : 0), z = (4.82 * k) / w; g.save(); g.translate(cx - 2.41 * k, top + 0.46 * k); g.scale(z, z); g.fillText(cfg.brand, 0, 0); g.restore(); if (sp) g.letterSpacing = "0px";
  const lw = 1.62 * k, y = top + 0.98 * k; logo(g, cx, y, lw); for (const d of [-1, 1]) { const a = cx + d * 1.08 * k, b = cx + d * 2.41 * k; g.fillRect(Math.min(a, b), y - 0.0065 * k, Math.abs(b - a), 0.013 * k); spark(g, cx + d * 0.98 * k, y, 0.06 * k); }
}
function phrases(g, t, w, s) { // fewest lines first, then the most even ones; a closing mark may hang past the edge
  const q = t.split("|"), wide = (x) => g.measureText(x).width - (/[、。]$/.test(x) ? s * 0.3 : 0), best = Array(q.length + 1).fill(null); best[q.length] = [0, 0, []];
  for (let i = q.length - 1; i >= 0; i--) for (let j = i + 1, ln = ""; j <= q.length; j++) { ln += q[j - 1]; const v = wide(ln); if (v > w && j > i + 1) break; const n = best[j]; if (!n) continue; const c = [n[0] + 1, n[1] + (j === q.length ? 0 : ((w - v) / s) ** 2), [ln, ...n[2]]]; if (!best[i] || c[0] < best[i][0] || (c[0] === best[i][0] && c[1] < best[i][1])) best[i] = c; }
  return best[0][2];
}
const hexA = (hex) => { const n = parseInt(hex.slice(1), 16); return (a) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
// artwork with its own outline, as opposed to a full picture
export const pops = (L) => !L.solid && (L.kind === "art" || L.kind === "part");
// break by character count, never starting a line with closing punctuation
function wrap(t, n) {
  const out = []; let s = Array.isArray(t) ? t : t.match(/\d+|./gu);
  while (s.length) { let k = Math.min(n, s.length); if (/^[、。]$/.test(s[k] || "")) k++; else while (k < s.length && /[、。）・ー]/.test(s[k]) && k > n - 2) k--; if (k < s.length && /[（]/.test(s[k - 1])) k--; out.push(s.slice(0, k)); s = s.slice(k); }
  return out;
}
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
// small emblem repeated on the inner frame, the silver paper and the cigarettes: snowflakes for an ice theme, stars otherwise
const isCold = (cfg) => /frozen|ice|snow|冰|フローズン|雪/i.test(cfg.brand + cfg.kana);
export function motif(o, x, y, r, cold) {
  o.beginPath();
  if (cold) {
    o.lineWidth = r * 0.13; o.lineCap = "round";
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, u = Math.cos(a), v = Math.sin(a); o.moveTo(x, y); o.lineTo(x + u * r, y + v * r); for (const [d, l] of [[0.5, 0.34], [0.76, 0.22]]) for (const t of [-1, 1]) { const b = a + t * 0.95; o.moveTo(x + u * r * d, y + v * r * d); o.lineTo(x + u * r * d + Math.cos(b) * r * l, y + v * r * d + Math.sin(b) * r * l); } }
    o.stroke();
  } else { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.24 : r; o[i ? "lineTo" : "moveTo"](x + Math.sin(a) * q, y - Math.cos(a) * q); } o.closePath(); o.fill(); }
}
// 盒子里面：没涂布的白卡纸，墙角自己暗下去；盖子里侧烫一枚标志。返回颜色和「绿＝粗糙、蓝＝金属」
export function paintInside() {
  const S = 90, C = makeCanvas(SHEET_W * S, SHEET_H * S), F = makeCanvas(SHEET_W * S, SHEET_H * S), c = C.getContext("2d"), f = F.getContext("2d"); let s = 5; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  c.fillStyle = "#e9e5dc"; c.fillRect(0, 0, C.width, C.height); f.fillStyle = "#00d800"; f.fillRect(0, 0, F.width, F.height); for (const g of [c, f]) g.setTransform(S, 0, 0, S, 0, 0);
  for (let i = 0; i < 5200; i++) { const x = rnd() * SHEET_W, y = rnd() * SHEET_H, a = rnd() * 6.3, l = 0.04 + rnd() * 0.16; c.strokeStyle = rnd() < 0.5 ? "rgba(255,255,255,.30)" : `rgba(${120 + rnd() * 50},${104 + rnd() * 40},${80 + rnd() * 30},.16)`; c.lineWidth = 0.008 + rnd() * 0.012; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.8) * l * 1.6, y + Math.sin(a + 0.8) * l * 1.6); c.stroke(); }
  for (const p of Object.values(PANEL)) for (const [x0, y0, x1, y1] of [[p.x, 0, p.x + 0.55, 0], [p.x + p.w, 0, p.x + p.w - 0.55, 0], [0, p.y, 0, p.y + 0.55], [0, p.y + p.h, 0, p.y + p.h - 0.55]]) { const r = c.createLinearGradient(x0, y0, x1, y1); r.addColorStop(0, "rgba(46,44,52,.42)"); r.addColorStop(0.35, "rgba(46,44,52,.14)"); r.addColorStop(1, "rgba(46,44,52,0)"); c.fillStyle = r; c.fillRect(p.x, p.y, p.w, p.h); }
  const t = PANEL.top; for (const [g, col] of [[c, "#e8edf3"], [f, "#0030ff"]]) { g.save(); g.translate(t.x + t.w / 2, t.y + t.h / 2); g.rotate(INSIDE_TURN); g.scale(-1, 1); g.fillStyle = g.strokeStyle = col; logo(g, 0, 0, 2.5); g.lineWidth = 0.018; g.strokeRect(-W / 2 + 0.42, -D / 2 + 0.34, W - 0.84, D - 0.68); g.restore(); }
  return [C, F];
}
const INSIDE_TURN = Math.PI;
export function motifTile(cfg, ground, mark_, alpha) {
  const c = makeCanvas(256, 256), g = c.getContext("2d"); g.fillStyle = ground; g.fillRect(0, 0, 256, 256); g.fillStyle = g.strokeStyle = mark_; g.globalAlpha = alpha;
  for (const [x, y, r] of [[64, 64, 40], [192, 192, 40], [192, 64, 9], [64, 192, 9]]) motif(g, x, y, r, isCold(cfg)); return c;
}
// Cigarette, unrolled, 84 mm long: v = 0 is the mouth end. 25 mm filter, tipping paper laps over the join.
// Returns the colour print and a plate for foil (blue = metal, green = roughness).
export function cigTexture(cfg, art) {
  const cw = 640, cm = 272, ch = Math.round(8.4 * cm), tip = 3.15 * cm, C = makeCanvas(cw, ch), F = makeCanvas(cw, ch), g = C.getContext("2d"), f = F.getContext("2d"), theme = cfg.tip === "theme";
  const mix = (hex, to, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), a = p(hex), b = p(to); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const metal = { gold: ["#c08a35", "#ffe9ac", "#e2b458"], silver: ["#aeb9c6", "#ffffff", "#cfd8e2"], none: null }[cfg.ring], light = mix(cfg.base, "#ffffff", 0.9);
  const both = (fn, foil = true) => { fn(g, "c"); if (foil) fn(f, "f"); }, shine = (o, y0, y1) => { if (!metal) return mix(cfg.base, "#ffffff", 0.5); const q = o.createLinearGradient(0, 0, cw, 0); for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, metal[[0, 1, 2, 1][i % 4]]); return q; };
  const foil = (o, k) => (k === "c" ? shine(o) : metal ? "#0044bb" : "#00c800");
  g.fillStyle = theme ? light : "#fbfaf6"; g.fillRect(0, 0, cw, ch); f.fillStyle = "#00c800"; f.fillRect(0, 0, cw, ch);
  for (let y = tip; y < ch; y += 7) { g.fillStyle = `rgba(110,112,120,${y % 14 < 7 ? 0.045 : 0.085})`; g.fillRect(0, y, cw, 3); }
  g.fillStyle = { theme: cfg.base, cork: "#d98f45", white: "#fdfcf8", black: "#16161a" }[cfg.tip]; g.fillRect(0, 0, cw, tip);
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  if (cfg.tip === "cork") for (let i = 0; i < 620; i++) { g.fillStyle = rnd() < 0.68 ? "rgba(255,214,150,.42)" : "rgba(142,78,28,.3)"; g.beginPath(); g.ellipse(rnd() * cw, rnd() * tip, 4 + rnd() * 14, 4 + rnd() * 10, rnd() * 3, 0, 7); g.fill(); }
  const star = (o, x, y, r) => motif(o, x, y, r, isCold(cfg));
  if (theme) {
    both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, 20, cw, 12); o.fillRect(0, 40, cw, 3); }); // lip ring
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) both((o, k) => { o.globalAlpha = k === "c" ? 0.5 : 0.6; o.fillStyle = o.strokeStyle = foil(o, k); star(o, ((i + (r % 2) / 2) * cw) / 6 + 26, 96 + r * 62, 13); o.globalAlpha = 1; });
    for (const x of [cw * 0.25, cw * 0.75]) both((o, k) => { o.fillStyle = o.strokeStyle = foil(o, k); star(o, x, 480, 62); });
    const y0 = 640, bh = 112; both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, y0 - 18, cw, 5); o.fillRect(0, y0 + bh + 13, cw, 5); });
    if (art?.lattice) both((o, k) => { const t = makeCanvas(480, 82), q = t.getContext("2d"); q.translate(0, 82); q.rotate(-Math.PI / 2); q.drawImage(art.lattice, 102, 460, 84, 480, 0, 0, 82, 480); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = "source-in"; q.fillStyle = k === "c" ? (metal ? "#f2f6fb" : light) : foil(o, k); q.fillRect(0, 0, 480, 82); for (let n = 0; n < 2; n++) o.drawImage(t, 0, y0, cw, bh); });
    else for (let i = 0; i < 8; i++) both((o, k) => { o.fillStyle = o.strokeStyle = foil(o, k); star(o, ((i + 0.5) * cw) / 8, y0 + bh / 2, i % 2 ? 24 : 40); });
    for (let r = 0; r < 9; r++) for (let i = 0; i < 4; i++) { g.globalAlpha = 0.1; g.fillStyle = g.strokeStyle = cfg.base; star(g, ((i + (r % 2) / 2) * cw) / 4 + 60, tip + 210 + r * 142, 30); g.globalAlpha = 1; } // watermark in the paper
  }
  both((o, k) => { o.fillStyle = foil(o, k); if (metal) { o.fillRect(0, tip - 40, cw, theme ? 40 : 20); if (!theme) o.fillRect(0, tip - 12, cw, 6); } });
  g.fillStyle = "rgba(0,0,0,.09)"; g.fillRect(cw / 2, 0, 2, ch); // glue seam
  g.fillStyle = theme || cfg.tip === "black" ? "rgba(255,255,255,.4)" : "rgba(60,36,14,.5)"; // laser ventilation holes, 12 to 13 mm from the mouth end
  for (const y of [1.22, 1.32]) for (let x = 6; x < cw; x += 20) { g.beginPath(); g.arc(x + (y > 1.25 ? 10 : 0), y * cm, 2.1, 0, 7); g.fill(); }
  const name = theme ? cfg.base : "#27406e"; g.textAlign = "center"; g.fillStyle = name;
  for (const x of [cw * 0.25, cw * 0.75]) {
    g.font = `700 44px ${TITLE}`; g.fillText(cfg.brand, x, tip + 66, 286); logo(g, x, tip + 112, 140); g.textAlign = "center";
    if (theme && art?.sign) both((o, k) => { const L = art.sign, b = L.box, sw = (b[2] - b[0]) * L.img.width, sh = (b[3] - b[1]) * L.img.height, len = 470, wd = Math.min(180, (len * sh) / sw), t = makeCanvas(len, wd), q = t.getContext("2d"); q.drawImage(L.img, b[0] * L.img.width, b[1] * L.img.height, sw, sh, 0, 0, len, wd); q.globalCompositeOperation = "source-in"; q.fillStyle = k === "c" ? (metal ? metal[2] : name) : foil(o, k); q.fillRect(0, 0, len, wd); o.save(); o.translate(x + wd / 2, tip + 190); o.rotate(Math.PI / 2); o.drawImage(t, 0, 0); o.restore(); });
  }
  return { color: C, foil: F };
}
export function endTexture(kind) {
  const c = makeCanvas(256, 256), g = c.getContext("2d"); let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.fillStyle = kind === "filter" ? "#e4e0d6" : "#5a3517"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < (kind === "filter" ? 2600 : 420); i++) {
    const x = rnd() * 256, y = rnd() * 256, a = rnd() * 7, l = kind === "filter" ? 4 : 14 + rnd() * 26;
    g.strokeStyle = kind === "filter" ? (rnd() < 0.5 ? "rgba(255,255,255,.75)" : "rgba(120,112,96,.42)") : ["#9c6631", "#7a4a20", "#3a210d", "#b98445"][(rnd() * 4) | 0];
    g.lineWidth = kind === "filter" ? 1 : 3 + rnd() * 4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  g.strokeStyle = "#fbfaf6"; g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 125, 0, 7); g.stroke();
  return c;
}
