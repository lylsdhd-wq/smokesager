// 开机那一下的模糊图。node shoot/poster.mjs <主题>，接着 python3 shoot/poster.py <主题>
import { open, adv, done, still, pack } from "./lib.mjs"; const id = process.argv[2] || "ds", p = await open({ w: 390, h: 844, dpr: 2, save: pack(id, 0) }); await still(p); await adv(p, 300); await p.screenshot({ path: `/tmp/poster-${id}.png` }); await done();
