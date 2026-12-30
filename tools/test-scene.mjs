// node tools/test-scene.mjs。以 15 Hz 跑真实场景和手势。只检查状态、时间和提交次数，不测像素或硬件帧率。
import assert from "node:assert/strict";
import { mock } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { setImmediate } from "node:timers/promises";
import { build } from "esbuild";

const root = new URL("../", import.meta.url);
const noop = () => {};
class Element extends EventTarget {
  clientWidth = 402;
  clientHeight = 714;
  classList = { add: noop, remove: noop, toggle: noop, contains: () => false };
  content = {};
  append() {}
  setAttribute() {}
  querySelector() { return null; }
  setPointerCapture() {}
  getBoundingClientRect() { return { left: 0, top: 0, bottom: 714, width: 402, height: 714 }; }
  getContext() {
    // 印刷层需要空白像素缓冲。绘制指令无需光栅化。
    const data = (width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) });
    const gradient = () => ({ addColorStop: noop });
    return new Proxy({
      createImageData: data, getImageData: (x, y, w, h) => data(w, h),
      createLinearGradient: gradient, createRadialGradient: gradient, measureText: () => ({ width: 8 }),
    }, { get: (ctx, k) => ctx[k] ?? noop });
  }
}
class Renderer {
  domElement = new Element();
  extensions = { has: () => true };
  calls = 0;
  presents = 0;
  getContext() { return { getInternalformatParameter: () => [4] }; }
  setRenderTarget(target) { this.target = target; }
  render(scene, camera) {
    scene.updateMatrixWorld(); camera.updateMatrixWorld();
    this.calls++;
    if (this.target === null) this.presents++;
  }
  async compileAsync() {}
  initTexture() {}
  copyTextureToTexture() {}
  setPixelRatio() {}
  setSize() {}
  setClearColor() {}
  clear() {}
}

Object.assign(globalThis, {
  devicePixelRatio: 2, addEventListener: noop, Renderer,
  document: Object.assign(new EventTarget(), {
    documentElement: new Element(), createElement: () => new Element(), fonts: { add: noop },
  }),
  ResizeObserver: class { observe() {} },
  FontFace: class { async load() { return this; } },
  Image: class { naturalWidth = 32; naturalHeight = 32; async decode() {} },
  createImageBitmap: async () => ({ width: 32, height: 32, close: noop }),
  async fetch(path) {
    // 源码单独打包时没有发布清单，按默认主题查找本地素材。
    const ds = new URL("assets/ds/" + path.split("/").pop(), root);
    return new Response(readFileSync(existsSync(ds) ? ds : new URL(path, root)));
  },
});

// 只替换 Three.js 的 GPU 入口。网格、矩阵、射线拾取和场景逻辑来自正式代码。
const { outputFiles } = await build({
  stdin: {
    resolveDir: fileURLToPath(new URL("src/", root)),
    contents: 'export { mount } from "./scene.js"; export { MAX } from "./cig.js";',
  },
  write: false, bundle: true, format: "esm", external: ["file:*"],
  plugins: [{ name: "headless", setup(b) {
    b.onResolve({ filter: /^(three|worker:.*)$/ }, ({ path }) => ({ path, namespace: "stub" }));
    b.onLoad({ filter: /.*/, namespace: "stub" }, ({ path }) => ({
      contents: path === "three" ? `
        export * from "${import.meta.resolve("three")}";
        export const WebGLRenderer = globalThis.Renderer;
        export class PMREMGenerator {
          fromEquirectangular(texture) { return { texture, dispose() {} }; }
          dispose() {}
        }` : 'export default "";',
    }));
  } }],
});
const source = outputFiles[0].text + "\n//# sourceURL=scene-bundle.js";
const { mount, MAX } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));

let now = 0, id = 0, beats = 0, saved;
const queue = new Map(), interval = 1000 / 15;
globalThis.requestAnimationFrame = fn => { queue.set(++id, fn); return id; };
globalThis.cancelAnimationFrame = id => queue.delete(id);
mock.method(performance, "now", () => now);
mock.timers.enable({ apis: ["setTimeout"] });
const kit = {
  host: new Element(), bar: new Element(), top: new Element(), packB: new Element(),
  lighterB: new Element(), setB: new Element(), goB: new Element(), backB: new Element(),
  load: () => ({ theme: "ds", packs: { ds: { stage: 2 } } }),
  save: value => { saved = structuredClone(value); }, beat: () => beats++,
};
kit.top.getBoundingClientRect = () => ({ bottom: 60 });
kit.bar.getBoundingClientRect = () => ({ top: 642 });
const app = await mount(kit);
const { renderer, cg, live } = app;
async function frame(ms = interval) {
  now += ms; mock.timers.tick(ms);
  if (app.ready) assert(queue.size <= 1, "同一刷新重复排帧");
  for (const [key, run] of [...queue]) if (queue.delete(key)) run(now);
  await setImmediate();
}
async function until(done) {
  const start = now;
  while (!done()) {
    assert(now - start < 15000, "场景未到达预期状态 " + done);
    await frame();
  }
  return Math.round(now - start);
}
function pointer(type, x = 201, y = 357) {
  const e = Object.assign(new Event(type), { isPrimary: true, button: 0, pointerType: "touch", pointerId: 1, clientX: x, clientY: y });
  Object.defineProperty(e, "timeStamp", { value: now });
  renderer.domElement.dispatchEvent(e);
}
const tap = () => { pointer("pointerdown"); pointer("pointerup"); };
const click = button => button.dispatchEvent(new Event("click"));
function visibility(hidden) {
  document.hidden = hidden;
  document.dispatchEvent(new Event("visibilitychange"));
  if (hidden) assert.equal(queue.size, 0);
}
const rest = app.rest();
await until(() => app.ready); await rest;
await until(() => !queue.size);

// 双击不应触发首击的撕纸。展示结束后单击才撕纸，抽出和放回均不消耗。
const yaw = app.view.yaw, beforeTap = renderer.calls;
tap(); await frame(100);
assert.equal(renderer.calls, beforeTap, "等第二击时不应重绘 3D，慢设备会因此错过双击");
tap();
await until(() => Math.abs(app.view.yaw - yaw) > 0.3);
await until(() => !queue.size);
assert.equal(app.stage, 2);
tap(); await until(() => app.stage === 3);
app.next(); await until(() => app.held);
assert.equal(saved.packs.ds.gone, 0);
click(kit.backB); await until(() => !app.acting);
assert(!app.held);
assert.equal(saved.packs.ds.gone, 0);
app.next(); await until(() => app.held);
click(kit.goB);
assert.equal(saved.packs.ds.gone, 0);
const lighting = await until(() => cg.lit);
assert(lighting >= 4600 && lighting < 4750);
assert.deepEqual(saved.packs.ds.goneSlots, [0]);

// 先让点火带来的一口吐完。长按跨入满气后，同一段时间不能再扣第二遍。
await until(() => !cg.breath);
pointer("pointerdown", 5, 5);
mock.timers.tick(169);
assert(!cg.hold);
mock.timers.tick(1);
assert(cg.hold);
assert.equal(await until(() => cg.breath === 1), 3600);
pointer("pointerup", 5, 5);
await frame(500);
assert(Math.abs(cg.out - 2.75) < 1e-7);
const burnt = live.S.burnt;
visibility(true);
await frame(300000);
visibility(false);
await frame();
assert(live.S.burnt - burnt < 0.003 && cg.out > 2.7);

// 在吐气时自然燃尽，帧内启动掐灭。最后一次 WebKit 合成只能重发画面，不再推进场景。
live.S.burnt = MAX;
await frame();
assert(app.acting && !cg.out && !cg.wait && !cg.breath);
await until(() => app.mode === "pack");
assert.equal(app.haze.p.length, 0);
let last;
const stop = now;
while (queue.size) {
  assert(now - stop < 10000, "回到烟盒后场景未休眠");
  last = [renderer.calls, renderer.presents, beats];
  await frame();
}
assert(last, "缺少最终合成帧");
assert.deepEqual([renderer.calls, renderer.presents, beats], [last[0] + 1, last[1] + 1, last[2]]);
await frame(200); await frame();
assert.equal(queue.size, 0);
assert.equal(app.runs.size, 0);
assert.equal(app.set.U.uRes.value.x, 804);
// 独立打火机划轮后、火焰出现前切后台。恢复时不能自动复燃。
kit.lighterB.onclick();
await until(() => app.mode === "lighter" && !app.acting);
const wheel = app.zip.wheel.rotation.z;
click(kit.goB);
await until(() => app.zip.wheel.rotation.z !== wheel);
assert(app.zip.open && !cg.flameGo);
visibility(true);
await frame(60000);
visibility(false);
await until(() => !queue.size);
assert(!app.zip.open && !cg.flameGo && !cg.flame);

mock.reset();
console.log("场景回归通过，15 Hz 点烟", lighting, "ms");
