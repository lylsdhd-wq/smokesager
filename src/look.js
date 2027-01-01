// Materials: one shader paints print, hot-stamped foil, embossing and laminate in a single pass.
import * as THREE from "three";
import { GRIT, SAND, grit, calm } from "./metal.js";

export const FILMS = [["matte", "哑光"], ["gloss", "亮膜"], ["pearl", "珠光"], ["rainbow", "极光"], ["star", "星尘"]];

export const gild = { value: 0 }; // 有颜色的烫印（金面具）撒多少沙沙的颗粒，主题里写 th.gild；纯银的字一直有
export function printMaterial() {
  const u = { uPlate: { value: null }, uFilm: { value: 1 }, uAmt: { value: 0.6 }, uTrim: { value: 0 } }; // uTrim：棱上的像素连颜色也只取盒子里面的，不把隔壁那面的画带过来
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.5, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, vertexColors: true });
  m.userData.u = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uCalm: calm, uGrit: grit, uGild: gild });
    const inside = (c) => c.replace("varying vec3 vNormal", "centroid varying vec3 vNormal"); // 棱上的像素只取盒子里面的法线，不往外多算
    s.vertexShader = s.vertexShader.replace("#include <normal_pars_vertex>", inside(THREE.ShaderChunk.normal_pars_vertex)).replace("#include <common>", "#include <common>\nattribute vec3 aT; attribute float aE; centroid varying vec3 vT; centroid varying float vE; centroid varying vec2 vTrim;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n vT = normalMatrix * aT; vE = aE; vTrim = (mapTransform * vec3(uv, 1.)).xy;");
    s.fragmentShader = s.fragmentShader.replace("#include <normal_pars_fragment>", inside(THREE.ShaderChunk.normal_pars_fragment)).replace("#include <common>", `#include <common>
${GRIT}
centroid varying vec3 vT; centroid varying float vE; centroid varying vec2 vTrim; uniform float uTrim; uniform sampler2D uPlate; /* 红：烫银，绿：镭射，蓝：压凸的字，透明：警示文占的地方 */ uniform float uFilm, uAmt, uGild;
vec3 rainbow(float t){ return .5 + .5 * cos(6.28318 * (t + vec3(0., .33, .67))); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
vec3 plate(vec2 uv){ return vec3(0., texture2D(uPlate, uv).rg); }
float lift(vec2 uv){ vec4 f = texture2D(uPlate, uv); return f.b + .22 * clamp(f.r + f.g, 0., 1.); }
vec4 laminate(vec2 q, float a, float b){ // colour, strength
  if (uFilm < 1.5) return vec4(0.);
  if (uFilm < 2.5) return vec4(mix(vec3(1.), rainbow(a * 1.6 + b + q.y * .05), .4), .3);
  if (uFilm < 3.5) return vec4(rainbow(a * 2.6 + b * 1.4 + q.x * .07 + q.y * .05), .5 + .5 * smoothstep(-.4, .6, sin((q.x * .5 + q.y) * .9 + a * 9.)));
  vec3 col = rainbow(a * 1.8 + b + q.y * .08) * .22; float s = .5;
  for (int k = 0; k < 2; k++) { float z = k == 0 ? 2.6 : 7.; vec2 g = q * z, c = floor(g), r = h22(c + float(k) * 19.); vec2 f = fract(g) - .2 - .6 * r; float rad = k == 0 ? .1 + .13 * r.y : .16; float tw = pow(.5 + .5 * cos((a * cos(r.x * 6.28) + b * sin(r.y * 6.28)) * 16. + r.x * 40.), 4.); col += (1. - smoothstep(rad * .7, rad, length(f))) * tw * mix(rainbow(r.x + a * 2.), vec3(1.), .3) * 2.; }
  return vec4(col, 1.);
}`)
      .replace("#include <map_fragment>", `${THREE.ShaderChunk.map_fragment.replace("texture2D( map, vMapUv )", "uTrim > .5 ? textureGrad(map, vTrim, clamp(dFdx(vMapUv), -.004, .004), clamp(dFdy(vMapUv), -.004, .004)) : texture2D( map, vMapUv )")}
 vec3 fk = plate(vMapUv); float inkL = dot(sampledDiffuseColor.rgb, vec3(.3, .59, .11)); float metalK = clamp(fk.r + fk.g, 0., 1.);
 vec3 goldC = mix(vec3(.42, .23, .05), vec3(1., .76, .32), smoothstep(.0, .55, inkL)), silvC = mix(vec3(.36, .41, .50), vec3(.97, .98, 1.), smoothstep(.04, .5, inkL)); float paleK = 1.; { float hi = max(sampledDiffuseColor.r, max(sampledDiffuseColor.g, sampledDiffuseColor.b)), sat = (hi - min(sampledDiffuseColor.r, min(sampledDiffuseColor.g, sampledDiffuseColor.b))) / max(hi, .001); silvC = mix(silvC, sampledDiffuseColor.rgb * 1.55 + .035, smoothstep(.12, .5, sat) * .85); paleK = metalK * (1. - smoothstep(.12, .42, sat)) * smoothstep(.42, .78, inkL); /* 只有纯银的箔；画里的王冠颜色深，不撒 */ paleK = max(paleK, uGild * metalK * smoothstep(.05, .30, inkL)); }
 diffuseColor.rgb = mix(diffuseColor.rgb, goldC, fk.r); diffuseColor.rgb = mix(diffuseColor.rgb, silvC, fk.g); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.25 + .03, fk.b);
 vec4 pk = texture2D(uPlate, vMapUv); float up = pk.b;`)
      .replace("#include <roughnessmap_fragment>", `float roughnessFactor = uFilm < .5 ? .62 : .46; roughnessFactor = mix(roughnessFactor, .2, metalK); roughnessFactor = mix(roughnessFactor, .28, fk.b * .8);`)
      .replace("#include <metalnessmap_fragment>", `float metalnessFactor = clamp(metalK * .6 + fk.b * .42, 0., 1.);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
 { vec2 dx = dFdx(vMapUv), dy = dFdy(vMapUv); float h0 = lift(vMapUv); vec2 dh = vec2(lift(vMapUv + dx) - h0, lift(vMapUv + dy) - h0) * .016;
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - g); }${SAND("vMapUv * vec2(15.6, 11.1)", "paleK")}`)
      .replace("#include <clearcoat_normal_fragment_maps>", "clearcoatNormal = mix(clearcoatNormal, normal, step(.001, up)); clearcoatNormal = normalize(clearcoatNormal);")
      .replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
 material.clearcoat = max(uFilm < .5 ? 0. : uFilm < 1.5 ? 1. : .55, up); material.clearcoatRoughness = mix(uFilm < 1.5 ? .05 : .12, .04, up); material.clearcoat *= 1. - .8 * paleK; /* 烫银压在膜外面，沙沙的，不罩亮膜 */
 { float bend = clamp(vE, 0., 1.); material.clearcoat *= 1. - .45 * bend; material.clearcoatRoughness = mix(material.clearcoatRoughness, .36, bend); /* 折痕上的膜散一点 */
   vec3 nx = dFdx(normal), ny = dFdy(normal); float vary = min(.5 * (dot(nx, nx) + dot(ny, ny)), .18); /* 一个像素里法线转了多少，就糊多少，反光不会碎成一节一节 */
   float a = material.clearcoatRoughness * material.clearcoatRoughness; material.clearcoatRoughness = min(1., pow(a * a + vary + (1. - uCalm) * .016, .25)); material.clearcoat *= mix(.45, 1., uCalm); a = material.roughness * material.roughness; material.roughness = min(1., pow(a * a + vary, .25)); }`)
      .replace("#include <opaque_fragment>", `
 { vec3 V = normalize(vViewPosition), T = normalize(vT), B = normalize(cross(normal, T)); vec3 Hv = normalize(V + normalize(vec3(-.35, .55, .8)));
   float a = dot(Hv, T), b = dot(Hv, B), lit = pow(max(dot(normal, Hv), 0.), 3.); vec2 q = vMapUv * vec2(15.6, 11.1);
   vec4 lam = laminate(q, a, b); lam.a *= 1. - .72 * pk.a; float plain = 1. - clamp(metalK + fk.b, 0., 1.);
   outgoingLight += lam.rgb * lam.a * uAmt * (.1 + .9 * lit) * (.42 * plain + .3 * metalK) * (.45 + .55 * smoothstep(.0, .35, inkL));
   vec2 s = h22(floor(q * 74.)); float gl = pow(.5 + .5 * cos((a * cos(s.x * 6.28) + b * sin(s.x * 6.28)) * 34. + s.y * 44.), 22.);
   outgoingLight += mix(rainbow(a * 2.4 + b * 1.2 + q.x * .12 + q.y * .1), vec3(.42, .72, 1.08), .74) * fk.b * (.07 + .27 * lit) + gl * (fk.b * .42 + (metalK - paleK) * .1) * (.25 + lit); }
outgoingLight = min(outgoingLight, vec3(1.9));
#include <opaque_fragment>`);
  };
  return m;
}

// slopes：film-d 拆出来的四格（横斜率、纵斜率、叠了几层、叠边亮线）
export const glare = { value: 1 }; // 塑封反光多强。黑盒子上反光特别显眼，主题可以调小（th.glare）
export function filmMaterials(slopes) {
  return () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uCalm: calm, uGlare: glare, uS: { value: slopes }, uCr: { value: 0 }, uFade: { value: 1 } },
    vertexShader: `attribute vec3 aT; varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform float uCr;
vec3 n3(vec3 p){ return vec3(sin(p.y * 2.3 + p.z * 1.7) + sin(p.x * 4.1 - p.y * 3.3), sin(p.z * 2.9 + p.x * 1.9) + sin(p.y * 5.1 + p.x * 2.7), sin(p.x * 2.1 + p.y * 2.6) + sin(p.z * 4.4 - p.x * 3.7)); }
void main(){ vUv = uv; vec3 p = position; p += n3(p) * .17 * uCr; p.xz *= 1. - .28 * uCr; p.y += (sin(p.x * 3.1) + sin(p.z * 4.7 + p.x)) * .22 * uCr; vec3 nn = normalize(normal + n3(p * 1.6) * .34 * uCr); vec4 mv = modelViewMatrix * vec4(p, 1.); vN = normalMatrix * nn; vT = normalMatrix * aT; vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vUv; centroid varying vec3 vN, vT; varying vec3 vP; uniform sampler2D uS; uniform float uCr, uFade, uCalm, uGlare; float aa = 0.; // 一个像素里反光方向转了多少：转得多的地方（棱上）灯管自己糊开，不碎成一节一节
float band(float x, float c, float w, float soft){ soft += aa; return smoothstep(w + soft, w - soft, abs(x - c)) * min(1., (w + .02) / (w + .02 + aa * .5)); }
float lamps(vec3 R){ float az = atan(R.x, R.z), el = asin(clamp(R.y, -1., 1.)), s = az + el * .55; float up = smoothstep(-.75, .15, el) * smoothstep(1.35, .8, el);
 float v = band(s, -1.13, .062, .012) + band(s, -.985, .012, .006) * .7 + band(s, -.30, .05, .012) * .85 + band(s, -.20, .010, .005) * .5 + band(s, .36, .035, .01) * .7 + band(s, .92, .07, .014) + band(s, 1.09, .012, .006) * .6 + band(s, 1.9, .10, .02) * .9 + band(s, 2.16, .02, .01) * .6 + band(s, -1.95, .09, .02) * .8 + band(s, -2.7, .06, .02) * .7 + band(s, 2.85, .05, .02) * .6;
 return v * up + smoothstep(.98, 1.12, el) * smoothstep(1.45, 1.3, el) * 1.1 + band(el, .66, .05, .02) * smoothstep(.6, 0., abs(R.x)) * .5; }
void main(){
 vec3 N = normalize(vN), T = normalize(vT), V = normalize(-vP); float flipN = dot(N, V) < 0. ? -1. : 1.; vec4 pl = texture2D(uS, vec2(vUv.x, 1. - vUv.y)); vec2 g = pl.rg * vec2(1., -1.) * (1. + uCr * 1.5); vec3 B = cross(N, T); N = normalize(N - T * g.x - B * g.y) * flipN;
 vec3 R = reflect(-V, N); float nv = clamp(dot(N, V), 0., 1.), F = .05 + .95 * pow(1. - nv, 5.); vec2 fo = pl.ba; float two = 1. + fo.r * 1.3;
 aa = min(.5 * (length(dFdx(R)) + length(dFdy(R))) + (1. - uCalm) * .34, .6); float key = lamps(R) * uGlare, sky = .35 + .65 * smoothstep(-.5, .9, R.y);
 float spec = key * (.085 + F * 1.9) * two + sky * (F * .30 + .0008) * two + fo.g * (.022 + key * .22) + uCr * key * .30;
 float veil = .0012 * two + uCr * .03 + fo.g * .008; spec = min(spec, 1.7); gl_FragColor = vec4((vec3(.95, .975, 1.) * spec + vec3(.82, .88, .96) * veil) * uFade, clamp(veil * 2. + spec * .55, 0., .92) * uFade); }` });
}

// 120s 的黑皮。relief 四路依次是横斜率、纵斜率、粗糙度、烫银，size 是这一面的厘米数。
// 定稿是大柔光板照出来的：皮纹每一粒朝向不同，柔光落在上面才一粒亮一粒暗。应用的环境光太匀，照不出来，
// 所以给盒子单独配两块柔光板，只照皮面，桌上别的东西不受影响。
export const softbox = { value: 1 };
export function leather(map, relief, size, coat) {
  const m = new THREE.MeshStandardMaterial({ map, roughness: 1, metalness: 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uRelief: { value: relief }, uSoft: softbox, uGrit: grit, uCalm: calm,
      uFilm: coat?.uFilm || { value: 0 }, uAmt: coat?.uAmt || { value: 0 } });
    s.fragmentShader = s.fragmentShader
      .replace("#include <map_pars_fragment>", `#include <map_pars_fragment>
        ${GRIT}
        uniform sampler2D uRelief; uniform float uFilm, uAmt, uSoft;
        vec2 cm(){ return vMapUv * vec2(${size[0].toFixed(3)}, ${size[1].toFixed(3)}); }
        vec3 pressed(vec3 N, vec2 slope){ // 按厘米算的坐标，往贴图的右边和下边各倾斜多少
          vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition); vec2 u = dFdx(cm()), v = dFdy(cm());
          vec3 p = cross(b, N), q = cross(N, a), T = p * u.x + q * v.x, B = p * u.y + q * v.y;
          float k = max(dot(T, T), dot(B, B)); return k > 0. ? normalize(N - (T * slope.x + B * slope.y) * inversesqrt(k)) : N; }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
        vec4 hide = texture2D(uRelief, vMapUv, -.7); // 一粒皮纹只有三四个像素宽，默认的缩图会把它抹平
        float foil = hide.a;
        { float ink = dot(diffuseColor.rgb, vec3(.3, .59, .11)); // 银件凹处的深色留住，家徽才有雕出来的层次
          diffuseColor.rgb = mix(diffuseColor.rgb * .62, mix(vec3(ink), diffuseColor.rgb, .35) * mix(.22, 1.22, smoothstep(.05, .46, ink)), foil); }`)
      .replace("#include <roughnessmap_fragment>", `
        float roughnessFactor = clamp(hide.b * (uFilm < .5 ? 1. : mix(.68, 1., foil)), .16, .9);`)
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = foil;")
      .replace("#include <normal_fragment_maps>", `
        normal = pressed(normal, (hide.xy - .5) * 2.);
        ${SAND("cm()", "foil", .20)}`)
      .replace("#include <lights_fragment_begin>", `#include <lights_fragment_begin>
        { float r0 = material.roughness; IncidentLight board; board.visible = true;
          vec3 nx = dFdx(normal), ny = dFdy(normal);
          float vary = min(.35 * (dot(nx, nx) + dot(ny, ny)), .12) + (1. - uCalm) * .03;
          material.roughness = min(1., pow(r0 * r0 * r0 * r0 + .010 + vary, .25)); // 柔光板有面积，高光跟着散开
          // 粒和粒之间的细沟粗糙度最高，光进不去。离远了法线会被平均掉，沟还是得黑着，皮才有一粒一粒的样子
          float lit = uSoft * mix(1. - .94 * smoothstep(.345, .52, hide.b), .42, foil);
          board.direction = normalize(vec3(-.22, .72, .66)); board.color = vec3(1., .96, .90) * 2.5 * lit;
          RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          board.direction = normalize(vec3(.75, .10, .62)); board.color = vec3(.92, .95, 1.) * .8 * lit;
          RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          board.direction = normalize(vec3(-.12, -.95, .30)); board.color = vec3(1., .93, .88) * 1.8 * lit;
          RE_Direct(board, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
          material.roughness = r0; }`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>
        if (uFilm > 1.5) {
          vec3 r = reflect(-normalize(vViewPosition), normal);
          float a = 9. * r.y + 4. * r.x;
          vec3 hue = .5 + .5 * cos(a + vec3(0., 2.1, 4.2));
          float dust = fract(sin(dot(floor(vMapUv * vec2(820.,438.)), vec2(24.4, 78.56))) * 1531.34);
          float glint = uFilm > 3.5 ? smoothstep(.96,1.,dust) : 1.;
          reflectedLight.indirectSpecular += mix(vec3(.84), hue, uFilm < 2.5 ? .28 : .92)
            * uAmt * glint * (uFilm > 3.5 ? .31 : .024) * (1. - metalnessFactor);
        }`);
  };
  m.customProgramCacheKey = () => "leather-" + size;
  return m;
}
