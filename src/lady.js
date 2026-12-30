// 女款打火机（VA-11 HALL-A）：珠光漆的壳，烟是贝壳嵌进去的，人是贴上去的珐琅徽章，银边包着。真的「メタル貼り」女款就是这样做：徽章只固定在机身上，脑袋叠在盖子前面，开了盖还立在那
import * as THREE from "three"; import { finish } from "./metal.js";
const F = (v) => v.toFixed(4);

// 漆：底色里有很细的珠光粉，正着看亮，斜着看往蓝紫里沉；上面一层清漆。材料图第四格：0 漆，0.5 激光打掉漆露出来的银，1 贝壳
export function lacquer(m, T, { w, h, gloss = 0.07, pearl = 0.42, grain = 1 } = {}) {
  finish(m, { key: "lacquer" + gloss + pearl + grain, from: 0.86, to: 1.55, vpars: "\nattribute vec3 aT; centroid varying vec3 vTg;", vertex: "\n vTg = normalMatrix * aT;", pars: `
centroid varying vec3 vTg;`, shade: `
 float mat4th = texture2D(roughnessMap, vRoughnessMapUv).r, shell = smoothstep(.60, .92, mat4th), bare = smoothstep(.16, .40, mat4th) * (1. - smoothstep(.55, .75, mat4th));
 { vec3 V = normalize(vViewPosition), N = normalize(vNormal), Tg = normalize(vTg), Bt = cross(N, Tg); float nv = clamp(dot(N, V), 0., 1.); vec2 q = vNormalMapUv.y < .06 ? vPos.xz : vNormalMapUv * vec2(${F(w)}, ${F(h)}); // 盖顶和底面的贴图坐标是压成一条线的，珠光粉照实际位置撒
 vec3 s = sand(q * 1.7); float lac = 1. - max(shell, bare);
 diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * vec3(.34, .22, .62), diffuseColor.rgb * vec3(1.02, 1., 1.03), smoothstep(.10, .95, nv)) * (1. + .11 * s.y * ${F(grain)}), lac);
 normal = normalize(normal + (Tg * s.x + Bt * s.y) * .055 * ${F(grain)} * lac); metalnessFactor = mix(${F(pearl)}, 1., bare);
 // 贝壳：一片一片磨薄了拼的，每片朝向差一点；转起来粉、绿、蓝轮着亮
 if (shell > .01) { vec2 g = q * vec2(2.1, 2.5) + vec2(mn(q * 2.3), mn(q * 2.3 + 9.)) * .55, c = floor(g); vec3 h3 = mh3(c + 57.) - .5; vec2 w2 = q + vec2(mn(q * 1.7), mn(q * 1.7 + 5.)) * .8; float line = mn(vec2(w2.x * 1.6 + w2.y * 2.2 + h3.z * 5., w2.y * 4.6 - w2.x * 3.4)), silk = mn(vec2(w2.x * 7. + w2.y * 5., w2.y * 24. - w2.x * 17.));
  vec3 n2 = normalize(N + Tg * (h3.x * .34 + (line - .5) * .30) + Bt * (h3.y * .34 + (silk - .5) * .14)); float ph = 1.15 * dot(n2, V) + .75 * dot(n2, Tg) + .50 * line + h3.z * .35 + .25; vec3 rain = vec3(.5 + .5 * cos(6.2832 * ph), .5 + .5 * cos(6.2832 * ph + 2.35), .88 + .12 * cos(6.2832 * ph + 4.4)); // 只在粉、藕荷、水青之间走
  vec3 nacre = mix(vec3(1.06, .92, 1.02), rain * vec3(1.06, 1.02, 1.06), .46) * (.96 + .26 * line + .16 * silk); diffuseColor.rgb = mix(diffuseColor.rgb, nacre * mix(.80, 1.04, diffuseColor.g), shell); normal = normalize(mix(normal, n2, shell)); metalnessFactor = mix(metalnessFactor, .12, shell); roughnessFactor = mix(roughnessFactor, .24, shell); } }`,
    light: "\n material.clearcoat = 1. - bare;" });
  return m;
}
// 徽章面：银底上刻了发丝和毛领，填一层透明珐琅，颜色就是原图；亮的地方珐琅薄，银透出来，转着看一根一根闪。第四格：1 珐琅，0 银
function cloison(m) {
  return finish(m, { key: "cloison", from: 0.86, to: 1.55, shade: `
 float ena = texture2D(roughnessMap, vRoughnessMapUv).r; { float l = dot(diffuseColor.rgb, vec3(.3, .59, .11)), thin = smoothstep(.10, .42, l); metalnessFactor = mix(1., mix(.08, .46, thin), ena); roughnessFactor = mix(roughnessFactor, mix(.42, .22, thin), ena); }`, light: "\n material.clearcoat = ena * .7;" });
}
// 照外形切出来的一块板：正面平的，边上倒一点圆角，侧壁是银的
function plaque({ at: [X, Y, WW, HH], loops }, LW, LH, z0, t) {
  const R = 0.014, face = { p: [], u: [], i: [] }, wall = { p: [], n: [], i: [] }, rings = loops.map(([hole, ...v]) => { let p = []; for (let i = 0; i < v.length; i += 2) p.push([v[i] / 1000 - LW / 2, LH - v[i + 1] / 1000]); let a = 0; p.forEach(([x, y], i) => { const [u, w] = p[(i + 1) % p.length]; a += x * w - u * y; }); if (a > 0 === !!hole) p.reverse(); return { hole: !!hole, p }; }); // 外圈逆时针，洞顺时针：右手边永远是外面
  for (const r of rings) r.n = r.p.map((q, i) => { const a = r.p[(i + r.p.length - 1) % r.p.length], b = r.p[(i + 1) % r.p.length], e = (s, d) => { const x = d[0] - s[0], y = d[1] - s[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; }, [ax, ay] = e(a, q), [bx, by] = e(q, b), l = Math.hypot(ax + bx, ay + by) || 1; return [(ax + bx) / l, (ay + by) / l]; });
  const outer = rings.filter((r) => !r.hole), inside = (p, [x, y]) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  for (const r of outer) { const holes = rings.filter((h) => h.hole && inside(r.p, h.p[0])), all = [r, ...holes], V = (l) => l.p.map(([x, y], i) => new THREE.Vector2(x - l.n[i][0] * R, y - l.n[i][1] * R)), sh = all.map(V), tri = THREE.ShapeUtils.triangulateShape(sh[0], sh.slice(1)), b = face.p.length / 3; for (const q of sh.flat()) { face.p.push(q.x, q.y, z0 + t); face.u.push((q.x + LW / 2 - X) / WW, 1 - (LH - q.y - Y) / HH); } for (const k of tri) face.i.push(...k.map((v) => v + b)); }
  for (const { p, n } of rings) { const rows = [[0, 0, 1, 0], [0, t - R, 1, 0], ...[1, 2, 3].map((i) => { const a = (Math.PI / 2) * (i / 3); return [R * (1 - Math.cos(a)), t - R + R * Math.sin(a), Math.cos(a), Math.sin(a)]; })], b = wall.p.length / 3, N = p.length; for (const [d, z, k, s] of rows) p.forEach(([x, y], i) => { wall.p.push(x - n[i][0] * d, y - n[i][1] * d, z0 + z); wall.n.push(n[i][0] * k, n[i][1] * k, s); }); for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < N; i++) { const a = b + j * N + i, c = b + j * N + ((i + 1) % N); wall.i.push(a, c, a + N, c, c + N, a + N); } }
  const g = new THREE.BufferGeometry(), w = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(face.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(face.u, 2)); g.setAttribute("normal", new THREE.Float32BufferAttribute(face.p.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3)); g.setIndex(face.i); w.setAttribute("position", new THREE.Float32BufferAttribute(wall.p, 3)); w.setAttribute("normal", new THREE.Float32BufferAttribute(wall.n, 3)); w.setIndex(wall.i); return [g, w];
}
export function badge({ mark, markN, markO, outline }, env, LW, LH, LD) {
  const g = new THREE.Group(), [face, wall] = plaque(outline, LW, LH, LD / 2 - 0.004, 0.092), silver = finish(new THREE.MeshPhysicalMaterial({ color: 0xe9e9ee, metalness: 1, roughness: 0.17, side: THREE.DoubleSide, envMap: env, envMapIntensity: 0.72 }), { key: "rim", from: 0.86, to: 1.55 });
  g.add(new THREE.Mesh(face, cloison(new THREE.MeshPhysicalMaterial({ map: mark, normalMap: markN, roughness: 1, metalness: 1, roughnessMap: markO, clearcoat: 1, clearcoatRoughness: 0.05, envMap: env, envMapIntensity: 0.72 }))), new THREE.Mesh(wall, silver)); return g;
}
