// 八尺夫人房里那张圆桌的石面：浅桃色的底，成片的橄榄褐石花，抛过光。受光、影子、倒影都用别的桌面那一套（stage.js），这里只换石头本身。
//   扁盒的盖子是竖着翻开的一大片，给它单独一块影子；桌子短，远处收得早，后面看得见城堡大厅。
import * as THREE from "three";
const swap = (s, a, b) => { if (!s.includes(a)) throw Error("石面：桌面的着色器变了，找不到 " + a.slice(0, 40)); return s.replace(a, b); };
export function marble(rock, U) {
  let f = rock.fragmentShader;
  f = swap(f, "varying vec3 n;", "varying vec3 n; uniform sampler2D tSlab; uniform vec4 uLid, uLidTurn;");
  // 打火机的底座是椭圆的：圆角记成负数就按椭圆算
  f = swap(f, "vec2 e = abs(d) - f.zw + t.z;", "if (t.z < 0.) { float a = length(d / f.zw), b = length(d / (f.zw * f.zw)); return b > .0001 ? a * (a - 1.) / b : -f.w; } vec2 e = abs(d) - f.zw + t.z;");
  f = swap(f, "if (far > 27.) discard;", "float solid = 1. - smoothstep(8., 19., far * mix(.36, 1., smoothstep(7., -3., q.y))); if (far > 31. || solid <= 0.) discard;");
  f = swap(f, "for (int i = 0; i < 3; i++) { vec4 f = uFoot[i], t = uTurn[i];", "for (int i = 0; i < 4; i++) { vec4 f = i < 3 ? uFoot[i] : uLid, t = i < 3 ? uTurn[i] : uLidTurn;");
  f = swap(f, "(i == 0 ? uTall.x :", "(i == 0 || i == 3 ? uTall.x :");
  f = swap(f, "vec3 s = texture2D(tS, q / 40. + .5).rgb; float grain = s.r, vein = s.g, rough = .35 + grain * .9 + vein * .8,", "vec2 at = mat2(.976, -.218, .218, .976) * q / 34. + vec2(.27, .58); vec3 s = texture2D(tSlab, at, smoothstep(4., 22., far) * 2.4 - .3).rgb; float grain = s.r - .5, vein = s.b, rough = .30 + vein * .8,");
  f = swap(f, "vec3 stone = mix(uDark, uPale, grain * .75) + vein * uVein + (s.b - .5) * .006;", "vec3 stone = mix(vec3(.575, .412, .305) * exp(grain * vec3(1.9, 2.1, 2.4)), vec3(.265, .174, .106) * exp(grain * 1.2), .74 * s.g);");
  f = swap(f, "pool = exp(-dot(q - vec2(-.6, -.4), q - vec2(-.6, -.4)) * .010); vec3 lit = vec3(1., .965, .90) * (205. / d2)", "pool = exp(-dot(q - vec2(-.6, 1.5), q - vec2(-.6, 1.5)) * .0038); vec3 lit = vec3(1., .90, .82) * (300. / d2)");
  f = swap(f, "c += R * (F * 1.25 + .10) * mix(1., .72, vein) * mix(.55, 1., ao);", "c = c * (1. - min(.5, F)) + R * (F * 1.1 + .16) * mix(1., .6, vein) * mix(.55, 1., ao);");
  f = swap(f, "* (stone * 3.2 + .0025)", "* (stone * 1.4 + .004)");
  f = swap(f, "gl_FragColor = vec4(c, uA * smoothstep(27., 9., far)); }", `uvec3 bad = floatBitsToUint(c) & 0x7f800000u; if (bad.x == 0x7f800000u || bad.y == 0x7f800000u || bad.z == 0x7f800000u) c = vec3(0.);
 gl_FragColor = vec4(clamp(c, 0., 8.), uA * solid); }`);
  return new THREE.ShaderMaterial({ uniforms: U, vertexShader: rock.vertexShader, fragmentShader: f, transparent: true, depthWrite: false, toneMapped: false });
}
