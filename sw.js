// 带指纹的网址（?v=）内容永远不变：存过就直接从手机拿。网页本身先上网拿新的，4 秒没回应或没网才用存的。
const BOX = "smokesager";
self.addEventListener("install", (e) => e.waitUntil((async () => { const c = await caches.open(BOX), r = await fetch("./", { cache: "no-cache" }); if (r.ok) await c.put(new URL("./", self.registration.scope).href, r); await self.skipWaiting(); })()));
self.addEventListener("activate", (e) => e.waitUntil(tidy().catch(() => {}).then(() => self.clients.claim())));
// 旧版本留下来的删掉
async function tidy() { const r = await fetch("files.json", { cache: "no-store" }); if (!r.ok) return; const c = await caches.open(BOX), keep = new Set(Object.keys((await r.clone().json()).files).map((u) => new URL(u, self.registration.scope).href)); await c.put(new URL("files.json", self.registration.scope).href, r); for (const q of await c.keys()) if (q.url.includes("?v=") && !keep.has(q.url)) await c.delete(q); }
async function page(req) { const c = await caches.open(BOX), home = new URL("./", self.registration.scope).href; try { const r = await fetch(req, { signal: AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined }); if (r.ok) { const old = await c.match(home), copy = r.clone(); c.put(home, r.clone()).then(async () => { if (old && (await old.text()) !== (await copy.text())) tidy().catch(() => {}); }); } return r; } catch (err) { const hit = await c.match(home); if (hit) return hit; throw err; } }
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return; if (e.request.mode === "navigate") return e.respondWith(page(e.request));
  if (u.searchParams.has("v")) return e.respondWith(caches.open(BOX).then(async (c) => { const hit = await c.match(e.request.url); if (hit) return hit; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request.url, r.clone()).catch(() => {})); return r; }));
  if (u.pathname.endsWith("files.json")) e.respondWith(fetch(e.request).catch(() => caches.match(e.request.url)));
});
