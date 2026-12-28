// The burning cigarette and everything that comes off it: coal, ash, side smoke, exhaled smoke, sparks.
import * as THREE from "three";
import { GRIT, SAND } from "./metal.js";
const NOISE = `float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }`;
export const CL = 8.4, CR = 0.374, MAX = 5.0; // cm that can burn before the filter

// 烟丝：一条条卷曲的薄片。真的烟灰就是它们烧白以后互相纠着，不是一根光滑的柱子
let seed = 77; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
class Shreds {
  constructor() { this.p = []; this.n = []; this.o = []; this.s = []; this.i = []; }
  add(at, len, wide, mid) { // at(t) → [位置, 外法线]，t 从 -0.5 到 0.5
    const K = 7, base = this.p.length / 3, sd = rnd(), a = new THREE.Vector3(), b = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), twist = (rnd() - 0.5) * 2.4, tilt = (rnd() - 0.5) * 1.1;
    for (let k = 0; k <= K; k++) { const t = k / K - 0.5; a.set(...at(t - 0.04)[0]); b.set(...at(t + 0.04)[0]); const [p, m] = at(t); b.sub(a).normalize(); n.set(...m).normalize().applyAxisAngle(b, tilt + twist * t); w.crossVectors(b, n).normalize(); n.crossVectors(w, b); const h = wide * (0.5 - 0.28 * (2 * Math.abs(t)) ** 3); for (const s of [-1, 1]) { this.p.push(p[0] + w.x * h * s, p[1] + w.y * h * s, p[2] + w.z * h * s); this.n.push(n.x + w.x * s * 0.35, n.y + w.y * s * 0.35, n.z + w.z * s * 0.35); this.o.push(...mid); this.s.push(sd); } }
    for (let k = 0; k < K; k++) { const u = base + k * 2; this.i.push(u, u + 1, u + 2, u + 1, u + 3, u + 2); }
  }
  build() { const g = new THREE.BufferGeometry(); for (const [k, v, n] of [["position", this.p, 3], ["normal", this.n, 3], ["aO", this.o, 3], ["aS", this.s, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); g.setIndex(this.i); return g; }
}
const wound = () => { // 沿着烟身一圈圈盖满，烧到哪露到哪
  const S = new Shreds(), N = 1500, y0 = -CL / 2 - 0.05; for (let i = 0; i < N; i++) { const y = y0 + ((i + rnd()) / N) * (MAX + 0.4), f = i * 2.39996 + rnd(), r = CR * (0.80 + 0.15 * rnd()), len = 0.09 + rnd() ** 2 * 0.24, al = (rnd() - 0.5) * 2.9, up = 0.004 + rnd() ** 3 * 0.05, wav = (rnd() - 0.5) * 0.08; S.add((t) => { const g = f + (t * len * Math.sin(al)) / r + wav * Math.sin(t * 9), q = r + up * (4 * t * t - 0.3); return [[Math.cos(g) * q, y + t * len * Math.cos(al), Math.sin(g) * q], [Math.cos(g), 0, Math.sin(g)]]; }, len, 0.020 + rnd() * 0.030, [Math.cos(f) * r * 0.9, y, Math.sin(f) * r * 0.9]); }
  return S.build(); };
const crown = () => { // 烟灰最前头：参差不齐的一簇，跟着头走
  const S = new Shreds(); for (let i = 0; i < 190; i++) { const f = rnd() * 6.283, r = CR * 0.84 * Math.sqrt(rnd()), len = 0.06 + rnd() ** 2 * 0.17, dir = new THREE.Vector3(rnd() - 0.5, (rnd() - 0.62) * 0.9, rnd() - 0.5).normalize(), c = [Math.cos(f) * r, 0.03 - 0.10 * rnd() * (1 - (r / CR) ** 2) - rnd() * 0.03, Math.sin(f) * r], bow = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.35 * len); S.add((t) => { const k = 1 - 4 * t * t; return [[c[0] + dir.x * len * t + bow.x * k, c[1] + dir.y * len * t + bow.y * k, c[2] + dir.z * len * t + bow.z * k], [c[0] * 2 + 0.01, -0.5, c[2] * 2]]; }, len, 0.020 + rnd() * 0.028, c); }
  return S.build(); };
// 掉下来的一小团：碎的灰芯，外面支棱着几根
export function ashLump() {
  const g = new THREE.IcosahedronGeometry(0.72, 3), p = g.attributes.position, v = new THREE.Vector3(), pos = [], nor = [], col = [], h = (x, y, z) => Math.sin(x * 5.1 + y * 3.3) * Math.sin(y * 4.7 + z * 6.1) * Math.sin(z * 5.3 - x * 2.9), put = (q) => { const src = q.index ? q.toNonIndexed() : q, a = src.attributes; for (let i = 0; i < a.position.count; i++) { pos.push(a.position.getX(i), a.position.getY(i), a.position.getZ(i)); nor.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)); const s = a.aS ? a.aS.getX(i) : 0.25 + 0.3 * h(pos.at(-3) * 2, pos.at(-2) * 2, pos.at(-1) * 2), k = (a.aS ? (s < 0.12 ? 0.12 : 0.30 + 0.26 * s) : 0.20 + 0.16 * Math.max(0, s)) * (0.62 + 0.5 * Math.min(1, Math.max(0, pos.at(-2) + 0.6))); col.push(k, k * 0.985, k * 0.965); } };
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.42 * h(v.x * 1.6, v.y * 1.6, v.z * 1.6) + 0.22 * h(v.z * 4, v.x * 4, v.y * 4); p.setXYZ(i, v.x * k * 1.15, v.y * k * 0.72, v.z * k); } g.computeVertexNormals(); put(g);
  const S = new Shreds(); for (let i = 0; i < 120; i++) { const d = new THREE.Vector3(rnd() - 0.5, rnd() - 0.42, rnd() - 0.5).normalize(), out = 0.92 + 0.26 * rnd(), c = [d.x * 0.92 * out, d.y * 0.58 * out, d.z * 0.8 * out], len = 0.28 + rnd() ** 2 * 0.7, a = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(d).normalize(), up = -0.22 + rnd() * 0.34; S.add((t) => { const k = up * 4 * t * t; return [[c[0] + a.x * len * t + d.x * k, c[1] + a.y * len * t + d.y * k, c[2] + a.z * len * t + d.z * k], [d.x, d.y, d.z]]; }, len, 0.07 + rnd() * 0.11, c); } put(S.build());
  const o = new THREE.BufferGeometry(); for (const [k, q] of [["position", pos], ["normal", nor], ["color", col]]) o.setAttribute(k, new THREE.Float32BufferAttribute(q, 3)); return o;
}

// uB：烧到哪；uE：烟灰的头在哪；uG：多热（放着 0.2，吸的时候 1.1）；uK：掐扁了多少
const COAL = `uniform float uB, uE, uG, uL, uT, uK;
vec3 coal(float d, float gap){ float pull = smoothstep(.35, 1.05, uG), live = smoothstep(.03, .19, uG); float h = exp(-max(d, 0.) * mix(7.5, 3.4, pull)) * live; float t = clamp(h * (.42 + .85 * pull) * mix(.55, 1.15, gap), 0., 1.3);
 return mix(vec3(.85, .045, .004), mix(vec3(1., .20, .018), vec3(1., .50, .13), smoothstep(.55, 1.15, t)), smoothstep(.08, .55, t)) * t * (.62 + 3.3 * pull * t); }`;
const NOEMBER = THREE.ShaderChunk.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );", "getPointLightInfo( pointLight, geometryPosition, directLight );\n\t\tif ( UNROLLED_LOOP_INDEX == 2 ) directLight.color = vec3( 0. ); // 烟头那盏灯只照别的东西：离烟身太近，会照出一个圆斑");
const SAG = "transformed.x += pow(max(uB - AT, 0.), 2.) * .05 * uL;";

const PALE = "smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))", CIGSAND = SAND(`vMapUv * vec2(${(2 * Math.PI * CR).toFixed(3)}, ${CL.toFixed(1)})`, PALE);
export function foiled(m) { m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + GRIT).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n#ifdef USE_MAP\n${CIGSAND}\n#endif`); }; m.customProgramCacheKey = () => "foiled"; return m; } // 盒里那二十支的烫银

export function buildLive(side, filterEnd) {
  const u = { uB: { value: -CL / 2 }, uE: { value: -CL / 2 - 1 }, uG: { value: 0 }, uL: { value: 0 }, uT: { value: 0 }, uK: { value: 0 } }, group = new THREE.Group();
  const patch = (m, key, vs, fs) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); vs(s); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${COAL}\n${NOISE}`).replace("#include <lights_fragment_begin>", NOEMBER); fs(s); }; m.customProgramCacheKey = () => key; return m; };
  // 烟身：纸，加上被烟丝盖着的灰芯
  const rodM = patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1 }), "rod", (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nuniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${NOISE}`).replace("#include <begin_vertex>", `#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * smoothstep(uB + .95, uB + .02, position.y); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.20 + .55 * fold - .5 * ridge); transformed.x += vC * .10 * sin((position.y - uB) * 5.); ${SAG.replace("AT", "position.y")}`); }, (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n#include <common_>\nvarying float vY, vA, vC;").replace("#include <map_fragment>", `#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = uL * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = uL * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // 往外：一圈黑边，再是一点焦黄
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * uL * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // 吸的时候，热从纸里透出来一点`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }\n#ifdef USE_MAP\n" + CIGSAND + "\n#endif").replace("#include <common_>", GRIT)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor *= 1. - max(ash, max(brown, black));").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += fireK;"); });
  // 盖在外面的烟丝，和最前头那一簇
  const shredM = (tip) => patch(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }), tip ? "crown" : "shreds", (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uB, uE, uL, uG; attribute vec3 aO; attribute float aS; varying float vY, vS;").replace("#include <begin_vertex>", tip ? `#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.x += pow(max(uB - uE, 0.), 2.) * .05;` : `#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${SAG.replace("AT", "position.y")}`); }, (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vY, vS;").replace("#include <color_fragment>", `#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += fireK;"); });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CL, 44, 190, true), rodM), shreds = new THREE.Mesh(wound(), shredM(false)), tuft = new THREE.Mesh(crown(), shredM(true)), end = new THREE.Mesh(new THREE.CircleGeometry(CR, 28).rotateX(-Math.PI / 2), filterEnd), raw = new THREE.Mesh(new THREE.CircleGeometry(CR, 28).rotateX(Math.PI / 2), null);
  // 头上那簇底下垫一块暗的，免得看穿
  const plug = new THREE.Mesh(new THREE.CircleGeometry(CR * 0.84, 24).rotateX(Math.PI / 2), patch(new THREE.MeshStandardMaterial({ roughness: 1, color: 0x2c2a29 }), "plug", (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uB, uE;").replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.x += pow(max(uB - uE, 0.), 2.) * .05;"); }, (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += coal(uB - uE, .8) * .8;"); }));
  end.position.y = CL / 2; raw.position.y = -CL / 2; shreds.frustumCulled = tuft.frustumCulled = false; group.add(rod, shreds, tuft, plug, end, raw); group.visible = false;
  const S = { burnt: 0, ash: 0, lit: false, heat: 0, crush: 0 };
  return { group, rod, S, dress(leaf) { rodM.map = side.map; rodM.metalnessMap = rodM.roughnessMap = rodM.bumpMap = side.metalnessMap; rodM.bumpScale = side.bumpScale; rodM.needsUpdate = true; raw.material = leaf; },
    update(t) { u.uT.value = t; u.uL.value = S.lit || S.burnt > 0 ? 1 : 0; u.uB.value = -CL / 2 + S.burnt; u.uE.value = u.uB.value - S.ash; u.uG.value = S.heat; u.uK.value = S.crush; const on = S.burnt > 0; shreds.visible = tuft.visible = plug.visible = on; tuft.position.y = u.uE.value + 0.02; plug.position.y = u.uE.value + 0.055; raw.visible = !on; },
    end(v) { return group.localToWorld(v.set(0, u.uE.value - 0.05, 0)); }, coal(v) { return group.localToWorld(v.set(0, u.uB.value - 0.1, 0)); } };
}

export class Sparks {
  constructor(scene) { this.p = []; const N = (this.N = 60), g = new THREE.BufferGeometry(); this.a = new THREE.BufferAttribute(new Float32Array(N * 6), 3); this.c = new THREE.BufferAttribute(new Float32Array(N * 6), 3); g.setAttribute("position", this.a); g.setAttribute("color", this.c); this.o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); this.o.frustumCulled = false; this.o.renderOrder = 9; scene.add(this.o); }
  burst(v, n, power = 1, dx = -1) { for (let i = 0; i < n; i++) this.p.push({ x: v.x, y: v.y, z: v.z, vx: (dx * (2 + Math.random() * 7) + (Math.random() - 0.5) * 5) * power, vy: (1.5 + Math.random() * 7) * power, vz: (Math.random() - 0.3) * 7 * power, age: 0, life: 0.12 + Math.random() * 0.34 }); while (this.p.length > this.N) this.p.shift(); }
  step(dt) { const s = dt / 1000; this.p = this.p.filter((q) => (q.age += s) < q.life); for (let i = 0; i < this.N; i++) { const q = this.p[i], j = i * 2; if (!q) { this.a.setXYZ(j, 0, 0, -99); this.a.setXYZ(j + 1, 0, 0, -99); continue; } q.vy -= 22 * s; const px = q.x, py = q.y, pz = q.z; q.x += q.vx * s; q.y += q.vy * s; q.z += q.vz * s; const k = 1 - q.age / q.life; this.a.setXYZ(j, px - q.vx * 0.012, py - q.vy * 0.012, pz); this.a.setXYZ(j + 1, q.x, q.y, q.z); this.c.setXYZ(j, 3 * k, k, 0.05); this.c.setXYZ(j + 1, 9 * k, 5.5 * k, 2 * k); } this.a.needsUpdate = this.c.needsUpdate = true; this.o.visible = this.p.length > 0; return this.o.visible; }
}
