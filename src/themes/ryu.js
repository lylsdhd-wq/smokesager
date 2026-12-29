// 龍が如く 14mg。图都是元梁给的，这里只排版：白盒，一整条龙从正面绕过棱角接到两侧、盒顶、盒底，下半身印淡，警示文压在上面；背面一个踢腿的黑影，字穿过腿的地方变白
import { W, H, D } from "../geo.js";
import { NOTICE_FRONT, NOTICE_BACK, AGE, logo, makeCanvas } from "../print.js";

export const LOOK = { film: "matte", amt: 0.42, base: "#f7f6f3", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "silver", liner: "silver", tape: "silver" };
export const FIXED = { brand: "RYU GA GOTOKU", kana: "龍が如く・14", maker: "KAMUROCHO TOBACCO", tar: 14, nic: 1.2, filter: "チャコールフィルター", count: 20, jan: "2000244", brandFx: "none" }; // 14、1.2 和活性炭滤嘴照桐生抽的セブンスター
export const COLORS = [["#f7f6f3", "白"], ["#efe4cf", "生成"], ["#d8dadb", "银灰"], ["#c9d3d6", "青磁"]];
export const sources = ["logo", "wrap", "kick", "foot", "line"];
export const frame = "#55585c", inside = "#8d9196", emblem = "seal", high = true, pin = [-0.92, 3.2, 0.5, 0.055], faceOut = Math.PI / 2, insideW = 1.62, bright = [1.6, 0.8, 0.4]; // high：打火机有高低图，图案真的顶起来；pin：背面那枚小代纹的位置、大小、厚度；bright：锡纸多亮、银烟嘴多亮、照在烟纸上的留几成
export const liner = "#c3c5c8", label = "龙如", set = { // glass：烟灰缸的玻璃每厘米吸掉多少红绿蓝；lamp：主灯的颜色和倍数，比别的主题白一点
  smoke: [1.02, 1, 0.97], tray: 0x1a1a1c, trayInk: "#aeb2b8", glass: [0.16, 0.13, 0.12], lamp: [0xfffaf4, 1.06], beam: [0.085, 0.052, 0.054], amb: [0.23, 0.205, 0.21], stone: [0.0085, 0.0075, 0.009, 0.038, 0.030, 0.034, 0.055, 0.030, 0.030] };
const INK = "#0d0c0d"; export const ink = () => INK; export const motif = () => {};

const colour = (o, fn) => { if (o.plate === "color") { o.g.save(); fn(o.g); o.g.restore(); } };
const dyed = new Map(), dye = (im, c) => { const k = c + im.width + "x" + im.height; let q = dyed.get(k); if (!q) { q = makeCanvas(im.width, im.height); const g = q.getContext("2d"); g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = c; g.fillRect(0, 0, q.width, q.height); dyed.set(k, q); } return q; };
const wrap = (o, x, y) => colour(o, (g) => g.drawImage(o.art.wrap.img, x, y, 10.1, 11.1)); // tools/art_ryu.py 排好的一整张：左侧、正面、右侧排成一行，盒顶在上面

export function front(o) { wrap(o, -D, -D); if (o.cfg.warnF) o.notice([[NOTICE_FRONT[o.cfg.nf], 14]], 5.72, H - 0.27, { ink: INK, glow: o.base, edge: 0.07, blur: 0.55 }); } // 龙的下半身印得淡，字直接压在上面
export function back(o) { // 警示文照规定的字号和断行，跟别的盒一样；穿过黑影的笔画反白
  const { cfg, art } = o, S = o.S, parts = [[NOTICE_BACK[cfg.nb], 14], [AGE, 13]], how = (ink) => ({ ink, glow: o.base, edge: 0.012, blur: 0.01 }); colour(o, (g) => g.drawImage(art.kick.img, 0, 0, W, H)); if (!cfg.warnB) return; o.notice(parts, 4.5, H - 0.27, how(INK));
  colour(o, (g) => { const c = makeCanvas(W * S, H * S), q = c.getContext("2d"); q.setTransform(S, 0, 0, S, 0, 0); o.sheet.block(q, "color", parts, 4.5, H - 0.27, how(o.base)); q.globalCompositeOperation = "destination-in"; q.drawImage(art.kick.img, 0, 0, W, H); g.drawImage(c, 0, 0, W, H); });
}
export function side(o, which) { wrap(o, which === "left" ? 0 : -D - W, -D); }
export function top(o) { wrap(o, -D, 0); }
export function bottom(o) { colour(o, (g) => g.drawImage(o.art.foot.img, 0, 0, W, D)); } // 龙从正面下边绕到盒底，红圈也画在这张里
export function mark(o, where) { if (where !== "side") colour(o, (g) => { g.fillStyle = INK; logo(g, 2.78, 0.76, 1.06); }); }

export const paper = "#faf9f6", holes = [1.22, 1.32];
const print = (k, fn) => { for (const [o, c] of [[k.g, "#121011"], [k.f, "#00c800"]]) { o.save(); o.beginPath(); o.rect(0, 0, k.cw, k.tip); o.clip(); fn(o, c); o.restore(); } }; // 黑墨：颜色一遍，箔上再挖掉一遍，不然墨也会反光
const silver = (o, cw) => { const q = o.createLinearGradient(0, 0, cw, 0); for (let i = 0; i <= 8; i++) q.addColorStop(i / 8, ["#bcbdbf", "#ffffff", "#dadbdc", "#ffffff"][i % 4]); return q; }; // 不带蓝的银
export function cigTip(k) { const { both, foil, cw, tip, art, cfg } = k, im = art.line.img, w = 540, h = (w * im.height) / im.width; both((o, q) => { o.fillStyle = q === "c" && cfg.ring === "silver" ? silver(o, cw) : foil(o, q); o.fillRect(0, 0, cw, tip); }); print(k, (o, c) => { for (const x of [290, 290 - cw]) o.drawImage(dye(im, c), x, 12, w, h); }); } // 整截银箔，龙绕一圈，龙头在 3/4 处：插在盒里、拿在手上都是这面朝外
export function cigBand(k) { print(k, (o, c) => { o.fillStyle = c; o.fillRect(0, k.tip - 8, k.cw, 8); }); }
export function cigName() {}
