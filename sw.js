// 存和删都归网页管（src/store.js），这里只管拿：带指纹的（?v=）手机里有就用手机里的；网页本身先上网拿新的，4 秒没回应或没网才用存的。
const BOX = "smokesager";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
async function page(req) { const saved = async () => (await caches.open(BOX)).match(new URL("./", self.registration.scope).href); try { const r = await fetch(req, { signal: AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined }); return r.status < 500 ? r : (await saved()) || r; } catch (err) { const hit = await saved(); if (hit) return hit; throw err; } }
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate") e.respondWith(page(e.request)); else if (u.searchParams.has("v")) e.respondWith(caches.open(BOX).then((c) => c.match(u.href)).then((hit) => hit || fetch(e.request)));
});
