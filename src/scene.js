// 主画面：拆塑封、开盖、撕锡纸、抽一根拿在手里看、用打火机点上、慢慢抽完。
//   平时不画：有东西在动才画（wake → tick），停了就不占电。
//   载入分两批：先把没拆的盒子画出来（印张、塑封、环境光、桌子），其余（烟支、锡纸、打火机、烟）在后台补，补好之前盖子里的东西看不到也不画。
import * as THREE from "three";
import { frameLoop, physicsTime, ignitionPuffs } from "./timing.js";
import { W, H, D, SHEET_W, SHEET_H, cut, wall, shell, rim, band, onBack, frameTop, tear } from "./geo.js";
import { hole, setLogo, clearDyes } from "./print.js"; import { filterCap, leafEnd, towTexture, capped } from "./ends.js";
import { printMaterial, FILMS, filmMaterials, glare, gild } from "./look.js";
import { painter, noises, light, buildSet, KEY } from "./stage.js";
import { color, fromCanvas, unpacker, free, discard, gather } from "./tex.js";
import { Haze } from "./haze.js";
import { warmer } from "./warm.js";
import { stepAsh, soakAsh } from "./ash.js";
import { peelTape, sealOf } from "./tape.js";
import { originals } from "./art.js";
import { changes, original, plain, prepareLook } from "./appearance.js";
import { THEMES, opening } from "./themes.js";
import { buildTray, loadTray } from "./tray.js"; import { bead, squeezable, loaded } from "./capsule.js"; import { Holo } from "./holo.js"; import { Shades, loadShades } from "./shades.js"; import { calm as shine } from "./metal.js";
import { sfx, loop, lead, link, warm } from "./sound.js";
import { line, isOn, setSound, getVolume, setVolume } from "./engine.js";
import { buildLighter, loadLighter, buildFlame, LW, LH, LD } from "./lighter.js";
import { buildLive, foiled, onPaper, pearl, ashLump, Sparks, Crumbs, standard, CL, CR } from "./cig.js";
import { buildCoffret, slimKit, slender, creased, shade, BOX } from "./coffret.js";
import { buildClaws, REACH } from "./claws.js";
import { el, key, face as dress, row, words, dots, slider, sheet as openSheet } from "./ui.js";
import { url, own, decoded, use, staging } from "./store.js";
import { planTour, sampleTour, steadyTour } from "./showcase.js";
import { progress, readSlots } from "./pack.js";
import { DOUBLE_MS, stamp, isSecondTap, startPress, dragStep } from "./gesture.js";

const pick = (s) => s[(Math.random() * s.length) | 0], AZ = "ABCDEFGHJKLMNPQRSTUVWXYZ", N9 = "0123456789";
const codes = () => { const d = new Date(); d.setMonth(d.getMonth() + 10, 1); return { code: Array.from({ length: 12 }, () => pick("23456789" + AZ)).join(""), lot: pick(AZ) + pick("123456789") + pick(N9) + pick(AZ) + pick(N9) + pick(N9) + pick(N9), best: d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") }; };
const once = (f) => { let p; return () => (p ||= f().catch((e) => { p = null; throw e; })); };
const titleFonts = new Map();
function face(n, u) {
  if (!titleFonts.has(u)) {
    const load = decoded(u, (data) => new FontFace(n, data, { weight: "100 900" }).load());
    titleFonts.set(u, load.then((ff) => { document.fonts.add(ff); }).catch(() => {
      titleFonts.delete(u); // 取消换款或字体暂不可用，下次仍能再试
    }));
  }
  return titleFonts.get(u);
}
const codeFonts = () => Promise.all([["Gothic", "gothic"], ["Title", "title"], ["Num", "num"], ["Code", "code"]].map(([n, f]) => face(n, url("fonts/" + f + ".woff2"))));
const titleFont = ({ id, titleFile: [n, f] }) => face(n, own(f, id));
const frame = () => new Promise(requestAnimationFrame);
// 返回货架时立刻解锁。图片解码和 GPU 编译本身不能取消，迟到的结果只做清理。
function cancellable(task, signal) {
  if (!signal) return task;
  return new Promise((ok, no) => {
    const cancel = () => ok(null);
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
    task.then((data) => {
      signal.removeEventListener("abort", cancel);
      if (signal.aborted) discard(data); else ok(data);
    }, (e) => { signal.removeEventListener("abort", cancel); no(e); });
  });
}

const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2), outQ = (x) => 1 - (1 - x) ** 3, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), DOWN = V(0, -1, 0), UP = V(0, 1, 0);
// 一根烟的姿势：t 是从过滤嘴指向烟头的方向，tip 是烟头在哪，roll 绕自己转多少
const pose = (tip, t, roll = 0, L = CL) => { t.normalize(); const q = new THREE.Quaternion().setFromUnitVectors(DOWN, t).multiply(new THREE.Quaternion().setFromAxisAngle(UP, roll)); return { p: tip.clone().addScaledVector(t, -L / 2), q }; };
// 同上，自转不用给：银环缺口里的家徽和那行字总是朝着看的人
const facing = (tip, t, L) => { const a = pose(tip, t, 0, L), v = V(0, 0.24, 1).applyQuaternion(a.q.clone().invert()); return pose(tip, t, Math.atan2(-v.x, -v.z), L); };
const GROUND = -H / 2, TRAY = V(-2.15, GROUND, -1.1); // 桌面高度、烟灰缸位置
// 抽烟的人的嘴：元梁圈的，屏幕正中靠下，就是看的人自己的嘴。吐烟本来就是从这里出来的，银嘴也送到这里。DRAG：含着的时候烟往哪边翘，烟头朝右上、离开人
const MOUTH = V(0.15, -1.26, 10.6), DRAG = V(0.408, 0.247, -0.879).normalize();
const LIGHTING_TIP = V(-1.2, 3.75, -.2), LIGHTING = pose(LIGHTING_TIP, V(-0.86, 0.34, -0.36), 1.5), RESTING = pose(V(-1.75, 2.62, -1.0), V(-0.57, 0.75, -0.28), 1.2), DRAWING = pose(V(1.55, 1.0, -2.4), V(-0.13, 0.3, -0.95), 1.2);
const LOOKDOWN = 0.24; // 抽烟时镜头往下看多少
const euler = (x, y, z, o = "ZXY") => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
// 一种烟怎么拿、怎么点、怎么抽。普通烟一套，扁盒的细长烟按它的长短另给一套数，走的是同一段动作。
//   gaze：玩盒子时镜头只有两处：合着、开着。画面装多高多宽、盒子朝哪；开了盖以后拿纸、放纸、拿烟，镜头都不动
//   held、smoke：画面装多大；back：拿在手里时盒子往后退到哪；rise：从盒里往哪边抽出来
const WAYS = {
  box: { ...standard, tray: TRAY.clone(), LIGHTING_TIP, LIGHTING, RESTING, DRAWING, HOLD: { p: V(0.1, 0.25, 6), q: euler(0.12, Math.PI / 2, -0.56) }, rise: V(0, 8.5, 0),
    held: { h: 11.4, w: 6.7, x: 0, y: 0.35 }, smoke: { h: 17.2, w: 9.4, x: 0, y: 2.5 }, back: V(-1.2, 0, -9) },
  coffret: (kit) => { const L = kit.CL, mid = GROUND + BOX.width / 2; return { ...kit, tray: V(-2.7, GROUND, -2.2), LIGHTING_TIP, LIGHTING: pose(LIGHTING_TIP, V(-0.66, 0.5, -0.56), 1.9, L), sip: true, RESTING: facing(V(3.35, 6.76, -0.4), V(0.15, 0.89, -0.42), L), DRAWING: facing(MOUTH.clone().addScaledVector(DRAG, L), DRAG.clone(), L), // sip：夫人那样抽。平时烟立着、微微朝右，按住就整支斜过来，烟头朝右，银嘴送到嘴边（画面下沿当中），吸完再慢慢放回去
    HOLD: { p: V(0.14, mid + 0.35, 8.4), q: euler(0.12, Math.PI, -0.56) }, PAGE: { p: V(0.15, mid - 0.1, 7), q: euler(0, 0, Math.PI / 2 - 0.075).multiply(euler(Math.PI / 2 - 0.10, -0.13, 0, "YXZ")) }, rise: V(1.4, 3.2, 0),
    gaze: { shut: [16, 10, -0.42], open: [16, 12.8, -0.30, -0.16] }, eye: { x: 0, y: mid + 0.4, pitch: 0.2 }, smoke: { h: 20, w: 11.4, x: 0, y: 3.3 }, back: V() }; },
};

function smudge() { const c = document.createElement("canvas"); c.width = 384; c.height = 280; const g = c.getContext("2d"); let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.translate(192, 140); // 捻过的地方蹭出来的一片黑，顺着来回的方向拖开
  for (let i = 0; i < 260; i++) { const k = rnd(), a = (rnd() - 0.5) * 1.1, r = 16 + rnd() * 96 * k; g.save(); g.translate((rnd() - 0.5) * 46, (rnd() - 0.5) * 96 * (0.4 + k)); g.rotate(a); g.fillStyle = `rgba(${10 + rnd() * 16},${9 + rnd() * 12},${8 + rnd() * 10},${0.03 + 0.09 * (1 - k)})`; g.beginPath(); g.ellipse(0, 0, 5 + rnd() * 15, r * 0.42, 0, 0, 7); g.fill(); g.restore(); } return c; }
export async function mount(kit) {
  const { calm, host, bar, lighterB, setB } = kit;
  link(line, calm); warm();
  // 每一款各记各的：拆到哪一步、抽了几根、外观怎么改的
  const all = kit.load() || {}, packs = all.packs || (all.cfg ? { queen: { cfg: all.cfg, stage: all.stage, gone: all.gone } } : {}); let th = THEMES[opening(all)]; use(th.id); const mine = () => packs[th.id] || {};
  const wear = (t) => {
    const v = { ...t.LOOK, ...codes(), ...packs[t.id]?.cfg, ...t.FIXED };
    if (!FILMS.some((f) => f[0] === v.film)) v.film = t.LOOK.film; if (t.strip?.more && !sealOf(t, v.tape)) v.tape = "theme"; // 存着的是以前的金银红：没有这一条就用默认的
    return v;
  };
  let cfg = wear(th), book = originals(th);

  /* 场景：world 跟着镜头俯仰（桌子、背景、桌上的东西、主灯都在里面），root 是盒子自己转 */
  // three 不管你写没写 alpha: false，自己要来的画布都是半透明的，系统每帧要把整屏跟后面的底混一遍。自己要一张真不透明的交给它
  const sheer = { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" }, blank = document.createElement("canvas"), renderer = new THREE.WebGLRenderer({ ...sheer, canvas: blank, context: blank.getContext("webgl2", sheer) }), canvas = renderer.domElement, P = painter(renderer), U = unpacker(renderer, P), noise = noises(renderer, P);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 4, 140);
  const fonts = (t) => Promise.all([codeFonts(), t.titleFile && titleFont(t)]);
  let [env, set, slopes, first] = await Promise.all([
    light(renderer, P, U), buildSet(renderer, scene, P, noise.stone), U.slopes("film-d"),
    prepareLook(renderer, U, th, cfg, book, fonts, { sheet: true, tape: true }),
  ]);
  kit.step?.(90);
  host.append(canvas); const world = set.world, root = new THREE.Group(), pack = new THREE.Group(), guts = new THREE.Group(), hand = new THREE.Group(), GY = KEY.y - GROUND;
  scene.environment = env.texture; set.dress(th.set); scene.add(hand); world.add(root); root.add(pack); pack.add(guts); pack.position.y = -H / 2; set.U.uKey.value.y = GY;
  const sun = new THREE.PointLight(0xfff3e4, 0, 0, 2), fire = new THREE.PointLight(0xff9a42, 0, 0, 1.6), ember = new THREE.PointLight(0xff5a20, 0, 2.6, 1.8); sun.position.copy(KEY); world.add(sun, fire, ember); const stove = warmer(renderer, scene, [sun, fire, ember]);
  const mesh = (g, m, p = pack) => { const o = new THREE.Mesh(g, m); p.add(o); return o; }, paper = (c, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, vertexColors: true, ...extra });

  /* 烟盒 */
  const print = printMaterial(), PU = print.userData.u, inner = paper(0xffffff), edge = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.9 }), frameM = paper(0xffffff);
  const T = 0.035, gap = -0.0006, dark = (depth) => (p, y) => clamp(1 - (H - y - depth) * 0.16, 0.28, 1), low = (p) => cut(p.z) - gap, high = (p) => cut(p.z) + gap;
  const body = mesh(shell({ y0: () => 0, y1: low }), print); mesh(wall({ inset: T, y0: () => T, y1: low, inside: true, shade: dark(0.8) }), inner, guts); mesh(rim({ a: 0, b: T, y: low }), edge);
  const lid = new THREE.Group(), lidIn = new THREE.Group(); lid.position.set(0, cut(-D / 2), -D / 2); lidIn.position.copy(lid.position).negate(); lid.add(lidIn); pack.add(lid); const lidGuts = new THREE.Group(); lidIn.add(lidGuts);
  const lidOut = mesh(shell({ y0: high, y1: () => H, top: true }), print, lidIn); mesh(wall({ inset: T, y0: high, y1: () => H - T, inside: true, capTop: true, shade: (p, y) => 1 - 0.12 * (y - cut(p.z)) }), inner, lidGuts); mesh(rim({ a: 0, b: T, y: high, up: false }), edge, lidIn);
  // 内框前面的缺口、锡纸撕口：有的款要挖深一点，烟嘴上的图案才露得全。换款的时候跟着重裁
  const leaves = () => { const top = frameTop(th.scoop), torn = tear(th.scoop), fr = { fine: true, skip: onBack }; return [wall({ inset: 0.045, y0: () => 3, y1: top, ...fr }), wall({ inset: 0.075, y0: () => 3, y1: top, inside: true, shade: dark(0.4), ...fr }), rim({ a: 0.045, b: 0.075, y: top, ...fr }), wall({ inset: 0.085, y0: () => 0.05, y1: torn, fine: true, shade: dark(0.5) }), wall({ inset: 0.085, y0: torn, y1: () => H - 0.3, fine: true, capTop: true })]; };
  let scooped = th.scoop; const cuts = leaves(), leaf = [mesh(cuts[0], frameM, guts), mesh(cuts[1], inner, guts), mesh(cuts[2], edge, guts)], recut = () => { if (scooped === th.scoop) return; scooped = th.scoop; leaves().forEach((g, i) => { leaf[i].geometry.dispose(); leaf[i].geometry = g; }); };
  // 锡纸：铝箔裱在薄纸上。折面来自贴图，细菱格压纹在着色器里直接算（不糊、不占体积）
  const emboss = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replace("mapN.xy *= normalScale;", `mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${SHEET_W.toFixed(2)}, ${SHEET_H.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`)); };
  const foilM = new THREE.MeshStandardMaterial({ color: 0xf6f8fb, metalness: 1, roughness: 1, normalScale: new THREE.Vector2(1.25, 1.25), envMapIntensity: 2.0, side: THREE.DoubleSide, vertexColors: true }), flapM = foilM.clone(); flapM.transparent = flapM.forceSinglePass = true; foilM.onBeforeCompile = flapM.onBeforeCompile = emboss;
  leaf.push(mesh(cuts[3], foilM, guts), mesh(cuts[4], flapM, guts)); const flap = leaf[4];
  // 塑封：上下两截热缩膜，中间一圈拆封带
  const film = filmMaterials(slopes), tapeY = H - 2.03, half = (o, rows) => mesh(wall({ inset: -0.014, fine: true, rows, ...o }), film());
  const wrapTop = half({ y0: () => tapeY - 0.05, y1: () => H + 0.014, capTop: true }, 12), wrapBot = half({ y0: () => -0.014, y1: () => tapeY - 0.05, capBottom: true }, 26);
  const tapeM = new THREE.MeshStandardMaterial({ color: 0xe9edf2, metalness: 0.7, roughness: 0.18, transparent: true, opacity: 0.88, side: THREE.DoubleSide, forceSinglePass: true }), bandG = band(tapeY, 0.13, -0.02), tailG = new THREE.PlaneGeometry(2.4, 0.13, 24, 1), tape = mesh(bandG, tapeM), tail = mesh(tailG, tapeM); tail.visible = false; let own = null; // own：主题自己印的那条
  wrapTop.renderOrder = wrapBot.renderOrder = 3; tape.renderOrder = tail.renderOrder = 4;
  // 二十支，7 · 6 · 7
  const cigSide = foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 })), endA = new THREE.MeshStandardMaterial({ roughness: 0.92, normalScale: new THREE.Vector2(0.8, 0.8) }), endB = new THREE.MeshStandardMaterial({ roughness: 0.72, vertexColors: true }), TOP = filterCap(CR, CL / 2), LEAF = leafEnd(CR, -CL / 2), cigG = capped(new THREE.CylinderGeometry(CR, CR, CL, 40, 1, true), TOP, LEAF), cigFine = capped(new THREE.CylinderGeometry(CR, CR, CL, 48, 90, true), TOP, LEAF), heldSide = squeezable(foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 }))), cigs = [], short = new THREE.CylinderGeometry(CR, CR, 5, 40, 1, true).translate(0, (CL - 5) / 2, 0); { const u = short.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - (1 - u.getY(i)) * (5 / CL)); } const cigIn = capped(short, TOP); // 插在盒里时下半截和底下那头看不见，不画
  const COAT = [cigSide, endA, endB]; [7, 6, 7].forEach((n, r) => { for (let i = 0; i < n; i++) { const c = mesh(cigIn, COAT, guts); c.home = V((i - (n - 1) / 2) * CR * 2.006, 0.06 + CL / 2, (1 - r) * 0.652); c.position.copy(c.home); c.row = r; c.col = i; cigs.push(c); } });
  let nest = { parent: guts, geo: cigIn, out: cigG, fine: cigFine, coat: COAT }, way = WAYS.box, crate = null, roll = null; // nest：烟插在哪、什么形状；crate：扁盒，用到才做；roll：扁盒配的那支烟
  for (const c of cigs) c.std = { p: c.home, row: c.row, col: c.col };
  const face_ = () => { if (crate) return; for (const c of cigs) { c.rotation.set(0, th.faceOut ? (th.faceOut === true ? -Math.PI / 2 : th.faceOut) + Math.sin(c.row * 5.1 + c.col * 2.3) * 0.14 : c.row * 1.7 + c.col * 2.1, 0); c.homeQ = c.quaternion.clone(); } }; face_();
  body.renderOrder = lidOut.renderOrder = -1; // 外壳先画，盖住的就不用再上色

  /* 点着的那支、火苗、火星、烟灰缸；打火机要等贴图 */
  let zip = null, flame = buildFlame(); const candle = flame, size = () => zip?.size || { w: LW, h: LH, d: LD, split: 3.6 }, stick = buildLive(cigSide, endA, TOP, LEAF), sparks = new Sparks(world), crumbs = new Crumbs(world), haze = new Haze(world, noise.cloud); let live = stick; world.add(flame, live.group); const holo = new Holo(world, set.U.uRes); // 烟嘴外面那层屏幕
  const tray = new THREE.Group(); tray.visible = false; tray.position.copy(TRAY); world.add(tray); // 模型在第二批里做
  const ashM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), lump = ashLump(), bits = Array.from({ length: 13 }, (_, i) => { const b = new THREE.Mesh(lump, ashM); b.v = V(); b.big = i < 6; b.visible = false; world.add(b); return b; });

  /* 印刷。准备时不改正在显示的材质，替换时才归还旧图。 */
  const replace = (m, k, t) => { free(m[k]); m[k] = t; m.needsUpdate = true; };
  function applyLook(q) {
    if (q.coffret) return fitCoffret(q.coffret);
    glare.value = th.glare || 1; gild.value = th.gild || 0;
    if (q.sheet) {
      replace(print, "map", q.sheet[0]); free(PU.uPlate.value); PU.uPlate.value = q.sheet[1];
    }
    PU.uFilm.value = FILMS.findIndex((f) => f[0] === cfg.film); PU.uAmt.value = cfg.amt * 1.5; PU.uTrim.value = th.whole ? 1 : 0;
    if (q.cig) {
      replace(cigSide, "map", q.cig[0]); replace(cigSide, "metalnessMap", q.cig[1]);
      cigSide.roughnessMap = cigSide.bumpMap = cigSide.metalnessMap;
      replace(endB, "map", q.leaf); live.dress(endB);
      const pop = !!th.capsule?.pop, beads = !!th.capsule && (!pop || cfg.tip === "theme"); const screen = beads && !!th.capsule.holo; loaded(live.rodM, beads, beads && pop, screen); loaded(heldSide, beads, beads && pop, screen); if (screen) { bead.uGlow.value.set(th.capsule.bare); holo.dress(th.capsule); } holo.fits = screen; // 换了别的烟嘴纸，印着的那罐就没了，也不用变
      for (const k of ["map", "metalnessMap", "roughnessMap", "bumpMap"]) heldSide[k] = th.capsule ? cigSide[k] : null;
      heldSide.needsUpdate = true;
    }
    if (q.foil) { replace(foilM, "map", q.foil); flapM.map = q.foil; flapM.needsUpdate = true; }
    if (q.neck) {
      replace(frameM, "map", q.neck); replace(frameM, "metalnessMap", q.frame);
      frameM.roughnessMap = q.frame;
    }
    if ("seal" in q) {
      own?.drop(); own = q.seal;
      Object.assign(tape, { geometry: own?.geo || bandG, material: own?.m || tapeM });
      Object.assign(tail, { geometry: own?.pull || tailG, material: own?.m || tapeM });
      if (!own) tapeM.color.set({ gold: 0xf0cd78, silver: 0xe9edf2, red: 0xc8202c }[cfg.tape]);
    }
    wake();
  }
  // 扁盒这一款：盒子、纸、细烟都换成它自己的，标准盒那套先收起来，图也还掉，手机才放得下。
  function fitCoffret(q) {
    if (q.skin) {
      crate?.drop(); crate = buildCoffret(q); root.add(crate.root); crate.root.position.y = GROUND; world.add(crate.desk); crate.desk.position.y = GROUND; pack.visible = false;
      set.U.tSlab.value = q.stone; way = WAYS.coffret(slimKit()); TRAY.copy(way.tray); stow();
      crate.reset(mine().pages);
    }
    PU.uFilm.value = FILMS.findIndex((f) => f[0] === cfg.film); PU.uAmt.value = cfg.amt * 1.5; holo.fits = false;
    if (q.side) {
      roll?.drop(); const [map, orm, high] = q.side, std = { roughness: 1, metalness: 1, map, metalnessMap: orm, roughnessMap: orm, bumpMap: high, bumpScale: 1.1 };
      const sideM = slender(foiled(new THREE.MeshStandardMaterial(std)), false), plugM = new THREE.MeshStandardMaterial({ color: 0xd8d4cb, roughness: 0.95 }), leafM = new THREE.MeshStandardMaterial({ roughness: 0.72, vertexColors: true, map: q.leaf });
      const leaf = leafEnd(way.CR, -way.CL / 2), geo = capped(way.body, way.plug, leaf), skins = creased(geo, way.body), own = buildLive(sideM, plugM, way.plug, leaf, way); slender(own.rodM); own.dress(leafM);
      // 灭烟时切下来飞走的那一小截：自己带着火、灰和一点黑纸，切口朝上。爪子和烟放下以后的影子也在这里
      const SNIP = 3.2, scrap = new THREE.CylinderGeometry(way.CR, way.CR, SNIP, 40, 50, true), face = leafEnd(way.CR, -SNIP / 2).rotateX(Math.PI), none = new THREE.BufferGeometry(), dusk = Object.assign(leafM.clone(), { color: new THREE.Color(0.22, 0.2, 0.18) }), chip = buildLive(sideM, dusk, face, none, { CL: SNIP, CR: way.CR, MAX: SNIP - 0.4, body: scrap }), claws = buildClaws(), under = shade(way.CL, way.CR * 2);
      { const uv = scrap.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 0.1 + uv.getY(i) * SNIP / way.CL); } slender(chip.rodM); chip.dress(leafM); chip.long = SNIP; world.add(chip.group, claws.group, under);
      roll = { live: own, sideM, chip, claws, under, drop() { claws.drop(); under.removeFromParent(); under.geometry.dispose(); under.material.dispose(); chip.group.removeFromParent(); own.group.removeFromParent(); own.group.add(chip.group); own.group.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) m?.dispose?.(); }); geo.dispose(); for (const [g] of skins) g.dispose(); for (const m of [sideM, plugM, leafM]) m.dispose(); discard([q.side, q.leaf]); roll = null; } };
      world.remove(live.group); live = own; live.group.visible = false; world.add(live.group);
      nest = { parent: crate.bed, geo, out: geo, fine: geo, coat: [sideM, plugM, leafM] };
      for (const [i, c] of cigs.entries()) { [c.skin, c.twirl] = skins[i % skins.length]; c.cig = true; c.spot = crate.homes[i]; c.home = c.spot.p; c.row = c.spot.row; c.col = c.spot.col; c.homeQ = crate.laid.clone(); }
      restoreSlots(mine()); showSlots(stage >= 3); crate.film.root.visible = stage < 1; // 没拆的盒子一进来就套着膜
    }
    wake();
  }
  // 换回标准盒。
  function unfit() {
    if (!crate) return;
    for (const c of cigs) { delete c.skin; guts.add(c); c.home = c.std.p; c.row = c.std.row; c.col = c.std.col; show_(c, true); } // 被纸盖住时藏起来的烟，要在这里放出来。别的盒不走 veil，不放的话换过去开盖就是空的
    nest = { parent: guts, geo: cigIn, out: cigG, fine: cigFine, coat: COAT }; world.remove(live.group); live = stick; live.group.visible = false; world.add(live.group);
    roll?.drop(); crate.drop(); crate = null; set.U.tSlab.value = null; set.U.uLid.value.set(0, 0, 0, 0); pack.visible = true; way = WAYS.box; TRAY.copy(way.tray);
  }
  // 标准盒的印张、烟纸、锡纸收起来：看不见的图不占显存，换回去的时候本来就要重印。
  function stow() {
    for (const [m, ks] of [[print, ["map"]], [cigSide, ["map", "metalnessMap"]], [endB, ["map"]], [foilM, ["map"]], [frameM, ["map", "metalnessMap"]]]) for (const k of ks) if (m[k]) { free(m[k]); m[k] = null; m.needsUpdate = true; }
    cigSide.roughnessMap = cigSide.bumpMap = frameM.roughnessMap = flapM.map = null; flapM.needsUpdate = true; for (const k of ["map", "metalnessMap", "roughnessMap", "bumpMap"]) heldSide[k] = null; heldSide.needsUpdate = true;
    free(PU.uPlate.value); PU.uPlate.value = null; own?.drop(); own = null;
  }
  // 连点颜色时合并尚未开始的重绘，不让旧图在新图之后覆盖回来。
  let updating, dirty = false, applied = { ...cfg }, syncPanel;
  function ink() {
    dirty = true;
    return updating ||= repaint().finally(() => { updating = null; });
  }
  async function repaint() {
    while (dirty) {
      dirty = false;
      const next = { ...cfg }, parts = changes(applied, next);
      if (crate) { applied = next; keep(); continue; } // 扁盒没有要现印的，盒子绝不在手里拆了重做
      const reuse = plain(th, applied) && plain(th, next) ? print.map : null;
      try {
        const q = await prepareLook(renderer, U, th, next, book, fonts, parts, reuse);
        if (dirty) { q.drop(); continue; }
        applyLook(q); applied = next;
      } catch (e) {
        if (dirty) continue;
        // 保留独立调节的覆膜和音量，只撤回未能完成绘制的选项。
        for (const k of ["base", "tip", "ring", "tape", "liner", "warnF", "warnB", "nf", "nb"]) cfg[k] = applied[k];
        syncPanel?.(); console.warn("外观未能更新", e);
      }
      if (!syncPanel || original(th, cfg)) book.release();
      keep();
    }
  }

  // 打火机、缸和内衬连同贴图先在场景之外组装。任何一项失败，原场景可继续使用。
  let metalEnv = null, plateMaps = null;
  const discardTray = (g, maps) => {
    g.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    discard(maps);
  };
  async function accessories(t, images) {
    const [m, metal, inC, inF, plate, pics, handprint, shades] = await gather([
      light(renderer, P, U, "env-m"), loadLighter(U, t, renderer, P), t.coffret ? null : color("inside-c"), t.coffret ? null : U.mask("inside-f"),
      loadTray(U, t), images.load(false),
      t.capsule && bead.of !== t.id ? color(t.capsule.pop ? "cig-p" : "bead", { srgb: !!t.capsule.pop }) : null, // 捏破以后换上来的图，每个爆珠主题一张
      t.capsule?.shades && !haze.shades ? loadShades() : null,
    ]);
    let lighter, bowl, tips;
    const drop = () => {
      if (lighter) lighter.drop(); else discard(metal);
      if (bowl) discardTray(bowl, plate); else discard(plate);
      discard([m, inC, inF, handprint, tips]);
    };
    try {
      setLogo(pics.logo.img);
      try { lighter = buildLighter(metal, m.texture); bowl = buildTray(t, m.texture, plate); }
      finally { setLogo(null); clearDyes(); }
      const fiber = towTexture(t.hollow && hole);
      tips = [fromCanvas(fiber.color, { up: false }), fromCanvas(fiber.normal, { srgb: false, up: false })];
      for (const x of [metal.map, metal.crown, inC]) if (x) { await frame(); renderer.initTexture(x); }
      return { m, lighter, bowl, plate, inC, inF, tips, handprint, shades, drop };
    } catch (e) { drop(); throw e; }
  }
  function install({ m, lighter, bowl, plate, inC, inF, tips, handprint, shades }) {
    zip?.drop(); metalEnv?.dispose(); metalEnv = m;
    foilM.envMap = flapM.envMap = m.texture; foilM.envMapIntensity = flapM.envMapIntensity = th.bright?.[0] || 0.75;
    for (const x of [cigSide, stick.rod.material, ...(roll ? [roll.sideM, live.rod.material] : [])]) { x.envMap = th.bright ? m.texture : null; x.needsUpdate = true; }
    onPaper.value = th.bright?.[2] ?? 1; pearl.value = th.pearl || 0;
    replace(inner, "map", inC); replace(inner, "metalnessMap", inF); inner.roughnessMap = inF;
    replace(endA, "map", tips[0]); replace(endA, "normalMap", tips[1]);
    foilM.needsUpdate = flapM.needsUpdate = true;
    zip = lighter; { const f = zip.flame || candle; if (f !== flame) { world.remove(flame); world.add((flame = f)); } }
    if (zip.press) zip.strike = () => { sparks.strike(local(zip.spark(V())), local(zip.wick(V())), true); sfx.crownStrike(); }; // 压杆走到位，火石擦一下
    zip.hit = (open, v) => {
      if (zip.press) { // 压到底就着，松手弹回来就灭
        if (open) { if (!cg.flameGo) sfx.crownCatch(); cg.flameGo = 1; }
        else { douse(); cg.flame = 0; zip.heat(now(), 0); sfx.crownReturn(v); }
        paint(); return;
      }
      if (open) return zip.voice ? sfx.cling(v) : sfx.zipStop(v);
      if (cg.flameGo) { douse(); sfx.snuff(); paint(); }
      cg.flame = 0;
      zip.voice ? sfx.clingShut(v) : sfx.zipShut(v);
    };
    zip.group.visible = false; world.add(zip.group);
    discardTray(tray, plateMaps); plateMaps = plate; tray.clear(); tray.add(bowl); tray.userData = { ...bowl.userData };
    haze.u.uTint.value.fromArray(th.set.smoke || [1, 1, 1]);
    if (th.capsule) {
      const { u, y, w, h, at } = th.capsule;
      if (handprint) { handprint.wrapS = THREE.RepeatWrapping; free(bead.tP.value); bead.tP.value = handprint; bead.of = th.id; }
      bead.uBox.value.set(u, y / 2285, w / 640, h / 2285);
      bead.uAt.value.set(CL / 2 - at, Math.sin(u * 2 * Math.PI), Math.cos(u * 2 * Math.PI));
      if (shades) {
        haze.shades = new Shades(world, shades);
        try { haze.shades.warm(set, cam); }
        catch (e) { haze.shades.clear(); console.warn("墨烟预热未完成", e); }
        finally { renderer.setRenderTarget(null); }
      }
    }
  }
  async function compile() {
    // 预编译只是为了首帧流畅。失败时回到逐材质首次绘制，不能把已换好的主题报成下载失败。
    try {
      renderer.setRenderTarget(set.full);
      let done;
      if (crate) pack.removeFromParent(); // 扁盒用不上标准盒那十几份着色器，别拖着开场（它们的图也已经还掉了，编出来是坏的）
      try {
        if (renderer.extensions.has("KHR_parallel_shader_compile")) done = renderer.compileAsync(scene, cam);
        else renderer.compile(scene, cam);
      }
      finally { renderer.setRenderTarget(null); if (crate) root.add(pack); }
      await done;
    } catch (e) { if (!dead) console.warn("着色器预编译未完成", e); }
  }
  // 编好了还不算完，藏着的东西得真画过一遍，头一回露面才不顿（warm.js）。趁画面停着的时候一样一样来，手一动就先让开。
  const warmUp = () => {
    let seen = -1;
    const idle = async () => {
      for (;;) {
        if (dead) return false;
        if (!acting && !pending && !down && !document.hidden && seen === tickN) return true; // pending：正等第二击，这时候占着手机会错过双击
        seen = tickN; await new Promise((ok) => setTimeout(ok, 300)); // 停稳了再开始
      }
    };
    stove.run({ samples: set.full.samples, idle, skip: [...(crate ? [pack] : []), ...(holo.fits ? [] : [holo.o])],
      first: [root, ...(crate ? [crate.desk] : []), ...(zip ? [zip.group] : []), tray, live.group], front: [haze.line, crumbs.o, sparks.o, ...live.fluff],
      apart: [[haze.cloud, {}], ...(haze.shades ? [[haze.shades.ink, { type: THREE.UnsignedByteType, depthBuffer: true }]] : [])], // 吐的烟和墨不直接画进画面，各有各的小图（stage.js 的 mist、wet）
      extra: [[nest.out, nest.coat], ...(th.capsule ? [[nest.fine, [heldSide, endA, endB]]] : [])], last: () => renderer.initRenderTarget?.(set.mist) }).catch((e) => { if (!dead) console.warn("暖机未完成", e); });
  };
  // 第二批：盒内、打火机、烟灰缸。先编好着色器，第一次开盖和点烟才不会卡。
  const inside = { cig: true, foil: true, neck: true };
  const rest = once(async () => {
    const [[foilN, foilO], [paperN, paperO], q, gear] = await gather([
      U.relief("foil-d"), U.relief("board-d"), prepareLook(renderer, U, th, cfg, book, fonts, inside), accessories(th, book),
    ]);
    kit.step?.(96); free(paperO); paperN.repeat.set(SHEET_W / 3.41, SHEET_H / 3.41);
    for (const m of [foilM, flapM]) Object.assign(m, { normalMap: foilN, roughnessMap: foilO });
    Object.assign(inner, { roughness: 1, metalness: 1, normalMap: paperN, normalScale: new THREE.Vector2(0.5, 0.5) });
    Object.assign(frameM, { roughness: 1, metalness: 1, normalMap: paperN, normalScale: new THREE.Vector2(0.3, 0.3) });
    applyLook(q); install(gear); book.release();
    for (const x of new Set([cigSide.map, cigSide.roughnessMap, cigSide.bumpMap])) if (x) renderer.initTexture(x); // 烟一开始压在纸底下没画过，先把贴图送进去，掀开时才不会卡
    kit.step?.(98); await compile(); ready = true;
    if (stage >= 2 && !lidGo && !acting) { pop(true); way.gaze ? face(true) : (goal.pitch = 0.42); }
    paint(); wake(); warmUp();
  });

  async function change(id, signal) {
    if (!Object.hasOwn(THEMES, id) || !canTour() || signal?.aborted) return;
    cancelInput();
    if (id === th.id) return fresh();
    acting = true; paint();
    const next = THEMES[id], images = originals(next);
    try {
      await cancellable(Promise.all([rest(), updating]), signal);
      if (signal?.aborted) return;
      keep();
      const look = wear(next);
      const preparing = staging(id, signal, () => gather([
        light(renderer, P, U), color("cave", { mips: false }),
        prepareLook(renderer, U, next, look, images, fonts, { ...inside, sheet: true, tape: true }),
        accessories(next, images),
      ])).finally(() => images.release());
      const batch = await cancellable(preparing, signal);
      if (!batch || signal?.aborted || dead) { discard(batch); return; }
      // 到这里所有网络请求、解码和印刷都已成功。同步替换，画面上没有半个旧主题。
      const [e, sky, q, gear] = batch;
      book.release(); book = images; th = next; use(id); cfg = look; applied = { ...look };
      env.dispose(); env = e; scene.environment = e.texture; set.dress(th.set, sky);
      if (!th.coffret) unfit(); recut(); applyLook(q); install(gear); face_();
      const st = restoreSlots(mine());
      setStage(st); mood(0); dim = 0; still();
      Object.assign(goal, { yaw: stance(st >= 2)[0], pitch: stance(st >= 2)[1], zoom: 1 });
      Object.assign(view, goal); lid.rotation.x = -lidAt * 2.15;
      edge.color.setScalar(0.03 + 0.93 * lidAt); guts.visible = lidGuts.visible = lidAt > 0;
      Object.assign(shot, want()); keep();
      await cancellable(compile(), signal);
      if (!dead) warmUp();
    } finally {
      acting = false; paint(); wake();
    }
  }

  /* 镜头和动作 */
  const view = { yaw: -0.42, pitch: 0.13, zoom: 1 }, goal = { ...view }, vel = { yaw: 0, pitch: 0 }, shot = { h: 0, w: 0, x: 0, y: 0 }, pad = { t: 0, b: 0 };
  const gaze = (open) => way.gaze[open ? "open" : "shut"];
  const stance = (open) => (way.gaze ? [gaze(open)[2], way.eye.pitch] : [-0.42, open ? 0.42 : 0.13]), face = (open) => { const [y, p] = stance(open), round = 2 * Math.PI; goal.yaw = y + Math.round((view.yaw - y) / round) * round; goal.pitch = p; if (way.gaze) { glide = true; vel.yaw = vel.pitch = 0; } }; // 盒子停下来时朝哪、镜头往下看多少
  // 慢慢起步、慢慢停，中途换目标也不会顿一下。glide：这一下是我们带着转的，手一碰就交还给手
  let glide = false, homing = false; const coast = {}, boxed = () => way.gaze && (mode === "pack" || homing), soft = (o, n, to, dt, w = 5.6) => { const d = o[n] - to, v = coast[n] || 0, c = v + w * d, e = Math.exp(-w * dt); o[n] = to + (d + c * dt) * e; coast[n] = (v - w * c * dt) * e; if (Math.abs(o[n] - to) + Math.abs(coast[n]) > 0.002) return true; o[n] = to; coast[n] = 0; return false; };
  let tour = null, reel = null, mode = "pack", stage = mine().stage || 0, lidAt = 0, lidGo = 0, lidV = 0, lidAim = 0, held = null, acting = false, dragging = false, dead = false, dim = 0, dimGo = 0, away = 0, up = 0, room = { w: 1, h: 1 }, top = Math.min(3, devicePixelRatio || 1), spun = 0, tickN = 0, back = 0, ready = false; const runs = new Set();
  const cg = { lit: false, stubbing: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, p: 0, q: 0, vp: 0, vq: 0, puff: 0, last: 0, inS: null, outS: null, flameS: null, flame: 0, flameGo: 0, shown: false, mouth: 0, spit: 0, off: V(), offGo: V(), tilt: 0, spin: { x: 0, y: 0 } };
  const turned = { yaw: 0, pitch: 0 };
  const clock = frameLoop(tick, () => { if (!dead) P.run(set.last, null); });
  let sheenTimer;
  const now = clock.seconds, wake = () => { if (!dead) clock.wake(); };
  const run = (ms, fn, done, delay = 0) => new Promise((ok) => { runs.add({ t: -delay, ms: calm ? Math.min(ms, 120) : ms, fn, done: () => { done?.(); ok(); } }); wake(); }), wait = (ms) => run(ms, () => {});
  const want = () => { // 要把多大一块装进画面（厘米）、对准哪
    const c = Math.cos(view.pitch);
    if (boxed()) { const [h, w, , x = way.eye.x] = gaze(lidGo > 0.5); return { h, w, x, y: way.eye.y }; }
    if (mode === "smoke") return !cg.shown && zip?.stand ? zip.stand.frame : cg.lit || cg.shown ? way.smoke : { h: 13.4, w: 8.6, x: 0.3, y: 2.0 };
    if (mode === "lighter" && zip.frame) { const f = zip.open ? zip.frame.open : zip.frame.shut; return { h: f.h, w: f.w, x: f.x, y: (GROUND + zip.size.h / 2) * c + f.y }; }
    if (mode === "lighter") return zip.open ? { h: 11.2, w: 9, x: -0.7, y: (GROUND + LH / 2) * c + 1.1 } : { h: 8.6, w: 6.4, x: 0, y: (GROUND + LH / 2) * c };
    if (held) return way.held;
    return { h: H * (1.24 + lidAt * 0.2), w: 7.2, x: -lidAt * Math.sin(view.yaw), y: lidAt * 0.55 + up * 0.5 };
  };
  const qa = new THREE.Quaternion(), XX = V(1, 0, 0), spot = V(), tail_ = () => -way.CL / 2 + live.S.burnt - live.S.ash;
  const afloat = (g, soft = 0) => { // 整根烟都不能插进桌子和烟灰缸：离缸越近，要抬得越高，到缸沿正上方时刚好过得去
    live.gravity();
    const { reach = 0, rim = 0 } = tray.visible ? tray.userData : {}, a = tail_() - 0.2, b = way.CL / 2, N = 28;
    const short = (i) => { live.middle(a + ((b - a) * i) / N, spot).applyQuaternion(g.quaternion).add(g.position); const d = Math.sqrt((spot.x - tray.position.x) ** 2 + (spot.z - tray.position.z) ** 2), t = clamp((reach + way.CR + 1.5 - d) / 1.5, 0, 1); return GROUND + 0.06 + way.CR + (rim ? (rim + 0.06) * t * t * (3 - 2 * t) : 0) - spot.y; }; // 这一点还差多少才让得开
    let up = -Infinity, at = 0; for (let i = 0; i <= N; i++) { const k = short(i); if (k > up) { up = k; at = i; } }
    // 差得最多的那一点常常落在两个取样点当中，烟一动就在几个点之间跳，整支跟着一抖一抖（高罐子最明显）。在它左右再细找，找到真正的最高处
    let lo = Math.max(0, at - 1), hi = Math.min(N, at + 1); for (let n = 0; n < 12; n++) { const d = (hi - lo) / 3, l = short(lo + d), r = short(hi - d); up = Math.max(up, l, r); if (l < r) lo += d; else hi -= d; }
    up = Math.abs(up) < soft ? (up + soft) ** 2 / (4 * soft) : Math.max(0, up); // soft：快碰到时先慢慢抬起来，不是碰到了才猛地一抬
    g.position.y += up; };
  const spin = (dx, dy) => { held.quaternion.premultiply(qa.setFromAxisAngle(UP, dx)).premultiply(qa.setFromAxisAngle(XX, dy)); };
  function tick(t, dt) {
    if (dead) return false;
    const physical = physicsTime(dt);
    let on = false;
    for (const r of [...runs]) {
      r.t += dt;
      if (r.t >= r.ms - 1e-6) { r.fn(1); runs.delete(r); r.done(); }
      else if (r.t >= 0) r.fn(r.t / r.ms);
      on = true;
    }
    if (tour) { advanceTour(t); on = true; }
    // 小步推进惯性和碰撞，视角跟随、热量和分段动画均按前台时间走。
    for (let n = Math.ceil(physical / 16.7), h = physical / n; n--; ) {
      if (held && !acting) {
        const w = cg.spin;
        if (!dragging && Math.abs(w.x) + Math.abs(w.y) > 0.00002) {
          spin(w.x * h, w.y * h); const f = (held.paper ? 0.984 : 0.9955) ** h; w.x *= f; w.y *= f; on = true;
        }
      } else if (!dragging && mode !== "smoke") {
        goal.yaw += vel.yaw * h; goal.pitch += vel.pitch * h;
        const f = 0.994 ** h; vel.yaw *= f; vel.pitch *= f;
      }
      goal.pitch = clamp(goal.pitch, -1.25, 1.42);
      if (zip?.group.visible && zip.step(h)) on = true;
      if ((sparks.o.visible || sparks.p.length) && sparks.step(h)) on = true;
      if (crumbs.step(h)) on = true;
    }
    const k = 1 - Math.exp(-dt / (dragging ? 28 : 95)); if (dragging || tour) glide = false; for (const n in view) { if (glide && n !== "zoom") { if (soft(view, n, goal[n], dt / 1000)) on = true; continue; } const d = goal[n] - view[n]; if (n !== "zoom") coast[n] = 0; if (Math.abs(d) > 0.0004) { view[n] += d * k; on = true; } else view[n] = goal[n]; }
    { const w = ((Math.abs(view.yaw - turned.yaw) + Math.abs(view.pitch - turned.pitch)) * 16.7) / Math.max(dt, 4); Object.assign(turned, { yaw: view.yaw, pitch: view.pitch }); spun = w > spun ? spun + (w - spun) * 0.7 : spun + (w - spun) * (1 - Math.exp(-dt / 150)); shine.value = 1 / (1 + (spun / 0.022) ** 2); if (shine.value < 0.995) on = true; else shine.value = 1; } // 转多快：反光跟着散开、收拢
    if (Math.abs(lidGo - lidAt) + Math.abs(lidV) > 0.006) { // 盒盖：约 0.2 秒掀开或合上，碰到的那一下才出声。扁盒的盖子又宽又长，慢一倍，手带起来也是先慢后快
      on = true; for (let n = Math.ceil(physical / 9), h = physical / 1000 / n; n--; ) { const was = lidAt; if (crate) lidAim += (lidGo - lidAim) * (1 - Math.exp(-h / 0.12)); lidV += (lidGo ? (crate ? (lidAim - lidAt) * 74 - lidV * 15 : (1 - lidAt) * 190 - lidV * 17) : crate ? (lidAim - lidAt) * 62 - lidV * 8 : -lidAt * 130 - lidV * 9) * h; lidAt += lidV * h; if (crate) { if (lidGo && was < 0.97 && lidAt >= 0.97) sfx.coverStop(lidV); } /* 扁盒的盖子是被折缝慢慢拉住的，不会撞过头，快到头就算到 */ else if (lidGo && was < 1 && lidAt >= 1 && lidV > 0.8) sfx.lidStop(lidV); if (lidAt < 0) { lidAt = 0; if (lidV < (crate ? -0.2 : -0.8)) crate ? sfx.coverShut(-lidV) : sfx.lidShut(-lidV); lidV *= -0.16; } }
    } else { lidAt = lidAim = lidGo; lidV = 0; } lid.rotation.x = -lidAt * 2.15; edge.color.setScalar(0.03 + 0.93 * Math.min(1, lidAt * 6)); guts.visible = lidGuts.visible = lidAt > 0.002 || lidGo > 0.5; if (crate) { crate.moveLid(lidAt); crate.show(guts.visible); const goal_ = held?.paper ? 1 : 0, d = goal_ - crate.lift.value; if (Math.abs(d) > 0.004) { crate.lift.value += d * (1 - Math.exp(-dt / 160)); on = true; } else crate.lift.value = goal_; if (tray.userData.wine && tray.visible) { tray.userData.wine.step(dt / 1000); } if (crate.breathe(Math.min(physical, 50) / 1000)) on = true; }
    { const b = held ? 1 : 0; if (Math.abs(b - back) > 0.002) { back += (b - back) * (1 - Math.exp(-dt / 240)); on = true; } else back = b; }
    const g = want(), q = shot.h ? 1 - Math.exp(-dt / 260) : 1;
    // 盒盖打开后重心偏向背面，环绕时横移要跟上转角，否则边缘会出画。
    if (tour && lidGo) shot.x = g.x;
    for (const n in shot) { if (boxed() && q < 1) { if (soft(shot, n, g[n], dt / 1000)) on = true; continue; } coast[n] = 0; const d = g[n] - shot[n]; if (Math.abs(d) > 0.002) { shot[n] += d * q; on = true; } else shot[n] = g[n]; }
    if (Math.abs(dimGo - dim) > 0.002) { dim += (dimGo - dim) * (1 - Math.exp(-dt / 320)); on = true; } else dim = dimGo;
    if (zip?.flow && zip.group.visible) zip.flow(calm ? 0 : now());
    if (smoulder(dt, dt / 1000)) on = true;
    if (holo.step(t, dt, calm)) on = true;
    const more = on || dragging;
    // 只有端详这只打火机时才低频更新清漆。火焰和手势沿用正常帧率。
    if (sheenTimer != null) { clearTimeout(sheenTimer); sheenTimer = null; }
    if (!more && mode === "lighter" && zip.flow && !calm) sheenTimer = setTimeout(wake,100);
    tickN++; draw(!more || tickN % (mode === "smoke" && !acting ? 3 : 2) === 0); // 停下那帧一定画倒影
    kit.beat?.(t);
    return more;
  }
  const tmp = V(), tip = V(), qw = new THREE.Quaternion(), local = (v) => world.worldToLocal(v);
  // 扁盒翻开的盖子也要落影子：从合页到外沿的一片，跟着开合和转角走
  function lidShadow() {
    const a = view.yaw - crate.hinge * 114 * Math.PI / 180, x = -BOX.depth / 2, z = BOX.height / 2 - BOX.lid, c = Math.cos(view.yaw), s = Math.sin(view.yaw), L = BOX.depth / 2, u = Math.cos(a), v = -Math.sin(a), k = BOX.lid / 2;
    const hx = root.position.x + x * c + z * s, hz = root.position.z - x * s + z * c; // 合页在桌面上的位置；盖子沿 (u, v) 伸出去
    set.U.uLid.value.set(hx + u * L - v * k, hz + v * L + u * k, root.visible ? L : 0, k); set.U.uLidTurn.value.set(Math.cos(a), Math.sin(a), 0.04, up);
  }
  const AT = new Float64Array(24), aside = () => { // 盖子往左翻出去，盒子往右让，照镜头里看到的大小算，两边留一样宽
    const a = Math.min(1, lidAt), y = view.yaw, x = BOX.depth / 2, z = BOX.height / 2, r = a * 114 * DEG, cp = Math.cos(view.pitch), sp = Math.sin(view.pitch), far = cam.position.z || 50; let go = 0;
    for (let i = 0; i < 6; i++) { const t = i > 4 ? BOX.lid : 0, u = i > 3 ? -x + BOX.depth * Math.cos(r) - t * Math.sin(r) : i === 1 || i === 2 ? x : -x, v = i > 3 ? z - BOX.lid + BOX.depth * Math.sin(r) + t * Math.cos(r) : i < 2 ? -z : z; for (let n = 0; n < 2; n++) { AT[i * 4 + n * 2] = u * Math.cos(y) + v * Math.sin(y); AT[i * 4 + n * 2 + 1] = far - ((v * Math.cos(y) - u * Math.sin(y)) * cp + (n ? GROUND + BOX.width : GROUND) * sp); } } // 盒子四角、盖子外沿两角，上下各一
    for (let n = 0; n < 3; n++) { let lo = Infinity, hi = -Infinity; for (let i = 0; i < 24; i += 2) { const e = (AT[i] + go) / AT[i + 1]; if (e < lo) lo = e; if (e > hi) hi = e; } go -= ((lo + hi) / 2) * far; }
    return a * go; };
  // 下面那层只从缝里露一丝，一丝里全是银环的亮点。头顶和左右三支都在，它就不画
  const above = new Set(), settled = (c) => !c.gone && c.visible && c.parent === nest.parent && c.position.distanceToSquared(c.home) < 0.01;
  const show_ = (c, on) => { c.veiled = !on; c.traverse((o) => { o.layers.mask = on ? 1 : 0; }); };
  const veil = (c) => { const on = crate.hides(c) || (c.row === 1 && settled(c) && above.has(c.col - 1) && above.has(c.col) && above.has(c.col + 1)); if (!!c.veiled !== on) show_(c, !on); }; // 整支被纸盖住就不画，不然银嘴的亮点会从纸上漏出来
  // 细烟的棉芯陷在银嘴的管口里 0.5 毫米，要从上面斜过 0.17 才看得进去，平时一点都露不出来，那一片就不画。盒子竖着、world 只绕 x 转，所以比镜头和管口的高低就够了
  const headless = () => crate && cam.position.y * Math.cos(view.pitch) + cam.position.z * Math.sin(view.pitch) - GROUND - (BOX.width + way.CL) / 2 < cam.position.z * 0.14;
  // 倒影里的盒子倒着往下伸，开口通常早就伸出画面了。开口以下有外壳挡着，看得到里面的视线一定从朝镜头的那几面墙的开口上边穿过去。所以只看这几面墙、开口以上那一截：都在画面同一边的外头，里面的东西就不进倒影
  const sunk = () => { if (crate) return false; const a = view.yaw, p = view.pitch, k = Math.tan((cam.fov * Math.PI) / 360) / cam.zoom, out = [0, 0, 0]; let n = 0; const ex = cam.position.x - root.position.x, ez = cam.position.z * Math.cos(p) - cam.position.y * Math.sin(p) - root.position.z, lx = ex * Math.cos(a) - ez * Math.sin(a), lz = ex * Math.sin(a) + ez * Math.cos(a); for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) for (const h of [cut(D / 2) - 0.1, H + 12]) { if (Math.sign(x) * lx < W / 2 && Math.sign(z) * lz < D / 2) continue;
    const X = root.position.x + x * Math.cos(a) + z * Math.sin(a), Y = 2 * GROUND - (root.position.y - H / 2 + h), Z = root.position.z + z * Math.cos(a) - x * Math.sin(a), far = cam.position.z - (Y * Math.sin(p) + Z * Math.cos(p)), up_ = Y * Math.cos(p) - Z * Math.sin(p) - cam.position.y, lim = far * k * 1.02; if (far < 4) return false; n++; if (up_ < -lim) out[0]++; if (X - cam.position.x < -lim * cam.aspect) out[1]++; if (X - cam.position.x > lim * cam.aspect) out[2]++; }
    return out.includes(n); };
  function draw(mirror = true) {
    if (crate) { above.clear(); above.add(-1).add(crate.homes.length / 2); for (const c of cigs) if (c.row === 0 && settled(c)) above.add(c.col); cigs.forEach(veil); }
    scene.environmentIntensity = 0.92 - dim * 0.52; if (zip) zip.lit(1 - dim * 0.30); holo.lit(1 - dim * 0.32); if (th.bright) (roll?.sideM || cigSide).envMapIntensity = live.rod.material.envMapIntensity = th.bright[1] * (1 - dim * 0.3); const far = th.set.lamp?.[2] || 1; sun.position.copy(KEY).multiplyScalar(far); set.U.uKey.value.set(sun.position.x, sun.position.y - GROUND, sun.position.z); sun.intensity = 232 * far * far * (1 - dim * 0.72) * (th.set.lamp?.[1] || 1); sun.color.setHex(th.set.lamp?.[0] || 0xfff3e4); set.U.uDim.value = 1 - dim * 0.62; set.back.material.uniforms.uDim.value = 1 - dim * 0.5; root.visible = away < 0.995; root.position.set(-15 * (crate ? 1.4 : 1) * away + way.back.x * back + (way.gaze && lidAt > 0 ? aside() : 0), up, -2 * away + way.back.z * back); root.rotation.y = view.yaw; if (mode === "lighter") zip.group.rotation.set(0, view.yaw, 0);
    const F = set.U.uFoot.value, T = set.U.uTurn.value, foot = (i, on, x, z, hx, hz, yaw, r, h) => { F[i].set(x, z, on ? hx : 0, hz); T[i].set(Math.cos(yaw), Math.sin(yaw), r, h); }, zg = zip?.group; foot(0, root.visible, root.position.x, root.position.z, crate ? BOX.depth / 2 : W / 2, crate ? BOX.height / 2 : D / 2, view.yaw, crate ? 0.04 : 0.09, up); if (crate) { lidShadow(); crate.desk.visible = away < 0.995; crate.desk.position.x = -24 * away; } if (zg) foot(1, zg.visible, zg.position.x, zg.position.z, zip.foot?.[0] ?? size().w / 2, zip.foot?.[1] ?? size().d / 2, zg.rotation.y, zip.foot ? -1 : zip.size ? 0.09 : 0.24, Math.max(0, zg.position.y - size().h / 2 - GROUND)); { const { r, half = r, turn = 0, round = r } = tray.userData; foot(2, tray.visible, tray.position.x, tray.position.z, half, half, turn, round, Math.max(0, tray.position.y - GROUND)); } set.U.uTall.value.set(crate ? BOX.width : H, zip?.open ? size().split : size().h, tray.userData.tall || 1.1); if (th.set.moon) { set.U.uCut.value.set(0, 0, tray.userData.cut || 0); const [a, b] = set.U.uRod.value, g = live.group; if (g.visible) for (const [v, y] of [[a, CL / 2], [b, tail_()]]) { live.middle(y, v).applyQuaternion(g.quaternion).add(g.position); v.y -= GROUND; } set.U.uRodR.value = g.visible ? CR : 0; set.U.uRodK.value = 1 - THREE.MathUtils.smoothstep(b.y, 1.5, 4); } // 烟拿在手里悬着就不落影子，按进烟灰缸才有
    if (th.set.moon) {
      const cap = set.U.uCap.value;
      cap.w = 0;
      if (zg?.visible && zip.shadow) set.U.uTall.value.y = zip.shadow(cap);
    }
    // 近看时改用镜头变焦。继续前推会让近裁剪面切过拿在手里的烟。
    const zoom = mode === "smoke" ? 1 : view.zoom, optical = Math.max(1, zoom / 1.25);
    if (cam.zoom !== optical) { cam.zoom = optical; cam.updateProjectionMatrix(); }
    const free = Math.max(80, room.h - pad.t - pad.b);
    const full = Math.max((shot.h * room.h) / free, (shot.w * room.h) / room.w) / zoom;
    const dist = (full * optical) / (2 * Math.tan((cam.fov * Math.PI) / 360)), sh = ((pad.t - pad.b) * full) / (2 * room.h);
    cg.cm = full / room.h;
    cam.position.set(shot.x, shot.y + sh, dist + 1); cam.lookAt(shot.x, shot.y + sh, 0); cam.updateMatrixWorld(); if (flame.visible) {
      // 在本帧的机身姿态确定以后再取火口。快速转动时火根和光源始终贴着机芯。
      flame.position.copy(local(zip.wick(tmp)));
      if (zip.flame) {
        flame.quaternion.copy(zip.group.quaternion);
        const profile = flame.material.uniforms.uProfile.value;
        fire.position.copy(flame.position);
        fire.position.y += .66 * Math.max(profile.x,profile.y);
      } else {
        flame.position.y -= .42;
        flame.quaternion.copy(qw.setFromRotationMatrix(world.matrixWorld).invert()).multiply(cam.quaternion);
        fire.position.set(flame.position.x,flame.position.y+1.92,flame.position.z+.12);
      }
    }
    if (haze.shades?.on) haze.shades.behind(live, cam, world, set.low.h); set.last.uniforms.uT.value = now(); haze.u.uGlow.value = cg.lit || cg.stubbing ? live.S.heat : cg.flame * 0.5;
    set.U.uFire.value.set(fire.position.x, fire.position.y - GROUND, fire.position.z, cg.flame * 5); set.U.uEmber.value.set(ember.position.x, ember.position.y - GROUND, ember.position.z, cg.lit || cg.stubbing ? (roll?.chip.group.visible ? roll.chip : live).S.heat * 0.5 : 0); const coat = nest.coat; if (crate) { const bare = (nest.bare ||= [[coat[0], coat[1], null], [coat[0], null, null]])[+headless()]; for (const c of cigs) if (c.material === coat && settled(c)) c.material = bare; } /* 烟丝那头贴着盒底，从哪都看不见，插在盒里时也不画 */ set.render(cam, view.pitch, GROUND, { mirror, hide: [hand, ...(sunk() ? [guts] : []), ...(haze.shades ? [haze.shades.ink] : []), haze.line, haze.cloud, crumbs.o, sparks.o, ...live.fluff], fog: haze.cloud, ink: haze.shades }); if (nest.bare) for (const c of cigs) if (nest.bare.includes(c.material)) c.material = coat;
  }
  // 面板开着时，镜头按可见的剩余空间取景。旋转和地址栏伸缩都要先更新留白再绘制。
  let panel = null, padId = 0;
  function margins() {
    const r = host.getBoundingClientRect(), t = Math.max(0, kit.top.getBoundingClientRect().bottom - r.top);
    if (!panel) return { t, b: Math.max(0, r.bottom - bar.getBoundingClientRect().top) + 6 };
    const bottom = parseFloat(getComputedStyle(panel).bottom) || 0;
    return {
      t: Math.max(0, t - 48),
      b: Math.max(0, r.bottom - innerHeight) + panel.offsetHeight + bottom + 12,
    };
  }
  function makeRoom(p, animate = true) {
    const id = ++padId, start = { ...pad };
    panel = p;
    const end = margins();
    if (!animate || calm) { Object.assign(pad, end); wake(); return; }
    run(460, (t) => {
      if (id !== padId) return;
      pad.t = start.t + (end.t - start.t) * ease(t); pad.b = start.b + (end.b - start.b) * ease(t);
    });
  }
  const fitRoom = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h || dead) return;
    room = { w, h }; padId++; Object.assign(pad, margins());
    // 新画面算好前保留旧画布，横竖屏和面板的多次尺寸通知合成一次绘制。
    set.size(w, h, top);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    wake();
  };
  const eyes = new ResizeObserver(fitRoom); eyes.observe(host); eyes.observe(bar); eyes.observe(bar.parentElement);

  /* 烧着的烟：吸一口变亮、松手吐出来，烟灰自己长、太长会掉 */
  const R = () => Math.random() - 0.5, whiff = (v, n, size = 0.5, dens = 0.22) => { for (let i = 0; i < n; i++) haze.puff(v.x + R() * 0.2, v.y + R() * 0.1, v.z + R() * 0.2, R() * 0.8, 1.1 + Math.random() * 0.9, 0, size * (0.7 + Math.random() * 0.6), size * 3.2, 1.6 + Math.random() * 1.1, dens); };
  const hum = (k, kind, v, tone) => { if (!cg[k] || cg[k].dead) { cg[k]?.stop(); cg[k] = loop(kind); } cg[k].set(v, tone); }, quiet = (...ks) => { for (const k of ks) { cg[k]?.stop(); cg[k] = null; } };
  /* 夫人的手。手捏在银环后面一点，烟怎么动都由这一点带着走：起得慢、收得慢，中间不赶；手先到，烟身随后才跟着转到位，像手腕轻轻一翻。
     s：整段走到几成，bow：半路往哪边弯出去多少。普通烟不走这一套。 */
  const calmly = (t) => t * t * t * (10 + t * (6 * t - 15)), late = (t, k) => calmly(clamp((t - k) / (1 - k), 0, 1)), GRIP = V(0, 1.4, 0), hA = V(), hB = V();
  const led = (g, a, b, e, f, bow) => { g.quaternion.slerpQuaternions(a.q, b.q, f); hA.copy(GRIP).applyQuaternion(a.q).add(a.p); hB.copy(GRIP).applyQuaternion(b.q).add(b.p); g.position.lerpVectors(hA, hB, e); if (bow) g.position.addScaledVector(bow, 4 * e * (1 - e)); g.position.sub(hA.copy(GRIP).applyQuaternion(g.quaternion)); };
  const sweep = (to, ms, bow) => { const g = live.group, from = { p: g.position.clone(), q: g.quaternion.clone() }; return run(ms, (t) => { led(g, from, to, calmly(t), late(t, 0.1), bow); afloat(g); cg.still = Math.min(1, 1.5 * Math.sin(t * Math.PI)); }, () => { cg.still = 0; }); }; // 手动得快的时候线烟断一下，不在半空拖出一根细丝
  // 抽一口的手势：按住就送过来，松手就放回去。p 是手走到几成，q 是烟身转到几成，都像有一点分量，不会一下弹过去
  const SIP = V(0.3, 0.95, 0.6), pull_ = (k, want, w, s) => { const h = Math.min(s, 0.05), n = Math.ceil(s / h || 1); for (let i = 0; i < n; i++) { cg["v" + k] += (w * w * (want - cg[k]) - 2 * w * cg["v" + k]) * (s / n); cg[k] += cg["v" + k] * (s / n); } };
  const atLips = () => !way.sip || cg.p > 0.88, inHand = () => Object.assign(cg, { p: 0, q: 0, vp: 0, vq: 0 });
  const endDraw = () => {
    if (cg.inS) quiet("inS");
    if (cg.out || cg.wait) return;
    if (cg.breath > 0.04) cg.wait = 0.45;
    else cg.breath = 0; // 短按未形成一口，不留给下次累积
  };
  function smoulder(dt, s) {
    let on = false; const t = now(); if (cg.flameGo) hum("flameS", "flame", cg.flame * (zip?.press ? .18 : zip?.turnWheel ? .32 : 1));
    cg.flame += (cg.flameGo - cg.flame) * (1 - Math.exp(-dt / (cg.flameGo ? 90 : 45)));
    if (cg.flameGo || cg.flame > .01) {
      on = true; flame.visible = true;
      const u = flame.material.uniforms;
      u.uT.value = t;
      const cut = zip.press ? (zip.gap-.12)/.7 : zip.heat ? (zip.gap-.54)/.34 : (zip.gap-.1)/.3;
      u.uOn.value = cg.flame * (zip.open ? 1 : clamp(cut,0,1));
      zip.heat?.(t,u.uOn.value);
      fire.intensity = (zip.press ? u.uOn.value * .66 * flame.scale.y ** 2 : cg.flame) * (15+2.6*Math.sin(t*13)+1.9*Math.sin(t*29));
    } else { flame.visible = false; fire.intensity = 0; }
    const S = live.S;
    // 吸气、停顿、吐气共用同一帧的时间。满一口就停，长卡顿不补放多轮呼吸。
    let remaining = s;
    if (live.group.visible) {
      if (cg.lit && !cg.stubbing) {
        on = true;
        const inhale = cg.hold && !cg.out && !cg.wait && atLips() ? Math.min(s, Math.max(0, 1 - cg.breath) * 3.6) : 0;
        remaining -= inhale;
        let burn = 0.0075 * s;
        if (inhale) {
          S.heat += (1.15 - S.heat) * (1 - Math.exp(-inhale / 0.33));
          burn += 0.115 * Math.max(0, S.heat - 0.25) * inhale;
          cg.d += (1 - cg.d) * (1 - Math.exp(-inhale / 0.38));
          cg.breath += inhale / 3.6;
          if (cg.breath >= 1 - 1e-9) { cg.breath = 1; endDraw(); }
          else hum("inS", "in", 0.45 + 0.55 * cg.breath, 0.25 + 0.75 * cg.breath);
        } else endDraw();
        if (remaining) {
          S.heat += (0.2 + 0.05 * Math.sin(t * 1.7) - S.heat) * (1 - Math.exp(-remaining / 0.7));
          burn += 0.115 * Math.max(0, S.heat - 0.25) * remaining;
        }
        S.burnt += burn; S.ash += burn * 0.96; if (S.ash > 2.5) { if (!tray.userData.wine) drop(false); else if (!acting && !cg.hold && !cg.out && !cg.wait && cg.p < 0.02) flick(); } // 酒杯不在烟头底下，灰长了就自己过去弹
        if (S.burnt >= way.MAX && !acting) stub(true);
      }
      cg.d *= Math.exp(-remaining / 0.52);
      if (cg.lit && !acting) { const p = live.group; if (way.sip) { const want = cg.hold && cg.breath < 1 ? 1 : 0; pull_("p", want, want ? 5.6 : 4.2, Math.min(s, 0.2)); pull_("q", cg.p, 8, Math.min(s, 0.2)); led(p, way.RESTING, way.DRAWING, cg.p, cg.q, SIP); } else p.position.lerpVectors(way.RESTING.p, way.DRAWING.p, cg.d); p.position.y += Math.sin(t * 0.9) * 0.05; p.position.x += Math.sin(t * 0.53) * 0.04; if (!way.sip) p.quaternion.slerpQuaternions(way.RESTING.q, way.DRAWING.q, cg.d);
        const k = 1 - Math.exp(-dt / (dragging ? 70 : 380)), x0 = cg.off.x; cg.off.lerp(cg.offGo, k); p.position.add(cg.off); cg.tilt += (clamp((cg.off.x - x0) / Math.max(s, 0.004) * -0.028, -0.5, 0.5) - cg.tilt) * (1 - Math.exp(-dt / 140)); p.quaternion.premultiply(qa.setFromAxisAngle(ZZ, cg.tilt)); afloat(p, way.sip ? 0 : 0.25); }
      live.update(t); live.group.updateMatrixWorld(true); local(live.coal(tip)); ember.position.set(tip.x, tip.y + 0.2, tip.z + 0.6); ember.intensity = cg.lit || cg.stubbing ? S.heat * 3.4 : 0; if (roll?.chip.group.visible) { const { chip } = roll; chip.update(t); chip.group.updateMatrixWorld(true); local(chip.coal(ember.position)); ember.position.z += 0.5; ember.intensity = chip.S.heat * 3.4; } if (tray.userData.dust) { const k = tray.userData.dust, g = cg.dust || 0; k.opacity += (g - k.opacity) * Math.min(1, s * 4); }
      if (cg.shown) { local(live.end(tmp)); tmp.lerp(tip, 0.55); haze.trail(t, tmp, cg.lit ? (1 - cg.d * 0.7) * (0.86 + 0.14 * Math.sin(t * 2.3)) * (1 - (cg.still || 0)) * (1 - clamp(-cg.vp * 0.9, 0, 0.95)) : cg.last); if (way.sip) for (const q of haze.path) { q.cut ||= cg.still > 0 || cg.vp < -0.55; if (q.cut) q.s *= Math.exp(-dt / 620); } } // 手带着烟走开、或者松手抬起来，留在半空的那一缕没有烟头接着了，自己淡掉，不留一个收口的形状
    } else ember.intensity = 0;
    if (cg.wait) {
      on = true;
      const delay = Math.min(remaining, cg.wait);
      cg.wait -= delay; remaining -= delay;
      if (cg.wait < 1e-9) {
        cg.wait = 0; cg.out = cg.len = 0.7 + cg.breath * 2.1;
        cg.load = cg.breath; cg.mouth = Math.random() - 0.5;
        if (live.S.popped && th.capsule?.shades && remaining < cg.len) haze.shades?.call(Math.min(1, cg.load), { x: 0.55 + cg.mouth * 0.5, y: -3.5, z: 5.5 });
      }
    }
    if (cg.out) { // 从镜头这边（嘴的位置，画面下缘）往画面里吐，气流自己会卷
      on = true;
      const exhale = Math.min(remaining, cg.out);
      cg.out -= exhale;
      if (cg.out < 1e-9) cg.out = 0;
      const k = cg.out / cg.len, push = 0.25 + 0.75 * Math.sin(Math.min(1, k * 1.15) * Math.PI) ** 0.6;
      if (cg.out) hum("outS", "out", push * (0.45 + 0.55 * cg.load), push);
      cg.spit += exhale * (6 + 5 * cg.load);
      while (cg.spit > 1) { cg.spit--; haze.puff(0.55 + cg.mouth * 0.5 + R() * 0.25, -3.1 + R() * 0.2, 5.4 + R() * 0.5, (-0.5 + cg.mouth * 1.6 + R() * 3.2) * push, (5.2 + Math.random() * 3.4) * push, (-5.0 - Math.random() * 3) * push, 1.5, 5.6 + Math.random() * 3.6, 4.0 + Math.random() * 2.2, (0.24 + 0.24 * cg.load) * push * (th.light || 1)); }
      if (!cg.out) { cg.breath = 0; quiet("outS"); }
    }
    if (haze.step(dt, t)) on = true;
    for (const b of bits) if (b.visible && !b.down) {
      on = true;
      const { wine } = tray.userData;
      if (wine) { if (soakAsh(b, tray, s) && b.big) wine.ripple(b.position.x - tray.position.x, b.position.z - tray.position.z, 0.10); }
      else if (stepAsh(b, tray, s) && cg.fell) { cg.fell = false; sfx.ash(); }
    }
    return on;
  }
  function scatter(v, n) { cg.fell = false; cg.dust = Math.min(1, (cg.dust || 0) + 0.3 + n * 0.2); for (const b of bits) { const a = Math.random() * 6.283, d = 0.22 + Math.random() * 0.75, T = 0.15 + Math.random() * 0.06; b.visible = true; b.down = false; b.bed = null; b.rotation.set(R() * 6, R() * 6, R() * 6); b.scale.setScalar((b.big ? clamp(0.07 + n * 0.07, 0.07, 0.19) : 0.034 + Math.min(n, 1) * 0.02) * (0.6 + Math.random() * 0.6)); b.position.set(v.x + Math.cos(a) * 0.16, v.y + 0.06, v.z + Math.sin(a) * 0.16); b.v.set((Math.cos(a) * d) / T, 13 * T, (Math.sin(a) * d) / T); } }
  // 只有自然落灰才播落地声。弹灰、掐灭已经有接触声。
  function drop(flick) { const S = live.S, n = S.ash; if (n < 0.06) return; cg.fell = !flick; cg.dust = Math.min(1, (cg.dust || 0) + 0.28 + n * 0.2); local(live.end(tmp)); for (const [i, b] of bits.entries()) { b.visible = true; b.down = false; b.bed = null; b.rotation.set(R() * 6, R() * 6, R() * 6); b.scale.setScalar((b.big ? clamp(0.08 + n * 0.08, 0.08, 0.24) : 0.034 + Math.min(n, 1) * 0.02) * (0.65 + Math.random() * 0.6)); local(live.coal(b.position)).lerp(tmp, i / bits.length); const { wine, rim } = tray.userData, near = wine ? 0.5 : 1; b.wet = 0; const fall = Math.sqrt((2 * Math.max(wine ? 0.3 : 1, b.position.y - GROUND - (wine ? rim : 0))) / 26); b.v.set((TRAY.x + (Math.random() - 0.5) * 1.6 * near - b.position.x) / fall, flick && !wine ? 1.2 : 0, (TRAY.z + (Math.random() - 0.5) * 1.4 * near - b.position.z) / fall); } S.ash = 0.04; }

  /* 拆包 */
  const keep = () => { if (reel) return; packs[th.id] = { cfg: Object.fromEntries([...Object.keys(th.LOOK), "code", "lot", "best"].map((k) => [k, cfg[k]])), ...progress(cigs, stage), ...(crate && { pages: crate.pages }) }; kit.save({ theme: th.id, packs }); };
  // 这些网格会跨主题复用。每次读档都先放回原槽，撤下手持材质和上一支的爆珠效果。
  function restoreSlots(saved) {
    held = null; resetBead(); holo.off(); live.S.popped = false;
    for (const c of cigs) {
      if (c.parent !== nest.parent) nest.parent.add(c);
      c.position.copy(c.home); c.quaternion.copy(c.homeQ); c.scale.setScalar(1);
      c.geometry = c.skin || nest.geo; c.material = nest.coat;
    }
    if (crate) { crate.reset(saved.pages); if (saved.stage === 2) saved = { ...saved, stage: 3 }; } // 扁盒没有锡纸，开了盖就能拿
    return readSlots(cigs, saved, th.capsule);
  }
  // 锡纸完整时遮住了所有烟支。开始撕的第一帧就要露出盒内余量。
  function showSlots(open) { for (const c of cigs) if (c.parent === nest.parent) c.visible = open && !c.gone; }
  function setStage(n) { stage = n; showSlots(n >= 3); if (crate) { crate.film.root.visible = n < 1; if (n < 1) crate.film.reset(); } wrapTop.visible = wrapBot.visible = tape.visible = n < 1; flap.visible = n < 3; lidGo = lidAt = n >= 2 && ready ? 1 : 0; lidV = 0; tape.geometry.setDrawRange(0, Infinity); up = 0; for (const o of [wrapTop, wrapBot, flap]) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); if (o.material.uniforms) { o.material.uniforms.uCr.value = 0; o.material.uniforms.uFade.value = 1; } else o.material.opacity = 1; } paint(); wake(); }
  // 落定的声音要提前放，贴平、到底的那一下才正好在画面停住的时候。ms 是动作多长，stop 是走到几成眼睛就看不出它还在动了；每一帧把进度给它，到点只响一次
  const cue = (ms, stop, name) => { const at = stop - lead(name) / (calm ? Math.min(ms, 120) : ms); let told = false; return (t) => { if (!told && t >= at) { told = true; sfx[name](); } }; };
  async function unwrap() {
    acting = true; paint();
    if (crate) { // 跟别的盒一样：捏着带子绕一圈，盒子跟着转；膜从上面抽走，盒子轻轻落回桌上
      const yaw = goal.yaw, { film } = crate; sfx.tape();
      await run(1150, (t) => { film.ribbon(ease(t)); goal.yaw = yaw + Math.sin(t * Math.PI) * 0.7; });
      sfx.film(); await Promise.all([run(520, (t) => { up = ease(t) * 2.4; }), run(1150, (t) => film.slide(t))]);
      film.root.visible = false; stage = 1; const ring = cue(420, 0.87, "boxDown"); run(420, (t) => { up = 2.4 * (1 - ease(t)); ring(t); }, () => { up = 0; }); acting = false; paint(); keep(); return;
    }
    sfx.tape(); const tall = (own?.h || 0.13) / 2, mid = own?.y ?? tapeY, peel = peelTape(tape.geometry), tp = tail.geometry.attributes.position, yaw = goal.yaw; tail.visible = true;
    await run(1150, (t) => { // 捏着带子绕盒子撕一圈，盒子跟着转
      const p = peel(ease(t)); goal.yaw = yaw + Math.sin(t * Math.PI) * 0.7;
      const L = 0.4 + 2 * Math.min(1, t * 2);
      for (let c = 0; c <= 24; c++) { const q = (c / 24) * L, a = q * 0.55, x = p.x + p.nx * q * 0.9 + p.nz * Math.sin(a) * 0.45, z = p.z + p.nz * q * 0.9 - p.nx * Math.sin(a) * 0.45, y = mid + Math.sin(q * 1.6 + t * 9) * 0.09 * q; for (const r of [0, 1]) tp.setXYZ(c + r * 25, x, y + (r ? -tall : tall), z); } tp.needsUpdate = true; own?.dye(p.u, L); tail.geometry.computeVertexNormals();
    });
    tail.visible = tape.visible = false; sfx.film(); const A = wrapTop.material.uniforms, B = wrapBot.material.uniforms;
    await Promise.all([run(520, (t) => { up = ease(t) * 2.4; }), run(1000, (t) => { const e = outQ(t); wrapTop.position.set(e * 1.4, e * 3.6 - t * t * 1.2, e * 1.5); wrapTop.rotation.z = -e * 0.5; A.uCr.value = Math.min(1, t * 1.5); A.uFade.value = 1 - clamp((t - 0.55) / 0.45, 0, 1); }), run(1150, (t) => { const e = t * t * (3 - 2 * t); wrapBot.position.set(e * 0.5, -Math.min(e * 5, 2.4), e * 3.4); wrapBot.rotation.x = e * 0.5; wrapBot.scale.y = 1 - e * 0.45; B.uCr.value = Math.min(1, t * 1.25); B.uFade.value = 1 - clamp((t - 0.6) / 0.4, 0, 1); }, null, 320)]);
    wrapTop.visible = wrapBot.visible = false; stage = 1; const ring = cue(420, 0.87, "packDown"); run(420, (t) => { up = 2.4 * (1 - ease(t)); ring(t); }, () => { up = 0; }); acting = false; paint(); keep();
  }
  const pop = (open) => { lidGo = open ? 1 : 0; lidV = open ? 2.2 : -2.2; if (open) crate ? sfx.coverLift() : sfx.lidLift(); };
  async function flip(open) { if (open && !ready) { acting = true; paint(); await rest(); acting = false; } pop(open); if (open) { stage = Math.max(crate ? 3 : 2, stage); if (crate) showSlots(true); if (way.gaze) face(true); else { goal.pitch = clamp(goal.pitch, 0.42, 0.7); goal.yaw = Math.round(goal.yaw / (2 * Math.PI)) * 2 * Math.PI - 0.42; } vel.yaw = vel.pitch = 0; } else if (way.gaze) { face(false); vel.yaw = vel.pitch = 0; } paint(); keep(); wake(); }
  async function rip() { acting = true; showSlots(true); paint(); sfx.foil(); await run(640, (t) => { const e = outQ(t); flap.rotation.set(e * 1.25, 0, -e * 0.25); flap.position.set(e * 0.8, e * 0.9 + Math.sin(e * 2.2) * 1.5, e * 3.2); flap.material.opacity = 1 - Math.max(0, t - 0.45) / 0.55; }); flap.visible = false; stage = 3; acting = false; paint(); keep(); }
  // c 插在哪、往外抽出多少：烟插在盒里，纸铺在盒口或者搁在桌上，都按它自己的位置算
  const lair = (c) => (c.paper ? crate.spot(c, c.at || c.from) : { parent: nest.parent, p: c.home, q: c.homeQ }), homeQ = (c) => { const { parent, q } = lair(c); return parent.getWorldQuaternion(new THREE.Quaternion()).multiply(q); };
  const rise = (c) => (c.paper ? ((c.at || c.from) === "desk" ? V(0, 3.4, -2.6) : V(0, 3.2, 0)) : way.rise), slot = (c, k) => { const { parent, p } = lair(c); parent.updateWorldMatrix(true, false); return parent.localToWorld(p.clone().addScaledVector(rise(c), k)); };
  // 扁盒里的东西都是一只手拿着走：一条弯路从头走到尾，起步轻、收得慢，半路不停。
  // ends 每一帧现算：盒子和桌子自己也会动。p 四个点是路，q 三个是一路上朝哪
  const glides = (t) => { const k = 1 - (1 - t) ** 1.3; return k * k * k * (10 + k * (6 * k - 15)); }, qb_ = new THREE.Quaternion();
  const carry = (c, ms, ends, name) => { const long = reel ? ms * 1.15 : ms, ring = name && cue(long, 0.85, name); return run(long, (t) => { // name：放下时的声音。最后一成半的时间里，离停住只差不到一毫米了
    const e = glides(t), i = 1 - e, { p: [a, b, d, z], q: [from, via, to] } = ends();
    c.position.set(0, 0, 0).addScaledVector(a, i * i * i).addScaledVector(b, 3 * i * i * e).addScaledVector(d, 3 * i * e * e).addScaledVector(z, e * e * e);
    c.quaternion.slerpQuaternions(from, via, e).slerp(qb_.slerpQuaternions(via, to, e), e);
    ring?.(t); }); };
  const peel = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), -0.5); // 纸从开口那一边先翘起来
  async function clear() { // 挡纸：点一下就从开口那边抽走，不拿在手里
    const o = crate.strip, p = o.position.clone(), free = !crate.covering; if (acting || held || o.at !== "in") return;
    acting = true; paint(); crate.take(o); sfx.stripPull();
    const lean = o.lean, soft_ = (a, b, t) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
    await run(900, (t) => { const up = free ? soft_(0, 0.62, t) : 0; o.lean = lean + 0.62 * soft_(0, 0.34, t) - 0.30 * soft_(0.5, 0.9, t); o.bend = Math.PI / 2 - 0.55 * soft_(0.34, 0.8, t); o.position.set(p.x + 0.5 * up * t, p.y + 3.1 * up, p.z + 14 * t ** 4.4 + 28 * t ** 9); o.rotation.set(0.42 * soft_(0.36, 0.9, t), 0.16 * t * t, 0); }); // 手指挑起靠烟的那一边，把插在盒壁里的一半提出来，再往外带走
    crate.toss(); acting = false; keep(); paint();
  }
  async function pull(c, turn = 0) { // turn：拿到手里的时候先偏着多少
    if (acting || held || c.gone) return;
    const page = c.paper, pose = page ? way.PAGE : way.HOLD, to = turn ? { p: pose.p, q: new THREE.Quaternion().setFromAxisAngle(UP, turn).multiply(pose.q) } : pose, home = page ? c.position.clone() : c.home;
    acting = true; paint(); resetBead(); if (page) crate.take(c); else c.geometry = c.skin || (th.capsule ? nest.fine : nest.out); if (c.skin) live.rodM.twirl.value = c.twirl; if (th.capsule) { c.material = [heldSide, endA, endB]; bead.uC.value = c.popped ? 1 : 0; if (holo.fits) holo.wear(c); } page ? sfx.paperLift() : sfx.cigTake(); if (crate) { hand.attach(c); const desk = c.from === "desk"; await carry(c, page ? (desk ? 860 : 800) : 860, () => { const a = slot(c, 0), q = homeQ(c); return { p: [a, slot(c, 1.15), to.p.clone().add(page ? V(0.5, desk ? -2.2 : -0.9, 1.5) : V(0.3, -1.5, 1.3)), to.p], q: [q, !page ? q : desk ? q.clone().slerp(to.q, 0.5) : q.clone().multiply(peel), to.q] }; }); } else { const out = rise(c); await run(420, (t) => { c.position.copy(home).addScaledVector(out, ease(t)); }); hand.attach(c); const a = c.position.clone(), q = c.quaternion.clone(), m = a.clone().lerp(to.p, 0.5); m.y += 1.4; m.z += 1.5;
    await run(480, (t) => { const e = ease(t), i = 1 - e; c.position.set(0, 0, 0).addScaledVector(a, i * i).addScaledVector(m, 2 * i * e).addScaledVector(to.p, e * e); c.quaternion.slerpQuaternions(q, to.q, e); }); } held = c; cg.spin.x = page ? 0 : 0.0016; cg.spin.y = 0; goal.zoom = 1; mood(0.4); acting = false; paint(); keep();
    const hint = beadId;
    if (th.capsule && !holo.fits && !c.popped) run(2600, (t) => { if (hint === beadId) bead.uH.value = held === c && !c.popped ? 0.55 * Math.max(0, -Math.cos(t * Math.PI * 4)) ** 2 * (1 - t * 0.3) : 0; }, null, 350); // 小手亮两下：这里能捏。Lucy 那支不提示，没捏就是一张印刷
  }
  // where：纸可以放回盒里（in），也可以搁在桌上（desk）
  async function putBack(where = "in") { const c = held; held = null; if (c.paper) crate.aim(c, where); const home = lair(c).p; holo.dim(); acting = true; goal.zoom = 1; mood(0); paint();
    if (crate) { const page = c.paper, a = c.position.clone(), q = c.quaternion.clone(), desk = page && where === "desk"; await carry(c, desk ? 940 : 860, () => { const z = homeQ(c); return { p: [a, a.clone().add(V(0, 0.5, 1.2)), slot(c, desk ? 1 : 1.15), slot(c, 0)], q: [q, desk ? q.clone().slerp(z, 0.5) : page ? z.clone().multiply(peel) : z, z] }; }, desk ? "paperLay" : page ? "paperTuck" : "cigBack"); lair(c).parent.attach(c); if (page) crate.seat(c, where); else { c.position.copy(c.home); c.quaternion.copy(c.homeQ); c.geometry = c.skin || nest.geo; c.material = nest.coat; } resetBead(); holo.off(); acting = false; paint(); keep(); return; }
    await run(200, () => {}); const a = c.position.clone(), q = c.quaternion.clone(); await run(460, (t) => { const e = ease(t); c.position.lerpVectors(a, slot(c, 1), e); c.quaternion.slerpQuaternions(q, homeQ(c), e); }); lair(c).parent.attach(c); c.quaternion.copy(c.homeQ); const out = rise(c), ring = cue(300, 0.88, "cigBack"); await run(300, (t) => { c.position.copy(home).addScaledVector(out, 1 - ease(t)); ring(t); }); c.position.copy(c.home); c.geometry = c.skin || nest.geo; c.material = nest.coat; resetBead(); holo.off(); acting = false; paint(); keep(); }
  async function shift(c, where) { // 一只手直接从桌上收回盒里，或者从盒里放到桌上，不在眼前停
    acting = true; paint(); crate.take(c); hand.attach(c); crate.aim(c, where); sfx.paperLift();
    const a = c.position.clone(), q = c.quaternion.clone(), up_ = a.clone().add(V(0, 3.4, 1.8));
    await carry(c, 980, () => { const z = homeQ(c); return { p: [a, up_, slot(c, 1.25), slot(c, 0)], q: [q, q.clone().slerp(z, 0.5), z] }; }, where === "desk" ? "paperLay" : "paperTuck");
    lair(c).parent.attach(c); crate.seat(c, where); acting = false; paint(); keep();
  }
  function fresh() {
    cancelInput(); still(); restoreSlots({}); Object.assign(cfg, codes());
    face(false); goal.zoom = 1;
    mood(0); ink(); setStage(0); keep();
  }

  /* 捏爆珠：按住滤嘴那一截，先瘪下去，啪地破了，墨从小手周围洇开 */
  const onBead = (e) => { if (!th.capsule || acting) return false; const c = mode === "smoke" ? live.rod : held; if (!c || (mode === "smoke" ? live.S : held).popped) return false; const h = hit(e, [c]); if (!h) return false; const d = CL / 2 - c.worldToLocal(h.point.clone()).y; return d > th.capsule.at - 1.05 && d < th.capsule.at + 0.95; };
  let nip = 0, beadId = 0, litSlot = null;
  function resetBead() { nip++; beadId++; litSlot = null; bead.uS.value = bead.uC.value = bead.uH.value = 0; }
  const press = () => { const n = ++nip; run(150, (t) => { if (n === nip) bead.uS.value = 0.62 * outQ(t); }); }, relax = () => { const n = ++nip, a = bead.uS.value; run(220, (t) => { if (n === nip) bead.uS.value = a * (1 - ease(t)); }); };
  function crack() { const o = mode === "smoke" ? live.S : held; if (!th.capsule || acting || !o || o.popped) return; o.popped = true; if (mode === "smoke" && litSlot) litSlot.popped = true; keep(); bead.uH.value = 0; sfx.bead?.(); navigator.vibrate?.(14); const n = ++nip; run(560, (t) => { if (n === nip) bead.uS.value = holo.fits ? 0.62 * (1 - ease(t)) : t < 0.14 ? 0.62 + 0.38 * (t / 0.14) : Math.exp(-(t - 0.14) * 7) * Math.cos((t - 0.14) * 26); }, () => { if (n === nip) bead.uS.value = 0; }); run(holo.fits ? 2200 : 1500, (t) => { if (n === nip) bead.uC.value = 1 - (1 - t) ** 2.2; }, null, 70); wake(); }

  /* 打火机 */
  const mood = (v) => { dimGo = reel?.dark ? 0.4 : v; };
  const douse = () => { cg.flameGo = 0; quiet("flameS"); };
  function cap(open) {
    if (!open) {
      sparking = null;
      if (zip.turnWheel) {
        sparks.clear(); sfx.damp();
        if (cg.flameGo) douse();
      }
    }
    zip.set(open ? 1 : 0);
    if (open) zip.press ? sfx.crownPress() : zip.voice ? sfx.clingLift() : sfx.zipLift();
    paint(); wake();
  }
  async function ignite(ms = 150, request) {
    const z = zip, active = () => !dead && z === zip && z.open && (!request || request === sparking);
    if (z.press) { for (let i = 0; active() && !cg.flameGo && i < 30; i++) await wait(16); return active() && !!cg.flameGo; }
    if (z.turnWheel) {
      // 自动点烟、按钮、手搓共用这次接触。慢帧时也要等盖子真的抵住限位。
      for (let i = 0; active() && !z.canStrike && i < 32; i++) await wait(16);
      if (!active() || !z.canStrike) return false;
      const start = z.wheel.rotation.z;
      const contact = request?.manual ? start : start - 1.36;
      if (!request?.manual) {
        sfx.roll();
        await run(ms*.64, t => { if (active()) z.turnWheel(start - 1.36*t*t); });
      }
      if (!active()) return false;
      z.group.updateMatrixWorld(true);
      const from = local(z.spark(V())), to = local(z.wick(V()));
      sparks.strike(from,to); sfx.stone();
      await run(ms*.40, t => { if (active()) z.turnWheel(contact - .43*outQ(t)); });
    } else {
      sfx.flint();
      const w = z.wheel.rotation.z;
      run(130, t => { z.wheel.rotation.z = w + t*1.9; });
      z.group.updateMatrixWorld(true);
      sparks.burst(local(z.spark(tmp)),24); whiff(tmp,1,.3,.16);
      await wait(ms);
    }
    if (!active()) return false;
    if (z.turnWheel) sfx.gas(); else sfx.whoomp();
    cg.flameGo = 1; wake(); return true;
  }
  const lightingYaw = -.12;
  const slideZip = (from, to, ms, r0 = 0, r1 = 0) => run(ms, (t) => { const e = outQ(t); zip.group.position.lerpVectors(from, to, e); zip.group.rotation.set(zip.stand ? 0 : 0.05, lightingYaw, r0 + (r1 - r0) * e); });
  async function toLighter(show) {
    if (acting) return; acting = true; paint(); await rest(); if (show) { if (held) { acting = false; await putBack(); acting = true; } mode = "lighter"; zip.group.visible = true; zip.snap(0); zip.press ? sfx.crownGlide() : sfx.zipGlide(); goal.yaw = view.yaw = zip.press ? 0.79 : -0.42; goal.pitch = view.pitch = zip.press ? 0.58 : 0.12; goal.zoom = 1; vel.yaw = vel.pitch = 0; mood(0.55); }
    else {
      still(); goal.zoom = 1;
      if (zip.open) { cap(false); await wait(260); }
      sfx.packGlide(); face(way.gaze && lidGo > 0.5); mood(0);
    }
    paint(); const a0 = away; await run(620, (t) => { const e = ease(t); away = show ? a0 + (1 - a0) * e : 1 - e; zip.group.position.set(show ? 13 * (1 - e) : 13 * e, GROUND + size().h / 2, 0); });
    if (!show) { zip.group.visible = false; mode = "pack"; if (lidGo) face(true); } acting = false; paint();
  }

  /* 点烟、抽、掐 */
  const dish = () => (th.dish === "goblet" ? "goblet" : th.dish === "bowl" ? "brass" : th.dish ? "tin" : th.emblem === "star" ? "china" : th.emblem === "shell" ? "brass" : "glass");
  async function toSmoke() {
    const span = clock.sequence(calm ? 120 : Infinity);
    acting = true; mode = "smoke"; paint("light"); mood(0.7); const c = held; held = null; c.visible = false; const g = live.group; whole(); g.visible = true; if (holo.fits) holo.wear(g); c.updateWorldMatrix(true, false); world.matrixWorld.clone().invert().multiply(c.matrixWorld).decompose(g.position, g.quaternion, tmp); goal.pitch = LOOKDOWN; vel.yaw = vel.pitch = 0; for (const b of bits) b.visible = false; Object.assign(live.S, { burnt: 0, ash: 0, lit: false, heat: 0, crush: 0, bend: 0, short: 0, popped: !!(th.capsule && c.popped) }); bead.uS.value = bead.uH.value = 0; cg.dust = cg.last = 0; Object.assign(cg, { lit: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, shown: false, tilt: 0 }); cg.off.set(0, 0, 0); cg.offGo.set(0, 0, 0); goal.zoom = 1; haze.clear();
    const a = g.position.clone(), q = g.quaternion.clone(), at = V(-1.02,-.2,-1.5), from = V(9,-1.5,0);
    const end = way.LIGHTING.p.clone();
    if (zip.stand) {
      // 按落地后的机身姿态计算等候点。烟头从火口右上方接近，避开左边翻盖。
      at.set(zip.stand.x, GROUND + zip.size.h / 2, -1.5);
      from.y = at.y + (zip.press ? 0 : 1.6);
      zip.group.position.copy(at);
      zip.group.rotation.set(0,lightingYaw,0);
      end.sub(way.LIGHTING_TIP).add(local(zip.aim(V()))).add(zip.stand.approach);
    }
    run(620, (t) => { away = ease(t); });
    run(760, (t) => { const e = ease(t); g.position.lerpVectors(a, end, e); g.quaternion.slerpQuaternions(q, way.LIGHTING.q, e); });
    zip.group.visible = true; zip.snap(0); zip.group.position.copy(from); await slideZip(from, at, span(820), zip.press ? 0 : -0.35, 0); if (dead) return; if (zip.press) await wait(span(205)); cap(true); if (!zip.press) await wait(span(430)); if (!dead) return lightUp(c, span); // 点烟是一件事，点一次就够
  }
  async function lightUp(c, span) {
    acting = true; paint("light");
    const S = live.S, u = flame.material.uniforms, g = live.group;
    function missed() {
      if (dead) return;
      // 没点到时保留拿在手里的这一支和原来的余量，仍可重试或放回。
      sparks.clear(); douse(); cg.flame = 0; zip.snap(0);
      zip.group.visible = g.visible = false;
      held = c; c.visible = true; if (holo.fits) holo.wear(c);
      mode = "pack"; acting = false; away = 0; mood(.4); paint(); wake();
    }
    if (!await ignite(span(150))) return missed();
    if (zip.aim) {
      // 取烟丝端面而非烟支中心。镜头重构图、画面变焦都不改变接触点。
      const from = g.position.clone();
      const to = from.clone().add(local(zip.aim(V()))).sub(local(live.end(V())));
      await run(span(420), t => g.position.lerpVectors(from,to,ease(t)));
      // 减少动态效果会缩短移近的动画，仍给火焰一次长到烟头的时间。
      if (!dead && cg.flameGo && !zip.touches(live.end(tmp),way.CR)) await wait(120);
      if (!cg.flameGo || !zip.touches(live.end(tmp),way.CR)) return missed();
    } else await wait(span(420));
    if (dead) return;
    sfx.catchFire(); S.lit = true; litSlot = c; c.gone = true; keep();
    const br = loop("in"), puffs = ignitionPuffs(calm ? 120 : 1700);
    const anchor = g.position.clone(), retreat = V(1.57,.41,1.16);
    await run(span(1700), t => {
      const draw = Math.sin(t*Math.PI);
      br.set(.25+.65*draw**.7,.2+.5*draw);
      S.heat = .35+.95*Math.sin(Math.min(1,t*1.3)*Math.PI*.5)*(.85+.15*Math.sin(t*19));
      S.burnt = .26*outQ(t); S.ash = S.burnt*.7;
      if (zip.aim) {
        const lift = ease(clamp((t-.76)/.24,0,1));
        u.uPull.value = draw*(1-lift);
        u.uLean.value = (.06+.14*draw)*(1-lift);
        // 先把烟头从盖子的扫掠范围中撤出，再合盖。
        g.position.copy(anchor).addScaledVector(retreat,lift);
      } else u.uLean.value = -.1+.32*draw;
      const n = puffs(t); if (n) { local(live.end(tmp)); whiff(tmp,n,.34,.2); }
    });
    br.stop(); u.uLean.value = 0; if (zip.aim) u.uPull.value = 0;
    cg.shown = true; mood(1); cap(false); await wait(span(200)); if (dead) return;
    const settle = span(900);
    tray.visible = true; sfx.dish(dish());
    // 减少动态效果时，剩余的转场时间可能短于一帧。恢复操作前收起侧轮打火机。
    const from = zip.group.position.clone(), lighter = zip.group;
    const exitTime = zip.stand ? Math.min(700,settle) : 700;
    slideZip(from, zip.press ? V(12,from.y,from.z) : zip.stand ? V(10,from.y+1.6,1) : V(10,-2,1), exitTime, 0, zip.press ? 0 : -.4)
      .then(() => { lighter.visible = false; });
    run(settle, (t) => { tray.position.lerpVectors(V(TRAY.x - 11, TRAY.y, TRAY.z), TRAY, outQ(t)); }, () => sfx.dishLand(dish()));
    inHand(); if (way.sip) await sweep(way.RESTING, span(1000), V(0.3, 0.5, 0.8)); else { const a = g.position.clone(), q = g.quaternion.clone(); await run(settle, (t) => { const e = ease(t); g.position.lerpVectors(a, way.RESTING.p, e); g.quaternion.slerpQuaternions(q, way.RESTING.q, e); afloat(g); }); } cg.lit = true; cg.breath = 0.55; acting = false; paint();
  }
  async function flick() { if (acting) return; if (way.sip) return tapAsh(); acting = true; cg.hold = false; cg.offGo.set(0, 0, 0); cg.off.set(0, 0, 0); const g = live.group, p = g.position.clone(), q = g.quaternion.clone(), z = V(0, 0, 1), k = new THREE.Quaternion(), over = pose(V(TRAY.x + 0.15, TRAY.y + (tray.userData.wine ? tray.userData.rim + 0.95 : Math.max(2.15, tray.userData.floor + 1.6)), TRAY.z + 0.1), V(-0.62, -0.42, -0.42), 1.2, way.CL), reach = V(0, 1, 0).applyQuaternion(over.q).multiplyScalar(-(live.S.burnt - live.S.ash)); over.p.add(reach); await run(260, (t) => { const e = ease(t); g.position.lerpVectors(p, over.p, e); g.quaternion.slerpQuaternions(q, over.q, e); afloat(g); }); let fell = false; sfx.ashTap(); await run(330, (t) => { const j = Math.sin(t * Math.PI * 4) * (1 - t) * 0.075; g.quaternion.copy(over.q).premultiply(k.setFromAxisAngle(z, j)); afloat(g); if (t > 0.2 && !fell) { fell = true; drop(true); } }); const now_ = g.position.clone(); await run(300, (t) => { const e = ease(t); g.position.lerpVectors(now_, RESTING.p, e); g.quaternion.slerpQuaternions(over.q, RESTING.q, e); afloat(g); }); acting = false; paint(); }
  // 夫人弹灰：手慢慢带到杯口上面，食指轻轻一点，烟身只颤一下，灰落进酒里，停一停再收回来
  async function tapAsh() {
    acting = true; cg.hold = false; cg.offGo.set(0, 0, 0); cg.off.set(0, 0, 0); const g = live.group, c = tray.position, top = c.y + tray.userData.rim, k = new THREE.Quaternion(), pivot = V();
    const over = facing(V(c.x + 0.1, top + 1.15, c.z + 0.3), V(-0.57, -0.13, -0.81), way.CL); over.p.addScaledVector(V(0, 1, 0).applyQuaternion(over.q), -(live.S.burnt - live.S.ash));
    await sweep(over, 860, V(0.2, 0.9, 0.9)); await wait(50);
    const axis = V(0, 0, 1), at = g.position.clone(); pivot.copy(GRIP).applyQuaternion(over.q).add(at); let fell = false; sfx.ashTap();
    await run(560, (t) => { // 点下去快，弹回来软，颤两下就停
      const j = t < 0.11 ? 0.085 * Math.sin((t / 0.11) * Math.PI * 0.5) : 0.085 * Math.exp(-(t - 0.11) * 7.5) * Math.cos((t - 0.11) * 21); k.setFromAxisAngle(axis, j); g.quaternion.copy(over.q).premultiply(k); g.position.copy(at).sub(pivot).applyQuaternion(k).add(pivot); afloat(g); if (t > 0.1 && !fell) { fell = true; drop(true); } });
    await wait(60); await sweep(way.RESTING, 920, V(-0.5, 0.7, 0.9)); inHand(); acting = false; paint();
  }
  // 掐进烟灰缸：烟头压到缸底，塌下去、折弯，来回捻两三下，松手后倒在缸沿上，再冒一缕烟
  const soot = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: fromCanvas(smudge(), { up: false }), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); soot.renderOrder = 3; soot.visible = false; world.add(soot);
  const DEG = Math.PI / 180, along = V(), core = V(), lay = (el, az, roll, x, z, lift = 0) => { // 按仰角、方位、自转摆好，烟头落在 (x, z)
    const g = live.group, S = live.S, floor = tray.position.y + tray.userData.floor; g.quaternion.copy(pose(core.set(0, 0, 0), along.set(-Math.cos(el) * Math.cos(az), -Math.sin(el), -Math.cos(el) * Math.sin(az)), roll, way.CL).q); live.settle(0); live.tipOf(core).applyQuaternion(g.quaternion); const steep = Math.min(Math.PI / 2, el + S.bend); g.position.set(x - core.x, floor + way.CR * Math.max(Math.cos(steep), 0.12) * (1 - 0.7 * S.crush) + 0.03 + lift - core.y, z - core.z); live.settle(floor); };
  const leanOn = (x, z) => { // 松手以后倒在哪：往右前方找，哪个方向的缸沿最低就靠哪，斜到刚好碰上
    const P = [], v = V(), iq = new THREE.Quaternion(), g = live.group, B = -way.CL / 2 + live.S.burnt + 0.9; tray.traverse((o) => { if (!o.isMesh || o.geometry.type === "CircleGeometry") return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > Math.max(0.4, tray.userData.floor) && a.getX(i) > 0.3 && a.getZ(i) > -0.4) P.push(a.getX(i) + tray.position.x, a.getY(i) + tray.position.y, a.getZ(i) + tray.position.z); });
    const hits = (el, az) => { lay(el, az, 0, x, z); iq.copy(g.quaternion).invert(); for (let i = 0; i < P.length; i += 3) { v.set(P[i] - g.position.x, P[i + 1] - g.position.y, P[i + 2] - g.position.z).applyQuaternion(iq); if (v.y > B && v.y < way.CL / 2 && v.x * v.x + v.z * v.z < way.CR * way.CR) return true; } return false; };
    let best = [80 * DEG, 18 * DEG]; for (let a = 10; a <= 26; a += 4) { let lo = 8 * DEG, hi = 80 * DEG; if (!hits(best[0] - 0.5 * DEG, a * DEG)) { hi = best[0]; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; if (hits(m, a * DEG)) lo = m; else hi = m; } best = [hi, a * DEG]; } } return { el: best[0] + 0.8 * DEG, az: best[1] }; };
  // 缸、烟蒂、灰一起往左滑走，烟盒滑回来
  async function leave(settle) {
    if (dead) return; mood(0); sfx.packGlide();
    if (way.gaze) { homing = true; face(true); } // 杯子一让开镜头就跟着回到盒子跟前，一趟走完，不等盒子停了再动
    // 还没散的烟跟着杯子一起走，边走边淡，不能留在原地盖到盒子上
    const plume = way.gaze ? [haze.line, haze.cloud] : [], thick = way.gaze ? [...haze.p.map((q) => [q, "dens", q.dens]), ...haze.path.map((q) => [q, "s", q.s])] : [];
    const g = live.group, go = [tray, g, soot, ...(roll ? [roll.under] : []), ...plume, ...bits.filter((b) => b.visible)].map((o) => [o, o.position.x]); await run(way.sip ? 860 : 620, (t) => { const e = way.sip ? calmly(t) : ease(t); away = 1 - e; for (const [o, x0] of go) o.position.x = x0 - 11 * e; for (const [q, k, v] of thick) q[k] = v * (1 - Math.min(1, t * 1.25)); crumbs.dx = 11 * e; crumbs.step(0, 1); settle?.(); }); g.visible = tray.visible = soot.visible = false; whole(); soot.material.opacity = 0; crumbs.clear(); for (const b of bits) b.visible = false; cg.shown = false; haze.clear(); for (const o of plume) o.position.x = 0; mode = "pack"; homing = false; if (!way.gaze) goal.pitch = 0.42; acting = false; paint(); keep();
  }
  const whole = () => { if (!roll) return; roll.live.rodM.cut.value = -1; roll.live.raw.position.y = 0; for (const o of [roll.chip.group, roll.claws.group, roll.under]) o.visible = false; };
  /* 夫人灭烟。元梁的主意：「用夫人这个大爪子把那个燃烧的部分切下来飞进杯子里」「剩下的烟不管抽完没抽完都放在桌子上，然后就退出这个场景」。
     爪子从右上角伸进来，亮一下刀，往左横着一挥；带火的那一截打着转飞进酒里，哧一声；手里剩下的平放到桌上。 */
  async function slash() {
    const g = live.group, S = live.S, { chip, claws, under } = roll, { wine, rim } = tray.userData, c = tray.position, top = c.y + rim, level = c.y + wine.level, any = () => Math.random() - 0.5, rest = way.RESTING, hand = claws.group;
    const snip = Math.min(S.burnt + 0.5, way.snip), y0 = -way.CL / 2 + snip, K = V(0, y0, 0).applyQuaternion(rest.q).add(rest.p), from = { p: g.position.clone(), q: g.quaternion.clone() }; // K：切在哪
    const P = (x, y) => hand.position.set(K.x + x, K.y + REACH + y, K.z), HIGH = 3.0, BACK = 0.16, FAR = -0.66;
    inHand(); hand.visible = true;
    await run(620, (t) => { const e = calmly(t), d = 1 - (1 - t) ** 3; led(g, from, rest, e, e); afloat(g); P(-0.9 + 1.6 * (1 - d), HIGH + 10 * (1 - d)); claws.swing(-0.16 + 0.12 * (1 - d), 0.35 + 0.65 * calmly(t)); claws.glint.value = -0.25 + 1.0 * t; });
    await run(260, (t) => { const e = calmly(t); P(-0.9 + 1.1 * e, HIGH + 0.7 * e); claws.swing(-0.16 + (BACK + 0.16) * e, 1 - 0.1 * e); claws.glint.value = 0.75 + 0.6 * t; });
    sfx.claw();
    let hit = null; const u0 = BACK / (BACK - FAR);
    const sever = () => { // 刀刃到了：火、灰和一小圈纸归切下来的那截，手里的剩一个齐齐的切口
      Object.assign(chip.S, { burnt: chip.long - 0.5, ash: Math.min(S.ash, chip.long - 0.7), lit: true, heat: Math.max(0.9, S.heat) }); chip.rod.material.envMapIntensity = live.rod.material.envMapIntensity;
      chip.group.quaternion.copy(g.quaternion); chip.group.position.set(0, y0 - chip.long / 2, 0).applyQuaternion(g.quaternion).add(g.position); chip.group.visible = true;
      live.rodM.cut.value = snip / way.CL; live.raw.position.y = snip; Object.assign(S, { burnt: 0, ash: 0, heat: 0, lit: false }); cg.lit = false; cg.last = 0; cg.still = 1; holo.dim();
      sparks.burst(K, 16, 0.75, -1); return fly(); };
    const fly = async () => { // 先往左上抛起来，再落进杯口。过杯沿的时候已经在正上方，不会磕到杯子
      const o = chip.group, q0 = o.quaternion.clone(), heart = V(0, chip.long / 2 - 0.8, 0), a = heart.clone().applyQuaternion(q0).add(o.position), peak = Math.max(a.y + 1.5, top + 2.1), G = 62, up = Math.sqrt((2 * (peak - a.y)) / G), down = Math.sqrt((2 * (peak - level)) / G), over = up + Math.sqrt((2 * (peak - top - 0.9)) / G), axis = V(0.22, 0.12, 1).normalize(), at = V(), turn = new THREE.Quaternion(); let puffed = 0;
      await run((up + down) * 1000, (t) => { const s = t * (up + down), k = Math.min(1, s / over), w = 1 - (1 - k) ** 1.35; at.set(a.x + (c.x + 0.1 - a.x) * w, peak - (G * (s - up) ** 2) / 2, a.z + (c.z + 0.15 - a.z) * w); turn.setFromAxisAngle(axis, 8.4 * t); o.quaternion.copy(q0).premultiply(turn); o.position.copy(heart).applyQuaternion(o.quaternion).negate().add(at); if (s > puffed) { puffed += 0.035; whiff(at, 1, 0.26, 0.16); } });
      o.visible = false; chip.S.heat = 0; cg.stubbing = false; sfx.stub("wine"); wine.ripple(at.x - c.x, at.z - c.z, 0.9);
      for (let i = 0; i < 9; i++) haze.puff(c.x - 0.1 + any() * 1.5, top - 0.5 - i * 0.05, c.z + any() * 0.8, any() * 0.9, 1.7 + i * 0.42, 0, 1.3 + i * 0.07, 3.4, 1.3 + Math.random() * 0.5, 0.24 - i * 0.012); // 哧一下，一口白汽从杯口散上来
    };
    await run(240, (t) => { // 横着一挥：快到烟跟前才落到这个高度，切过去就往上扬，刀尖从杯口上面掠过
      const u = t ** 1.6, k = Math.min(1, u / u0), lift = 1 - k * k * (3 - 2 * k), on = Math.max(0, (u - u0) / (1 - u0)); P(0.2 * lift, (HIGH + 0.7) * lift + 1.5 * on ** 1.4); claws.swing(BACK + (FAR - BACK) * u, 0.9); claws.glint.value = 0.35 + 0.8 * t; /* 挥的时候刀身再亮一道 */
      if (u >= u0) hit ??= sever(); });
    const off = run(430, (t) => { const e = 1 - (1 - t) ** 4; P(0, 1.5 + 2.2 * e); claws.swing(FAR - 0.5 * e, 0.9 + 0.1 * e); }).then(() => run(300, (t) => { P(0, 3.7 + 13 * t * t); claws.swing(FAR - 0.5, 1); })).then(() => { hand.visible = false; });
    // 手被带得轻轻一颤
    const k = new THREE.Quaternion(), Z = V(0, 0, 1), grip = GRIP.clone().applyQuaternion(rest.q).add(rest.p);
    await run(240, (t) => { k.setFromAxisAngle(Z, 0.045 * Math.sin(t * Math.PI) * (1 - t)); g.quaternion.copy(rest.q).premultiply(k); g.position.copy(rest.p).sub(grip).applyQuaternion(k).add(grip); });
    // 剩下的平放到桌上：银嘴朝着人，切口朝右上
    const lay = V(0.64, 0, -0.77).normalize(), flat = facing(V(-2.3, GROUND + way.CR + 0.02, 7.2).addScaledVector(lay, way.CL), lay.clone(), way.CL), v = V(), w = V(), now = { p: g.position.clone(), q: g.quaternion.clone() }, mid = (y0 + way.CL / 2) / 2, ring = cue(880, 0.92, "cigRest");
    under.visible = true;
    await run(880, (t) => {
      const e = calmly(t); led(g, now, flat, e, late(t, 0.04), V(0, 0.7, 0.4));
      let sink = 0; for (const y of [y0, way.CL / 2]) sink = Math.max(sink, GROUND + way.CR + 0.02 - v.set(0, y, 0).applyQuaternion(g.quaternion).add(g.position).y); g.position.y += sink;
      v.set(0, mid, 0).applyQuaternion(g.quaternion).add(g.position); w.set(0, -1, 0).applyQuaternion(g.quaternion); under.position.set(v.x, GROUND + 0.03, v.z); under.rotation.y = Math.atan2(-w.z, w.x); under.scale.x = Math.max(0.05, Math.hypot(w.x, w.z) * (1 - snip / way.CL)); under.material.uniforms.uUp.value = Math.max(0, v.y - GROUND - way.CR) * 1.1;
      ring(t); });
    await Promise.all([hit, off, wait(260)]); cg.still = 0; await leave();
  }
  async function stub(self) {
    acting = true;
    // 取消未吐出的一口，正在播的呼吸也在这里收住。短动画也不能把吐气带回烟盒。
    Object.assign(cg, { stubbing: true, hold: false, breath: 0, wait: 0, out: 0, load: 0, len: 0, spit: 0 });
    quiet("inS", "outS");
    paint("stub"); if (way.sip) return slash();
    const g = live.group, S = live.S, a = g.position.clone(), q = g.quaternion.clone(), [px, pz] = tray.userData.spot || [-0.42, -0.22], x = TRAY.x + px, z = TRAY.z + pz, floor = tray.position.y + tray.userData.floor, b0 = S.burnt, long = S.ash, heat = S.heat, az = 37 * DEG, roll = 1.2;
    // 先算好最后倒在哪
    const was = { burnt: b0, ash: long, crush: 0, bend: 0, short: 0 }; Object.assign(S, { burnt: b0 + 0.12, ash: 0.03, crush: 1, bend: 0.62, short: 0.26 }); const end = leanOn(x, z), low = Math.max(43 * DEG, end.el + 11 * DEG); Object.assign(S, was);
    lay(60 * DEG, az, roll, x, z, 1.5); const up = g.position.clone(), uq = g.quaternion.clone(); g.position.copy(a); g.quaternion.copy(q);
    await run(540, (t) => { const e = ease(t); S.heat = heat + (0.2 - heat) * e; g.position.lerpVectors(a, up, e); g.quaternion.slerpQuaternions(q, uq, e); afloat(g); });
    // 下压时姿态固定，按此时灰尾的实际最低点量行程。碰到缸底的那一帧才压亮并散灰。
    const contact = live.contact(V()), top = g.position.y, travel = Math.max(0, contact.y - floor);
    let hit = false;
    await run(190, (t) => {
      g.position.y = top - travel * t * t;
      if (hit || contact.y - (top - g.position.y) > floor + 1e-6) return;
      hit = true;
      cg.lit = false; cg.last = 0.78;
      S.heat = 0.95; live.settle(floor);
      sfx.stub(dish()); holo.dim();
      tmp.set(contact.x, floor + 0.1, contact.z);
      if (long > 0.06) scatter(tmp, long);
      crumbs.spill(tmp, 7, floor); whiff(tmp, 3, 0.34, 0.26);
      soot.position.set(x + 0.04, floor + 0.012, z + 0.02); soot.rotation.y = -az; soot.visible = true;
    });
    // 捻：头一小段压碎灰头，接着手腕来回拧，烟身越压越低
    let n = 0;
    await run(1050, (t) => {
      const w = Math.sin(t * Math.PI * 5) * (1 - 0.45 * t), press = Math.abs(Math.cos(t * Math.PI * 5)), k = 1 - (1 - t) ** 1.8, lift = 0.035 * (1 - press) * (1 - t);
      const collapse = Math.min(1, t * 10);
      S.ash = long + (0.03 - long) * collapse; S.crush = (0.35 + 0.65 * k) * collapse;
      S.bend = (0.16 + 0.54 * k + 0.07 * w) * collapse; S.short = (0.07 + 0.19 * k + 0.03 * press * (1 - t)) * collapse;
      S.burnt = b0 + 0.12 * k; S.heat = 0.95 * (1 - t) ** 2.4 * (0.75 + 0.25 * press); cg.last = 0.62 * (1 - t) + 0.16;
      lay((60 - 4 * collapse) * DEG + (low - 56 * DEG) * k + 3.2 * DEG * (1 - press) * (1 - t), az + (end.az - az) * k * 0.6 + 8.5 * DEG * w, roll + 0.62 * w, x + 0.10 * w * Math.sin(az) + 0.07 * k, z - 0.10 * w * Math.cos(az) + 0.05 * k, lift);
      soot.material.opacity = 0.75 * k;
      const beat = Math.floor(t * 5 + 0.5);
      if (beat > n) { n = beat; tmp.set(x + R() * 0.2, floor + 0.08, z + R() * 0.2); crumbs.spill(tmp, 3, floor); whiff(tmp, 1, 0.26, 0.20 * (1 - t) + 0.05); }
    });
    // 松手：先弹起来一点，再倒下去，在缸沿上磕两下停住
    S.heat = 0; cg.stubbing = false; const az1 = az + (end.az - az) * 0.6, X = x + 0.07, Z = z + 0.05;
    let el = low, ve = 0.9, previous = 0;
    await run(760, (t) => {
      const elapsed = (t - previous) * 0.76, steps = Math.max(1, Math.ceil(elapsed * 180)), h = elapsed / steps;
      previous = t;
      for (let i = 0; i < steps; i++) {
        ve -= Math.cos(el) * 15 * h; el += ve * h;
        if (el < end.el) { el = end.el; ve = Math.abs(ve) > 0.35 ? -ve * 0.26 : 0; }
      }
      const f = clamp((low - el) / Math.max(0.01, low - end.el), 0, 1), lean = az1 + (end.az - az1) * f;
      S.bend = 0.70 - 0.08 * Math.min(1, t * 3); S.short = 0.26;
      cg.last = 0.16 + 0.26 * Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5);
      lay(t < 1 ? el : end.el, t < 1 ? lean : end.az, roll + 0.22 * f, X, Z);
    });
    // 最后一缕烟，越来越细，断掉
    await run(self ? 1900 : 1500, (t) => { cg.last = 0.42 * (1 - t) ** 1.5; }); cg.last = 0; await leave(() => live.settle(floor));
  }

  /* 按键：左下是退，右下是往下走，位置不变，只换图标。烟盒那一屏底下没有键：点烟盒就能拆、开、撕、拿烟、合上（元梁定的）。烟按住就是吸 */
  const { backB, goB } = kit; let sparking = null;
  const draw_ = (v) => { if (v && (acting || !cg.lit)) return; cg.hold = v; if (!v) endDraw(); wake(); };
  function next() { // 盖子还在掀的时候点了不算
    if (acting || (lidGo > 0.5 && lidAt < 0.8)) return; if (stage === 0) return unwrap(); if (stage === 1 || lidGo < 0.5) return flip(true); if (stage === 2) return rip(); if (crate?.covering) return pull(crate.covering); const left = cigs.filter((x) => !x.gone), c = crate ? left.find((x) => !crate.under(x)) : left[0]; c ? pull(c) : left.length ? clear() : fresh();
  }
  async function spark(manual = false) {
    if (zip.press) return cap(!zip.open);
    if (cg.flameGo) return cap(false);
    if (sparking) return;
    const request = sparking = { manual };
    if (!zip.open) { cap(true); if (!zip.turnWheel) await wait(260); }
    if (request === sparking && zip.open && !dead) await ignite(150, request);
    if (request === sparking) { sparking = null; paint(); }
  }
  for (const b of [backB, goB]) b.addEventListener("click", () => !acting && b.go?.()); // 动画没演完，点了没反应
  const put = (b, v) => { b.go = v?.[2]; b.disabled = !v; b.classList.toggle("off", !v); b.setAttribute("aria-hidden", String(!v)); if (v) dress(b, v[0], v[1]); };
  function paint(step) {
    if (acting && down) drop0(); // 自动灭烟也会接管手势
    let l, r;
    if (mode === "lighter") { l = ["back", "返回", () => toLighter(false)]; r = ["lighter", (zip.press ? zip.open : cg.flameGo) ? "熄火" : "打火", spark]; }
    else if (mode === "smoke") { if (cg.lit && step !== "stub") { l = ["off", "灭烟", () => stub()]; r = ["ash", "弹灰", flick]; } }
    else if (held?.paper) { if (lidGo > 0.5) l = ["back", "放回盒里", () => putBack("in")]; } // 搁到桌上不用键：点一下纸外面就放下
    else if (held) { l = ["back", "放回", () => putBack()]; r = ["lighter", "点烟", toSmoke]; }
    if (reel) l = r = null; // 自动演示的时候画面上什么键都不留，碰一下就都回来
    put(backB, l); put(goB, r); goB.classList.toggle("lit", mode === "lighter" && !!cg.flameGo); const home = mode === "pack" && !held && !reel; kit.top.classList.toggle("off", !home); kit.top.setAttribute("aria-hidden", String(!home)); for (const b of [kit.packB, lighterB, setB]) b.disabled = !home || acting; dress(setB, ...(th.coffret ? ["sound", "音量"] : ["look", "外观"])); // 扁盒固定是定稿的样子，不换外观，那个键只管音量
  }
  lighterB.onclick = () => toLighter(true);

  let pending = null;
  const canTour = () => mode === "pack" && !held && !acting && !dead;
  const turnBox = () => new Promise((ok) => { tour = { start: null, ok, frames: way.gaze ? steadyTour(view, stance(lidGo > 0.5)[0], way.eye.pitch, calm) : planTour(view, lidGo, calm) }; wake(); });
  function showcase() {
    still();
    if (crate && !calm) return void play();
    turnBox();
    if (calm) confirmTour(); // 已经在默认角度也能看出双击生效了
    wake();
  }
  function advanceTour(now) {
    if (!canTour()) return stopTour();
    tour.start ??= now; // 首次编译着色器可能很慢，从实际能画的第一帧计时
    const done = sampleTour(tour.frames, now - tour.start, goal);
    Object.assign(view, goal);
    if (done) { const { ok } = tour; tour = null; ok(); }
  }
  function stopTour() {
    if (reel) { reel = null; mood(held ? 0.4 : 0); paint(); if (!acting) keep(); } // 停在哪就从哪接着玩，手里拿着的也归你
    if (!tour) return;
    const { ok } = tour; tour = null;
    Object.assign(goal, view, { zoom: 1 }); ok();
  }

  /* 扁盒的自动演示，从盒子现在的样子接着往下拆：还封着就先撕带子抽膜，再转一圈看六面，开盖，银徽页、说明书挨个拿到眼前，看完搁在桌上，
     抽走挡纸，抽一支烟转一圈看银环两面，就停在这：盒子开着，烟拿在手里，接着就能点。开着盖就直接从拿卡片开始。
     撕掉的膜不会再套回去，你自己抽走的挡纸也不会再变出来。镜头从头到尾不动。碰一下就停，停在哪就从哪接着玩。 */
  async function play() {
    const me = reel = { dark: false }, was = { stage, open: lidGo > 0.5, ...crate.pages }, { crest, note } = crate;
    const go = () => reel === me && !dead, flow = (t) => t * t * t * (10 + t * (6 * t - 15)), axis = V(0, 1, 0);
    // 手里的东西慢慢转过去：by 转多少，own 是绕它自己的长边转
    const turn = (ms, by, own) => { const c = held, q = c.quaternion.clone(), r = new THREE.Quaternion(); return run(ms, (t) => { if (!go() || held !== c) return; r.setFromAxisAngle(axis, by * flow(t)); if (own) c.quaternion.copy(q).multiply(r); else c.quaternion.copy(r).multiply(q); }); };
    const look = async (c) => { // 拿来的时候就偏着，转过来的路上银徽接住光。说明书再翻过去看另一面
      await pull(c, c === crest ? -0.46 : -0.24); if (!go()) return;
      if (c === crest) return turn(2600, 0.86);
      await turn(1500, 0.38); if (!go()) return; await turn(1500, Math.PI - 0.34); if (go()) await turn(1500, 0.36);
    };
    const steps = [];
    if (!was.stage) steps.push(unwrap, () => wait(450));
    if (was.open) steps.push(() => face(true)); else steps.push(turnBox, () => wait(150), () => flip(true), () => wait(1300));
    steps.push(() => { me.dark = true; mood(0.4); });
    if (crate.pile === note) steps.push(() => look(note), () => putBack("in")); // 两张都在桌上：先看盖在上面的说明书
    steps.push(() => look(crest), () => putBack("desk"));
    if (was.note === "in") steps.push(() => look(note), () => putBack("desk")); else steps.push(() => shift(note, "desk"));
    steps.push(() => wait(250)); if (was.strip === "in") steps.push(() => clear(), () => wait(250));
    steps.push(async () => { const c = cigs.find((x) => !x.gone); me.dark = false; if (!c) return mood(0); await pull(c); if (!go()) return; cg.spin.x = 0; await turn(3800, Math.PI * 2, true); if (go()) cg.spin.x = 0.0016; }); // 到这就完了，烟留在手里等你点
    paint();
    for (const step of steps) { await step(); if (!go()) { if (!dead) { paint(); keep(); } return; } }
    reel = null; paint(); keep();
  }

  // 首击只让触点泛一层柔光，交给合成器。等第二下时不必唤醒整个 3D 场景。
  const glow = el("div", "tap-light"); host.append(glow);
  let pulse, flash = 0;
  function unlight() {
    pulse?.cancel(); flash++;
    edge.emissive.setScalar(0); print.emissive.setScalar(0);
  }
  function highlight(e) {
    if (!glow.animate) return;
    pulse?.cancel();
    const r = canvas.getBoundingClientRect();
    glow.style.left = e.clientX - r.left + "px";
    glow.style.top = e.clientY - r.top + "px";
    pulse = glow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out" });
  }
  function confirmTour() {
    const id = ++flash;
    run(220, (t) => {
      if (id !== flash) return;
      const v = (1 - t) ** 2;
      edge.emissive.setScalar(v * 0.24); print.emissive.setScalar(v * 0.032);
    });
  }
  function clearTap() { clearTimeout(pending?.timer); pending = null; }
  function finishTap() {
    const p = pending;
    clearTap();
    if (p && canTour() && p.th === th && p.stage === stage && p.lid === lidGo) p.action?.();
  }
  function packTap(e, interrupted) {
    // 抬手就锁定命中对象。只延后执行，不用 280 ms 后的相机再做拾取。
    const action = !interrupted ? tapTarget(e) : null;
    if (!canTour()) return action?.();
    pending = { action, th, stage, lid: lidGo, x: e.clientX, y: e.clientY, type: e.pointerType,
      t: stamp(e), timer: setTimeout(finishTap, DOUBLE_MS) };
  }

  /* 单指转动；第二根手指落下就取消本次操作。 */
  const ZZ = V(0, 0, 1), ray = new THREE.Raycaster(); let down = null; const off = (e, o, y = 0) => { const r = canvas.getBoundingClientRect(), v = o.localToWorld(V(0, y, 0)).project(cam); return [e.clientX - r.left - ((v.x + 1) / 2) * r.width, e.clientY - r.top - ((1 - v.y) / 2) * r.height]; }, hit = (e, list) => { for (const o of list) o.updateWorldMatrix(true, false); /* 画面只算看得见的，这里自己补上 */ const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam); return ray.intersectObjects(list, false)[0]; };
  const still = () => { vel.yaw = vel.pitch = cg.spin.x = cg.spin.y = 0; };
  function drop0() {
    if (down) {
      clearTimeout(down.timer);
      if (down.kind === "nip") relax();
      if (down.kind === "lever" && zip?.press && zip.open) cap(false);
      if (down.roller?.fired && sparking?.manual) { sparking = null; sparks.clear(); }
      if (down.mode === "smoke") { cg.offGo.set(0, 0, 0); draw_(false); }
      still();
      if (dragging && !held && mode !== "smoke") { goal.yaw = view.yaw; goal.pitch = view.pitch; }
    }
    down = null; dragging = false; unlight();
  }
  function cancelInput() { clearTap(); stopTour(); drop0(); }
  const valid = d => down === d && d.mode === mode && d.held === held && !acting && !dead && !document.hidden;
  document.addEventListener("pointerdown", (e) => {
    if (e.target !== canvas || !e.isPrimary || e.button !== 0) cancelInput();
  }, true);
  document.addEventListener("click", (e) => {
    if (e.target !== canvas) cancelInput();
  }, true);
  canvas.addEventListener("pointerdown", (e) => {
    const interrupted = !!(tour || reel); if (reel) stopTour(); // 正走着的那一步先走完，再交给手
    if (!e.isPrimary || e.button !== 0 || acting || dead || document.hidden || document.body?.classList.contains("loading")) return;
    if (down) return cancelInput(); // 鼠标和触屏各自都有 primary
    const twice = isSecondTap(pending, e);
    if (pending && !twice) {
      const first = pending.action;
      finishTap(); // 点在别处不应吞掉首击
      if (first) return;
    }
    if (acting) return;
    clearTap(); stopTour(); still();
    if (!held && mode !== "smoke") { goal.yaw = view.yaw; goal.pitch = view.pitch; }
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    const d = down = { ...startPress(e, mode, cg.off), held, twice, interrupted };
    if (mode === "lighter" && zip.press && !zip.open) { // 按住按头保火，松手回弹；机身留给旋转
      const h = hit(e, zip.parts); if (h && zip.onKey(h)) { d.kind = "lever"; cap(true); return; }
    }
    if (mode === "lighter" && zip.turnWheel && zip.canStrike && !cg.flameGo && !sparking) {
      // 先在整个机身上取最近交点，锁定手指按住的那根滚轮。
      const h = hit(e,zip.parts);
      if (h?.object === zip.rub[0]) {
        const center = zip.wheel.getWorldPosition(V());
        const axis = V(0,1,0).transformDirection(zip.group.matrixWorld);
        const tangent = axis.cross(V().subVectors(h.point,center));
        const a = h.point.clone().project(cam), b = tangent.add(h.point).project(cam);
        const rect = canvas.getBoundingClientRect();
        const tx = (b.x-a.x)*rect.width/2, ty = (a.y-b.y)*rect.height/2;
        const len = Math.hypot(tx,ty);
        d.roller = { x: len > 3 ? tx/len : 1, y: len > 3 ? ty/len : 0,
          radius: clamp(len,12,36), angle: zip.wheel.rotation.z, fired: false };
      }
    }
    if (onBead(e)) {
      d.kind = "nip"; press();
      d.timer = setTimeout(() => { if (valid(d) && d.kind === "nip") { d.kind = "popped"; crack(); } }, 190);
    } else if (mode === "smoke") {
      d.timer = setTimeout(() => { if (valid(d) && d.kind === "tap") { d.kind = "draw"; draw_(true); } }, 170);
    } else if (canTour() && !interrupted) {
      if (!twice) highlight(e);
      return;
    }
    wake();
  });
  function move(e) {
    const d = down;
    if (!d || d.id !== e.pointerId) return;
    if (!valid(d)) return drop0();
    if (d.kind === "lever") return;
    const step = dragStep(d, e);
    if (!step) return;
    const { x, y, dx, dy, g, from } = step;
    if (g > 80) still(); // 停住以后松手偏一像素，不应带回停下前的速度
    if (from !== "drag") {
      clearTimeout(d.timer);
      if (from === "nip") relax();
      dragging = true; unlight();
    }
    wake();
    if (d.roller) {
      const r = d.roller;
      if (r.fired || !zip.canStrike || cg.flameGo || sparking) return;
      const distance = x*r.x + y*r.y;
      const angle = clamp(distance/r.radius, -1.22, .72);
      zip.turnWheel(r.angle + angle);
      if (angle < -.33 && !r.moved) { r.moved = true; sfx.roll(); }
      if (angle <= -1.12) { r.fired = true; spark(true); }
      return;
    }
    if (mode === "smoke") { cg.offGo.set(clamp(d.o.x + x * cg.cm, -3.2, 4.2), clamp(d.o.y - y * cg.cm, -2.2, 6.5), 0); return; }
    if (held) { const k = 0.0115 / Math.sqrt(view.zoom), [kx, ky] = held.paper ? [k * 0.9, k * 0.7] : [k, k]; spin(dx * kx, dy * ky); cg.spin.x = cg.spin.x * 0.6 + ((dx * kx) / g) * 0.4; cg.spin.y = cg.spin.y * 0.6 + ((dy * ky) / g) * 0.4; return; } // 纸竖着拿，上下是长边，要拖得更远才翻过去；松手滑一点点就停，不像烟那样转个不停
    goal.yaw += dx * 0.0095; goal.pitch += dy * 0.0075; vel.yaw = vel.yaw * 0.6 + ((dx * 0.0095) / g) * 0.4; vel.pitch = vel.pitch * 0.6 + ((dy * 0.0075) / g) * 0.4;
  }
  canvas.addEventListener("pointermove", move);
  const lift = (e) => {
    const d = down;
    if (!d || d.id !== e.pointerId) return;
    if (e.type !== "pointerup" || !valid(d)) return drop0();
    if (d.lx !== e.clientX || d.ly !== e.clientY) move(e);
    clearTimeout(d.timer); down = null; dragging = false;
    if (d.kind === "nip") crack();
    if (d.kind === "lever") return cap(false);
    if (mode === "smoke") { cg.offGo.set(0, 0, 0); return draw_(false); }
    const t = stamp(e);
    if (d.pt == null || t - d.pt > 80) still();
    const idle = canTour() && d.kind === "tap" && !d.interrupted;
    if (d.kind === "tap" && t - d.t < 500) {
      if (d.twice && canTour()) showcase();
      else packTap(e, d.interrupted);
    }
    if (!idle) wake();
  };
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(name, lift);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault(); if (e.ctrlKey || acting || dead || mode === "smoke") return;
    cancelInput();
    goal.zoom = clamp(goal.zoom * Math.exp(-e.deltaY * 0.0012), 0.7, held ? 5 : 4); wake();
  }, { passive: false });
  function tapTarget(e) {
    if (!acting && held?.paper) return hit(e, [held]) ? undefined : () => putBack("desk");
    if (acting || held) return;
    if (mode === "lighter") {
      const h = hit(e,zip.parts);
      if (zip.press) return h && zip.open ? () => cap(false) : undefined;
      if (zip.turnWheel) {
        if (h?.object === zip.rub[0] && zip.open && !cg.flameGo) return spark;
      } else if (zip.open && !cg.flameGo && Math.hypot(...off(e,zip.wheel)) < 30) return spark;
      if (h) return () => cap(!zip.open);
      return;
    }
    const available = guts.visible ? cigs.filter(c => c.visible && !c.gone) : [];
    if (crate) {
      const open = lidGo > 0.5, h = hit(e, [crate.base, crate.top, ...crate.sheets.filter((q) => q.at === "desk" || (open && q.visible)), ...(open ? available : [])]), o = h?.object;
      if (o?.at === "desk") return () => pull(crate.pile);
      if (stage < 3 || !open) return h ? next : null;
      if (lidAt < 0.8) return;
      if (o === crate.strip) return clear;
      if (o?.paper) return () => pull(o);
      if (available.includes(o)) return () => pull(o);
      const near = crate.covering ? null : available.filter((c) => !crate.under(c)).map((c) => [c, Math.hypot(...off(e, c, way.CL * 0.25))]).sort((a, b) => a[1] - b[1])[0];
      if (near?.[1] < 20) return () => pull(near[0]);
      return h ? (available.length ? () => flip(false) : fresh) : undefined;
    }
    const h = hit(e, [body, lidOut, ...(guts.visible && flap.visible ? [flap] : []), ...available]);
    if (stage < 3 || lidGo < 0.5) return h ? next : null;
    if (!guts.visible || lidAt < 0.8) return;
    if (available.includes(h?.object)) return () => pull(h.object);
    // 点到两支中间的缝也算拿烟；抽空了点一下就是新的一包。
    const left = available.map(c => [c, Math.hypot(...off(e, c, CL / 2))]).sort((a, b) => a[1] - b[1])[0];
    if (left?.[1] < 24) return () => pull(left[0]);
    if (h) return left ? () => flip(false) : fresh;
  }

  /* 外观面板：一屏放完，不用滚。颜色用色点，膜用名字 */
  function settings() {
    let preview;
    const cancelPreview = () => { if (preview) { preview(); preview = null; } };
    const set = (k) => (v) => { if (cfg[k] !== v) { cfg[k] = v; ink(); } }, at = (k) => () => cfg[k];
    const turn = (yaw) => {
      cancelPreview(); still();
      const face = yaw - 0.2, circle = Math.PI * 2;
      goal.yaw = face + Math.round((view.yaw - face) / circle) * circle;
      goal.pitch = 0; wake();
    };
    const amt = slider("覆膜强度", 1, cfg.amt, (v) => { cfg.amt = v; PU.uAmt.value = v * 1.5; wake(); keep(); }), bare = () => { const no = cfg.film === "matte" || cfg.film === "gloss"; amt.disabled = no; amt.classList.toggle("none", no); }; bare();
    const film = words(FILMS, at("film"), (v) => {
      cancelPreview(); still(); cfg.film = v; bare();
      PU.uFilm.value = FILMS.findIndex((f) => f[0] === v);
      if (!calm) {
        const y = goal.yaw, stop = preview = () => { goal.yaw = y; };
        run(900, (t) => { if (preview === stop) goal.yaw = y + Math.sin(t * Math.PI * 2) * 0.3 * (1 - t); },
          () => { if (preview === stop) cancelPreview(); });
      }
      wake(); keep();
    });
    film.classList.add("grid");
    const silver = ["silver", "银", "#cdd3db"], gold = ["gold", "金", "#d9ad50"];
    // 警示文：正面、背面各自开关，换一句换的是正对着你的那面
    const side = [["warnF", "正面", "nf", 0], ["warnB", "背面", "nb", Math.PI]], warn = el("div", "words"), more = key("mini", "swap", "换一句", () => { const back = Math.cos(goal.yaw + 0.2) < 0, s = side.find((x, i) => cfg[x[0]] && i === +back) || side.find((x) => cfg[x[0]]); if (!s) return; cfg[s[2]] = (cfg[s[2]] + 1) % 5; ink(); turn(s[3]); }), seen = () => { side.forEach(([k], i) => { warn.children[i].classList.toggle("on", cfg[k]); warn.children[i].setAttribute("aria-pressed", String(cfg[k])); }); more.disabled = !cfg.warnF && !cfg.warnB; };
    for (const [k, n, , yaw] of side) { const b = el("button", null, n); b.type = "button"; b.onclick = () => { cfg[k] = !cfg[k]; seen(); ink(); turn(yaw); }; warn.append(b); } seen(); warn.append(more);
    // 音量拉到底就是静音，点喇叭也是
    const vol = slider("音量", 100, isOn() ? getVolume() : 0, (v) => { if (v) setVolume(v); if (isOn() !== v > 0) setSound(v > 0); mark(); }), mute = key("mini", "sound", "静音", () => { setSound(!isOn()); if (isOn() && !getVolume()) setVolume(60); vol.put(isOn() ? getVolume() : 0); mark(); }), mark = () => dress(mute, isOn() ? "sound" : "mute", isOn() ? "静音" : "开声音"); mark(); vol.onchange = () => { if (isOn()) th.lighter === "star" ? sfx.cling(6) : sfx.zipStop(6); };
    const pair = el("div", th.strip?.more ? "pair stack" : "pair"); pair.append(row("锡纸", dots([silver, gold], at("liner"), set("liner"))), row("封条", dots([...(th.strip ? [["theme", "主题", th.strip.dot]] : []), ...(th.strip?.more?.map((x) => x.slice(0, 3)) || [silver, gold, ["red", "红", "#c23a40"]])], at("tape"), set("tape")))); const volume = el("div", "row"); volume.append(mute, vol);
    const parts = th.coffret ? [volume] : [film, amt, row("盒色", dots(th.COLORS, at("base"), set("base"))), row("烟嘴", dots([["theme", "主题", th.COLORS[0][0]], ["cork", "软木", "#d98f45"], ["white", "白", "#fdfcf8"], ["black", "黑", "#16161a"]], at("tip"), set("tip"))), pair, ...(th.whole ? [] : [row("警示", warn)]), volume];
    let observer;
    openSheet((s, p) => {
      s.append(...parts);
      syncPanel = () => { seen(); for (const group of s.querySelectorAll(".dots")) group.paint?.(); };
      observer = new ResizeObserver(() => makeRoom(p, panel !== p));
      observer.observe(p);
    }, () => {
      cancelPreview(); observer.disconnect(); syncPanel = null; makeRoom(null);
      if (!updating) book.release();
    }, setB);
  }
  setB.onclick = () => { if (!acting) settings(); };

  /* 开始：先画没拆开的样子（或合着盖的样子），内容补好了再开盖 */
  applyLook(first); first = null; if (way.gaze) goal.pitch = view.pitch = way.eye.pitch; setStage(restoreSlots(mine())); lidAt = lidGo = 0; guts.visible = lidGuts.visible = false; fitRoom(); shot.h = 0; { const g = want(); Object.assign(shot, g); } draw(); canvas.classList.add("on"); setTimeout(() => !dead && document.documentElement.classList.add("live"), 1200); // 画面出来以后撤掉垫底的封面图，万一哪帧没跟上，露出来的是暗底
  kit.step?.(93);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dead = true; cancelInput(); clock.pause(); document.documentElement.classList.remove("live"); kit.lost(); });
  const resume = () => { if (!dead && !document.hidden) clock.resume(); };
  const hush = (e) => {
    cancelInput(); draw_(false);
    if (document.hidden || e.type === "pagehide") {
      clearTimeout(sheenTimer); clock.pause(); quiet("inS", "outS");
      if (mode === "lighter" && (cg.flameGo || sparking)) {
        sparking = null; sparks.clear(); douse(); cg.flame = 0; zip.snap(0); paint();
      }
    } else resume();
  };
  if (document.hidden) clock.pause();
  document.addEventListener("visibilitychange", hush);
  addEventListener("pagehide", hush); addEventListener("pageshow", resume);
  // 改过外观的，架子上也摆他改的样子：转到正面截一张，再原样转回来，屏幕上看不出来
  function look() {
    if (crate) return null; // 扁盒没有能改的印刷
    if (plain(th, cfg) && cfg.film === th.LOOK.film && cfg.tape === th.LOOK.tape && cfg.amt === th.LOOK.amt) return null;
    const was = [{ ...view }, { ...shot }, lid.rotation.x, guts.visible, lidGuts.visible], c = document.createElement("canvas");
    try {
      Object.assign(view, { yaw: 0, pitch: 0.02, zoom: 1 }); lid.rotation.x = 0; guts.visible = lidGuts.visible = false;
      Object.assign(shot, { h: H * 1.24, w: 7.2, x: 0, y: 0 }); draw(false);
      const p = [[-W / 2, H / 2], [W / 2, -H / 2]].map(([x, y]) => {
        const v = V(x, y, D / 2).applyMatrix4(root.matrixWorld).project(cam);
        return [((v.x + 1) / 2) * canvas.width, ((1 - v.y) / 2) * canvas.height];
      });
      c.width = Math.round(p[1][0] - p[0][0]); c.height = Math.round(p[1][1] - p[0][1]);
      const ctx = c.getContext("2d");
      if (!ctx || !c.width || !c.height) return null;
      ctx.drawImage(canvas, p[0][0], p[0][1], c.width, c.height, 0, 0, c.width, c.height);
      return c.toDataURL("image/webp", 0.92);
    } finally {
      c.width = c.height = 0;
      Object.assign(view, was[0]); Object.assign(shot, was[1]); lid.rotation.x = was[2];
      guts.visible = was[3]; lidGuts.visible = was[4]; draw();
    }
  }
  return { change, look, pull, clear, flip, get crate() { return crate; }, get way() { return way; }, get tray() { return tray; }, cigs, get theme() { return th.id; }, get cfg() { return cfg; }, view, goal, cg, get live() { return live; }, renderer, scene, set, cam, haze, runs, rest, draw, wake, setStage, next, fresh, get zip() { return zip; }, get mode() { return mode; }, get stage() { return stage; }, get playing() { return !!(reel || tour); }, get acting() { return acting; }, get away() { return away; }, get ready() { return ready; }, get held() { return held; }, bead, crack };
}
