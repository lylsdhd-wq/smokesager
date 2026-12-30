// node --test tools/test-store.mjs，使用临时的 Cache Storage 和 fetch，绝不访问线上。
import test from "node:test";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";

const realFetch = globalThis.fetch, timers = globalThis.setTimeout;
const root = new URL("../", import.meta.url);
const fingerprint = (b) => [createHash("sha1").update(b).digest("hex").slice(0, 8), b.length];
const bytes = Buffer.from("smokesager");
const file = "assets/cave.webp", other = "assets/board-d.webp", list = { [file]: fingerprint(bytes), [other]: fingerprint(bytes) };
let version = 0;
async function fixture(t, fetch, spec = list, storage = true) {
  const saved = new Map(), cache = {
    async keys() { return Array.from(saved.keys(), (url) => ({ url })); },
    async match(url) { return saved.get(url)?.clone(); },
    async put(url, response) { saved.set(url, response); },
    async delete(url) { saved.delete(url); },
  };
  Object.assign(globalThis, {
    __FILES__: spec, location: { href: "https://test.invalid/smokesager/" },
    fetch, caches: storage ? { open: async () => cache } : undefined,
    setTimeout: (fn, ms) => timers(fn, ms < 15000 ? 0 : ms),
  });
  t.after(() => {
    Object.assign(globalThis, { fetch: realFetch, setTimeout: timers });
    for (const k of ["__FILES__", "location", "caches"]) delete globalThis[k];
  });
  const store = await import("../src/store.js?test=" + ++version);
  return { ...store, cache, saved };
}
test("默认只等本款和共用文件，延后女王的 19 项，声音独立预热", async (t) => {
  const spec = {};
  for (const folder of ["assets", "fonts"]) {
    for (const name of readdirSync(new URL(folder, root), { recursive: true })) {
      if (!/\.(webp|woff2|bin|wav)$/.test(name)) continue;
      const n = folder + "/" + name;
      spec[n] = fingerprint(readFileSync(new URL(n, root)));
    }
  }
  spec["app.css"] = fingerprint(readFileSync(new URL("app.css", root)));
  const { missing, cache, url } = await fixture(t, null, spec);
  const first = await missing("ds");
  assert.ok(first.includes("assets/ds/void.webp"));
  assert.ok(first.includes("assets/ds/bt.bin"));
  assert.ok(!first.some((n) => /(?:shelf|shade|pack-queen)\.webp|\.woff2/.test(n)));
  assert.ok(!first.includes("assets/foley.wav"));
  assert.ok(!first.some((n) => n.startsWith("assets/ds/ash-")));
  assert.ok(first.reduce((sum, n) => sum + spec[n][1], 0) < 2900000);
  for (const n of first) await cache.put(new URL(url(n), location.href).href, new Response());
  assert.deepEqual(await missing("ds"), []);
  const queen = await missing("queen");
  assert.equal(queen.length, 19);
  assert.ok(queen.includes("assets/cave.webp"));
  assert.ok(queen.includes("assets/queen-fx.webp"));
  for (const id of ["snake", "kirby", "ryu"]) assert.ok((await missing(id)).every((n) => n.startsWith("assets/" + id + "/")));
});
test("连续 503 后，下一批一次通过，出错项能重试", async (t) => {
  let count = 0;
  const { pull, missing } = await fixture(t, async (u) => {
    if (u.startsWith(file) && ++count <= 4) return new Response("", { status: 503 });
    return new Response(bytes);
  });
  await assert.rejects(pull([file]), /503/);
  assert.equal(count, 4);
  await pull([other]);
  assert.deepEqual(await missing("ds"), [file]);
  await pull([file]);
  assert.equal(count, 5);
  assert.deepEqual(await missing("ds"), []);
});
test("截短、同大小损坏、伪装成资源的 HTML 都不能落盘", async (t) => {
  let response;
  const { pull, saved } = await fixture(t, async () => response());
  for (response of [() => new Response(bytes.subarray(1)), () => new Response(Buffer.alloc(bytes.length)), () => new Response(bytes, { headers: { "content-type": "text/html" } })]) {
    await assert.rejects(pull([file]), /校验/);
    assert.equal(saved.size, 0);
  }
});
test("缓存里等长的坏图和解码器拒绝的文件均按 URL 单独重取", async (t) => {
  const calls = [];
  const { pull, cache, grab, decoded, url } = await fixture(t, async (u, opts) => {
    calls.push([u, opts.cache]); return new Response(bytes);
  });
  const u = url(file);
  await cache.put(new URL(u, location.href).href, new Response(Buffer.alloc(bytes.length)));
  assert.equal(Buffer.from(await grab(u)).toString(), bytes.toString());
  let count = 0;
  assert.equal(await decoded(u, (b) => { if (!count++) throw Error("bad image"); return Buffer.from(b).toString(); }), bytes.toString());
  await pull([file, file]);
  assert.deepEqual(calls, [[u, "reload"], [u, "reload"]]);
});
test("无响应流、存储不可用时也能结束并复用，清除后可重下", async (t) => {
  let count = 0;
  const { pull, grab, invalidate, url, missing } = await fixture(t, async () => {
    count++; return { ok: true, body: null, headers: new Headers(), arrayBuffer: async () => bytes };
  }, list, false);
  const progress = [];
  await pull([file, other], (v) => progress.push(v));
  assert.equal(progress.at(-1), 1);
  assert.ok(progress.every((v) => v >= 0 && v <= 1));
  await grab(url(file));
  assert.deepEqual(await missing("ds"), []);
  assert.equal(count, 2);
  await invalidate(url(file));
  await grab(url(file));
  assert.equal(count, 3);
});
test("两个批次共享请求，取消一方不影响另一方，单独请求可以中断", async (t) => {
  const calls = [], aborted = [];
  const { pull, missing } = await fixture(t, (u, { signal }) => new Promise((ok, no) => {
    calls.push(u);
    signal.addEventListener("abort", () => { aborted.push(u); no(signal.reason); });
    timers(() => ok(new Response(bytes)), 15);
  }));
  const a = new AbortController(), b = new AbortController();
  const one = pull([file], undefined, a.signal), two = pull([file]), three = pull([other], undefined, b.signal);
  await new Promise((ok) => timers(ok, 1));
  a.abort(); b.abort();
  await Promise.all([assert.rejects(one, { name: "AbortError" }), two, assert.rejects(three, { name: "AbortError" })]);
  assert.equal(calls.length, 2);
  assert.equal(aborted.length, 1);
  assert.deepEqual(await missing("ds"), [other]);
  await pull([other]);
  assert.deepEqual(await missing("ds"), []);
});
test("换款准备阶段继承中断信号，坏图重取可立即取消，不污染当前主题与后续重试", async (t) => {
  const snake = "assets/snake/cave.webp", calls = [], controller = new AbortController();
  let started;
  const wait = new Promise((ok) => { started = ok; });
  const { cache, asset, staging, use, decoded, url } = await fixture(t, (u, { signal, cache }) => {
    calls.push([u, cache]);
    if (calls.length > 1) return new Response(bytes);
    return new Promise((ok, no) => {
      signal.addEventListener("abort", () => no(signal.reason)); started();
    });
  }, { ...list, [snake]: fingerprint(bytes) });
  use("queen");
  const u = url(snake);
  await cache.put(new URL(u, location.href).href, new Response(Buffer.alloc(bytes.length)));
  const load = (signal) => staging("snake", signal, () => decoded(asset("cave"), (b) => Buffer.from(b).toString()));
  const pending = load(controller.signal);
  assert.equal(asset("cave"), url(file));
  await wait; controller.abort();
  await assert.rejects(pending, { name: "AbortError" });
  assert.equal(await load(), bytes.toString());
  assert.deepEqual(calls, [[u, "reload"], [u, "reload"]]);
});

test("只有脚本和样式都能离线读取才保存新版首页，损坏的入口缓存不会挡住回源", async (t) => {
  const entry = "app.js?v=" + fingerprint(bytes)[0], style = "app.css?v=" + fingerprint(bytes)[0];
  const html = '<script type="module" src="' + entry + '"></script>';
  const response = (type, text = bytes) => new Response(text, { headers: { "content-type": type } });
  let bad = true, calls = 0;
  const { cache, saved } = await fixture(t, async (item) => {
    const path = item.url || item;
    if (path === "./") return response("text/html", html);
    calls++;
    if (path.endsWith(style)) return response("text/css");
    return bad ? response("text/html", "<!doctype html>error") : response("text/javascript");
  }, { "app.css": fingerprint(bytes) });
  const store = await import("../src/store.js?" + entry.split("?")[1]);
  const page = location.href, script = new URL(entry, page).href, css = new URL(style, page).href;
  await store.settle();
  assert.equal(saved.has(page), false);
  bad = false;
  await store.settle();
  assert.equal(await (await cache.match(page)).text(), html);

  const self = { addEventListener(name, fn) { this[name] = fn; }, registration: { scope: page } };
  runInNewContext(readFileSync(new URL("sw.js", root), "utf8"), {
    self, caches, location: new URL(page), URL, fetch, crypto, AbortSignal,
  });
  const request = async (u) => {
    let result;
    self.fetch({ request: new Request(u), respondWith(p) { result = p; } });
    assert.equal(await (await result).text(), bytes.toString());
  };
  calls = 0;
  await cache.put(script, response("text/javascript"));
  await request(script); await request(css);
  assert.equal(calls, 0);
  await cache.put(script, response("text/html", "<!doctype html>"));
  await request(script);
  await cache.put(script, response("text/javascript", Buffer.alloc(bytes.length)));
  await cache.put(css, response("text/css", Buffer.alloc(bytes.length)));
  await request(script); await request(css);
  assert.equal(calls, 3);
});

test("离线货架随应用携带木纹、阴影和每款烟盒的完整 WebP，每张只打包一份", () => {
  const bundle = readFileSync(new URL("app.js", root), "utf8");
  const ids = readdirSync(new URL("src/themes/", root)).filter((n) => n.endsWith(".js")).map((n) => n.slice(0, -3));
  assert.ok(ids.includes("queen"));
  for (const name of ["shelf", "shade", ...ids.map((id) => "pack-" + id)]) {
    const data = "data:image/webp;base64," + readFileSync(new URL("assets/" + name + ".webp", root)).toString("base64");
    const first = bundle.indexOf(data);
    assert.ok(first !== -1, name + " 未打包或画质改变");
    assert.equal(bundle.indexOf(data, first + data.length), -1, name + " 重复打包");
  }
});

test("WebKit 离线拦截 blob: 时仍可用原始字节解码，短暂失败保留有效缓存", async (t) => {
  const { webp, webpURL } = await import("../src/webp.js");
  const data = readFileSync(new URL("assets/pack-queen.webp", root));
  const { cache, decoded, url, saved } = await fixture(t, () => assert.fail("不应发起网络请求"), { [file]: fingerprint(data) });
  const u = url(file), key = new URL(u, location.href).href;
  await cache.put(key, new Response(data, { headers: { "content-type": "image/webp" } }));
  const overrides = (target, prop, value) => {
    const descriptor = Object.getOwnPropertyDescriptor(target, prop);
    Object.defineProperty(target, prop, { value, configurable: true });
    t.after(() => descriptor ? Object.defineProperty(target, prop, descriptor) : delete target[prop]);
  };
  const expected = "data:image/webp;base64," + data.toString("base64");
  const visited = [];
  overrides(globalThis, "navigator", { onLine: false });
  overrides(globalThis, "Image", class {
    async decode() {
      visited.push(this.src);
      if (this.src.startsWith("blob:")) throw new Error("无法访问 blob:");
      assert.equal(this.src, expected);
    }
  });
  await assert.rejects(decoded(u, () => { throw new Error("暂时无法解码"); }), /暂时/);
  assert.ok(saved.has(key));
  assert.equal((await decoded(u, webp)).src, expected);
  assert.deepEqual(visited, [expected]);
  // Safari 16 没有 Uint8Array.toBase64。即使在线时拦截了 blob:，回退也应保留完整原图。
  overrides(Uint8Array.prototype, "toBase64", undefined);
  assert.equal(webpURL(data), expected);
  navigator.onLine = true;
  assert.equal((await decoded(u, webp)).src, expected);
  assert.ok(visited[1].startsWith("blob:"));
  assert.equal(visited[2], expected);
});
