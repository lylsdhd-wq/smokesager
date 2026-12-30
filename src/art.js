// 一个主题印刷要用的原图，读成画布。返回 名字 → { img, box（真正有东西的那一块，0–1）}
import { makeCanvas, setLogo } from "./print.js";
import { decoded, own } from "./store.js";
import { webp } from "./webp.js";
const picture = (u) => decoded(u, async (data) => {
  const im = await webp(data);
  const c = makeCanvas(im.naturalWidth, im.naturalHeight);
  c.getContext("2d").drawImage(im, 0, 0);
  return c;
});
function opaque(c) {
  const w = 100, h = Math.round((100 * c.height) / c.width), q = makeCanvas(w, h), g = q.getContext("2d", { willReadFrequently: true }); g.drawImage(c, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 24) { const x = ((i - 3) / 4) % w, y = ((i - 3) / 4 / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
}
// 工具出印张和应用换色共用。默认款只需盒底两张小图，不常驻整套原画。
export function originals(th, at = (n) => own(n + ".webp", th.id)) {
  const images = new Map();
  const get = (n) => {
    if (!images.has(n)) images.set(n, picture(at(n)).then((img) => ({ img, box: opaque(img) })).catch((e) => {
      images.delete(n); throw e;
    }));
    return images.get(n);
  };
  return {
    async load(full) {
      const names = full ? th.sources : th.bottom ? ["logo", "foot"] : ["logo"];
      return Object.fromEntries(await Promise.all(names.map(async (n) => [n, await get(n)])));
    },
    release() {
      for (const p of images.values()) p.then(({ img }) => { img.width = img.height = 0; }, () => {});
      images.clear();
    },
  };
}
export async function loadArt(th, at) {
  const art = await originals(th, at).load(true);
  setLogo(art.logo.img);
  return art;
}
