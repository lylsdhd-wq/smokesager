// 冰雪女王（默认款）。只有她一个人物，正面的位置是照她那张实体卡量出来的：银框顶端跟皇冠齐平，人整个站在开盖线下面
import { W, H, D } from "../geo.js";
import { HALF, SERIF, NOTICE_FRONT, NOTICE_BACK, AGE, makeCanvas, hexA, logo, snow } from "../print.js";

export const LOOK = { film: "gloss", amt: 0.42, base: "#0c2247", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "silver", liner: "silver", tape: "silver" };
export const FIXED = { brand: "FROZEN QUEEN", kana: "フローズン・クイーン", from: "BROWN DUST II", maker: "BROWN DUST II TOBACCO", tar: 8, nic: 0.7, count: 20, jan: "2000213", brandFx: "silver" };
export const COLORS = [["#0c2247", "夜蓝"], ["#1d4f8f", "冰蓝"], ["#2b1f55", "紫"], ["#0d0d11", "黑"], ["#a9cdec", "浅蓝"], ["#f2f4f7", "白"]];
export const sources = ["bg", "arch", "queen", "queen-fx", "sign", "logo"], motif = snow, frame = "#e6eef8";
export const label = "冰雪女王", set = { tray: 0x2f6bb4, trayInk: "#e8eef6" };

const cover = (a) => ({ ...a, fx: "none", k: Math.max(H / a.img.height, W / a.img.width), x: W / 2, y: H / 2 });
const arch = (a) => ({ ...a.arch, fx: "silver", k: 0.00465, x: 2.75, y: 5.59 }), queen = (a) => ({ ...a.queen, fx: "auto", plate: a["queen-fx"].img, k: 0.0033, x: 2.96, y: 5.945 });
function signature(a, cfg) { const s = a.sign, w = s.img.width, h = s.img.height, [x0, y0, x1, y1] = s.box, m = cfg.warnB ? [4.3, 2.7, 2.05] : [4.8, 4, 4], k = Math.min(m[0] / ((x1 - x0) * w), m[1] / ((y1 - y0) * h)); return { ...s, fx: "silver", k, x: W / 2 - ((x0 + x1) / 2 - 0.5) * w * k, y: m[2] - ((y0 + y1) / 2 - 0.5) * h * k }; }
const under = (o, dx) => { if (o.plate !== "color") return; const { g } = o, im = o.art.bg.img, k = Math.max(H / im.height, W / im.width), w = im.width * k, h = im.height * k; g.save(); g.globalAlpha = 0.32; g.translate(dx, 0); g.scale(-1, 1); g.drawImage(im, W / 2 - w / 2, H / 2 - h / 2, w, h); g.restore(); };

export function front(o) {
  const { g, plate, base, cfg, art } = o; o.put(cover(art.bg)); o.put(arch(art)); o.put(queen(art));
  if (plate === "color") { const c = hexA(base), r = g.createLinearGradient(0, 0, 0, 2.7); r.addColorStop(0, c(0.94)); r.addColorStop(0.5, c(0.62)); r.addColorStop(1, c(0)); g.fillStyle = r; g.fillRect(0, 0, W, 2.7); } // 名字在盖子上，不碰人物
  o.plated((x) => lockup(x, cfg, W / 2, 0.56, 1));
  const y0 = H - 3.1; if (plate === "relief" && cfg.warnF) { const c = (v) => `rgba(0,255,0,${v})`, r = g.createLinearGradient(0, y0 - 0.5, 0, H); r.addColorStop(0, c(0)); r.addColorStop(0.2, c(0.9)); r.addColorStop(1, c(1)); g.fillStyle = r; g.fillRect(0, y0 - 0.5, W, 4); }
  if (cfg.warnF) o.notice([[NOTICE_FRONT[cfg.nf], 14]], y0 - 0.9, H - 0.27, { ink: "#ffffff", glow: base });
}
export function back(o) {
  const { cfg, art, base } = o, bg = cover(art.bg); o.put(bg); o.put(signature(art, cfg)); haze(o, bg, cfg.warnB ? HALF : H - 0.6, cfg.warnB ? 1.0 : 0.8); const y = cfg.warnB ? HALF - 0.12 : H - 0.45;
  o.plated((x) => logo(x, W / 2, y - 0.2, 1.5)); if (cfg.warnB) o.notice([[NOTICE_BACK[cfg.nb], 14], [AGE, 13]], HALF + 0.1, H - 0.27, { ink: "#ffffff", glow: base });
}
export function side(o, which) { under(o, D); if (o.cfg.warnF) return; o.g.save(); o.g.translate(which === "left" ? D : -W, 0); o.put(queen(o.art)); o.g.restore(); }
export function top(o) {
  const { g, plate, cfg } = o; under(o, D * 2 + 1); o.brand(W / 2, D / 2 - 0.02, 0.6, W - 1); o.plated((x) => logo(x, W / 2, D / 2 + 0.36, 1.3));
  if (plate !== "relief") { g.fillStyle = plate === "color" ? "#dfe6ee" : "#00ff00"; g.fillRect(0.45, 0.42, W - 0.9, 0.025); g.fillRect(0.45, D - 0.445, W - 0.9, 0.025); }
}
export const mark = (o, where) => (where === "side" ? o.brand(2.9, 0.92, 0.47, 3.4, { align: "left" }) : o.brand(2.78, 1.12, 0.36, 1.75));

// 往下画慢慢沉进她身后的冰洞里，警示文印在上面
function haze(o, bg, y0, full) {
  const { g, plate, S, base, sheet } = o, t = (sheet.tmp ||= makeCanvas(W * S, H * S)), q = t.getContext("2d");
  const ramp = (o, stops, col) => { const r = o.createLinearGradient(0, y0 - full, 0, H); for (const [y, v] of stops) r.addColorStop(Math.min(1, Math.max(0, (y - (y0 - full)) / (H - y0 + full))), col(v)); return r; };
  if (plate !== "color") { g.fillStyle = ramp(g, [[y0 - full, 0], [y0, 0.66], [H, 1]], (v) => (plate === "relief" ? `rgba(0,255,0,${v})` : `rgba(0,0,0,${v})`)); g.fillRect(0, y0 - full, W, H); return; }
  q.setTransform(S, 0, 0, S, 0, 0); q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, W, H); q.imageSmoothingQuality = "high"; sheet.stamp(q, plate, bg);
  q.globalCompositeOperation = "destination-in"; q.fillStyle = ramp(q, [[y0 - full, 0], [y0 - full * 0.3, 0.05], [y0 + 0.6, 0.16], [H - 0.9, 0.3], [H, 0.72]], (v) => `rgba(0,0,0,${v})`); q.fillRect(0, 0, W, H); q.globalCompositeOperation = "source-over"; g.drawImage(t, 0, 0, W, H);
  g.fillStyle = ramp(g, [[y0 - full, 0], [y0 - full * 0.35, 0.16], [y0 + 0.25, 0.36], [H - 0.8, 0.46], [H, 0.76]], hexA(base)); g.fillRect(0, y0 - full, W, H);
}
// 盒名（元梁选的第四版，去掉了皇冠）：一行名字拉满版心，左边跟警示文对齐；下面两条细线夹着 BROWN DUST II 的标志（元梁给的原图）。k = 1 时宽 4.82 厘米，颜色由外面先设好
function lockup(g, cfg, cx, top, k) {
  const sp = "letterSpacing" in g, s = 0.69 * k, tr = 0.018 * s; g.font = `${s}px ${SERIF}`; g.textAlign = "left"; g.textBaseline = "alphabetic"; if (sp) g.letterSpacing = tr + "px"; const w = g.measureText(cfg.brand).width - (sp ? tr : 0), z = (4.82 * k) / w; g.save(); g.translate(cx - 2.41 * k, top + 0.46 * k); g.scale(z, z); g.fillText(cfg.brand, 0, 0); g.restore(); if (sp) g.letterSpacing = "0px";
  const lw = 1.62 * k, y = top + 0.98 * k; logo(g, cx, y, lw); for (const d of [-1, 1]) { const a = cx + d * 1.08 * k, b = cx + d * 2.41 * k; g.fillRect(Math.min(a, b), y - 0.0065 * k, Math.abs(b - a), 0.013 * k); spark(g, cx + d * 0.98 * k, y, 0.06 * k); }
}
function spark(g, x, y, r) { g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x + r * 0.1, y - r * 0.1, x + r, y); g.quadraticCurveTo(x + r * 0.1, y + r * 0.1, x, y + r); g.quadraticCurveTo(x - r * 0.1, y + r * 0.1, x - r, y); g.quadraticCurveTo(x - r * 0.1, y - r * 0.1, x, y - r); g.fill(); }

// 烟支：接嘴处一圈银框上的窗格，纸上竖着烫她的签名
export function cigTip({ both, foil, cw }) {
  both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, 20, cw, 12); o.fillRect(0, 40, cw, 3); });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) both((o, k) => { o.globalAlpha = k === "c" ? 0.5 : 0.6; o.fillStyle = o.strokeStyle = foil(o, k); snow(o, ((i + (r % 2) / 2) * cw) / 6 + 26, 96 + r * 62, 13); o.globalAlpha = 1; });
  for (const x of [cw * 0.25, cw * 0.75]) both((o, k) => { o.fillStyle = o.strokeStyle = foil(o, k); snow(o, x, 480, 62); });
}
export function cigBand({ both, foil, metal, light, cw, tip, art }) {
  const y0 = 640, bh = 112; both((o, k) => { o.fillStyle = foil(o, k); o.fillRect(0, y0 - 18, cw, 5); o.fillRect(0, y0 + bh + 13, cw, 5); if (metal) o.fillRect(0, tip - 40, cw, 40); });
  both((o, k) => { const t = makeCanvas(480, 82), q = t.getContext("2d"); q.translate(0, 82); q.rotate(-Math.PI / 2); q.drawImage(art.arch.img, 102, 460, 84, 480, 0, 0, 82, 480); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = "source-in"; q.fillStyle = k === "c" ? (metal ? "#f2f6fb" : light) : foil(o, k); q.fillRect(0, 0, 480, 82); for (let n = 0; n < 2; n++) o.drawImage(t, 0, y0, cw, bh); });
}
export function cigName({ g, both, foil, metal, name, cw, tip, theme, art, cfg }) {
  g.textAlign = "center"; g.fillStyle = name;
  for (const x of [cw * 0.25, cw * 0.75]) {
    g.font = `700 44px ${SERIF}`; g.fillText(cfg.brand, x, tip + 66, 286); logo(g, x, tip + 112, 140); g.textAlign = "center";
    if (theme) both((o, k) => { const L = art.sign, b = L.box, sw = (b[2] - b[0]) * L.img.width, sh = (b[3] - b[1]) * L.img.height, len = 470, wd = Math.min(180, (len * sh) / sw), t = makeCanvas(len, wd), q = t.getContext("2d"); q.drawImage(L.img, b[0] * L.img.width, b[1] * L.img.height, sw, sh, 0, 0, len, wd); q.globalCompositeOperation = "source-in"; q.fillStyle = k === "c" ? (metal ? metal[2] : name) : foil(o, k); q.fillRect(0, 0, len, wd); o.save(); o.translate(x + wd / 2, tip + 190); o.rotate(Math.PI / 2); o.drawImage(t, 0, 0); o.restore(); });
  }
}
