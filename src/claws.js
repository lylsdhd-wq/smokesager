// 夫人的爪子：从手套指尖伸出来的长刀。细长，往里弯，越往尖上越窄；一面是拉丝的暗钢，开刃的那条窄边最亮。
// 只做刀，不做手。手在画面外，刀从上面垂下来，以手腕为轴横着挥过去。
import * as THREE from "three";
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (x) => Math.max(0, Math.min(1, x));
export const REACH = 14; // 手腕到最长那把刀的刀尖
// 五把，一根手指一把，照元梁发的那两张图。食指、中指、无名指、小指、拇指：长到哪（手腕算起）、比食指晚多少角度、在食指前面多少、弯多少
const FINGERS = [[REACH, 0, 0, 0.66], [13.8, 0.16, 0.75, 0.72], [13.2, 0.33, 1.4, 0.80], [12.1, 0.52, 1.9, 0.90], [10.9, 0.75, 2.4, 0.98]];
// 一把刀。根在 (0, -start)，刀尖落在 (0, -reach)，刃朝 -x，就是挥过去的方向
function blade(start, reach, bend) {
  const N = 56, pos = [], nor = [], uv = [], edge = [], ix = [], line = [];
  { let x = 0, y = 0; const raw = [[0, 0, 0]]; for (let i = 1; i <= N; i++) { const a = -bend * (((i - 0.5) / N) ** 1.7); x += Math.sin(a) / N; y -= Math.cos(a) / N; raw.push([x, y, -bend * ((i / N) ** 1.7)]); }
    // 转正、放大，让根和尖都落在过手腕的那条竖线上
    const turn = Math.atan2(x, -y), k = (reach - start) / Math.hypot(x, y), c = Math.cos(-turn), s = Math.sin(-turn); for (const [u, v, a] of raw) line.push({ p: V((u * c - v * s) * k, (u * s + v * c) * k - start, 0), a: a - turn }); }
  // 横截面：背厚，中间是平的，靠刃的一条磨薄到零。每个小面自己有法线，棱才是硬的
  const ring = (i) => { const t = i / N, { p, a } = line[i], n = V(-Math.cos(a), -Math.sin(a), 0), w = 0.45 * (1 - 0.3 * t ** 3) * (1 - clamp((t - 0.66) / 0.34) ** 1.9) + 0.004, h = 0.10 * (1 - t) ** 0.6 + 0.004; /* 大半截一样宽，最后三分之一才收成针尖 */ const at = (u, z) => p.clone().addScaledVector(n, u * w).add(V(0, 0, z * h)); return [at(-0.5, 0.72), at(-0.42, 1), at(0.24, 0.84), at(0.5, 0), at(0.24, -0.84), at(-0.42, -1), at(-0.5, -0.72)]; };
  const rings = Array.from({ length: N + 1 }, (_, i) => ring(i)), M = rings[0].length;
  for (let j = 0; j < M; j++) { const k = (j + 1) % M, keen = j === 2 || j === 3 ? 1 : 0, base = pos.length / 3;
    for (let i = 0; i <= N; i++) { const a = rings[i][j], b = rings[i][k], q = rings[Math.min(N, i + 1)][j].clone().sub(rings[Math.max(0, i - 1)][j]), side = b.clone().sub(a).normalize(), n = q.cross(side).normalize(), dish = j === 1 || j === 5 ? 0.42 : 0; // 刀身微微鼓起来一点，光才会从背滑到刃
      for (const [v, e] of [[a, 0], [b, 1]]) { const m = n.clone().addScaledVector(side, (e - 0.5) * 2 * dish).normalize(); pos.push(v.x, v.y, v.z); nor.push(m.x, m.y, m.z); uv.push(i / N, (j + e) / M); edge.push(keen ? 1 + (j === 2 ? e : 1 - e) : 0); } }
    for (let i = 0; i < N; i++) { const o = base + i * 2; ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("edge", new THREE.Float32BufferAttribute(edge, 1)); g.setIndex(ix); return g;
}
export function buildClaws() {
  const group = new THREE.Group(), glint = { value: -1 };
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d8780, metalness: 1, roughness: 0.34, side: THREE.DoubleSide });
  steel.onBeforeCompile = (s) => {
    s.uniforms.uGlint = glint; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float edge; varying vec3 vB;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vB = vec3(uv, edge);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vB; uniform float uGlint;\nfloat rub(float x){ float i = floor(x), f = fract(x); return mix(fract(sin(i * 91.7) * 4373.1), fract(sin((i + 1.) * 91.7) * 4373.1), f * f * (3. - 2. * f)); }")
      // 顺着刀身的拉丝，刃口磨过，更亮更光
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n float keen = step(.5, vB.z), lane = vB.y * 150. + 1.4 * rub(vB.x * 5.), hair = rub(lane) * .55 + rub(lane * 3.1 + 7. + 2. * rub(vB.x * 11.)) * .45; diffuseColor.rgb *= mix(.66 + .62 * hair, 1.35 + .3 * hair, keen); roughnessFactor = mix(.30 + .18 * hair, .24, keen);")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n float run = exp(-pow((vB.x - uGlint) * 8., 2.)); totalEmissiveRadiance += vec3(1., .80, .54) * keen * .16 * (.6 + .4 * hair) + vec3(1., .90, .74) * run * mix(.05, 1.1 * smoothstep(1., 1.9, vB.z) + .25, keen);")
      // 照片里刀身一直有一道暖光、一道冷光勾着边，单靠环境反射太暗
      .replace("#include <lights_fragment_maps>", `
 { IncidentLight rimL; rimL.visible = true; rimL.direction = normalize(vec3(-.55, .35, .76)); rimL.color = vec3(1., .82, .60) * 3.2; RE_Direct(rimL, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   rimL.direction = normalize(vec3(.70, .25, .66)); rimL.color = vec3(.80, .88, 1.) * 2.; RE_Direct(rimL, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); 
   float r0 = material.roughness; material.roughness = .46; rimL.direction = normalize(vec3(-.10, .34, .93)); rimL.color = vec3(1., .92, .82) * 2.6; RE_Direct(rimL, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); material.roughness = r0; }
#include <lights_fragment_maps>`);
  };
  steel.customProgramCacheKey = () => "claws";
  const fingers = FINGERS.map(([reach, late, near, bend]) => { const o = new THREE.Mesh(blade(2.6, reach, bend), steel); o.frustumCulled = false; o.position.z = near; group.add(o); return { o, late }; });
  group.visible = false; group.name = "claws";
  return { group, glint,
    // turn：食指垂直往下时是 0，往右是正。open：手指张开几成
    swing(turn, open) { for (const { o, late } of fingers) o.rotation.z = turn + late * open; },
    drop() { group.removeFromParent(); for (const { o } of fingers) o.geometry.dispose(); steel.dispose(); } };
}
