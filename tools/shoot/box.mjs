// 盒子六张：正面、盒顶、背面、盒底、右侧、塑封着的正面。node shoot/box.mjs <主题> <前缀>
import { open, adv, done, view, still, pack } from "./lib.mjs"; const [, , id = "ds", pre = "/tmp/box"] = process.argv;
const go = async (stage, list) => { const p = await open({ w: 402, h: 714, dpr: 3, save: pack(id, stage) }); await still(p); await adv(p, 400); for (const [n, y, x] of list) { await view(p, y, x, 1); await adv(p, 80); await p.screenshot({ path: `${pre}-${n}.png` }); } await p.close(); };
await go(1, [["front", -0.30, 0.10], ["top", -0.25, 1.05], ["back", Math.PI - 0.30, 0.10], ["bottom", -0.25, -1.0], ["right", -1.25, 0.10]]); await go(0, [["seal", -0.35, 0.12]]); await done();
