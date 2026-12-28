// 摄影棚：环境光、虚化的冰洞、黑石桌面、倒影、影子、光晕、调色。画面先画在 HDR 里，最后一步才变成屏幕上的颜色。
//   省的都是看不见的：先画实物、再画桌子和背景（被挡住的地方不重复上色），石头纹理开场算好一张，倒影用缩小的图层来糊。
import * as THREE from "three";
import { color } from "./tex.js";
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

export async function light(renderer, P, U, name = "env") { // env.webp 存的是压过的亮度，解回来再给材质用
  const s = await U.raw(name), rt = target(s.w, s.h), m = P.mat("uniform sampler2D t; void main(){ vec3 c = pow(texture2D(t, vec2(v.x, 1. - v.y)).rgb, vec3(2.2)); gl_FragColor = vec4(c / (1. - c * .985), 1.); }", { t: { value: s.t } });
  P.run(m, rt); rt.texture.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer), out = pm.fromEquirectangular(rt.texture); pm.dispose(); rt.dispose(); m.dispose(); s.done(); renderer.setRenderTarget(null); return out;
}

export const KEY = new THREE.Vector3(-6.2, 8.2, 9); // 主灯
export async function buildSet(renderer, scene, P, stone) {
  const cave = await color("cave", { mips: false }), world = new THREE.Group(); world.matrixAutoUpdate = false; scene.add(world);
  // 背景：冰洞，左上角一道很淡的光束跟主灯同一个方向
  const back = new THREE.Mesh(new THREE.PlaneGeometry(150, 120), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { t: { value: cave }, uDim: { value: 1 }, uBeam: { value: new THREE.Vector3() } }, vertexShader: "varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "varying vec2 p; uniform sampler2D t; uniform float uDim; uniform vec3 uBeam; void main(){ float y = abs(p.y) + .2, x = p.x / 34. + .5; float low = smoothstep(.5, -.9, p.y); vec3 c = vec3(0.); if (low < .002) c = 7. * texture2D(t, vec2(1. - abs(mod(x, 2.) - 1.), .998 - min(y / 25.4, .995))).rgb; else for (int i = 0; i < 5; i++) { float k = (float(i) - 2.) * 1.5, yy = max(y + k * low * (.28 + y * .13), .05), xx = x + (mod(float(i), 2.) - .5) * low * .012 * k; c += 1.4 * texture2D(t, vec2(1. - abs(mod(xx, 2.) - 1.), .998 - min(yy / 25.4, .995))).rgb; } c *= mix(1., .40 * exp(-y * .16), low) / 7.; /* 地平线以下是地面映出来的：暗、竖着糊开，往下没进黑里 */ c *= mix(1.22, .46, smoothstep(2., 30., y)) * mix(.42, 1., smoothstep(1.25, .25, abs(x - .5) * 1.6)); vec2 d = normalize(vec2(.62, -.78)), o = p - vec2(-17., 30.); float al = dot(o, d), ac = dot(o, vec2(-d.y, d.x)); float beam = exp(-ac * ac / (3. + al * al * .035)) * smoothstep(0., 9., al) * smoothstep(46., 10., al); gl_FragColor = vec4((c * .60 + uBeam * beam * .75) * uDim, 1.); }" })); back.position.z = -30; back.renderOrder = -3; world.add(back);
  const four = () => Array.from({ length: 3 }, () => new THREE.Vector4(0, 0, 0, 0)), U = { tR: { value: null }, tA: { value: null }, tB: { value: null }, tC: { value: null }, tS: { value: stone.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uA: { value: 1 }, uDim: { value: 1 }, uFoot: { value: four() }, uTurn: { value: four() }, uTall: { value: new THREE.Vector3() }, uKey: { value: KEY.clone() }, uAmb: { value: new THREE.Vector3() }, uDark: { value: new THREE.Vector3() }, uPale: { value: new THREE.Vector3() }, uVein: { value: new THREE.Vector3() }, uFire: { value: new THREE.Vector4(0, 0, 0, 0) }, uEmber: { value: new THREE.Vector4(0, 0, 0, 0) } };
  const table = new THREE.Mesh(new THREE.PlaneGeometry(130, 110).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: U, vertexShader: "varying vec3 p; varying vec3 w; varying vec3 n; void main(){ p = position; n = normalMatrix * vec3(0., 1., 0.); vec4 m = modelViewMatrix * vec4(position, 1.); w = m.xyz; gl_Position = projectionMatrix * m; }",
    fragmentShader: `varying vec3 p; varying vec3 w; varying vec3 n; uniform sampler2D tR, tA, tB, tC, tS; uniform vec2 uRes; uniform float uA, uDim; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uAmb, uDark, uPale, uVein;
vec3 four(sampler2D t, vec2 uv, vec2 o){ return min((texture2D(t, uv + o).rgb + texture2D(t, uv - o).rgb + texture2D(t, uv + vec2(o.x, -o.y)).rgb + texture2D(t, uv - vec2(o.x, -o.y)).rgb) * .25, 2.2); }
vec3 blurred(vec2 uv, float px){ float l = clamp(log2(max(px, 1.) / 2.), 0., 3.); vec2 e = 1. / uRes; if (l < 1.) return mix(four(tR, uv, e * 1.5), four(tA, uv, e * vec2(3., 4.)), l); if (l < 2.) return mix(four(tA, uv, e * vec2(3., 4.)), four(tB, uv, e * vec2(6., 8.)), l - 1.); return mix(four(tB, uv, e * vec2(6., 8.)), four(tC, uv, e * vec2(12., 16.)), l - 2.); }
float box(vec2 q, vec4 f, vec4 t){ vec2 d = q - f.xy; d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x); vec2 e = abs(d) - f.zw + t.z; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - t.z; }
void main(){
 vec2 q = p.xz; float ao = 1., near = 40., sun = 1.; vec2 away = normalize(q - uKey.xz); float slope = length(q - uKey.xz) / uKey.y;
 for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i]; if (f.z <= 0.) continue; float s = max(box(q, f, t), 0.), h = t.w; near = min(near, s + h); ao *= 1. - .92 * exp(-s * mix(3.2, .5, clamp(h * .3, 0., 1.)) - h * .5) - .35 * exp(-s * .55 - h * .3);
  float tall = (i == 0 ? uTall.x : i == 1 ? uTall.y : uTall.z), shade = 0.; for (int k = 0; k < 6; k++) { float y = h + tall * (float(k) + .5) / 6., pen = .10 + y * .16; shade = max(shade, smoothstep(pen, -pen * .6, box(q - away * y * slope, f, t))); } sun *= 1. - shade * .93; }
 ao = clamp(ao, 0., 1.); vec3 V = normalize(-w), N = normalize(n); float nv = clamp(abs(dot(N, V)), 0., 1.);
 vec3 s = texture2D(tS, q / 40. + .5).rgb; float grain = s.r, vein = s.g, rough = .35 + grain * .9 + vein * .8, F = .055 + .945 * pow(1. - nv, 5.);
 vec3 R = blurred(gl_FragCoord.xy / uRes, (.0012 + .0036 * min(near, 6.)) * rough * uRes.y * 1.9);
 vec3 stone = mix(uDark, uPale, grain * .75) + vein * uVein + (s.b - .5) * .006;
 vec3 L = uKey - vec3(q.x, 0., q.y); float d2 = dot(L, L), pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2) * (L.y / sqrt(d2)) * pool * sun;
 vec3 c = stone * (lit * 1.05 + uAmb * ao) * uDim; c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);
 for (int i = 0; i < 2; i++) { vec4 l = i == 0 ? uFire : uEmber; if (l.w > 0.) { vec3 d = l.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * l.w * (stone * 3.2 + .0025) * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * ao; } }
 float far = length(q * vec2(.62, 1.)); gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }` })); table.renderOrder = -2; world.add(table);

  /* 成片 */
  const gl = renderer.getContext(), can = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES) || [], samples = Math.min(4, can.length ? Math.max(...can) : 0); // 抗锯齿按机器支持的来
  let full, half, soft = [], lv = [], res = { w: 0, h: 0 }; const v2 = () => ({ value: new THREE.Vector2() }), nil = () => ({ value: null });
  const bright = P.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = vec3(0.); float n = 0.; for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 c = min(texture2D(t, v + (vec2(x, y) * 2. - 1.) * px).rgb, 24.); float l = max(c.r, max(c.g, c.b)), k = 1. / (1. + l * .4); s += c * (smoothstep(.85, 2.2, l) + .012) * k; n += k; } gl_FragColor = vec4(s / n, 1.); }", { t: nil(), px: v2() });
  const down = P.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 s = texture2D(t, v).rgb * 4.; s += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb; gl_FragColor = vec4(s / 8., 1.); }", { t: nil(), px: v2() });
  const up = P.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 s = 2. * (texture2D(u, v + px).rgb + texture2D(u, v - px).rgb + texture2D(u, v + vec2(px.x, -px.y)).rgb + texture2D(u, v - vec2(px.x, -px.y)).rgb) + texture2D(u, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(px.x, 0.) * 2.).rgb + texture2D(u, v + vec2(0., px.y) * 2.).rgb + texture2D(u, v - vec2(0., px.y) * 2.).rgb; gl_FragColor = vec4(texture2D(t, v).rgb + s / 12., 1.); }", { t: nil(), u: nil(), px: v2() });
  const last = P.mat(HASH + `uniform sampler2D t, b; uniform float uT;
vec3 neutral(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)), s = .8 - .04; if (p < s) return c; float d = 1. - s, n = 1. - d * d / (p + d - s); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
void main(){ vec3 c = texture2D(t, v).rgb + texture2D(b, v).rgb * .16; vec2 e = v - .5; c *= 1. - .58 * smoothstep(.25, .95, length(e * vec2(.9, 1.05)) * 1.25); c = neutral(max(c * 1.16, 0.));
 c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c = mix(c, c * c * (3. - 2. * c), .16); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.06); c += (h(v * 911. + fract(uT)) - .5) * .012; gl_FragColor = vec4(c, 1.); }`, { t: nil(), b: nil(), uT: { value: 0 } });
  const free = () => { full?.dispose(); half?.dispose(); [...soft, ...lv.flat()].forEach((t) => t.dispose()); soft = []; lv = []; }, M = new THREE.Matrix4(), F = new THREE.Matrix4();
  const step = (m, from, to) => { m.uniforms.t.value = from.texture; m.uniforms.px.value.set(1 / from.width, 1 / from.height); P.run(m, to); };
  // 换主题：背景图、光束、桌面石头的颜色
  const dress = ({ beam = [0.075, 0.115, 0.15], amb = [0.2, 0.3, 0.4], stone = [0.01, 0.0125, 0.017, 0.036, 0.046, 0.06, 0.03, 0.046, 0.062] }, sky) => { back.material.uniforms.uBeam.value.fromArray(beam); U.uAmb.value.fromArray(amb); U.uDark.value.fromArray(stone); U.uPale.value.fromArray(stone, 3); U.uVein.value.fromArray(stone, 6); if (sky) { back.material.uniforms.t.value.dispose(); back.material.uniforms.t.value = sky; } };
  return { world, U, back, table, last, res, dress, get full() { return full; },
    size(w, h, pr) { const W = Math.round(w * pr), H = Math.round(h * pr); if (W === res.w && H === res.h) return; renderer.setPixelRatio(1); renderer.setSize(W, H, false); res.w = W; res.h = H; free(); full = target(W, H, { depthBuffer: true, samples }); half = target(W / 2, H / 2, { depthBuffer: true }); soft = [4, 8, 16].map((k) => target(W / k, H / k)); for (let i = 0, a = W / 2, b = H / 2; i < 5; i++, a /= 2, b /= 2) lv.push([target(a, b), target(a, b)]); U.uRes.value.set(W, H); [U.tR.value, U.tA.value, U.tB.value, U.tC.value] = [half, ...soft].map((t) => t.texture); },
    // mirror：这一帧要不要重画倒影；hide：不进倒影的东西
    render(cam, pitch, ty, { mirror = true, hide = [] } = {}) {
      M.makeRotationX(pitch); world.matrix.copy(M); table.position.y = back.position.y = ty; const show = Math.max(0, Math.min(1, (pitch + 0.1) / 0.13)); U.uA.value = show; table.visible = show > 0.01; renderer.setClearColor(0x000000, 1);
      if (mirror && show > 0.01 && pitch > 0.005) { F.makeScale(1, -1, 1); F.elements[13] = 2 * ty; world.matrix.multiply(F); table.visible = false; const on = hide.map((o) => o.visible); hide.forEach((o) => (o.visible = false)); scene.updateMatrixWorld(true); renderer.setRenderTarget(half); renderer.render(scene, cam); hide.forEach((o, i) => (o.visible = on[i])); table.visible = true; world.matrix.copy(M); let from = half; for (const to of soft) { step(down, from, to); from = to; } }
      scene.updateMatrixWorld(true); renderer.setRenderTarget(full); renderer.render(scene, cam);
      step(bright, full, lv[0][0]); for (let i = 1; i < 5; i++) step(down, lv[i - 1][0], lv[i][0]); let prev = lv[4][0]; for (let i = 3; i >= 0; i--) { up.uniforms.t.value = lv[i][0].texture; up.uniforms.u.value = prev.texture; up.uniforms.px.value.set(1 / prev.width, 1 / prev.height); P.run(up, lv[i][1]); prev = lv[i][1]; }
      last.uniforms.t.value = full.texture; last.uniforms.b.value = prev.texture; P.run(last, null);
    } };
}
