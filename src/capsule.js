// 爆珠：滤嘴里藏着一颗。捏下去那一截会瘪，捏破以后墨从小手周围洇开，长成一只大手，再顺着往下滴。
//   手里拿的那支和点着的那支共用这一组数：uC 洇开多少、uS 捏得多瘪、uH 小手亮一下的提示；uBox 手印在烟身贴图上的位置（中线、上沿、宽、高）；uAt 捏在哪（高度，朝哪边）
import * as THREE from "three";
export const bead = { uC: { value: 0 }, uS: { value: 0 }, uH: { value: 0 }, tP: { value: null }, uBox: { value: new THREE.Vector4(0, 0, 1, 1) }, uAt: { value: new THREE.Vector3(0, 0, 1) }, uInk: { value: new THREE.Color(0x090809) } };
const VS = "#ifdef BEAD\nuniform float uS; uniform vec3 uAt;\n#endif\n", FS = "#ifdef BEAD\nuniform float uC, uH; uniform sampler2D tP; uniform vec4 uBox; uniform vec3 uInk;\n#endif\n";
const BENT = `#include <beginnormal_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11), k = dot(objectNormal.xz, uAt.yz); objectNormal.y -= uS * 1.9 * d * g * k * k; objectNormal = normalize(objectNormal); }
#endif`, DENT = `#include <begin_vertex>
#ifdef BEAD
 { float d = position.y - uAt.x, g = exp(-d * d / .11); vec2 e = uAt.yz, f = vec2(-e.y, e.x); float a = dot(transformed.xz, e), b = dot(transformed.xz, f); transformed.xz = e * a * (1. - .28 * uS * g) + f * b * (1. + .11 * uS * g); }
#endif`, SOAK = `#include <map_fragment>
 float inkP = 0.;
#ifdef BEAD
 { vec2 k = vec2(fract(vMapUv.x - uBox.x + .5) - .5, vMapUv.y - uBox.y) / uBox.zw + vec2(.5, 0.); if (uC + uH > 0. && k.x > 0. && k.x < 1. && k.y > 0. && k.y < 1.) { vec3 p = texture2D(tP, k).rgb; inkP = p.r * smoothstep(p.g * .95, p.g * .95 + .05, uC); diffuseColor.rgb = mix(diffuseColor.rgb, uInk, inkP); diffuseColor.rgb += p.b * uH; } }
#endif`, WET = "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .22, inkP); // 墨是湿的";
export function squeezable(m) { // 给烟身的材质加上「能捏」。没有爆珠的主题不带 BEAD，跟以前一模一样
  const was = m.onBeforeCompile, key = m.customProgramCacheKey; m.onBeforeCompile = (s) => { was(s); Object.assign(s.uniforms, bead); s.vertexShader = VS + s.vertexShader.replace("#include <beginnormal_vertex>", BENT).replace("#include <begin_vertex>", DENT); s.fragmentShader = FS + s.fragmentShader.replace("#include <map_fragment>", SOAK).replace("#include <roughnessmap_fragment>", WET); }; m.customProgramCacheKey = () => key() + "-bead"; return m;
}
export const loaded = (m, on) => { if (!!m.defines?.BEAD === on) return; m.defines = { ...m.defines }; if (on) m.defines.BEAD = 1; else delete m.defines.BEAD; m.needsUpdate = true; };
