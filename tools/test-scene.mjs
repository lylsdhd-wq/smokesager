// node tools/test-scene.mjs。以 15 Hz 跑真实场景和手势。只检查状态、时间和提交次数，不测像素或硬件帧率。
import assert from "node:assert/strict";
import { mock } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { setImmediate } from "node:timers/promises";
import { build } from "esbuild";
import * as THREE from "three";
import { SLIM, slimSide, slimPlug, slimTray, slimHomes, slimProfile } from "./village/ready/slim.js";

const { Raycaster, Vector3 } = THREE;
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
  nodePaths: [fileURLToPath(new URL("./node_modules", import.meta.url))],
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
let app = await mount(kit);
const { renderer, cg, live } = app;
let checkFrame;
async function frame(ms = interval) {
  now += ms; mock.timers.tick(ms);
  if (app.ready) assert(queue.size <= 1, "同一刷新重复排帧");
  for (const [key, run] of [...queue]) if (queue.delete(key)) run(now);
  await setImmediate();
  checkFrame?.();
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
const settle = async () => { for (let i=0;i<26;i++) await frame(); };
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
// Ronson 通过压杆驱动起火。真实按键和辅助按钮都须等机芯到位。
visibility(true);
// 独立的 document，切回前台时不唤起前两台设备的渲染队列。
globalThis.document=Object.assign(new EventTarget(),{
  documentElement:new Element(),createElement:()=>new Element(),fonts:{add:noop},hidden:false,
});
const deskKit={
  ...kit, host:new Element(), backB:new Element(), goB:new Element(),
  lighterB:new Element(), setB:new Element(), packB:new Element(),
  load:()=>({theme:"village",packs:{village:{stage:0}}}),
};
app=await mount(deskKit);
// 模型的原生解压在帧循环外异步完成，不用模拟时钟给它计时。
await app.rest();
assert(app.ready);
deskKit.lighterB.onclick();
await until(()=>app.mode==="lighter" && !app.acting);
await until(()=>!queue.size);
const crown=app.zip;
assert.equal(crown.press,true);
assert.equal(crown.group.scale.x,.9);
assert.equal(crown.flame.scale.distanceTo(crown.group.scale),0);
assert.equal(crown.size.h,6.2*.9);
assert.deepEqual(crown.foot,[2.91*.9,1.77*.9]);
const base=crown.group.getObjectByName("ronson-crown");
assert(Math.abs(crown.group.position.y+base.position.y*.9-app.set.table.position.y)<1e-6);
const eventLog=[];
for(const name of ["strike","hit"]) {
  const before=crown[name];
  crown[name]=(...a)=>{eventLog.push([name,a[0],crown.gap]); before(...a);};
}
const keyAt=()=>{
  const p=crown.key.localToWorld(new Vector3(1.27,.51,0)).project(app.cam);
  return [(p.x+1)*201,(1-p.y)*357];
};
const overWick=()=>{
  const point=crown.wick(new Vector3()).addScaledVector(new Vector3(0,0,1).transformDirection(crown.group.matrixWorld),.057);
  const dir=new Vector3(0,-1,0).transformDirection(crown.group.matrixWorld);
  return new Raycaster(point.addScaledVector(dir,-3),dir).intersectObjects(crown.parts,false).map(h=>h.object);
};
const seated=overWick().find(o=>o.parent.name==="ronson-snuffer");
assert.ok(seated,"灭火帽应合在棉芯正上方");
const xy=keyAt();
pointer("pointerdown",...xy);
await frame(23);
assert(crown.gap>0 && !app.cg.flameGo);
pointer("pointercancel",...xy);
await until(()=>!queue.size);
assert(!app.cg.flame && !crown.gap && !eventLog.some(([type])=>type==="strike"));
eventLog.length=0;
const rotation=crown.wheel.rotation.z;
pointer("pointerdown",...xy);
await until(()=>crown.gap>.2);
assert(crown.lever.rotation.z<0 && crown.cap.rotation.z>0 && crown.wheel.rotation.z>rotation);
assert(Math.abs(crown.cap.rotation.z+crown.lever.rotation.z*6)<1e-6);
await until(()=>app.cg.flame>.95);
assert.equal(overWick()[0].name,"ronson-cotton","压到底时棉芯上方必须无遮挡");
assert(crown.touches(crown.aim(new Vector3()),SLIM.CR));
assert.equal(crown.flame.material.uniforms.uHalfGap.value,0);
assert.equal(eventLog.filter(([name])=>name==="strike").length,1);
assert(eventLog[0][2]>=.72 && eventLog[1][1]===true);
const forward=crown.wheel.rotation.z;
await settle();
assert.equal(forward,crown.wheel.rotation.z);
pointer("pointerup",...xy);
await until(()=>!queue.size);
assert.equal(crown.wheel.rotation.z,forward,"回程不可反向擦火");
assert(overWick().includes(seated));
assert(!app.cg.flame && !app.cg.flameGo && !crown.open);
assert(!crown.touches(crown.aim(new Vector3()),SLIM.CR));
assert.deepEqual(keyAt(),xy);
click(deskKit.goB);
await until(()=>app.cg.flame>.9);
visibility(true); await frame(60000); visibility(false);
await until(()=>!queue.size);
assert(!app.cg.flameGo && !app.cg.flame && !crown.gap && !crown.open);
click(deskKit.backB);
await until(()=>app.mode==="pack" && !app.acting);
await until(()=>!queue.size);
// 日版扁盒逐层打开。触摸位置用真实的网格投影，哪一层盖在上面就先点到哪一层。
const part=name=>app.scene.getObjectByName("village-"+name);
const cover=part("lid"), page=part("leaf"), insert=part("card"), sleeve=part("wrap");
const touchPart=async(o,q=new Vector3())=>{
  const {x,y}=o.localToWorld(q).project(app.cam);
  for(const type of ["pointerdown","pointerup"])pointer(type,(x+1)*201,(1-y)*357);
  await frame(360);await until(()=>!app.acting && !queue.size);
};
assert.equal(app.stage,0);assert(sleeve.visible);
for(const name of ["wrap-front","wrap-back"]){
  const {index,attributes:{position:p,normal:n}}=part(name).geometry;
  for(const i of new Set(index.array)){
    const {x,y,z}=new Vector3().fromBufferAttribute(p,i);
    const corner=Math.hypot(Math.max(Math.abs(x)-6.061,0),Math.max(Math.abs(z)-3.161,0));
    const gap=Math.hypot(Math.max(corner-.107,0),Math.max(Math.abs(y)-.768,0))-.032;
    assert(Math.abs(gap-.003)<1e-5,"包膜偏离盒面 "+gap);
    assert(Math.abs(new Vector3().fromBufferAttribute(n,i).length()-1)<1e-5);
    if(Math.abs(x)<5.9 && Math.abs(z)<3)assert.equal(Math.abs(n.getY(i)),1);
  }
}
const tapLid=()=>touchPart(cover,new Vector3(0,1.6,0));
await tapLid();
assert(!sleeve.visible && app.stage===1 && !part("deck").visible);
await tapLid();
assert(app.stage===2 && !saved.packs.village.leafOut && page.visible);
assert.equal(page.geometry.parameters.width,12.05);
assert.equal(page.geometry.parameters.depth,5.75);
assert.equal(insert.geometry.parameters.width,10.95);
assert.equal(insert.geometry.parameters.depth,5.06);
// 两张独立的薄塑料页，日英两面都必须克制高光，只有银徽使用金属遮罩。
for(const face of [...page.material.slice(2,4),...insert.material.slice(2,4)]){
  assert(face.isMeshPhysicalMaterial && face.specularIntensity<.7 && face.roughness>=.5);
}
assert(page.material[2].metalnessMap && page.material[2].roughnessMap);
assert.equal(insert.material[2].roughness,insert.material[3].roughness);
const book=page.parent, startSheet=page.position.clone(),startNote=insert.position.clone();
assert.equal(insert.parent,book);
assert(insert.position.y+.015<page.position.y-.009);
assert(insert.position.y-.015>1.09+.234);
assert(Math.abs((SLIM.CL-insert.geometry.parameters.width)/2-.525)<1e-6);
assert.equal(cover.parent.rotation.x,-114*Math.PI/180);
const onDeskBounds=o=>{
  o.geometry.computeBoundingBox();o.updateMatrix();
  return o.geometry.boundingBox.clone().applyMatrix4(o.matrix);
};
// 每一帧把拿起的薄片变换回盒内坐标。检查两面、四个边和弯曲中的中部。
checkFrame=()=>{
  for(const o of [page,insert])if(o.parent!==book){
    book.updateWorldMatrix(true,false);
    o.updateWorldMatrix(true,false);
    const m=book.matrixWorld.clone().invert().multiply(o.matrixWorld);
    const points=o.geometry.attributes.position, p=new Vector3();
    const other=o===page?insert:page;
    const box=other.onDesk?onDeskBounds(other):null;
    for(let i=0;i<points.count;i++){
      p.fromBufferAttribute(points,i).applyMatrix4(m);
      assert(p.y>-.0001,"纸穿过桌面");
      if(Math.abs(p.z)<3.17 && Math.abs(p.x)<6.12)
        assert(p.y>1.09+.234,"纸穿过盒内烟支");
      if(box && p.y<box.max.y)assert(!box.containsPoint(p),"拿起时两张纸相交");
    }
  }
};
const printed=o=>new Vector3(0,1,0).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion())).z;
async function pressSheetButton(button){
  click(button);await until(()=>!app.acting && !queue.size);
}
async function inspectPage(o){
  await touchPart(o);
  assert(o.parent!==book && !app.held && !o.onDesk);
  const hand=o.parent,at=o.position.clone();
  assert(printed(o)>.999);
  // 两张纸都能独立拿在手里。等待、拖动、翻面、点空白均不应将纸扔到桌上。
  await frame(5200);
  assert(o.parent===hand && o.position.equals(at) && !o.onDesk);
  swipe(o,53,22); await until(()=>!queue.size);
  assert(printed(o)<.96 && printed(o)>.1 && o.parent===hand);
  await touchPart(o);
  assert(printed(o)<-.999 && o.parent===hand);
  pointer("pointerdown",2,2);pointer("pointerup",2,2);await frame(360);
  assert(!app.acting && o.parent===hand && !o.onDesk);
  await touchPart(o);
  assert(printed(o)>.999 && o.parent===hand);
}
await inspectPage(page);
assert(insert.position.equals(startNote) && insert.parent===book && app.stage===2);
await pressSheetButton(deskKit.backB);
assert(page.position.equals(startSheet) && page.parent===book && !page.onDesk);
await touchPart(page);
await pressSheetButton(deskKit.goB);
assert(app.stage===2 && saved.packs.village.leafOut && page.onDesk && !insert.onDesk);
const wherePage=page.position.clone();
await tapLid();
assert(!part("deck").visible && page.onDesk && !insert.onDesk);
await tapLid();
assert(part("deck").visible && app.stage===2 && page.onDesk && !insert.onDesk);
assert(wherePage.y<.04 && wherePage.z>6);
app.setStage(2);
await until(()=>!queue.size);
assert(page.position.equals(wherePage) && insert.position.equals(startNote));
await inspectPage(insert);
assert(page.position.equals(wherePage) && page.parent===book && app.stage===2);
await pressSheetButton(deskKit.backB);
assert(insert.position.equals(startNote) && insert.parent===book && !insert.onDesk);
await touchPart(insert);await pressSheetButton(deskKit.goB);
assert.equal(app.stage,3);
const whereNote=insert.position.clone();
assert(insert.onDesk && page.onDesk && whereNote.z>6 && whereNote.y<.08);
assert(onDeskBounds(page).max.z<onDeskBounds(insert).min.z,"桌上两页不能叠在一起");
for(const o of [page,insert]) {
  assert(o.position.y-o.geometry.parameters.height/2<.004);
}
for(const o of [page,insert]){
  await touchPart(o);assert(o.parent!==book && printed(o)>.999);
  await pressSheetButton(deskKit.goB);assert(printed(o)<-.999 && o.parent!==book);
  await pressSheetButton(deskKit.backB);
  assert(page.position.equals(wherePage) && insert.position.equals(whereNote));
}
await tapLid();
assert(!part("deck").visible);
await tapLid();
assert(app.stage===3 && !app.held && page.onDesk && insert.onDesk);
assert(page.position.equals(wherePage) && insert.position.equals(whereNote));
checkFrame=null;
// 关盖再开，两张纸仍分开放在桌上，侧面也能拿到各自露出的部分。
// 与交接原件逐点核对，包括藏进扁银嘴的棉芯、银环三条棱、接缝法线和印字方向。
for(const tag of ["c","f","h"]) {
  const path="slim-"+tag+".webp";
  assert(readFileSync(new URL("assets/village/"+path,root)).equals(
    readFileSync(new URL("tools/village/ready/"+path,root))),"定稿被重新压缩 "+path);
}
function sameGeometry(actual,expected,vertex=0,index=0) {
  for(const [name,attr] of Object.entries(expected.attributes)) {
    const a=actual.attributes[name], offset=vertex*a.itemSize;
    assert.equal(a.itemSize,attr.itemSize);
    assert.deepEqual(a.array.subarray(offset,offset+attr.array.length),attr.array);
  }
  const indices=actual.index.array.subarray(index,index+expected.index.count);
  assert.equal(indices.length,expected.index.count);
  assert(indices.every((n,i)=>n===vertex+expected.index.array[i]));
}
const side=slimSide(THREE), cotton=slimPlug(THREE), grooves=slimTray(THREE);
function checkSlim(geo) {
  sameGeometry(geo,side);
  sameGeometry(geo,cotton,side.attributes.position.count,side.index.count);
}
const deck=()=>app.scene.getObjectByName("village-deck");
const layer=i=>app.scene.getObjectByName("village-tray-"+i);
const stock=deck().children.slice();
assert.equal(stock.length,20);
for(let i=0;i<SLIM.ROWS;i++) {
  sameGeometry(layer(i).geometry,grooves);
  assert.equal(layer(i).visible,i===0);
  assert.equal(layer(i).position.y,1.09-i*SLIM.LAYER);
}
checkSlim(stock[0].geometry);
for(const [i,{layer:row,y,z}] of slimHomes().entries()) {
  const c=stock[i];
  assert(c.geometry===stock[0].geometry && c.row===row && c.visible===(row===0));
  assert(c.position.distanceTo(new Vector3(0,1.09+y,z))<1e-7);
  assert(new Vector3(0,1,0).applyQuaternion(c.quaternion).x>.99999);
  const mark=new Vector3(0,0,-1).applyQuaternion(c.quaternion);
  assert(Math.abs(Math.atan2(mark.z,mark.y)-.62)<1e-6);
}
app.next();
await until(()=>app.held && !app.acting);
checkSlim(app.held.geometry);
assert(new Vector3(0,0,-1).applyQuaternion(app.held.quaternion).z>.98);
const finish=app.held.material[0];
for(const mat of [finish,app.live.rodM])
  assert.equal(mat.defines.SLIM_TIP,(SLIM.TIP/SLIM.CL).toFixed(7));
assert(finish.bumpMap && finish.bumpMap!==finish.metalnessMap);
assert.equal(finish.metalnessMap,finish.roughnessMap);
for(const key of ["map","roughnessMap","metalnessMap","bumpMap","bumpScale"])
  assert.equal(app.live.rodM[key],finish[key]);
click(deskKit.goB);
await until(()=>app.live.S.lit);
assert(crown.touches(app.live.end(new Vector3()),SLIM.CR));
sameGeometry(app.live.rod.geometry,side);
sameGeometry(app.live.group.children.find(o=>o.material===stock[0].material[1]).geometry,cotton);
await until(()=>app.cg.lit);
assert(!crown.open && !crown.group.visible && !app.cg.flameGo && !app.cg.flame);
assert.deepEqual(saved.packs.village.goneSlots,[0]);
// 酒杯的玻璃与银托分件。杯口和液面决定可用空间，不能按旧式浅碟落灰、倒烟。
const cup=app.scene.getObjectByName("village-goblet"), tray=cup.parent;
const {wine,rim,floor}=tray.userData;
assert(tray.visible && floor<wine.level && wine.level<rim && wine.mouth<wine.width);
// 按内壁和弯月面计体积，32.625 ml 留一半。液面从 8.112 cm 降约 9.7 mm。
assert(Math.abs(wine.level - 7.14324) < .001);
assert(Math.abs(wine.width - 2.23829) < .001);
const holder=cup.getObjectByName("village-cup-silver");
assert(holder.getObjectByName("village-cup-socket") && holder.getObjectByName("village-cup-cross"));
assert(cup.getObjectByName("village-cup-inner").parent===cup);
// Blender 模型以 1/2400 厘米量化。可见的口沿、酒面和杯底应与碰撞面等高。
function cupBounds(name) {
  const mesh = cup.getObjectByName("village-" + name);
  mesh.geometry.computeBoundingBox();
  return mesh.geometry.boundingBox;
}
const levelBounds = cupBounds("wine"), glassBounds = cupBounds("cup");
assert(Math.abs(cupBounds("cup-foot").min.y) < 1 / 2400);
assert(Math.abs(glassBounds.max.y - rim) < 1 / 2400);
assert(Math.abs(levelBounds.min.y - wine.level) < 1 / 2400);
// 新液面在内壁向外张开的弧段，弯月面最外沿略高、略宽。按该高度量到内壁的余量。
assert(Math.abs(wine.radius(levelBounds.max.y) - levelBounds.max.x - .0013) < .0005);
assert(Math.abs(wine.radius(wine.level) - wine.width - .0013) < .00001);
assert(levelBounds.max.y < rim && levelBounds.max.y > wine.level); // 近壁处弯月面略高
const center=tray.position.clone();
const cupRod=app.live, g=cupRod.group, wetY=center.y+wine.level;
const probe=new Vector3();
const profile=slimProfile();
function clearLip() {
  const {burnt,ash}=cupRod.S;
  const check=(y,radius)=>{
    cupRod.middle(y,probe).applyQuaternion(g.quaternion).add(g.position).sub(center);
    const r=Math.hypot(probe.x,probe.z);
    assert(Math.hypot(r-wine.mouth,probe.y-rim)>radius-.001,"烟身碰穿杯口 "+probe.toArray());
  };
  for(let y=-SLIM.CL/2+burnt-ash;y<=SLIM.CL/2;y+=.04)check(y,SLIM.CR);
  for(const [x,r] of profile)if(r>SLIM.CR)check(x-SLIM.CL/2,r);
}
const untilClear=condition=>until(()=>{ clearLip(); return condition(); });
clearLip();
Object.assign(cupRod.S,{burnt:2.5,ash:2.4});
click(deskKit.goB);
assert(app.acting);
await untilClear(()=>!app.acting);
const ash=app.set.world.children.filter(o=>o.visible && o.v && o.bed!=null);
assert.equal(ash.length,13);
await until(()=>ash.every(o=>o.down));
for(const b of ash) {
  assert.equal(b.bed,wine.level);
  const {x,y,z}=b.position;
  assert(Math.hypot(x-center.x,z-center.z)+b.scale.x/2<=wine.width+.01);
  assert(Math.abs(y-wetY-b.scale.x/2)<1e-5);
}
async function immersed(auto=false) {
  if(!auto)click(deskKit.backB);
  await untilClear(()=>app.cg.stubbing);
  await untilClear(()=>{
    const h=cupRod.contact(probe).y;
    if(app.cg.lit)assert(h>wetY-1e-6 || Math.hypot(probe.x-center.x,probe.z-center.z)>wine.width);
    else assert(Math.abs(h-wetY)<1e-5,"首次触酒没有熄灭 "+(h-wetY));
    return !app.cg.lit;
  });
  assert(!cupRod.S.lit && !app.cg.stubbing && !app.cg.last && !cupRod.S.heat);
  // 原路提过杯沿再横放。不论提前灭烟还是抽完，都保留同一支的剩余长度。
  const burnt=cupRod.S.burnt, ground=app.set.table.position.y;
  const hAt=x=>cupRod.middle(x-SLIM.CL/2,probe).applyQuaternion(g.quaternion).add(g.position).y;
  const touching=region=>Math.min(...profile.filter(([x])=>region(x)).map(([x,r])=>hAt(x)-r-ground));
  const ring=x=>Math.abs(x-SLIM.RING)<.15, collar=x=>x>=SLIM.TIP;
  let wet=false, lifted=false, onTable=false, place;
  await until(()=>{
    if(app.mode==="smoke")clearLip();
    assert(g.visible && !cupRod.S.crush && !cupRod.S.bend && !cupRod.S.heat && !app.cg.lit);
    assert.equal(cupRod.S.burnt,burnt);
    const h=cupRod.contact(probe).y;
    const away=Math.hypot(probe.x-center.x,probe.z-center.z);
    if(away<wine.width && h<wetY-.02)wet=true;
    if(away<wine.mouth && h>center.y+rim+.2)lifted=true;
    if(away>wine.mouth)assert(lifted,"烟斗横移前未提过杯沿");
    if(h<center.y+rim && away>wine.mouth)assert(away>tray.userData.reach,"下降时穿过杯肚");
    const front=touching(ring), back=touching(collar);
    assert(Math.min(front,back)>-.0001,"金属穿过桌面 "+front+" "+back);
    if(Math.max(front,back)<.0001) {
      assert(wet && lifted);
      onTable=true;
      place??=g.position.clone();
      assert(g.position.distanceTo(place)<.0001,"松手后烟斗不应跟着杯子滑走");
    }
    return !app.acting;
  });
  assert(onTable && app.mode==="pack");
  assert(!tray.visible && g.visible && ash.every(o=>!o.visible));
  await frame();
  assert(g.position.distanceTo(place)<.0001);
  const {uRod,uRodK,uRodR}=app.set.U;
  assert.equal(uRodK.value,1);assert.equal(uRodR.value,SLIM.CR);
  assert(Math.abs(uRod.value[0].distanceTo(uRod.value[1])-(SLIM.CL-burnt+cupRod.S.ash-.071))<1e-5);
  for(const [x,r] of profile)if(x>=burnt)assert(hAt(x)-r-ground>-.0001);
  for(const o of [page,insert])for(let i=0;i<=50;i++) {
    const p=uRod.value[0].clone().lerp(uRod.value[1],i/50);
    const local=o.worldToLocal(app.set.world.localToWorld(p.setY(p.y+ground)));
    const {width,depth}=o.geometry.parameters;
    assert(Math.abs(local.x)>width/2+SLIM.CR || Math.abs(local.z)>depth/2+SLIM.CR,"烟斗与纸重叠 "+local.toArray());
  }
}
// 取景需要随透视旋转，最容易出画的是正侧面的烟斗和对侧盖角。
async function tableView(){
  const reset={...app.view};
  for(const [yaw,pitch] of [[.6,.78],[-1.55,.69],[2.14,.88],[-2.47,.44],[.15,1.32],[.8,-.22],[reset.yaw,reset.pitch]]){
    Object.assign(app.view,{yaw,pitch});Object.assign(app.goal,{yaw,pitch});
    app.wake();await frame();await until(()=>!queue.size);
    const visible=p=>{
      p.project(app.cam);
      assert(Math.abs(p.x)<.99 && Math.abs(p.y)<.87,"烟斗、说明卡或盒盖出画 "+[yaw,pitch,p.x,p.y]);
    };
    for(const v of app.set.U.uRod.value)
      visible(app.set.world.localToWorld(v.clone().setY(v.y+app.set.table.position.y)));
    for(const x of [-1,1])for(const z of [-1,1]) {
      visible(cover.localToWorld(new Vector3(x*6.2,1.6,z*3.3)));
      visible(insert.localToWorld(new Vector3(x*5.475,.015,z*2.53)));
      visible(page.localToWorld(new Vector3(x*6.025,.009,z*2.875)));
    }
  }
}
await immersed();
await tableView();
for(const auto of [false,true]) {
  app.next();await until(()=>app.held && !app.acting);
  click(deskKit.goB);await until(()=>app.cg.lit && !app.acting);
  assert.equal(tray.position.distanceTo(center),0);
  if(auto)Object.assign(cupRod.S,{burnt:SLIM.MAX-.0001,ash:2.43});
  await immersed(auto);
  if(auto){assert.equal(cupRod.S.burnt,4.2);await tableView();}
}
assert.equal(saved.packs.village.goneSlots.length,3);
// 拿起上层最后一支仍可放回。只有点着才换托。换款回来从下层继续。
for(let i=3;i<10;i++) {
  app.next(); await until(()=>app.held && !app.acting);
  assert.equal(app.held,stock[i]);
  assert(layer(0).visible && !layer(1).visible && stock.slice(10).every(c=>!c.visible));
  if(i===9){
    click(deskKit.backB); await until(()=>!app.acting);
    assert(!app.held && layer(0).visible && !layer(1).visible && stock[i].visible);
    assert.equal(saved.packs.village.goneSlots.length,9);
    app.next(); await until(()=>app.held && !app.acting);
    assert.equal(app.held,stock[i]);
  }
  click(deskKit.goB);await until(()=>app.cg.lit && !app.acting);
  await immersed();
}
assert.deepEqual(saved.packs.village.goneSlots,[0,1,2,3,4,5,6,7,8,9]);
assert(!layer(0).visible && layer(1).visible && stock.slice(10).every(c=>c.visible));
await until(()=>!queue.size);
// 让停帧后 160 ms 的清晰帧提交结束，再单独检查新主题分帧上传。
await frame(220); await until(()=>!queue.size);
const normalPack=app.change("ds");
await until(()=>!app.acting); await normalPack;
assert.equal(app.theme,"ds");
assert(!layer(0) && !deck());
assert.equal(app.live.rodM.bumpMap,app.live.rodM.metalnessMap);
assert.equal(app.live.rodM.bumpScale,1.4);
await until(()=>!queue.size);
await app.change("village");
assert.equal(app.theme,"village");
assert(!layer(0).visible && layer(1).visible);
await until(()=>!queue.size);
app.next();await until(()=>app.held && !app.acting);
assert.equal(app.held.row,1);assert.equal(app.held.col,0);
checkSlim(app.held.geometry);
click(deskKit.backB); await until(()=>!app.acting);
assert.equal(saved.packs.village.goneSlots.length,10);
assert(!layer(0).visible && layer(1).visible);
mock.reset();
console.log("场景回归通过，15 Hz 点烟", lighting, "ms");
