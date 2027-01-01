// 摄影棚：环境光、虚化的冰洞、黑石桌面、倒影、影子、光晕、调色。画面先画在 HDR 里，最后一步才变成屏幕上的颜色。
//   省的都是看不见的：先画实物、再画桌子和背景（被挡住的地方不重复上色），石头纹理开场算好一张，倒影用缩小的图层来糊。
import * as THREE from "three";
import { stoneShadow, stoneTop } from "./stone.js";
import { color } from "./tex.js"; import { moon } from "./moon.js";
// 所有材质的最后一道：再亮也不超过 8，坏数当黑。锡纸和拆封带在个别角度会冒出一百多的亮点，光晕一摊开就是一下白闪
THREE.ShaderChunk.opaque_fragment = `{ uvec3 bits = floatBitsToUint(outgoingLight) & 0x7f800000u; if (bits.x == 0x7f800000u || bits.y == 0x7f800000u || bits.z == 0x7f800000u) outgoingLight = vec3(0.); outgoingLight = clamp(outgoingLight, 0., 8.); }\n` + THREE.ShaderChunk.opaque_fragment;
const SANE = "vec3 sane(vec3 c){ uvec3 b = floatBitsToUint(c) & 0x7f800000u; return b.x == 0x7f800000u || b.y == 0x7f800000u || b.z == 0x7f800000u ? vec3(0.) : clamp(c, 0., 10.); }\n"; // 苹果显卡会把「是不是坏数」的判断优化掉，所以直接看二进制
const VS = "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }";
export const target = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
export function painter(renderer) { // 整张画面算一遍
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad);
  return { mat: (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: "precision highp float; varying vec2 v;\n" + frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false }), run(m, to) { quad.material = m; renderer.setRenderTarget(to); renderer.render(sc, cam); }, geo: quad.geometry };
}
const HASH = "float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }";

// 会用到的两张噪声：石头（桌面）和烟（可以无缝平铺的四层云）
export function noises(renderer, P) {
  const rt = (s, w) => target(s, s, { type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: w, wrapT: w, anisotropy: 4 }), stone = rt(1024, THREE.MirroredRepeatWrapping), cloud = rt(256, THREE.RepeatWrapping);
  const a = P.mat(HASH + `float sn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); } float sf(vec2 p){ return sn(p)*.5 + sn(p*2.03+3.7)*.27 + sn(p*4.1+7.1)*.15 + sn(p*8.3+1.9)*.08; }
void main(){ vec2 q = (v - .5) * 40.; float grain = sf(q * .55 + 3.), vein = pow(1. - abs(sf(q * .32 + sf(q * .8) * 1.4) * 2. - 1.), 9.) * smoothstep(.35, .75, sf(q * .21 + 9.)); gl_FragColor = vec4(grain, vein, sn(q * 11.) * .6 + h(floor(q * 25.6)) * .4, 1.); }`, {});
  const b = P.mat(HASH + `float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y); } float pf(float w, float s){ float r = 0., k = .5; for (int i = 0; i < 5; i++) { r += pn(v * w, w, s) * k; w *= 2.; k *= .5; s += 17.3; } return r / .97; }
void main(){ gl_FragColor = vec4(pf(4., 1.), pf(5., 41.), pf(8., 83.), pf(3., 127.)); }`, {});
  P.run(a, stone); P.run(b, cloud); a.dispose(); b.dispose(); renderer.setRenderTarget(null); return { stone, cloud };
}

export async function light(renderer, P, U, name = "env", room = null) { // env.webp 存的是压过的亮度，解回来再给材质用
  const s = await U.raw(name), rt = target(s.w, s.h), m = P.mat(room || "uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }", { t: { value: s.t } });
  P.run(m, rt); rt.texture.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer), out = pm.fromEquirectangular(rt.texture); pm.dispose(); rt.dispose(); m.dispose(); s.done(); renderer.setRenderTarget(null); return out;
}

export const KEY = new THREE.Vector3(-6.2, 8.2, 9); // 主灯
export async function buildSet(renderer, scene, P, stone) {
  const cave = await color("cave", { mips: false }), world = new THREE.Group(); world.matrixAutoUpdate = false; scene.add(world);
  // 背景：冰洞，左上角一道很淡的光束跟主灯同一个方向
  const back = new THREE.Mesh(new THREE.PlaneGeometry(150, 120), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, uniforms: { t: { value: cave }, uHide: { value: 0 }, uDim: { value: 1 }, uBeam: { value: new THREE.Vector3() }, uLand: { value: 0 } }, vertexShader: "varying vec2 p; varying vec3 eye, dir; void main(){ p = position.xy; eye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; dir = position - eye; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 p; varying vec3 eye, dir; uniform sampler2D t; uniform float uDim, uHide, uLand; uniform vec3 uBeam; void main(){ if (uHide > .999 && dir.y < 0.) { vec2 q = (eye - dir * eye.y / dir.y).xz + vec2(0., -30.); if (length(q * vec2(.62, 1.)) < 8.9) { gl_FragColor = vec4(0., 0., 0., 1.); return; } } float y = (uLand > .5 && p.y < 0. ? min(-p.y * .10, .8) : abs(p.y)) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., uLand > .5 ? .9 : .40 * exp(-y * .16), low) / 7.; /* 地平线以下是地面映出来的：暗、竖着糊开，往下没进黑里。月面不反光，一路是地 */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }" })); back.position.z = -30; back.renderOrder = -3; world.add(back);
  const four = () => Array.from({ length: 3 }, () => new THREE.Vector4(0, 0, 0, 0)), U = { tR: { value: null }, tA: { value: null }, tB: { value: null }, tC: { value: null }, tS: { value: stone.texture }, tSlab: {value:null}, uCard: {value:new THREE.Vector4()}, uLeaf: {value:new THREE.Vector4()}, uCover: {value:new THREE.Vector4()}, uRes: { value: new THREE.Vector2(1, 1) }, uA: { value: 1 }, uDim: { value: 1 }, uFoot: { value: four() }, uTurn: { value: four() }, uTall: { value: new THREE.Vector3() }, uKey: { value: KEY.clone() }, uAmb: { value: new THREE.Vector3() }, uDark: { value: new THREE.Vector3() }, uPale: { value: new THREE.Vector3() }, uVein: { value: new THREE.Vector3() }, uFire: { value: new THREE.Vector4(0, 0, 0, 0) }, uEmber: { value: new THREE.Vector4(0, 0, 0, 0) }, uCut: { value: new THREE.Vector3() }, uRod: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uRodR: { value: 0 }, uRodK: { value: 0 } };
  // 大角度俯看时让近裁剪面只穿过远离主体的小块，避免整张地面的坐标插值翻转、反向投影。
  const table = new THREE.Mesh(new THREE.PlaneGeometry(130, 110, 12, 12).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: U, vertexShader: "varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",
    fragmentShader: `varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS, tSlab; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber, uCard, uLeaf, uCover; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
#ifdef VILLAGE_TOP
uniform vec3 uRod[2]; uniform float uRodR, uRodK;
#endif
vec4 four(sampler2D t, vec2 uv, vec2 o){ return min((texture2D(t, uv + o) + texture2D(t, uv - o) + texture2D(t, uv + vec2(o.x, -o.y)) + texture2D(t, uv - vec2(o.x, -o.y))) * .25, 2.2); }
vec4 blurred(vec2 uv, float px){ float l = clamp(log2(max(px, 1.) / 2.), 0., 3.); vec2 e = 1. / uRes; if (l < 1.) return mix(four(tR, uv, e * 1.5), four(tA, uv, e * vec2(3., 4.)), l); if (l < 2.) return mix(four(tA, uv, e * vec2(3., 4.)), four(tB, uv, e * vec2(6., 8.)), l - 1.); return mix(four(tB, uv, e * vec2(6., 8.)), four(tC, uv, e * vec2(12., 16.)), l - 2.); }
float box(vec2 q, vec4 f, vec4 t){ vec2 d = q - f.xy; d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x);
#ifdef VILLAGE_TOP
 if(t.z<0.) return (length(d/f.zw)-1.)*min(f.z,f.w);
#endif
 vec2 e = abs(d) - f.zw + t.z; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - t.z; }
void main(){
 vec2 q = p.xz; float far = length(q * vec2(.62, 1.));
#ifdef VILLAGE_TOP
 if(far>31.)discard;
#else
 if(far>27.)discard;
#endif
 float ao = 1., near = 40., sun = 1.; vec2 away = normalize(q - uKey.xz); float slope = length(q - uKey.xz) / uKey.y;
 for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i]; if (f.z <= 0.) continue; float s = max(box(q, f, t), 0.), h = t.w; near = min(near, s + h); ao *= 1. - .92 * exp(-s * mix(3.2, .5, clamp(h * .3, 0., 1.)) - h * .5) - .35 * exp(-s * .55 - h * .3);
#ifdef VILLAGE_TOP
  ${stoneShadow}
#else
  float tall = (i == 0 ? uTall.x : i == 1 ? uTall.y : uTall.z), shade = 0.; if (s < (h + tall) * slope + 1.6) for (int k = 0; k < 6; k++) { float y = h + tall * (float(k) + .5) / 6., pen = .10 + y * .16; shade = max(shade, smoothstep(pen, -pen * .6, box(q - away * y * slope, f, t))); } sun *= 1. - shade * .93;
#endif
 }
 ao = clamp(ao, 0., 1.); vec3 V = normalize(-w), N = normalize(n); float nv = clamp(abs(dot(N, V)), 0., 1.);
#ifdef VILLAGE_TOP
 ${stoneTop}
#else
 vec3 s = texture2D(tS, q / 40. + .5).rgb; float grain = s.r, vein = s.g, rough = .35 + grain * .9 + vein * .8, F = .055 + .945 * pow(1. - nv, 5.);
 vec3 R = blurred(gl_FragCoord.xy / uRes, (.0012 + .0036 * min(near, 6.)) * rough * uRes.y * 1.9).rgb;
 vec3 stone = mix(uDark, uPale, grain * .75) + vein * uVein + (s.b - .5) * .006;
 vec3 L = uKey - vec3(q.x, 0., q.y); float d2 = dot(L, L), pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2) * (L.y / sqrt(d2)) * pool * sun;
 vec3 c = stone * (lit * 1.05 + uAmb * ao) * uDim; c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);
 for (int i = 0; i < 2; i++) { vec4 l = i == 0 ? uFire : uEmber; if (l.w > 0.) { vec3 d = l.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * l.w * (stone * 3.2 + .0025) * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * ao; } }
 gl_FragColor = vec4(c, uA * smoothstep(27., 9., far));
#endif
 }` })); table.renderOrder = -2; world.add(table); const rock = table.material; let dirt = null, desk = null;

  /* 成片 */
  const gl = renderer.getContext(), can = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [], samples = Math.min(4, can.length ? Math.max(...can) : 0); // 抗锯齿按机器支持的来
  let fresh = true, full, half, mist, wet, soft = [], lv = [], css = { w: 1, h: 1 }, res = { w: 0, h: 0 }; const v2 = () => ({ value: new THREE.Vector2() }), nil = () => ({ value: null });
  const bright = P.mat(SANE + "uniform sampler2D t; uniform vec2 px, uK; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = sane(texture2D(t, min(v * uK + (vec2(x, y) * 2. - 1.) * px, uK - px * .5)).rgb); float l = mix(max(c.r, max(c.g, c.b)), dot(c, vec3(.3, .59, .11)), .55), k = 1. / (1. + l * .4); /* 颜色很正的橙、粉，单看最亮的通道会算得太亮，纸盒的角自己发光 */ s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }", { t: nil(), px: v2(), uK: { value: new THREE.Vector2(1, 1) } });
  const down = P.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec4 s = texture2D(t, v) * 4.; s += texture2D(t, v + px) + texture2D(t, v - px) + texture2D(t, v + vec2(px.x, -px.y)) + texture2D(t, v - vec2(px.x, -px.y)); gl_FragColor = s / 8.; }", { t: nil(), px: v2() });
  const up = P.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }", { t: nil(), u: nil(), px: v2() });
  const last = P.mat(SANE + HASH + `uniform sampler2D t, b, m, i, d; uniform float uT, uM, uI, uShow; uniform vec4 uRod; uniform vec3 uRr; uniform vec2 uK, px;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = sane(texture2D(t, min(v * uK, uK - px * .5)).rgb); c += texture2D(b, v).rgb * .16; if (uM > .5) { vec4 s = texture2D(m, v); c = c * (1. - s.a) + s.rgb; } if (uI > .5) { float veil = 1. - min(.62, 1.5 * dot(texture2D(m, v).rgb, vec3(.33))) * uM; vec2 q = (v - uRod.xy) * vec2(uRr.z, 1.), r = (uRod.zw - uRod.xy) * vec2(uRr.z, 1.); float k = dot(q, r) / dot(r, r), a = texture2D(d, v).r * veil * max(smoothstep(-.0012, .0012, length(q - r * k) - mix(uRr.x, uRr.y, clamp(k, 0., 1.))), max(smoothstep(1., 1.012, k), smoothstep(0., -.012, k))); c = mix(c, vec3(.0028, .0052, .0066), a * .80); if (uShow > .004) { vec4 s = texture2D(i, v); float L = s.r / max(s.a, .004); c = mix(c, vec3(.0009, .0018, .0023) + vec3(.42, .82, 1.) * L * L, s.g * veil * uShow); } } vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`, { t: nil(), b: nil(), m: nil(), i: nil(), d: nil(), uM: { value: 0 }, uI: { value: 0 }, uShow: { value: 0 }, uRod: { value: new THREE.Vector4() }, uRr: { value: new THREE.Vector3() }, uT: { value: 0 }, px: v2(), uK: { value: new THREE.Vector2(1, 1) } });
  // 墨烟：BT 和脐带这一帧的墨印进一张小图，图里已经有的墨被这口气带着走、打着卷扯开、慢慢淡掉。所以它是流着的烟，不是一堆点各走各的（shades.js 告诉它气往哪边走）
  let ebb = []; const smear = P.mat(`uniform sampler2D p, i; uniform vec4 uA, uB; uniform vec3 uK; uniform float uT, uS, uAsp; uniform vec2 px;
vec2 curl(vec2 q, float t){ q += .55 * sin(q.yx * .9 + vec2(t * .31, -t * .27)); vec2 w = cos(dot(q, vec2(.9, .5)) + t * .6) * vec2(.5, -.9); w += cos(dot(q, vec2(-.84, 1.54)) - t * .5 + 2.) * vec2(.88, .48); w += cos(dot(q, vec2(2.99, -.92)) + t * .9 + 4.) * vec2(-.2, -.65); w += cos(dot(q, vec2(1.1, 4.4)) - t * 1.1 + 1.) * vec2(.42, -.11); return w; }
void main(){ vec2 e = vec2(uAsp, 1.), d = (uB.xy - uA.xy) * e; float k = clamp(dot((v - uA.xy) * e, d) / max(dot(d, d), 1e-5), 0., 1.); vec2 w = mix(uA.zw, uB.zw, k) + curl(v * e * 27., uT) * uS / e; float a = texture2D(p, v - w * uK.x).r * uK.y; if (uK.z > 0.) { vec2 o = px * .75; float n = .25 * (texture2D(i, v + o).a + texture2D(i, v - o).a + texture2D(i, v + vec2(o.x, -o.y)).a + texture2D(i, v - vec2(o.x, -o.y)).a); a += (1. - a) * n * uK.z; } gl_FragColor = vec4(a < .002 ? 0. : a, 0., 0., 1.); }`, { p: nil(), i: nil(), uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() }, uK: { value: new THREE.Vector3() }, uT: { value: 0 }, uS: { value: 0 }, uAsp: { value: 1 }, px: v2() });
  const inkOn = (cam, s) => { cam_ = cam; const L = last.uniforms, U = smear.uniforms, f = s.flow; if (!ebb.length) { ebb = [0, 1].map(() => target(css.w * 0.8, css.h * 0.8)); f.wipe = true; } if (f.wipe) { f.wipe = false; for (const t of ebb) { renderer.setRenderTarget(t); renderer.clear(); } } if (s.ink.visible) L.i.value = alone(s.ink, (wet ||= target(res.w, res.h, { type: THREE.UnsignedByteType, depthBuffer: true })));
    if (f.dt > 0) { U.p.value = ebb[0].texture; U.i.value = L.i.value; U.uA.value.copy(f.A); U.uB.value.copy(f.B); U.uK.value.set(f.dt, Math.exp(-f.fade * f.dt), s.ink.visible ? 1 - Math.exp(-f.feed * f.dt) : 0); U.uT.value = f.t; U.uS.value = f.swirl; U.uAsp.value = res.w / res.h; U.px.value.set(1 / ebb[0].width, 1 / ebb[0].height); P.run(smear, ebb[1]); ebb.reverse(); f.dt = 0; }
    L.d.value = ebb[0].texture; L.uShow.value = s.ink.visible ? f.show : 0; L.uRod.value.copy(f.rod); L.uRr.value.set(f.r[0], f.r[1], res.w / res.h); };
  const free = () => { ebb.forEach((t) => t.dispose()); ebb = []; full?.dispose(); half?.dispose(); mist?.dispose(); wet?.dispose(); wet = null; [...soft, ...lv.flat()].forEach((t) => t.dispose()); soft = []; lv = []; }, M = new THREE.Matrix4(), F = new THREE.Matrix4();
  const alone = (o, to) => { o.visible = true; const was = scene.children.map((q) => q.visible), kids = world.children.map((q) => q.visible); scene.children.forEach((q) => (q.visible = q === world)); world.children.forEach((q) => (q.visible = q === o)); renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(to); renderer.render(scene, cam_); renderer.setClearColor(0x000000, 1); world.children.forEach((q, i) => (q.visible = kids[i])); scene.children.forEach((q, i) => (q.visible = was[i])); return to.texture; }; let cam_ = null; // 只画这一样，底是透明的
  const step = (m, from, to) => { m.uniforms.t.value = from.texture; m.uniforms.px.value.set(1 / from.width, 1 / from.height); P.run(m, to); };
  // 换主题：背景图、光束、桌面石头的颜色
  const dress = ({ beam = [0.075, 0.115, 0.15], amb = [0.2, 0.3, 0.4], stone = [0.01, 0.0125, 0.017, 0.036, 0.046, 0.06, 0.03, 0.046, 0.062], moon: lunar = false, slab = false }, sky) => {
    if(slab && !desk) desk=new THREE.ShaderMaterial({defines:{ VILLAGE_TOP:1 },uniforms:U,transparent:true,depthWrite:false,toneMapped:false,vertexShader:rock.vertexShader,fragmentShader:rock.fragmentShader});
    table.material = lunar ? (dirt ||= moon(renderer, P, U, target)) : slab ? desk : rock; back.material.uniforms.uLand.value = lunar ? 1 : 0; back.material.uniforms.uBeam.value.fromArray(beam); U.uAmb.value.fromArray(amb); U.uDark.value.fromArray(stone); U.uPale.value.fromArray(stone, 3); U.uVein.value.fromArray(stone, 6); if (sky) { back.material.uniforms.t.value.dispose(); back.material.uniforms.t.value = sky; } };
  // 动的时候降清晰度：不动画布，只在大图的左下角用小一点的地方画，最后放大铺满
  let K = 1;
  const scale = (k, resized = false) => {
    if (K === k && !resized) return false;
    K = k;
    if (!full) return false;
    const w = Math.max(1, Math.round(res.w * k)), h = Math.max(1, Math.round(res.h * k));
    full.viewport.set(0, 0, w, h); U.uRes.value.set(w, h);
    bright.uniforms.uK.value.set(w / res.w, h / res.h);
    last.uniforms.uK.value.copy(bright.uniforms.uK.value);
    return true;
  };
  return { world, U, back, table, last, res, dress, inkOn, get full() { return full; },
    // 这里只换离屏缓冲，等 render 的最后一道工序再改画布大小。
    size(w, h, pr) { const W = Math.round(w * pr), H = Math.round(h * pr); if (W === res.w && H === res.h) return false; res.w = W; res.h = H; css = { w, h }; free(); full = target(W, H, { depthBuffer: true, samples, resolveDepthBuffer: false, resolveStencilBuffer: false }); half = target(W / 2, H / 2, { depthBuffer: true }); fresh = true; mist = target(W / 3, H / 3); soft = [4, 8, 16].map((k) => target(W / k, H / k)); for (let i = 0, a = W / 2, b = H / 2; i < 5; i++, a /= 2, b /= 2) lv.push([target(a, b), target(a, b)]); U.uRes.value.set(W, H); [U.tR.value, U.tA.value, U.tB.value, U.tC.value] = [half, ...soft].map((t) => t.texture); scale(K, true); return true; }, scale,
    // mirror：这一帧要不要重画倒影；hide：不进倒影的东西
    render(cam, pitch, ty, { mirror = true, hide = [], fog = null, ink = null } = {}) { cam_ = cam;
      if (fresh) mirror = true;
      M.makeRotationX(pitch); world.matrix.copy(M); table.position.y = back.position.y = ty; const show = Math.max(0, Math.min(1, (pitch + 0.1) / 0.13)); U.uA.value = show; back.material.uniforms.uHide.value = 0; table.visible = show > 0.01; renderer.setClearColor(0x000000, 1);
      if (mirror && (table.material === rock || table.material === desk) && show > .01 && pitch > .005) {
        F.makeScale(1, -1, 1); F.elements[13] = 2 * ty; world.matrix.multiply(F);
        table.visible = false;
        const on = hide.map(o => o.visible);
        hide.forEach(o => (o.visible = false));
        // 透明底把黑色物件也留在反射遮罩里，暖光在石面上会被它们正确挡住。
        if (table.material === desk) {
          back.visible = false;
          renderer.setClearColor(0x000000, 0);
        }
        scene.updateMatrixWorld(true); renderer.setRenderTarget(half); renderer.render(scene, cam);
        if (table.material === desk) {
          back.visible = true;
          renderer.setClearColor(0x000000, 1);
        }
        hide.forEach((o, i) => (o.visible = on[i]));
        table.visible = true; world.matrix.copy(M);
        let from = half;
        for (const to of soft) { step(down, from, to); from = to; }
      }
      back.material.uniforms.uHide.value = show; const foggy = !!fog?.visible, inked = !!ink?.on, marks = inked && ink.ink.visible; if (foggy) fog.visible = false; if (marks) ink.ink.visible = false; scene.updateMatrixWorld(true); renderer.setRenderTarget(full); renderer.render(scene, cam);
      last.uniforms.uM.value = foggy ? 1 : 0; if (foggy) last.uniforms.m.value = alone(fog, mist); last.uniforms.uI.value = inked ? 1 : 0; if (marks) ink.ink.visible = true; if (inked) inkOn(cam, ink); // 吐出来的烟一层叠一层，单独画小一号再盖上来，它本来就是糊的，看不出差别。墨（shades.js）再盖在烟上面，烟浓的地方透一点
      step(bright, full, lv[0][0]); for (let i = 1; i < 5; i++) step(down, lv[i - 1][0], lv[i][0]); let prev = lv[4][0]; for (let i = 3; i >= 0; i--) { up.uniforms.t.value = lv[i][0].texture; up.uniforms.u.value = prev.texture; up.uniforms.px.value.set(1 / prev.width, 1 / prev.height); P.run(up, lv[i][1]); prev = lv[i][1]; }
      // 旋转屏幕后先在离屏缓冲完成新画面，最后再调画布，尽量缩短默认缓冲被清空的时间。
      if (fresh) { renderer.setSize(res.w, res.h, false); fresh = false; }
      last.uniforms.t.value = full.texture; last.uniforms.px.value.set(1 / res.w, 1 / res.h); last.uniforms.b.value = prev.texture; P.run(last, null);
    } };
}
