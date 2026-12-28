// The burning cigarette and everything that comes off it: coal, ash, side smoke, exhaled smoke, sparks.
import * as THREE from "three";
const NOISE = `float sh(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(sh(i), sh(i+vec2(1,0)), f.x), mix(sh(i+vec2(0,1)), sh(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.55 + sn(p*2.1+3.)*.3 + sn(p*4.3+7.)*.15; }`;
export const CL = 8.4, CR = 0.374, MAX = 5.0; // cm that can burn before the filter

export function buildLive(side, filterEnd) {
  const u = { uB: { value: -CL / 2 }, uE: { value: -CL / 2 - 1 }, uG: { value: 0 }, uL: { value: 0 }, uT: { value: 0 } }, group = new THREE.Group();
  const patch = (m, tip) => { m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nuniform float uB, uE, uL; varying float vY, vA; ${NOISE}`).replace("#include <begin_vertex>", tip ? `#include <begin_vertex>
 vA = atan(position.z, position.x); vY = uE + .12; transformed.xz *= .84 + .14 * sn(vec2(cos(vA) * 2. + 3., sin(vA) * 2. + 5.)); transformed.y *= .55 + .9 * sn(position.xz * 6.);` : `#include <begin_vertex>
 vY = position.y; vA = atan(position.z, position.x); float past = smoothstep(uB + .03, uB - .16, position.y) * uL; transformed.xz *= 1. - past * (.05 + .11 * sn(vec2(cos(vA) * 2.2 + sin(vA) * 1.7, position.y * 4.6))); transformed.x += past * pow(max(uB - position.y, 0.), 2.) * .05;`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nuniform float uB, uE, uG, uL, uT; varying float vY, vA; ${NOISE}`)
      .replace("#include <map_fragment>", `#include <map_fragment>
 vec2 ap = vec2(cos(vA) * 1.6 + sin(vA) * .7, sin(vA) * 1.6); float line = uB + .09 * (sf(ap * 1.7 + 4.) - .5); ${tip ? "" : "if (uL > .5 && vY < uE + .10 * sn(ap * 3.)) discard;"}
 float ash = uL * ${tip ? "1." : "step(vY, line)"}; float scorch = uL * smoothstep(line + .42, line, vY); vec2 gp = vec2(ap.x * 2.2 + ap.y * 1.3, vY * 5.);
 diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .13, .045), scorch * scorch * .8); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.010, .008, .007), uL * smoothstep(line + .10, line + .02, vY));
 float cr = sf(gp * 2.6), fl = sf(vec2(vA * 3.2, vY * 15.) + sf(gp * 3.) * 2.), rib = smoothstep(.42, .60, fl); vec3 grey = mix(vec3(.055, .052, .055), mix(vec3(.30, .295, .30), vec3(.62, .61, .60), smoothstep(.35, .7, cr)), rib);
 diffuseColor.rgb = mix(diffuseColor.rgb, grey, ash);
 float band = ${tip ? "exp(-max(uB - uE, 0.) * 3.4)" : "smoothstep(line - .55, line - .04, vY) * ash"}; float seam = 1. - rib; float lick = smoothstep(line - .13, line - .015, vY) * ash${tip ? " * 0." : ""};
 float breathe = .8 + .2 * sn(vec2(uT * 1.3, vA * 2.)); float hot = uL * breathe * (band * (.10 + seam * 1.25 + clamp(uG - .5, 0., 1.) * .55) + lick * (.5 + .9 * sn(vec2(vA * 5., uT * .7))));
 vec3 glow = mix(vec3(1., .055, .004), vec3(1., .21, .025), clamp(uG, 0., 1.)); glow = mix(glow, vec3(1., .46, .10), smoothstep(.7, 1.25, uG) * seam);`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, 1., max(ash, scorch));").replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n metalnessFactor *= 1. - max(ash, scorch);")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += glow * hot * (.55 + uG * 3.6);");
  }; m.customProgramCacheKey = () => (tip ? "tip" : "rod"); return m; };
  const rodM = patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1 })), tipM = patch(new THREE.MeshStandardMaterial({ roughness: 1, color: 0xffffff }), true);
  tipM.map = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); tipM.map.needsUpdate = true;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CL, 36, 150, true), rodM), tip = new THREE.Mesh(new THREE.SphereGeometry(CR * 0.95, 28, 12), tipM), end = new THREE.Mesh(new THREE.CircleGeometry(CR, 28).rotateX(-Math.PI / 2), filterEnd), raw = new THREE.Mesh(new THREE.CircleGeometry(CR, 28).rotateX(Math.PI / 2), null);
  end.position.y = CL / 2; raw.position.y = -CL / 2; group.add(rod, tip, end, raw); group.visible = false;
  const S = { burnt: 0, ash: 0, lit: false, heat: 0 };
  return { group, rod, S, dress(leaf) { rodM.map = side.map; rodM.metalnessMap = rodM.roughnessMap = rodM.bumpMap = side.metalnessMap; rodM.bumpScale = side.bumpScale; rodM.needsUpdate = true; raw.material = leaf; },
    update(t) { u.uT.value = t; u.uL.value = S.lit || S.burnt > 0 ? 1 : 0; u.uB.value = -CL / 2 + S.burnt; u.uE.value = u.uB.value - S.ash; u.uG.value = S.heat; tip.visible = S.burnt > 0; tip.position.y = u.uE.value + 0.06; tip.scale.y = 0.62; raw.visible = !tip.visible; },
    end(v) { return group.localToWorld(v.set(0, u.uE.value - 0.05, 0)); }, coal(v) { return group.localToWorld(v.set(0, u.uB.value - 0.1, 0)); }, tipM };
}

export class Sparks {
  constructor(scene) { this.p = []; const N = (this.N = 60), g = new THREE.BufferGeometry(); this.a = new THREE.BufferAttribute(new Float32Array(N * 6), 3); this.c = new THREE.BufferAttribute(new Float32Array(N * 6), 3); g.setAttribute("position", this.a); g.setAttribute("color", this.c); this.o = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); this.o.frustumCulled = false; this.o.renderOrder = 9; scene.add(this.o); }
  burst(v, n, power = 1, dx = -1) { for (let i = 0; i < n; i++) this.p.push({ x: v.x, y: v.y, z: v.z, vx: (dx * (2 + Math.random() * 7) + (Math.random() - 0.5) * 5) * power, vy: (1.5 + Math.random() * 7) * power, vz: (Math.random() - 0.3) * 7 * power, age: 0, life: 0.12 + Math.random() * 0.34 }); while (this.p.length > this.N) this.p.shift(); }
  step(dt) { const s = dt / 1000; this.p = this.p.filter((q) => (q.age += s) < q.life); for (let i = 0; i < this.N; i++) { const q = this.p[i], j = i * 2; if (!q) { this.a.setXYZ(j, 0, 0, -99); this.a.setXYZ(j + 1, 0, 0, -99); continue; } q.vy -= 22 * s; const px = q.x, py = q.y, pz = q.z; q.x += q.vx * s; q.y += q.vy * s; q.z += q.vz * s; const k = 1 - q.age / q.life; this.a.setXYZ(j, px - q.vx * 0.012, py - q.vy * 0.012, pz); this.a.setXYZ(j + 1, q.x, q.y, q.z); this.c.setXYZ(j, 3 * k, k, 0.05); this.c.setXYZ(j + 1, 9 * k, 5.5 * k, 2 * k); } this.a.needsUpdate = this.c.needsUpdate = true; this.o.visible = this.p.length > 0; return this.o.visible; }
}
