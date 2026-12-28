// 贴图：图片在后台线程解码，灰图「四格拼一张」用显卡拆开，主线程不碰像素。
//   所有图都按「第一行在上」存进显卡（flipY = false），模型的坐标是反过来的，用 repeat(1, -1) 翻回来。
import * as THREE from "three";
const FILES = typeof __FILES__ === "undefined" ? {} : __FILES__; // 打包时填进来：名字 → 指纹。网址带指纹，换了图手机一定拿新的
export const url = (n) => n + (FILES[n] ? "?v=" + FILES[n] : ""), asset = (n) => url("assets/" + n + ".webp");
async function bitmap(n) {
  const r = await fetch(asset(n)); if (!r.ok) throw Error(n + " " + r.status); const b = await r.blob();
  try { return await createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); } catch { const im = new Image(), u = URL.createObjectURL(b); im.src = u; await im.decode(); URL.revokeObjectURL(u); return im; }
}
const upright = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); return t; };
export async function color(n, { mips = true, srgb = true, aniso = 4 } = {}) {
  const im = await bitmap(n), t = new THREE.Texture(im); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = mips; if (!mips) t.minFilter = THREE.LinearFilter; t.anisotropy = aniso; t.aspect = im.height / im.width; t.needsUpdate = true;
  t.onUpdate = () => { im.close?.(); t.onUpdate = null; }; return upright(t); // 传上去就放掉，省内存
}
export function fromCanvas(c, { srgb = true, up = true } = {}) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (up) { t.flipY = false; upright(t); } return t; }

// 灰图拆格。relief：横斜率、纵斜率、粗糙度、第四格 → 法线图 + 材质图；planes：四格原样变成 RGBA；mask：一张金属遮罩 → 高低、粗糙、金属
export function unpacker(renderer, P) {
  const common = "uniform sampler2D t; uniform vec2 px; float q(vec2 o){ vec2 p = vec2(v.x, V) * .5; p = clamp(p, px * .5, .5 - px * .5); return texture2D(t, p + o * .5).r; }\n", H = (f) => common.replace("V)", f ? "1. - v.y)" : "v.y)");
  const mats = {
    normal: P.mat(H(true) + "float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(vec2(-d(q(vec2(0.))), d(q(vec2(1., 0.)))) * .5 + .5, 1., 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    orm: P.mat(H(true) + "void main(){ gl_FragColor = vec4(q(vec2(1.)), q(vec2(0., 1.)), 1., 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    planes: P.mat(H(false) + "void main(){ gl_FragColor = vec4(q(vec2(0.)), q(vec2(1., 0.)), q(vec2(0., 1.)), q(vec2(1.))); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    slopes: P.mat(H(false) + "float d(float a){ a = a * 2. - 1.; return sign(a) * pow(abs(a), 1. / .6) * 1.5; } void main(){ gl_FragColor = vec4(d(q(vec2(0.))), d(q(vec2(1., 0.))), q(vec2(0., 1.)), q(vec2(1.))); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    mask: P.mat("uniform sampler2D t; uniform vec2 px; void main(){ float m = texture2D(t, vec2(v.x, v.y)).r; gl_FragColor = vec4(m, mix(.80, .24, m), m, 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
    merge: P.mat("uniform sampler2D t, u; uniform vec2 px; void main(){ vec3 a = texture2D(t, v).rgb, b = texture2D(u, v).rgb; gl_FragColor = vec4(a.g, a.b, b.r, b.g); }", { t: { value: null }, u: { value: null }, px: { value: new THREE.Vector2() } }),
    cigmask: P.mat("uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb; gl_FragColor = vec4(c.b / .733, c.g, c.b / .733, 1.); }", { t: { value: null }, px: { value: new THREE.Vector2() } }),
  };
  const out = (w, h, half, mips = true) => { const r = new THREE.WebGLRenderTarget(w, h, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat, depthBuffer: false, generateMipmaps: mips, minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 }); return r; };
  const pass = (k, src, rt, more) => { const m = mats[k]; m.uniforms.t.value = src; const im = src.image; m.uniforms.px.value.set(1 / im.width, 1 / im.height); if (more) m.uniforms.u.value = more; P.run(m, rt); renderer.setRenderTarget(null); return rt.texture; };
  const raw = async (n) => { const im = await bitmap(n), t = new THREE.Texture(im); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return { t, w: im.width, h: im.height, done: () => { t.dispose(); im.close?.(); } }; };
  return {
    raw, out, pass,
    async relief(n) { const s = await raw(n), N = pass("normal", s.t, out(s.w / 2, s.h / 2, true)), O = pass("orm", s.t, out(s.w / 2, s.h / 2, false)); s.done(); return [N, O]; },
    async planes(n) { const s = await raw(n), T = pass("planes", s.t, out(s.w / 2, s.h / 2, false)); s.done(); return T; },
    async slopes(n) { const s = await raw(n), T = pass("slopes", s.t, out(s.w / 2, s.h / 2, true, false)); s.done(); return T; },
    async mask(n) { const s = await raw(n), T = pass("mask", s.t, out(s.w, s.h, false)); s.done(); return upright(T); },
    merge(a, b) { const A = fromCanvas(a, { srgb: false }), B = fromCanvas(b, { srgb: false }), T = pass("merge", A, out(a.width, a.height, false), B); A.dispose(); B.dispose(); return T; },
    cigmask(c) { const A = fromCanvas(c, { srgb: false }), T = pass("cigmask", A, out(c.width, c.height, false)); A.dispose(); return upright(T); },
  };
}
