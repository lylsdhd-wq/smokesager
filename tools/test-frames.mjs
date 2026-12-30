// 在仓库根目录运行 node --test tools/test-frames.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { frameLoop, physicsTime, motionQuality, ignitionPuffs, fpsCounter } from "../src/timing.js";

test("帧内触发新动作时仍只排一帧，暂停不补后台时间，停下只补一次清晰度", (t) => {
  const queue = new Map(), frames = [];
  let id = 0, now = 0, redraws = 0;
  globalThis.requestAnimationFrame = (fn) => { queue.set(id, fn); return id++; };
  globalThis.cancelAnimationFrame = (n) => queue.delete(n);
  t.after(() => { delete globalThis.requestAnimationFrame; delete globalThis.cancelAnimationFrame; });
  t.mock.method(performance, "now", () => now);
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const loop = frameLoop((t, dt, interval) => {
    frames.push({ t, dt, interval });
    if (frames.length === 1) loop.wake(); // 自然燃尽在帧中启动掐灭
    return frames.length < 3;
  }, () => redraws++);
  const tick = (ms) => {
    assert.equal(queue.size, 1);
    const [key, f] = queue.entries().next().value;
    queue.delete(key);
    f(now += ms);
  };
  loop.wake(); loop.wake(); tick(20);
  const span = loop.sequence();
  assert.ok(Math.abs(span(60) - 60) < 1e-6);
  tick(0); tick(75);
  assert.ok(Math.abs(span(100) - 85) < 1e-6);
  assert.equal(frames.length, 2);
  assert.equal(frames[1].dt, 75);
  assert.equal(frames[1].interval, 75);
  loop.pause(); loop.wake();
  assert.equal(queue.size, 0);
  const before = loop.seconds();
  now += 300000;
  loop.resume(); loop.resume();
  assert.equal(before, loop.seconds());
  tick(25);
  assert.equal(frames[2].interval, 0);
  assert.ok(frames[2].dt < 17);
  assert.equal(queue.size, 0);
  t.mock.timers.tick(100);
  assert.equal(redraws, 0);
  loop.wake(); tick(50);
  t.mock.timers.tick(159);
  assert.equal(redraws, 0);
  t.mock.timers.tick(1000);
  assert.equal(redraws, 1);
  assert.equal(queue.size, 0);
});

test("只用物理小步限制追赶，15–120 Hz 都可推进足额时间", () => {
  for (const hz of [15, 30, 60, 120]) {
    const ms = 1000 / hz;
    assert.equal(physicsTime(ms), ms);
  }
  assert.ok(physicsTime(9000) <= 8 * 1000 / 60);
});

test("计数器忽略同一屏幕帧的重复回调", () => {
  const count = fpsCounter();
  let rate;
  for (let i = 0; i < 180; i++) {
    const t = i * 1000 / 60;
    rate = count(t);
    assert.equal(count(t), undefined);
  }
  assert.equal(rate, 60);
  assert.equal(count(5000), undefined);
});

test("降档对比使用实际帧时，保留上一档，冷却后复评，切场景重新取样", () => {
  const scale = motionQuality();
  const sample = (ms, scene = "pack", windows = 1) => {
    let k;
    for (let i = 0; i < windows * 29; i++) k = scale(ms, scene);
    return k;
  };
  assert.equal(sample(75), 0.86);
  assert.equal(sample(45), 0.86);
  assert.equal(scale(0, "smoke"), 1);
  assert.equal(sample(30, "smoke"), 0.86);
  assert.equal(sample(24, "smoke"), 0.86);
  assert.equal(sample(24, "smoke"), 0.74);
  assert.equal(sample(24, "smoke"), 0.86);
  assert.equal(sample(24, "smoke", 17), 0.86);
  assert.equal(sample(24, "smoke"), 0.74);
  assert.equal(sample(16, "smoke"), 0.74);
  assert.equal(sample(16, "smoke", 3), 0.86);
  assert.equal(sample(23, "smoke"), 0.74);
  assert.equal(scale(0, "new-theme"), 1);
});

test("点烟在不同刷新率下的随机烟团数量相同", (t) => {
  let trials;
  t.mock.method(Math, "random", () => (++trials % 100) / 100);
  for (const hz of [15, 30, 60, 120]) {
    trials = 0;
    const count = ignitionPuffs(1700);
    let puffs = 0;
    for (let frame = 1; frame <= Math.ceil(hz * 1.7); frame++) {
      puffs += count(Math.min(1, frame / (hz * 1.7)));
    }
    assert.equal(trials, 102);
    assert.equal(puffs, 18);
    assert.equal(count(1), 0);
  }
});

test("停下时只补合成层，新动作和后台取消待提交画面，清晰度恢复也会提交", (t) => {
  const queue = new Map();
  let id = 0, now = 0, draw = 0, present = 0, reduced = false;
  globalThis.requestAnimationFrame = (fn) => { queue.set(id, fn); return id++; };
  globalThis.cancelAnimationFrame = (n) => queue.delete(n);
  t.after(() => { delete globalThis.requestAnimationFrame; delete globalThis.cancelAnimationFrame; });
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const tick = () => {
    assert.equal(queue.size, 1);
    const [key, fn] = queue.entries().next().value;
    queue.delete(key); fn(now += 16);
  };
  const loop = frameLoop(() => { draw++; }, () => reduced, () => present++);
  loop.wake(); tick(); loop.wake(); tick();
  assert.deepEqual([draw, present], [2, 0]);
  tick(); t.mock.timers.tick(200);
  assert.deepEqual([draw, present, queue.size], [2, 1, 0]);
  reduced = true;
  loop.wake(); tick(); tick(); t.mock.timers.tick(200); tick();
  assert.deepEqual([draw, present, queue.size], [3, 3, 0]);
  loop.wake(); tick(); loop.pause(); t.mock.timers.tick(200);
  assert.deepEqual([draw, present, queue.size], [4, 3, 0]);
});
