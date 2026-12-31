// 月尘地面：灰的细粉，一点反光都没有，太阳从左前方低低地打过来，影子又黑又硬。主题写 set.moon 才用它，别的主题还是那块黑石桌面。
//   起伏、小坑、砂粒的明暗开场算好两张图（大的 24 厘米一张，细的 6 厘米一张），平铺着用；没有倒影，比石头桌面还省。
import * as THREE from "three";
const LIGHT = "vec2(-.567, .823)", COT = 1.75; // 算砂粒明暗用的太阳：在哪边（跟主灯一致）、多低（1 / tan 30°）
const NOISE = `float h(vec2 p){ p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float pn(vec2 p, float w, float s){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.); vec2 a = mod(i, w) + s, c = mod(i + 1., w) + s; return mix(mix(h(a), h(vec2(c.x, a.y)), f.x), mix(h(vec2(a.x, c.y)), h(c), f.x), f.y) - .5; }
float pit(vec2 p, float w, float s, float odds, float lo, float hi){ vec2 i = floor(p); float z = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = i + vec2(x, y), k = mod(c, w) + s; if (h(k + 7.7) > odds) continue; float g = h(k + 3.1), r = mix(lo, hi, g * g * g), t = length(p - c - .3 - .4 * vec2(h(k), h(k + 1.3))) / r; if (t > 1.8) continue; z += r * ((t < 1. ? -.20 * (1. - t * t) : 0.) + .065 * exp(-pow((t - 1.03) / .22, 2.))); } return z; }
float stone(vec2 p, float w, float s, float odds, float lo, float hi){ vec2 i = floor(p); float z = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = i + vec2(x, y), k = mod(c, w) + s; if (h(k + 7.7) > odds) continue; float g = h(k + 3.1), r = mix(lo, hi, g * g * g); vec2 d = p - c - .3 - .4 * vec2(h(k), h(k + 1.3)); z = max(z, sqrt(max(r * r - dot(d, d), 0.)) * .85); } return z; }`;
// 高低（厘米）：a 大的起伏和坑，b 细砂
const TALL = { a: "float z = 0., w = 5., k = .95; for (int i = 0; i < 6; i++) { z += pn(v * w, w, float(i) * 17.3) * k; w *= 2.; k *= .47; } gl_FragColor = vec4(z + pit(v * 7., 7., 31., .5, .05, .26) * 3.43 + pit(v * 17., 17., 57., .45, .06, .26) * 1.41, 0., 0., 1.);",
  b: "float z = 0., w = 14., k = .085; for (int i = 0; i < 5; i++) { z += pn(v * w, w, float(i) * 13.7 + 3.) * k; w *= 2.; k *= .62; } gl_FragColor = vec4(z + stone(v * 26., 26., 11., .16, .05, .30) * .23 + stone(v * 70., 70., 23., .22, .1, .42) * .086 + pit(v * 9., 9., 71., .35, .06, .22) * .66, 0., 0., 1.);" };
const LIT = (cm) => `uniform sampler2D t; uniform float e; void main(){ vec2 l = ${LIGHT}; float cot = ${COT}, z = texture2D(t, v).r, cm = ${cm}.; vec2 d = vec2(texture2D(t, v + vec2(e, 0.)).r - texture2D(t, v - vec2(e, 0.)).r, texture2D(t, v + vec2(0., e)).r - texture2D(t, v - vec2(0., e)).r) / (2. * e * cm); float lit = max(0., 1. - dot(d, l) * cot) / sqrt(1. + dot(d, d)), up = 1.; for (int i = 1; i < 14; i++) { float s = float(i * i) * e * 1.1; up = min(up, 1. - smoothstep(0., .012 * cm / 6., texture2D(t, v + l * s).r - z - s * cm / cot)); } gl_FragColor = vec4(lit * up * .5, .5 + z * ${cm > 10 ? ".6" : "3."}, 0., 1.); }`;

export function moon(renderer, P, U, target) {
  const bake = (n, k, cm) => { const o = { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping }, tall = target(n, n, { ...o, format: THREE.RedFormat }), lit = target(n, n, { ...o, type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 }), a = P.mat(NOISE + "void main(){" + TALL[k] + "}", {}), b = P.mat(LIT(cm), { t: { value: tall.texture }, e: { value: 1 / n } }); P.run(a, tall); P.run(b, lit); tall.dispose(); a.dispose(); b.dispose(); return lit; };
  const big = bake(1024, "a", 24), fine = bake(1024, "b", 6); renderer.setRenderTarget(null);
  Object.assign(U, { tBig: { value: big.texture }, tFine: { value: fine.texture }, uCap: { value: new THREE.Vector4(0,0,0,0) } });
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: U, vertexShader: "varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `varying vec3 p; uniform sampler2D tBig, tFine; uniform float uA, uDim, uRodR, uRodK; uniform vec4 uFoot[3], uTurn[3], uFire, uEmber; uniform vec3 uKey, uTall, uCut, uDark, uPale, uAmb, uRod[2];
float box(vec2 q, vec4 f, vec4 t, float cut){ vec2 d = q - f.xy; if (cut < 0.) return length(d) - f.z; d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x); vec2 e = abs(d) - f.zw + t.z; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - t.z; } // cut 写负数就是圆的
// 太阳照过来的这条线穿过东西多长：一刀切的硬影子，只在边上留一线软
float block(vec2 q, vec3 l, vec4 f, vec4 t, float tall, float cut){ vec2 d = q - f.xy; float lo = max(t.w / l.y, 0.), hi = (t.w + tall) / l.y;
 if (cut < 0.) { float a = dot(l.xz, l.xz), b = dot(d, l.xz), k = b * b - a * (dot(d, d) - f.z * f.z); if (k <= 0.) return 0.; k = sqrt(k); lo = max(lo, (-b - k) / a); hi = min(hi, (k - b) / a); }
 else { d = vec2(d.x * t.x - d.y * t.y, d.x * t.y + d.y * t.x); vec2 r = vec2(l.x * t.x - l.z * t.y, l.x * t.y + l.z * t.x); r += step(abs(r), vec2(1e-4)) * 2e-4; vec2 a = (-f.zw - d) / r, b = (f.zw - d) / r, m = min(a, b), n = max(a, b); lo = max(lo, max(m.x, m.y)); hi = min(hi, min(n.x, n.y)); }
 float soft = .03 + .022 * max(lo, 0.); return smoothstep(-.4 * soft, soft, hi - lo); }
// 将指向光源的射线转到盖子坐标系。用盖子实际朝向投影，避免开盖时整块影子突然缩短。
uniform vec4 uCap;
float cover(vec2 q, vec3 l, vec4 f, vec4 t) {
  mat2 body = mat2(t.x, t.y, -t.y, t.x);
  float c = cos(uCap.w), s = sin(uCap.w);
  mat2 lid = mat2(c,-s,s,c);
  vec2 a = body*(q-f.xy), b = body*l.xz;
  vec3 p = vec3(lid*(vec2(a.x,-t.w)-uCap.xy),a.y);
  vec3 dir = vec3(lid*vec2(b.x,l.y),b.y);
  dir += 2.e-5*step(abs(dir),vec3(1.e-5));
  vec3 halfBox = vec3(f.z,uCap.z,f.w);
  vec3 nearT = (-halfBox-p)/dir, farT = (halfBox-p)/dir;
  vec3 low = min(nearT,farT), high = max(nearT,farT);
  float start = max(0.,max(max(low.x,low.y),low.z));
  float stop = min(min(high.x,high.y),high.z);
  float soft = .03 + .022 * start;
  return smoothstep(-.4 * soft,soft,stop-start);
}
void main(){
 vec2 q = p.xz; float far = length(q * vec2(.62, 1.)); if (far > 27.) discard; vec3 K = uKey - vec3(q.x, 0., q.y), l = normalize(K); vec2 to = normalize(K.xz); float sun = 1., edge = 1., berm = 0., blur = 2.6 * smoothstep(3., 20., far - q.y * .25);
 vec4 A = texture2D(tBig, q / 24. + .37, blur), A2 = texture2D(tBig, q.yx * vec2(-1., 1.) / 41. + .61, blur + 1.), B = texture2D(tFine, q / 6. + .11, blur); float lump = A.g * 2. - 1.; // A2：同一张放大了转过来再叠一层深浅，看不出是平铺的
 for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i]; if (f.z <= 0.) continue; float cut = i == 0 ? uCut.x : i == 1 ? uCut.y : uCut.z, tall = i == 0 ? uTall.x : i == 1 ? uTall.y : uTall.z, s = box(q, f, t, cut), on = exp(-t.w * 9.);
  sun *= 1. - block(q, l, f, t, tall, cut); float w = s + lump * .05; edge *= 1. - on * .8 * exp(-max(s, 0.) * 16.); if (w > -.1 && w < .8) { vec2 e = to * .04; float g = (box(q + e, f, t, cut) - box(q - e, f, t, cut)) / .08, x = (w - .16) / .11; berm += on * g * x * exp(-x * x) * (.75 + lump); } } // 脚边挤出来的一圈粉：朝太阳的一面亮，背着的一面暗
 if (uRodR * uRodK > 0.) { vec2 a = uRod[0].xz - l.xz / l.y * uRod[0].y, b = uRod[1].xz - l.xz / l.y * uRod[1].y, d = b - a; float k = clamp(dot(q - a, d) / max(dot(d, d), 1e-4), 0., 1.), y = max(mix(uRod[0].y, uRod[1].y, k), 0.), pen = .02 + .018 * y; sun *= 1. - smoothstep(pen, -pen, length(q - a - d * k) - uRodR) * uRodK; }
 if (uCap.w > 0.) sun *= 1.-cover(q,l,uFoot[1],uTurn[1]);
 float grain = 2. * A.r * (.30 + 1.4 * B.r) * clamp(1. + berm * .9, .12, 1.7); grain = mix(grain, 1., smoothstep(8., 24., far) * .6); vec3 dirt = mix(uDark, uPale, clamp(.5 + (A2.g - .5) * 1.3 + lump * .3 + (B.g - .5) * .5, 0., 1.));
 float dim = mix(uDim, 1., .32); vec3 c = dirt * (vec3(1., .985, .95) * grain * sun * mix(1., edge, .7) + uAmb * edge * (.6 + .4 * grain)) * dim;
 for (int i = 0; i < 2; i++) { vec4 f = i == 0 ? uFire : uEmber; if (f.w > 0.) { vec3 d = f.xyz - p; float r2 = dot(d, d); c += (i == 0 ? vec3(1., .46, .13) : vec3(1., .20, .04)) * f.w * dirt * (.5 + .5 * grain) * 1.1 * max(d.y, 0.) / (sqrt(r2) * (r2 + 2.)) * edge; } }
 gl_FragColor = vec4(c, uA * smoothstep(26., 11., far)); }` });
}
