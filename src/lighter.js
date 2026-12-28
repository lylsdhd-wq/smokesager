// A flip-top windproof lighter in the same theme. 57 x 38 x 13 mm, five-barrel hinge, sixteen-hole chimney.
import * as THREE from "three";
import { ringOf, Mesher } from "./geo.js";
import { color, free } from "./tex.js"; import { starPath } from "./print.js";

export const LW = 3.8, LH = 5.7, LD = 1.3, SPLIT = 3.52;
const P = 2 * (LW + LD), SH = LH + 0.5, R = 0.24;

function shell(rows, { inside = false, capTop = false, capBottom = false, inset = 0 } = {}) {
  const M = new Mesher(), s = inside ? -1 : 1, base = ringOf(LW, LD, inset, R, false); let prev = null, last;
  const chrome = (x, z) => [(x + LW) / (P * 1.2), 0.25 / SH];
  for (const [y, off, ny] of rows) {
    const k = Math.sqrt(1 - ny * ny), cur = base.map((p) => M.v(p.x - p.nx * off, y, p.z - p.nz * off, p.nx * k * s, ny * s, p.nz * k * s, p.u / P, 1 - (LH - y) / SH, p.nz, 0, -p.nx));
    if (prev) for (let i = 0; i + 1 < cur.length; i++) inside ? M.quad(prev[i], cur[i], cur[i + 1], prev[i + 1]) : M.quad(prev[i], prev[i + 1], cur[i + 1], cur[i]);
    prev = cur; last = [y, off];
  }
  const cap = (row, up) => { const [y, off] = row, d = (up ? 1 : -1) * s, ids = base.map((p) => { const x = p.x - p.nx * off, z = p.z - p.nz * off, [u, v] = chrome(x, z); return M.v(x, y, z, 0, d, 0, u, v, 1, 0, 0); }), [u, v] = chrome(0, 0), m = M.v(0, y + (up ? 0.03 : 0), 0, 0, d, 0, u, v, 1, 0, 0); for (let i = 0; i + 1 < ids.length; i++) (d > 0) ? M.tri(m, ids[i], ids[i + 1]) : M.tri(m, ids[i + 1], ids[i]); };
  if (capTop) cap(last, true); if (capBottom) cap(rows[0], false);
  return M.build();
}

// 外壳是离线做好的深雕（zip-c 颜色、zip-d 斜率/粗糙度/珐琅层，crown-* 是王冠徽章）。学高级款的做法：正面不印人，
//   用她卡上那圈银框做深雕窗格，银熏黑底，窗里是放射机刻纹盖透明冰蓝珐琅，王冠是贴上去的立体金属（镶过冰晶，元梁嫌廉价，拿掉了）；背面只刻签名和标志。
export async function loadLighter(U, th) { const star = th.emblem === "star", [map, [normal, orm], crown, [crownN, crownO], [steelN, steelO]] = await Promise.all([color("zip-c"), U.relief("zip-d"), star ? null : color("crown-c"), star ? [] : U.relief("crown-d"), U.relief("steel-d")]); return { star, map, normal, orm, crown, crownN, crownO, steelN, steelO }; }
// 立体的胖星星：一圈圈往里收、往上鼓
function puffy(r, h, turn = 0.16) {
  const ring = starPath(r, turn, 9), n = ring.length, K = 14, p = [], ix = []; for (let k = 0; k <= K; k++) { const t = Math.cos((k / K) * Math.PI * 0.5) ** 0.72, z = h * Math.sin((k / K) * Math.PI * 0.5) ** 0.92; for (const [x, y] of ring) p.push(x * t, -y * t, z); }
  for (let k = 0; k < K; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + ((i + 1) % n); ix.push(a, a + n, b, b, a + n, b + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

export function buildLighter(T, env) { // env：金属专用的灯
  const group = new THREE.Group(), inner = new THREE.Group(); inner.position.y = -LH / 2; group.add(inner);
  const skin = new THREE.MeshPhysicalMaterial({ map: T.map, normalMap: T.normal, normalScale: new THREE.Vector2(1.0, 1.0), roughness: 1, metalness: 1, roughnessMap: T.orm, clearcoat: 1, clearcoatMap: T.orm, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 0.62 }), brushed = { normalMap: T.steelN, normalScale: new THREE.Vector2(0.07, 0.07), roughnessMap: T.steelO, metalness: 1, envMap: env, envMapIntensity: 0.62 }, steel = new THREE.MeshStandardMaterial({ ...brushed, color: 0xe6eaf0, roughness: 0.95 }), dull = new THREE.MeshStandardMaterial({ ...brushed, color: 0xb9c0ca, roughness: 1.3 }), soot = new THREE.MeshStandardMaterial({ color: 0x2b2522, roughness: 1 });
  const TILE = 4.8, perCm = (g) => { const u = g.attributes.uv, kind = g.type, k = kind === "ExtrudeGeometry" ? [1, 1] : kind === "BoxGeometry" ? [1.2, 1.2] : kind === "CylinderGeometry" ? [0.6, 0.5] : [P, SH]; if (!g.userData.cm) { g.userData.cm = true; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * k[0]) / TILE, (u.getY(i) * k[1]) / TILE); } return g; };
  const add = (g, m, p = inner, x = 0, y = 0, z = 0) => { if (m === steel || m === dull) perCm(g); const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
  const body = add(shell([[0, 0.05, -0.7], [0.05, 0, 0], [SPLIT - 0.02, 0, 0], [SPLIT, 0.02, 0.7]], { capBottom: true }), skin);
  add(shell([[1.5, 0, 0], [SPLIT, 0, 0]], { inset: 0.06, inside: true }), dull);
  const lid = new THREE.Group(), lidIn = new THREE.Group(); lid.position.set(-LW / 2 - 0.02, SPLIT + 0.01, 0); lidIn.position.copy(lid.position).negate(); lid.add(lidIn); inner.add(lid);
  const round = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 2) * (i / 5), r = 0.17; return [LH - r + Math.sin(a) * r, r * (1 - Math.cos(a)), Math.sin(a)]; });
  const lidOut = add(shell([[SPLIT + 0.02, 0.02, -0.7], [SPLIT + 0.04, 0, 0], ...round], { capTop: true }), skin, lidIn);
  add(shell([[SPLIT + 0.02, 0, 0], [LH - 0.2, 0, 0], [LH - 0.08, 0.1, 0.8]], { inset: 0.07, inside: true, capTop: true }), dull, lidIn);
  for (let i = 0; i < 5; i++) { const h = add(new THREE.CylinderGeometry(0.075, 0.075, 0.19, 14), steel, i % 2 ? lid : inner, i % 2 ? 0 : -LW / 2 - 0.02, i % 2 ? 0 : SPLIT + 0.01, (i - 2) * 0.2); h.rotation.x = Math.PI / 2; }
  // insert
  add(shell([[1.4, 0, 0], [SPLIT + 0.1, 0, 0], [SPLIT + 0.13, 0.04, 0.8]], { inset: 0.075, capTop: true }), steel);
  const y0 = SPLIT + 0.13, wall = new THREE.Shape(); wall.moveTo(-1.08, 0); wall.lineTo(-1.08, 1.24); wall.quadraticCurveTo(-1.08, 1.38, -0.94, 1.38); wall.lineTo(0.62, 1.38); wall.quadraticCurveTo(0.76, 1.38, 0.76, 1.24); wall.lineTo(0.76, 0.86); wall.quadraticCurveTo(0.8, 0.74, 1.0, 0.74); wall.lineTo(1.42, 0.74); wall.quadraticCurveTo(1.56, 0.74, 1.56, 0.58); wall.lineTo(1.56, 0);
  for (const [y, xs] of [[0.32, [-0.68, -0.16, 0.36]], [0.7, [-0.42, 0.1]], [1.08, [-0.68, -0.16, 0.36]]]) for (const x of xs) { const h = new THREE.Path(); h.absarc(x, y, 0.145, 0, Math.PI * 2); wall.holes.push(h); }
  const wg = new THREE.ExtrudeGeometry(wall, { depth: 0.04, bevelEnabled: false, curveSegments: 14 }); for (const z of [0.42, -0.46]) add(wg, steel, inner, 0, y0, z); add(new THREE.BoxGeometry(0.04, 1.24, 0.86), steel, inner, -1.06, y0 + 0.62, 0); add(new THREE.BoxGeometry(0.04, 0.6, 0.86), steel, inner, 0.74, y0 + 1.06, 0);
  const star = new THREE.Shape(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2, r = i % 2 ? 0.35 : 0.315; star[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
  const wheel = add(new THREE.ExtrudeGeometry(star, { depth: 0.46, bevelEnabled: false }).translate(0, 0, -0.23), new THREE.MeshStandardMaterial({ color: 0x7d858f, metalness: 0.9, roughness: 0.42, flatShading: true }), inner, 1.13, y0 + 0.62, 0);
  const pin = add(new THREE.CylinderGeometry(0.07, 0.07, 0.98, 12), steel, inner, 1.13, y0 + 0.62, 0); pin.rotation.x = Math.PI / 2;
  const cam = add(new THREE.BoxGeometry(0.5, 0.09, 0.5), dull, inner, -1.4, y0 + 0.2, 0); cam.rotation.z = -0.5;
  const wick = add(new THREE.CylinderGeometry(0.11, 0.13, 0.95, 12), soot, inner, -0.16, y0 + 0.47, 0);
  // 徽章：卡比是立体金星；女王是王冠，几层叠出厚度，最上面一层带浮雕
  if (T.star) add(puffy(0.80, 0.27), new THREE.MeshPhysicalMaterial({ color: 0xffc64a, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 0.8 }), lidIn, 0, LH - 1.18, LD / 2 - 0.03);
  else { const cg = new THREE.PlaneGeometry(2.72, 2.72 * T.crown.aspect), cm = (o) => new THREE.MeshPhysicalMaterial({ map: T.crown, alphaTest: 0.5, metalness: 1, roughness: 0.3, side: THREE.DoubleSide, ...o }), under = cm({ color: 0x5a6472 });
  for (let i = 0; i < 5; i++) add(cg, i < 4 ? under : cm({ normalMap: T.crownN, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 1, roughnessMap: T.crownO, clearcoat: 1, clearcoatMap: T.crownO, envMap: env, envMapIntensity: 0.66 }), lidIn, 0, LH - 1.18, LD / 2 + 0.012 + i * 0.016); }
  const own = new Map(); group.traverse((o) => { if (o.material?.envMap) own.set(o.material, o.material.envMapIntensity); });
  let lidAt = 0, lidGo = 0, lidV = 0;
  const me = {
    hit: null, // 盖子真正撞上的那一下：(开还是合, 多快)
    group, body, lidOut, wheel, parts: [body, lidOut, wheel], get open() { return lidGo > 0.5; },
    drop() { group.removeFromParent(); group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); for (const t of Object.values(T)) t?.isTexture && free(t); },
    lit(k) { for (const [m, v] of own) m.envMapIntensity = v * k; },
    set(v) { lidGo = v; lidV = v ? 6 : -5; }, snap(v) { lidGo = lidAt = v; lidV = 0; lid.rotation.z = lidAt * 2.2; },
    wick(v) { return inner.localToWorld(v.set(-0.16, y0 + 0.95, 0)); }, spark(v) { return inner.localToWorld(v.set(0.72, y0 + 0.75, 0)); },
    step(dt) { const s = dt / 1000; if (Math.abs(lidGo - lidAt) + Math.abs(lidV) < 0.002) { lidAt = lidGo; return false; } lidV += ((lidGo - lidAt) * 260 - lidV * 15) * s; lidAt += lidV * s; if (lidAt < 0) { lidAt = 0; if (lidV < -0.35) me.hit?.(false, -lidV); lidV *= -0.22; } if (lidAt > 1) { lidAt = 1; if (lidV > 0.35) me.hit?.(true, lidV); lidV *= -0.35; } lid.rotation.z = lidAt * 2.2; return true; },
  };
  return me;
}

// flame: a teardrop of moving noise, blue at the wick
export function buildFlame() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: { value: 0 }, uOn: { value: 0 }, uLean: { value: 0 }, uPull: { value: 0 } },
    vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec2 v; uniform float uT, uOn, uLean, uPull;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
void main(){ float y = v.y, x = (v.x - .5) * 2.; float t = uT; float H = (.66 + .12 * n(vec2(t * 2.3, 1.)) + .04 * sin(t * 11.)) * uOn;
 float sway = (n(vec2(t * 1.1, y * 1.3)) - .5) * .55 * y + (n(vec2(t * 3.4 , y * 3. - t * 3.)) - .5) * .28 * y + uLean * y * y; x -= sway; x += (n(vec2(x * 3., y * 5. - t * 4.5)) - .5) * .16 * smoothstep(.1, .7, y);
 float q = clamp(y / max(H, .01), 0., 1.2); float w = .30 * pow(q + .02, .38) * pow(max(1. - q, 0.), .72) * 1.35 + .012; float d = abs(x) / max(w, .001); float body = smoothstep(1.08, .30, d) * step(q, 1.);
 vec3 col = mix(vec3(1., .36, .05), vec3(1., .74, .26), smoothstep(1., .35, d)); col = mix(col, vec3(1., .95, .74), smoothstep(.62, .0, d) * smoothstep(.12, .42, q) * smoothstep(1., .55, q));
 float a = body * (.30 + .70 * smoothstep(.06, .34, q)); vec3 blue = vec3(.10, .32, 1.) * exp(-q * 11.) * smoothstep(1.5, .3, abs(x) / .19) * 1.2; float halo = exp(-pow(length(vec2(x * 1.15, (y - H * .5) * 1.25)), 2.) * 7.) * .16;
 vec3 hue = mix(vec3(1., .20, .015), vec3(1., .47, .07), smoothstep(1., .45, d)); hue = mix(hue, vec3(1., .72, .28), smoothstep(.6, .05, d) * smoothstep(.10, .40, q)); float dark = smoothstep(.55, .0, d) * smoothstep(.30, .05, q); vec3 c = hue * a * a * (1.5 + 1.6 * smoothstep(.75, .1, d)) * (1. - dark * .7) + (vec3(.02, .10, .75) * exp(-q * 9.) * smoothstep(1.4, .4, abs(x) / .19) * .9 + vec3(1., .34, .08) * halo * .22) * uOn; gl_FragColor = vec4(c, clamp(a * a * .55 * (1. - dark * .6), 0., 1.)); }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.6).translate(0, 2.3, 0), m); o.renderOrder = 8; o.visible = false; return o;
}
