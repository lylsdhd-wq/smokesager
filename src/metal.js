// 金属表面共用的几道工序：细拉丝、反光不碎、亮处不糊成一片白；还有烫银那层沙沙的颗粒
import * as THREE from "three";

// 随机数开场存成一张小图，着色器里查表，比每个像素现算省得多。用到 GRIT 的材质都要带上 uGrit
export const grit = { value: null };
{ const N = 256, d = new Uint8Array(N * N * 4); let s = 1234567; for (let i = 0; i < d.length; i++) { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; d[i] = s >> 16; } const t = (grit.value = new THREE.DataTexture(d, N, N)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; }
// 1：停着；转得越快越接近 0。平面会把灯整片反过来，转快了只亮一两帧，看着就是白闪。所以转得越快，反光越散越淡，慢下来再聚亮
export const calm = { value: 1 };
export const GRIT = `
uniform sampler2D uGrit; uniform float uCalm; vec3 mh3(vec2 p){ return texelFetch(uGrit, ivec2(p) & 255, 0).rgb; }
float mn(vec2 p){ vec2 i = floor(p), f = p - i; return textureLod(uGrit, (i + f * f * (3. - 2. * f) + .5) / 256., 0.).r; }
float mn3(vec3 p){ float k = floor(p.z), f = p.z - k; f = f * f * (3. - 2. * f); return mix(mn(p.xy + k * 17.3), mn(p.xy + (k + 1.) * 17.3), f); }
vec3 sandAt(vec2 p){ vec2 c = floor(p), f = p - c, id = c; float d = 9.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), r = o + mh3(c + o).xy - f; float e = dot(r, r); if (e < d) { d = e; id = c + o; } } return mh3(id + 71.) * 2. - 1.; }
vec3 sand(vec2 q){ // q：厘米。一粒大约 0.1 毫米；离远了就并成大一点的粒，不会闪成雪花
 float s = .0085, l = max(log2(max(length(dFdx(q)), length(dFdy(q))) * 1.25 / s), 0.), k = floor(l); vec3 a = sandAt(q / (s * exp2(k))); return l > k ? mix(a, sandAt(q / (s * exp2(k + 1.)) + 17.), l - k) : a; }
float hair(vec2 q, float px){ // 拉丝：q.x 顺着纹，q.y 横过纹，厘米。三种粗细，细到看不清就淡掉。px：一个像素多宽，写在 if 里面的要先在外面算好
 float v = 0., w = 60., k = .55; for (int i = 0; i < 3; i++) { float a = 1. - smoothstep(.3, .9, px * w); if (a <= 0.) break; /* 更细的更看不清 */ v += (mn(vec2(q.x * (.5 + float(i) * .9) + float(i) * 7.3, q.y * w)) - .5) * k * a; w *= 2.3; k = .8; } return v; }
float hair(vec2 q){ return hair(q, max(length(vec2(dFdx(q.y), dFdy(q.y))), 1e-5)); }`;
// 一个像素里法线转了多少，反光就糊多少，棱上不会断成一节一节
export const STEADY = `
 { vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .16), a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary + (1. - uCalm) * .006, .25)); }`;
// 亮处慢慢收住，留得下纹理
export const knee = (from, to) => `\n { float L = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (L > ${from.toFixed(2)}) outgoingLight *= (${from.toFixed(2)} + ${(to - from).toFixed(2)} * (1. - exp((${from.toFixed(2)} - L) / ${(to - from).toFixed(2)}))) / L; }\n#include <opaque_fragment>`;
const CENTROID = (c) => c.replace("varying vec3 vNormal", "centroid varying vec3 vNormal");

// cm：贴图坐标 1 等于几厘米；dir：拉丝沿着 u 还是 v；hair：纹多深；shade：再加几句，里面能用 vPos（模型里的位置）
export function finish(m, { key, cm = [1, 1], dir = "u", hair = 0, run = 1, from = 0.62, to = 1.2, pars = "", shade = "", light = "", after = "", vertex = "", vpars = "" } = {}) {
  if (hair) m.defines = { ...m.defines, USE_UV: "" };
  m.onBeforeCompile = (s) => {
    s.uniforms.uGrit = grit; s.uniforms.uCalm = calm; s.vertexShader = s.vertexShader.replace("#include <normal_pars_vertex>", CENTROID(THREE.ShaderChunk.normal_pars_vertex)).replace("#include <common>", "#include <common>\nvarying vec3 vPos;" + vpars).replace("#include <begin_vertex>", "#include <begin_vertex>\n vPos = position;" + vertex);
    s.fragmentShader = s.fragmentShader.replace("#include <normal_pars_fragment>", CENTROID(THREE.ShaderChunk.normal_pars_fragment)).replace("#include <common>", `#include <common>\nvarying vec3 vPos;${GRIT}${pars}`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n${hair ? `{ vec2 q = vUv * vec2(${cm[0].toFixed(3)}, ${cm[1].toFixed(3)}) * vec2(${(dir === "u" ? run : 1).toFixed(2)}, ${(dir === "u" ? 1 : run).toFixed(2)}); float b = hair(${dir === "u" ? "q" : "q.yx"}); mat3 fr = getTangentFrame(-vViewPosition, nonPerturbedNormal, vUv); normal = normalize(normal + fr[${dir === "u" ? 1 : 0}] * b * ${hair.toFixed(3)}); roughnessFactor *= 1. + b * .5; diffuseColor.rgb *= 1. + b * .16; }` : ""}${shade}`)
      .replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>" + STEADY + light).replace("#include <opaque_fragment>", after + knee(from, to));
  };
  m.customProgramCacheKey = () => "metal-" + key; return m;
}
// 烫银：给别的材质的法线撒沙。只撒在没有颜色的箔上，金的、彩的不动
export const SAND = (uv, silver, k = 0.26) => `\n { float sv = ${silver}; if (sv > .02) { vec3 g = sand(${uv}); normal = normalize(normal + g * ${k.toFixed(2)} * sv); roughnessFactor = mix(roughnessFactor, .27 + .12 * g.x, sv); diffuseColor.rgb *= 1. + (.16 * g.y - .05) * sv; } }`;
