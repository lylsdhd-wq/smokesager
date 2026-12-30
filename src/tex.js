// 贴图：图片在后台线程解码，灰图「四格拼一张」用显卡拆开，主线程不碰像素。
//   所有图都按「第一行在上」存进显卡（flipY = false），模型的坐标是反过来的，用 repeat(1, -1) 翻回来。
import * as THREE from "three";
import { asset, decoded } from "./store.js";
import { webp } from "./webp.js";
const bitmap = (n) => decoded(asset(n), (data) => webp(data, true));
export async function heights(n) { const im = await bitmap(n), c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close?.(); const { data, width: w, height: h } = g.getImageData(0, 0, c.width, c.height), v = new Uint8Array(w * h); for (let i = 0; i < v.length; i++) v[i] = data[i * 4]; return { w, h, v }; } // 高低图：只读一次，拿去顶网格
const upright = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); return t; };
export async function color(n, { mips = true, srgb = true, aniso = 4 } = {}) {
  const im = await bitmap(n), t = new THREE.Texture(im); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = mips; if (!mips) t.minFilter = THREE.LinearFilter; t.anisotropy = aniso; t.aspect = im.height / im.width; t.needsUpdate = true;
  t.onUpdate = () => { im.close?.(); t.onUpdate = null; }; return upright(t); // 传上去就放掉，省内存
}
export function fromCanvas(c, { srgb = true, up = true, aniso = 4 } = {}) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (up) { t.flipY = false; upright(t); } return t; }

export const free = (t) => { if (!t) return; t.image?.close?.(); t.userData.rt?.dispose(); t.dispose(); };
// 并行准备贴图时只要有一项出错，其余已分配的显存也要归还。
export function discard(item) {
  if (!item) return;
  if (item.isTexture) free(item);
  else if (item.isWebGLRenderTarget) item.dispose();
  else if (item.drop) item.drop();
  else if (Array.isArray(item)) item.forEach(discard);
  else if (Object.getPrototypeOf(item) === Object.prototype) {
    for (const t of Object.values(item)) if (t?.isTexture || t?.isWebGLRenderTarget) discard(t);
  }
}
export async function gather(list) {
  const results = await Promise.allSettled(list), failed = results.find((r) => r.status === "rejected");
  if (failed) { results.forEach((r) => discard(r.value)); throw failed.reason; }
  return results.map((r) => r.value);
}
// 灰图拆格。relief：横斜率、纵斜率、粗糙度、第四格 → 法线图 + 材质图；planes：四格原样变成 RGBA；mask：一张金属遮罩 → 高低、粗糙、金属
export function unpacker(renderer, P) {
  const common = "uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }\n", H = (f) => common.replace("V)", f ? "1. - v.y)" : "v.y)");
  const mats = {
    normal: P.mat(H(true) + "float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    orm: P.mat(H(true) + "void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    planes: P.mat(H(false) + "void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    // 塑封的斜率：图小、又只有 256 级，直接用的话反光的边是一格一格的台阶，所以拆的时候先揉匀
    slopes: P.mat(H(false) + "float d(vec2 c, vec2 o){ float a = texture2D(t, clamp(v * .5 + o * px, px * .5, .5 - px * .5) + c * .5).r * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ vec2 g = vec2(0.); float n = 0.; for (int y = -3; y <= 3; y++) for (int x = -3; x <= 3; x++) { vec2 o = vec2(float(x), float(y)); float w = exp(-dot(o, o) / 4.5); g += vec2(d(vec2(0.), o), d(vec2(1., 0.), o)) * w; n += w; } gl_FragColor = vec4(g / n, q(vec2(0., 1.)), q(vec2(1.))); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    mask: P.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    merge: P.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }", { t: { value: null }, u: { value: null }, px: { value: new THREE.Vector2() } }),
    // wear：刻槽有多凹、棱有多凸、离珐琅边多近；fall：珐琅往哪边鼓下去。外壳每个像素都要用，开场算一次
    wear: P.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } float k(vec2 e){ return texture2D(t, v + vec2(e.x, 0.)).x - texture2D(t, v - vec2(e.x, 0.)).x + texture2D(t, v + vec2(0., e.y)).y - texture2D(t, v - vec2(0., e.y)).y; } void main(){ float a = k(px * 1.2) * 2.2, b = k(px * 4.8) * 1.3; vec2 w = px * 6.; gl_FragColor = vec4(clamp(max(-a, -b), 0., 1.), clamp(a, 0., 1.), g(vec2(0.)) * (1. - .25 * (g(vec2(w.x, 0.)) + g(vec2(-w.x, 0.)) + g(vec2(0., w.y)) + g(vec2(0., -w.y)))), 1.); }", { t: { value: null }, u: { value: null }, px: { value: new THREE.Vector2() } }),
    fall: P.mat("uniform sampler2D t, u; uniform vec2 px; float g(vec2 o){ return texture2D(u, v + o).r; } void main(){ vec2 w = px * 6.; gl_FragColor = vec4(vec2(g(vec2(w.x, 0.)) - g(vec2(-w.x, 0.)), g(vec2(0., w.y)) - g(vec2(0., -w.y))) * .5 + .5, 0., 1.); }", { t: { value: null }, u: { value: null }, px: { value: new THREE.Vector2() } }),
    cigmask: P.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
  };
  const out = (w, h, half, mips = true) => { const r = new THREE.WebGLRenderTarget(w, h, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 }); return r; };
  const pass = (k, src, rt, more) => { const m = mats[k]; m.uniforms.t.value = src; const im = src.image; m.uniforms.px.value.set(1 / im.width, 1 / im.height); if (more) m.uniforms.u.value = more; P.run(m, rt); m.uniforms.t.value = null; if (more) m.uniforms.u.value = null; renderer.setRenderTarget(null); rt.texture.userData.rt = rt; return rt.texture; };
  const raw = async (n) => { const im = await bitmap(n), t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return { t, w: im.width, h: im.height, done: () => { t.dispose(); im.close?.(); } }; };
  return {
    raw, out, pass,
    async relief(n) { const s = await raw(n), N = pass("normal", s.t, out(s.w / 2, s.h / 2, true)), O = pass("orm", s.t, out(s.w / 2, s.h / 2, false)); s.done(); return [N, O]; },
    async planes(n) { const s = await raw(n), T = pass("planes", s.t, out(s.w / 2, s.h / 2, false)); s.done(); return T; },
    async slopes(n) { const s = await raw(n), T = pass("slopes", s.t, out(s.w / 2, s.h / 2, true, false)); s.done(); return T; },
    async mask(n) { const s = await raw(n), T = pass("mask", s.t, out(s.w, s.h, false)); s.done(); return upright(T); },
    wear(n, o) { const s = (k, d) => pass(k, n, out(n.image.width / d, n.image.height / d, false), o); return [s("wear", 1), s("fall", 2)]; },
    merge(a, b) { const A = fromCanvas(a, { srgb: false }), B = fromCanvas(b, { srgb: false }), T = pass("merge", A, out(a.width, a.height, false), B); A.dispose(); B.dispose(); return T; },
    cigmask(c) { const A = fromCanvas(c, { srgb: false }), T = pass("cigmask", A, out(c.width, c.height, false)); A.dispose(); return upright(T); },
  };
}
