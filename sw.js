// 存和删由网页管。带指纹的文件优先用本地副本，主动重取时直连服务器。
const BOX = "smokesager";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
async function saved(u) { try { return await (await caches.open(BOX)).match(u); } catch { return null; } }
async function page(req) {
  const u = new URL("./", self.registration.scope).href;
  try {
    const r = await fetch(req, { signal: AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined });
    return r.status < 500 ? r : (await saved(u)) || r;
  } catch (err) {
    const hit = await saved(u); if (hit) return hit;
    throw err;
  }
}
// 脚本、样式在应用启动前就要用。坏缓存不能让入口本身永远无法启动。
async function versioned(req, u) {
  const hit = await saved(u.href);
  if (!hit) return fetch(req);
  const mime = u.pathname.endsWith("/app.js") ? /^(application|text)\/(x-)?(java|ecma)script\b/i
    : u.pathname.endsWith("/app.css") ? /^text\/css\b/i : null;
  if (!mime) return hit;
  try {
    if (hit.ok && mime.test(hit.headers.get("content-type"))) {
      const digest = await crypto.subtle.digest("SHA-1", await hit.clone().arrayBuffer());
      if (new DataView(digest).getUint32(0) === parseInt(u.searchParams.get("v"), 16)) return hit;
    }
  } catch {}
  return fetch(req, { cache: "reload" });
}
self.addEventListener("fetch", (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET" || u.origin !== location.origin) return;
  if (req.mode === "navigate") e.respondWith(page(req));
  else if (u.searchParams.has("v") && req.cache !== "reload") e.respondWith(versioned(req, u));
});
