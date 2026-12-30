// 死亡搁浅：海盐柑橘爆珠。图都是元梁给的，这里只排版。橙盒子，正面是黑兜帽、金面具的希格斯，标志从上面吊下来；盒顶、盒底是线往下滴的那版；背面是虚爆标志和爆珠说明；侧面放小岛工作室
import { W, H, D } from "../geo.js";
import { NOTICE_FRONT, NOTICE_BACK, AGE, logo, inkOn, makeCanvas, dye } from "../print.js";

export const LOOK = { film: "matte", amt: 0.42, base: "#fe7700", warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "gold", liner: "gold", tape: "theme" };
export const FIXED = { brand: "DEATH STRANDING", kana: "デス・ストランディング・海塩シトラス・8", pack: "カプセル・ボックス", maker: "HOMO DEMENS TOBACCO", tar: 8, nic: 0.7, count: 20, jan: "2000251", brandFx: "none" };
export const COLORS = [["#fe7700", "橙"], ["#101012", "黑"], ["#f3f2ee", "海盐白"]];
export const sources = ["logo", "front", "face", "hang", "void", "kojima", "small", "band", "taste", "capsule"];
export const frame = "#8d7a4a", inside = "#17120c", card = "#f27d1c", insideW = 2.6, insideS = 130, emblem = "mask", glare = 0.5, gild = 0.75, faceOut = Math.PI / 2; // card：盒子里面的卡纸也是橙的；gild：金面具上沙沙的烫印颗粒
export const high = "flat", arch = true, shut = true; // 打火机：粗拉丝，图案是平的；盖顶是一道弧，照他发的那只量的；深色的壳，盖缝是暗的
export const neck = [0.6, 3.2], strip = { top: 2.08, h: 0.30, per: 3.12, from: 2.55, dot: "#fe7700" }, capsule = { u: 0.715, y: 378, w: 376, h: 376 * 557 / 384, at: 2.35, shades: true }; // neck：内衬露出来的那截离盒顶几厘米到几厘米；strip：自己印的拆封带，一条细的黄胶带，见 tape.js；capsule：小手印在烟身贴图上的位置，at 是离烟嘴几厘米
export const dish = "pail";
export const liner = "#c3c5c8", label = "搁浅", set = { smoke: [1, 1, 1], tray: 0x1a1a1c, trayInk: "#aeb2b8", lamp: [0xfffaf4, 1.06], beam: [0.06, 0.066, 0.072], amb: [0.2, 0.215, 0.23], stone: [0.0085, 0.009, 0.0105, 0.032, 0.036, 0.04, 0.04, 0.046, 0.05] };
export const ink = (cfg) => inkOn(cfg.base), motif = () => {};

const WHITE = "#fbf9f4", CLOTH = "#0b0b0c", up = (k) => "#" + Math.round(k * 255).toString(16).padStart(2, "0") + "0000"; // up：起鼓几成
const press = (o, im, c, k, x, y, w) => { if (o.plate !== "foil") o.g.drawImage(dye(im, o.plate === "color" ? c : up(k)), x, y, w, (w * im.height) / im.width); }; // 一个颜色印上去，稍微鼓起来
const hang = (o, c, x, y, w) => { const k = w / 2359, im = o.art.hang.img; press(o, im, c, 0.7, x - 212 * k, y - 1631 * k, im.width * k); }; // 吊着的标志：x、y 是字的左上角，w 是字宽，线一直往上到这一面的边
const drip = (o, x, y, w) => { if (o.plate === "foil") return; o.g.fillStyle = o.plate === "color" ? o.ink : up(0.6); logo(o.g, x, y + w * 0.524 * 0.46, w); }; // 字在上、线往下滴的标志：x 是中线，y 是字顶。盒顶、盒底、盖子里都只用这一版，元梁说过好几次线不能朝上
const him = (g, art, x, y) => g.drawImage(art.front.img, x, y, W, H);

export function front(o) { const { g, art, plate } = o; if (plate === "color") him(g, art, 0, 0); else g.drawImage(dye(art.face.img, plate === "foil" ? "#00ff00" : up(0.2)), 0, 0, W, H); hang(o, WHITE, 0.67, 0.70, 4.4); press(o, art.taste.img, "#ff7a10", 0.7, 0.67, 1.74, 4.4); if (o.cfg.warnF) o.notice([[NOTICE_FRONT[o.cfg.nf], 14]], 5.72, H - 0.27, { ink: WHITE, glow: "rgba(11,11,12,.38)", edgeInk: CLOTH, edge: 0.035, blur: 0.35 }); }
// 口味写在标志下面，像真的爆珠烟：一颗小爆珠、口味名、焦油数。背面警示文上面那一行也是真爆珠烟的写法（art_ds.py 里写了照的哪两款）
export function back(o) { press(o, o.art.void.img, o.ink, 1, 1.53, 0.60, 2.44); press(o, o.art.capsule.img, o.ink, 0.8, 0.36, 3.38, 4.78); if (o.cfg.warnB) o.notice([[NOTICE_BACK[o.cfg.nb], 14], [AGE, 13]], 4.5, H - 0.27, { ink: o.ink, glow: o.base, edge: 0.05, blur: 0.9 }); }
export function side(o, which) { if (which === "right") press(o, o.art.kojima.img, o.ink, 0.6, 0.15, 2.83, 0.86); } // 在开盖线下面，朝向跟旁边的字一样
export function top(o) { drip(o, W / 2, 0.21, 3.6); }
export function mark(o, where) { if (where !== "side") for (const [a, b] of [[0, 0], [0.01, 0], [0, 0.01], [0.01, 0.01]]) drip(o, 2.655 + a, 0.32 + b, 2.4); } // 盒底印得小，描粗一点
export const tidy = true; // 盒底的喷码分两行、日期往下挪，给标志让地方
export function collar(cfg, art) { const S = 160, [a, b] = neck, c = makeCanvas(2 * (W + D) * S, (b - a) * S), g = c.getContext("2d"); g.fillStyle = cfg.base; g.fillRect(0, 0, c.width, c.height); g.setTransform(S, 0, 0, S, 0, 0); him(g, art, D, -a); return c; } // 开盖以后露出来的内衬：接着正面的兜帽往上画，盖子掀开脑袋不会断

// 烟支：不用金。橙烟嘴，前面一道细黑条，正好绕一圈，字是他那张胶带色卡上的英文，颜色照他给的那张黑底橘字，再往前是发灰发奶的白纸，都是他定的。烟嘴上是他那张橙底黑字的图卷一圈，吊着的线落到字上；小白手是爆珠的位置，捏破以后大手从它外面洇开（capsule.js）
export const paper = "#ebe6da", holes = [1.22, 1.32]; const AT = capsule.u, WET = "#004a00", SATIN = "#007400";
export function cigTip({ g, f, cw, tip, art }) {
  g.fillStyle = "#ff6d00"; g.fillRect(0, 0, cw, tip); f.fillStyle = "#008c00"; f.fillRect(0, 0, cw, tip); const im = art.hang.img, s = 0.76 * cw / 2828, w = im.width * s, h = im.height * s; // 2828：他那张图一整张的宽，正好卷一圈
  // 线太细，四面各描半个像素。一种颜色一次画完，避免来回给整张大图套色。
  for (const [o, c] of [[g, "#0b0a0b"], [f, WET]]) {
    const stamped = dye(im, c);
    for (const d of [-cw, 0, cw]) for (const [a, b] of [[-0.6, 0], [0.6, 0], [0, 0], [0, 0.6]]) o.drawImage(stamped, AT * cw - 1391 * s + a + d, b - 6, w, h);
  }
}
export function cigBand({ g, f, cw, tip, art }) { const b = art.band.img, bh = (cw * b.height) / b.width; g.fillStyle = "#121212"; g.fillRect(0, tip, cw, bh); f.fillStyle = "#008c00"; f.fillRect(0, tip, cw, bh); for (const d of [-cw, 0, cw]) for (const [o, c] of [[g, "#ff6400"], [f, SATIN]]) o.drawImage(dye(b, c), (AT - 0.5) * cw + d, tip, cw, bh); const { w, y } = capsule, im = art.small.img, h = (w * im.height) / im.width; for (const d of [-cw, 0]) for (const [o, c] of [[g, "#ffffff"], [f, SATIN]]) o.drawImage(dye(im, c), AT * cw - w / 2 + d, y, w, h); }
export function cigName() {}
