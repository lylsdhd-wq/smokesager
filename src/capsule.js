// 爆珠：滤嘴里藏着一颗。捏下去那一截会瘪，捏破以后墨从小手周围洇开，长成一只大手，再顺着往下滴。
//   VA-11 HALL-A 那支不洇墨（BEADPOP）：捏的是印着的那罐 Karmotrine，从脚底一格一格换成蓝仙子，冒几粒气泡。换上来的样子是整张烟身贴图的另一版（cig-p）
//   手里拿的那支和点着的那支共用这一组数：uC 洇开多少、uS 捏得多瘪、uH 小手亮一下的提示；uBox 手印在烟身贴图上的位置（中线、上沿、宽、高）；uAt 捏在哪（高度，朝哪边）
import * as THREE from "three";
export const bead = { uC: { value: 0 }, uS: { value: 0 }, uH: { value: 0 }, tP: { value: null }, uBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uAt: { value: new THREE.Vector3(0, 0, 1) }, uInk: { value: new THREE.Color(0x090809) }, uGlow: { value: new THREE.Color(1, 1, 1) }, of: "" };
const VS = "#ifdef BEAD\nuniform float uS; uniform vec3 uAt;\n#endif\n", FS = "#ifdef BEAD\nuniform float uC, uH; uniform sampler2D tP; uniform vec4 uBox; uniform vec3 uInk, uGlow, uAt;\n#endif\n";
const POP = `
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > -.1 && k.x < 1.1 && k.y > -.75 && k.y < 1.02) {
  vec2 c = floor(clamp(k, 0., .999) * vec2(20., 38.)); float r = fract(sin(dot(c, vec2(12.99, 78.23))) * 43758.5), box = step(-.06, k.x) * step(k.x, 1.06) * step(-.04, k.y) * step(k.y, 1.04), t = .14 + .56 * (1. - (c.y + .5) / 38.) + .15 * r; // 越靠脚底变得越早
  vec3 to = texture2D(tP, vMapUv).rgb; float can = box * smoothstep(.02, .10, dot(abs(to - diffuseColor.rgb), vec3(1.))), on = smoothstep(t, t + .012, uC); beadGlow = (vec3(.10, .52, 1.) * smoothstep(t - .13, t, uC) * smoothstep(t + .20, t, uC) + vec3(.55, .80, 1.) * uH * .55) * can; diffuseColor.rgb = mix(diffuseColor.rgb, to, on * box);
  c = floor(k * vec2(20., 38.)); float rise = floor(c.y + uC * 64.), fizz = step(.905, fract(sin(dot(vec2(c.x, rise), vec2(41.3, 289.1))) * 43758.5)) * step(1., c.x) * step(c.x, 18.) * smoothstep(.22, .38, uC) * smoothstep(1., .62, uC) * step(c.y, 5.) * smoothstep(-28., -4., c.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .52, 1.), fizz * .9); beadGlow += vec3(.05, .28, .8) * fizz; } }`;
// Lucy 那支：不用格子。像义肢通电：光从爆珠那里往外走，走到哪亮到哪，闪几下稳住，之后一直亮着
// 图案正背面各一张，隔半圈，所以横着的位置按半圈一轮来量
const SOFT = `
 { vec2 k = vec2(fract((vMapUv.x - uBox.x) * 2. + .5) * .5 - .25, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) {
  float d = length(vec2(fract((vMapUv.x - uBox.x) * 2. + .5) * .5 - .25, vMapUv.y) * vec2(2.35, 8.4) - vec2(0., 4.2 - uAt.x)) / 1.35, t = uC * 1.25; vec3 was = diffuseColor.rgb, to = texture2D(tP, vMapUv).rgb; float ink = min(1., dot(abs(to - was), vec3(1.)) * 1.1);
  float on = smoothstep(t, t - .10, d) * step(.001, uC); diffuseColor.rgb = mix(diffuseColor.rgb, to, on); beadM = on * smoothstep(.25, .6, ink) * smoothstep(.80, .55, to.g);
  float z = floor(uC * 22.), boot = mix(step(.42, fract(sin(z * 12.7) * 4375.8)) * .8 + .2, 1., smoothstep(.62, .86, uC)); // 刚通电闪几下，再稳住
  vec3 neon = to - min(to.r, min(to.g, to.b)) * .72; beadGlow = neon * smoothstep(.06, .55, max(to.r, to.b) - to.g) * on * boot * 1.35 + uGlow * (ink * uH * .5 + (.30 + ink) * smoothstep(.24, .0, abs(d - t + .06)) * smoothstep(0., .06, uC) * smoothstep(1., .75, uC)); } }`;
const BENT = `#include <beginnormal_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11), k = dot(objectNormal.xz, uAt.yz); objectNormal.y -= uS * 1.9 * d * g * k * k; objectNormal = normalize(objectNormal); }
#endif`, DENT = `#include <begin_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11); vec2 e = uAt.yz, f = vec2(-e.y, e.x); float a = dot(transformed.xz, e), b = dot(transformed.xz, f); transformed.xz = e * a * (1. - .28 * uS * g) + f * b * (1. + .11 * uS * g); }
#endif`, SOAK = `#include <map_fragment>
 float inkP = 0., beadM = 0.; vec3 beadGlow = vec3(0.); // beadM：亮起来的图案带一点光面，等烫银的细砂算完再加，面才是光的
#ifdef BEADSOFT
${SOFT}
#elif defined(BEADPOP)
${POP}
#elif defined(BEAD)
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec3 p = texture2D(tP, k).rgb; inkP = p.r * smoothstep(p.g * .95, p.g * .95 + .05, uC); diffuseColor.rgb = mix(diffuseColor.rgb, uInk, inkP); diffuseColor.rgb += p.b * uH; } }
#endif`, WET = "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .22, inkP); // 墨是湿的";
export function squeezable(m) { // 给烟身的材质加上「能捏」。没有爆珠的主题不带 BEAD，跟以前一模一样
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s) => { was(s); const { of, ...u } = bead; Object.assign(s.uniforms, u); s.vertexShader = VS + s.vertexShader.replace("#include <beginnormal_vertex>", BENT).replace("#include <begin_vertex>", DENT); s.fragmentShader = FS + s.fragmentShader.replace("#include <map_fragment>", SOAK).replace("#include <roughnessmap_fragment>", WET).replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor *= 1. - beadM; // 换图的那一刻先不算箔，免得撒上细砂").replace("#include <lights_physical_fragment>", " metalnessFactor = mix(metalnessFactor, .34, beadM); roughnessFactor = mix(roughnessFactor, .30, beadM);\n#include <lights_physical_fragment>").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += beadGlow;"); }; m.customProgramCacheKey = () => key() + "-bead"; return m;
}
export const loaded = (m, on, pop = false, soft = false) => { if (!!m.defines?.BEAD === on && !!m.defines?.BEADPOP === pop && !!m.defines?.BEADSOFT === soft) return; m.defines = { ...m.defines }; for (const [k, v] of [["BEAD", on], ["BEADPOP", pop], ["BEADSOFT", soft]]) if (v) m.defines[k] = 1; else delete m.defines[k]; m.needsUpdate = true; };
