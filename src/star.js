// Lucy 的打火机。银框、浮雕和机芯由 tools/lighter_lucy.py 导出到 assets/lucy/star.bin。
// 两轮、星漆和双黄焰在这里构造，坐标以机身底面中心为原点，单位为厘米。
import * as THREE from "three";
import { finish } from "./metal.js"; import { color, free, gather } from "./tex.js"; import { decoded, own } from "./store.js";

const W = 4.22, H = 7.05, D = 1.24, SEAM = 5.46, PIN = [0.169 - W / 2, SEAM], OPEN = 1.36; // 厘米；盖子绕左边的销子转 78 度
const ROLL = { r: .395, y0: 2.27, y1: SEAM - .027 };

// 与原火焰相同的平滑随机气流。按时间采样，帧率变化时不会改变抽动的速度。
function air(t) {
  const i = Math.floor(t), f = t - i;
  const sample = n => THREE.MathUtils.euclideanModulo(Math.sin(n * 127.1) * 43758.5453, 1) - .5;
  return THREE.MathUtils.lerp(sample(i), sample(i + 1), f * f * (3 - 2 * f));
}

export function read(buf) {
  const n = new DataView(buf).getUint32(0, true);
  const { parts, win, head } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
  if (head?.axle?.length !== 2 || head.wheel?.length !== 3 || head.nozzle?.length !== 3 ||
      ![...head.axle,...head.wheel,...head.nozzle,head.halfGap].every(Number.isFinite)) {
    throw Error("star.bin 缺少机芯定位数据");
  }
  let offset = 4 + n;
  // 顶点、法线和索引各按四字节对齐，与 Blender 导出的顺序一致。
  function take(ArrayType, count) {
    const view = new ArrayType(buf, offset, count);
    offset += view.byteLength;
    offset += -offset & 3;
    return view;
  }
  const out = parts.map(([group, kind, vertices, indices]) => ({
    group, kind, p: take(Int16Array, vertices * 3), q: take(Int8Array, vertices * 4),
    ix: take(Uint16Array, indices),
  }));
  if (offset !== buf.byteLength) throw Error("star.bin 数据损坏");
  return { parts: out, win, head };
}

export async function loadStar() {
  const [neb, sky, mesh] = await gather([
    color("neb"), color("stars", { aniso: 8 }), decoded(own("star.bin"), read),
  ]);
  return { star: true, neb, sky, mesh, sheen: { value: 1 }, flow: { value: 0 } };
}

// 月面环境几乎全黑。保留真实的金属反射，用两块柔光面勾出银边，随视线滑过曲面。
// 顶桥横向细磨，壳体缎光，徽记和倒角同为银色，抛光程度更高。
function silver(T, env, key, rough, amount) {
  const satin = key === "frame" || key === "burner";
  const turned = key === "hatch";
  const polish = key === "relief" || key === "polish";
  const m = finish(new THREE.MeshPhysicalMaterial({
    metalness: .98, color: 0xf1f1ef, envMap: env, roughness: rough,
    envMapIntensity: satin ? .34 : .54,
  }), {
    key: "star-" + key, from: .76, to: 1.45,
    vpars: "varying vec3 vLocalN, vAx, vAy, vAz;",
    vertex: `vLocalN = normal;
      vAx = normalMatrix[0]; vAy = normalMatrix[1]; vAz = normalMatrix[2];`,
    pars: `varying vec3 vLocalN, vAx, vAy, vAz;
      uniform float uSheen;
      float panel(float x, float width) { x /= width; return exp(-x*x); }`,
    shade: `
      vec3 N = normalize(vLocalN), an = abs(N);
      vec3 X = normalize(vAx), Y = normalize(vAy), Z = normalize(vAz);
      float flatness = smoothstep(.962,.999,max(an.x,max(an.y,an.z)));
      float grain = 0., score = 0.;
      ${satin ? `
      vec2 p = an.z > .96 ? vPos.xy : an.x > .96 ? vPos.zy : vPos.xz;
      float px = max(length(dFdx(p)),length(dFdy(p)));
      grain = hair(${key === "frame" ? "p.yx" : "p"} * vec2(1.4,.6), px * .60) * flatness;
      normal = normalize(normal + ${key === "frame" ? "(an.x > .96 ? Z : X)" : "Y"} * grain * .026);
      roughnessFactor *= .87 + .13 * flatness + .08 * grain;` : ""}
      ${turned ? `
      vec3 across = an.x > .94 ? -Z : X, up = an.y > .94 ? -Z : Y;
      vec2 cut = an.x > .94 ? vec2(-vPos.z, vPos.y) : an.y > .94 ? vec2(vPos.x,-vPos.z) : vPos.xy;
      float signY = (an.z > .94 && ((vPos.y < 2.4 && vPos.x < 0.) || (vPos.y > 5.48 && vPos.x > 0.))) ? 1. : -1.;
      float phase = (cut.x + signY * cut.y) / .085;
      float strength = 1. - smoothstep(.32,.79,fwidth(phase));
      float ridge = sin(phase * 6.2831853);
      normal = normalize(normal + (across + signY * up) * (.17 * ridge * flatness * strength));
      score = flatness * (.08 + strength * (.09 + .135 * cos(phase * 6.2831853)));` : ""}
    `,
    after: `
      vec3 V = normalize(vViewPosition);
      vec3 R = reflect(-V, normal);
      float x = R.x + R.y * .29, y = R.y - R.x * .14;
      ${satin ? `x += .127*vPos.x + .037*(vPos.y-3.5);
      y += .051*(vPos.y-3.5) - .055*vPos.x;` : ""}
      float side = smoothstep(-.65,.52,R.z);
      float window = .56*panel(x+.59,.19) + .48*panel(x-.34,.125)
                   + .34*panel(y-.57,.24) + .14*panel(y+.53,.16);
      float edge = .44*panel(x+.91,.063) + .59*panel(x-.83,.055) + .54*panel(y-.76,.105);
      float room = ${satin ? ".31 + .09 * R.y" : ".115 + .06 * R.y"} + side * (.12 + window + edge);
      ${polish ? `room *= .52 + .56 * side;` : ""}
      ${satin ? `room = .53 + (room-.58)*.49 - .072*panel(x+.16,.13) + .16*panel(x-.12,.075);
      grain += .56*(mn(vPos.xy*124.)-.5)*flatness;` : ""}
      vec3 fill = vec3(.975,.988,1.) * (room * ${amount.toFixed(3)} * uSheen);
      outgoingLight = (outgoingLight * ${satin ? ".48" : ".67"} + fill) * (1. + grain * .13 - score);
      ${key === "burner" ? `
      // 滑盖下沿的遮光和三道切纹的槽底。
      float rail = smoothstep(5.74,5.82,vPos.y)*(1.-smoothstep(6.219,6.232,vPos.y));
      float shade = .19*exp(-max(0.,6.22-vPos.y)*14.) + .10*exp(-max(0.,vPos.y-5.8)*10.);
      float groove = (1.-smoothstep(.474,.490,vPos.z))*step(.46,vPos.z);
      outgoingLight *= 1.-rail*(shade+.28*groove);
      ` : ""}
      ${key === "relief" ? `
      float bevel = .5 + .5 * dot(normal,vec3(-.51,.86,0.));
      float glint = panel(x - vPos.x*1.8 - (vPos.y-5.45)*.63,.14);
      outgoingLight = mix(outgoingLight*.68 + .13 + .35*glint, vec3(.065+1.4*bevel*bevel), 1.-flatness);` : ""}
      ${key === "recess" ? "outgoingLight = outgoingLight*.63 + .028;" : ""}
      ${key === "frame" ? `
      float line = abs(vPos.y - 5.468);
      outgoingLight *= .61 + .39*smoothstep(.008,.04,line);
      ` : ""}
    `,
  });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = s => { base(s); s.uniforms.uSheen = T.sheen; };
  return m;
}

const plain = (env, o, key) => finish(new THREE.MeshPhysicalMaterial({
  metalness: 1, envMap: env, envMapIntensity: .62, ...o,
}), { key: "star-" + key, from: .86, to: 1.6 });

// 细闪固定在漆里，只让光带扫过；近处薄粉、远处星云与表面清漆有不同的视差。
function lacquer(T, env) {
  const m = finish(new THREE.MeshPhysicalMaterial({
    map: T.sky, roughness: .61, specularIntensity: 0, clearcoat: .86,
    clearcoatRoughness: .093, envMap: env, envMapIntensity: .5,
  }), {
    key: "star-sky", from: .74, to: 1.34,
    vpars: "varying vec3 vAx, vAy;",
    vertex: "vAx = normalMatrix[0]; vAy = normalMatrix[1];",
    pars: "varying vec3 vAx, vAy; uniform float uSheen, uFlow; uniform sampler2D uNeb;",
    after: "outgoingLight += lacquerLight * uSheen;",
  });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = s => {
    base(s);
    s.uniforms.uSheen = T.sheen; s.uniforms.uNeb = { value: T.neb }; s.uniforms.uFlow = T.flow;
    s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `
      vec3 V = normalize(vViewPosition);
      float nv = max(dot(V, normalize(vNormal)),.34);
      vec2 angle = vec2(dot(V,normalize(vAx)),dot(V,normalize(vAy))) / nv;
      vec2 uv = vMapUv;
      vec2 sl = -angle * vec2(.023,.014);
      vec3 cloud = texture2D(uNeb,uv + sl).rgb;
      vec3 stars = texture2D(map,uv + sl*.31,-.38).rgb;
      vec2 p = uv * vec2(4.22,7.05);
      float dust = mn(p * 63.), mica = mn(p * 107.);
      float phase = (uv.x*.77 - uv.y*.39) + angle.x*.36 - angle.y*.19;
      float crest = phase - .18 - .29*sin(uFlow*.49 + uv.y*1.5);
      float veil = exp(-crest*crest*35.);
      float bloom = clamp(cloud.b*4.8,0.,1.);
      float fleck = smoothstep(.55,.96,mica) * (.45 + .55*dust);
      float sparkle = smoothstep(.69,.99,cos(24.*dust+angle.x*9.+angle.y*6.+uFlow*.78));
      float fine = 1. - smoothstep(.018,.045,max(length(dFdx(p)),length(dFdy(p))));
      vec3 ink = mix(cloud,vec3(dot(cloud,vec3(.24,.64,.12))),.21) * vec3(1.06,1.0,.91);
      float depth = smoothstep(.05,.41,uv.y)*(1.-smoothstep(.68,1.04,uv.y));
      ink *= (.78 + .22*veil + fine * (dust-.5)*.36) * (.39+.61*depth);
      ink += vec3(.003,.004,.007) + vec3(.004,.007,.015)*veil;
      vec3 cobalt = mix(vec3(.49,.72,1.),vec3(1.,.82,.66),dust);
      ink += cobalt * fine * fleck*(.014+.065*bloom) * (.34+.8*veil+sparkle*2.35);
      ink += stars * (.28 + .32*bloom + .23*veil + .36*sparkle) * (.25+.75*depth);
      float strip = abs(phase + .03 - uv.y*.18);
      vec3 lacquerLight = ink*.79 + vec3(.019,.024,.029) * exp(-strip*strip*80.);
      diffuseColor.rgb = ink * .57;`);
  };
  return m;
}
function pane(P, side) {
  const outline = new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ShapeGeometry(outline);
  const { position: p, uv } = g.attributes;
  // 背面共用同一片星空，左右翻转。盖子和机身使用相同的漆层坐标。
  for (let i = 0; i < p.count; i++) uv.setXY(i, side * p.getX(i) / W + .5, p.getY(i) / H);
  if (side < 0) g.rotateY(Math.PI);
  return g.translate(0, 0, side * (D / 2 - .012));
}

function unpack({ p, q, ix }) {
  const g = new THREE.BufferGeometry();
  const positions = new Float32Array(p.length), normals = new Float32Array(p.length);
  for (let i = 0; i < p.length; i++) positions[i] = p[i] / 32767 * 8;
  for (let i = 0, j = 0; i < q.length; i += 4, j += 3) {
    const x = q[i], y = q[i+1], z = q[i+2], len = Math.hypot(x, y, z) || 1;
    normals[j] = x / len; normals[j+1] = y / len; normals[j+2] = z / len;
  }
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  g.setIndex(new THREE.BufferAttribute(ix.slice(), 1));
  return g;
}

// 相邻圆环的第一点只在握持区逐层转动，两端抛光套筒的母线保持笔直。
function turning(rings, n, eyes = false) {
  const p = [], ix = [];
  function join(base, width) {
    for (let j = 0; j < width; j++) {
      const a = base + j, b = base + (j + 1) % width;
      ix.push(a, b, b + width, a, b + width, a + width);
    }
  }
  const half = rings.at(-1).y / 2;
  for (const { y, phase = 0, radius } of rings) {
    const base = p.length / 3;
    for (let j = 0; j < n; j++) {
      const t = (j / n + phase) * 2 * Math.PI;
      const r = typeof radius === "function" ? radius(j / n) : radius;
      p.push(Math.cos(t) * r, y - half, -Math.sin(t) * r);
    }
    if (base) join(base - n,n);
  }
  for (const k of [0,rings.length - 1]) {
    const center = p.length / 3;
    p.push(0,rings[k].y-half,0);
    for (let j = 0; j < n; j++) {
      const a = k*n+j, b = k*n+(j+1)%n;
      if (k) ix.push(center,a,b); else ix.push(center,b,a);
    }
  }
  if (eyes) for (const sign of [-1,1]) for (let i = 0; i < 9; i++) {
    // 车亮的小圆钉，与端环一起转。
    const a = (i + .25) * Math.PI * 2 / 9;
    const first = p.length / 3;
    for (const [r,h] of [[.049,-.004],[.044,.004],[.035,.011],[.021,.002],[.001,.001]]) {
      const base = p.length / 3;
      for (let j = 0; j < 16; j++) {
        const t = j * Math.PI / 8, b = a + r * Math.cos(t) / ROLL.r;
        p.push((ROLL.r+h)*Math.cos(b), sign*(half-.145)+r*Math.sin(t), -(ROLL.r+h)*Math.sin(b));
      }
      if (base !== first) join(base-16,16);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p,3));
  g.setIndex(ix); g.computeVertexNormals();
  return g;
}

function roller() {
  const { r, y0, y1 } = ROLL, L = y1-y0, cap = .48, teeth = 32;
  const sleeve = [[0,r-.043],[.009,r-.018],[.023,r-.004],[.042,r],[cap-.031,r],
    [cap-.021,r-.006],[cap-.018,r-.015],[cap-.007,r-.015],[cap-.002,r-.005]];
  const rows = sleeve.map(([y,radius])=>({y,radius}));
  const twist = (L-2*cap)*10.6/teeth;
  const steps = 48;
  for (let i=0; i<=steps; i++) {
    const k = Math.min(i,steps-i,1);
    rows.push({y:cap+(L-2*cap)*i/steps, phase:twist*i/steps,
      radius: u => r-.002-k*.015*(.5+.5*Math.cos(Math.PI*2*teeth*u))**1.6});
  }
  for (const [y,radius] of sleeve.reverse()) rows.push({y:L-y,radius,phase:twist});
  return turning(rows,teeth*6,true);
}

function grinder(r, length) {
  const rows = [{y:0,radius:r-.028},{y:.012,radius:r-.007}];
  for (let i=0;i<=32;i++) {
    rows.push({y:.022+(length-.044)*i/32,
      radius:u=> r-.021*(.5-.5*Math.cos(Math.PI*2*30*u)*Math.cos(i*Math.PI*3/8))});
  }
  rows.push({y:length-.012,radius:r-.007},{y:length,radius:r-.028});
  return turning(rows,30*6);
}

export function buildStar(T, env) {
  // 机芯与火焰共用 Blender 导出的定位点。正面看，出火口在右端黑轮的后侧。
  const { axle: [ax,az], wheel: [radius,lo,hi], nozzle, halfGap } = T.mesh.head;
  const burner = new THREE.Vector3(...nozzle);
  const flint = new THREE.Vector3(ax-radius, (lo+hi)/2, az-.04);
  const group = new THREE.Group(), inner = new THREE.Group();
  const lid = new THREE.Group(), lidIn = new THREE.Group();
  inner.position.y = -H / 2;
  group.add(inner);
  lid.position.set(...PIN, 0);
  lidIn.position.copy(lid.position).negate();
  lid.add(lidIn); inner.add(lid);
  const core = new THREE.Group();
  inner.add(core);
  const M = {
    frame: silver(T,env,"frame",.235,.83), polish: silver(T,env,"polish",.143,.94),
    hatch: silver(T,env,"hatch",.22,1.14), relief: silver(T,env,"relief",.115,1.02),
    recess: silver(T,env,"recess",.30,.24),
    burner: silver(T,env,"burner",.257,.77), roll: silver(T,env,"roll",.19,.98),
    inside: plain(env,{color:0xb8ac9f,metalness:.83,roughness:.36},"inside"),
    slot: plain(env,{color:0x585556,roughness:.49},"slot"),
    dark: plain(env,{color:0x484649,metalness:.72,roughness:.33},"dark"),
    sky: lacquer(T,env),
  };
  const solid = [];
  function add(geometry, material, parent) {
    const mesh = new THREE.Mesh(geometry, material);
    parent.add(mesh);
    return mesh;
  }
  const parent = name => name === "lid" ? lidIn : name === "core" ? core : inner;
  for (const part of T.mesh.parts) solid.push(add(unpack(part), M[part.kind], parent(part.group)));
  for (const [name, side, path] of T.mesh.win) solid.push(add(pane(path, side), M.sky, parent(name)));

  // 立起局部转轴，使 wheel.rotation.z 沿用通用打火机的接口。
  const stand = new THREE.Group(), wheel = new THREE.Group();
  stand.position.set(ax, (ROLL.y0 + ROLL.y1) / 2, az);
  stand.rotation.x = -Math.PI / 2;
  stand.add(wheel); inner.add(stand);
  const drum = add(roller(), M.roll, wheel);
  drum.rotation.x = Math.PI / 2;
  // 同轴联动。合盖只隐藏机芯里的黑轮，银色滚筒仍在外面。
  // 月面环境贴图的暗区里也要保留齿面的冷光，便于看清黑轮转动。
  M.steel = finish(new THREE.MeshPhysicalMaterial({
    color: 0x383634, metalness: .83, roughness: .38, envMap: env, envMapIntensity: .57,
  }), { key: "star-steel", after: `
    float glint = max(0., dot(normal,normalize(vec3(-.46,.43,.84))));
    outgoingLight += (.009+.048*pow(glint,9.))*vec3(.93,.97,1.);
  ` });
  const grind = add(grinder(radius,hi-lo), M.steel, core);
  grind.position.set(ax, (lo+hi)/2, az);
  const turnWheel = angle => { wheel.rotation.z = angle; grind.rotation.y = angle; };
  const materials = Object.values(M);
  const lights = materials.filter(m => m.envMap).map(m => [m, m.envMapIntensity]);
  const probe = new THREE.Vector3();
  let lidAt = 0, lidGo = 0, lidV = 0, struck = true;
  const turn = () => {
    lid.rotation.z = lidAt * OPEN;
    // 合盖时完全遮住机芯，避免极窄的反光面在正视角透过漆面。
    core.visible = lidAt > .002;
  };
  turn();
  const me = {
    hit: null, group, wheel, turnWheel, parts: [...solid, drum, grind], rub: [drum, grind],
    voice: "cling", flame: buildTwin(halfGap), size: { w: W, h: H, d: D, split: SEAM },
    frame: { open: { h: 14.2, w: 9.6, x: -.75, y: 1.7 }, shut: { h: 10.4, w: 7.2, x: 0, y: 0 } },
    // 烟头先停在出火口的右前上方，等火焰升起来再靠近。
    stand: { x: -.78, approach: new THREE.Vector3(1.2,1.30,1.40),
      frame: { h: 11.4, w: 8.85, x: -.06, y: .37 } },
    body: solid.find(o => o.material === M.frame && o.parent === inner),
    lidOut: solid.find(o => o.material === M.frame && o.parent === lidIn),
    get open() { return lidGo > .5; },
    get gap() { return lidAt; },
    drop() {
      group.removeFromParent(); me.flame.removeFromParent();
      me.flame.geometry.dispose(); me.flame.material.dispose();
      for (const part of me.parts) part.geometry.dispose();
      for (const m of materials) m.dispose();
      free(T.sky); free(T.neb);
    },
    lit(k) { for (const [m, v] of lights) m.envMapIntensity = v * k; T.sheen.value = k; },
    flow(t) { T.flow.value = t; },
    shadow(cap) {
      // 机身的投影到顶桥。另把翻盖的中心、半高和实际转角交给月面。
      const a = lid.rotation.z, x = PIN[0], h = (H - SEAM) / 2;
      cap.set(x * (1 - Math.cos(a)) - h * Math.sin(a), SEAM - x * Math.sin(a) + h * Math.cos(a), h, a);
      return a > 0 ? 6.70 : H;
    },
    get canStrike() { return lidGo === 1 && struck && lidAt > .86; },
    set(v) {
      if (lidGo === v) return;
      lidGo = v; lidV = v ? 7 : -5; struck = false;
    },
    snap(v) { lidGo = lidAt = v; lidV = 0; struck = true; turn(); },
    wick(v) { return inner.localToWorld(v.copy(burner)); },
    spark(v) { return inner.localToWorld(v.copy(flint)); },
    // 点烟和着色器共用火口坐标、焰高、侧风和分叉量。
    aim(v) { return inner.localToWorld(v.set(.055,1.67,.028).add(burner)); },
    heat(t,on) {
      const {uProfile,uLean,uPull,uBreath} = me.flame.material.uniforms, up = .055+.945*on;
      const gust = air(.92*t) + .51*air(2.3*t+7);
      const rise = .31*air(3.1*t+3) + .135*air(8.3*t) + .18*gust - .16*uPull.value;
      uProfile.value.set(
        up*(2.64 + rise + .42*air(3.83*t+22)),
        up*(2.38 + rise + .55*air(4.12*t+6)),
        .33*gust + .076*Math.sin(t*3.71) + .82*uLean.value,
        -.016 + .222*air(1.84*t+5) + .055*air(5.6*t+11),
      );
      uBreath.value.set(air(2*t)*3, .08*air(4*t+11), .92+.18*air(8*t+19));
    },
    touches(point,radius) {
      const {x,y,z} = inner.worldToLocal(probe.copy(point)).sub(burner);
      const {uProfile,uOn,uT,uPull,uBreath} = me.flame.material.uniforms;
      if (!me.canStrike || uOn.value < .8 || y < .18) return false;
      // 与下方 tongue() 的中心线一致，按烟丝端面所在的高度取样。
      const p = uProfile.value, t = uT.value;
      const sway = .091*Math.sin(y*2.6-t*9) + .058*Math.sin(y*4.9-t*15.7+1);
      const drift = .036*Math.sin(y*3.2-t*7.3+uBreath.value.x);
      return [-1,1].some(sign => {
        const q = y / (sign < 0 ? p.x : p.y);
        if (q > .98) return false;
        const spread = THREE.MathUtils.lerp(halfGap,.16,THREE.MathUtils.smoothstep(y,0,.47));
        const gap = spread - .072*THREE.MathUtils.smoothstep(q,.09,.67) + p.w*q*q;
        const curl = Math.sin(7.1*q-t*5.4+sign*1.4);
        const axis = sign*gap + (p.z+.037*curl)*q*q + sway*q;
        const depth = (.053*curl+.11*uPull.value)*q*q + drift*q;
        return Math.hypot(x-axis,z-depth) < radius;
      });
    },
    step(dt) {
      if (struck && Math.abs(lidGo-lidAt) + Math.abs(lidV) < .002) {
        lidAt = lidGo; lidV = 0; turn(); return false;
      }
      // 阻尼铰链撞限位后略回弹。每次真正到位才发声，二次碰撞不重放。
      const s = dt / 1000;
      lidV += ((lidGo-lidAt)*330 - lidV*16)*s;
      lidAt += lidV*s;
      if (lidAt <= 0 || lidAt >= 1) {
        lidAt = lidAt <= 0 ? 0 : 1;
        if (!struck && lidAt === lidGo) {
          struck = true;
          me.hit?.(!!lidGo,Math.abs(lidV));
        }
        lidV *= lidAt ? -.19 : -.11;
      }
      turn(); return true;
    },
  };
  me.lit(1); return me;
}

// 两股蓝根从同一喷头的两孔起焰，先舒展，再随热流汇聚。
// 网格只界定采样范围，深度取实际火舌，俯看时保留火口、压杆和烟头的遮挡。
function buildTwin(halfGap) {
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, premultipliedAlpha: true,
    uniforms: {
      uT: { value: 0 }, uOn: { value: 0 }, uPull: { value: 0 }, uLean: { value: 0 },
      uProfile: { value: new THREE.Vector4() }, uBreath: { value: new THREE.Vector3() },
      uHalfGap: { value: halfGap },
    },
    vertexShader: `
      varying vec3 entry, ray;
      void main() {
        entry = position;
        vec4 view = modelViewMatrix * vec4(position,1.);
        ray = view.xyz * mat3(modelViewMatrix);
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      varying vec3 entry, ray;
      uniform mat4 modelViewMatrix, projectionMatrix;
      uniform float uT, uOn, uPull, uHalfGap;
      uniform vec4 uProfile;
      uniform vec3 uBreath;

      // 气流扰动在两股火中一起往上走，底部各自从喷孔出来。以发光气体的密度
      // 累积颜色，不向轮廓描线，隔着蓝根和薄焰仍然能看清后面的机芯。
      vec4 tongue(vec3 p, float side, float height, vec3 current) {
        float q = p.y / height;
        if (q > 1.) return vec4(0.);
        float tilt = q*q;
        float spread = mix(uHalfGap,.16,smoothstep(0.,.47,p.y));
        float gap = spread - .072*smoothstep(.09,.67,q) + uProfile.w*tilt;
        float curl = sin(7.1*q-uT*5.4+side*1.4);
        vec2 c = vec2(side*gap + tilt*(uProfile.z+.037*curl) + current.x*q,
                      tilt*(.053*curl + .11*uPull) + current.y*q);
        float w = (.042 + .189*smoothstep(.01,.342,q)) * pow(max(.0001,1.-q),.66);
        w *= 1. + (current.z + .051*curl)*smoothstep(.02,.51,q);
        vec2 d = (p.xz-c) * vec2(1.,.93) / max(.018,w);
        float r2 = dot(d,d);
        if (r2 > 6.) return vec4(0.);
        float rim = 1.-exp(-r2);
        float cap = 1.-smoothstep(.86,1.,q);
        float base = smoothstep(.0,.048,p.y);
        // 低位喷嘴的蓝焰从滑盖旁升起。刚擦亮和熄火时，过渡区随焰高缩短。
        float arch = (.726 + .237*exp(-r2*1.9) + uBreath.y + .059*curl)*smoothstep(0.,1.84,height);
        float soot = (p.y-arch) / .54;
        float burn = smoothstep(-.26,.44,soot);
        float blue = base*(1.-smoothstep(-.36,.31,soot))*exp(-9.5*(r2-.72)*(r2-.72));
        float hot = smoothstep(-.17,.83,soot) * (1.-.66*rim) * (1.-.67*smoothstep(.70,1.,q));
        vec3 gold = mix(vec3(1.42,.35,.023),vec3(2.88,2.21,.72),hot);
        float density = (.83*exp(-1.32*r2*r2)+.094*exp(-1.16*r2))*base*cap;
        vec3 radiance = density*gold*burn + vec3(.025,.105,.465)*blue;
        float weight = density*(.12+.88*burn) + .32*blue;
        return vec4(radiance,weight);
      }
      void main() {
        vec3 dir = normalize(ray);
        vec3 halfSize = vec3(.85,1.64,.52);
        vec3 path = (halfSize - sign(dir)*(entry-vec3(0.,1.64,0.))) / max(abs(dir), vec3(.00001));
        float span = min(path.x,min(path.y,path.z));
        float on = clamp(uOn,0.,1.);
        float a = uProfile.x, b = uProfile.y;
        vec4 light = vec4(0.);
        float depth = 0.;
        const int taps = 20;
        float stride = span/float(taps);
        for (int i=0;i<taps;i++) {
          float d = (float(i)+.5)*stride;
          vec3 p = entry + d*dir;
          if (p.y>max(a,b)) continue;
          float y = p.y;
          vec3 current = vec3(
            .091*sin(y*2.6-uT*9.) + .058*sin(y*4.9-uT*15.7+1.),
            .036*sin(y*3.2-uT*7.3+uBreath.x),
            .103*sin(y*4.2-uT*19.+uBreath.x)
          );
          vec4 sampleLight = tongue(p,-1.,a,current) + tongue(p,1.,b,current);
          depth += sampleLight.a*d;
          light += sampleLight;
        }
        if (light.a < .0001 || on < .002) discard;
        vec4 clip = projectionMatrix*modelViewMatrix*vec4(entry+dir*(depth/light.a),1.);
        gl_FragDepth = .5*(clip.z/clip.w+1.);
        float energy = light.a*stride*on;
        float alpha = .73*(1.-exp(-energy*4.1));
        vec3 rgb = (light.rgb/light.a)*(1.-exp(-energy*6.8*uBreath.z));
        gl_FragColor = vec4(rgb,alpha);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.70,3.28,1.04).translate(0,1.64,0),material);
  mesh.renderOrder = 8;
  mesh.visible = false;
  return mesh;
}
