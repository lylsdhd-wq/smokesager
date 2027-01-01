// 货架上那一盒：在应用里正对着拍一张没膜的正面，裁到盒边，转成横的，直接存成 assets/pack-village.webp。用法同 tools/shoot
import { open, adv, calm, done, pack } from "../shoot/lib.mjs";
import { writeFileSync } from "node:fs";
const p = await open({ w: 460, h: 860, dpr: 3, save: pack("village", 1) });
await p.evaluate(() => { document.querySelector("#ui").style.opacity = 0; }); await calm(p, 300);
await p.evaluate(() => { for (const v of [sager.view, sager.goal]) Object.assign(v, { yaw: 0, pitch: .02, zoom: 1 }); });
await adv(p, 1200);
const box = await p.evaluate(() => {
  let o; sager.scene.traverse(k => { if (k.name === "village-base") o = k; });
  const r = document.querySelector("canvas.on").getBoundingClientRect(), at = (x, z) => { const v = o.position.clone().set(x, 1.6, z).applyMatrix4(o.matrixWorld).project(sager.cam); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
  const q = [at(6.2, -3.3), at(-6.2, 3.3), at(6.2, 3.3), at(-6.2, -3.3)], X = q.map(a => a[0]), Y = q.map(a => a[1]);
  return { x: Math.min(...X), y: Math.min(...Y), width: Math.max(...X) - Math.min(...X), height: Math.max(...Y) - Math.min(...Y) };
});
const shot = (await p.screenshot({ clip: box })).toString("base64");
// 转成横的，四边各收一点，不带进背景
const webp = await p.evaluate(async b => {
  const im = new Image(); im.src = "data:image/png;base64," + b; await im.decode();
  const c = document.createElement("canvas"); c.width = 900; c.height = 479;
  const g = c.getContext("2d"), m = 5, w = im.width - 2 * m, h = im.height - 2 * m;
  g.imageSmoothingQuality = "high"; g.translate(900, 0); g.rotate(Math.PI / 2);
  g.drawImage(im, m, m, w, h, 0, 0, 479, 900);
  return c.toDataURL("image/webp", .9).split(",")[1];
}, shot);
writeFileSync(new URL("../../assets/pack-village.webp", import.meta.url), Buffer.from(webp, "base64"));
await done();
