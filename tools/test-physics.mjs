// node tools/test-physics.mjs。复用构建依赖，不需要浏览器或生成 app.js。
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const { outputFiles } = await build({
  stdin: { resolveDir: fileURLToPath(new URL("../src/", import.meta.url)), contents: `
    export * as THREE from "three";
    export { stepAsh, intoWine } from "./ash.js";
    export { pailPlate as plate } from "./pail.js";
    export { band } from "./geo.js";
    export { peelTape } from "./tape.js";
    export { buildLive, CL } from "./cig.js";
  ` },
  bundle: true, format: "esm", write: false, nodePaths: [fileURLToPath(new URL("./node_modules", import.meta.url))],
});
const { THREE, stepAsh, intoWine, plate, band, peelTape, buildLive, CL } = await import("data:text/javascript;base64," + Buffer.from(outputFiles[0].contents).toString("base64"));
const V = (...args) => new THREE.Vector3(...args);
const near = (actual, expected, eps = 1e-6) => assert.ok(Math.abs(actual - expected) < eps, `${actual} ≠ ${expected}`);

// 横向速度足以在一帧内飞过小孔。撞击的位置应按穿过盘面那一刻算。
for (const fps of [15, 30, 60, 90, 120, 144]) {
  for (const [x, bed] of [[0.52, plate.bottom], [1.64, plate.bottom], [0.91, plate.height], [2.9, 0]]) {
    const tray = { position: V(-2.15, -4.4, -1.1), userData: { reach: 2.36, plate } };
    const time = 0.21, speed = 6, r = 0.04;
    const p = V(x - speed * time, plate.height + 13 * time ** 2 + r, 0).add(tray.position);
    const b = { position: p, v: V(speed, 0, 0), scale: V(2 * r, 0, 0), rotation: new THREE.Euler() };
    for (let frame = 0; frame < fps && !b.down; frame++) {
      const y = p.y;
      stepAsh(b, tray, 1 / fps);
      assert.ok(p.y <= y, "烟灰回跳");
    }
    assert.ok(b.down);
    near(p.y - tray.position.y - r, bed);
    if (bed === plate.bottom) assert.ok(p.x - tray.position.x + r <= plate.radius(bed + r) + 1e-6);
  }
}

// 在高脚杯内，有效落点取决于过口时的半径。跨过杯口和酒面的长帧也只能落一次。
for (const fps of [2, 15, 30, 60, 120]) {
  const rim = 11.57, level = 7.14324, mouth = 1.612;
  const wine = { mouth, level, width: 2.23829, radius: y => mouth + (rim - y) * .21 };
  const tray = { position: V(-2.15, -4.4, -1.1), userData: { reach: 2.69, wine, rim } };
  for (const [x, z, bed] of [[-.96, .86, level], [mouth - .09, 0, level], [mouth - .02, 0, 0], [3.12, .2, 0]]) {
    const r = .08, p = V(1.55, rim + .92, .04).add(tray.position);
    const b = { position: p, v: V(), scale: V(2 * r, 0, 0), rotation: new THREE.Euler() };
    intoWine(b, tray, x, z);
    for (let frame = 0; frame < fps * 2 && !b.down; frame++) {
      const landed = stepAsh(b, tray, 1 / fps);
      assert.equal(landed, !!b.down);
      if (b.bed === level) {
        const radius = Math.hypot(p.x - tray.position.x, p.z - tray.position.z);
        assert.ok(radius + r <= wine.radius(p.y - tray.position.y) + 1e-6, "烟灰穿过杯壁");
      }
    }
    assert.ok(b.down);
    assert.equal(b.bed, bed);
    near(p.y - tray.position.y - r, bed);
    near(b.v.length(), 0);
  }
}

// 整圈拆封的两个接点始终在同一个边界上。下一盒复用这张网格。
const tape = band(6.77, 0.13, -0.02), peel = peelTape(tape);
const { position, normal, uv } = tape.attributes, original = [position, normal, uv].map(a => a.array.slice());
for (let ms = 0; ms <= 1150; ms++) {
  const t = ms / 1150, p = peel(t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3);
  const i = tape.drawRange.start / 6;
  for (const row of [i, i + position.count / 2]) {
    near(position.getX(row), p.x);
    near(position.getZ(row), p.z);
    near(uv.getX(row), p.u);
  }
}
assert.equal(tape.drawRange.start, tape.index.count);
assert.deepEqual([position, normal, uv].map(a => a.array), original);

// 长灰在各个自转角度都往重力方向垂，竖直时无侧偏。
const live = buildLive(new THREE.MeshStandardMaterial(), new THREE.MeshStandardMaterial(), new THREE.BufferGeometry(), new THREE.BufferGeometry());
Object.assign(live.S, { lit: true, burnt: 2.7, ash: 2.5 });
for (const axis of [V(-0.13, 0.3, -0.95).normalize(), V(1, 0, 0), V(0, -1, 0)]) {
  for (const roll of [0, 1.2, 3.5, 5]) {
    const q = live.group.quaternion.setFromUnitVectors(V(0, -1, 0), axis);
    live.group.rotateY(roll);
    live.update(0);
    const shift = live.tipOf(V()).applyQuaternion(q).addScaledVector(axis, -CL / 2 + live.S.burnt - live.S.ash);
    near(shift.y, -0.05 * live.S.ash ** 2 * (1 - axis.y ** 2));
    near(shift.dot(axis), 0);
  }
}
console.log("通过：落灰穿孔和收底、过杯口落酒面、封条弧长、灰尾重力。");
