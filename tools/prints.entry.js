// 把默认款的印张、烟支、盒内、塑封褶皱画出来（tools/prints.mjs 用无头 Chrome 跑它，再交给 prints.py 压成 webp）
import { Sheet, cigTexture, paintInside } from "../src/print.js";
import { loadArt } from "../src/art.js";
import { THEMES } from "../src/themes.js";
import { filmPlates } from "./film.js";
import { PANEL, SHEET_W, SHEET_H } from "../src/geo.js";
window.bake = async (id, over = {}) => {
  const th = THEMES[id], { LOOK, FIXED } = th;
  for (const [n, f] of [["Gothic", "gothic"], ["Title", "title"], ["Num", "num"], ["Code", "code"]]) { const ff = new FontFace(n, `url(/fonts/${f}.woff2)`, { weight: "100 900" }); document.fonts.add(ff); await ff.load(); } if (th.titleFile) { const ff = new FontFace(th.titleFile[0], `url(/assets/${id}/${th.titleFile[1]})`); document.fonts.add(ff); await ff.load(); }
  const cfg = { ...LOOK, ...FIXED, ...over, code: "", lot: "", best: "" }, art = await loadArt(th, (n) => "/assets/" + (id === "queen" ? "" : id + "/") + n + ".webp"), S = new Sheet(160); S.draw(cfg, th, art); const cig = cigTexture(cfg, th, art), ins = paintInside(th.inside, th.insideW, th.card, th.insideS, th.lining && ((c, f) => th.lining(c, f, art))), film = filmPlates(PANEL, SHEET_W, SHEET_H), out = {};
  for (const [k, c] of Object.entries({ sheet: S.color, foil: S.foil, relief: S.relief, cig: cig.color, cigf: cig.foil, ...(th.capsule?.pop ? { cigp: cigTexture({ ...cfg, popped: true }, th, art).color } : {}), inside: ins[0], insidef: ins[1], film })) out[k] = c.toDataURL("image/png");
  return out;
};
