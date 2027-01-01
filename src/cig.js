// The burning cigarette and everything that comes off it: coal, ash, side smoke, exhaled smoke, sparks.
import { softbox } from "./look.js";
import * as THREE from "three";
import { GRIT, SAND, grit, calm } from "./metal.js"; import { squeezable } from "./capsule.js";
const NOISE = `float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }`;
export const CL = 8.4, CR = 0.374, MAX = 5.0; // cm that can burn before the filter

// 烟丝：一条条卷曲的薄片。真的烟灰就是它们烧白以后互相纠着，不是一根光滑的柱子
let seed = 77; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shredSteps = 7, shredVertices = 2 * (shredSteps + 1);
class Shreds {
  constructor() { this.p = []; this.n = []; this.o = []; this.s = []; this.i = []; }
  add(at, len, wide, mid) { // at(t) → [位置, 外法线]，t 从 -0.5 到 0.5
    const K = shredSteps, base = this.p.length / 3, sd = rnd(), a = new THREE.Vector3(), b = new THREE.Vector3(), w = new THREE.Vector3(), n = new THREE.Vector3(), twist = (rnd() - 0.5) * 2.4, tilt = (rnd() - 0.5) * 1.1;
    for (let k = 0; k <= K; k++) { const t = k / K - 0.5; a.set(...at(t - 0.04)[0]); b.set(...at(t + 0.04)[0]); const [p, m] = at(t); b.sub(a).normalize(); n.set(...m).normalize().applyAxisAngle(b, tilt + twist * t); w.crossVectors(b, n).normalize(); n.crossVectors(w, b); const h = wide * (0.5 - 0.28 * (2 * Math.abs(t)) ** 3); for (const s of [-1, 1]) { this.p.push(p[0] + w.x * h * s, p[1] + w.y * h * s, p[2] + w.z * h * s); this.n.push(n.x + w.x * s * 0.35, n.y + w.y * s * 0.35, n.z + w.z * s * 0.35); this.o.push(...mid); this.s.push(sd); } }
    for (let k = 0; k < K; k++) { const u = base + k * 2; this.i.push(u, u + 1, u + 2, u + 1, u + 3, u + 2); }
  }
  build() { const g = new THREE.BufferGeometry(); g.userData.each = 42; for (const [k, v, n] of [["position", this.p, 3], ["normal", this.n, 3], ["aO", this.o, 3], ["aS", this.s, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); g.setIndex(this.i); return g; }
}
const wound = (CL, CR, MAX) => { // 沿着烟身一圈圈盖满，烧到哪露到哪
  const S = new Shreds(), N = 1500, y0 = -CL / 2 - 0.05; for (let i = 0; i < N; i++) { const y = y0 + ((i + rnd()) / N) * (MAX + 0.4), f = i * 2.39996 + rnd(), r = CR * (0.80 + 0.15 * rnd()), len = 0.09 + rnd() ** 2 * 0.24, al = (rnd() - 0.5) * 2.9, up = 0.004 + rnd() ** 3 * 0.05, wav = (rnd() - 0.5) * 0.08; S.add((t) => { const g = f + (t * len * Math.sin(al)) / r + wav * Math.sin(t * 9), q = r + up * (4 * t * t - 0.3); return [[Math.cos(g) * q, y + t * len * Math.cos(al), Math.sin(g) * q], [Math.cos(g), 0, Math.sin(g)]]; }, len, 0.020 + rnd() * 0.030, [Math.cos(f) * r * 0.9, y, Math.sin(f) * r * 0.9]); }
  return S.build(); };
const crown = (CR) => { // 烟灰最前头：参差不齐的一簇，跟着头走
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
// 掐灭时的变形。uW：弯的方向（烟身自己的横截面里）、弯多少、压短多少；uF：朝上的方向和缸底多高。
//   烧线往上 1 厘米以内先一节节压短，再折弯，最后碰到缸底的那点摊平，不会插进去
const BEND = 1.0, ARC = 0.62;
const WARP = `uniform vec4 uW, uF; uniform vec2 uSag;
vec3 warp(vec3 p, inout vec3 n, float y){ if (uK < .001) return p; float s = y - uB, near = 1. - smoothstep(0., 1.15, s); p.y += uW.w * near * near; p.xz *= 1. + uK * near * .055 * sin(s * 31. + 2. * sin(p.x * 9.));
 float d = max(${BEND.toFixed(2)} - (p.y - uB), 0.), A = uW.z, a = A * min(d / ${ARC}, 1.), rest = max(d - ${ARC}, 0.); vec3 c = vec3(0., p.y, 0.), e = vec3(uW.x, 0., uW.y), w = vec3(-uW.y, 0., uW.x);
 if (d > 0. && A > .001) { float R = ${ARC} / A, side = R * (1. - cos(a)) + rest * sin(A), down = R * sin(a) + rest * cos(A); c = e * side + vec3(0., uB + ${BEND.toFixed(2)} - down, 0.); vec3 u = e * cos(a) + vec3(0., sin(a), 0.), up = -e * sin(a) + vec3(0., cos(a), 0.); p = c + u * dot(p, e) + w * dot(p, w); n = u * dot(n, e) + w * dot(n, w) + up * n.y; }
 float h = dot(p, uF.xyz) - uF.w; if (h < .05) { float lift = .05 * exp(h / .05 - 1.) - h; p += uF.xyz * lift; vec3 o = p - c; o -= uF.xyz * dot(o, uF.xyz); p += o * min(lift * 1.1, .5); } return p; }`;
const SAG = "transformed.xz += pow(max(uB - AT, 0.), 2.) * uSag;";

export const grain = { value:1 };
const PALE = "smoothstep(.3, .7, metalnessFactor) * (1. - smoothstep(.30, .55, (max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), .001)))", CIGSAND = SAND(`vMapUv * vec2(${(2 * Math.PI * CR).toFixed(3)}, ${CL.toFixed(1)})`, "uGrain * " + PALE);
export const onPaper = { value: 1 }; // 烟嘴换用更亮的灯以后（主题的 bright），把照在纸上的那份压回来，不然白纸会爆
// 珠光白（Lucy）：纸还是白的，转动的时候面上滑过一层很淡的颜色。颜色照她头发里吸出来的粉、蓝、绿，跟盒子同一套；黄的不要，白烟身上一发黄就像焦油
//   只染反光，不往纸里加颜色，所以正对着看是白的，越往两边斜越显。uPearl 是 0 的主题跟以前一模一样；滤嘴、烧焦的地方、烟灰都不沾。band 是一道柔光，转的时候从烟身上滑过去。22:36 元梁嫌"光泽太嚣张"：颜色变得太快会挤成一条条细彩条，所以 t 的系数要小，让一支烟上只过渡一两个颜色；band 要宽、要淡
export const pearl = { value: 0 };
const PEARL = `
 if (uPearl > 0.) { vec3 V = normalize(vViewPosition), R = reflect(-V, normal); float nv = clamp(dot(normal, V), 0., 1.), hi = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), lo = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b)), white = smoothstep(.45, .75, lo) * smoothstep(.12, .05, hi - lo);
  float t = fract(R.y * .34 + R.x * .26 + nv * .42 + .1) * 4.; vec3 a = vec3(1., .56, .86), b = vec3(.56, .70, 1.), c = vec3(.60, .98, .90), e = vec3(1., .97, 1.);
  vec3 hue = t < 1. ? mix(a, b, smoothstep(0., 1., t)) : t < 2. ? mix(b, c, smoothstep(1., 2., t)) : t < 3. ? mix(c, e, smoothstep(2., 3., t)) : mix(e, a, smoothstep(3., 4., t));
  float k = uPearl * white * mix(.22, .62, pow(1. - nv, 1.4)), sl = (R.x * .55 + R.y * .83 - .30) / .30, band = exp(-sl * sl); vec3 L = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse; float y = dot(L, vec3(.3, .5, .2)), g = dot(hue, vec3(.3, .5, .2));
  vec3 tint = mix(vec3(1.), hue / g, k) * (1. - .09 * uPearl * white); reflectedLight.directDiffuse *= tint; reflectedLight.indirectDiffuse *= tint; reflectedLight.indirectSpecular += mix(hue / g, vec3(1.), .55) * y * uPearl * white * (.11 * band + .04 * pow(1. - nv, 2.)); }`;
const PAPER = "#include <aomap_fragment>\n reflectedLight.indirectDiffuse *= mix(uPaper, 1., metalnessFactor);" + PEARL;
// 银嘴投到手机屏幕上只有几像素。Three 默认把一像素间的法线角差
// 全算成粗糙度，圆锥两侧的反射就被平均成白色。保留原始拉丝贴图和少量抗锯齿。
function brushedTip(s) {
  if (!s.defines?.SLIM_TIP) return;
  s.fragmentShader=s.fragmentShader.replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
#ifdef USE_MAP
  // upright 把色图的 v 坐标反转，嘴端在 v=0。
  if(vMapUv.y<=1.-SLIM_TIP && metalnessFactor>.5) {
    float facing=abs(dot(nonPerturbedNormal,normalize(vViewPosition)));
    float edge=1.-smoothstep(.14,.55,facing);
    material.roughness=clamp(roughnessFactor*.73+min(.054,geometryRoughness*.11)+edge*.20,.25,.63);
    material.specularColor*=vec3(.95,.975,1.);
  }
#endif`).replace("#include <lights_fragment_maps>", `
#ifdef USE_MAP
  { // 定稿里银嘴中间一道宽宽的白、两边收黑，是柔光板照出来的。跟盒子的皮面用同一套板子。
    // 字很细，缩小以后银度被摊薄，门槛放低字才亮。
    float r0=material.roughness, silver=smoothstep(.06,.40,metalnessFactor); IncidentLight board; board.visible=true;
    material.roughness=max(r0,.44);
    board.direction=normalize(vec3(-.26,.34,.90)); board.color=vec3(1.,.975,.945)*uSoft*mix(.95,2.1,silver)*(1.+1.5*silver*(1.-metalnessFactor));
    RE_Direct(board,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
    board.direction=normalize(vec3(.80,.16,.58)); board.color=vec3(.94,.97,1.)*uSoft*mix(.20,.55,silver);
    RE_Direct(board,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
    board.direction=normalize(vec3(-.16,-.72,.67)); board.color=vec3(1.,.955,.91)*uSoft*mix(.22,1.9,silver);
    RE_Direct(board,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
    material.roughness=r0;
  }
#endif
#include <lights_fragment_maps>`).replace("#include <common>", "#include <common>\nuniform float uSoft;");
  s.uniforms.uSoft=softbox;
}

export function foiled(m) { m.onBeforeCompile = (s) => { brushedTip(s); s.uniforms.uGrit = grit; s.uniforms.uCalm = calm; s.uniforms.uPaper = onPaper; s.uniforms.uPearl = pearl; s.uniforms.uGrain = grain; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uPaper, uPearl, uGrain;\n" + GRIT).replace("#include <aomap_fragment>", PAPER).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n#ifdef USE_MAP\n${CIGSAND}\n#endif`); }; m.customProgramCacheKey = () => "foiled"; return m; } // 盒里那二十支的烫银

export const standard = { length: CL, radius: CR, burn: MAX, rows: [7,6,7] };
export function buildLive(side, filterEnd, TOP, LEAF, format = standard, body = null) {
  const { length: CL, radius: CR, burn: MAX } = format;
  const u = { uB: { value: -CL / 2 }, uE: { value: -CL / 2 - 1 }, uG: { value: 0 }, uL: { value: 0 }, uT: { value: 0 }, uK: { value: 0 }, uSag: { value: new THREE.Vector2() }, uW: { value: new THREE.Vector4(1, 0, 0, 0) }, uF: { value: new THREE.Vector4(0, 1, 0, -99) } }, group = new THREE.Group();
  const patch = (m, key, vs, fs) => { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u, { uGrit: grit, uCalm: calm }); vs(s); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n${COAL}\n${NOISE}`).replace("#include <lights_fragment_begin>", NOEMBER); fs(s); }; m.customProgramCacheKey = () => key; return m; };
  // 燃烧末段的焦色带有噪声，最宽处会碰到第一道银棱。只让纸吃到焦色和透光。
  const paperMask = format.ring ? `(uL * (1. - step(${(format.ring - CL / 2 - .15).toFixed(3)}, vY)))` : "uL";
  // 烟身：纸，加上被烟丝盖着的灰芯
  const rodM = squeezable(patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1 }), format.ring ? "rod-ring" : "rod", (s) => { brushedTip(s); s.uniforms.uPaper = onPaper; s.uniforms.uPearl = pearl; s.uniforms.uGrain = grain; s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nuniform float uB, uE, uL, uK; varying float vY, vA; varying float vC; ${NOISE}\n${WARP}`).replace("#include <begin_vertex>", `#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); vec2 dir = vec2(cos(vA), sin(vA)); float past = smoothstep(uB + .02, uB - .07, position.y) * uL; transformed.xz *= 1. - past * (.17 + .05 * sn(dir * 2.4 + position.y * 4.));
 vC = uK * mix(smoothstep(uB + 1.7, uB + .7, position.y) * .34, 1., smoothstep(uB + 1.0, uB + .05, position.y)); float fold = sn(dir * 1.6 + vec2(4., position.y * 5.)) - .5, ridge = abs(sn(vec2(vA * 1.9, position.y * 7.)) - .5); transformed.xz *= 1. + vC * (.16 + .55 * fold - .5 * ridge); ${SAG.replace("AT", "position.y")} vec3 wn = objectNormal; transformed = warp(transformed, wn, position.y); vNormal = normalize(normalMatrix * wn);`); }, (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n#include <common_>\nvarying float vY, vA, vC; uniform float uPaper, uPearl, uGrain;").replace("#include <aomap_fragment>", PAPER).replace("#include <map_fragment>", `#include <map_fragment>
 vec2 ap = vec2(cos(vA), sin(vA)) * 1.7; float line = uB + .075 * (sf(ap * 1.6 + 4.) - .5) + .018 * (sn(ap * 9.) - .5); if (uL > .5 && vY < uE + .05) discard; float d = line - vY, ash = uL * step(0., d), rim = -d;
 float brown = ${paperMask} * smoothstep(.30, .02, rim + .10 * (sn(ap * 2.6 + vY * 2.) - .5)), black = ${paperMask} * smoothstep(.085, .012, rim + .035 * (sn(ap * 6.) - .5)); // 往外：一圈黑边，再是一点焦黄
 diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.40, .23, .12) + vec3(.012, .005, .001), brown * .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .009), black);
 float crumb = sf(vec2(vA * 5., vY * 16.)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.030, .028, .028), vec3(.27, .265, .255), smoothstep(.05, .5, d) * (.30 + .70 * crumb)), ash); diffuseColor.rgb *= 1. - .55 * vC * smoothstep(.75, 0., rim);
 vec3 fireK = ash * coal(d, .55 + .75 * crumb) + (1. - ash) * ${paperMask} * vec3(1., .19, .02) * exp(-max(rim, 0.) * 13.) * smoothstep(.45, 1.1, uG) * .30; // 吸的时候，热从纸里透出来一点`)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n if (vC > .01) { vec3 crease = normalize(cross(dFdx(-vViewPosition), dFdy(-vViewPosition))); normal = normalize(mix(normal, crease, min(vC * 1.3, .9))); }\n#ifdef USE_MAP\n" + CIGSAND + "\n#endif").replace("#include <common_>", GRIT)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 1., max(ash, brown));").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor *= 1. - max(ash, max(brown, black));").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += fireK;"); }));
  // 盖在外面的烟丝，和最前头那一簇
  const shredM = (tip) => patch(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide }), tip ? "crown" : "shreds", (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uB, uE, uL, uG, uK; uniform vec2 uSag; attribute vec3 aO; attribute float aS; varying float vY, vS;").replace("#include <begin_vertex>", tip ? `#include <begin_vertex>
 vS = aS; vY = uE + position.y; float on = uL * step(uE + .03, uB) * (1. - smoothstep(.0, .35, uK)); transformed = mix(aO, transformed, on * mix(.8, 1.15, aS)); transformed.xz += pow(max(uB - uE, 0.), 2.) * uSag;` : `#include <begin_vertex>
 vS = aS; vY = position.y; float old = smoothstep(0., 1.4, uB - aO.y), on = uL * step(uE - .02 + .09 * aS, aO.y) * smoothstep(uB + .01, uB - .05, aO.y) * (1. - smoothstep(.0, .35, uK)); transformed = aO + (transformed - aO) * on; transformed.xz *= (1. - .07 * old + .05 * old * (aS - .5)) * mix(.55, 1., on); ${SAG.replace("AT", "position.y")}`); }, (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vY, vS;").replace("#include <color_fragment>", `#include <color_fragment>
 float d = uB - vY + .05 * (vS - .5), burntOut = smoothstep(.03, .34, d); float tone = fract(vS * 7.31), pale = mix(.24, .52, tone * tone) * (tone < .16 ? .34 : 1.); diffuseColor.rgb = mix(vec3(.045, .040, .038), vec3(pale, pale * .985, pale * .955), burntOut) * (.82 + .36 * sn(vec2(vS * 40., vY * 30.)));
 vec3 fireK = coal(d, fract(vS * 3.7)) * mix(.34, 1., smoothstep(.4, 1.1, uG));`).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += fireK;"); });
  const rod = new THREE.Mesh(body ?? new THREE.CylinderGeometry(CR, CR, CL, 40, 150, true), rodM), shreds = new THREE.Mesh(wound(CL, CR, MAX), shredM(false)), tuft = new THREE.Mesh(crown(CR), shredM(true)), end = new THREE.Mesh(TOP, filterEnd), raw = new THREE.Mesh(LEAF, null); // 两头的形状在 ends.js，自己带着位置
  // 头上那簇底下垫一块暗的，免得看穿
  const plug = new THREE.Mesh(new THREE.CircleGeometry(CR * 0.84, 24).rotateX(Math.PI / 2), patch(new THREE.MeshStandardMaterial({ roughness: 1, color: 0x2c2a29 }), "plug", (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uB, uE, uK;\n" + WARP).replace("#include <begin_vertex>", "#include <begin_vertex>\n transformed.xz += pow(max(uB - uE, 0.), 2.) * uSag; vec3 wn = objectNormal; transformed.y += uE + .055; transformed = warp(transformed, wn, uE + .055); vNormal = normalize(normalMatrix * wn);"); }, (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += coal(uB - uE, .8) * .8;"); }));
  shreds.frustumCulled = tuft.frustumCulled = plug.frustumCulled = rod.frustumCulled = false; group.add(rod, shreds, tuft, plug, end, raw); group.visible = false;
  const S = { burnt: 0, ash: 0, lit: false, heat: 0, crush: 0, bend: 0, short: 0 }, iq = new THREE.Quaternion(), dv = new THREE.Vector3();
  // 世界里的重力投到烟支横截面上。保留投影的长度，烟竖起来时灰尾自然回正。
  const sag = u.uSag.value, gravity = () => {
    dv.set(0, -1, 0).applyQuaternion(iq.copy(group.quaternion).invert());
    sag.set(dv.x, dv.z).multiplyScalar(0.05 * Math.max(0, 1 - S.crush / 0.35));
  };
  // 和顶点着色器共用下垂方向，烟源、掉灰和碰撞跟着灰尾走。
  const middle = (y, v) => {
    const B = -CL / 2 + S.burnt, over = Math.min(S.ash, Math.max(0, B - y)) ** 2;
    const x = sag.x * over, z = sag.y * over;
    if (S.crush < 0.001) return v.set(x, y, z);
    const s = Math.min(1, Math.max(0, (y - B) / 1.15)), near = 1 - s * s * (3 - 2 * s), Y = y + S.short * near * near, d = Math.max(BEND - (Y - B), 0), A = S.bend;
    if (!d || A < 0.001) return v.set(x, Y, z);
    const w = u.uW.value, radial = (w.x * x + w.y * z) * (1 + S.crush * near * 0.055 * Math.sin((y - B) * 31 + 2 * Math.sin(x * 9)));
    const a = A * Math.min(d / ARC, 1), rest = Math.max(d - ARC, 0), R = ARC / A;
    const side = R * (1 - Math.cos(a)) + rest * Math.sin(A) + radial * Math.cos(a);
    return v.set(w.x * side, B + BEND - R * Math.sin(a) - rest * Math.cos(A) + radial * Math.sin(a), w.y * side);
  };
  // 只在捻灭之前量一次。和上面两个烟丝着色器一样展开灰冠和侧面的烟丝，
  // 再沿重力方向找最先触到缸底的点。此时烟头还未经压缩。
  const contact = (v) => {
    gravity();
    const B = -CL / 2 + S.burnt, E = B - S.ash, drop = S.ash ** 2;
    const k = (CR * 0.84) / (Math.hypot(dv.x, dv.z) || 1);
    v.set(dv.x * k + sag.x * drop, E + 0.055, dv.z * k + sag.y * drop);
    let low = v.dot(dv);
    // 朝下超过 30° 时，只需要最前面 6 mm。侧丝最多向前伸 1.9 mm，
    // 比灰芯宽不到 1.3 mm，再往后就不可能比灰芯的下沿更低。
    const limit = dv.y < -0.5 ? Math.min(B + 0.01, E + 0.6) : B + 0.01;
    for (const mesh of [tuft, shreds]) {
      const tip = mesh === tuft;
      if (tip && S.ash < 0.03) continue;
      const { position, aO, aS } = mesh.geometry.attributes, p = position.array;
      // 同一根烟丝的收缩中心、展开量都相同。侧面烟丝按高度排列，可提前结束。
      for (let i = 0; i < position.count; i += shredVertices) {
        const y = aO.getY(i), t = aS.getX(i);
        if (!tip) {
          if (y >= limit) break;
          if (y < E - 0.02 + 0.09 * t) continue;
        }
        const scale = tip ? 0.8 + 0.35 * t : THREE.MathUtils.smoothstep(B - y, -0.01, 0.05);
        const old = tip ? 0 : THREE.MathUtils.smoothstep(B - y, 0, 1.4);
        const r = tip ? 1 : (1 - 0.07 * old + 0.05 * old * (t - 0.5)) * (0.55 + 0.45 * scale);
        const x0 = aO.getX(i) * (1 - scale) * r, z0 = aO.getZ(i) * (1 - scale) * r;
        const y0 = y * (1 - scale) + (tip ? E + 0.02 : 0);
        for (let j = i * 3; j < (i + shredVertices) * 3; j += 3) {
          const d = tip ? drop : Math.max(0, B - p[j + 1]) ** 2;
          const x = x0 + p[j] * scale * r + sag.x * d, z = z0 + p[j + 2] * scale * r + sag.y * d, h = y0 + p[j + 1] * scale;
          const down = x * dv.x + h * dv.y + z * dv.z;
          if (down > low) { low = down; v.set(x, h, z); }
        }
      }
    }
    return v.applyQuaternion(group.quaternion).add(group.position);
  };
  return { group, rod, rodM, S, fluff: [shreds, tuft], middle, gravity, contact,
    // 转成这个朝向时往哪边弯：朝地面那边。floor：缸底多高
    settle(floor) { gravity(); const l = Math.hypot(dv.x, dv.z) || 1; u.uW.value.set(dv.x / l, dv.z / l, S.bend, S.short); u.uF.value.set(-dv.x, -dv.y, -dv.z, floor - group.position.y); }, tipOf: (v) => middle(-CL / 2 + S.burnt - S.ash, v), dress(leaf) { rodM.map = side.map; rodM.metalnessMap = rodM.roughnessMap = side.metalnessMap; rodM.bumpMap = side.bumpMap; rodM.bumpScale = side.bumpScale; rodM.needsUpdate = true; raw.material = leaf; },
    update(t) { gravity(); u.uT.value = t; u.uL.value = S.lit || S.burnt > 0 ? 1 : 0; u.uB.value = -CL / 2 + S.burnt; u.uE.value = u.uB.value - S.ash; u.uG.value = S.heat; u.uK.value = S.crush; const on = S.burnt > 0; plug.visible = on; { const n = shreds.geometry.index.count / 42, at = (y) => Math.max(0, Math.min(n, Math.floor(((y + CL / 2 + 0.05) / (MAX + 0.4)) * n))), i0 = at(u.uE.value - 0.12), i1 = at(u.uB.value + 0.06); shreds.geometry.setDrawRange(i0 * 42, (i1 - i0) * 42); } /* 烟丝是按高低排的，只画烧到的那一截 */ shreds.visible = tuft.visible = on && S.crush < 0.35; tuft.position.y = u.uE.value + 0.02; raw.visible = !on; },
    end(v) { middle(-CL / 2 + S.burnt - S.ash, v); if (!S.crush) v.y -= 0.05; return group.localToWorld(v); },
    coal(v) { middle(-CL / 2 + S.burnt, v); if (!S.crush) v.y -= 0.1; return group.localToWorld(v); } };
}

// 捻的时候从烟头里挤出来的碎烟丝，有几粒还红着，滚两下就灭
export class Crumbs {
  constructor(world) { const N = (this.N = 22); this.o = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0).scale(1.5, 0.55, 0.7), new THREE.MeshBasicMaterial({ toneMapped: false }), N); this.o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3); this.o.frustumCulled = false; this.o.visible = false; world.add(this.o); this.p = []; this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.k = new THREE.Vector3(); this.e = new THREE.Euler(); }
  spill(v, n, floor) { this.floor = floor; for (let i = 0; i < n && this.p.length < this.N; i++) { const a = Math.random() * 6.283, w = 1.2 + Math.random() * 4.2; this.p.push({ x: v.x + Math.cos(a) * 0.12, y: floor + 0.04, z: v.z + Math.sin(a) * 0.12, vx: Math.cos(a) * w, vy: 0.6 + Math.random() * 2.2, vz: Math.sin(a) * w, r: Math.random() * 6, s: 0.018 + Math.random() ** 2 * 0.034, hot: Math.random() < 0.4 ? 0.5 + Math.random() * 0.5 : 0, tone: 0.5 + Math.random() }); } this.o.visible = true; this.live = true; }
  step(dt, dx = 0) { if (!this.o.visible) return false; if (!this.live && !dx) return false; const s = dt / 1000; let on = false; for (let i = 0; i < this.N; i++) { const c = this.p[i]; if (!c) { this.o.setMatrixAt(i, this.m.makeScale(0, 0, 0)); continue; } c.vy -= 26 * s; c.x += c.vx * s; c.y += c.vy * s; c.z += c.vz * s; const lie = this.floor + c.s * 0.5; if (c.y < lie) { c.y = lie; c.vy = Math.abs(c.vy) > 0.8 ? -c.vy * 0.25 : 0; const f = Math.exp(-s * 16); c.vx *= f; c.vz *= f; } c.hot = Math.max(0, c.hot - s * 0.75); if (c.hot > 0 || Math.abs(c.vx) + Math.abs(c.vz) > 0.03) on = true; const h = c.hot * c.hot; this.o.setMatrixAt(i, this.m.compose(this.v.set(c.x - (this.dx || 0), c.y, c.z), this.q.setFromEuler(this.e.set(0, c.r + c.x * 3, 0)), this.k.setScalar(c.s))); this.o.instanceColor.setXYZ(i, 0.030 * c.tone + h * 3.2, 0.019 * c.tone + h * 0.62, 0.011 * c.tone + h * 0.05); } this.o.instanceMatrix.needsUpdate = this.o.instanceColor.needsUpdate = true; this.live = on; return on; }
  clear() { this.p.length = 0; this.dx = 0; this.o.visible = this.live = false; }
}
export class Sparks {
  constructor(scene) { this.p = []; const N = (this.N = 60), g = new THREE.BufferGeometry(); this.a = new THREE.BufferAttribute(new Float32Array(N * 6), 3); this.c = new THREE.BufferAttribute(new Float32Array(N * 6), 3); g.setAttribute("position", this.a); g.setAttribute("color", this.c); this.o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); this.o.frustumCulled = false; this.o.renderOrder = 9; scene.add(this.o); }
  // 黑轮接触火石后，火星沿切线掠进相邻喷头的气流，约 50 毫秒到达。
  strike(from, to, wick = false) {
    for (let i = 0; i < 12; i++) {
      const speed = 16 + Math.random() * 7;
      this.p.push({
        x: from.x, y: from.y, z: from.z,
        vx: (to.x-from.x)*speed + (Math.random()-.5)*2.2,
        // 棉芯款留几颗沿切线直接落到芯头，补足约 50 ms 的重力下落。
        vy: (to.y-from.y)*speed + (wick && i<7 ? .47+Math.random()*.56 : 2.2+Math.random()*4.6),
        vz: (to.z-from.z)*speed + (Math.random()-.5)*2.2,
        age: 0, life: .066 + Math.random()*.039, trail: .0028 + Math.random()*.0041,
      });
    }
    if (this.p.length > this.N) this.p.splice(0,this.p.length-this.N);
  }
  clear() { this.p.length = 0; this.o.visible = false; }
  burst(v, n, power = 1, dx = -1) { for (let i = 0; i < n; i++) this.p.push({ x: v.x, y: v.y, z: v.z, vx: (dx * (2 + Math.random() * 7) + (Math.random() - 0.5) * 5) * power, vy: (1.5 + Math.random() * 7) * power, vz: (Math.random() - 0.3) * 7 * power, age: 0, life: 0.12 + Math.random() * 0.34 }); while (this.p.length > this.N) this.p.shift(); }
  step(dt) {
    const s = dt / 1000;
    this.p = this.p.filter(q => (q.age += s) < q.life);
    for (let i = 0; i < this.N; i++) {
      const q = this.p[i], j = i * 2;
      if (!q) {
        this.a.setXYZ(j, 0, 0, -99);
        this.a.setXYZ(j + 1, 0, 0, -99);
        continue;
      }
      q.vy -= 22 * s;
      const px = q.x, py = q.y, pz = q.z;
      q.x += q.vx * s; q.y += q.vy * s; q.z += q.vz * s;
      const k = 1 - q.age / q.life;
      if (q.trail) {
        // 侧轮的碎屑速度快。尾迹只占最后几毫秒，长度与设备的帧间隔无关。
        const tail = Math.min(q.age, q.trail);
        this.a.setXYZ(j, q.x - q.vx*tail, q.y - q.vy*tail, q.z - q.vz*tail);
        this.c.setXYZ(j, 1.3*k, .32*k, .03*k);
      } else {
        this.a.setXYZ(j, px - q.vx * .012, py - q.vy * .012, pz);
        this.c.setXYZ(j, 3*k, k, .05);
      }
      this.a.setXYZ(j + 1, q.x, q.y, q.z);
      this.c.setXYZ(j + 1, 9*k, 5.5*k, 2*k);
    }
    this.a.needsUpdate = this.c.needsUpdate = true;
    this.o.visible = this.p.length > 0;
    return this.o.visible;
  }
}
