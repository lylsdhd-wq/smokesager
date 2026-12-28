// 打火机的机芯，照真机特写做的：一整圈厚铁皮的防风墙（四角圆弯、铰链那头开缝）、夹着火石轮的两片耳板和大铆钉、黄铜火石管、发黑的厚钢弹片、棉芯。
//   单位厘米，y = 0 是机芯台面，x 往右（火石轮那边），z 往前。同一种材质的零件拼成一个模型，少画几次
import * as THREE from "three";
import { makeCanvas } from "./print.js"; import { fromCanvas } from "./tex.js";
const X0 = -1.03, X1 = 0.73, Z = 0.47, TOP = 1.37, R = 0.2, T = 0.064, WHEEL = [1.09, 0.62], WR = 0.385, WW = 0.58, PIVOT = [-1.4, 0.3];
const EX = (s, depth, bevel = 0, n = 2) => new THREE.ExtrudeGeometry(s, { depth, curveSegments: 20, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: n });
const shape = (fn) => { const s = new THREE.Shape(); fn(s); return s; }, lathe = (p, n = 32) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n);
const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))).translate(x, y, z);
const path = (inset, y) => { const w = (X1 - X0) / 2 - inset, d = Z - inset, r = Math.max(0.02, R - inset), cx = (X0 + X1) / 2, p = []; for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 8; i++) { const a = ((a0 + i / 8) * Math.PI) / 2; p.push(new THREE.Vector3(cx + sx * (w - r) + Math.cos(a) * r, y, sz * (d - r) + Math.sin(a) * r)); } return p; };
// 拼起来，顺便给每个点一个明暗：防风墙里面熏黑，越靠上越黑
function join(list, shade) {
  const pos = [], nor = [], uv = [], col = []; for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); u ? uv.push(u.getX(i), u.getY(i)) : uv.push(0, 0); if (shade) { const k = shade(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); col.push(k, k * (0.94 + 0.06 * k), k * (0.88 + 0.12 * k)); } } g.dispose(); if (g !== g0) g0.dispose(); }
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); if (shade) o.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return o;
}
const rivet = (x, y, z, r, h) => [1, -1].map((s) => at(lathe([[r * 0.98, 0], [r, h * 0.35], [r * 0.93, h * 0.72], [r * 0.7, h * 0.95], [r * 0.3, h * 1.06], [0, h * 1.08]], 28), x, y, s * z, (s * Math.PI) / 2));

// 火石轮：外圈是交叉滚花，两侧车平、倒角，留着一圈圈车刀纹
function wheelGeo() {
  const N = 240, M = 14, K = 40, p = [], ix = [], tri = (v) => Math.abs((((v % 1) + 1) % 1) * 2 - 1), cut = (a, z) => { const u = (a / (2 * Math.PI)) * K, e = Math.min(1, (WW / 2 - Math.abs(z)) / 0.05); return WR - 0.034 * (Math.max(tri(u + z * 5.2), tri(u - z * 5.2) * 0.72) ** 1.7) - 0.02 * (1 - e); };
  for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) { const a = (i / N) * 2 * Math.PI, z = -WW / 2 + (WW * j) / M, r = cut(a, z); p.push(Math.cos(a) * r, Math.sin(a) * r, z); }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * N + i, b = j * N + ((i + 1) % N); ix.push(a, b, b + N, a, b + N, a + N); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const q = g.toNonIndexed(); q.computeVertexNormals();
  return [q, ...[1, -1].map((s) => at(lathe([[WR - 0.03, -0.012], [WR - 0.05, 0.004], [WR - 0.07, 0.012], [0.2, 0.012], [0.19, 0.022], [0, 0.022]], 48), 0, 0, (s * WW) / 2, (s * Math.PI) / 2))];
}
function turned() { const c = makeCanvas(128, 256), g = c.getContext("2d"); let s = 9; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let y = 0; y < 256; y++) { const v = 118 + rnd() * 60; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, 128, 1); } return c; } // 沿半径一圈一圈
function cotton() { // 棉芯：编织的棉线里夹铜丝，头上烧黑
  const c = makeCanvas(128, 256), g = c.getContext("2d"); g.fillStyle = "#cfc6b2"; g.fillRect(0, 0, 128, 256);
  for (let y = -8, r = 0; y < 260; y += 5, r++) for (let x = 0, i = 0; x < 128; x += 8, i++) { const k = ((i + r) % 2) * 2 - 1; g.save(); g.translate(x + 4, y + 3); g.rotate(k * 0.6); g.fillStyle = (i * 5 + r * 3) % 16 === 0 ? "#94714e" : k > 0 ? "#dad2c0" : "#bdb3a0"; g.fillRect(-5, -1.8, 10, 3.6); g.fillStyle = "rgba(60,48,34,.32)"; g.fillRect(-5, 1.1, 10, 1); g.restore(); }
  const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "rgba(10,8,7,1)"); q.addColorStop(0.2, "rgba(14,11,9,.96)"); q.addColorStop(0.42, "rgba(60,38,20,.6)"); q.addColorStop(0.62, "rgba(60,38,20,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 256); return c;
}
function shadow() { // 台面上零件脚下的暗，防风墙里面更暗
  const c = makeCanvas(368, 116), g = c.getContext("2d"), S = 100, box = (x0, x1, z, a, b) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetX = 1000; g.fillStyle = "#000"; g.beginPath(); g.roundRect((x0 + 1.84) * S - 1000, (0.58 - z) * S, (x1 - x0) * S, 2 * z * S, 14); g.fill(); };
  box(X0, X1, Z, 0.95, 9); box(X0, X1, Z, 0.8, 22); box(X0 + 0.08, X1 - 0.08, Z - 0.08, 0.9, 6); box(0.9, 1.28, 0.2, 0.9, 12); box(PIVOT[0] - 0.24, PIVOT[0] + 0.24, 0.26, 0.9, 10); return c;
}

export function buildInsert(parent, y0, { steel, env }) { // steel：外壳那边传来的细拉丝钢
  const G = new THREE.Group(); G.position.y = y0; parent.add(G); const M = (o) => new THREE.MeshStandardMaterial({ metalness: 1, envMap: env, envMapIntensity: 0.7, ...o }), put = (g, m, p = G) => { const o = new THREE.Mesh(g, m); p.add(o); return o; };
  const plate = steel.clone(); Object.assign(plate, { vertexColors: true, roughness: 0.55, normalScale: new THREE.Vector2(0.02, 0.02), envMapIntensity: 0.78 }); const bare = plate.clone(); bare.vertexColors = false;
  const dark = M({ color: 0x565a61, roughness: 0.5 }), oxide = M({ color: 0x25262a, metalness: 0.85, roughness: 0.44, envMapIntensity: 0.9 }), brass = M({ color: 0xa38a5e, roughness: 0.32, envMapIntensity: 0.5 }), rivetM = M({ color: 0xdfe6ef, roughness: 0.2 });
  /* 防风墙 */
  const flat = X1 - X0 - 2 * R, side = shape((s) => { s.moveTo(0, 0); s.lineTo(flat, 0); s.lineTo(flat, TOP); s.lineTo(0, TOP); s.closePath(); }), holes = []; // 每面 8 个孔：3、2、3 错开
  for (const [y, xs] of [[1.09, [0.22, 0.67, 1.12]], [0.72, [0.445, 0.895]], [0.35, [0.22, 0.67, 1.12]]]) for (const x of xs) { const h = new THREE.Path(); h.absarc(x, y, 0.128, 0, 2 * Math.PI, true); side.holes.push(h); holes.push([X0 + R + x, y]); }
  const wall = []; for (const s of [1, -1]) wall.push(at(EX(side, T), X0 + R, 0, s > 0 ? Z - T : -Z)); 
  const end = Z - R, right = shape((s) => { s.moveTo(-end, 0); s.lineTo(-0.17, 0); s.lineTo(-0.17, 0.36); s.absarc(0, 0.36, 0.17, Math.PI, 0, true); s.lineTo(0.17, 0); s.lineTo(end, 0); s.lineTo(end, TOP); s.lineTo(-end, TOP); s.closePath(); }); wall.push(at(EX(right, T), X1 - T, 0, 0, 0, Math.PI / 2)); // 轮子那头留一个口，火星从这里进去
  for (const s of [1, -1]) wall.push(at(EX(shape((q) => { const f = (z) => s * z; q.moveTo(f(end), 0); q.lineTo(f(0.235), 0); q.bezierCurveTo(f(0.2), 0.2, f(0.045), 0.34, f(0.034), 0.62); q.lineTo(f(0.034), TOP); q.lineTo(f(end), TOP); q.closePath(); }), T), X0, 0, 0, 0, Math.PI / 2)); // 铰链那头：铁皮两边在这里对上，下面张开
  for (const [cx, cz, a0] of [[X1 - R, Z - R, 0], [X0 + R, Z - R, 1], [X0 + R, -Z + R, 2], [X1 - R, -Z + R, 3]]) for (const [r, back] of [[R, false], [R - T, true]]) { const g = new THREE.CylinderGeometry(r, r, TOP, 10, 1, true, Math.PI / 2 - ((a0 + 1) * Math.PI) / 2, Math.PI / 2); if (back) { const n = g.attributes.normal, ix = g.index; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), n.getY(i), -n.getZ(i)); for (let i = 0; i < ix.count; i += 3) { const t = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, t); } } wall.push(g.translate(cx, TOP / 2, cz)); }
  const rim = new THREE.CatmullRomCurve3(path(T / 2, TOP), true, "catmullrom", 0.1); wall.push(new THREE.TubeGeometry(rim, 160, T / 2 + 0.008, 8, true)); // 口沿卷圆
  for (const [x, y] of holes) for (const s of [1, -1]) wall.push(new THREE.TorusGeometry(0.133, 0.017, 8, 28).translate(x, y, s * (Z - 0.004))); // 孔边翻出来的一圈
  // 两片耳板夹着轮子，比防风墙缩进去一点
  const [wx, wy] = WHEEL, er = 0.27, ear = shape((s) => { s.moveTo(X1 - 0.12, 0.2); s.lineTo(X1 - 0.12, 1.27); s.quadraticCurveTo(X1 + 0.02, 1.27, X1 + 0.1, 1.17); const a = 0.68; s.lineTo(wx + Math.cos(a) * er, wy + Math.sin(a) * er); s.absarc(wx, wy, er, a, -Math.PI / 2, true); s.lineTo(X1 + 0.02, wy - er); s.closePath(); }); for (const s of [1, -1]) wall.push(at(EX(ear, 0.05, 0.014), 0, 0, s > 0 ? Z - 0.098 : -Z + 0.048));
  put(join(wall.map((g) => { const u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) + p.getZ(i)) / 2.1, p.getY(i) / 1.5); return g; }), (x, y, z, nx, ny, nz) => { const inX = x > X0 + 0.02 && x < X1 - 0.02, out = Math.abs(z) > Z - 0.02 || !inX; const inward = (inX && nz * z < -0.05) || (x < X0 + R && nx > 0.3) || (x > X1 - R && x < X1 + 0.01 && nx < -0.3); return inward && !(out && ny > 0.5) ? 0.3 : 1; }), plate);
  /* 台面：压出一级台阶，零件脚下有暗影 */
  const deck = shape((s) => { const w = 1.72, d = 0.475, r = 0.17; s.moveTo(-w + r, -d); s.lineTo(w - r, -d); s.quadraticCurveTo(w, -d, w, -d + r); s.lineTo(w, d - r); s.quadraticCurveTo(w, d, w - r, d); s.lineTo(-w + r, d); s.quadraticCurveTo(-w, d, -w, d - r); s.lineTo(-w, -d + r); s.quadraticCurveTo(-w, -d, -w + r, -d); }), slab = at(EX(deck, 0.03, 0.022, 3), 0, 0.0, 0, -Math.PI / 2); slab.translate(0, -0.012, 0); { const u = slab.attributes.uv, p = slab.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 2.1, p.getZ(i) / 1.5); } put(slab, bare);
  const ao = put(new THREE.PlaneGeometry(3.68, 1.16).rotateX(-Math.PI / 2).translate(0, 0.0445, 0), new THREE.MeshBasicMaterial({ map: fromCanvas(shadow(), { up: false }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); ao.renderOrder = 1;
  /* 火石轮、铆钉、火石管 */
  const wheel = new THREE.Group(); wheel.position.set(wx, wy, 0); G.add(wheel); const [rimG, ...faces] = wheelGeo(); put(rimG, dark, wheel); put(join(faces), M({ color: 0x7c828b, roughness: 0.4, bumpMap: fromCanvas(turned(), { srgb: false }), bumpScale: 0.6 }), wheel);
  put(join([...rivet(wx, wy, Z - 0.052, 0.135, 0.062), ...rivet(PIVOT[0], PIVOT[1], 0.262, 0.088, 0.05)]), rivetM);
  put(join([lathe([[0.2, 0.04], [0.2, 0.075], [0.18, 0.1], [0.14, 0.1], [0.135, 0.115], [0.135, 0.205], [0.125, 0.22], [0.105, 0.222], [0.095, 0.21], [0.095, 0.06]]).translate(wx, 0, 0), lathe([[0.2, 0.04], [0.2, 0.07], [0.175, 0.095], [0.135, 0.095], [0.135, 0.04]]).translate(-0.15, 0, 0)]), brass); put(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 16).translate(wx, 0.16, 0), oxide);
  /* 弹片：一块厚钢，夹在台面立起来的两片小耳朵里。盖子开着时翘向盖子，合上时收回来 */
  const tab = shape((s) => { const [x, y] = PIVOT, r = 0.135; s.moveTo(x - 0.24, 0.02); s.lineTo(x - r * 0.95, y + r * 0.3); s.absarc(x, y, r, Math.PI - 0.32, 0.32, true); s.lineTo(x + 0.24, 0.02); s.closePath(); }); put(join([1, -1].map((s) => at(EX(tab, 0.035, 0.01), 0, 0, s > 0 ? 0.215 : -0.25))), bare);
  const cam = new THREE.Group(); cam.position.set(PIVOT[0], PIVOT[1], 0); G.add(cam); put(EX(shape((s) => { s.moveTo(0.12, -0.12); s.quadraticCurveTo(0.2, 0.02, 0.1, 0.13); s.quadraticCurveTo(0.0, 0.2, -0.12, 0.15); s.bezierCurveTo(-0.3, 0.06, -0.4, 0.09, -0.56, 0.17); s.quadraticCurveTo(-0.68, 0.22, -0.74, 0.12); s.lineTo(-0.77, 0.0); s.quadraticCurveTo(-0.77, -0.09, -0.66, -0.1); s.bezierCurveTo(-0.44, -0.12, -0.36, -0.12, -0.22, -0.16); s.quadraticCurveTo(-0.02, -0.21, 0.12, -0.12); }), 0.31, 0.028, 3).translate(0, 0, -0.155), oxide, cam);
  put(at(EX(shape((s) => { s.moveTo(-1.36, 0.075); s.quadraticCurveTo(-1.2, 0.06, X0 + 0.03, 0.05); s.lineTo(X0 + 0.03, 0.068); s.quadraticCurveTo(-1.2, 0.08, -1.36, 0.095); s.closePath(); }), 0.26), 0, 0, -0.13), bare); // 顶着弹片的簧片
  /* 棉芯 */
  const wick = lathe([[0.118, 0.04], [0.122, 0.45], [0.13, 0.72], [0.125, 0.86], [0.1, 0.94], [0.05, 0.97], [0, 0.975]], 20); { const p = wick.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) - 0.15 + 0.05 * Math.max(0, y - 0.5) ** 2 * 3); } wick.computeVertexNormals(); } put(wick, new THREE.MeshStandardMaterial({ map: fromCanvas(cotton(), { up: false }), roughness: 1, metalness: 0 }));
  return { wheel, cam: (k) => (cam.rotation.z = (1 - k) * -1.35) };
}
