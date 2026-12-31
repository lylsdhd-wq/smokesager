// Lucy 桌上那只烟灰缸：哑光黑的厚方缸，四角斜切，角上各一道搁烟的槽，中间圆坑。形状在 tools/tray_lucy.py 里磨好，只存八分之一，这里翻出另外七份
import * as THREE from "three"; import { finish } from "./metal.js"; import { dust } from "./tray.js"; import { built } from "./iron.js"; import { decoded, own } from "./store.js";
const TURN = (-27 * Math.PI) / 180, K = 0.86, SIZE = { HW: 3.25 * K, SL: 0.2, CO: 1.02 * K, RIM: 1.46 * K, RT: 2.44 * K, RB: 1.97 * K, FL: 0.28 * K, NW: 0.405, ND: 0.5, NIN: 1.4 * K }, { RIM, FL: FLOOR } = SIZE; // TURN：整只转一点，右前那道槽正对着掐灭以后烟倒下去的方向。SIZE 跟 tray_lucy.py 对着：底边半宽、往里收多少、斜切掉的角、口沿、坑口、坑底、缸底、槽的半宽和深、槽从哪开始
export const loadBlock = () => decoded(own("ash.bin"), async (d) => { const [n, m] = new Uint16Array(d, 0, 2), at = 4 + n * 9 + (n & 1); return { p: new Int16Array(d, 4, n * 3), q: new Int8Array(d, 4 + n * 6, n * 3), f: new Uint16Array(d, at, m * 3) }; });
export function block(g, th, env, { p, q, f }) {
  const P = [], N = [], ix = [], n = p.length / 3, c = Math.cos(TURN), s = Math.sin(TURN), put = (to, x, y, z) => to.push(x * c - z * s, y, x * s + z * c);
  for (const [a, b, swap] of [[1, 1, 0], [1, 1, 1], [-1, 1, 0], [-1, 1, 1], [1, -1, 0], [1, -1, 1], [-1, -1, 0], [-1, -1, 1]]) {
    const base = P.length / 3, flip = (a * b < 0) !== !!swap, i0 = swap ? 2 : 0, i2 = 2 - i0;
    for (let i = 0; i < n; i++) { put(P, (a * p[i * 3 + i0]) / 8000, p[i * 3 + 1] / 8000, (b * p[i * 3 + i2]) / 8000); put(N, (a * q[i * 3 + i0]) / 127, q[i * 3 + 1] / 127, (b * q[i * 3 + i2]) / 127); }
    for (let i = 0; i < f.length; i += 3) ix.push(base + f[i], base + f[i + (flip ? 2 : 1)], base + f[i + (flip ? 1 : 2)]);
  }
  // 棱上的圆角只有半毫米，靠网格的话要好几万个面。所以网格留得粗，每个像素朝哪边由形状的公式现算（跟 tray_lucy.py 的 f 是同一条）
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, metalness: 0, envMap: env, envMapIntensity: 0.8 }); m.color.setRGB(0.0105, 0.0105, 0.0120);
  g.add(new THREE.Mesh(built(P, ix, N), finish(m, { key: "block", from: 0.6, to: 1.1, pars: `
uniform mat3 normalMatrix;
float mx(float a, float b, float r){ return min(-r, max(a, b)) + length(max(vec2(r + a, r + b), 0.)); }
float form(vec3 p){ vec2 a = abs(p.xz); if (a.y > a.x) a = a.yx; float z = p.y, k = ${(1 / Math.hypot(1, SIZE.SL)).toFixed(5)}, b = mx(mx((a.x - HW + SL * z) * k, (a.y - HW + SL * z) * k, .05), ((a.x + a.y - 2. * HW + CO) * .70711 + SL * z) * k, .06);
 b = mx(b, z - RIM, .065); float rr = length(a), s = (RT - RB) / (RIM - FL), w = mx((rr - RB - s * (z - FL)) / sqrt(1. + s * s), FL - z, .14), d = mx(b, -w, .10);
 float u = (a.x + a.y) * .70711, v = (a.x - a.y) * .70711, zb = RIM - ND + NW, c = (z < zb ? length(vec2(v, z - zb)) : abs(v)) - NW; return mx(d, -mx(c, NIN - u, .05), .09); }`.replace(/\b(HW|SL|CO|RIM|RT|RB|FL|NW|ND|NIN)\b/g, (k) => SIZE[k].toFixed(4)), shade: `
 { vec3 q = vec3(vPos.x * ${c.toFixed(6)} + vPos.z * ${s.toFixed(6)}, vPos.y, vPos.z * ${c.toFixed(6)} - vPos.x * ${s.toFixed(6)}); vec2 e = vec2(1., -1.) * max(.004, min(length(fwidth(vPos)), .05)); vec3 n = e.xyy * form(q + e.xyy) + e.yyx * form(q + e.yyx) + e.yxy * form(q + e.yxy) + e.xxx * form(q + e.xxx); n /= max(length(n), 1e-5); q -= n * clamp(form(q), -.05, .05); n = normalize(e.xyy * form(q + e.xyy) + e.yyx * form(q + e.yyx) + e.yxy * form(q + e.yxy) + e.xxx * form(q + e.xxx)); // 网格粗，先挪回真的面上再量；一个像素有多大就量多宽，棱上不碎
 normal = normalize(normalMatrix * vec3(n.x * ${c.toFixed(6)} - n.z * ${s.toFixed(6)}, n.y, n.x * ${s.toFixed(6)} + n.z * ${c.toFixed(6)})); { vec3 v = normalize(vViewPosition); float k = dot(normal, v); if (k < .06) normal = normalize(normal + v * (.06 - k)); } // 轮廓边上不许背过脸去，不然冒白点
 float big = mn3(vPos * 1.7) * .6 + mn3(vPos * 4.3 + 5.) * .4, fine = mn3(vPos * 60.); roughnessFactor = .40 + .14 * big + .05 * fine; diffuseColor.rgb *= .86 + .28 * big; } // 哑光：反光是一大片软的，略有深浅`, light: `
 { float deep = mix(1., mix(.22, 1., smoothstep(${SIZE.FL.toFixed(2)}, ${(SIZE.RIM + 0.05).toFixed(2)}, vPos.y)), smoothstep(${(SIZE.RT + 0.02).toFixed(2)}, ${(SIZE.RT - 0.08).toFixed(2)}, length(vPos.xz))) * mix(.45, 1., smoothstep(-.1, .5, vPos.y)); material.specularColor *= deep; material.diffuseColor *= deep; } // 坑里和脚边照不到什么光` })));
  // 掐灭以后烟靠在哪，是拿缸面上的点去碰的。平的地方点太稀会漏，另外撒一层密的，不画
  const R = [], T = 0.07, v = (i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]; for (let i = 0; i < ix.length; i += 3) { const [A, B, C] = [v(ix[i]), v(ix[i + 1]), v(ix[i + 2])]; if (Math.max(A[1], B[1], C[1]) < 0.4 || Math.max(A[0], B[0], C[0]) < 0.3 || Math.max(A[2], B[2], C[2]) < -0.4) continue; const e = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]), k = Math.min(60, Math.ceil(Math.max(e(A, B), e(B, C), e(C, A)) / T)); for (let a = 0; a <= k; a++) for (let b = 0; a + b <= k; b++) { const w = k - a - b; R.push(...[0, 1, 2].map((j) => (A[j] * a + B[j] * b + C[j] * w) / k)); } }
  const feel = new THREE.Mesh(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(R, 3)), new THREE.MeshBasicMaterial()); feel.visible = false; g.add(feel);
  Object.assign(g.userData, { r: 2.5, half: SIZE.HW, turn: -TURN, round: 0.05, cut: SIZE.CO, reach: 3.35, rim: RIM, floor: FLOOR + 0.005, spot: [-0.45, -0.25], tall: RIM }); dust(g, 1.5, FLOOR + 0.003);
}
