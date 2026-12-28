// 印在烟盒和打火机上的那张图：只有冰雪女王。正面的位置是照她那张实体卡量出来的（银框顶端跟皇冠齐平，人整个站在开盖线下面）。
import { W, H } from "./geo.js";
import { makeCanvas, setLogo } from "./print.js";

const LAYERS = [
  { id: "bg", kind: "bg", fx: "none", src: "bg" },
  { id: "arch", kind: "frame", fx: "silver", src: "arch", at: { k: 0.00465, x: 2.75, y: 5.59 } },
  { id: "art", kind: "art", fx: "auto", src: "queen", plateSrc: "queen-fx", at: { k: 0.0033, x: 2.96, y: 5.945 } },
  { id: "sign", kind: "sign", fx: "silver", src: "sign" },
];
const picture = async (src) => { const im = new Image(); im.src = await src; await im.decode(); const c = makeCanvas(im.naturalWidth, im.naturalHeight); c.getContext("2d").drawImage(im, 0, 0); if (im.src.startsWith("blob:")) URL.revokeObjectURL(im.src); return c; };
function opaque(c) { // 图里真正有东西的那一块（0–1）
  const w = 100, h = Math.round((100 * c.height) / c.width), q = makeCanvas(w, h), g = q.getContext("2d", { willReadFrequently: true }); g.drawImage(c, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 24) { const x = ((i - 3) / 4) % w, y = ((i - 3) / 4 / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
}
export async function loadArt(at) { // at：名字 → 网址，可以是异步的
  setLogo(await picture(at("logo")));
  return Promise.all(LAYERS.map(async (l) => { const [img, plate] = await Promise.all([picture(at(l.src)), l.plateSrc ? picture(at(l.plateSrc)) : null]); return { ...l, img, plate, box: opaque(img), kx: 1, on: true }; }));
}
// 正面：背景、银框、人物；背面：背景和烫银签名
export function faces(art, cfg) {
  const cover = (l) => ({ ...l, k: Math.max(H / l.img.height, W / l.img.width), x: W / 2, y: H / 2 }), by = (k) => art.find((l) => l.kind === k);
  const s = by("sign"), w = s.img.width, h = s.img.height, [x0, y0, x1, y1] = s.box, m = cfg.warnB ? [4.3, 2.7, 2.05] : [4.8, 4, 4], k = Math.min(m[0] / ((x1 - x0) * w), m[1] / ((y1 - y0) * h));
  return { front: [cover(by("bg")), { ...by("frame"), ...by("frame").at }, { ...by("art"), ...by("art").at }], back: [cover(by("bg")), { ...s, k, x: W / 2 - ((x0 + x1) / 2 - 0.5) * w * k, y: m[2] - ((y0 + y1) / 2 - 0.5) * h * k }] };
}
