// Materials: one shader paints print, hot-stamped foil, embossing and laminate in a single pass.
import * as THREE from "three";
import { GRIT, SAND, grit, calm } from "./metal.js";

export const FILMS = [["matte", "哑光"], ["gloss", "亮膜"], ["pearl", "珠光"], ["rainbow", "极光"], ["ice", "碎冰"], ["wave", "水波"], ["star", "星尘"], ["prism", "棱镜"]];

// 碎冰膜的裂纹：每一点属于哪块碎片，开场算好存成图；原来每个像素要找九块
let cellTex = null; function cells() {
  if (cellTex) return cellTex; const W = 1536, H = 1093, Z = 2.3, d = new Uint8Array(W * H * 4), fr = (v) => v - Math.floor(v), hx = (x, y) => fr(Math.sin(x * 127.1 + y * 311.7) * 43758.5453), hy = (x, y) => fr(Math.sin(x * 269.5 + y * 183.3) * 43758.5453), nx = Math.ceil(15.6 * Z) + 3, ny = Math.ceil(11.1 * Z) + 3, P = []; for (let y = -1; y < ny; y++) for (let x = -1; x < nx; x++) P.push(x + hx(x, y), y + hy(x, y));
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = ((i + 0.5) / W) * 15.6 * Z, y = ((j + 0.5) / H) * 11.1 * Z, cx = Math.floor(x), cy = Math.floor(y); let a = 9, b = 9, ix = 0, iy = 0; for (let v = cy - 1; v <= cy + 1; v++) for (let u = cx - 1; u <= cx + 1; u++) { const k = ((v + 1) * (nx + 1) + u + 1) * 2, dx = P[k] - x, dy = P[k + 1] - y, q = dx * dx + dy * dy; if (q < a) { b = a; a = q; ix = u; iy = v; } else if (q < b) b = q; } const o = (j * W + i) * 4; d[o] = ix + 1; d[o + 1] = iy + 1; d[o + 2] = Math.min(255, (Math.sqrt(b) - Math.sqrt(a)) * 1000); d[o + 3] = 255; }
  cellTex = new THREE.DataTexture(d, W, H); cellTex.minFilter = cellTex.magFilter = THREE.LinearFilter; cellTex.needsUpdate = true; return cellTex; }
export function printMaterial() {
  const u = { uPlate: { value: null }, uFilm: { value: 4 }, uAmt: { value: 0.6 }, uCell: { value: null } };
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, vertexColors: true });
  m.userData.u = u; m.onBeforeRender = () => { if (u.uFilm.value === 4 && !u.uCell.value) u.uCell.value = cells(); }; // 选了碎冰膜才算
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uCalm: calm, uGrit: grit, });
    const inside = (c) => c.replace("varying vec3 vNormal", "centroid varying vec3 vNormal"); // 棱上的像素只取盒子里面的法线，不往外多算
    s.vertexShader = s.vertexShader.replace("#include <normal_pars_vertex>", inside(THREE.ShaderChunk.normal_pars_vertex)).replace("#include <common>", "#include <common>\nattribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n vT = normalMatrix * aT; vE = aE;");
    s.fragmentShader = s.fragmentShader.replace("#include <normal_pars_fragment>", inside(THREE.ShaderChunk.normal_pars_fragment)).replace("#include <common>", `#include <common>
${GRIT}
centroid varying vec3 vT; centroid varying float vE; uniform sampler2D uPlate, uCell; /* 红：烫银，绿：镭射，蓝：压凸的字，透明：警示文占的地方 */ uniform float uFilm, uAmt;
vec3 rainbow(float t){ return .5 + .5 * cos(6.28318 * (t + vec3(0., .33, .67))); }
float h11(float n){ return fract(sin(n * 127.1) * 43758.5453); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 plate(vec2 uv){ return vec3(0., texture2D(uPlate, uv).rg); }
float lift(vec2 uv){ vec4 f = texture2D(uPlate, uv); return f.b + .22 * clamp(f.r + f.g, 0., 1.); }
vec4 laminate(vec2 q, float a, float b){ // colour, strength
  if (uFilm < 1.5) return vec4(0.);
  if (uFilm < 2.5) return vec4(mix(vec3(1.), rainbow(a * 1.6 + b + q.y * .05), .4), .3);
  if (uFilm < 3.5) return vec4(rainbow(a * 2.6 + b * 1.4 + q.x * .07 + q.y * .05), .5 + .5 * smoothstep(-.4, .6, sin((q.x * .5 + q.y) * .9 + a * 9.)));
  if (uFilm < 4.5) {
    vec2 g = q * 2.3, w = q / vec2(15.6, 11.1), id = floor(texelFetch(uCell, ivec2(w * vec2(1536., 1093.)), 0).rg * 255. + .5) - 1., near = id + h22(id) - g;
    vec2 r = h22(id + 7.3); float an = r.x * 6.283, t = a * cos(an) + b * sin(an) + .16 * dot(near, vec2(cos(an * 1.7), sin(an * 1.7)));
    float edge = 1. - smoothstep(.0, .055, textureLod(uCell, w, 0.).b * .255);
    return vec4(mix(rainbow(t * 2.4 + r.y), vec3(.62, .88, 1.10), .90 + edge * .1), .05 + 1.15 * pow(.5 + .5 * cos(t * 15. + r.y * 6.28), 7.) + edge * .16);
  }
  if (uFilm < 5.5) {
    float w = sin(q.y * 2.6 + 1.6 * sin(q.x * 1.3 + .5 * sin(q.y * .9))) + .5 * sin(q.x * 3.1 + q.y * 1.7);
    return vec4(rainbow(a * 2.2 + w * .22 + b), .12 + .95 * pow(.5 + .5 * sin(w * 2.6 + a * 10. + b * 6.), 3.));
  }
  if (uFilm < 6.5) {
    vec3 col = rainbow(a * 1.8 + b + q.y * .08) * .22; float s = .5;
    for (int k = 0; k < 2; k++) { float z = k == 0 ? 2.6 : 7.; vec2 g = q * z, c = floor(g), r = h22(c + float(k) * 19.); vec2 f = fract(g) - .2 - .6 * r; float rad = k == 0 ? .1 + .13 * r.y : .16; float tw = pow(.5 + .5 * cos((a * cos(r.x * 6.28) + b * sin(r.y * 6.28)) * 16. + r.x * 40.), 4.); col += (1. - smoothstep(rad * .7, rad, length(f))) * tw * mix(rainbow(r.x + a * 2.), vec3(1.), .3) * 2.; }
    return vec4(col, 1.);
  }
  float n = floor(q.x * 4.5 + q.y * 1.2), r = h11(n); return vec4(rainbow(a * 3. + r * .5 + b), .1 + pow(.5 + .5 * cos(a * 15. + r * 6.28), 4.));
}`)
      .replace("#include <map_fragment>", `#include <map_fragment>
 vec3 fk = plate(vMapUv); float inkL = dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11)); float metalK = clamp(fk.r + fk.g, 0., 1.);
 vec3 goldC = mix(vec3(.42, .23, .05), vec3(1., .76, .32), smoothstep(.0, .55, inkL)), silvC = mix(vec3(.36, .41, .50), vec3(.97, .98, 1.), smoothstep(.04, .5, inkL)); float paleK = 1.; { float hi = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)), sat = (hi - min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b))) / max(hi, .001); silvC = mix(silvC, sampledDiffuseColor.rgb * 1.55 + .035, smoothstep(.12, .5, sat) * .85); paleK = metalK * (1. - smoothstep(.12, .42, sat)) * smoothstep(.42, .78, inkL); /* 只有纯银的箔；画里的王冠颜色深，不撒 */ }
 diffuseColor.rgb = mix(diffuseColor.rgb, goldC, fk.r); diffuseColor.rgb = mix(diffuseColor.rgb, silvC, fk.g); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fk.b);
 vec4 pk = texture2D(uPlate, vMapUv); float up = pk.b;`)
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor = uFilm < .5 ? .62 : .46; roughnessFactor = mix(roughnessFactor, .2, metalK); roughnessFactor = mix(roughnessFactor, .28, fk.b * .8);`)
      .replace("#include <metalnessmap_fragment>", `float metalnessFactor = clamp(metalK * .6 + fk.b * .42, 0., 1.);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
 { vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv); float h0 = lift(vMapUv); vec2 dh = vec2(lift(vMapUv + dx) - h0, lift(vMapUv + dy) - h0) * .016;
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${SAND("vMapUv * vec2(15.6, 11.1)", "paleK")}`)
      .replace("#include <clearcoat_normal_fragment_maps>", "clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);")
      .replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up); material.clearcoat *= 1. - .8 * paleK; /* 烫银压在膜外面，沙沙的，不罩亮膜 */
 { float bend = clamp(vE, 0., 1.); material.clearcoat *= 1. - .45 * bend; material.clearcoatRoughness = mix(material.clearcoatRoughness, .36, bend); /* 折痕上的膜散一点 */
   vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .18); /* 一个像素里法线转了多少，就糊多少，反光不会碎成一节一节 */
   float a = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(a * a + vary + (1. - uCalm) * .016, .25)); material.clearcoat *= mix(.45, 1., uCalm); a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`)
      .replace("#include <opaque_fragment>", `
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + (metalK - paleK) * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`);
  };
  return m;
}

// slopes：film-d 拆出来的四格（横斜率、纵斜率、叠了几层、叠边亮线）
export function filmMaterials(slopes) {
  return () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uCalm: calm, uS: { value: slopes }, uCr: { value: 0 }, uFade: { value: 1 } },
    vertexShader: `attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform sampler2D uS; uniform float uCr, uFade, uCalm; float aa = 0.; // 一个像素里反光方向转了多少：转得多的地方（棱上）灯管自己糊开，不碎成一节一节
float band(float x, float c, float w, float soft){ soft += aa; return smoothstep(w + soft, w - soft, abs(x - c)) * min(1., (w + .02) / (w + .02 + aa * .5)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 aa = min(.5 * (length(dFdx(R)) + length(dFdy(R))) + (1. - uCalm) * .34, .6); float key = lamps(R), sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }` });
}
