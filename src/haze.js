// 烟：不解流体，用随机的云纹做。两种：
//   线烟，从烟头升起来。一条跟着烟头走过的路弯曲的带子，每一段记得自己是哪一刻冒出来的，刚出来是一根细线，越往上散得越开、卷出一缕缕薄纱。
//   吐出来的烟，十几团软的云片，边走边长大、边被云纹蚀掉，不留硬边。
import * as THREE from "three";
import { physicsTime } from "./timing.js";
const N = 56, LIFE = 5.6, PUFFS = 48;
export class Haze {
  constructor(world, cloud) {
    const g = (this.g = new THREE.BufferGeometry()), ix = []; this.pos = new THREE.BufferAttribute(new Float32Array(N * 6), 3).setUsage(THREE.DynamicDrawUsage); this.k = new THREE.BufferAttribute(new Float32Array(N * 8), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute("position", this.pos); g.setAttribute("k", this.k); this.m = new THREE.BufferAttribute(new Float32Array(N * 2), 1).setUsage(THREE.DynamicDrawUsage); g.setAttribute("m", this.m); for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(ix);
    const base = { transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
    this.u = { t: { value: cloud.texture }, uT: { value: 0 }, uGlow: { value: 0 }, uTint: { value: new THREE.Vector3(1, 1, 1) } };
    this.line = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...base, uniforms: this.u, vertexShader: "attribute vec4 k; attribute float m; varying vec4 q; varying float far; void main(){ q = k; far = m; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec4 q; varying float far; uniform sampler2D t; uniform float uT, uGlow; uniform vec3 uTint;
void main(){ float w = q.w, x = q.x / w, a = q.y, e = uT - a, lim = q.z * smoothstep(.05, .7, far) * smoothstep(${LIFE.toFixed(1)}, 1.8, a); if (lim < .006) discard; float old = smoothstep(.25, 1.7, a); // e：这一段是哪一刻冒出来的，纹路跟着它走
 vec4 n = textureLod(t, vec2(x * .10 + .3, e * .115), 2.4); float bend = (n.r - .5) * 1.5 + (textureLod(t, vec2(x * .22 + .7, e * .27 + a * .03), 2.4).g - .5) * .8; float y = x + bend * old;
 float line = exp(-pow(x * w / (.030 + a * .022), 2.)) * (1. - smoothstep(.5, 1.6, a) * .75);
 float r = textureLod(t, vec2(y * .30 + .1, e * .085 + .4), 2.4).b, r2 = textureLod(t, vec2(y * .52 - a * .02, e * .16), 2.4).a; float silk = pow(1. - abs(r * 2. - 1.), 7.) + .55 * pow(1. - abs(r2 * 2. - 1.), 9.);
 float body = exp(-y * y * 3.4) * smoothstep(1., .55, abs(x)); float d = line * .62 + old * body * (.13 + silk * .62); d *= q.z * smoothstep(.05, .7, far) * smoothstep(0., .95, far - y * y * .45 + (n.a - .5) * 1.3 * old) * /* 断口：离断开处越近越淡，两边先没、中间后没，再被云纹咬碎，不会是一刀切平 */ smoothstep(${LIFE.toFixed(1)}, 1.8, a) * smoothstep(0., .05, a);
 vec3 c = mix(vec3(.34, .42, .54), vec3(.55, .62, .72), clamp(silk * .6 + line, 0., 1.)) * uTint + vec3(1., .30, .07) * uGlow * exp(-a * 7.); d = min(d, .8); gl_FragColor = vec4(c * d, d); }` })); this.line.frustumCulled = false; this.line.renderOrder = 6; this.line.visible = false; world.add(this.line);
    const p = (this.pg = new THREE.InstancedBufferGeometry()), quad = new THREE.PlaneGeometry(1, 1); p.index = quad.index; p.setAttribute("position", quad.attributes.position); p.setAttribute("uv", quad.attributes.uv); this.a = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 4), 4).setUsage(THREE.DynamicDrawUsage); this.b = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS * 4), 4).setUsage(THREE.DynamicDrawUsage); p.setAttribute("A", this.a); p.setAttribute("B", this.b);
    this.cloud = new THREE.Mesh(p, new THREE.ShaderMaterial({ ...base, uniforms: { t: { value: cloud.texture }, uTint: this.u.uTint }, vertexShader: "attribute vec4 A, B; varying vec2 v; varying vec3 q; void main(){ v = uv; q = B.yzw; vec4 m = modelViewMatrix * vec4(A.xyz, 1.); float c = cos(B.x), s = sin(B.x); m.xy += mat2(c, s, -s, c) * position.xy * A.w; gl_Position = projectionMatrix * m; }",
      fragmentShader: `varying vec2 v; varying vec3 q; uniform sampler2D t; uniform vec3 uTint; // q：浓度、活了多少、随机数
void main(){ vec2 p = v - .5; float r = length(p) * 2.; if (r >= 1. || q.x < .002) discard; vec2 s = vec2(q.z, q.z * 1.7); vec4 a = textureLod(t, p * vec2(.30, .24) + s + q.y * .06, 1.6); vec4 b = textureLod(t, p * vec2(.62, .46) + s * 2.3 - q.y * .12 + (a.rg - .5) * .34, 1.);
 float n = a.r * .55 + b.g * .45, m = 1. - r; float e = mix(.34, .60, q.y), silk = pow(1. - abs(b.b * 2. - 1.), 3.); float d = smoothstep(e, e + .62, n * .70 + m * .42) * smoothstep(0., .75, m) * (.55 + .75 * silk); d *= q.x; float lit = clamp(.45 + (textureLod(t, p * vec2(.30, .24) + s + q.y * .06 + vec2(-.030, .040), 1.6).r - a.r) * -2.4 + p.y * .3, 0., 1.); vec3 c = mix(vec3(.17, .24, .34), vec3(.52, .60, .70), lit) * uTint; gl_FragColor = vec4(c * d, d); }` })); this.cloud.frustumCulled = false; this.cloud.renderOrder = 7; this.cloud.visible = false; world.add(this.cloud);
    this.path = []; this.p = []; this.row = Array.from({ length: N }, () => ({ a: 0, x: 0, y: 0, z: 0, w: 0, s: 0 }));
  }
  // 烟头每一刻在哪、多浓
  trail(t, v, s) { const p = this.path; if (!p.length) this.born = t; s *= Math.min(1, (t - this.born) / 1.1); if (!p.length || t - p[0].t > 0.05) p.unshift({ t, x: v.x, y: v.y, z: v.z, s }); else Object.assign(p[0], { x: v.x, y: v.y, z: v.z, s }); while (p.length > 2 && t - p[p.length - 1].t > LIFE + 0.2) p.pop(); }
  puff(x, y, z, vx, vy, vz, size, grow, life, dens) { if (this.p.length >= PUFFS) this.p.shift(); this.p.push({ x, y, z, vx, vy, vz, size, grow, life, dens, age: 0, r: Math.random() * 6.3, w: (Math.random() - 0.5) * 0.35, k: Math.random() }); }
  disperse(seconds, t) {
    // 只稀释离开烟头的部分。刚冒出来的一缕仍连着烟头。
    for (const q of this.path) {
      const age = THREE.MathUtils.smoothstep(t - q.t, .035, .28);
      q.s *= Math.exp(-seconds * 3.4 * age);
    }
  }
  step(dt, t) {
    const s = dt / 1000, P = this.path; let on = false; this.u.uT.value = t;
    if (P.length > 1 && P.some((q) => q.s > 0.01)) { on = true;
      for (let i = 0, j = 0; i < N; i++) { const a = (i / (N - 1)) ** 1.25 * LIFE, at = t - a; while (j < P.length - 2 && P[j + 1].t > at) j++; const A = P[j], B = P[j + 1], f = Math.max(0, Math.min(1, (A.t - at) / Math.max(1e-4, A.t - B.t))), g = Math.min(1, a / 2.2), e = at; // 往上升、被屋里的气流慢慢推歪
        const x = A.x + (B.x - A.x) * f + g * g * (Math.sin(e * 0.9 + a * 0.7) * 0.75 + Math.sin(e * 1.9 + 1.3) * 0.42 + Math.sin(e * 3.7 + a) * 0.16 * g), y = A.y + (B.y - A.y) * f + a * (2.7 - 0.15 * a) + 0.03, z = A.z + (B.z - A.z) * f, w = 0.16 + 1.75 * g ** 1.7 + a * 0.10, st = at < P[P.length - 1].t ? 0 : A.s + (B.s - A.s) * f;
        Object.assign(this.row[i], { a, x, y, z, w, s: st }); }
      const R = this.row, soft = (v, lo, hi) => { const c = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); return c * c * (3 - 2 * c); };
      // 越老的烟越圆：手猛地一甩留下的尖角，过一会儿就化开了
      for (let n = 0; n < 5; n++) for (let i = 1; i < N - 1; i++) { const q = R[i], A = R[i - 1], B = R[i + 1], f = Math.min(0.5, q.a * 0.45), h = (q.a - A.a) / (B.a - A.a); q.x += (A.x + (B.x - A.x) * h - q.x) * f; q.y += (A.y + (B.y - A.y) * h - q.y) * f; }
      // 烟头往上冲得比烟升得还快，带子会对折。细的时候看不出来，变宽了折痕就是一条硬边，所以宽的地方一折就断开；拉长的地方变淡。
      // 试过让带子顺着走向转弯，急弯处会起刺，别再试
      for (let i = 0; i < N; i++) { const q = R[i], A = R[Math.max(0, i - 1)], B = R[Math.min(N - 1, i + 1)], v = (B.y - A.y) / (B.a - A.a), whole = 1 - soft(q.w, 0.22, 0.6) * (1 - soft(v, 0.5, 2)); q.k = q.s * Math.min(1, Math.sqrt(3.4 / Math.max(Math.hypot(v, (B.x - A.x) / (B.a - A.a)), 0.1))); q.m = 3 * Math.min(whole, Math.min(1, q.s * 4)); q.l = i ? Math.hypot(q.x - A.x, q.y - A.y) / (q.w * 0.8 + 0.12) : 0; }
      for (let i = 1; i < N; i++) R[i].m = Math.min(R[i].m, R[i - 1].m + R[i].l); for (let i = N - 2; i >= 0; i--) R[i].m = Math.min(R[i].m, R[i + 1].m + R[i + 1].l); // 每一段离最近的断口有多远，按宽度算
      for (let i = 0; i < N; i++) { const q = R[i]; for (const r of [0, 1]) { this.pos.setXYZ(i * 2 + r, q.x + (r ? q.w : -q.w), q.y, q.z); this.k.setXYZW(i * 2 + r, r ? q.w : -q.w, q.a, q.k, q.w); this.m.setX(i * 2 + r, q.m); } } this.m.needsUpdate = true; /* 存真实距离，到像素里再除宽度，拼缝处中线才不会歪 */ this.pos.needsUpdate = this.k.needsUpdate = true; }
    this.line.visible = on;
    if (this.p.length) this.p = this.p.filter((q) => (q.age += s) < q.life);
    // 只推进运动的小步，不重复重建烟带或上传顶点。
    if (this.p.length || this.shades?.q || this.shades?.on) {
      const ms = physicsTime(dt), steps = Math.ceil(ms / 16.7), h = ms / steps / 1000, drag = Math.exp(-h * 1.05);
      for (let i = steps - 1; i >= 0; i--) {
        const at = t - i * h;
        if (this.shades?.step(h, at, this.p)) on = true;
        for (const q of this.p) {
          q.vx = q.vx * drag + Math.sin(at * 0.8 + q.k * 9 + q.y * 0.4) * h * 0.55;
          q.vy = q.vy * drag + 0.62 * h; q.vz *= drag;
          q.x += q.vx * h; q.y += q.vy * h; q.z += q.vz * h; q.r += q.w * h;
        }
      }
    }
    this.cloud.visible = this.p.length > 0;
    if (this.p.length) { on = true; for (let i = 0; i < PUFFS; i++) { const q = this.p[i]; if (!q) { this.b.setXYZW(i, 0, 0, 1, 0); this.a.setXYZW(i, 0, 0, 0, 0); continue; } const k = q.age / q.life; this.a.setXYZW(i, q.x, q.y, q.z, q.size + q.grow * (1 - Math.exp(-q.age * 0.9))); this.b.setXYZW(i, q.r, q.dens * Math.min(1, k * 9) * (1 - k) ** 1.15, k, q.k); } this.a.needsUpdate = this.b.needsUpdate = true; }
    return on;
  }
  clear() { this.path.length = 0; this.p.length = 0; this.shades?.clear(); this.line.visible = this.cloud.visible = false; }
}
