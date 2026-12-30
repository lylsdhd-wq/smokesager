// VA-11 HALL-A：蓝仙子爆珠，印的是 Jill。图都是元梁给的。盒子六面在 tools/art_va.py 里排好了，这里只负责落到每一面：正面飞着的 Jill 化进蓝里，背面坐在吧台上那张铺满，左侧小标签、右侧爆珠说明，盒顶盒底是像素标志，盒盖里面是黑猫 Fore
import { W, H, D, PANEL } from "../geo.js";
import { NOTICE_FRONT, NOTICE_BACK, AGE, makeCanvas, dye } from "../print.js";
import outline from "../lady-va.js";
const BLUE = "#46a7de", INK = "#0c0a10";

export const LOOK = { film: "matte", amt: 0.42, base: BLUE, warnF: true, warnB: true, nf: 0, nb: 0, tip: "theme", ring: "silver", liner: "silver", tape: "theme" };
export const FIXED = { brand: "VA-11 HALL-A", kana: "ヴァルハラ・ブルーフェアリー・メンソール・8", pack: "カプセル・ボックス", maker: "GLITCH CITY TOBACCO", tar: 8, nic: 0.4, count: 20, jan: "2000268", brandFx: "none" }; // 8 和 0.4 照キャメル・クラフト・メンソール・ペアーカプセル・8
export const COLORS = [[BLUE, "天蓝"]]; // 六面是一整张画，底色跟画连着，不能换
export const sources = ["logo", "foot", "wrap", "plate", "fore", "row", "pop"]; // wrap 整张的颜色，plate 同样大小的工艺版（红起鼓、绿烫箔、蓝镭射），foot 盒底，fore 黑猫，row、pop 烟上那一圈小物件
export const frame = "#55585c", inside = "#8d9196", card = "#dedcd6", insideW = 3.7, insideS = 160, emblem = "seal", gild = 0.28, faceOut = Math.PI / 2, liner = "#c3c5c8", label = "酒保";
export const arch = true, lady = { outline }; // 打火机：女款，见 lady.js；外形跟死亡搁浅那只一样，盖顶一道弧
export const dish = "can"; // 啤酒罐剪一半，见 can.js
export const set = { smoke: [1, 1, 1], tray: 0x1a1a1c, trayInk: "#aeb2b8", lamp: [0xfffaf4, 1.06], beam: [0.075, 0.045, 0.085], amb: [0.2, 0.17, 0.27], stone: [0.0085, 0.0075, 0.012, 0.034, 0.028, 0.046, 0.05, 0.030, 0.062] }; // 捏了爆珠烟也是白的：做过蓝的，元梁说谁会吐蓝色的气
export const ink = () => INK, motif = () => {};

const lay = (o, x, y) => { const color = o.plate === "color"; o.g.drawImage(o.art[color ? "wrap" : "plate"].img, x, y, 2 * (W + D), H + 2 * D); if (color) return; o.g.globalCompositeOperation = "multiply"; o.g.fillStyle = o.plate === "foil" ? "#00ffff" : "#ff0000"; o.g.fillRect(0, 0, o.p.w, o.p.h); o.g.globalCompositeOperation = "source-over"; }; // 工艺版三个颜色各管各的，用哪个留哪个
export function front(o) { lay(o, -D, -D); if (o.cfg.warnF) o.notice([[NOTICE_FRONT[o.cfg.nf], 14]], 5.72, H - 0.27, { ink: INK, glow: BLUE, edgeInk: BLUE, edge: 0.03, blur: 0.5 }); }
export function back(o) { lay(o, -2 * D - W, -D); if (o.cfg.warnB) o.notice([[NOTICE_BACK[o.cfg.nb], 14], [AGE, 13]], 4.5, H - 0.27, { ink: "#f8f3f8", glow: "#0b0614", edgeInk: "#0b0614", edge: 0.09, blur: 0.55 }); }
export function side(o, which) { lay(o, which === "left" ? 0 : -D - W, -D); }
export function top(o) { lay(o, -D, 0); }
export function bottom(o) { if (o.plate === "color") o.g.drawImage(o.art.foot.img, 0, 0, W, D); }
export function mark() {}
export const row = { y: 1.587, h: 0.46, s: 0.205 }; // 盒底：标志跟正面的一样宽，喷码和日期在它下面收成一行，左右跟它对齐
export const neck = [0.6, 3.2], strip = { top: 2.115, h: 0.22, per: 3.12, from: 2.55, dot: "#e0398f" }; // 拆封带是元梁那块 OPEN 招牌
export function collar(cfg) { const c = makeCanvas(2 * (W + D) * 160, (neck[1] - neck[0]) * 160), g = c.getContext("2d"); g.fillStyle = cfg.base; g.fillRect(0, 0, c.width, c.height); return c; } // 平时用 neck.webp

// 盖子里面整片黑，黑猫从烟后面探出来；身子那一半的盒子里还是灰白的卡纸。猫是原生像素，两个印刷像素一格，眼睛是金属的蓝
const NIGHT = "#0b000d";
export function lining(c, f, art) {
  const im = art.fore.img, S = 160, k = 2 / S, w = im.width * k, h = im.height * k, t = PANEL.top, slope = (g, x0, y0, x1, y1) => { g.beginPath(); g.moveTo(x0, -0.1); g.lineTo(x1, -0.1); g.lineTo(x1, y1); g.lineTo(x0, y0); g.closePath(); g.fill(); };
  c.fillStyle = NIGHT; const F = 2.40, K = 1.10; c.fillRect(PANEL.front.x - 0.02, -0.1, W + 0.04, F + 0.1); c.fillRect(PANEL.back.x - 0.02, -0.1, W + 0.12, K + 0.1); slope(c, PANEL.left.x - 0.1, K, PANEL.left.x + D, F); slope(c, PANEL.right.x, F, PANEL.right.x + D, K); c.fillRect(t.x - 0.02, t.y - 0.02, t.w + 0.04, t.h + 0.04);
  const eyes = makeCanvas(im.width, im.height), e = eyes.getContext("2d"); e.drawImage(im, 0, 0); const d = e.getImageData(0, 0, im.width, im.height), q = d.data; for (let i = 0; i < q.length; i += 4) { const x = (i / 4) % im.width, y = (i / 4 / im.width) | 0, on = x > 70 && x < 180 && y > 50 && y < 100 && q[i + 2] > 140; q[i] = 0; q[i + 1] = 0x30; q[i + 2] = 255; q[i + 3] = on ? 255 : 0; } e.putImageData(d, 0, 0);
  for (const [g, pic] of [[c, im], [f, eyes]]) { g.save(); g.beginPath(); g.rect(t.x, t.y, t.w, t.h); g.clip(); g.translate(t.x + (t.w - w) / 2, t.y + t.h + 0.16); g.scale(1, -1); g.imageSmoothingEnabled = false; g.drawImage(pic, 0, 0, w, h); g.restore(); }
}

// 烟支：滤嘴是纯的淡粉，画集右页的底色；滤嘴正中间绕一圈站着 Jill 屋里的小物件，里头那罐 Karmotrine 就是爆珠；从滤嘴结束的地方起，白网点越来越大，粉慢慢化成白（都是元梁定的）
export const paper = "#fbf9f7", holes = [1.22, 1.32].map((y) => y + 0.72), fine = 1.5; const CELL = 640 / 192, PINK = "#e9cfd8", FOOT = 1.60, FROM = 3.02, FAR = 4.3, AT = 0.72, MID = 103; // 一圈 192 格，fine 1.5：一格正好 5 个像素。厘米：脚踩在哪，网点从哪开始、多长；AT 爆珠朝哪边，MID 它在那一圈的第几格
const HALF = [24, 10, 12, 26, 35, 47, 49, 37, 8, 0, 2, 14, 45, 59, 61, 51, 22, 6, 4, 16, 43, 57, 63, 53, 30, 20, 18, 28, 33, 41, 55, 39, 34, 46, 48, 36, 25, 11, 13, 27, 44, 58, 60, 50, 9, 1, 3, 15, 42, 56, 62, 52, 23, 7, 5, 17, 32, 40, 54, 38, 31, 21, 19, 29]; // 斜着排的网点：先从中间一格长起，越长越大，最后连成片
export function cigTip({ g, f, cw, ch, tip, art, cfg }) {
  const u = CELL, N = Math.ceil(ch / u), T = Math.round((FROM * 272) / u), y1 = Math.round((FOOT * 272) / u) * u, im = art[cfg.popped ? "pop" : "row"].img;
  g.fillStyle = PINK; g.fillRect(0, 0, cw, ch); f.fillStyle = "#009800"; f.fillRect(0, 0, cw, tip); f.fillStyle = "#00c000"; f.fillRect(0, tip, cw, ch);
  g.fillStyle = paper; for (let y = T; y < N; y++) { const k = 0.13 + 0.87 * ((y - T) / ((FAR * 272) / u)); if (k >= 1) { g.fillRect(0, y * u, cw, ch - y * u); break; } for (let x = 0; x < 192; x++) if (k * 64 > HALF[(y & 7) * 8 + (x & 7)] + 0.5) g.fillRect(x * u, y * u, u + 0.02, u + 0.02); } // 一上来就有点大小，抽的人一眼分得清哪是滤嘴
  g.fillStyle = "rgba(96,60,80,.045)"; for (let y = tip; y < ch; y += 7) g.fillRect(0, y, cw, 3); // 烟纸自己的纹
  for (const [o, pic] of [[g, im], [f, dye(im, "#006000")]]) for (const d of [-cw, 0, cw]) { o.imageSmoothingEnabled = false; o.drawImage(pic, AT * cw - MID * u + d, y1 - im.height * u, im.width * u, im.height * u); }
}
export function cigBand() {} export function cigName() {}
export const capsule = { u: AT, y: FOOT * 272 - 38 * CELL, w: 20 * CELL, h: 38 * CELL, at: 1.37, pop: true }; // 真的爆珠在滤嘴正中间，离嘴 13.5 毫米上下。pop：捏破以后整张换成 cig-p，那罐变成蓝仙子（capsule.js）
