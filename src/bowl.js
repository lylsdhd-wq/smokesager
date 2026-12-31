// Lucy 的烟灰缸：圆的，深灰金属，绕着圈细细地拉过丝，沿口磨亮，沿上四个半圆的口子搁烟，里面熏黑了。比例照元梁给的图量的：高是直径的四分之一多一点，口子宽一厘米
import * as THREE from "three"; import { finish } from "./metal.js"; import { dust } from "./tray.js"; import { built } from "./iron.js"; 
const NOTCH = (18 * Math.PI) / 180, SIZE = { HW: 2.66, RIM: 1.42, WALL: 0.17, FL: 0.21, NW: 0.5, ND: 0.46 }, { HW, RIM, WALL, FL: FLOOR, NW, ND } = SIZE; // NOTCH：第一个口子朝哪，正对着掐灭以后烟倒下去的方向。SIZE：外圈半径、高、壁厚、缸底、口子的半径和深
export function bowl(g, th, env) {
  // 剖面从外底往上翻过沿口再到缸底，转一圈；到了口子那里就压低。靠近口子的竖线跟口子平行走，边才是直的
  const arc = (x, y, r, a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return [x + r * Math.cos(t), y + r * Math.sin(t)]; }), Q = Math.PI / 2, IN = HW - WALL, up = [0.32, 0.6, 0.85, 0.95, 1.05, 1.15, 1.25, 1.33], zb = RIM - ND + NW;
  const prof = [[2.3, 0], ...arc(HW - 0.15, 0.15, 0.15, -Q, 0), ...up.map((y) => [HW, y]), ...arc(HW - 0.045, RIM - 0.045, 0.045, 0, Q, 4), ...arc(IN + 0.045, RIM - 0.045, 0.045, Q, 2 * Q, 4), ...[...up].reverse().filter((y) => y > 0.55).map((y) => [IN, y]), ...arc(IN - 0.3, FLOOR + 0.3, 0.3, 0, -Q), [1.6, FLOOR], [0.8, FLOOR], [0, FLOOR]];
  const half = [0, 0.065, 0.13, 0.19, 0.25, 0.305, 0.355, 0.4, 0.434, 0.46, 0.483, 0.495, 0.5, 0.505, 0.52, 0.56, 0.64], across = [...half.slice(1).reverse().map((d) => -d), ...half], cols = [], P = [], ix = [], n = prof.length;
  for (let k = 0; k < 4; k++) { const q = NOTCH + k * Q; for (const d of across) cols.push([(r) => q + Math.asin(d / Math.max(r, 2.2)), d]); for (let i = 1; i < 17; i++) cols.push([(r) => { const e = Math.asin(0.64 / Math.max(r, 2.2)); return q + e + ((Q - 2 * e) * i) / 17; }, 9]); } cols.push([(r) => cols[0][0](r) + 4 * Q, cols[0][1]]);
  for (const [at, d] of cols) { const top = Math.abs(d) < NW ? zb - Math.sqrt(NW * NW - d * d) : 9; for (const [r, y] of prof) { const a = at(r); P.push(Math.cos(a) * r, r > 2.3 ? Math.min(y, top) : y, Math.sin(a) * r); } }
  for (let i = 0; i + 1 < cols.length; i++) for (let j = 0; j + 1 < n; j++) { const a = i * n + j, b = a + n; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  // 棱上的圆角只有半毫米，靠网格的话要好几万个面。所以网格留得粗，每个像素朝哪边由形状的公式现算
  const C = Math.cos(NOTCH - Q / 2).toFixed(6), S = Math.sin(NOTCH - Q / 2).toFixed(6); // 公式里口子在对角线上，转过去对齐
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.4, metalness: 1, envMap: env, envMapIntensity: 0.8 }), grad = "e.xyy * form(q + e.xyy) + e.yyx * form(q + e.yyx) + e.yxy * form(q + e.yxy) + e.xxx * form(q + e.xxx)";
  g.add(new THREE.Mesh(built(P, ix), finish(m, { key: "bowl", from: 0.7, to: 1.3, pars: `
uniform mat3 normalMatrix;
float mx(float a, float b, float r){ return min(-r, max(a, b)) + length(max(vec2(r + a, r + b), 0.)); }
float form(vec3 p){ float rr = length(p.xz), b = mx(mx(rr - HW, p.y - RIM, .05), -p.y, .15), d = mx(b, -mx(rr - HW + WALL, FL - p.y, .30), .05), zb = RIM - ND + NW; vec2 v = (abs(p.x) - abs(p.z)) * vec2(.70711); return mx(d, -((p.y < zb ? length(vec2(v.x, p.y - zb)) : abs(v.x)) - NW), .04); }`.replace(/\b(HW|RIM|WALL|FL|NW|ND)\b/g, (k) => SIZE[k].toFixed(4)), shade: `
 float inn, lip; { vec3 q = vec3(vPos.x * ${C} + vPos.z * ${S}, vPos.y, vPos.z * ${C} - vPos.x * ${S}); float px = max(length(vViewPosition) * .00052, .008); vec2 e = vec2(1., -1.) * max(.012, min(1.6 * px, .06)); vec3 n = ${grad}; n /= max(length(n), 1e-5); q -= n * clamp(form(q), -.05, .05); n = normalize(${grad}); // 网格粗，先挪回真的面上再量；一个像素有多大就量多宽，棱上不碎
 float rr = length(vPos.xz), a = atan(vPos.z, vPos.x); inn = smoothstep(${(HW - 0.1).toFixed(3)}, ${(HW - 0.2).toFixed(3)}, rr); lip = smoothstep(.075, .01, ${RIM.toFixed(3)} - vPos.y) * (1. - .5 * inn);
 // 拉丝绕着圈走：一道一道很长、很细，把灯竖着拉开
 float far = smoothstep(.030, .008, px), wall = 1. - abs(n.y), b1 = mn(vec2(a * 7., q.y * 70.)) - .5, b2 = mn(vec2(a * 16. + 3., q.y * 170.)) - .5, big = mn3(vPos * 1.3) * .6 + mn3(vPos * 3.7 + 5.) * .4, fine = mn3(vPos * 70.) - .5; float brush = (b1 * .45 + b2 * .7) * far * wall;
 n = normalize(n + vec3(0., brush * .10, 0.)); normal = normalize(normalMatrix * vec3(n.x * ${C} - n.z * ${S}, n.y, n.x * ${S} + n.z * ${C}));
 { vec3 v = normalize(vViewPosition); float k = dot(normal, v); if (k < .06) normal = normalize(normal + v * (.06 - k)); } // 轮廓边上不许背过脸去，不然冒白点
 diffuseColor.rgb = vec3(.108, .118, .134) * (.86 + .28 * big + .10 * brush + .16 * fine * far); roughnessFactor = .40 + .07 * big;
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.34, .36, .39), lip * smoothstep(.45, .85, abs(n.y) + .35)); roughnessFactor = mix(roughnessFactor, .36, lip); // 沿口常碰，磨亮了
 float soot = inn * smoothstep(${RIM.toFixed(3)}, ${(RIM - 0.35).toFixed(3)}, vPos.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .018, .016) * (.6 + .8 * big), soot); roughnessFactor = mix(roughnessFactor, .62, soot); metalnessFactor = mix(1., .35, soot); }`, light: `
 { float deep = mix(1., mix(.16, .8, smoothstep(${FLOOR.toFixed(2)}, ${RIM.toFixed(2)}, vPos.y)), inn) * mix(.18, 1., smoothstep(.0, .22, vPos.y + inn)); material.specularColor *= deep; material.diffuseColor *= deep; } // 里面和脚边照不到什么光`, after: `
 { vec3 U = normalize(normalMatrix * vec3(0., 1., 0.)), S = pointLights[0].position + vViewPosition, H = normalize(normalize(S) + normalize(vViewPosition)), a = normal - U * dot(normal, U), b = H - U * dot(H, U); float wall = smoothstep(.75, .95, length(a)), k = max(dot(normalize(a + 1e-5), normalize(b)), 0.); outgoingLight += diffuseColor.rgb * pointLights[0].color / dot(S, S) * wall * (1. - inn) * (1.7 * pow(k, 14.) + 1.6 * pow(k, 70.)) * mix(.3, 1., smoothstep(.0, .3, vPos.y)); } // 拉丝把太阳竖着拉成一条宽宽的软光` })));
  // 掐灭以后烟靠在哪，是拿缸面上的点去碰的。平的地方点太稀会漏，另外撒一层密的，不画
  const R = [], T = 0.07, v = (i) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]; for (let i = 0; i < ix.length; i += 3) { const [A, B, C] = [v(ix[i]), v(ix[i + 1]), v(ix[i + 2])]; if (Math.max(A[1], B[1], C[1]) < 0.4 || Math.max(A[0], B[0], C[0]) < 0.3 || Math.max(A[2], B[2], C[2]) < -0.4) continue; const e = (u, w) => Math.hypot(u[0] - w[0], u[1] - w[1], u[2] - w[2]), k = Math.min(60, Math.ceil(Math.max(e(A, B), e(B, C), e(C, A)) / T)); for (let a = 0; a <= k; a++) for (let b = 0; a + b <= k; b++) { const w = k - a - b; R.push(...[0, 1, 2].map((j) => (A[j] * a + B[j] * b + C[j] * w) / k)); } }
  const feel = new THREE.Mesh(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(R, 3)), new THREE.MeshBasicMaterial()); feel.visible = false; g.add(feel);
  Object.assign(g.userData, { r: HW, cut: -1, reach: HW, rim: RIM, floor: FLOOR + 0.005, spot: [-0.45, -0.25], tall: RIM }); dust(g, 1.7, FLOOR + 0.003); // cut 写负数：影子按圆的算
}
