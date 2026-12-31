// Lucy 那支烟嘴上的屏幕：滤嘴外面真的套着一层，不是画在纸上的。
//   没捏的时候没有这一层，烟上就是一张安静的印刷，不闪、不提示、一点都不动（元梁 22:01 定的）
//   爆珠一破，从珠子那里往外，画连着底下那条分界线从纸上轻轻脱开，亮回她原来的颜色，贴着烟慢慢呼吸，零星几粒碎块往上飘
//   【要轻】他说过两回太剧烈、"浮起来的也太多了"：离纸只有两丝，不错位、不抖、不甩。别再往大里调
//   uC 是爆珠破了多少（跟 capsule.js 共用）；uOn 屏幕开没开：放回盒里、掐灭时关掉。画浮走以后纸上剩什么，在 capsule.js 的 HOLO
import * as THREE from "three"; import { bead } from "./capsule.js"; import { CL, CR } from "./cig.js";
const TALL = 3.25, PICT = 3, TURN = 2 * Math.PI * CR, BITS = 130;
const HEAD = `uniform float uT, uC, uOn, uAtD, uU, uLit; uniform sampler2D tP;
float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
// 离珠子多远（厘米，正面背面各一颗）；浮起来多少：珠子那里先起，冲过头一点再落稳
float far(vec2 q){ return length(vec2((fract((q.x - uU) * 2. + .5) * .5 - .25) * ${TURN.toFixed(3)}, q.y - uAtD)); }
float rise(vec2 q){ float s = uC * 2.7 - far(q); return smoothstep(0., .45, s); }
float kick(vec2 q){ float s = uC * 2.7 - far(q); return step(0., s) * exp(-s * 2.6) * smoothstep(0., .12, s) * smoothstep(1., .8, uC); }`;
const VERT = `#define PICT ${PICT.toFixed(3)}
uniform float uS; varying vec2 vQ; varying float vL, vN; varying float vK;
${HEAD}
void main(){ vQ = vec2(uv.x, (1. - uv.y) * ${TALL.toFixed(3)}); vL = rise(vQ); vK = kick(vQ); float a = uv.x * 6.28318;
 float wave = sn(vec2(sin(a) * 1.3 + uT * .08, vQ.y * 1.1 - uT * .11)) - .5, near = vQ.y - uAtD, r = .007 + vL * (.010 + .006 * wave * step(vQ.y, PICT)) + vK * .010 + .040 * uS * exp(-near * near / .11); // 最后一项跟着手指捏扁的那一下让开
 vec3 n = vec3(sin(a), 0., cos(a)), p = position + n * r; p.y += vL * .003 * sin(uT * .5);
 vec4 m = modelViewMatrix * vec4(p, 1.); vN = dot(normalize(normalMatrix * n), normalize(-m.xyz)); gl_Position = projectionMatrix * m; }`;
const FRAG = `#define TALL ${TALL.toFixed(3)}
#define PICT ${PICT.toFixed(3)}
#define TURN ${TURN.toFixed(3)}
varying vec2 vQ; varying float vL, vN, vK; uniform vec3 uTint;
${HEAD}
vec3 pic(vec2 q){ return texture2D(tP, vec2(q.x, clamp(q.y / ${TALL.toFixed(3)}, 0., 1.))).rgb; }
void main(){ float d = vQ.y, split = (vL * .0014 + vK * .002) * step(d, PICT); vec2 q = vec2(vQ.x, d);
 vec3 c = vec3(pic(q - vec2(split, 0.)).r, pic(q).g, pic(q + vec2(split, 0.)).b); float lum = dot(c, vec3(.27, .46, .27)), low = step(PICT, d);
 vec2 cell = floor(vec2(vQ.x * TURN, d) / vec2(.050, .026)); float bit = h1(cell);
 // 只有嘴那一圈边上，格子一格一格灭掉。画中间不挖洞，月亮上缺几格像脏了
 float hole = vL * smoothstep(.24, .10, d) * smoothstep(.46, .10, sn(cell * vec2(.16, .11) + vec2(uT * .03, -uT * .045)) + min(d, .40) * .9 - .10), keep = step(hole, .15 + .85 * bit);
 float breathe = .87 + .13 * sin(uT * .75 + .5 * sin(uT * .31)), row = d / .030, soft = 1. - smoothstep(.35, .9, fwidth(row)), lines = 1. - .24 * soft * (.5 + .5 * cos(row * 6.28318));
 float at = (TALL + .5) * fract(uT * .05) - .25, foot = smoothstep(PICT, PICT - .3, d), bar = foot * exp(-abs(d - at) * 60.), under = foot * smoothstep(-.004, .004, d - at) * smoothstep(1.1, 0., d - at);
 vec3 col = (mix(c, uTint * lum * 1.15, .36) * .70 + vec3(.012, .006, .016) * foot) * breathe * lines + uTint * (bar * .15 + under * .025) * (.4 + lum); // 原色收一点，别成荧光。foot：扫到画的底边就淡掉，不然底下会露出一圈直线
 col += mix(uTint, vec3(1.), .4) * vK * (.25 + lum) * .28;
 float side = gl_FrontFacing ? 1. : .38, rim = 1. + .5 * pow(1. - abs(vN), 3.), a = .42 * side * smoothstep(.01, .16, lum); // 黑的地方不遮，不然边上会露一条灰
 // 分界线底下是白纸，靠遮住才看得见，所以线是实的；线以外什么都没有
 float top = max(c.r, max(c.g, c.b)), ink = smoothstep(.24, .52, top) * smoothstep(3.245, 3.215, d); col = mix(col * side * rim, c / max(top, .2) * .78 * (.84 + .16 * breathe) * ink * side, low); a = mix(a, ink * side, low); // 颜色先还原再羽化，线外面才没有一圈黑边
 float on = keep * uOn * smoothstep(0., .35, vL); gl_FragColor = vec4(col * uLit * on, a * on); }`;
// 掉下来的碎块：从亮的地方来，先贴着飘，越飘越高越散
const DUST = `attribute vec4 aR; varying vec3 vCol; varying float vA; uniform vec3 uUp; uniform vec2 uRes;
${HEAD}
void main(){ vec2 q = position.xy; float pace = .06 + .07 * aR.x, k = uT * pace + aR.y, age = fract(k), turn = floor(k); q.x = fract(q.x + h1(vec2(turn, aR.z)) ); vec3 c = texture2D(tP, vec2(q.x, q.y / ${TALL.toFixed(3)})).rgb; float L = rise(q), K = kick(q), lum = dot(c, vec3(.27, .46, .27)), a = q.x * 6.28318;
 vec3 n = vec3(sin(a), 0., cos(a)); float out_ = .03 + age * (.03 + .10 * aR.w * aR.w) + K * .02; vec3 p = vec3(0., ${(CL / 2).toFixed(2)} - q.y, 0.) + n * (${CR} + out_) + uUp * age * age * (.10 + .32 * aR.z); p += vec3(sn(vec2(aR.y * 50., uT * .15)) - .5, 0., sn(vec2(aR.x * 50., uT * .15)) - .5) * .10 * age;
 vA = L * uOn * smoothstep(.10, .45, lum) * smoothstep(0., .10, age) * smoothstep(1., .45, age); vCol = mix(c, vec3(lum), .32) * .88 + .03;
 vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = vA < .01 ? vec4(9.) : projectionMatrix * m; gl_PointSize = max(1.5, projectionMatrix[1][1] * uRes.y * .5 / -m.z * (.020 + .024 * aR.w * aR.w) * (1. - .4 * age)); }`;
const SPECK = `uniform float uLit; varying vec3 vCol; varying float vA; void main(){ vec2 e = abs(gl_PointCoord - .5); if (e.y > .27) discard; gl_FragColor = vec4(vCol * uLit * vA, vA * .5); }`;

export class Holo {
  constructor(world, res) {
    this.u = { uT: { value: 0 }, uOn: bead.uOn, uC: bead.uC, uS: bead.uS, tP: bead.tP, uLit: { value: 1 }, uAtD: { value: 1.35 }, uU: { value: 0.72 }, uTint: { value: new THREE.Color(1, 1, 1) }, uUp: { value: new THREE.Vector3(0, 1, 0) }, uRes: res };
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
  lit(v) { this.u.uLit.value = v; } // 屋里的灯暗下来（点着抽的时候），这层也跟着暗，不然就它一个在发光
  off() { this.go = this.u.uOn.value = 0; this.o.visible = false; this.home.add(this.o); }
  step(t, dt, still) { // still：系统设了减少动态，就停在一个样子上
    if (!this.o.visible) return false;
    const on = this.u.uOn, d = this.go - on.value; on.value = Math.abs(d) < 0.004 ? this.go : on.value + d * (1 - Math.exp(-dt / (this.go ? 260 : 150)));
    if (!on.value && !this.go) { this.off(); return false; }
    const out = this.skin.visible = this.dust.visible = this.u.uC.value > 0; if (!out) { on.value = this.go; return false; } // 没捏：什么都没有，画面照样停得下来
    this.u.uT.value = still ? 3.1 : t % 3600;
    this.u.uUp.value.set(0, 1, 0).applyQuaternion(this.o.getWorldQuaternion(this.q).invert());
    return !still || on.value !== this.go;
  }
}
