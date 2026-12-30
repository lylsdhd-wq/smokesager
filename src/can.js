// VA-11 HALL-A 的烟灰缸：一只 350 毫升啤酒罐拿剪刀剪成两半，用下面那半截（元梁的点子）。尺寸照真罐子缩到七成四：直径 66、站脚 48、底拱 10 毫米
//   剪刀剪薄铝皮是一段一段的直边，接头的地方翘毛刺，边上薄得发弯，剪口露白。罐身是被人捏过扯过的旧罐子：形状是真的压出来的（tools/crush_va.py），棱上的漆裂开露白；里面干干净净一层光铝（黑印试过，元梁不要）
import * as THREE from "three"; import { finish } from "./metal.js"; import { built } from "./iron.js"; import { color, heights, gather } from "./tex.js";
export const K = 0.74, R = 3.3 * K; const N = 256, LOW = 1.35 * K, TALL = 5.2, TAU = Math.PI * 2, B0 = 1.32 * K, TOP = 4.40, REACH = 1.2, T = 0.011, ROWS = 44; // B0、TOP、REACH 跟 crush_va.py 对着
let seed = 19; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
// 剪口：一刀一刀的接头在哪、多高、往里还是往外弯；前面低一点，看得见里面
const CUTS = 11, nodes = Array.from({ length: CUTS }, (_, i) => ({ a: ((i + 0.5 + (rnd() - 0.5) * 0.7) / CUTS) * TAU, y: (rnd() - 0.5) * 0.17, r: (rnd() - 0.5) * 0.13, burr: rnd() < 0.55 ? 0.018 + rnd() * 0.06 : 0, lean: rnd() < 0.5 ? 1 : -1 }));
const along = (a, key) => { a = ((a % TAU) + TAU) % TAU; let j = nodes.findIndex((n) => n.a > a); if (j < 0) j = 0; const q = nodes[(j + CUTS - 1) % CUTS], p = nodes[j], w = (p.a - q.a + TAU) % TAU; return q[key] + (p[key] - q[key]) * (((a - q.a + TAU) % TAU) / w); };
const spike = (a) => { let s = 0; for (const n of nodes) { const d = (((a - n.a + Math.PI * 3) % TAU) - Math.PI) * R * n.lean; s = Math.max(s, n.burr * Math.max(0, d > 0 ? 1 - d / 0.13 : 1 + d / 0.022)); } return s; }; // 毛刺：一边陡一边缓
const rimAt = (a) => 3.99 - 0.24 * Math.cos(a) + along(a, "y") + spike(a); // a = 0 是正面

export const loadCan = async (U) => { const [label, folds, moved] = await gather([color("can", { aniso: 8 }), U.planes("can-d"), heights("can-h")]); return { label, folds, moved }; };
// 压瘪以后每一点挪到哪：i 是第几条竖线，y 是没压之前的高度
function pressed({ w, h, v }) {
  const W = w / 3, get = (k, x, r) => v[r * w + k * W + ((x % W) + W) % W] / 255; return (a, y) => { const x = ((a + Math.PI) / TAU) * W - 0.5, r = Math.min(h - 1.001, Math.max(0, ((TOP - y) / (TOP - B0)) * h - 0.5)), x0 = Math.floor(x), r0 = Math.floor(r), fx = x - x0, fr = r - r0, d = [0, 1, 2].map((k) => ((get(k, x0, r0) * (1 - fx) + get(k, x0 + 1, r0) * fx) * (1 - fr) + (get(k, x0, r0 + 1) * (1 - fx) + get(k, x0 + 1, r0 + 1) * fx) * fr - 0.5) * 2 * REACH), on = Math.min(1, Math.max(0, (y - B0) / 0.05)); return [Math.sin(a) * R + d[0] * on, y + d[1] * on, Math.cos(a) * R + d[2] * on]; };
}
const FOOT = [[2.33, 0.06], [2.40, 0.0], [2.46, 0.045], [2.495, 0.15], [2.555, 0.27], [2.70, 0.41], [2.93, 0.59], [3.12, 0.79], [3.235, 1.0], [3.288, 1.2]].map((q) => q.map((v) => v * K)), BED = [[0.001, 1.04], [0.6, 1.02], [1.25, 0.92], [1.78, 0.70], [2.12, 0.40], [2.25, 0.21], [2.35, 0.17], [2.46, 0.24], [2.62, 0.41], [2.86, 0.62], [3.06, 0.84], [3.20, 1.08]].map((q) => q.map((v) => v * K));
// 绕一圈缝成一张皮，外面、里面各一张。贴图坐标：u 照罐身标签的厘米算，v 是离标签下沿多高，跟着铁皮走，瘪进去的地方画也跟着折；aSheet 是在压痕图上的位置
function skin(at, tops, side, low) {
  const p = [], m = [], u = [], q = [], w = [], ix = [], n = low.length + ROWS + 1;
  for (let i = 0; i <= N; i++) {
    const a = -Math.PI + (i / N) * TAU, s = Math.sin(a), c = Math.cos(a), U = (5.33 + a * 3.3) / 10.365, top = tops[i % N], add = (x, y, z, nx, ny, nz, h) => { p.push(x, y, z); m.push(nx * side, ny * side, nz * side); u.push(U, (h / K - 1.35) / TALL); q.push(top - h); w.push(i / N, (TOP - h) / (TOP - B0)); };
    low.forEach(([r, y], j) => { const [r0, y0] = low[Math.max(0, j - 1)], [r1, y1] = low[j + 1] || [R, B0], l = Math.hypot(r1 - r0, y1 - y0) || 1; add(s * r, y, c * r, (s * (y1 - y0)) / l, (r0 - r1) / l, (c * (y1 - y0)) / l, y); });
    for (let j = 0; j <= ROWS; j++) { const y = B0 + (top - B0) * (j / ROWS), P = at(a, y); add(P[0] + s * T * side, P[1], P[2] + c * T * side, s, 0, c, y); }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j + 1 < n; j++) { const a = i * n + j, b = a + n; side > 0 ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = built(p, ix, m, u); g.setAttribute("aEdge", new THREE.Float32BufferAttribute(q, 1)); g.setAttribute("aSheet", new THREE.Float32BufferAttribute(w, 2)); return g;
}
function lip(at, tops) { // 剪口那一圈薄边
  const p = [], ix = [], n = 3; for (let i = 0; i <= N; i++) { const a = -Math.PI + (i / N) * TAU, P = at(a, tops[i % N]); for (const [k, h] of [[1.3, -0.004], [0, 0.008], [-1.3, -0.004]]) p.push(P[0] + Math.sin(a) * T * k, P[1] + h, P[2] + Math.cos(a) * T * k); }
  for (let i = 0; i < N; i++) for (let j = 0; j + 1 < n; j++) { const a = i * n + j, b = a + n; ix.push(a, b, a + 1, b, b + 1, a + 1); } return built(p, ix);
}

export function can(g, th, env, { label, folds, moved }) {
  const at = pressed(moved), tops = Array.from({ length: N }, (_, i) => { const a = -Math.PI + (i / N) * TAU, to = rimAt(a); let y = to; for (let k = 0; k < 4; k++) y += to - at(a, y)[1]; return Math.min(TOP - 0.03, y); }); // 照压瘪以后的高度剪一圈
  const mesh = (geo, o, key, from, to, shade, light = "") => { const m = new THREE.MeshPhysicalMaterial({ envMap: env, side: THREE.DoubleSide, ...o }); finish(m, { key, from, to, vpars: "\nattribute float aEdge; attribute vec2 aSheet; varying float vEdge; varying vec2 vSheet;", vertex: "\n vEdge = aEdge; vSheet = aSheet;", pars: "\nuniform sampler2D uFolds; uniform mat3 normalMatrix; varying float vEdge; varying vec2 vSheet;", shade: `\n vec4 fd = texture2D(uFolds, vSheet); fd.a *= step(vSheet.y, 1.); { vec3 n0 = normalize(normalMatrix * (fd.xyz * 2. - 1.)) * (dot(normalMatrix * (fd.xyz * 2. - 1.), normal) < 0. ? -1. : 1.); normal = normalize(mix(n0, normal, smoothstep(.985, 1., vSheet.y))); }${shade}`, light }); const was = m.onBeforeCompile; m.onBeforeCompile = (s) => { was(s); s.uniforms.uFolds = { value: folds }; }; g.add(new THREE.Mesh(geo, m)); };
  // 罐身：油墨直接印在铝上，透一点金属光；标签下面是光铝。折棱上的漆裂开露白，剪口边上掉了一点
  mesh(skin(at, tops, 1, FOOT), { map: label, metalness: 0.4, roughness: 0.4, clearcoat: 0.55, clearcoatRoughness: 0.14, envMapIntensity: 0.9 }, "can", 0.62, 1.15, `
 float ink; { float a = atan(vPos.x, vPos.z), y = vPos.y, n1 = mn(vec2(a * 9., y * 3.)), n2 = mn(vec2(a * 34., y * 21.)), n3 = mn(vec2(a * 90., y * 55.)); ink = smoothstep(${(LOW - 0.004).toFixed(3)}, ${(LOW + 0.004).toFixed(3)}, y); ink *= 1. - smoothstep(.055, .0, vEdge + .05 * (n2 - .5) + .03 * (n1 - .5));
 ink *= 1. - .92 * smoothstep(.36, .62, fd.a * (.50 + .80 * n2) + .4 * fd.a * (n3 - .5));
 vec3 raw = vec3(.80, .81, .83) * (.90 + .14 * mn(vec2(a * 120., y * .8))); diffuseColor.rgb = mix(raw, diffuseColor.rgb * (1.04 + .10 * n1), ink); metalnessFactor = mix(.96, .34, ink); roughnessFactor = mix(.30 + .10 * n1, .36, ink); diffuseColor.rgb *= mix(.34, 1., smoothstep(-.05, .95, y)); }`, "\n clearcoatNormal = normal; material.clearcoat *= ink;");
  // 里面：干干净净的光铝，竖着一条条拉伸的细纹，外面的瘪从里面看是鼓出来的；越往下越暗
  mesh(skin(at, tops, -1, BED), { color: 0xffffff, metalness: 0.96, roughness: 0.34, envMapIntensity: 0.78 }, "canin", 0.45, 0.95, `
 { float a = atan(vPos.x, vPos.z), y = vPos.y, line = mn(vec2(a * 210., y * 1.1)); diffuseColor.rgb = vec3(.72, .73, .75) * (.96 + .08 * (line - .5)) * mix(.12, 1., smoothstep(.3, 3.6, y)); roughnessFactor = .30 + .06 * line; }`);
  // 剪口：刚剪开的白茬
  g.add(new THREE.Mesh(lip(at, tops), finish(new THREE.MeshPhysicalMaterial({ envMap: env, side: THREE.DoubleSide, color: 0xe6e8ec, metalness: 1, roughness: 0.30, envMapIntensity: 0.9 }), { key: "canlip", from: 0.7, to: 1.3, shade: "\n diffuseColor.rgb *= .55 + .6 * mn(vec2(atan(vPos.x, vPos.z) * 40., 1.));" })));
  Object.assign(g.userData, { r: 1.95, reach: 2.7, rim: 4.26, floor: 1.04 * K + 0.03, spot: [-0.30, -0.40], tall: 4.0 });
}
