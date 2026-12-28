// 烟灰缸：女王是切面水晶，缸底一片雪花；卡比是粉色瓷的胖星星，里面奶油色，口沿描一圈金，缸底烫金标志
import * as THREE from "three";
import { makeCanvas, snow, star, starPath, logo } from "./print.js";
import { fromCanvas } from "./tex.js";
const plate = (g, r, y, fn) => { const c = makeCanvas(384, 384), q = c.getContext("2d"); q.scale(384 / (2 * r), 384 / (2 * r)); fn(q, r); const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: fromCanvas(c, { up: false }), transparent: true, metalness: 0.9, roughness: 0.25, depthWrite: false })); m.position.y = y; g.add(m); };
export function buildTray(th) {
  const g = new THREE.Group(), { tray, trayInk } = th.set; Object.assign(g.userData, { r: 1.95, reach: 2.64, rim: 1.1, floor: 0.225 }); /* r：影子；reach、rim、floor：最宽多少、口沿多高、缸底多高，烟碰到要让开 */
  if (th.emblem === "shell") { // 炮弹壳底车的烟灰缸：厚底、一圈退壳槽，里面磨亮，中间是底火
    const brass = (o) => new THREE.MeshPhysicalMaterial({ color: tray, metalness: 1, roughness: 0.34, side: THREE.DoubleSide, ...o }), lathe = (p) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 72);
    g.add(new THREE.Mesh(lathe([[0, 0], [2.5, 0], [2.62, 0.05], [2.66, 0.12], [2.66, 0.24], [2.6, 0.3], [2.42, 0.33], [2.38, 0.38], [2.38, 0.46], [2.42, 0.5], [2.5, 0.54], [2.5, 1.12], [2.47, 1.18], [2.42, 1.2], [2.37, 1.18], [2.34, 1.12]]), brass()), new THREE.Mesh(lathe([[2.34, 1.12], [2.32, 0.5], [2.2, 0.32], [2.0, 0.26], [0.82, 0.25], [0.8, 0.21], [0.76, 0.21], [0.74, 0.25], [0.3, 0.25], [0.28, 0.2], [0, 0.19]]), brass({ roughness: 0.27, color: trayInk })));
    Object.assign(g.userData, { r: 2.1, reach: 2.68, rim: 1.2, floor: 0.255 }); return g;
  }
  if (th.emblem !== "star") {
    g.add(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [1.9, 0], [2.05, 0.08], [2.55, 0.95], [2.62, 1.0], [2.62, 1.06], [2.56, 1.1], [2.3, 1.1], [2.22, 1.04], [1.86, 0.34], [1.7, 0.22], [0, 0.22]].map(([x, y]) => new THREE.Vector2(x, y)), 20).toNonIndexed(), new THREE.MeshPhysicalMaterial({ color: tray, roughness: 0.06, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide, flatShading: true })));
    plate(g, 1.7, 0.235, (q, r) => { q.strokeStyle = trayInk; snow(q, r, r, 0.85); }); return g;
  }
  // 剖面从外底往上翻过口沿再到缸底：[多大, 多高, 往圆形靠多少]，越往里越圆
  const R = 3.05, turn = 0.2, ring = starPath(1, turn, 8), n = ring.length, rows = [[0.62, 0, 0.55], [0.74, 0.05, 0.32], [0.86, 0.34, 0.14], [0.95, 0.78, 0.04], [0.99, 0.98, 0], [1, 1.06, 0], [0.985, 1.13, 0], [0.95, 1.16, 0], [0.915, 1.13, 0], [0.89, 1.04, 0], [0.83, 0.72, 0.05], [0.75, 0.42, 0.18], [0.66, 0.28, 0.4], [0.52, 0.24, 0.7], [0.02, 0.235, 1]], p = [], col = [], ix = [], a = new THREE.Color(tray), b = new THREE.Color(0xfff0dd);
  rows.forEach(([k, y, c], i) => { for (const [x, z] of ring) { const l = Math.hypot(x, z), q = (R * k * (l * (1 - c) + 0.76 * c)) / l; p.push(x * q, y, z * q); const m = i > 8 ? b : a; col.push(m.r, m.g, m.b); } });
  for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j < n; j++) { const u = i * n + j, v = i * n + ((j + 1) % n); ix.push(u, u + n, v, v, u + n, v + n); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(ix); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04, side: THREE.DoubleSide })));
  const rim = new THREE.CatmullRomCurve3(ring.filter((_, i) => i % 3 === 0).map(([x, z]) => new THREE.Vector3(x * R * 0.952, 1.155, z * R * 0.952)), true); g.add(new THREE.Mesh(new THREE.TubeGeometry(rim, 160, 0.045, 8, true), new THREE.MeshStandardMaterial({ color: 0xf2bd55, metalness: 1, roughness: 0.2 })));
  plate(g, 1.45, 0.25, (q, r) => { q.fillStyle = "#e0a83e"; logo(q, r, r, 1.75); for (const [x, y, s, t] of [[0.62, 0.72, 0.13, 0.2], [2.3, 0.62, 0.1, -0.3], [2.24, 2.18, 0.14, 0.3], [0.7, 2.24, 0.09, 0], [1.45, 2.42, 0.08, 0.4]]) star(q, x, y, s, t); }); Object.assign(g.userData, { r: 2.1, reach: 3.35, rim: 1.2, floor: 0.255 }); return g;
}
