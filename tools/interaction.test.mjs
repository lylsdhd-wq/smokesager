// node --test tools/interaction.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { dragStep, isSecondTap, startPress } from "../src/gesture.js";
import { progress, readSlots } from "../src/pack.js";
import { planTour, sampleTour, steadyTour } from "../src/showcase.js";

const point = (x, y, t = 0, type = "touch") => ({ clientX: x, clientY: y, timeStamp: t, pointerType: type });
test("轻点抖动按起点距离判断，不累计行程或注入惯性", () => {
  for (const dt of [8, 16.67, 33.33, 60, 120]) {
    for (let dx = 0; dx < 8; dx++) {
      const d = startPress(point(0, 0), "pack");
      for (const x of [dx, 0, dx, 0]) assert.equal(dragStep(d, point(x, 0, dt)), undefined);
      assert.equal(d.kind, "tap");
      assert.equal(d.pt, undefined);
    }
  }
  const d = startPress(point(0, 0), "pack");
  assert.equal(dragStep(d, point(6, 6)).from, "tap");
  assert.equal(dragStep(d, point(0, 0)).from, "drag");
  assert.equal(d.kind, "drag");
});

test("手印起拖也有偏移起点，已捏破或已在吸气时不能兼做拖动", () => {
  const offset = new Vector3(1, 2, 0), d = startPress(point(260, 504), "smoke", offset);
  d.kind = "nip";
  offset.set(0, 0, 0);
  assert.deepEqual(d.o.toArray(), [1, 2, 0]);
  assert.equal(dragStep(d, point(269, 504)), undefined);
  assert.equal(dragStep(d, point(270, 504)).from, "nip");
  assert.equal(dragStep(d, point(292, 504)).dx, 22);
  for (const kind of ["popped", "draw"]) {
    d.kind = kind;
    assert.equal(dragStep(d, point(312, 504)), undefined);
    assert.equal(d.kind, kind);
  }
});

test("双击限于同种指针、280 ms 和 32 CSS px 内", () => {
  const first = { x: 12, y: 32, type: "touch", t: 100 };
  assert.ok(isSecondTap(first, point(44, 32, 380)));
  assert.ok(!isSecondTap(first, point(45, 32, 380)));
  assert.ok(!isSecondTap(first, point(44, 32, 381)));
  assert.ok(!isSecondTap(first, point(12, 32, 180, "mouse")));
});

test("新存档恢复具体槽位，切款、重开和旧版数量存档互不串状态", () => {
  const slots = Array.from({ length: 20 }, () => ({}));
  slots[3].popped = slots[12].gone = true;
  const ds = progress(slots, 3);
  assert.deepEqual(ds, { stage: 3, gone: 1, goneSlots: [12], poppedSlots: [3] });
  readSlots(slots, { stage: 3, gone: 2 }, false);
  assert.deepEqual(slots.map(c => c.gone), slots.map((c, i) => i < 2));
  assert.ok(slots.every(c => !c.popped));
  readSlots(slots, ds, true);
  assert.deepEqual(progress(slots, 3), ds);
  assert.ok(slots[3].visible && !slots[12].visible);
  readSlots(slots, ds, false);
  assert.ok(slots.every(c => !c.popped));
  readSlots(slots, {}, true);
  assert.ok(slots.every(c => c.visible && !c.gone && !c.popped));
});

const at = (frames, ms) => { const out = {}; sampleTour(frames, ms, out); return out; };
test("展示从当前视角开始，跨关键帧保持连续，7.4 秒回到常用角度", () => {
  for (const open of [true, false]) for (let i = -48; i <= 48; ++i) {
    const view = { yaw: i * Math.PI / 12, pitch: 0.31, zoom: 1.25 };
    const frames = planTour(view, open, false);
    assert.deepEqual(at(frames, 0), view);
    const last = at(frames, 7400);
    assert.ok(Math.abs(Math.sin((last.yaw + 0.42) / 2)) < 1e-10);
    assert.equal(last.pitch, open ? 0.42 : 0.13);
    assert.equal(last.zoom, 1);
    assert.equal(sampleTour(frames, 7399, {}), false);
    assert.equal(sampleTour(frames, 7400, {}), true);
    for (const [ms] of frames.slice(1, -1)) {
      const before = at(frames, ms - 1), now = at(frames, ms), after = at(frames, ms + 1);
      for (const axis of ["yaw", "pitch", "zoom"]) {
        assert.ok(Math.abs(after[axis] - 2 * now[axis] + before[axis]) < 0.00001);
      }
    }
    let prev = view;
    for (let t = 10; t <= 7400; t += 10) {
      const next = at(frames, t);
      assert.ok(Math.abs(next.yaw - prev.yaw) * 18000 / Math.PI < 120);
      prev = next;
    }
  }
});

test("减少动态时沿最短方向回正，600 ms 结束", () => {
  for (const yaw of [-15, -Math.PI, -0.42, 0, Math.PI, 52]) {
    const frames = planTour({ yaw, pitch: 0, zoom: 1 }, false, true);
    assert.ok(Math.abs(at(frames, 600).yaw - yaw) <= Math.PI);
    assert.equal(sampleTour(frames, 599, {}), false);
    assert.equal(sampleTour(frames, 600, {}), true);
  }
});

test("扁盒只往一个方向转，经过背面时放慢，停回原来朝的那面", () => {
  for (const yaw of [-0.42, 0, 1.3, 2.9, 3.4, -1.9, -3.1, 7.2, -9, -0.42 + 2 * Math.PI, -0.42 - 6 * Math.PI, 31]) {
    const rest = -0.42, frames = steadyTour({ yaw, pitch: 0.2, zoom: 1 }, rest, 0.2, false), total = frames.at(-1)[0], dir = Math.sign(frames.at(-1)[1] - yaw), out = {};
    let was = yaw, slow = Infinity, at = 0;
    for (let t = 10; t <= total; t += 10) {
      sampleTour(frames, t, out); const step = (out.yaw - was) * dir; assert.ok(step > -1e-9, "不回头");
      if (t > 1500 && t < total - 1500 && step < slow) { slow = step; at = out.yaw; } was = out.yaw;
    }
    sampleTour(frames, total, out); const turns = (x) => Math.abs(x / (2 * Math.PI) - Math.round(x / (2 * Math.PI)));
    assert.ok(turns(out.yaw - rest) < 1e-9); assert.ok(Math.abs(out.yaw - yaw) >= 2 * Math.PI - 1e-9); assert.ok(Math.abs(out.yaw - yaw) <= 3 * Math.PI + 1e-9, "转过几圈以后再来，也只转一圈"); assert.ok(turns(at - Math.PI) < 0.06, "最慢的时候正对背面");
  }
});
