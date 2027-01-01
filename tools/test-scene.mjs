// node tools/test-scene.mjs。以 15 Hz 跑真实场景和手势。只检查状态、时间和提交次数，不测像素或硬件帧率。
import assert from "node:assert/strict";
import { mock } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { setImmediate } from "node:timers/promises";
import { build } from "esbuild";
import { Raycaster, Vector3 } from "three";
import { SLIM } from "./village/ready/slim.js";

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
    // 源码单独打包时没有发布清单，补齐测试主题各自的独有资源。
    const candidates = ["ds","lucy","village"].map(id => new URL("assets/"+id+"/"+path.split("/").pop(),root));
    return new Response(readFileSync(candidates.find(existsSync) ?? new URL(path,root)));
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
    b.onResolve({ filter: /^three\/addons\// }, ({ path }) => ({ path: fileURLToPath(import.meta.resolve(path)) })); // 酒杯解压要用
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
let app = await mount(kit);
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
  app.renderer.domElement.dispatchEvent(e);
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

// 在同一个场景里换成 Lucy，走实际序列化网格和触控路径。
click(kit.backB);
await until(() => app.mode === "pack" && !app.acting);
await until(() => !queue.size);
await frame(220); await until(() => !queue.size);
const changing = app.change("lucy");
await until(() => !app.acting);
await changing;
assert.equal(app.theme,"lucy");
kit.lighterB.onclick();
await until(() => app.mode === "lighter" && !app.acting);
const z = app.zip;
const point = o => o.getWorldPosition(o.position.clone());
const axle = () => z.group.worldToLocal(point(z.rub[1]));
const original = axle();
const swipe = (o,dx,dy = 0,cancel = false) => {
  const p = point(o).project(app.cam), x = (p.x+1)*201, y = (1-p.y)*357;
  pointer("pointerdown",x,y);
  if (dx || dy) pointer("pointermove",x+dx,y+dy);
  pointer(cancel ? "pointercancel" : "pointerup",x+dx,y+dy);
};
const settle = async () => { for (let i=0;i<26;i++) await frame(); }, pass = async (ms) => { for (let t=0;t<ms;t+=interval) await frame(); };
const open = async () => {
  if (!z.open) swipe(z.group,0);
  await until(() => z.canStrike);
  await settle();
  assert(z.rub[1].parent.visible && app.set.U.uCap.value.w > 1.3);
};
const shut = async () => {
  click(kit.goB);
  await until(() => !z.open && !cg.flameGo && z.gap < .01);
  await settle();
  assert(!z.rub[1].parent.visible && app.set.U.uCap.value.w === 0);
};
await settle();
await open();
// 以机身底面中心为基准。不能只测火焰跟随模型，喷头本身也必须在滚轮那一端。
const onBody = v => z.group.worldToLocal(v).add(new Vector3(0,z.size.h/2,0));
const outlet = onBody(z.wick(new Vector3())), drum = onBody(point(z.rub[0]));
const steel = onBody(point(z.rub[1])), strike = onBody(z.spark(new Vector3()));
assert(Math.hypot(steel.x-drum.x,steel.z-drum.z)<1e-6,"黑轮与侧滚筒必须同轴");
assert(outlet.x > z.size.w*.33 && outlet.x < drum.x && drum.x-outlet.x < .25,
  "出火口应在右端竖滚筒旁，远离铰链");
assert(outlet.y > z.size.split && outlet.y < steel.y && outlet.z < -.18 && steel.z > 0,
  "喷头应从后侧底座伸出，低于前侧黑轮轴心");
assert(strike.distanceTo(outlet) < .65 && strike.distanceTo(steel) < .27 && strike.x < steel.x,
  "火石接触点应在齿轮左侧，火星只跨过相邻的喷头");
// 从机顶向下投射真实网格。喷口中心应碰到银盖，两条焰芯的起点下方是孔腔。
const surface = (x,depth) => {
  const above = z.group.localToWorld(new Vector3(x,z.size.h,depth));
  const dir = new Vector3(0,-1,0).transformDirection(z.group.matrixWorld);
  const hit = new Raycaster(above,dir).intersectObjects(z.parts,false)[0];
  return onBody(hit.point).y;
};
const port = z.flame.material.uniforms.uHalfGap.value;
assert(Math.abs(surface(outlet.x,outlet.z)-outlet.y) < .001,"喷头台面与火焰原点必须齐平");
for (const sign of [-1,1]) {
  const depth = outlet.y-surface(outlet.x+sign*port,outlet.z);
  assert(depth > .01 && depth < .04,"双焰应分别从圆座上的两个凹孔起焰");
}
assert(surface(-.61,0) > 6.55,"原火口处应是完整的金属滑盖");
const pose = app.view.yaw;
swipe(z.wheel,32);
await settle();
assert(!cg.flameGo && app.view.yaw===pose, "反向搓轮不可打火或转动机身");
swipe(z.wheel,-9);
await settle();
assert(!cg.flameGo,"不足行程不可打火");
swipe(z.wheel,-32,0,true);
await settle();
assert(!cg.flameGo,"系统取消本次手势后不能延迟出火");
swipe(z.wheel,-32);
await until(() => cg.flame > .92);
assert.equal(app.view.yaw,pose);
assert(z.wheel.rotation.z < -1.12 && z.rub[1].rotation.y === z.wheel.rotation.z,
  "手搓时黑轮应与滚筒同步转动");
assert(z.flame.visible && z.flame.quaternion.angleTo(z.group.quaternion)<1e-6);
assert(axle().distanceTo(original)<1e-6,"黑轮的轴心必须固定");
// 火舌的两股气流都应留在采样盒内。稳态的点烟目标在不同摆动相位仍能碰到热区。
const {uT,uOn,uProfile} = z.flame.material.uniforms;
const aim = z.aim(point(z.group)), initialAim = aim.clone();
uOn.value = 1;
z.flame.geometry.computeBoundingBox();
for (let i=0; i<600; i++) {
  uT.value = i/15;
  z.heat(uT.value,1);
  const p = uProfile.value;
  assert(Math.max(p.x,p.y) < z.flame.geometry.boundingBox.max.y);
  assert(z.touches(aim,.374),"满焰接触区随气流漂出烟头");
}
assert(aim.equals(initialAim),"接触检查不能改写烟头坐标");
const oldAim = z.group.localToWorld(new Vector3(-.61,6.634+1.67-z.size.h/2,0));
assert(!z.touches(oldAim,.374),"原机顶的热区必须清除");
uOn.value = .12;
assert(!z.touches(aim,.374),"刚出火，尚不能点烟");
for (const yaw of [1.2,-2.8,pose]) {
  app.view.yaw = app.goal.yaw = yaw;
  await frame();
  assert(point(z.flame).distanceTo(z.wick(point(z.group)))<1e-6,"转动打火机时火根不可滞后一帧");
  assert(z.flame.quaternion.angleTo(z.group.quaternion)<1e-6);
}
await shut();
await open();
// 轻点侧轮再立即合盖，已经排队的点火不能穿盖延迟执行。
swipe(z.wheel,0);
swipe(z.group,0);
await settle();
assert(!cg.flameGo && !cg.flame && !z.open);
await open();
swipe(z.wheel,0);
await until(() => cg.flameGo);
assert(axle().distanceTo(original)<1e-6,"轻点打火也不可挪动黑轮");
await shut();
await open();
app.view.yaw = app.goal.yaw = -Math.PI;
app.draw();
const w = z.wheel.rotation.z;
swipe(z.wheel,0);
await settle();
assert(!cg.flameGo && z.wheel.rotation.z===w,"背面不可隔着机壳打火");
if (z.open) { swipe(z.group,0); await settle(); }
click(kit.goB);
await until(() => z.wheel.rotation.z !== w);
assert(z.canStrike,"按钮打火要等盖子到位");
visibility(true); await frame(60000); visibility(false); await settle();
assert(!z.open && !cg.flameGo && !cg.flame);
click(kit.backB);
await until(() => app.mode === "pack" && !app.acting);
app.setStage(3);
app.next();
await until(() => app.held && !app.acting);
const unlit = app.held, touches = z.touches;
z.touches = () => false;
click(kit.goB);
await until(() => cg.flameGo);
await until(() => !app.acting);
assert(app.mode==="pack" && app.held===unlit && unlit.visible && !unlit.gone);
assert(!cg.flameGo && !z.open && !z.group.visible && !live.S.lit && !saved.packs.lucy.gone);
z.touches = touches;
click(kit.goB);
await until(() => cg.flameGo);
assert(!live.S.lit && !saved.packs.lucy.gone);
const waiting = onBody(live.end(new Vector3())).sub(outlet);
assert(waiting.x > .8 && waiting.z > .9 && waiting.y > 2.5,"烟头应在前端喷嘴右上方等火");
await until(() => live.S.lit);
const tip = z.flame.worldToLocal(live.end(z.group.position.clone()));
assert(Math.abs(tip.z)<.1 && Math.abs(tip.x)<.2 && tip.y>1.4 && tip.y<1.95,"端面须真实碰到火焰");
assert(z.touches(live.end(tip),.374));
await until(() => cg.lit);
assert(!z.open && !cg.flameGo && !cg.flame && !z.group.visible);
assert(!z.touches(z.aim(new Vector3()),.374),"合盖后热区必须立即失效");
assert.deepEqual(saved.packs.lucy.goneSlots,[0]);
assert.deepEqual(saved.packs.ds.goneSlots,[0]);

// 在另一台启用「减少动态效果」的模拟设备上，以 20 Hz 检查退场时序。
// 原场景保持暂停，两台设备不共用按钮、存档或待执行的动画。
visibility(true);
document.hidden = false;
const reducedKit = {
  ...kit, calm: true, host: new Element(), backB: new Element(), goB: new Element(),
  lighterB: new Element(), setB: new Element(), packB: new Element(),
  load: () => ({theme:"lucy",packs:{lucy:{stage:3}}}),
};
app = await mount(reducedKit);
const loaded = app.rest();
await until(() => app.ready);
await loaded;
await until(() => !queue.size);
app.setStage(3);
app.next();
await until(() => app.held && !app.acting);
click(reducedKit.goB);
for (let i=0;i<50 && !app.cg.lit;i++) await frame(50);
assert(app.cg.lit && !app.acting && !app.zip.group.visible,
  "缩短点烟动画后，恢复操作前打火机要完全退场");
assert(!app.zip.open && !app.cg.flameGo && !app.cg.flame);
assert.deepEqual(saved.packs.lucy.goneSlots,[0]);
// 八尺夫人的扁盒：纸、烟、灭在酒里、换一包，一路走完。盒子只建一次，纸不会自己没了。
visibility(true);
document.hidden = false;
const boxKit = {
  ...kit, host: new Element(), backB: new Element(), goB: new Element(),
  lighterB: new Element(), setB: new Element(), packB: new Element(),
  load: () => ({theme:"village",packs:{village:{stage:0}}}),
};
app = await mount(boxKit);
const boxLoaded = app.rest(); // 酒杯的网格要解压，多给几轮真时间
for (let i=0; !app.ready && i<20000; i++) { if (i%20===0) await frame(); await setImmediate(); }
await boxLoaded; assert(app.ready,"扁盒没有准备好"); assert(app.stage===0 && app.crate.film.root.visible,"没拆的盒子一进来就套着膜");
const idle = () => until(() => !app.acting), step = async () => { app.next(); await idle(); };
const box = app.crate, shell = box.base.geometry, { CR:thick } = app.way, { SEAM:seam, TIP:mouth } = SLIM;
assert.equal(seam.toFixed(2),(mouth-seam).toFixed(2),"黑烟纸和黑滤嘴必须一样长");
assert.equal(thick,.30,"细烟直径 6 毫米");
{ const gap = +readFileSync(new URL("src/coffret.js",root),"utf8").match(/SLIM\.SEAM - ([\d.]+)\) \/ SLIM\.CL;/)[1], split = (seam-gap)/SLIM.CL, uv = app.way.body.attributes.uv, heights = [...new Set(Array.from({length:uv.count},(_,i) => uv.getY(i)))].sort((a,b) => a-b), paper = heights.filter(y => y<split), rest = heights.filter(y => y>=split);
  assert(split-paper.at(-1)>2e-5 && rest[0]-split>2e-5,"分界线落在两圈点当中"); assert.equal(rest[0].toFixed(5),(seam/SLIM.CL).toFixed(5),"滤嘴从分界线那一圈起就不跟着烟纸转，不然银环会花成一团"); }
await step(); await step(); await frame(1500); await settle();
const pages = () => box.pages;
assert.deepEqual(pages(),{strip:"in",note:"in",crest:"in"});
assert(box.sheets.every(o => o.visible),"一开盖三张纸就在里面");
assert(box.crest.position.y > box.note.position.y,"银徽页盖在说明书上面");
const heights = o => { const p = o.geometry.attributes.position, v = new Vector3(); let low = Infinity, high = -Infinity; for (let i=0;i<p.count;i++) { v.fromBufferAttribute(p,i); if (Math.abs(v.x)>5.3) continue; v.applyQuaternion(o.quaternion).add(o.position); low = Math.min(low,v.y); high = Math.max(high,v.y); } return [low,high]; };
assert(heights(box.strip)[1] < heights(box.note)[0],"说明书整张盖在挡纸上面，挡纸不能穿到它上头");
await step(); assert(app.held===box.crest);
assert(heights(box.strip)[1] < heights(box.note)[0],"银徽页拿走以后，说明书还是盖着挡纸");
click(boxKit.backB); await idle();
assert.deepEqual(pages(),{strip:"in",note:"in",crest:"in"},"放回盒里");
const poke = async (x,y) => { pointer("pointerdown",x,y); await frame(60); pointer("pointerup",x,y); await frame(400); await idle(); };
await step(); assert(boxKit.goB.disabled,"玩纸的时候右下角没有键");
await poke(201,357); assert(app.held===box.crest,"点在纸上不会放下");
await poke(12,690);
assert.deepEqual(pages(),{strip:"in",note:"in",crest:"desk"},"点一下桌面就放下");
await step(); assert(app.held===box.note);
await poke(390,690);
assert(box.note.position.y>box.crest.position.y,"说明书盖着银徽页");
assert.equal(box.pile,box.note,"先拿到上面的说明书");
assert.deepEqual(pages(),{strip:"in",note:"desk",crest:"desk"});
await step(); const slim = app.held;
assert(slim && !slim.paper);
click(boxKit.backB); await idle();
assert(!slim.gone && slim.position.distanceTo(slim.home)<1e-6,"烟放回原位");
await step(); click(boxKit.goB);
await until(() => app.cg.lit && !app.acting);
assert.deepEqual(saved.packs.village.goneSlots,[0]);
await frame(4000);
// 抽一口：按住以后银嘴先送到嘴边才开始吸，松手慢慢放回去
{ const { cg, live, way } = app, off = (to) => live.group.position.distanceTo(to.p);
  app.cg.hold = true; app.wake(); await pass(350); assert(cg.p>.05 && cg.p<.8 && cg.breath===0,"手还在路上，没吸");
  await pass(1400); assert(cg.p>.95 && cg.breath>.1,"到嘴边才吸"); assert(off(way.DRAWING)<.2,"抽的时候不蹭着桌子");
  app.cg.hold = false; app.wake(); await pass(400); assert(cg.p>.3,"不会一下弹回去"); await pass(5000); assert(off(way.RESTING)<.15,"放回原来拿着的地方，不蹭着桌子");
  const from = now; click(boxKit.goB); await until(() => !app.acting); assert(now-from>2500 && now-from<5000,"弹灰不赶："+Math.round(now-from)); await pass(60); assert(off(way.RESTING)<.2,"弹完回到原来拿着的地方，不跳一下"); }
const before = now; click(boxKit.backB);
// 爪子把带火的一截切下来，飞进酒里；剩下的平放到桌上再退场
{ let claws; app.scene.traverse(o => { if (o.name==="claws") claws = o; }); const { live, cg } = app, near = [new Vector3(), new Vector3()];
  await until(() => claws.visible); await until(() => live.rodM.cut.value>0); assert(!cg.lit && live.S.burnt===0,"火跟着切下来的那截走，手里只剩齐齐的切口"); assert(now-before<1400);
  await until(() => app.away<1); assert(!claws.visible,"退场前爪子已经收走"); near.forEach((v,i) => v.set(0,i ? 6 : -6,0).applyQuaternion(live.group.quaternion)); assert(Math.abs(near[0].y-near[1].y)<.05,"剩下的烟平放在桌上"); }
await until(() => app.mode==="pack" && !app.acting); assert.equal(app.live.rodM.cut.value,-1,"下一支是完整的");
assert(now-before > 3500 && now-before < 6000,"灭烟不赶也不拖，用了 "+Math.round(now-before)+" 毫秒");
assert(app.crate===box && box.base.geometry===shell,"抽完回来不能重建盒子");
assert.deepEqual(pages(),{strip:"in",note:"desk",crest:"desk"});
assert(box.sheets.every(o => o.visible));
// 重新打开也一样：说明书在上。说明书在外面，银徽页就不会还在盒里
{ box.reset({strip:"in",note:"desk",crest:"desk"}); assert(box.note.position.y>box.crest.position.y); assert.equal(box.pile,box.note);
  box.reset({strip:"in",note:"desk",crest:"in"}); assert.deepEqual(pages(),{strip:"in",note:"desk",crest:"desk"});
  app.pull(box.pile); await idle(); assert(app.held===box.note); click(boxKit.backB); await idle(); assert.deepEqual(pages(),{strip:"in",note:"in",crest:"desk"});
  app.pull(box.pile); await idle(); assert(app.held===box.crest); click(boxKit.backB); await idle(); assert.deepEqual(pages(),{strip:"in",note:"in",crest:"in"}); assert(box.crest.position.y>box.note.position.y,"银徽页盖回最上面");
// 自动演示：从盒子现在的样子往下拆。封着就先撕膜再转圈，撕掉的膜不会回来；开着盖直接拿卡片；抽走过的挡纸不会再变出来。别的都照原样收好
{ const twice = async () => { const [x,y] = [12,90]; pointer("pointerdown",x,y); pointer("pointerup",x,y); await frame(100); pointer("pointerdown",x,y); pointer("pointerup",x,y); await frame(); }, { crest, note:leaf, film } = box, seen = [], add = x => { if (!seen.includes(x)) seen.push(x); };
  const play = async () => { seen.length = 0; const yaw = app.view.yaw, sealed = film.root.visible, tucked = pages().strip==="in"; for (let t=now; app.playing; ) { assert(now-t<60000,"演示没有停"); await frame(); if (!sealed) assert(!film.root.visible,"撕掉的膜又套回去了"); if (sealed && app.stage===1) add("撕膜"); if (Math.abs(app.view.yaw-yaw)>3) add("转圈"); if (app.held) add(app.held.name||"烟"); if (tucked && pages().strip==="out") add("抽走挡纸"); } await idle(); await settle(); };
  const before = pages(), was = {strip:"in",note:"in",crest:"in"}, same = (list,p,k) => { assert.deepEqual(seen,list); assert(!app.held); assert.deepEqual(pages(),p); if (k) assert.equal(JSON.stringify(saved),k,"演示不改存档"); assert(!film.root.visible); assert(!boxKit.lighterB.disabled,"演完键就回来"); };
  box.reset(was); let kept = JSON.stringify(saved); await twice(); assert(app.playing); assert(boxKit.backB.disabled && boxKit.goB.disabled && boxKit.lighterB.disabled,"演示的时候画面上没有键"); await play(); same([crest.name,leaf.name,"抽走挡纸","烟"],was,kept); assert(box.hinge>.99,"原来开着盖，演完还开着");
  app.flip(false); await frame(1500); await settle(); kept = JSON.stringify(saved); for (let n=0;n<2;n++) { await twice(); await play(); same(["转圈",crest.name,leaf.name,"抽走挡纸","烟"],was,kept); assert(box.hinge<.01,"原来合着，演完还合着"); }
  app.flip(true); await frame(1500); await settle();
  await twice(); await until(() => app.held===crest); pointer("pointerdown",201,357); pointer("pointerup",201,357); await frame(); assert(!app.playing,"碰一下就停"); await frame(1200); assert(app.held===crest,"停下来以后手里拿着的还在手里"); assert(!boxKit.backB.disabled); click(boxKit.backB); await idle(); assert.deepEqual(pages(),was);
  await twice(); await until(() => app.acting); pointer("pointerdown",201,357); pointer("pointerup",201,357); await frame(); assert(!app.playing); await idle(); assert(app.held===crest,"正在拿的那一下先走完"); click(boxKit.backB); await idle();
  const desk = {strip:"out",note:"desk",crest:"desk"}; box.reset(desk); app.flip(true); kept = JSON.stringify(saved); await twice(); await play(); same([leaf.name,crest.name,"烟"],desk,kept); assert(leaf.position.y>crest.position.y,"桌上那叠先看上面的说明书，演完还是它在上面");
  box.reset({}); app.setStage(0); await settle(); await twice(); await play(); same(["撕膜","转圈",crest.name,leaf.name,"抽走挡纸","烟"],{strip:"in",note:"in",crest:"in"}); assert.equal(app.stage,1,"膜真的撕掉了"); assert.equal(saved.packs.village.stage,1); assert(box.hinge<.01);
  app.setStage(3); box.reset(before); app.flip(true); await frame(1500); await settle(); }
  box.reset({strip:"in",note:"desk",crest:"desk"}); app.wake(); await frame(60); }
// 挡纸：点一下就抽走，不拿在手里。没抽走之前不能从它底下拿烟
for (const c of app.cigs) if (!box.under(c)) { c.gone = true; c.visible = false; }
const pressed = app.cigs.filter(c => !c.gone); assert.equal(pressed.length,8,"挡纸压着两层各四支");
await step(); assert(!app.held,"挡纸不拿在手里"); assert.equal(pages().strip,"out"); assert(!box.strip.visible,"抽走就没了");
await step(); assert(pressed.includes(app.held),"挡纸走了才抽得到底下的烟");
click(boxKit.backB); await idle(); assert.equal(pages().strip,"out","放回烟，挡纸也不会自己回来");
for (const c of app.cigs) { c.gone = true; c.visible = false; }
await step(); assert.equal(app.stage,0,"新的一包是封着的");
await step(); await step(); await frame(1500); await settle();
assert(app.crate===box && box.base.geometry===shell,"换一包不能重建盒子");
assert(app.cigs.every(c => !c.gone),"新的一包是满的");
assert.deepEqual(pages(),{strip:"in",note:"in",crest:"in"},"新的一包里三张纸都在");
assert(box.sheets.every(o => o.visible && o.parent),"两张纸一开盖就看得见");
mock.reset();
console.log("场景回归通过，15 Hz 点烟", lighting, "ms");
