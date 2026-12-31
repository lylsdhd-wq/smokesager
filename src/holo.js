// Lucy 那支烟嘴上的屏幕：滤嘴外面真的套着一层，不是画在纸上的。
//   没捏的时候没有这一层，烟上就是一张安静的印刷，不闪、不提示、一点都不动（元梁 22:01 定的）
//   爆珠一破，从珠子那里往外，画连着底下那条分界线从纸上脱开浮起来，亮回她原来的颜色；之后慢慢浮着、慢慢一明一暗，好几秒才轻轻错一下，碎块往上飘。别再抖得厉害，他说过太剧烈
//   uC 是爆珠破了多少（跟 capsule.js 共用）；uOn 屏幕开没开：放回盒里、掐灭时关掉。画浮走以后纸上剩什么，在 capsule.js 的 HOLO
import * as THREE from "three"; import { bead } from "./capsule.js"; import { CL, CR } from "./cig.js";
const TALL = 3.25, PICT = 3, TURN = 2 * Math.PI * CR, BITS = 520;
const HEAD = `uniform float uT, uC, uOn, uAtD, uU; uniform sampler2D tP;
float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
// 离珠子多远（厘米，正面背面各一颗）；浮起来多少：珠子那里先起，冲过头一点再落稳
float far(vec2 q){ return length(vec2((fract((q.x - uU) * 2. + .5) * .5 - .25) * ${TURN.toFixed(3)}, q.y - uAtD)); }
float rise(vec2 q){ float s = uC * 2.7 - far(q); return smoothstep(0., .45, s); }
float kick(vec2 q){ float s = uC * 2.7 - far(q); return step(0., s) * exp(-s * 2.6) * smoothstep(0., .12, s) * smoothstep(1., .8, uC); }
// 坏掉的那一下：四五秒一次，几截横条轻轻错开再回来；刚破的时候跟着错一回
float slip(float d){ float x = uT * 2.6, beat = floor(x), on = step(.915, h1(vec2(beat, 7.))) * sin(3.14159 * fract(x)) + .55 * smoothstep(0., .08, uC) * smoothstep(.80, .30, uC), band = floor(d * 6. + 3. * h1(vec2(beat, 1.))), r = h1(vec2(band, beat)) - .5; return on * step(.24, abs(r)) * r; }`;
const VERT = `varying vec2 vQ; varying float vL, vN; varying float vK;
${HEAD}
void main(){ vQ = vec2(uv.x, (1. - uv.y) * ${TALL.toFixed(3)}); vL = rise(vQ); vK = kick(vQ); float a = uv.x * 6.28318, g = slip(vQ.y);
 float wave = sn(vec2(sin(a) * 1.3 + uT * .20, vQ.y * 1.3 - uT * .26)) - .5, r = .008 + vL * (.066 + .046 * wave + .010 * sin(uT * .8)) + vK * .065 + vL * abs(g) * .045;
 vec3 n = vec3(sin(a), 0., cos(a)), p = position + n * r; p.y += vL * (.026 * sin(uT * .6) + .014 * sin(uT * .9 + a)); p.xz += vL * .010 * vec2(sin(uT * .55), cos(uT * .45));
 vec4 m = modelViewMatrix * vec4(p, 1.); vN = dot(normalize(normalMatrix * n), normalize(-m.xyz)); gl_Position = projectionMatrix * m; }`;
const FRAG = `#define TALL ${TALL.toFixed(3)}
#define PICT ${PICT.toFixed(3)}
#define TURN ${TURN.toFixed(3)}
varying vec2 vQ; varying float vL, vN, vK; uniform vec3 uTint;
${HEAD}
vec3 pic(vec2 q){ return texture2D(tP, vec2(q.x, clamp(q.y / ${TALL.toFixed(3)}, 0., 1.))).rgb; }
void main(){ float d = vQ.y, g = slip(d), split = vL * (.0020 + .006 * abs(g)) + vK * .008; vec2 q = vec2(vQ.x + g * .030 * vL, d);
 vec3 c = vec3(pic(q - vec2(split, 0.)).r, pic(q).g, pic(q + vec2(split, 0.)).b); float lum = dot(c, vec3(.27, .46, .27)), low = step(PICT, d);
 vec2 cell = floor(vec2(vQ.x * TURN, d) / vec2(.050, .026)); float bit = h1(cell);
 // 嘴那头和随机几小片：格子一格一格灭掉
 float hole = vL * (1. - low) * smoothstep(.46, .10, sn(cell * vec2(.16, .11) + vec2(uT * .10, -uT * .15)) + min(d, .40) * .9 - .10), keep = step(hole, .15 + .85 * bit);
 float breathe = .82 + .18 * sin(uT * .9 + .6 * sin(uT * .37)), row = d / .030, soft = 1. - smoothstep(.35, .9, fwidth(row)), lines = 1. - .24 * soft * (.5 + .5 * cos(row * 6.28318));
 float at = (TALL + .5) * fract(uT * .07) - .25, bar = exp(-abs(d - at) * 60.), under = smoothstep(-.004, .004, d - at) * smoothstep(1.1, 0., d - at);
 vec3 col = (mix(c, uTint * lum * 1.25, .24) * .84 + vec3(.012, .006, .016)) * breathe * lines + uTint * (bar * .30 + under * .035) * (.4 + lum); // 原色收一点，别成荧光
 col += mix(uTint, vec3(1.), .4) * vK * (.25 + lum) * .7;
 float side = gl_FrontFacing ? 1. : .38, rim = 1. + .5 * pow(1. - abs(vN), 3.), a = .42 * side;
 // 分界线底下是白纸，靠遮住才看得见，所以线是实的；线以外什么都没有
 float ink = smoothstep(.10, .34, max(c.r, max(c.g, c.b))); col = mix(col * side * rim, c * (.80 + .20 * breathe) * ink * side, low); a = mix(a, ink * side * .96, low);
 float on = keep * uOn * smoothstep(0., .35, vL); gl_FragColor = vec4(col * on, a * on); }`;
// 掉下来的碎块：从亮的地方来，先贴着飘，越飘越高越散
const DUST = `attribute vec4 aR; varying vec3 vCol; varying float vA; uniform vec3 uUp; uniform vec2 uRes;
${HEAD}
void main(){ vec2 q = position.xy; float pace = .09 + .12 * aR.x, k = uT * pace + aR.y, age = fract(k), turn = floor(k); q.x = fract(q.x + h1(vec2(turn, aR.z)) ); vec3 c = texture2D(tP, vec2(q.x, q.y / ${TALL.toFixed(3)})).rgb; float L = rise(q), K = kick(q), lum = dot(c, vec3(.27, .46, .27)), a = q.x * 6.28318;
 vec3 n = vec3(sin(a), 0., cos(a)); float out_ = .08 + age * (.05 + .30 * aR.w * aR.w) + K * (.06 + .30 * aR.x); vec3 p = vec3(0., ${(CL / 2).toFixed(2)} - q.y, 0.) + n * (${CR} + out_) + uUp * age * age * (.18 + .75 * aR.z); p += vec3(sn(vec2(aR.y * 50., uT * .3)) - .5, 0., sn(vec2(aR.x * 50., uT * .3)) - .5) * .22 * age;
 vA = L * uOn * smoothstep(.10, .45, lum) * smoothstep(0., .10, age) * smoothstep(1., .45, age); vCol = mix(c, vec3(lum), .25) * 1.05 + .04;
 vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = vA < .01 ? vec4(9.) : projectionMatrix * m; gl_PointSize = max(1.5, projectionMatrix[1][1] * uRes.y * .5 / -m.z * (.026 + .040 * aR.w * aR.w) * (1. - .4 * age)); }`;
const SPECK = `varying vec3 vCol; varying float vA; void main(){ vec2 e = abs(gl_PointCoord - .5); if (e.y > .27) discard; gl_FragColor = vec4(vCol * vA, vA * .5); }`;

export class Holo {
  constructor(world, res) {
    this.u = { uT: { value: 0 }, uOn: { value: 0 }, uC: bead.uC, tP: bead.tP, uAtD: { value: 1.35 }, uU: { value: 0.72 }, uTint: { value: new THREE.Color(1, 1, 1) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uRes: res };
    const mat = (v, f, side) => new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: v, fragmentShader: f, side, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
    const skin = new THREE.CylinderGeometry(CR, CR, TALL, 72, 120, true).translate(0, (CL - TALL) / 2, 0), dots = new THREE.BufferGeometry(), at = new Float32Array(BITS * 3), r = new Float32Array(BITS * 4);
    let s = 5; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < BITS; i++) { at.set([rnd(), 0.05 + rnd() * (PICT - 0.1), 0], i * 3); r.set([rnd(), rnd(), rnd(), rnd()], i * 4); }
    dots.setAttribute("position", new THREE.BufferAttribute(at, 3)); dots.setAttribute("aR", new THREE.BufferAttribute(r, 4));
    this.skin = new THREE.Mesh(skin, mat(VERT, FRAG, THREE.DoubleSide)); this.dust = new THREE.Points(dots, mat(DUST, SPECK, THREE.FrontSide));
    this.o = new THREE.Group(); this.o.add(this.skin, this.dust); this.o.visible = false; this.home = world; this.go = 0; this.q = new THREE.Quaternion(); world.add(this.o);
    for (const x of [this.skin, this.dust]) { x.frustumCulled = false; x.raycast = () => {}; x.renderOrder = 4; } // 点烟嘴要点到烟身上，不能被它挡住
  }
  dress({ u, at, holo }) { this.u.uU.value = u; this.u.uAtD.value = at; this.u.uTint.value.set(holo); }
  wear(on) { on.add(this.o); this.go = 1; this.o.visible = true; } // 套到这支烟上。换一支（手里那支换成点着的那支）时亮度接着走
  dim() { this.go = 0; }
  off() { this.go = this.u.uOn.value = 0; this.o.visible = false; this.home.add(this.o); }
  step(t, dt, still) { // still：系统设了减少动态，就停在一个样子上
    if (!this.o.visible) return false;
    const on = this.u.uOn, d = this.go - on.value; on.value = Math.abs(d) < 0.004 ? this.go : on.value + d * (1 - Math.exp(-dt / (this.go ? 260 : 90)));
    if (!on.value && !this.go) { this.off(); return false; }
    const out = this.skin.visible = this.dust.visible = this.u.uC.value > 0; if (!out) { on.value = this.go; return false; } // 没捏：什么都没有，画面照样停得下来
    this.u.uT.value = still ? 3.1 : t % 3600;
    this.u.uUp.value.set(0, 1, 0).applyQuaternion(this.o.getWorldQuaternion(this.q).invert());
    return !still || on.value !== this.go;
  }
}
