// 八尺夫人的扁盒。尺寸照日版黑盒的实拍量，样子照 tools/village/final 的定稿。
//   盒子自己的坐标是平躺着的：x 朝银嘴，y 从盒底往上，z 朝开口（单位厘米）。进场景时整盒竖起来，银嘴朝上，盖子像书一样往左翻。
//   三张纸是散的，不连着盒子：在盒里（in）、在手里、搁在桌上（desk），拿、放、转都走场景里拿烟那一套。
import * as THREE from "three";
import { color, fromCanvas, gather, discard } from "./tex.js";
import { paperTexture } from "./ends.js";
import { leather, softbox } from "./look.js";
import { wrapping } from "./sleeve.js";
import { SLIM, slimSide, slimPlug, slimHomes } from "../tools/village/ready/slim.js";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI;
export const BOX = { width: 12.4, depth: 6.6, height: 1.6, lid: 0.82, wall: 0.085, inset: 0.105, neck: 1.40 }; // inset、neck：里面那圈内框离盒边多远、多高
const OPEN = 119.5 * PI / 180, FRAME = 0.05, TOP = BOX.wall + 0.012 + SLIM.CR + SLIM.LAYER; // TOP：上面那层烟的中心
const SKIN = ["front", "back", "side-open", "side-hinge", "end-tip", "end-logo"];

/* 贴图：每一面一张颜色，皮面再配一张起伏 */
const edgeClamp = (t) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const art = async (n, o) => edgeClamp(await color(n, { aniso: 8, ...o })), data = (n) => art(n, { srgb: false });
export async function loadCoffret(U, th, { box, cig }) {
  const slim = async (k) => { const t = await color("slim-" + k, { srgb: k === "c", aniso: 8 }); t.wrapT = THREE.ClampToEdgeWrapping; return t; };
  const [skin, inside, crest, cards, side, stone] = await gather([
    box ? gather(SKIN.flatMap((n) => [art(n), U.planes(n + "-d").then(edgeClamp)])) : null,
    box ? data("sign") : null,
    box ? gather([art("flap"), data("flap-p"), data("rose-gloss")]) : null,
    box ? gather([art("card-jp"), art("card-en")]) : null,
    cig ? gather(["c", "f", "h"].map(slim)) : null,
    box ? color("stone", { srgb: false }) : null,
  ]);
  if (stone) stone.wrapS = stone.wrapT = THREE.MirroredRepeatWrapping;
  const q = { skin, inside, crest, cards, side, stone, leaf: null, drop() { discard([skin, inside, crest, cards, side, stone, q.leaf]); } };
  if (cig) { q.leaf = fromCanvas(paperTexture(th.paper), { up: false }); q.leaf.magFilter = q.leaf.minFilter = THREE.NearestFilter; }
  return q;
}

/* 盒身和盖子：一圈圈圆角矩形从外往里接起来 */
const FACE = { front: 0, back: 1, open: 2, hinge: 3, tip: 4, logo: 5, lid: 6, card: 7, edge: 8, lip: 9 };
function outline(inset, r) { // 圆角矩形的一圈点，法线朝外
  const hw = BOX.width / 2 - r, hd = BOX.depth / 2 - r, k = Math.max(0.004, r - inset), o = Math.max(0, inset - r), out = [];
  for (let c = 0; c < 4; c++) for (let i = 0; i <= 5; i++) {
    const a = (c + i / 5) * PI / 2, x = Math.cos(a), z = Math.sin(a), sx = c === 0 || c === 3 ? 1 : -1, sz = c < 2 ? 1 : -1;
    out.push({ x: sx * (hw - o) + k * x, z: sz * (hd - o) + k * z, nx: x, nz: z });
  }
  return out;
}
const SIDE = (a, b) => { const x = a.nx + b.nx, z = a.nz + b.nz; return Math.abs(x) > Math.abs(z) ? (x > 0 ? FACE.tip : FACE.logo) : z > 0 ? FACE.open : FACE.hinge; };
const UV = (() => { const { width: w, depth: d, height: h, wall } = BOX, wi = w - 2 * wall, di = d - 2 * wall; return [
  (x, y, z) => [0.5 + x / w, 0.5 - z / d], (x, y, z) => [0.5 + x / w, 0.5 + z / d], (x, y) => [0.5 + x / w, y / h], (x, y) => [0.5 - x / w, y / h],
  (x, y, z) => [0.5 - z / d, y / h], (x, y, z) => [0.5 + z / d, y / h], (x, y, z) => [0.5 + x / wi, 0.5 + z / di], (x, y, z) => [x, z], (x, y, z) => [x, z], (x, y, z) => [x, z]]; })();
function loft(rings, flip) { // rings：{ o 往里缩多少, y, n: [往外, 往上], m 到下一圈是哪种料 }；m 不写就在这里断开。cap：把这一圈封成一个面
  const at = [], nor = [], uv = [], index = Array.from({ length: 10 }, () => []), Y = (y) => (flip ? BOX.height - y : y), S = flip ? -1 : 1, A = V(), B = V(), N = V();
  const put = (m, tri) => {
    A.subVectors(tri[1].p, tri[0].p); B.subVectors(tri[2].p, tri[0].p); N.copy(tri[0].n).add(tri[1].n).add(tri[2].n);
    for (const v of A.cross(B).dot(N) < 0 ? [tri[0], tri[2], tri[1]] : tri) { index[m].push(at.length / 3); at.push(v.p.x, v.p.y, v.p.z); nor.push(v.n.x, v.n.y, v.n.z); uv.push(...UV[m](v.p.x, v.p.y, v.p.z)); }
  };
  const ring = ({ o, y, n }) => outline(o, 0.036).map((q) => ({ p: V(q.x, Y(y), q.z), n: V(q.nx * n[0], n[1] * S, q.nz * n[0]).normalize(), nx: q.nx, nz: q.nz }));
  rings.forEach((r, j) => {
    const a = ring(r), L = a.length;
    if (r.cap != null) { const c = { p: V(0, Y(r.y), 0), n: V(0, r.n[1] * S, 0) }; for (let i = 0; i < L; i++) put(r.cap, [c, a[i], a[(i + 1) % L]]); }
    if (r.m == null) return;
    const b = ring(rings[j + 1]);
    for (let i = 0; i < L; i++) { const k = (i + 1) % L, m = r.m === "side" ? SIDE(a[i], a[k]) : r.m; put(m, [a[i], a[k], b[i]]); put(m, [a[k], b[k], b[i]]); }
  });
  const g = new THREE.BufferGeometry(), ix = [];
  index.forEach((v, m) => { if (v.length) { g.addGroup(ix.length, v.length, m); for (const i of v) ix.push(i); } });
  g.setIndex(ix); g.setAttribute("position", new THREE.Float32BufferAttribute(at, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
// 一个浅盘：外底、外壁、沿、内壁、内底。棱上磨出一线灰边，定稿里盒形就是这几道线勾出来的
function dish(high, out, floor) {
  const b = 0.03, t = BOX.wall, q = 0.707;
  return [
    { o: b, y: 0, n: [0, -1], cap: out }, { o: b, y: 0, n: [0.15, -1], m: FACE.edge }, { o: b * 0.3, y: b * 0.3, n: [q, -q], m: FACE.edge }, { o: 0, y: b, n: [1, -0.15] },
    { o: 0, y: b, n: [1, 0], m: "side" }, { o: 0, y: high - b * 0.7, n: [1, 0] },
    { o: 0, y: high - b * 0.7, n: [1, 0.2], m: FACE.edge }, { o: b * 0.35, y: high - 0.004, n: [q, q], m: FACE.lip }, { o: b * 1.1, y: high - 0.004, n: [0, 1], m: FACE.card }, { o: t - 0.018, y: high - 0.004, n: [-0.1, 1], m: FACE.lip }, { o: t, y: high - 0.014, n: [-1, 0.2] },
    { o: t, y: high - 0.014, n: [-1, 0], m: FACE.card }, { o: t, y: t + 0.02, n: [-1, 0], m: FACE.card }, { o: t + 0.02, y: t, n: [-0.4, 1] },
    { o: t + 0.02, y: t, n: [0, 1], cap: floor },
  ];
}

/* 里面那圈内框：比盒身高出一截，盖子套下来刚好罩住。顶上一圈是纸板折过来的边，磨得发灰，开着盒子看就是一道亮线，照 real/strip.jpg */
function collar() {
  const { inset: o, wall, neck } = BOX, i = o + FRAME;
  return [{ o, y: wall, n: [1, 0], m: FACE.card }, { o, y: neck - 0.012, n: [1, 0.1] }, { o, y: neck - 0.012, n: [1, 0.3], m: FACE.lip }, { o: o + 0.012, y: neck, n: [0.5, 1], m: FACE.lip }, { o: i - 0.008, y: neck, n: [-0.3, 1], m: FACE.lip }, { o: i, y: neck - 0.008, n: [-1, 0.3] }, { o: i, y: neck - 0.008, n: [-1, 0], m: FACE.card }, { o: i, y: wall, n: [-1, 0] }];
}

/* 纸。正反两面各印各的，边上看得见一线纸的厚度；中间微微拱着，光才会在上面慢慢过去 */
const THICK = 0.034, SLIP = 0.018; // 两张塑料页多厚；挡纸是薄纸，要在烟和说明书当中那道缝里躺得下
// 挡纸：黑纸上局部上亮油，正着看是黑的，侧一点才浮出来。松开的那道边露着一丝纸芯，折痕上零零星星磨白。tall：平躺的一半有多宽
function varnished(m, pattern, tall) {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey;
  m.onBeforeCompile = (s, r) => {
    was.call(m, s, r); s.uniforms.uOil = { value: pattern };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vOil;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOil = uv;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D uOil; varying vec2 vOil;")
      .replace("#include <opaque_fragment>", `{ float oil = texture2D(uOil, vOil).r; vec3 E = normalize(vViewPosition), N = normalize(normal), R = reflect(-E, N); float glance = 1. - clamp(dot(N, E), 0., 1.), sheen = smoothstep(-.55, .75, R.y + .55 * R.x);
 outgoingLight += vec3(.96, .97, 1.) * oil * oil * (.050 + .100 * sheen + .060 * glance) * uSoft;
 float down = vOil.y * ${tall.toFixed(2)}, free = 1. - smoothstep(.006, .018, ${tall.toFixed(2)} - down), fold = 1. - smoothstep(.006, .020, abs(down - .045)), worn = 1. - smoothstep(.010, .034, abs(down - .055)), chip = 0.; if (worn > 0.) chip = smoothstep(.60, .84, fn(vec2(vOil.x * 420., down * 60.)) * .62 + fn(vec2(vOil.x * 46., 3.)) * .38);
 outgoingLight += vec3(.97, .98, 1.) * uSoft * (.16 * free + .045 * fold + .13 * worn * chip); }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key.call(m) + "-varnish"; return m;
}

function sheet(w, d, front, back, edge, bow) {
  const g = new THREE.BoxGeometry(w, THICK, d, 28, 1, 16), { position: p, normal: n, uv } = g.attributes;
  const lift = (x, z) => bow * ((1 - (2 * x / w) ** 2) + 0.35 * (1 - (2 * z / d) ** 2) + 0.16 * Math.sin(x * 0.9 + z * 0.6));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), s = Math.sign(n.getY(i));
    if (n.getY(i) < -0.9) uv.setXY(i, 1 - uv.getX(i), 1 - uv.getY(i)); // 左右翻过来，反面也是正着读
    p.setY(i, p.getY(i) + lift(x, z));
    if (s) { const e = 0.02, N = V(-(lift(x + e, z) - lift(x - e, z)) / (2 * e), 1, -(lift(x, z + e) - lift(x, z - e)) / (2 * e)).normalize().multiplyScalar(s); n.setXYZ(i, N.x, N.y, N.z); }
  }
  const o = new THREE.Mesh(g, [edge, edge, front, back, edge, edge]); o.paper = true; o.size = [w, d];
  // 弯：a 短边两头翘、b 长边两头翘、c 对角拧、s 和 r 翻的时候边上跟不上。单位厘米，平常都是零
  const P0 = p.array.slice(), N0 = n.array.slice(), now = [0, 0, 0, 0, 0];
  o.flex = (a, b, c, s, r) => {
    if (Math.abs(a - now[0]) + Math.abs(b - now[1]) + Math.abs(c - now[2]) + Math.abs(s - now[3]) + Math.abs(r - now[4]) < 0.0004) return;
    now[0] = a; now[1] = b; now[2] = c; now[3] = s; now[4] = r;
    for (let i = 0, k = 0; i < p.count; i++, k += 3) {
      const X = (2 * P0[k]) / w, Z = (2 * P0[k + 2]) / d, ny = N0[k + 1];
      p.array[k + 1] = P0[k + 1] + a * (Z * Z - 1 / 3) + b * (X * X - 1 / 3) + c * X * Z + s * (Z ** 3 - 0.6 * Z) + r * (X ** 3 - 0.6 * X);
      if (Math.abs(ny) < 0.5) continue;
      const nx = N0[k] / ny - (2 / w) * (2 * b * X + c * Z + r * (3 * X * X - 0.6)), nz = N0[k + 2] / ny - (2 / d) * (2 * a * Z + c * X + s * (3 * Z * Z - 0.6)), l = Math.sign(ny) / Math.hypot(nx, 1, nz);
      n.array[k] = nx * l; n.array[k + 1] = l; n.array[k + 2] = nz * l;
    }
    p.needsUpdate = n.needsUpdate = true;
  };
  return o;
}

/* 挡纸：一张纸折成两半。一半平躺着压住靠开口那几支烟，到盒壁前面折下去，另一半竖着插在烟和盒壁中间，照 real/strip.jpg
   原点在平躺那一半的正中。lean：折痕没压死，平躺的一半会自己弹起来多少；bend：折了多少，在盒里是直角，抽出来就松开一点 */
function folded(w, top, tuck, front, back, edge) {
  const L = top + tuck, R = 0.10, g = new THREE.BoxGeometry(w, SLIP, L, 24, 1, 44), { position: p, normal: n, uv } = g.attributes, P0 = p.array.slice(), N0 = n.array.slice();
  for (let i = 0; i < p.count; i++) { const x = P0[i * 3] / w + 0.5, ny = N0[i * 3 + 1]; if (ny) uv.setXY(i, ny > 0 ? x : 1 - x, 1 - (P0[i * 3 + 2] + L / 2) / top); }
  const o = new THREE.Mesh(g, [edge, edge, front, back, edge, edge]), N = 90, Y = new Float32Array(N + 1), Z = new Float32Array(N + 1), A = new Float32Array(N + 1); o.paper = true; o.size = [w, top]; o.lean = 0; o.bend = PI / 2;
  let was = "";
  o.flex = (a, b, c) => {
    const key = [a, b, c, o.lean, o.bend].map((v) => v.toFixed(4)).join(); if (key === was) return; was = key;
    const slope = o.lean - a * 0.5, K = Math.round((top / L) * N), h = L / N;
    for (let i = 0; i <= N; i++) { const t = Math.min(1, Math.max(0, (i * h - top + R) / (2 * R))); A[i] = slope * (0.55 + 0.9 * Math.min(1, i / K)) * (1 - t) + o.bend * t * t * (3 - 2 * t); }
    Y[K] = 0; Z[K] = top / 2; for (let i = K; i < N; i++) { const m = (A[i] + A[i + 1]) / 2; Y[i + 1] = Y[i] - Math.sin(m) * h; Z[i + 1] = Z[i] + Math.cos(m) * h; } for (let i = K; i > 0; i--) { const m = (A[i] + A[i - 1]) / 2; Y[i - 1] = Y[i] + Math.sin(m) * h; Z[i - 1] = Z[i] - Math.cos(m) * h; }
    for (let i = 0, k = 0; i < p.count; i++, k += 3) {
      const f = Math.min(N - 1e-4, Math.max(0, ((P0[k + 2] + L / 2) / L) * N)), j = Math.floor(f), e = f - j, ang = A[j] + (A[j + 1] - A[j]) * e, sin = Math.sin(ang), cos = Math.cos(ang), y = P0[k + 1], X = (2 * P0[k]) / w, free = Math.max(0, 1 - f / K);
      p.array[k + 1] = Y[j] + (Y[j + 1] - Y[j]) * e + y * cos + free * (b * (X * X - 1 / 3) + c * X); p.array[k + 2] = Z[j] + (Z[j + 1] - Z[j]) * e + y * sin;
      const ny = N0[k + 1], nz = N0[k + 2]; n.array[k + 1] = ny * cos - nz * sin; n.array[k + 2] = ny * sin + nz * cos;
    }
    p.needsUpdate = n.needsUpdate = true;
  };
  return o;
}

/* 纸的软：拿着走会兜风往后弯，翻的时候边上慢半拍，停下来晃一晃才平。只看这张纸自己怎么动，不管是谁在动它 */
const AT = new THREE.Vector3(), ON = new THREE.Vector3(), TURN = new THREE.Quaternion(), WAS = new THREE.Quaternion();
function supple(o) {
  const x = [0, 0, 0, 0, 0], v = [0, 0, 0, 0, 0], goal = [0, 0, 0, 0, 0], p = new THREE.Vector3(), q = new THREE.Quaternion(); let fresh = true;
  const cap = (k, m) => m * Math.tanh(k / m);
  o.still = () => { fresh = true; x.fill(0); v.fill(0); o.flex(0, 0, 0, 0, 0); };
  // dt 秒；loose：在手里或者在半路；rest：停下来时还留着的一点翘
  o.sway = (dt, loose, rest) => {
    if (!(dt > 0)) return false;
    o.getWorldPosition(AT); o.getWorldQuaternion(TURN);
    goal[0] = rest?.[0] || 0; goal[1] = rest?.[1] || 0; goal[2] = rest?.[2] || 0; goal[3] = goal[4] = 0;
    if (loose && !fresh) {
      const push = ON.set(0, 1, 0).applyQuaternion(TURN).dot(p.subVectors(AT, p)) / dt;
      WAS.copy(q).invert().multiply(TURN); const k = ((WAS.w < 0 ? -2 : 2) / dt), wx = WAS.x * k, wy = WAS.y * k, wz = WAS.z * k;
      goal[0] -= cap(push * 0.012, 0.42); goal[1] -= cap(push * 0.020, 0.75); goal[2] += cap(wy * 0.05, 0.25); goal[3] += cap(wx * 0.11, 0.5); goal[4] -= cap(wz * 0.14, 0.7);
    }
    p.copy(AT); q.copy(TURN); fresh = false;
    let on = false;
    for (let n = Math.ceil(dt / 0.006), h = dt / n; n--; ) for (let i = 0; i < 5; i++) { v[i] += ((goal[i] - x[i]) * 300 - v[i] * 15) * h; x[i] += v[i] * h; }
    for (let i = 0; i < 5; i++) { if (Math.abs(goal[i] - x[i]) + Math.abs(v[i]) * 0.05 > 0.002) on = true; else { x[i] = goal[i]; v[i] = 0; } }
    o.flex(...x); return on;
  };
  return o;
}

// 纸躺在桌上的影子：挨着桌面的时候又窄又实，拿起来就散开、淡掉
export function shade(w, d) {
  const u = { uSize: { value: new THREE.Vector2(w / 2, d / 2) }, uUp: { value: 0 } }, o = new THREE.Mesh(new THREE.PlaneGeometry(w + 5, d + 5).rotateX(-PI / 2), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, toneMapped: false,
    vertexShader: "varying vec2 q; void main(){ q = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 q; uniform vec2 uSize; uniform float uUp; void main(){ vec2 e = abs(q) - uSize + .1; float s = length(max(e, 0.)) + min(max(e.x, e.y), 0.), soft = .16 + uUp * .55; gl_FragColor = vec4(0., 0., 0., (1. - smoothstep(-soft, soft * 1.6, s)) * .82 / (1. + uUp * uUp * .5)); }" }));
  o.renderOrder = -1; o.visible = false; return o;
}
// 第三块柔光板从左前方来：纸立在盒里也照得到，不然一放回去就成死黑
// 哑面的纸：细细的纤维，一点点起伏。没有这层，平平一块颜色像塑料板
const FIBRE = "float fh(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fh(i), fh(i + vec2(1, 0)), f.x), mix(fh(i + vec2(0, 1)), fh(i + vec2(1, 1)), f.x), f.y); }";
const papery = (m, size, amount, more = (s) => s) => {
  m.onBeforeCompile = (s) => {
    s.uniforms.uPage = { value: new THREE.Vector3(size[0], size[1], amount) }; s.uniforms.uSoft = softbox; m.userData.more?.(s.uniforms);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vPage, vSpot;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vPage = uv; vSpot = position.xz;");
    s.fragmentShader = more(s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vPage, vSpot; uniform vec3 uPage; uniform float uSoft; ${FIBRE}`)
      .replace("#include <opaque_fragment>", `{ vec2 rim = uPage.xy * .5 - abs(vSpot); float cut = 1. - smoothstep(.010, .026, min(rim.x, rim.y)), face = clamp(dot(vec3(abs(normal.x), normal.yz), vec3(.62, .05, .78)), 0., 1.);
 outgoingLight += vec3(.0168, .0166, .0174) * uSoft * (.25 + .75 * face * face) * (1. + pulp * uPage.z * near * 5.) * (1. + 1.3 * cut); }
#include <opaque_fragment>`)
      .replace("#include <map_fragment>", `#include <map_fragment>
 vec2 cm = vPage * uPage.xy; float near = clamp(1.6 - fwidth(cm.x) * 46., 0., 1.), pulp = fn(cm * 34.) * .55 + fn(cm * 13. + 7.) * .45 - .5;
 diffuseColor.rgb += vec3(.0200, .0202, .0216) * smoothstep(.10, .0, dot(diffuseColor.rgb, vec3(.3, .6, .1)) - .004); // 印上去的黑压在纸上，不会是死黑
 diffuseColor.rgb *= 1. + pulp * uPage.z * near * 2.;`)
      .replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
 { IncidentLight board; board.visible = true; float r0 = material.roughness; material.roughness = max(r0, .5); // 跟盒子皮面同一组柔光板
   board.direction = normalize(vec3(-.22, .72, .66)); board.color = vec3(1., .96, .90) * .62 * uSoft; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   board.direction = normalize(vec3(.75, .10, .62)); board.color = vec3(.92, .95, 1.) * .22 * uSoft; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); 
   board.direction = normalize(vec3(-.48, .12, .87)); board.color = vec3(.97, .97, 1.) * .30 * uSoft; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); material.roughness = r0; }`));
  };
  m.customProgramCacheKey = () => "papery-" + m.userData.kind;
  return m;
};
const stock = (kind, size, amount, opts) => papery(Object.assign(new THREE.MeshStandardMaterial({ roughness: 0.72, ...opts }), { userData: { kind } }), size, amount);
// 银徽：拿起来正对着人最亮，越侧越暗，平着看过去就是黑的。躺在盒里照不到上面的灯，也暗一截
function crested([map, mask], size, lift) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.74, metalness: 0 }); m.userData = { kind: "crest", more: (u) => { u.uMark = { value: mask }; u.uLift = lift; } };
  return papery(m, size, 0.10, (f) => f.replace("#include <common>", "#include <common>\nuniform sampler2D uMark; uniform float uLift;").replace("#include <opaque_fragment>", `{
 float mark = texture2D(uMark, vMapUv).b, ink = dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11));
 vec3 E = normalize(vViewPosition), N = normalize(normal); float face = clamp(dot(N, E), 0., 1.), up = clamp(reflect(-E, N).y * .5 + .5, 0., 1.);
 float shine = mix(.035, 1., smoothstep(.10, .86, face)) * mix(.50, 1., uLift) * (.82 + .30 * up);
 vec3 silver = vec3(.97, .975, 1.) * (.13 + .80 * smoothstep(.03, .52, ink)) * shine * uSoft;
 outgoingLight = mix(outgoingLight, silver, mark); }
#include <opaque_fragment>`));
}

// 不印东西的纸板：跟盒皮、纸同一组柔光板照着，转到哪边都不会死黑一块
function boarded(opts, gain) {
  const m = new THREE.MeshStandardMaterial(opts);
  m.onBeforeCompile = (s) => { s.uniforms.uSoft = softbox;
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSoft;").replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
 { IncidentLight board; board.visible = true; float g = uSoft * ${gain.toFixed(2)};
   board.direction = normalize(vec3(-.22, .72, .66)); board.color = vec3(1., .96, .90) * .62 * g; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   board.direction = normalize(vec3(.75, .10, .62)); board.color = vec3(.92, .95, 1.) * .45 * g; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   board.direction = normalize(vec3(-.48, .12, .87)); board.color = vec3(.97, .97, 1.) * .30 * g; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }`); };
  m.customProgramCacheKey = () => "boarded-" + gain; return m;
}

/* 盖子里面：平整的哑黑卡纸，印着银字，正中是她的签名，照元梁给的真盒盖里面那张排。没有皮纹 */
function lining(sign) {
  const m = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.60, metalness: 0, map: sign });
  m.onBeforeCompile = (s) => {
    s.uniforms.uSoft = softbox;
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSoft;")
      .replace("#include <map_fragment>", "float pen = texture2D(map, vMapUv).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.74, .74, .76), pen);")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(roughness, .40, pen);").replace("#include <metalnessmap_fragment>", "float metalnessFactor = pen;")
      .replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
 { IncidentLight board; board.visible = true; float r0 = material.roughness; material.roughness = max(r0, .5);
   board.direction = normalize(vec3(-.22, .72, .66)); board.color = vec3(1., .96, .90) * mix(.9, 2.4, pen) * uSoft; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   board.direction = normalize(vec3(.75, .10, .62)); board.color = vec3(.92, .95, 1.) * mix(.5, 2., pen) * uSoft; RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); material.roughness = r0; }`);
  };
  m.customProgramCacheKey = () => "lining"; return m;
}

// 烟纸和滤嘴的分界线上挨着两圈点，一圈归烟纸，一圈归滤嘴。这个数落在两圈当中：小于它的是烟纸，跟着转；银环、家徽和字都在滤嘴上，一点都不能转
const SPLIT = (SLIM.SEAM - 0.0005) / SLIM.CL;
/* 烟支。银嘴、烫字、黑杆都要有一道柔光才立得起来；光收窄、两边压暗，六毫米粗也不显胖 */
export function slender(m, cuts = true) { // cuts：会不会从点火那头切。盒里和手里的不切，不带 discard，显卡才能把它后面挡住的省掉
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.twirl = { value: 0 }; m.cut = { value: -1 }; // twirl：烟纸那一截绕着转多少，点着的那支用。cut：从点火那头切掉几成
  m.onBeforeCompile = (s, r) => {
    was.call(m, s, r); s.uniforms.uSoft = softbox; s.uniforms.uTwirl = m.twirl; s.uniforms.uCut = m.cut; const grain = "if (sv > .02) {"; if (!s.fragmentShader.includes(grain)) throw Error("细烟：银砂的写法变了");
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTwirl; varying float vLong;").replace("#include <uv_vertex>", `#include <uv_vertex>
 vLong = uv.y; if (uv.y < ${SPLIT.toFixed(7)}) { vMapUv.x += uTwirl; vMetalnessMapUv.x += uTwirl; vRoughnessMapUv.x += uTwirl; vBumpMapUv.x += uTwirl; }`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSoft, uCut; varying float vLong;").replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>" + (cuts ? "\n if (vLong < uCut) discard;" : ""))
      .replace(grain, `sv *= vMapUv.y < ${(1 - SLIM.TIP / SLIM.CL).toFixed(4)} ? .16 : .42; ${grain}`) // 银嘴是哑银，只留一点点砂；银字多留些
      .replace("#include <lights_fragment_maps>", `
 { float r0 = material.roughness, silver = smoothstep(.06, .40, metalnessFactor), foil = silver * (1. - metalnessFactor); IncidentLight board; board.visible = true; material.roughness = mix(r0, max(.33, r0 - .12), silver); // 哑银：中间一道柔光，往两边沉下去
   board.direction = normalize(vec3(-.34, .30, .88)); board.color = mix(vec3(.90, .92, .95), vec3(1., .985, .96), silver) * uSoft * (mix(.95, 1.60, silver) + 1.5 * foil); RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   board.direction = normalize(vec3(.90, .10, .30)); board.color = vec3(.90, .95, 1.) * uSoft * mix(.42, .55, silver); RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   material.roughness = r0; }
#include <lights_fragment_maps>`).replace("#include <opaque_fragment>", `{ float turn = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.); float pale = smoothstep(.5, .9, metalnessFactor); outgoingLight *= mix(mix(.34, .06, pale), 1., smoothstep(0., mix(.62, 1., pale), turn)); // 烫银的字和环再亮也留着花纹，不会白成一片
 float leaf = smoothstep(.15, .40, metalnessFactor) * (1. - pale); vec3 over = max(outgoingLight - .46, 0.); outgoingLight = mix(outgoingLight, min(outgoingLight, .46) + .30 * (1. - exp(-over / .55)), leaf); }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key.call(m) + "-slender" + (cuts ? "" : "-whole"); return m;
}

export function buildCoffret(q) {
  const { width: w, depth: d, height: h, lid, wall, inset, neck } = BOX, low = h - lid, root = new THREE.Group(), bed = new THREE.Group(), pivot = new THREE.Group(), cover = new THREE.Group(), lift = { value: 0 };
  root.add(bed); // 平躺的坐标竖起来：x 朝上，y 朝人，z 朝右
  bed.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 1, 0), V(0, 0, 1), V(1, 0, 0))); bed.position.set(0, w / 2, -h / 2);
  const size = [[w, d], [w, d], [w, h], [w, h], [d, h], [d, h]], skins = size.map((s, i) => leather(q.skin[i * 2], q.skin[i * 2 + 1], s));
  const card = boarded({ color: 0x131315, roughness: 0.62 }, 1), lip = boarded({ color: 0x6a6b70, roughness: 0.5 }, 1), edge = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.085, 0.09, 0.1), roughness: 0.42 }), mats = [...skins, lining(q.inside), card, edge, lip];
  const base = new THREE.Mesh(loft(dish(low, FACE.back, FACE.card), false), mats), top = new THREE.Mesh(loft(dish(lid, FACE.front, FACE.lid), true), mats);
  base.name = "coffret-base"; top.name = "coffret-lid";
  pivot.position.set(0, low, -d / 2); cover.position.set(0, -low, d / 2); cover.add(top); pivot.add(cover); bed.add(base, pivot);
  const inner = new THREE.Group(); bed.add(inner); inner.add(new THREE.Mesh(loft(collar(), false), mats)); // 内框
  const spine = new THREE.Mesh(new THREE.BoxGeometry(w - 0.08, 0.05, 0.05), card); spine.position.set(0, low, -d / 2 + 0.03); bed.add(spine);
  // 两张纸。银徽页把盒口整个盖严，说明书短一截，两头露出烟
  const long = w - 2 * inset - 2 * FRAME - 0.05, deep = d - 2 * inset - 2 * FRAME - 0.05;
  const rim = new THREE.MeshStandardMaterial({ color: 0x9a958b, roughness: 0.8 }), dusk = new THREE.MeshStandardMaterial({ color: 0x3c3d41, roughness: 0.6 });
  const crest = sheet(long, deep, crested(q.crest, [long, deep], lift), stock("white", [long, deep], 0.05, { color: 0xd9d6cf, roughness: 0.86 }), rim, 0.012);
  { const uv = crest.geometry.attributes.uv, n = crest.geometry.attributes.normal; for (let i = 0; i < uv.count; i++) if (n.getY(i) > 0.5) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * long / 12.05, 0.5 + (uv.getY(i) - 0.5) * deep / 5.75); } // 银徽照原来的大小，纸往外接着铺
  const note = sheet(10.95, 5.06, stock("note", [10.95, 5.06], 0.06, { map: q.cards[0], roughness: 0.5 }), stock("note", [10.95, 5.06], 0.06, { map: q.cards[1], roughness: 0.5 }), dusk, 0.010);
  // 挡纸：平躺的一半压着靠开口那四支，折下去的一半插在盒壁里面。点一下就抽走，不拿在手里；换新的一包才会再有
  const STRIP = 2.5, strip = folded(long + 0.02, STRIP, 1.1, varnished(stock("strip", [long + 0.02, STRIP], 0.07, { color: 0x151517, roughness: 0.82 }), q.crest[2], STRIP), stock("strip", [long + 0.02, STRIP], 0.07, { color: 0x151517, roughness: 0.82 }), new THREE.MeshStandardMaterial({ color: 0x8e8d8a, roughness: 0.8 }));
  crest.name = "coffret-crest"; note.name = "coffret-note"; strip.name = "coffret-strip";
  // 先放下的在底下，从下往上是挡纸、说明书、银徽页，说明书整张盖在挡纸上面。盖子里从里往外靠
  const sheets = [strip, note, crest], LEVEL = [neck - 0.115, neck - 0.040, neck - 0.006], across = (o) => (o === strip ? d / 2 - inset - FRAME - STRIP / 2 - 0.02 : o === note ? 0.12 : 0);
  // 玩够了就搁在桌上靠近人的地方，画面里只露一个角。次序固定：银徽页垫在底下，说明书盖在上面，转开一个角度，两张各露各的角。desk 由场景挂到桌面上
  const desk = new THREE.Group(), FLAT = new THREE.Quaternion(), LAID = new Map([[crest, [-5.9, 14.5, 1.06, 0.08]], [note, [-6.1, 15.8, 0.80, 0.13]]]), CURL = { crest: [0.05, 0.07, 0.04], note: [0.05, 0.08, -0.04] };
  const shades = new Map([[crest, shade(long, deep)], [note, shade(10.95, 5.06)]]); desk.add(...shades.values());
  const spot = (o, where) => { if (where !== "desk") return { parent: bed, p: V(0, LEVEL[o.level], across(o)), q: FLAT }; const [x, z, a, high] = LAID.get(o); return { parent: desk, p: V(x, high, z), q: new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), a) }; };
  for (const o of sheets) supple(o);
  const aim = (o, where) => { const there = sheets.filter((q) => q !== o && q.at === where); o.at = null; o.from = where; o.level = there.length; if (where === "desk") o.high = LAID.get(o)[3]; };
  const seat = (o, where) => { aim(o, where); const { parent, p, q } = spot(o, where); parent.add(o); o.position.copy(p); o.quaternion.copy(q); o.scale.setScalar(1); o.at = where; o.visible = true; };
  const take = (o) => { const was = o.at; o.at = null; o.from = was; for (const q of sheets) if (q !== o && q.at === was && q.level > o.level) { q.level--; if (was === "in") q.position.y = LEVEL[q.level]; } };
  // 二十支：上下两层，每层十支挨着。银嘴朝上，印字朝外，往开口那边偏一点
  const tilt = 24 * PI / 180, laid = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, Math.sin(tilt), -Math.cos(tilt)), V(1, 0, 0), V(0, -Math.cos(tilt), -Math.sin(tilt))));
  const homes = slimHomes().map(({ layer, y, z }, i) => ({ p: V(0, TOP + y, z), row: layer, col: i % SLIM.PER_ROW }));
  const film = wrapping(BOX); bed.add(film.root);
  const beneath = (c) => c.home.z > d / 2 - inset - FRAME - 2.55, CORE = [new THREE.Color(0x141414), new THREE.Color(0x9a958b)]; // 银徽页的纸芯是白的，嵌在盒口时只剩头发丝一条，亮着会断断续续，拿出来才显
  let hinge = 0;
  const moveLid = (t) => { hinge = t; pivot.rotation.x = -t * OPEN; };
  const show = (open) => { inner.visible = open; for (const o of sheets) if (o.at) o.visible = o.at === "desk" || (open && o.at !== "out"); };
  const out = {
    root, bed, desk, base, top, sheets, strip, crest, note, film, homes, laid, lift, moveLid, seat, spot, aim, take, show,
    get hinge() { return hinge; },
    // 盒口上还压着哪张：先银徽页，再说明书
    // 盖在最上面那张（挡纸不算，它不挡着看烟）；被挡纸压着的是靠开口那几支
    get covering() { return sheets.filter((o) => o !== strip && o.at === "in").sort((a, b) => b.level - a.level)[0] || null; },
    hides(c) { return crest.at === "in" || crest.near || ((strip.at === "in" || strip.near) && beneath(c)); }, // 整支被纸盖住的烟：不用画
    // 桌上那叠先拿最上面的：说明书在就是说明书。这样总是说明书先回盒里、银徽页再盖上去，次序不会乱
    get pile() { return [note, crest].find((o) => o.at === "desk") || null; },
    under(c) { return strip.at === "in" && beneath(c); },
    reset(where) { for (const o of sheets) { o.at = null; o.still(); } // 从下到上是挡纸、说明书、银徽页。以前存的「靠在盖子上」也算搁在桌上
      if (where?.strip === "out") out.toss(); else seat(strip, "in");
      const out_ = (k) => !!where?.[k] && where[k] !== "in", desk_ = [crest, note].filter((o) => out_("note") || (o === crest && out_("crest"))); for (const o of [note, crest]) if (!desk_.includes(o)) seat(o, "in"); for (const o of desk_) seat(o, "desk"); // 银徽页盖着说明书，说明书在外面，银徽页一定也在外面
      film.reset(); film.root.visible = false; },
    // 每一帧：纸自己晃，影子跟着走，落在桌上或者叠在底下的那张纸上。返回还动没动
    breathe(dt) { let on = false;
      if (strip.at === "in") { // 上面没东西压着，挡纸自己弹起来一点；有纸要放下来，它就让着那张纸，先被压平，不从纸里穿出去
        let room = out.covering ? 0 : 0.075; const edge = strip.position.z - STRIP / 2;
        for (const o of sheets) if (o !== strip && !o.at && o.from === "in") { bed.worldToLocal(o.getWorldPosition(AT)); ON.set(0, 1, 0).applyQuaternion(bed.getWorldQuaternion(WAS).invert().multiply(o.getWorldQuaternion(TURN))); if (Math.abs(ON.y) > 0.3) room = Math.min(room, Math.max(0, (AT.y - ON.z / ON.y * (edge - AT.z) - neck) / 3)); }
        const d = room - strip.lean; if (d < 0 && !out.covering) { strip.lean = room; on = true; } else if (Math.abs(d) > 0.0004) { strip.lean += d * (1 - Math.exp(-dt / 0.11)); on = true; }
      }
      for (const o of sheets) { const loose = !o.at; o.near = loose && o.from === "in" && bed.worldToLocal(o.getWorldPosition(AT)).y < neck + (o === strip ? 0.12 : 0.35); if (o === crest) rim.color.copy(CORE[o.at === "in" || o.near ? 0 : 1]); if (o.visible && o.sway(dt, loose, o.at === "desk" ? CURL[o === crest ? "crest" : "note"] : null)) on = true;
        const s = shades.get(o); if (!s) continue; desk.worldToLocal(o.getWorldPosition(AT)); s.visible = o.at !== "in" && AT.y < 6 && AT.z > 4; if (!s.visible) continue;
        s.position.set(AT.x, Math.max(0.012, ...sheets.map((q) => (q !== o && q.at === "desk" && q.high < (o.high || 0) ? q.high + 0.035 : 0))), AT.z); s.material.uniforms.uUp.value = Math.max(0, AT.y - 0.08); ON.set(1, 0, 0).applyQuaternion(desk.getWorldQuaternion(WAS).invert().multiply(o.getWorldQuaternion(TURN))); s.rotation.y = Math.atan2(-ON.z, ON.x); }
      return on; },
    toss() { strip.at = "out"; strip.visible = false; strip.rotation.set(0, 0, 0); strip.lean = 0; strip.bend = PI / 2; }, // 挡纸扔掉了
    get pages() { const where = (o) => (o.at === "desk" ? "desk" : "in"); return { strip: strip.at === "out" ? "out" : "in", note: where(note), crest: where(crest) }; },
    drop() {
      root.removeFromParent(); desk.removeFromParent(); const done = new Set();
      for (const o of sheets) o.removeFromParent();
      for (const g of [root, desk, ...sheets]) g.traverse((o) => { if (o.cig) return; o.geometry?.dispose(); for (const m of [o.material].flat()) if (m && !done.has(m)) { done.add(m); m.dispose(); } });
      discard([q.skin, q.inside, q.crest, q.cards, q.stone]);
    },
  };
  out.reset(); moveLid(0); show(false); return out;
}

// 烟纸皱的地方，每支转到不一样的角度，排在一起才不像复印的。只换贴图坐标，别的都共用。回来 [形状, 转了多少]
export function creased(geo, body) {
  const n = body.attributes.position.count;
  return [0, 0.38, 0.76, 0.14, 0.52, 0.9, 0.28].map((t) => {
    const g = new THREE.BufferGeometry(), uv = geo.attributes.uv.clone(); for (const k of ["position", "normal", "color"]) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); g.groups = geo.groups;
    for (let i = 0; i < n; i++) if (uv.getY(i) < SPLIT) uv.setX(i, uv.getX(i) + t); g.setAttribute("uv", uv); return [g, t];
  });
}

/* 这一款的烟：身子照定稿的形状，盒里、手里、点着用同一个 */
export function slimKit() {
  const body = slimSide(THREE), plug = slimPlug(THREE);
  return { CL: SLIM.CL, CR: SLIM.CR, MAX: SLIM.MAX, snip: SLIM.SEAM - 0.05, body, plug }; // snip：最多切到哪，再往后就是滤嘴
}
