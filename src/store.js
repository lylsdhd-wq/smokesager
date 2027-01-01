// 资源名 → [指纹, 解压后的字节数]。Cache Storage 存不下时，这次打开仍可从内存取。
const BOX = "smokesager", FILES = typeof __FILES__ === "undefined" ? {} : __FILES__;
let now = "", preparing;
export const use = (id) => (now = id);
// 换款的一批请求同步开始，各自带走网址和中断信号，随后的异步处理不再依赖当前主题。
export function staging(id, signal, start) {
  const previous = now, parent = preparing;
  now = id; preparing = signal;
  try { return start(); }
  finally { now = previous; preparing = parent; }
}
export const url = (n) => n + (FILES[n] ? "?v=" + FILES[n][0] : "");
export const own = (f, id = now) => { const n = "assets/" + id + "/" + f; return url(FILES[n] ? n : "assets/" + f); };
export const asset = (n) => own(n + ".webp");
const abs = (u) => new URL(u, location.href).href, jobs = new Map(), memory = new Map(), stale = new Set(), me = import.meta.url;
const box = (async () => { try { return await globalThis.caches?.open(BOX); } catch { return null; } })();

// assets/ 也放着女王的原图。主题有同名文件就只下那一份。
// 货架原图已随应用打包，字体可回退。独立预热的拟音不阻塞进场。
const optional = /^(?:assets\/(?:foley\.wav|(?:shelf|shade|pack-[^/]+)\.webp)|.*\.woff2)$/;
const queenOnly = /^assets\/(arch|bg|crown-c|crown-d|sign|queen|queen-fx)\.webp$/;
function needed(n, id) {
  if (optional.test(n) || /^assets\/ds\/ash-[cdh]\.webp$/.test(n)) return false;
  if (!n.startsWith("assets/")) return true;
  if (n.indexOf("/", 7) !== -1) return n.startsWith("assets/" + id + "/");
  if (id === "village") return /^assets\/(?:board-d|film-d|foil-d)\.webp$/.test(n);
  return (id === "queen" || !queenOnly.test(n)) && !FILES["assets/" + id + "/" + n.slice(7)];
}
export async function missing(id) {
  const c = await box, have = new Set(c ? (await c.keys().catch(() => [])).map((r) => r.url) : []);
  return Object.keys(FILES).filter((n) => needed(n, id) && !memory.has(url(n)) && !have.has(abs(url(n))));
}
export async function invalidate(u) {
  memory.delete(u); stale.add(u);
  const c = await box;
  if (c) await c.delete(abs(u)).catch(() => {});
}

// 对缓存和新下载做同样的检查，避免把截断的流或同长度的坏图留到下次打开。
const mime = (r) => r.headers.get("content-type") || "";
async function valid(u, data, type) {
  const spec = u === me ? [new URL(me).searchParams.get("v")] : FILES[u.split("?")[0]];
  if (!data.byteLength || /text\/html/i.test(type)) return false;
  if (u === me && !/^(application|text)\/(x-)?(java|ecma)script\b/i.test(type)) return false;
  if (u === url("app.css") && !/^text\/css\b/i.test(type)) return false;
  if (!spec) return true;
  if (spec[1] != null && data.byteLength !== spec[1]) return false;
  if (!globalThis.crypto?.subtle) return true;
  const digest = await crypto.subtle.digest("SHA-1", data);
  return new DataView(digest).getUint32(0) === parseInt(spec[0], 16);
}
function delay(ms, signal) {
  return new Promise((ok) => {
    const done = () => { clearTimeout(id); signal.removeEventListener("abort", done); ok(); };
    const id = setTimeout(done, ms);
    signal.addEventListener("abort", done);
  });
}
const cancelled = () => new DOMException("已取消下载", "AbortError");
async function read(u, signal, progress) {
  if (memory.has(u)) return memory.get(u);
  const c = await box, hit = !stale.has(u) && c && await c.match(abs(u)).catch(() => null);
  if (hit) {
    // 离线的 WebKit 有时连本地 blob: 也会拦。直接从响应读字节，校验和解码共用这份数据。
    const data = await hit.arrayBuffer().catch(() => null);
    if (data && await valid(u, data, mime(hit))) return data;
    if (!data && globalThis.navigator?.onLine === false) throw Error(u + " 缓存暂时无法读取");
    await invalidate(u);
  }
  for (let i = 0; ; i++) {
    if (signal.aborted) throw cancelled();
    let got = 0, idle, bad = false;
    const stop = new AbortController(), abort = () => stop.abort();
    const alive = () => { clearTimeout(idle); idle = setTimeout(abort, 15000); };
    signal.addEventListener("abort", abort);
    try {
      alive();
      const r = await fetch(u, { signal: stop.signal, cache: i || stale.has(u) ? "reload" : "default" });
      if (!r.ok) throw Error(u + " " + r.status);
      let data;
      if (r.body) {
        const rd = r.body.getReader(), parts = [];
        for (;;) {
          const { done, value } = await rd.read();
          if (done) break;
          alive(); parts.push(value); got += value.byteLength; progress(got);
        }
        const joined = new Uint8Array(got);
        let offset = 0;
        for (const part of parts) { joined.set(part, offset); offset += part.byteLength; }
        data = joined.buffer;
      } else data = await r.arrayBuffer();
      clearTimeout(idle);
      const type = mime(r);
      if (!await valid(u, data, type)) { bad = true; throw Error(u + " 文件校验失败"); }
      if (signal.aborted) throw cancelled();
      stale.delete(u);
      if (c) {
        try { await c.put(abs(u), new Response(data, { headers: { "content-type": type } })); return data; } catch {}
      }
      memory.set(u, data);
      return data;
    } catch (e) {
      if (signal.aborted) throw cancelled();
      if (i >= (bad ? 1 : 3) || globalThis.navigator?.onLine === false) throw e;
      progress(0);
    } finally {
      clearTimeout(idle);
      signal.removeEventListener("abort", abort);
    }
    await delay(500 * 2 ** i, signal);
  }
}

// 只共享正在取的文件。取消某一批时，别把别的场景还在等的同一份也断了。
export function grab(u, tick = () => {}, signal) {
  if (signal?.aborted) return Promise.reject(cancelled());
  let job = jobs.get(u);
  if (!job) {
    job = { controller: new AbortController(), watchers: new Set(), got: 0 };
    jobs.set(u, job);
    job.promise = read(u, job.controller.signal, (n) => {
      job.got = n;
      for (const f of job.watchers) f(n);
    }).finally(() => { if (jobs.get(u) === job) jobs.delete(u); });
  }
  return new Promise((ok, no) => {
    const update = (n) => tick(n);
    const leave = () => { job.watchers.delete(update); signal?.removeEventListener("abort", cancel); };
    const cancel = () => {
      leave();
      if (!job.watchers.size && jobs.get(u) === job) { jobs.delete(u); job.controller.abort(); }
      no(cancelled());
    };
    signal?.addEventListener("abort", cancel);
    job.watchers.add(update);
    job.promise.then((b) => { leave(); ok(b); }, (e) => { leave(); no(e); });
    if (job.got) update(job.got);
  });
}

// 同时下六个。读条只反映本批进度，是否完成以实际取到并校验通过的文件为准。
export async function pull(names, tick = () => {}, signal) {
  const queue = [...new Set(names)], total = queue.reduce((a, n) => a + FILES[n][1], 0);
  let got = 0, finished = false;
  const worker = async () => {
    while (queue.length) {
      const n = queue.shift();
      let prev = 0;
      const update = (size) => {
        if (finished || signal?.aborted) return;
        got += size - prev; prev = size;
        tick(Math.min(0.99, got / total));
      };
      const data = await grab(url(n), update, signal);
      update(data.byteLength);
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.min(6, queue.length) }, worker));
    if (signal?.aborted) throw cancelled();
    tick(1);
  } finally { queue.length = 0; finished = true; }
}

// 字节数对得上但解码失败时，丢掉这一项，绕过浏览器的旧副本重取一次。
export async function decoded(u, decode, signal = preparing) {
  for (let i = 0; ; i++) {
    const data = await grab(u, undefined, signal);
    if (signal?.aborted) throw cancelled();
    try { return await decode(data); }
    catch (e) {
      if (signal?.aborted) throw cancelled();
      if (globalThis.navigator?.onLine === false) throw e; // 没有网络时保留校验过的原件
      await invalidate(u);
      if (i) throw e;
    }
  }
}

// 服务器上的网页跟正在跑的是同一版才存，防止离线时程序和资源不配套。
export async function settle() {
  const c = await box; if (!c) return;
  const r = await fetch("./", { cache: "no-cache" });
  if (!r.ok || !(await r.clone().text()).includes(new URL(me).search.slice(1))) return;
  // HTML 最后写入。脚本不在资源清单里，单独按页面上的指纹校验，避免离线保存错误页。
  const hit = await c.match(me);
  if (!hit || !await valid(me, await hit.arrayBuffer(), mime(hit))) {
    if (hit) await c.delete(me);
    const script = await fetch(me, { cache: hit ? "reload" : "default" });
    if (!script.ok || !await valid(me, await script.clone().arrayBuffer(), mime(script))) return;
    await c.put(me, script);
  }
  if (FILES["app.css"]) {
    await grab(url("app.css"));
    if (!await c.match(abs(url("app.css")))) return; // 仅有内存副本不能离线启动
  }
  await c.put(abs("./"), r);
  const keep = new Set([me, abs("./"), ...Object.keys(FILES).map((n) => abs(url(n)))]);
  for (const q of await c.keys()) if (!keep.has(q.url)) await c.delete(q);
  navigator.storage?.persist?.().catch(() => {});
}
