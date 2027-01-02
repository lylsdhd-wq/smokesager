// A flip-top windproof lighter in the same theme. 57 x 38 x 13 mm, five-barrel hinge, sixteen-hole chimney.
import * as THREE from "three";
import { ringOf, Mesher } from "./geo.js"; import { finish } from "./metal.js";
import { buildRonson, palace } from "./ronson.js";
import { light } from "./stage.js";
import { buildInsert } from "./insert.js"; import { lacquer, badge as cameo } from "./lady.js"; import { color, free, heights, gather } from "./tex.js"; import { starPath } from "./print.js"; import { loadStar, buildStar } from "./star.js";

export const LW = 3.8, LH = 5.7, LD = 1.3, SPLIT = 3.52;
const P = 2 * (LW + LD), SH = LH + 0.5, R = 0.24;

function shell(rows, { inside = false, capTop = false, capBottom = false, inset = 0, sag = 0 } = {}) { // sag：盖顶是弧的，里面这层也跟着低一点
  const M = new Mesher(), s = inside ? -1 : 1, base = ringOf(LW, LD, inset, R, false, 12); let prev = null, last;
  const chrome = (x, z) => [(x + LW) / (P * 1.2), 0.25 / SH];
  for (const [y_, off, ny] of rows) {
    const y = y_ > LH - 0.3 ? y_ - sag : y_, k = Math.sqrt(1 - ny * ny), cur = base.map((p) => M.v(p.x - p.nx * off, y, p.z - p.nz * off, p.nx * k * s, ny * s, p.nz * k * s, p.u / P, 1 - (LH - y) / SH, p.nz, 0, -p.nx));
    if (prev) for (let i = 0; i + 1 < cur.length; i++) inside ? M.quad(prev[i], cur[i], cur[i + 1], prev[i + 1]) : M.quad(prev[i], prev[i + 1], cur[i + 1], cur[i]);
    prev = cur; last = [y, off];
  }
  const cap = (row, up) => { const [y, off] = row, d = (up ? 1 : -1) * s, ids = base.map((p) => { const x = p.x - p.nx * off, z = p.z - p.nz * off, [u, v] = chrome(x, z); return M.v(x, y, z, 0, d, 0, u, v, 1, 0, 0); }), [u, v] = chrome(0, 0), m = M.v(0, y + (up ? 0.03 : 0), 0, 0, d, 0, u, v, 1, 0, 0); for (let i = 0; i + 1 < ids.length; i++) (d > 0) ? M.tri(m, ids[i], ids[i + 1]) : M.tri(m, ids[i + 1], ids[i]); };
  if (capTop) cap(last, true); if (capBottom) cap(rows[0], false);
  return M.build();
}

// 照真机的外形：盖顶是一道弧，四个角更圆。弧和圆角都是从照片上量的（厘米）
export const bow = (x) => 0.0327 * Math.abs(x) ** 2.6;
function cased(lid) { // lid：盖子，还是机身。rows 从下往上；离顶（底）越近收得越小，左右、前后各用各的圆角，每一圈都是一个圆角矩形，角上才不会打折漏缝
  const C = 0.18, M = new Mesher(), base = ringOf(LW, LD, 0, C, true, 9), rx = lid ? 0.19 : 0.24, rz = lid ? 0.14 : 0.11, lip = 0.022, N = 12, lim = (v, m) => Math.min(m, Math.max(-m, v)); let prev = null, last;
  const row = (at) => { const cur = base.map((p) => { const [x, y, z, nx, ny, nz] = at(p), l = Math.hypot(nx, ny, nz); return M.v(x, y, z, nx / l, ny / l, nz / l, p.u / P, 1 - (LH - y) / SH, p.nz, 0, -p.nx); }); if (prev) for (let i = 0; i + 1 < cur.length; i++) M.quad(prev[i], prev[i + 1], cur[i + 1], cur[i]); prev = cur; };
  const edge = (i) => { const a = (Math.PI / 2) * (i / 3), d = lip * (1 - Math.cos(a)), s = lid ? -1 : 1; row((p) => [p.x - p.nx * d, lid ? SPLIT + 0.02 + lip * (1 - Math.sin(a)) : SPLIT - lip * (1 - Math.sin(a)), p.z - p.nz * d, p.nx * Math.cos(a), s * Math.sin(a), p.nz * Math.cos(a)]); };
  const arc = (r, h) => { const s = Math.max(0, 1 - h / r), c = Math.sqrt(1 - s * s); return [r * (1 - c), c, s]; }; // 离顶 h 的地方：收进多少，朝外几分，朝上几分
  const turn = (i) => { const h = rx * (1 - Math.sin((Math.PI / 2) * (i / N))), [dx, cx, sx] = arc(rx, h), [dz, cz, sz] = arc(rz, h), q = C - Math.min(dx, dz), X = LW / 2 - dx - q, Z = LD / 2 - dz - q, spot = (p) => [lim(p.x - p.nx * C, X) + p.nx * q, lim(p.z - p.nz * C, Z) + p.nz * q];
    row((p) => { const [x, z] = spot(p), up = p.nx * p.nx * sx + p.nz * p.nz * sz; return lid ? [x, LH - h - bow(x), z, p.nx * cx + up * 0.085 * Math.abs(x) ** 1.6 * Math.sign(x), up, p.nz * cz] : [x, h, z, p.nx * cx, -up, p.nz * cz]; }); if (i === N) last = base.map(spot); };
  if (lid) { for (let i = 3; i >= 0; i--) edge(i); for (let i = 0; i <= N; i++) turn(i); } else { for (let i = N; i >= 0; i--) turn(i); for (let i = 0; i <= 3; i++) edge(i); }
  // 顶面、底面：前后对着的两点连成一条一条
  const cols = last.filter((q) => q[1] >= 0).sort((a, b) => a[0] - b[0] || (a[0] < 0 ? a[1] - b[1] : b[1] - a[1])), v = (x, z) => { const s = 0.085 * Math.abs(x) ** 1.6 * Math.sign(x), l = Math.hypot(s, 1); return M.v(x, lid ? LH - bow(x) : 0, z, lid ? s / l : 0, lid ? 1 / l : -1, 0, (x + LW) / (P * 1.2), 0.25 / SH, 1, 0, 0); }; let a = null;
  for (const [x, z] of cols) { const b = [v(x, z), v(x, -z)]; if (a) lid ? M.quad(a[0], b[0], b[1], a[1]) : M.quad(a[0], a[1], b[1], b[0]); a = b; } return M.build();
}

// 外壳是离线做好的深雕（zip-c 颜色、zip-d 斜率/粗糙度/珐琅层，crown-* 是王冠徽章）。学高级款的做法：正面不印人，
//   用她卡上那圈银框做深雕窗格，银熏黑底，窗里是放射机刻纹盖透明冰蓝珐琅，王冠是贴上去的立体金属（镶过冰晶，元梁嫌廉价，拿掉了）；背面只刻签名和标志。
export async function loadLighter(U, th, renderer, painter) {
  if (th.lighter === "ronson") return { ronson:await light(renderer, painter, U, "env-m", palace) };
  if (th.lighter === "star") return loadStar(); /* 都彭那种构造的，见 star.js */ const badge = th.emblem || "crown", crowned = badge === "crown", [map, [normal, orm], crown, [crownN, crownO], [steelN, steelO], high, pin, lady] = await gather([color("zip-c"), U.relief("zip-d"), crowned ? color("crown-c") : null, crowned ? U.relief("crown-d") : [], U.relief("steel-d"), th.high === true ? heights("zip-h") : null, th.pin ? gather([color("pin-c"), U.relief("pin-d")]) : null, th.lady ? gather([color("mark-c"), U.relief("mark-d")]) : null]); if (lady) return { map, normal, orm, steelN, steelO, arch: th.arch, lady: th.lady, mark: lady[0], markN: lady[1][0], markO: lady[1][1], sheen: { value: 0.62 } }; /* 女款，见 lady.js */ const [wear, fall] = U.wear(normal, orm); return { badge, map, normal, orm, wear, fall, crown, crownN, crownO, steelN, steelO, high, plain: !!th.high, shut: th.shut, arch: th.arch, pinAt: th.pin, pin: pin?.[0], pinN: pin?.[1][0], pinO: pin?.[1][1], sheen: { value: 0.62 } }; }
// 立体的胖星星：一圈圈往里收、往上鼓
function puffy(r, h, turn = 0.16) {
  const ring = starPath(r, turn, 9), n = ring.length, K = 14, p = [], ix = []; for (let k = 0; k <= K; k++) { const t = Math.cos((k / K) * Math.PI * 0.5) ** 0.72, z = h * Math.sin((k / K) * Math.PI * 0.5) ** 0.92; for (const [x, y] of ring) p.push(x * t, -y * t, z); }
  for (let k = 0; k < K; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + ((i + 1) % n); ix.push(a, a + n, b, b, a + n, b + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

// 高浮雕：照 zip-h 把正面的网格真的顶起来，转着看有厚度、会挡住后面。盖缝处切成上下两半，切口补一道墙：cut 1 是下半（墙朝上），-1 是盖子（墙朝下）
const TALL = 0.16, STEP = 0.030; // 高低图里 255 等于几厘米；网格多密
function raised({ w, h, v }, y0, y1, cut) {
  const M = new Mesher(), W2 = LW / 2 - R + 0.02, nx = Math.ceil((2 * W2) / STEP), ny = Math.ceil((y1 - y0) / STEP), k = w / P, X = (i) => -W2 + (i / nx) * 2 * W2, Y = (j) => y0 + (j / ny) * (y1 - y0), U = (x) => LD + LW / 2 + x, hs = new Float32Array((nx + 1) * (ny + 1)), id = new Int32Array(hs.length).fill(-1), foot = LD / 2 - 0.004;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const a = U(X(i)) * k - 0.5, b = (LH - Y(j)) * k - 0.5, x = Math.floor(a), y = Math.min(h - 2, Math.max(0, Math.floor(b))), f = a - x, g = Math.min(1, Math.max(0, b - y)), o = y * w + x; hs[j * (nx + 1) + i] = (((v[o] * (1 - f) + v[o + 1] * f) * (1 - g) + (v[o + w] * (1 - f) + v[o + w + 1] * f) * g) / 255) * TALL; }
  const vert = (i, j, z, up = 0) => M.v(X(i), Y(j), z, 0, up, up ? 0 : 1, U(X(i)) / P, 1 - (LH - Y(j)) / SH, 1, 0, 0), at = (i, j) => { const n = j * (nx + 1) + i; if (id[n] < 0) id[n] = vert(i, j, foot + hs[n]); return id[n]; };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = j * (nx + 1) + i; if (Math.max(hs[n], hs[n + 1], hs[n + nx + 1], hs[n + nx + 2]) >= 0.003) M.quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)); }
  for (let i = 0, j = cut > 0 ? ny : 0; i < nx; i++) { const n = j * (nx + 1) + i; if (Math.max(hs[n], hs[n + 1]) < 0.003) continue; const a = vert(i, j, foot, cut), b = vert(i + 1, j, foot, cut), c = vert(i + 1, j, foot + hs[n + 1], cut), d = vert(i, j, foot + hs[n], cut); cut > 0 ? M.quad(a, d, c, b) : M.quad(a, b, c, d); }
  return M.build();
}

// 外壳的表面。珐琅有厚度：底下的刻纹随角度错开，斜着看颜色更深，贴着金属边积厚一圈，釉面微微鼓起；金属刻槽里发黑，棱上磨亮
function skinned(m, T) {
  finish(m, { key: "skin", from: 0.8, to: 1.5, vpars: "\nattribute vec3 aT; centroid varying vec3 vTg;", vertex: "\n vTg = normalMatrix * aT;", pars: "\ncentroid varying vec3 vTg;",
    shade: `
 { float cav = smoothstep(.16, .95, wr.r) * (1. - en) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - en);
   diffuseColor.rgb *= 1. - .72 * cav; float g = dot(diffuseColor.rgb, vec3(.3, .59, .11)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.);
   linen = (1. - en) * smoothstep(.16, .34, roughnessFactor) * (1. - cav); float b = hair(vec2(vNormalMapUv.y * 6.2, vNormalMapUv.x * 10.2)) * linen; normal = normalize(normal + tT * b * .05); roughnessFactor *= 1. + b * .4; }`,
    light: `
 material.anisotropy *= linen; material.alphaT = mix(pow2(material.roughness), 1., pow2(material.anisotropy));` });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.uWear = { value: T.wear }; s.uniforms.uFall = { value: T.fall }; s.fragmentShader = s.fragmentShader
    .replace("void main() {", `uniform sampler2D uWear, uFall; float glaze(vec2 u){ return texture2D(clearcoatMap, u).r; }
void main() {`)
    .replace("#include <map_fragment>", `
 vec3 tV = normalize(vViewPosition), tN = normalize(vNormal), tT = normalize(vTg), tB = cross(tN, tT); float nv = max(dot(tV, tN), .3), linen = 0.; vec4 wr = texture2D(uWear, vNormalMapUv), om = texture2D(clearcoatMap, vNormalMapUv); /* 珐琅、粗糙度在同一张图上，取一次 */
 float en = om.r; vec2 deep = -vec2(dot(tV, tT) / 10.2, dot(tV, tB) / 6.2) / nv * .034 * en; deep *= smoothstep(.35, .9, glaze(vNormalMapUv + deep));
 float wall = wr.b; vec2 fall = (texture2D(uFall, vNormalMapUv).rg * 2. - 1.) * en;
 ` + THREE.ShaderChunk.map_fragment.replace("vMapUv", "vMapUv + deep * vec2(1., -1.)") + `
 diffuseColor.rgb = mix(diffuseColor.rgb, pow(max(diffuseColor.rgb, 0.), vec3(1. + .55 * (1. / nv - 1.))) * (1. - .55 * smoothstep(0., .5, wall)), en);`)
    .replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replaceAll("vNormalMapUv", "vNormalMapUv + deep"))
    .replace("#include <clearcoat_normal_fragment_maps>", "#include <clearcoat_normal_fragment_maps>\n clearcoatNormal = normalize(clearcoatNormal - (tT * fall.x + tB * fall.y) * .38);")
    .replace("#include <roughnessmap_fragment>", "float roughnessFactor = roughness * om.g;").replace("#include <lights_physical_fragment>", THREE.ShaderChunk.lights_physical_fragment.replace("texture2D( clearcoatMap, vClearcoatMapUv )", "om")); }; return m;
}

// 实心银：平面是粗拉丝，在这里现算，放多大都是细的；龙和倒角不拉（贴图第四格 gm 分得清哪块是平面）
//   拉丝的反光顺着丝断开、横着散开，所以灯按「半角和丝的夹角」算，转起来是一道光扫过去
function silver(m, T) {
  finish(m, { key: "silver", from: 0.86, to: 1.6, vpars: "\nattribute vec3 aT; centroid varying vec3 vTg;", vertex: "\n vTg = normalMatrix * aT;", pars: `
centroid varying vec3 vTg; uniform sampler2D uWear; uniform float uSheen;
float fan(vec3 V, vec3 L, vec3 N, vec3 D, vec3 C, float j, float at, float ac){ vec3 h = normalize(V + L); float t = dot(h, D) / at, c = dot(h, C) / ac + j, n = max(dot(h, N), .05); return exp(-(t * t + c * c) / (n * n)); }`,
    shade: `
 vec4 wr = texture2D(uWear, vNormalMapUv); float gm = texelRoughness.r, sheen = 0.; vec3 gN = normalize(vNormal), gT = normalize(vTg), gB = cross(gN, gT);
 { float cav = smoothstep(.16, .95, wr.r) * (1. - .95 * smoothstep(.22, .42, dot(diffuseColor.rgb, vec3(.3, .59, .11)))), top = smoothstep(.10, .9, wr.g) * (1. - gm); diffuseColor.rgb *= 1. - .72 * cav; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.2 + .10, top * .7); roughnessFactor = clamp(roughnessFactor + .28 * cav - .06 * top, .1, 1.); }
 vec2 q = vNormalMapUv * vec2(${P.toFixed(3)}, ${SH.toFixed(3)}); float px = max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5);
 if (gm > .01) { sheen = hair(q, px) * 1.15 + hair(q * vec2(.35, .32) + 3.7, px * .32) * .9 + max(mn(vec2(q.x * .8, q.y * 38.)) - .78, 0.) * 2.6; normal = normalize(normal + gB * sheen * .13 * gm); roughnessFactor = mix(roughnessFactor, .36, gm); diffuseColor.rgb *= 1. + sheen * .20 * gm; }`,
    after: `
 if (gm > .01) { vec3 V = normalize(vViewPosition); float j = sheen * .55, s = 1.05 * fan(V, vec3(-0.5994, 0.4834, 0.6380), gN, gT, gB, j, .085, .50) + .80 * fan(V, vec3(0.6459, 0.2936, 0.7047), gN, gT, gB, j, .075, .50) + .55 * fan(V, vec3(0.0480, 0.8160, 0.5760), gN, gT, gB, j, .10, .45) + .60 * fan(V, vec3(-0.9477, 0.1692, 0.2708), gN, gT, gB, j, .07, .55) + .60 * fan(V, vec3(0.9755, 0.1219, 0.1829), gN, gT, gB, j, .07, .55); outgoingLight = mix(outgoingLight, outgoingLight * .78 + diffuseColor.rgb * s * uSheen, gm); }` });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.uWear = { value: T.wear }; s.uniforms.uSheen = T.sheen; }; return m;
}

export function buildLighter(T, env) { // env：金属专用的灯
  if (T.ronson) return buildRonson(T.ronson.texture, T.ronson);
  if (T.star) return buildStar(T, env);
  const group = new THREE.Group(), inner = new THREE.Group(); inner.position.y = -LH / 2; group.add(inner);
  const skin = T.lady ? lacquer(new THREE.MeshPhysicalMaterial({ map: T.map, normalMap: T.normal, roughness: 1, metalness: 1, roughnessMap: T.orm, clearcoat: 1, clearcoatRoughness: T.lady.gloss ?? 0.07, envMap: env, envMapIntensity: 0.62 }), T, { w: P, h: SH, ...T.lady }) : T.plain ? silver(new THREE.MeshPhysicalMaterial({ map: T.map, normalMap: T.normal, roughness: 1, metalness: 1, roughnessMap: T.orm, envMap: env, envMapIntensity: 0.62 }), T) : skinned(new THREE.MeshPhysicalMaterial({ anisotropy: 0.32, map: T.map, normalMap: T.normal, normalScale: new THREE.Vector2(1.0, 1.0), roughness: 1, metalness: 1, roughnessMap: T.orm, clearcoat: 1, clearcoatMap: T.orm, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 0.62 }), T), brushed = { normalMap: T.steelN, normalScale: new THREE.Vector2(0.07, 0.07), roughnessMap: T.steelO, metalness: 1, envMap: env, envMapIntensity: 0.62 }, steel = finish(new THREE.MeshPhysicalMaterial({ ...brushed, color: 0xe6eaf0, roughness: 0.95, anisotropy: 0.55, anisotropyRotation: Math.PI / 2 }), { key: "steel", cm: [4.8, 4.8], hair: 0.05 }), dull = finish(new THREE.MeshPhysicalMaterial({ ...brushed, color: 0xb9c0ca, roughness: 1.3, anisotropy: 0.4, anisotropyRotation: Math.PI / 2 }), { key: "dull", cm: [4.8, 4.8], hair: 0.06, to: 1 }), soot = new THREE.MeshStandardMaterial({ color: 0x2b2522, roughness: 1 });
  const rim = T.shut ? finish(new THREE.MeshPhysicalMaterial({ ...brushed, color: 0xe6eaf0, roughness: 0.95, anisotropy: 0.55, anisotropyRotation: Math.PI / 2 }), { key: "steel", cm: [4.8, 4.8], hair: 0.05 }) : steel; // 深色的壳：盖子合上时，缝里是暗的，打开才亮出铁皮
  const TILE = 4.8, perCm = (g) => { const u = g.attributes.uv, kind = g.type, k = kind === "ExtrudeGeometry" ? [1, 1] : kind === "BoxGeometry" ? [1.2, 1.2] : kind === "CylinderGeometry" ? [0.6, 0.5] : [P, SH]; if (!g.userData.cm) { g.userData.cm = true; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * k[0]) / TILE, (u.getY(i) * k[1]) / TILE); } return g; };
  const add = (g, m, p = inner, x = 0, y = 0, z = 0) => { if (m === steel || m === dull || m === rim) perCm(g); const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
  const body = add(T.arch ? cased(false) : shell([...[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (Math.PI / 2) * (1 - i / 6), r = 0.1; return [r - Math.sin(a) * r, r * (1 - Math.cos(a)), -Math.sin(a)]; }), ...[0, 1, 2, 3].map((i) => { const a = (Math.PI / 2) * (i / 3), r = 0.022; return [SPLIT - r + Math.sin(a) * r, r * (1 - Math.cos(a)), Math.sin(a) * 0.98]; })], { capBottom: true }), skin);
  add(shell([[1.5, 0, 0], [SPLIT, 0, 0]], { inset: 0.085, inside: true }), dull); add(shell([[SPLIT, 0.02, 1], [SPLIT, 0.085, 1]]), rim); // 壳口看得到铁皮的厚度
  const lid = new THREE.Group(), lidIn = new THREE.Group(); lid.position.set(-LW / 2 - 0.02, SPLIT + 0.01, 0); lidIn.position.copy(lid.position).negate(); lid.add(lidIn); inner.add(lid);
  const round = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const a = (Math.PI / 2) * (i / 8), r = 0.17; return [LH - r + Math.sin(a) * r, r * (1 - Math.cos(a)), Math.sin(a)]; });
  const lidOut = add(T.arch ? cased(true) : shell([...[3, 2, 1, 0].map((i) => { const a = (Math.PI / 2) * (i / 3), r = 0.022; return [SPLIT + 0.02 + r - Math.sin(a) * r, r * (1 - Math.cos(a)), -Math.sin(a) * 0.98]; }), ...round], { capTop: true }), skin, lidIn);
  add(shell([[SPLIT + 0.02, 0, 0], [LH - 0.2, 0, 0], [LH - 0.08, 0.1, 0.8]], { inset: 0.09, inside: true, capTop: true, sag: T.arch ? 0.15 : 0 }), dull, lidIn); add(shell([[SPLIT + 0.02, 0.09, -1], [SPLIT + 0.02, 0.02, -1]]), rim, lidIn);
  const dark = T.shut ? add(shell([[SPLIT - 0.01, 0, 0], [SPLIT + 0.03, 0, 0]], { inset: 0.05 }), new THREE.MeshBasicMaterial({ color: 0x020202 })) : null;
  for (let i = 0; i < 5; i++) { const h = add(new THREE.LatheGeometry([[0, -0.094], [0.068, -0.094], [0.084, -0.078], [0.084, 0.078], [0.068, 0.094], [0, 0.094]].map(([x, y]) => new THREE.Vector2(x, y)), 28), steel, i % 2 ? lid : inner, i % 2 ? 0 : -LW / 2 - 0.02, i % 2 ? 0 : SPLIT + 0.01, (i - 2) * 0.2); h.rotation.x = Math.PI / 2; }
  // insert
  add(shell([[1.4, 0, 0], [SPLIT + 0.1, 0, 0], [SPLIT + 0.13, 0.04, 0.8]], { inset: 0.1, capTop: true }), steel);
  const y0 = SPLIT + 0.13, { wheel, cam, group: works } = buildInsert(inner, y0, { steel, env });
  // 徽章：卡比是立体金星；女王是王冠，几层叠出厚度，最上面一层带浮雕
  if (T.badge === "star") add(puffy(0.80, 0.27), finish(new THREE.MeshPhysicalMaterial({ color: 0xffc64a, metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.03, envMap: env, envMapIntensity: 0.8 }), { key: "star", from: 0.8, to: 1.5 }), lidIn, 0, LH - 1.18, LD / 2 - 0.03);
  else if (T.badge === "crown") { const cg = new THREE.PlaneGeometry(2.72, 2.72 * T.crown.aspect), cm = (o) => finish(new THREE.MeshPhysicalMaterial({ map: T.crown, alphaTest: 0.5, metalness: 1, roughness: 0.3, side: THREE.DoubleSide, ...o }), { key: "crown" + (o.normalMap ? 1 : 0), from: 0.7, to: 1.4 }), under = cm({ color: 0x5a6472 });
  for (let i = 0; i < 5; i++) add(cg, i < 4 ? under : cm({ normalMap: T.crownN, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 1, roughnessMap: T.crownO, clearcoat: 1, clearcoatMap: T.crownO, envMap: env, envMapIntensity: 0.66 }), lidIn, 0, LH - 1.18, LD / 2 + 0.012 + i * 0.016); }
  if (T.lady) inner.add(cameo({ mark: T.mark, markN: T.markN, markO: T.markO, outline: T.lady.outline }, env, LW, LH, LD)); // 徽章固定在机身上，盖子开了它不动
  if (T.high) { add(raised(T.high, 0.12, SPLIT, 1), skin); add(raised(T.high, SPLIT + 0.02, LH - 0.2, -1), skin, lidIn); }
  // 别在背面的小徽章：一小块有厚度的圆银牌
  if (T.pin) { const [x, y, r, t] = T.pinAt, pin = new THREE.Group(), silverOf = (o) => finish(new THREE.MeshPhysicalMaterial({ metalness: 1, roughness: 0.2, envMap: env, envMapIntensity: 0.62, ...o }), { key: "pin" + (o.map ? 1 : 0), from: 0.86, to: 1.6 }); pin.position.set(x, LH - y, -LD / 2); pin.rotation.y = Math.PI; inner.add(pin); add(new THREE.CircleGeometry(r - 0.012, 72), silverOf({ map: T.pin, normalMap: T.pinN, roughness: 1, roughnessMap: T.pinO }), pin, 0, 0, t); add(new THREE.LatheGeometry([[r, -0.01], [r, t - 0.014], [r - 0.004, t - 0.004], [r - 0.013, t]].map(([a, b]) => new THREE.Vector2(a, b)), 72), silverOf({ color: 0xf2f1ee }), pin).rotation.x = Math.PI / 2; }
  const own = new Map(); group.traverse((o) => { if (o.material?.envMap) own.set(o.material, o.material.envMapIntensity); });
  let lidAt = 0, lidGo = 0, lidV = 0;
  const turn = () => { works.visible = lidAt > 0; /* 盖严了机芯一点都看不见：盖缝往里 0.1 厘米就是机芯的外壁，挡着 */ if (dark) { const k = Math.min(1, lidAt / 0.22); dark.visible = lidAt < 0.03; rim.color.set(0xe6eaf0).multiplyScalar(0.02 + 0.98 * k * k); } lid.rotation.z = lidAt * 2.2; cam(Math.min(1, Math.max(0, lidAt * 1.6 - 0.25))); }; turn();
  const me = {
    hit: null, // 盖子真正撞上的那一下：(开还是合, 多快)
    group, body, lidOut, wheel, parts: [body, lidOut, wheel], get open() { return lidGo > 0.5; }, get gap() { return lidAt; },
    drop() { group.removeFromParent(); group.traverse((o) => { o.geometry?.dispose(); for (const k of ["map", "bumpMap"]) if (o.material?.[k]?.isCanvasTexture) o.material[k].dispose(); o.material?.dispose(); }); for (const t of Object.values(T)) t?.isTexture && free(t); },
    lit(k) { for (const [m, v] of own) m.envMapIntensity = v * k; T.sheen.value = 0.62 * k; },
    set(v) { lidGo = v; lidV = v ? 6 : -5; }, snap(v) { lidGo = lidAt = v; lidV = 0; turn(); },
    wick(v) { return inner.localToWorld(v.set(-0.15, y0 + 0.95, 0)); }, spark(v) { return inner.localToWorld(v.set(0.8, y0 + 0.62, 0)); },
    step(dt) { const s = dt / 1000; if (Math.abs(lidGo - lidAt) + Math.abs(lidV) < 0.002) { lidAt = lidGo; return false; } lidV += ((lidGo - lidAt) * 260 - lidV * 15) * s; lidAt += lidV * s; if (lidAt < 0) { lidAt = 0; if (lidV < -0.35) me.hit?.(false, -lidV); lidV *= -0.22; } if (lidAt > 1) { lidAt = 1; if (lidV > 0.35) me.hit?.(true, lidV); lidV *= -0.35; } turn(); return true; },
  };
  return me;
}

// 火苗：照着真 Zippo 的特写做的。边是利的；棉芯上头一段几乎透明，上沿拱起来，再往上由棕橙到黄到白；外面包一圈细橙边，根上两侧一线蓝
export function buildFlame() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: { value: 0 }, uOn: { value: 0 }, uLean: { value: 0 }, uPull: { value: 0 } },
    /* 阵风、火苗多高这些整张都一样，在顶点那边算一次，不用每个像素算 */ vertexShader: `varying vec2 v; flat varying vec4 air; uniform float uT, uOn;
float h(float n){ return fract(sin(n * 127.1) * 43758.5453); } float n1(float x){ float i = floor(x), f = x - i; f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f) - .5; }
void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); float t = uT, on = clamp(uOn, 0., 1.3), gust = n1(t * .9) + .5 * n1(t * 2.3 + 7.); air = vec4(.070 * gust + .022 * sin(t * 3.7), .35 + (2.75 + .34 * n1(t * 3.1 + 3.) + .16 * n1(t * 8.3) + .22 * gust) * on, n1(t * 2.) * 3., .05 * n1(t * 4. + 11.)); }`,
    fragmentShader: `varying vec2 v; flat varying vec4 air; uniform float uT, uOn, uLean;
void main(){ // 单位厘米，y = 0 在棉芯里，防风墙的口沿大约在 .84
 float x = v.x, y = v.y, t = uT, on = clamp(uOn, 0., 1.3);
 float H = air.y; float q = (y - .30) / max(H - .30, .05), up = max(y - .7, 0.);
 x -= up * up * air.x + up * (.042 * sin(y * 2.6 - t * 9.) + .030 * sin(y * 4.9 - t * 15.7 + 1.)) * smoothstep(0., 1.6, up) + uLean * up * up * .30; // 越往上晃得越多，晃动是一节一节往上走的
 float puff = 1. + .085 * sin(y * 4.2 - t * 19. + air.z) * smoothstep(.15, .7, q); // 火苗一鼓一鼓
 float w = (.50 * pow(clamp(1. - q, 0., 1.), .78) + .13 * exp(-max(q, 0.) * 8.)) * puff * smoothstep(-.06, .10, q) * mix(.55, 1., min(on, 1.)), e = abs(x) - w, soft = max(fwidth(x), .006);
 float body = smoothstep(soft + .016, -soft - .016, e) * step(q, 1.) * smoothstep(-.02, .06, q), d = clamp(abs(x) / max(w, .02), 0., 1.);
 float arch = 1.02 + .30 * (1. - d * d) + air.w, soot = (y - arch) / .62; // 0：刚开始发亮，1：全白
 vec3 hot = mix(vec3(.16, .045, .012), vec3(1.05, .33, .055), smoothstep(-.42, .10, soot)); hot = mix(hot, vec3(1.95, 1.12, .16), smoothstep(.05, .50, soot)); hot = mix(hot, vec3(2.7, 2.08, .72), smoothstep(.40, 1.05, soot));
 float rim = smoothstep(-.085, -.004, e), tip = smoothstep(.80, 1., q); hot = mix(hot, vec3(1.35, .50, .05) * mix(.5, 1., smoothstep(-.1, .6, soot)), clamp(rim * .85 + tip * .7, 0., 1.)); // 外圈和尖上凉一点，偏橙
 float solid = mix(.10, .94, smoothstep(-.35, .55, soot)); vec3 c = hot * body * mix(.30, 1., smoothstep(-.5, .25, soot));
 float low = smoothstep(1.55, .55, y) * smoothstep(.18, .45, y); c += vec3(.035, .16, .62) * (exp(-pow(e / .038, 2.)) * .95 + body * .10) * low * min(on, 1.); // 根上的蓝
 vec2 g = vec2(x * .95, (y - .35 - H * .42) * .62); c += vec3(.85, .24, .045) * (.085 * exp(-dot(g, g) * 2.1) + .10 * exp(-max(e, 0.) * 9.) * smoothstep(-.1, .6, soot) * smoothstep(1.08, .82, q)) * min(on, 1.); // 空气里的暖光
 vec2 edge = smoothstep(vec2(1.7, 4.6), vec2(1.2, 3.8), vec2(abs(v.x), v.y)) * vec2(1., smoothstep(0., .2, v.y)); gl_FragColor = vec4(c * edge.x * edge.y, clamp(body * solid * edge.x, 0., 1.) * min(on, 1.)); }` });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.6).translate(0, 2.3, 0), m); o.renderOrder = 8; o.visible = false; return o;
}
