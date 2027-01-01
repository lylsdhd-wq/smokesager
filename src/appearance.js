// 把一批需要更换的外观准备到独立贴图里。全部成功才交给场景，失败或被后一次选择替代就释放。
import * as THREE from "three";
import { W, D, SHEET_W, SHEET_H, PANEL } from "./geo.js";
import { Sheet, cigTexture, motifTile, paperOf, setLogo, clearDyes } from "./print.js";
import { paperTexture } from "./ends.js";
import { printedTape, sealOf } from "./tape.js";
import { color, fromCanvas, gather, discard } from "./tex.js";
import { loadCoffret } from "./coffret.js";

const same = (a, b, keys) => keys.every((k) => a[k] === b[k]);
const cover = ["base", "warnF", "warnB", "nf", "nb"], side = ["base", "tip", "ring"];
export const plain = (th, cfg) => same(th.LOOK, cfg, cover);
export const original = (th, cfg) => plain(th, cfg) && same(th.LOOK, cfg, side);
export const changes = (a, b) => ({
  sheet: !same(a, b, cover) || !same(a, b, ["code", "lot", "best"]),
  cig: !same(a, b, side), neck: a.base !== b.base, foil: a.liner !== b.liner, tape: a.tape !== b.tape,
});
const strip = (t, a, b) => {
  t.repeat.set(SHEET_W / (2 * (W + D)), -SHEET_H / (b - a));
  t.offset.set(0, (SHEET_H - a) / (b - a)); return t;
};
const tile = (th, n, a, b, k, srgb = true) => {
  const t = fromCanvas(motifTile(th.motif, a, b, k), { srgb, up: false });
  t.repeat.set(n * 1.4, n); return t;
};
export async function prepareLook(renderer, U, th, cfg, book, fonts, parts, reuse) {
  const { sheet, cig, neck, foil, tape } = parts;
  if (th.coffret) { const q = await loadCoffret(U, th, { box: sheet, cig }); return { coffret: q, drop: q.drop }; } // 扁盒的图是定稿现成的，不现印
  const stock = plain(th, cfg), stockSide = same(th.LOOK, cfg, side), stockNeck = cfg.base === th.LOOK.base;
  const full = (sheet && !stock) || (cig && !stockSide) || (neck && th.neck && !stockNeck);
  const [pics, coverMap, sideMap, collar, seal] = await gather([
    sheet || full ? book.load(full) : null,
    sheet && stock && !reuse ? gather([color("sheet-c", { aniso: 8 }), U.planes("sheet-f")]) : null,
    cig && stockSide ? gather([color("cig-c"), U.mask("cig-f")]) : null,
    neck && th.neck && stockNeck ? color("neck", { aniso: 8 }) : null,
    tape && sealOf(th, cfg.tape) ? printedTape(sealOf(th, cfg.tape)) : null,
    sheet || full ? fonts(th) : null,
  ]);
  const q = { drop() { discard([q.sheet, q.cig, q.leaf, q.neck, q.frame, q.foil, q.seal]); } };
  if (tape) q.seal = seal;
  if (neck) q.neck = collar;
  q.sheet = coverMap; q.cig = sideMap;
  setLogo(pics?.logo.img);
  try {
    if (sheet) {
      const s = new Sheet(160, stock ? "bottom" : null);
      try {
        s.draw(cfg, th, pics);
        if (stock) {
          const dest = reuse || q.sheet[0];
          if (!reuse) renderer.initTexture(dest);
          const patch = fromCanvas(s.color);
          renderer.copyTextureToTexture(patch, dest, null, new THREE.Vector2(PANEL.bottom.x * 160, PANEL.bottom.y * 160));
          patch.dispose();
        } else {
          const map = fromCanvas(s.color, { aniso: 8 });
          q.sheet = [map, U.merge(s.foil, s.relief)];
          renderer.initTexture(map);
        }
      } finally { s.close(); }
    }
    if (cig) {
      if (!stockSide) {
        const c = cigTexture(cfg, th, pics);
        try {
          q.cig = [fromCanvas(c.color), U.cigmask(c.foil)];
          renderer.initTexture(q.cig[0]);
        } finally { c.color.width = c.foil.width = 0; }
      }
      q.leaf = fromCanvas(paperTexture(paperOf(cfg, th)), { up: false });
      q.leaf.magFilter = q.leaf.minFilter = THREE.NearestFilter;
    }
    if (neck) {
      q.neck = th.neck ? strip(collar || fromCanvas(th.collar(cfg, pics), { aniso: 8 }), ...th.neck) : tile(th, 11, cfg.base, th.frame, 0.9);
      if (th.neck && !collar) {
        renderer.initTexture(q.neck); q.neck.image.width = q.neck.image.height = 0;
      }
      q.frame = tile(th, 11, "#00c800", th.neck ? "#00c800" : "#0038ff", 1, false);
    }
    if (foil) {
      const gold = cfg.liner === "gold";
      q.foil = tile(th, 9, gold ? "#f0c878" : "#f3f6fa", gold ? "#c99a45" : th.liner || "#b4bfcd", 0.5);
    }
    return q;
  } catch (e) { q.drop(); throw e; }
  finally { clearDyes(); setLogo(null); }
}
