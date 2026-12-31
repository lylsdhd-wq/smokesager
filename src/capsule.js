// 爆珠：滤嘴里藏着一颗。捏下去那一截会瘪，捏破以后墨从小手周围洇开，长成一只大手，再顺着往下滴。
//   VA-11 HALL-A 那支不洇墨（BEADPOP）：捏的是印着的那罐 Karmotrine，从脚底一格一格换成蓝仙子，冒几粒气泡。换上来的样子是整张烟身贴图的另一版（cig-p）
//   手里拿的那支和点着的那支共用这一组数：uC 洇开多少、uS 捏得多瘪、uH 小手亮一下的提示；uBox 手印在烟身贴图上的位置（中线、上沿、宽、高）；uAt 捏在哪（高度，朝哪边）
import * as THREE from "three";
export const bead = { uC: { value: 0 }, uOn: { value: 0 }, uS: { value: 0 }, uH: { value: 0 }, tP: { value: null }, uBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uAt: { value: new THREE.Vector3(0, 0, 1) }, uInk: { value: new THREE.Color(0x090809) }, uGlow: { value: new THREE.Color(0, 0, 0) }, of: "" };
const VS = "#ifdef BEAD\nuniform float uS; uniform vec3 uAt;\n#endif\n", FS = "#ifdef BEAD\nuniform float uC, uH, uOn; uniform sampler2D tP; uniform vec4 uBox; uniform vec3 uInk, uGlow, uAt;\n#endif\n";
const POP = `
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > -.1 && k.x < 1.1 && k.y > -.75 && k.y < 1.02) {
  vec2 c = floor(clamp(k, 0., .999) * vec2(20., 38.)); float r = fract(sin(dot(c, vec2(12.99, 78.23))) * 43758.5), box = step(-.06, k.x) * step(k.x, 1.06) * step(-.04, k.y) * step(k.y, 1.04), t = .14 + .56 * (1. - (c.y + .5) / 38.) + .15 * r; // 越靠脚底变得越早
  vec3 to = texture2D(tP, vMapUv).rgb; float can = box * smoothstep(.02, .10, dot(abs(to - diffuseColor.rgb), vec3(1.))), on = smoothstep(t, t + .012, uC); beadGlow = (vec3(.10, .52, 1.) * smoothstep(t - .13, t, uC) * smoothstep(t + .20, t, uC) + vec3(.55, .80, 1.) * uH * .55) * can; diffuseColor.rgb = mix(diffuseColor.rgb, to, on * box);
  c = floor(k * vec2(20., 38.)); float rise = floor(c.y + uC * 64.), fizz = step(.905, fract(sin(dot(vec2(c.x, rise), vec2(41.3, 289.1))) * 43758.5)) * step(1., c.x) * step(c.x, 18.) * smoothstep(.22, .38, uC) * smoothstep(1., .62, uC) * step(c.y, 5.) * smoothstep(-28., -4., c.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .52, 1.), fizz * .9); beadGlow += vec3(.05, .28, .8) * fizz; } }`;
// Lucy 那支：画在纸外面的屏幕上（holo.js）。珠子一破，屏幕带着画和分界线浮起来，纸上只剩一层淡淡的影子，被浮着的那层照亮一点；线走了，那里就是黑滤嘴直接接白烟身，折的形状照 tex2.py
//   uOn 是屏幕开了多少（holo.js 管）：掐灭、放回盒里，屏幕一关，纸上的印刷就完整回来，跟没捏时一模一样
//   贴图不能放在按像素判断的 if 里读：手机显卡在 if 的边上算不出该用多大的贴图，会冒一圈灰虚线（他圈出来过，就是"那个银色的"）
const HOLO = `
 if (uC > 0.) { float d = vMapUv.y * 8.4, x = (fract((vMapUv.x - uBox.x) * 2. + .5) * .5 - .25) * 2.35, on = smoothstep(0., .45, uC * 2.7 - length(vec2(x, d - (4.2 - uAt.x)))) * smoothstep(3.245, 3.205, d) * uOn, fold = 3.068 + .110 * (1. - clamp((abs(x) - .19) / .11, 0., 1.)), white = smoothstep(-.004, .004, d - fold);
  vec3 lit = texture2D(tP, vec2(vMapUv.x, min(d, 2.9) / 3.25), 3.).rgb, paper = texture2D(map, vec2(vMapUv.x, 3.42 / 8.4)).rgb, rest = mix(uGlow + (diffuseColor.rgb - uGlow) * .16 * step(d, 2.99), paper, white); diffuseColor.rgb = mix(diffuseColor.rgb, rest, on); beadGlow = lit * on * .036 * (1. - white); }`;
const BENT = `#include <beginnormal_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11), k = dot(objectNormal.xz, uAt.yz); objectNormal.y -= uS * 1.9 * d * g * k * k; objectNormal = normalize(objectNormal); }
#endif`, DENT = `#include <begin_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11); vec2 e = uAt.yz, f = vec2(-e.y, e.x); float a = dot(transformed.xz, e), b = dot(transformed.xz, f); transformed.xz = e * a * (1. - .28 * uS * g) + f * b * (1. + .11 * uS * g); }
#endif`, SOAK = `#include <map_fragment>
 float inkP = 0.; vec3 beadGlow = vec3(0.);
#ifdef BEADHOLO
${HOLO}
#elif defined(BEADPOP)
${POP}
#elif defined(BEAD)
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec3 p = texture2D(tP, k).rgb; inkP = p.r * smoothstep(p.g * .95, p.g * .95 + .05, uC); diffuseColor.rgb = mix(diffuseColor.rgb, uInk, inkP); diffuseColor.rgb += p.b * uH; } }
#endif`, WET = "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .22, inkP); // 墨是湿的";
export function squeezable(m) { // 给烟身的材质加上「能捏」。没有爆珠的主题不带 BEAD，跟以前一模一样
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s) => { was(s); const { of, ...u } = bead; Object.assign(s.uniforms, u); s.vertexShader = VS + s.vertexShader.replace("#include <beginnormal_vertex>", BENT).replace("#include <begin_vertex>", DENT); s.fragmentShader = FS + s.fragmentShader.replace("#include <map_fragment>", SOAK).replace("#include <roughnessmap_fragment>", WET).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += beadGlow;"); }; m.customProgramCacheKey = () => key() + "-bead"; return m;
}
export const loaded = (m, on, pop = false, holo = false) => { if (!!m.defines?.BEAD === on && !!m.defines?.BEADPOP === pop && !!m.defines?.BEADHOLO === holo) return; m.defines = { ...m.defines }; for (const [k, v] of [["BEAD", on], ["BEADPOP", pop], ["BEADHOLO", holo]]) if (v) m.defines[k] = 1; else delete m.defines[k]; m.needsUpdate = true; };
