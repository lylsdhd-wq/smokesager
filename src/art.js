// 一个主题印刷要用的原图，读成画布。返回 名字 → { img, box（真正有东西的那一块，0–1）}
import { makeCanvas, setLogo } from "./print.js";
const picture = async (src) => { const im = new Image(); im.src = await src; await im.decode(); const c = makeCanvas(im.naturalWidth, im.naturalHeight); c.getContext("2d").drawImage(im, 0, 0); if (im.src.startsWith("blob:")) URL.revokeObjectURL(im.src); return c; };
function opaque(c) {
  const w = 100, h = Math.round((100 * c.height) / c.width), q = makeCanvas(w, h), g = q.getContext("2d", { willReadFrequently: true }); g.drawImage(c, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 24) { const x = ((i - 3) / 4) % w, y = ((i - 3) / 4 / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
}
export const loadLogo = async (at) => setLogo(await picture(at("logo")));
export const loadFoot = async (th, at) => (th.bottom ? { foot: { img: await picture(at("foot")) } } : null); // 盒底的底图
export async function loadArt(th, at) { // at：名字 → 网址，可以是异步的
  const list = await Promise.all(th.sources.map(async (n) => { const img = await picture(at(n)); return [n, { img, box: opaque(img) }]; })), art = Object.fromEntries(list); setLogo(art.logo.img); return art;
}
