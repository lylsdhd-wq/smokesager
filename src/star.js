// Lucy 的打火机：侧面一根竖滚轮，盖子往左掀，银框里嵌着一块星空蓝漆。形状是 Blender 里搭好的（tools/lighter_lucy.py → assets/lucy/star.bin），
//   这里只管上材质、动起来、出火。对外的样子跟 lighter.js 那只一样，scene.js 不用分两套写
import * as THREE from "three";
import { finish } from "./metal.js"; import { color, free, gather } from "./tex.js"; import { decoded, own } from "./store.js";

const W = 4.22, H = 7.05, D = 1.24, SEAM = 5.42, PIN = [0.15 - W / 2, SEAM], OPEN = 1.36; // 厘米；盖子绕左边的销子转 78 度
const ROLL = { x: 3.797 - W / 2, z: 0.196, r: 0.418, y0: 2.27, y1: 5.40 };

export function read(buf) {
  const v = new DataView(buf), n = v.getUint32(0, true), { parts, win } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let o = 4 + n;
  const out = parts.map(([group, kind, verts, tris]) => { const p = new Int16Array(buf, o, verts * 3); o += verts * 6; o += -o & 3; const q = new Int8Array(buf, o, verts * 4); o += verts * 4; const ix = new Uint16Array(buf, o, tris); o += tris * 2; o += -o & 3; return { group, kind, p, q, ix }; });
  if (o !== buf.byteLength) throw Error("star.bin 数据损坏"); return { parts: out, win };
}
export async function loadStar() { const [neb, sky, mesh] = await gather([color("neb"), color("stars", { aniso: 8 }), decoded(own("star.bin"), read)]); return { star: true, neb, sky, mesh, sheen: { value: 0.62 }, glow: { value: 1 } }; }

// 斜纹：窗角那块三角、侧面下半截那块方的。照尺寸现算，放多大都是利的
const edges = (P) => `vec3[${P.length}](${P.map(([x, y], i) => { const [a, b] = P[(i + 1) % P.length], l = Math.hypot(a - x, b - y), nx = (b - y) / l, ny = (x - a) / l; return `vec3(${nx.toFixed(4)},${ny.toFixed(4)},${(nx * x + ny * y).toFixed(4)})`; }).join(",")})`; // 逆时针，法线朝外
const TRI = [[0.19, 0.19], [0.94, 0.19], [0.19, 1.15]], SIDE = [[0.15, 0.3], [D - 0.15, 0.3], [D - 0.15, 1.9], [0.15, 1.9]];
const RIDGE = `
vec2 ridge(vec2 p, vec3 e0, vec3 e1, vec3 e2, vec3 e3, vec2 dir, float px){ // 返回往哪边斜、斜多少
 vec4 d = vec4(dot(p, e0.xy) - e0.z, dot(p, e1.xy) - e1.z, dot(p, e2.xy) - e2.z, dot(p, e3.xy) - e3.z); float m = max(max(d.x, d.y), max(d.z, d.w)); if (m > .02) return vec2(0.);
 vec2 n = m == d.x ? e0.xy : m == d.y ? e1.xy : m == d.z ? e2.xy : e3.xy; float in_ = smoothstep(-.006, -.03, m), t = dot(p, dir) / .060, k = 1. - smoothstep(.22, .55, px / .060);
 return dir * sin(6.2832 * t) * .62 * in_ * k - n * .75 * exp(-pow((m + .008) / .009, 2.)) * k; }`;

// 银：平面顺着一个方向拉丝，在着色器里现算；圆角和倒角不拉，磨亮。lay：丝的方向，"y" 竖着，"x" 横着
function silver(T, env, { key, lay = "y", tint = 0xe9ebee, rough = 0.20, cut = false } = {}) {
  const [a, b, c] = edges(TRI).match(/vec3\([-\d., ]+\)/g), [e, f, g, h] = edges(SIDE).match(/vec3\([-\d., ]+\)/g);
  const m = finish(new THREE.MeshPhysicalMaterial({ color: tint, metalness: 1, roughness: rough, envMap: env, envMapIntensity: 0.62 }), { key: "star-" + key, from: 0.86, to: 1.6,
    vpars: "\nvarying vec3 vNo, vAx, vAy, vAz;", vertex: "\n vNo = normal; vAx = normalMatrix * vec3(1., 0., 0.); vAy = normalMatrix * vec3(0., 1., 0.); vAz = normalMatrix * vec3(0., 0., 1.);",
    pars: `
varying vec3 vNo, vAx, vAy, vAz; uniform float uSheen;
float fan(vec3 V, vec3 L, vec3 N, vec3 G, vec3 C, float j, float at, float ac){ vec3 h = normalize(V + L); float t = dot(h, G) / at, c = dot(h, C) / ac + j, n = max(dot(h, N), .05); return exp(-(t * t + c * c) / (n * n)); }${cut ? RIDGE : ""}`,
    shade: `
 vec3 no = normalize(vNo), an = abs(no), gN = normalize(vNormal), gT, gB; float gm = smoothstep(.990, .9995, max(an.x, max(an.y, an.z))), sheen = 0.; vec2 q; float px = max(length(dFdx(vPos)), length(dFdy(vPos)));
 if (an.z > an.x && an.z > an.y) { q = ${lay === "y" ? "vPos.yx" : "vPos.xy"}; gT = ${lay === "y" ? "vAy" : "vAx"}; gB = ${lay === "y" ? "vAx" : "vAy"}; } else if (an.x > an.y) { q = ${lay === "y" ? "vPos.yz" : "vPos.zy"}; gT = ${lay === "y" ? "vAy" : "vAz"}; gB = ${lay === "y" ? "vAz" : "vAy"}; } else { q = vPos.xz; gT = vAx; gB = vAz; } gT = normalize(gT); gB = normalize(gB);
 if (gm > .01) { sheen = hair(q, px) * .95 + hair(q * vec2(.35, .32) + 3.7, px * .32) * .8; normal = normalize(normal + gB * sheen * .085 * gm); roughnessFactor = mix(roughnessFactor * .55, .30, gm); diffuseColor.rgb *= 1. + sheen * .15 * gm; } else roughnessFactor *= .55;
 ${cut ? `if (gm > .9 && vPos.y < 2.2) { vec2 s; vec3 u; if (an.z > .9) { u = vAx * sign(no.z); s = ridge(vec2(vPos.x * sign(no.z) + ${(W / 2).toFixed(3)}, vPos.y), ${a}, ${b}, ${c}, ${c}, vec2(.7834, .6215), px); } else { u = -vAz * sign(no.x); s = ridge(vec2(${(D / 2).toFixed(3)} - vPos.z * sign(no.x), vPos.y), ${e}, ${f}, ${g}, ${h}, vec2(.7071, .7071), px); }
  float l = dot(s, s); if (l > 0.) { normal = normalize(normal + normalize(u) * s.x + normalize(vAy) * s.y); float k = min(1., l * 3.); gm *= 1. - .8 * k; roughnessFactor = mix(roughnessFactor, .24, k); } }` : ""}`,
    after: `
 if (gm > .01) { vec3 V = normalize(vViewPosition); float j = sheen * .5, s = 1.05 * fan(V, vec3(-0.5994, 0.4834, 0.6380), gN, gT, gB, j, .085, .50) + .80 * fan(V, vec3(0.6459, 0.2936, 0.7047), gN, gT, gB, j, .075, .50) + .55 * fan(V, vec3(0.0480, 0.8160, 0.5760), gN, gT, gB, j, .10, .45) + .60 * fan(V, vec3(-0.9477, 0.1692, 0.2708), gN, gT, gB, j, .07, .55) + .60 * fan(V, vec3(0.9755, 0.1219, 0.1829), gN, gT, gB, j, .07, .55); outgoingLight = mix(outgoingLight, outgoingLight * .80 + diffuseColor.rgb * s * uSheen * .85, gm); }` });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.uSheen = T.sheen; }; return m;
}
const plain = (env, o, key) => finish(new THREE.MeshPhysicalMaterial({ metalness: 1, envMap: env, envMapIntensity: 0.62, ...o }), { key: "star-" + key, from: 0.86, to: 1.6 });

// 漆：星空沉在底下，上面一层亮的清漆。斜着看，银河比星星错开得多，就看得出深浅
function lacquer(T, env) {
  const m = finish(new THREE.MeshPhysicalMaterial({ map: T.sky, roughness: 0.55, specularIntensity: 0, clearcoat: 1, clearcoatRoughness: 0.035, envMap: env, envMapIntensity: 0.62 }), { key: "star-sky", from: 0.9, to: 1.7, vpars: "\nvarying vec3 vAx, vAy;", vertex: "\n vAx = normalMatrix * vec3(normal.z, 0., 0.); vAy = normalMatrix * vec3(0., 1., 0.);", pars: "\nvarying vec3 vAx, vAy; uniform float uGlow; uniform sampler2D uNeb;",
    after: "\n outgoingLight += lit * uGlow;" });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.uGlow = T.glow; s.uniforms.uNeb = { value: T.neb }; s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `
 vec3 tV = normalize(vViewPosition), tN = normalize(vNormal); float nv = max(dot(tV, tN), .28); vec2 sl = -vec2(dot(tV, normalize(vAx)) / ${W.toFixed(3)}, -dot(tV, normalize(vAy)) / ${H.toFixed(3)}) / nv;
 vec3 lit = texture2D(uNeb, vMapUv + sl * .095).rgb + texture2D(map, vMapUv + sl * .035, -.6).rgb * 1.25; diffuseColor.rgb = lit * .55;`); }; return m;
}
function pane(P, side) { // 窗里那块漆
  const g = new THREE.ShapeGeometry(new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y)))), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, (side > 0 ? p.getX(i) : -p.getX(i)) / W + 0.5, p.getY(i) / H); // 背面是同一片天，左右反过来
  if (side < 0) g.rotateY(Math.PI); g.translate(0, 0, side * (D / 2 - 0.012)); return g;
}
function roller() { // 滚轮：两头光的，中间一道道斜纹。纹是真的刻进去的
  const { r, y0, y1 } = ROLL, n = 27 * 8, L = y1 - y0, cap = 0.47, rows = [[0, r - 0.035], [0.008, r - 0.014], [0.026, r], [0.034, r], [cap - 0.058, r], [cap - 0.05, r], [cap - 0.044, r - 0.012], [cap - 0.040, r - 0.016], [cap - 0.026, r - 0.016], [cap - 0.018, r - 0.004]].map(([y, a]) => [y, a, 0]), K = 44, mid = []; for (let i = 0; i <= K; i++) { const y = cap + ((L - 2 * cap) * i) / K; mid.push([y, r - 0.004, Math.min(1, Math.min(y - cap, L - cap - y) / 0.02)]); }
  const all = [...rows, ...mid, ...rows.map(([y, a]) => [L - y, a, 0]).reverse()], p = [], ix = [];
  for (const [y, a, k] of all) for (let j = 0; j < n; j++) { const t = (j / n - ((y - cap) * 10.2) / 27) * 2 * Math.PI, g = Math.abs(((j / 8) % 1) - 0.5) * 2, /* 网格跟着斜纹一起拧，一圈圈不用很密也是利的 */ R = a + k * (0.004 - 0.040 * g ** 1.9); p.push(Math.cos(t) * R, y - L / 2, -Math.sin(t) * R); }
  for (let i = 0; i + 1 < all.length; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + ((j + 1) % n); ix.push(a, b, b + n, a, b + n, a + n); }
  for (const s of [0, all.length - 1]) { const c = p.length / 3; p.push(0, all[s][0] - L / 2, 0); for (let j = 0; j < n; j++) { const a = s * n + j, b = s * n + ((j + 1) % n); s ? ix.push(c, a, b) : ix.push(c, b, a); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function grinder() { // 压杆底下那只黑轮子，蹭火石的
  const n = 44 * 4, K = 40, h = 0.59, p = [], ix = []; for (let i = 0; i <= K; i++) for (let j = 0; j < n; j++) { const t = (j / n) * 2 * Math.PI, k = 0.5 + 0.5 * Math.cos(t * 44), v = 0.5 + 0.5 * Math.cos((i / K) * 2 * Math.PI * 10), R = 0.345 - 0.022 * (1 - k * v); p.push(Math.cos(t) * R, (i / K - 0.5) * h, -Math.sin(t) * R); }
  for (let i = 0; i < K; i++) for (let j = 0; j < n; j++) { const a = i * n + j, b = i * n + ((j + 1) % n); ix.push(a, b, b + n, a, b + n, a + n); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

export function buildStar(T, env) {
  const group = new THREE.Group(), inner = new THREE.Group(), lid = new THREE.Group(), lidIn = new THREE.Group(); inner.position.y = -H / 2; group.add(inner); lid.position.set(...PIN, 0); lidIn.position.copy(lid.position).negate(); lid.add(lidIn); inner.add(lid);
  const M = { frame: silver(T, env, { key: "frame", cut: true }), burner: silver(T, env, { key: "burner", lay: "x", tint: 0xdfe1e4, rough: 0.24 }), inside: silver(T, env, { key: "inside", tint: 0x8f8a82, rough: 0.34 }), slot: plain(env, { color: 0x77787b, roughness: 0.42 }, "slot"), dark: plain(env, { color: 0x17181a, roughness: 0.42, side: THREE.DoubleSide }, "dark"), brass: plain(env, { color: 0xcf9d55, roughness: 0.24 }, "brass"), roll: plain(env, { color: 0xdcdee1, roughness: 0.22, envMapIntensity: 0.8 }, "roll"), sky: lacquer(T, env) };
  const add = (g, m, p = inner) => { const o = new THREE.Mesh(g, m); p.add(o); return o; }, solid = [];
  for (const { group: g, kind, p, q, ix } of T.mesh.parts) { const b = new THREE.BufferGeometry(), f = new Float32Array(p.length), n = new Float32Array((q.length / 4) * 3); for (let i = 0; i < p.length; i++) f[i] = (p[i] / 32767) * 8; for (let i = 0; i < q.length / 4; i++) { const x = q[i * 4], y = q[i * 4 + 1], z = q[i * 4 + 2], l = Math.hypot(x, y, z) || 1; n.set([x / l, y / l, z / l], i * 3); } b.setAttribute("position", new THREE.BufferAttribute(f, 3)); b.setAttribute("normal", new THREE.BufferAttribute(n, 3)); b.setIndex(new THREE.BufferAttribute(ix.slice(), 1)); solid.push(add(b, M[kind], g === "lid" ? lidIn : inner)); }
  for (const [g, side, P] of T.mesh.win) solid.push(add(pane(P, side), M.sky, g === "lid" ? lidIn : inner));
  const stand = new THREE.Group(), wheel = new THREE.Group(); stand.position.set(ROLL.x, (ROLL.y0 + ROLL.y1) / 2, ROLL.z); stand.rotation.x = -Math.PI / 2; stand.add(wheel); inner.add(stand); // wheel 转的是 rotation.z，跟老打火机一样，只是立起来了
  const drum = add(roller(), M.roll, wheel); drum.rotation.x = Math.PI / 2; const grind = add(grinder(), M.dark, wheel); grind.rotation.x = Math.PI / 2; grind.position.set(3.70 - W / 2 - ROLL.x, 0.196 - 0.02, SEAM + 0.625 - stand.position.y);
  const own_ = new Map(); group.traverse((o) => { if (o.material?.envMap) own_.set(o.material, o.material.envMapIntensity); });
  let lidAt = 0, lidGo = 0, lidV = 0; const turn = () => { lid.rotation.z = lidAt * OPEN; }, front = solid.filter((o) => o.material === M.frame || o.material === M.sky);
  const me = {
    hit: null, group, wheel, parts: [...solid, drum], rub: [drum, grind], voice: "cling", flame: buildTwin(), size: { w: W, h: H, d: D, split: SEAM }, frame: { open: { h: 14.2, w: 9.6, x: -0.75, y: 1.7 }, shut: { h: 10.4, w: 7.2, x: 0, y: 0 } }, stand: { x: -0.56, rise: 0.775, frame: { h: 11.4, w: 8.0, x: 0.05, y: 0.55 } }, // 点烟时立在地上，不悬着：烟跟着抬高 rise，镜头照 frame 取景
    body: front[0], lidOut: front.find((o) => o.parent === lidIn), get open() { return lidGo > 0.5; }, get gap() { return lidAt; },
    drop() { group.removeFromParent(); me.flame.removeFromParent(); me.flame.geometry.dispose(); me.flame.material.dispose(); group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); free(T.sky); free(T.neb); },
    lit(k) { for (const [m, v] of own_) m.envMapIntensity = v * k; T.sheen.value = 0.62 * k; T.glow.value = 0.42 + 0.20 * k; },
    set(v) { lidGo = v; lidV = v ? 7 : -5; }, snap(v) { lidGo = lidAt = v; lidV = 0; turn(); },
    wick(v) { return inner.localToWorld(v.set(1.5 - W / 2, 6.60 + 0.42, 0)); }, spark(v) { return inner.localToWorld(v.set(3.30 - W / 2, SEAM + 1.0, 0.12)); },
    step(dt) { const s = dt / 1000; if (Math.abs(lidGo - lidAt) + Math.abs(lidV) < 0.002) { lidAt = lidGo; return false; } lidV += ((lidGo - lidAt) * 300 - lidV * 15) * s; lidAt += lidV * s; if (lidAt < 0) { lidAt = 0; if (lidV < -0.35) me.hit?.(false, -lidV); lidV *= -0.16; } if (lidAt > 1) { lidAt = 1; if (lidV > 0.35) me.hit?.(true, lidV); lidV *= -0.26; } turn(); return true; },
  };
  me.lit(1); return me;
}

// 两股黄焰：根上是分开的两小截蓝，往上并成一朵软的黄火。单位厘米，y = 0 在火口下面一点
export function buildTwin() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: { value: 0 }, uOn: { value: 0 }, uLean: { value: 0 }, uPull: { value: 0 } },
    vertexShader: "varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(float n){ return fract(sin(n * 127.1) * 43758.5453); } float n1(float x){ float i = floor(x), f = x - i; f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f) - .5; }
float melt(float a, float b, float k){ float t = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, t) - k * t * (1. - t); }
float jet(vec2 p, float s, float top){ // 一股：细细地出来，鼓一下，收尖
 float q = clamp((p.y - .10) / (top - .10), 0., 1.), c = s * .17 * (1. - smoothstep(.10, .62, q)), w = (.075 + .20 * smoothstep(0., .34, q)) * pow(1. - q, .62) + .004; return max(abs(p.x - c) - w, p.y - top); }
void main(){
 float x = v.x, y = v.y, t = uT, on = clamp(uOn, 0., 1.3), up = max(y - .5, 0.), gust = n1(t * .8) + .5 * n1(t * 2.1 + 7.);
 x -= up * up * (.050 * gust + .012 * sin(t * 3.1)) + up * (.022 * sin(y * 2.4 - t * 8.) + .014 * sin(y * 4.6 - t * 13.7 + 1.)) + uLean * up * up * .30;
 float A = .25 + (2.55 + .20 * n1(t * 2.7 + 3.) + .08 * n1(t * 7.3)) * on, B = .25 + (2.25 + .22 * n1(t * 3.3 + 19.) + .08 * n1(t * 8.1 + 5.)) * on, e = melt(jet(vec2(x, y), -1., A), jet(vec2(x, y), 1., B), .16), soft = max(fwidth(x), .006), q = clamp((y - .2) / max(A - .2, .05), 0., 1.);
 float body = smoothstep(soft + .014, -soft - .020, e) * smoothstep(.02, .10, y), deep = clamp(-e / .20, 0., 1.);
 float glow = smoothstep(.34, 1.02, y + .10 * n1(t * 4. + 11.)); // 0 是根上透明那截，1 是亮黄的
 vec3 hot = mix(vec3(.10, .05, .03), vec3(1.15, .42, .07), smoothstep(0., .40, glow)); hot = mix(hot, vec3(1.95, 1.18, .24), smoothstep(.25, .80, glow)); hot = mix(hot, vec3(2.45, 1.92, .80), smoothstep(.55, 1., glow) * smoothstep(.15, .85, deep) * (1. - .45 * smoothstep(.55, 1., q)));
 hot = mix(hot, vec3(1.40, .56, .07), (1. - smoothstep(0., .30, deep)) * .75 * glow); float solid = mix(.12, .93, smoothstep(.10, .85, glow)); vec3 c = hot * body * mix(.35, 1., glow);
 float low = smoothstep(.98, .30, y) * smoothstep(.06, .18, y); c += vec3(.030, .15, .66) * (exp(-pow((e + .012) / .034, 2.)) * 1.05 + body * .16) * low * min(on, 1.);
 vec2 g = vec2(x * 1.05, (y - .2 - A * .46) * .66); c += vec3(.85, .30, .06) * (.080 * exp(-dot(g, g) * 2.3) + .09 * exp(-max(e, 0.) * 9.5) * glow * smoothstep(1.08, .82, q)) * min(on, 1.);
 vec2 edge = smoothstep(vec2(1.7, 4.4), vec2(1.2, 3.6), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .12, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4).translate(0, 2.2, 0), m); o.renderOrder = 8; o.visible = false; return o;
}
