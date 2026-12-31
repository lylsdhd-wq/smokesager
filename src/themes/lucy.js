// 边缘行者的 Lucy：PURE IMAGINATION，棉花糖爆珠。盒子、烟支、内框、盖子里都是排好的定稿（tools/art_lucy.py），连警示文、焦油、尼古丁都是画的一部分，这里只负责摆上去
import { W, H, D, SHEET_W, SHEET_H, PANEL } from "../geo.js";
import { makeCanvas } from "../print.js";
const INK = "#050407", PINK = "#f2c5c2";

export const LOOK = { film: "matte", amt: 0.42, base: INK, warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "silver", liner: "silver", tape: "theme" };
export const FIXED = { brand: "PURE IMAGINATION", kana: "ピュア・イマジネーション・コットンキャンディ・8", pack: "カプセル・ボックス", maker: "BIOTECHNICA", tar: 8, nic: 0.6, count: 20, jan: "2000350", brandFx: "none" }; // 8 和 0.6 照メビウス・E シリーズ・サニーゴールド・8
export const COLORS = [[INK, "黑"]]; // 六面是一整张画，底色跟画连着，不能换
export const whole = true; // 侧面的字、警示文都在画里：print.js 不再补，外观面板里也没有警示那一行
export const sources = ["logo", "sheet-c", "foot", "cig-c", "cig-p"];
export const frame = "#1a1a1d", inside = "#c9c4b8", card = "#c9c4b8", emblem = "seal", glare = 0.5, faceOut = Math.PI / 2, liner = "#c3c5c8", label = "Lucy";
export const dish = "bowl"; // 圆的灰金属烟灰缸，见 bowl.js
export const lighter = "star"; // 侧面竖滚轮、银框嵌星空漆的翻盖打火机，见 star.js
export const set = { smoke: [1, 1, 1], tray: 0x1a1a1c, trayInk: "#aeb2b8", lamp: [0xfffaf4, 1.06, 4], beam: [0, 0, 0], amb: [0.03, 0.032, 0.036], moon: true, stone: [0.165, 0.161, 0.150, 0.235, 0.229, 0.214, 0, 0, 0] }; // lamp 第三个数：太阳搬到几倍远，照上去就上下一样亮；moon：月尘地面（moon.js），stone 前六个数是粉的深浅
export const ink = () => PINK, motif = () => {};

const lay = (o, name) => { if (o.plate !== "color") return; const p = PANEL[name]; o.g.drawImage(o.art["sheet-c"].img, -p.x, -p.y, SHEET_W, SHEET_H); };
export const front = (o) => lay(o, "front"), back = (o) => lay(o, "back"), side = (o, which) => lay(o, which), top = (o) => lay(o, "top"), mark = () => {};
export function bottom(o) { if (o.plate === "color") o.g.drawImage(o.art.foot.img, 0, 0, W, D); }
export const row = { y: 1.62, h: 0.44, s: 0.2 }; // 盒底：标志下面喷码和日期收成一行
const PLAIN = [[1, 1, 1], [0.97, 0.97, 0.97], [0.92, 0.92, 0.92]];
export const neck = [0.7, 2.5], strip = { top: 2.36, h: 0.22, per: 7.8, from: 2.45, dot: "#5ef6ff", tint: [[1, 1, 1], [0.94, 0.97, 1], [0.84, 0.92, 1]], back: [0.2, 0.62, 0.68], more: [["red", "红", "#f75049", { tint: PLAIN, back: [0.62, 0.10, 0.08] }], ["violet", "紫", "#9d2bf5", { tint: PLAIN, back: [0.26, 0.06, 0.62] }], ["gold", "金", "#f0b537", { tint: PLAIN, back: [0.60, 0.33, 0.06] }], ["deep", "黑", "#0e0e17", { tint: PLAIN, back: [0.022, 0.022, 0.032] }]] }; // neck 正面的 Lucy 往上接，旁边纯黑，边框不跟上去；strip 像警戒线，一句挨一句
export function collar(cfg) { const c = makeCanvas(2 * (W + D) * 160, (neck[1] - neck[0]) * 160), g = c.getContext("2d"); g.fillStyle = cfg.base; g.fillRect(0, 0, c.width, c.height); return c; } // 平时用 neck.webp

// 烟支：纯白，黑滤嘴上铺满 Lucy 的背影，正面背面各一张。没捏就是一张灰粉的印刷，不动；爆珠一破，画从纸上浮起来，亮回原来的颜色（holo.js）
export const paper = "#f3f2f1", holes = [], fine = 1.5, pearl = 1; // pearl：烟身的珠光白，见 cig.js 的 PEARL
export function cigTip({ g, f, cw, ch, art, cfg }) { if (cfg.popped) return g.drawImage(art["cig-p"].img, 0, 0, cw, ch); g.drawImage(art["cig-c"].img, 0, 0, cw, ch); f.fillStyle = "#00b000"; f.fillRect(0, 0, cw, ch); }
export function cigBand() {} export function cigName() {}
const cm = 272; export const capsule = { u: 0.72, y: 0, w: 1.175 * cm, h: 3 * cm, at: 1.35, pop: true, holo: "#ffc0dc", bare: "#443f50" }; // holo：浮起来的那层带一点的粉；bare：画浮走以后，底下滤嘴的颜色
