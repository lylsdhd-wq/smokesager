// 资源都存在手机里。第一次打开缺多少下多少（main.js 走读条），下完才进；以后直接从手机拿，更新时只下变了的。
const BOX = "smokesager", FILES = typeof __FILES__ === "undefined" ? {} : __FILES__; // 打包时填进来：名字 → [指纹, 字节数]。网址带指纹，内容变了网址就变
let now = ""; export const use = (id) => (now = id); // 现在是哪个主题，scene.js 一开始就会填
export const url = (n) => n + (FILES[n] ? "?v=" + FILES[n][0] : ""), own = (f, id = now) => { const n = "assets/" + id + "/" + f; return url(FILES[n] ? n : "assets/" + f); }, asset = (n) => own(n + ".webp"); // 主题文件夹里有就用主题的，没有就用共用的
const abs = (u) => new URL(u, location.href).href, wait = (ms) => new Promise((r) => setTimeout(r, ms)), jobs = new Map(), kept = new Set(), me = import.meta.url;
const box = globalThis.caches ? caches.open(BOX).catch(() => null) : Promise.resolve(null);
// 还缺哪些：共用的 + 这个主题自己的
export async function missing(id) { const c = await box, have = new Set(c ? (await c.keys()).map((r) => r.url) : []); return Object.keys(FILES).filter((n) => (!/^assets\/[^/]+\//.test(n) || n.startsWith("assets/" + id + "/")) && !have.has(abs(url(n)))); }
async function down(u, tick) {
  for (let i = 0; ; i++) {
    let got = 0, idle; const stop = new AbortController(), alive = () => { clearTimeout(idle); idle = setTimeout(() => stop.abort(), 15000); }; // 15 秒没动静就断开重来
    try {
      alive(); const r = await fetch(u, { signal: stop.signal }), type = r.headers.get("content-type") || ""; if (!r.ok || type.includes("text/html")) throw Error(u + " " + r.status);
      const parts = []; if (r.body) for (const rd = r.body.getReader(); ; ) { const { done, value } = await rd.read(); if (done) break; alive(); parts.push(value); got += value.length; tick(value.length); } else parts.push(await r.arrayBuffer());
      const b = new Blob(parts, { type }), c = await box; if (!b.size) throw Error(u + " 空的"); if (c) await c.put(abs(u), new Response(b, { headers: { "content-type": type } })).then(() => kept.add(u), () => {}); return b; // 存不下也不拦人，这次先从内存里用
    } catch (e) { tick(-got); if (i >= 3) throw e; await wait(500 * 2 ** i); } finally { clearTimeout(idle); }
  }
}
// 一次下 6 个。画面要用的那几张排在前面，边下边就能开始准备
export function pull(names, tick) {
  const all = names.reduce((a, n) => a + FILES[n][1], 0) || 1, queue = []; let got = 0; const add = (b) => { got += b; tick(Math.min(1, got / all)); };
  for (const n of names) { const u = url(n); jobs.set(u, new Promise((ok, no) => queue.push(() => down(u, add).then(ok, no)))); jobs.get(u).catch(() => {}); }
  for (let i = 0; i < 6; i++) (async () => { while (queue.length) await queue.shift()(); })();
  return Promise.all(jobs.values()).then(() => { for (const u of kept) jobs.delete(u); });
}
export async function grab(u) { const job = jobs.get(u); if (job) return job; const hit = await (await box)?.match(abs(u)); if (hit) return hit.blob(); return down(u, () => {}); }
// 网页和程序本身也存好，旧版本的删掉。只有服务器上的网页跟正在跑的是同一版才存，不然断网时会凑不齐
export async function settle() {
  const c = await box; if (!c) return; const r = await fetch("./", { cache: "no-cache" }); if (!r.ok || !(await r.clone().text()).includes(new URL(me).search.slice(1))) return;
  if (!(await c.match(me))) await c.add(me); await c.put(abs("./"), r); const keep = new Set([me, ...Object.keys(FILES).map((n) => abs(url(n)))]); for (const q of await c.keys()) if (q.url !== abs("./") && !keep.has(q.url)) await c.delete(q); navigator.storage?.persist?.().catch(() => {});
}
