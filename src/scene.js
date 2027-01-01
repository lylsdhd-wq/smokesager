// 主画面：拆塑封、开盖、撕锡纸、抽一根拿在手里看、用打火机点上、慢慢抽完。
//   平时不画：有东西在动才画（wake → tick），停了就不占电。
//   载入分两批：先把没拆的盒子画出来（印张、塑封、环境光、桌子），其余（烟支、锡纸、打火机、烟）在后台补，补好之前盖子里的东西看不到也不画。
import * as THREE from "three";
import { frameLoop, physicsTime, motionQuality, ignitionPuffs } from "./timing.js";
import { W, H, D, SHEET_W, SHEET_H, cut, wall, shell, rim, band, onBack, frameTop, tear } from "./geo.js";
import { hole, setLogo, clearDyes } from "./print.js"; import { towTexture } from "./ends.js";
import { printMaterial, FILMS, filmMaterials, glare, gild } from "./look.js";
import { painter, noises, light, buildSet, KEY } from "./stage.js";
import { color, fromCanvas, unpacker, free, discard, gather } from "./tex.js";
import { Haze } from "./haze.js";
import { stepAsh, intoWine } from "./ash.js";
import { peelTape, sealOf } from "./tape.js";
import { originals } from "./art.js";
import { changes, original, plain, prepareLook } from "./appearance.js";
import { THEMES, opening } from "./themes.js";
import { buildTray, loadTray } from "./tray.js"; import { bead, squeezable, loaded } from "./capsule.js"; import { Holo } from "./holo.js"; import { Shades, loadShades } from "./shades.js"; import { calm as shine } from "./metal.js";
import { sfx, loop, link, warm } from "./sound.js";
import { line, isOn, setSound, getVolume, setVolume } from "./engine.js";
import { buildLighter, loadLighter, buildFlame, LW, LH, LD } from "./lighter.js";
import { standard, foiled, onPaper, pearl, grain, ashLump, Sparks, Crumbs } from "./cig.js";
import { buildFolio } from "./folio.js";
import { onMarble } from "./holder.js";
import { makeRack, exposed } from "./rack.js";
import { el, key, face as dress, row, words, dots, slider, sheet as openSheet } from "./ui.js";
import { url, own, decoded, use, staging } from "./store.js";
import { planTour, sampleTour } from "./showcase.js";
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


const GROUND = -H / 2, TRAY = V(-2.15, GROUND, -1.1); // 桌面高度、烟灰缸位置

const LOOKDOWN = 0.24; // 抽烟时镜头往下看多少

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
  let format = th.format || standard, CL = format.length, CR = format.radius, MAX = format.burn;
  let folio = null, rack, deck, inspecting = null, parked = null;
  let LIGHTING, RESTING, DRAWING;
  const LIGHTING_TIP = V(-1.2,3.75,-.2);
  const pose = (tip, t, roll = 0) => { t.normalize(); const q = new THREE.Quaternion().setFromUnitVectors(DOWN, t).multiply(new THREE.Quaternion().setFromAxisAngle(UP, roll)); return { p: tip.clone().addScaledVector(t, -CL / 2), q }; };
  function poses() {
    LIGHTING = pose(LIGHTING_TIP, format.flat ? V(-.72,.43,-.56) : V(-.86,.34,-.36), format.flat ? 1.93 : 1.5);
    RESTING = format.flat ? pose(V(.81,5.26,.93), V(-.232,.753,-.616), .73) : pose(V(-1.75,2.62,-1), V(-.57,.75,-.28), 1.2);
    DRAWING = pose(V(1.55,1,-2.4), V(-.13,.3,-.95), format.flat ? .42 : 1.2);
  }
  const homeView = (open=false) => {
    if(!format.flat)return {yaw:-.42,pitch:open?.42:.13,zoom:1};
    if(!open)return {yaw:-.17,pitch:1.09,zoom:1};
    return folio?.topPage ? {yaw:24*Math.PI/180,pitch:33*Math.PI/180,zoom:1}
      : {yaw:-.36,pitch:.79,zoom:1};
  };


  /* 场景：world 跟着镜头俯仰（桌子、背景、桌上的东西、主灯都在里面），root 是盒子自己转 */
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" }), canvas = renderer.domElement, P = painter(renderer), U = unpacker(renderer, P), noise = noises(renderer, P);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 4, 140);
  const fonts = (t) => Promise.all([codeFonts(), t.titleFile && titleFont(t)]);
  let [env, set, slopes, first] = await Promise.all([
    light(renderer, P, U), buildSet(renderer, scene, P, noise.stone), U.slopes("film-d"),
    prepareLook(renderer, U, th, cfg, book, fonts, { sheet: true, tape: true }),
  ]);
  kit.step?.(90);
  host.append(canvas); const world = set.world, root = new THREE.Group(), pack = new THREE.Group(), guts = new THREE.Group(), hand = new THREE.Group(), GY = KEY.y - GROUND;
  scene.environment = env.texture; set.dress(th.set); scene.add(hand); world.add(root); root.add(pack); pack.add(guts); pack.position.y = -H / 2; set.U.uKey.value.y = GY;
  const sun = new THREE.PointLight(0xfff3e4, 0, 0, 2), fire = new THREE.PointLight(0xff9a42, 0, 0, 1.6), ember = new THREE.PointLight(0xff5a20, 0, 2.6, 1.8); sun.position.copy(KEY); world.add(sun, fire, ember);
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
  // 几何与渲染贴图分开。7、6、7 和 10、10 不共用一支定长的模型。
  const cigSide = foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 })), endA = new THREE.MeshStandardMaterial({ roughness: 0.92, normalScale: new THREE.Vector2(0.8, 0.8) }), endB = new THREE.MeshStandardMaterial({ roughness: 0.72, vertexColors: true }), heldSide = squeezable(foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 })));
  const COAT = [cigSide, endA, endB];
  let cigs, cigG, cigFine, cigIn, live;
  function useFormat() {
    const next = th.format || standard;
    if (rack?.format !== next) {
      rack?.drop();
      format=next; CL=format.length; CR=format.radius; MAX=format.burn;
      rack=makeRack(format,COAT);
      ({cigs, held:cigG, fine:cigFine, packed:cigIn, live}=rack);
      world.add(live.group); poses();
      endA.roughness=format.flat ? .95 : .92;
      cigSide.bumpScale=format.flat ? .0045 : 1.4;
      for(const mat of [cigSide,live.rodM]){
        if(format.tip)mat.defines.SLIM_TIP=(format.tip/CL).toFixed(7);
        else delete mat.defines.SLIM_TIP;
        mat.needsUpdate=true;
      }
    }
    rack.turn(th);
    deck=folio?.deck || guts;
    pack.visible=!folio;
    deck.add(...cigs);
  }

  body.renderOrder = lidOut.renderOrder = -1; // 外壳先画，盖住的就不用再上色

  /* 点着的那支、火苗、火星、烟灰缸；打火机要等贴图 */
  let zip = null, flame = buildFlame(); const candle = flame, size = () => zip?.size || { w: LW, h: LH, d: LD, split: 3.6 }, sparks = new Sparks(world), crumbs = new Crumbs(world), haze = new Haze(world, noise.cloud); world.add(flame); const holo = new Holo(world, set.U.uRes); // 烟嘴外面那层屏幕
  const tray = new THREE.Group(); tray.visible = false; tray.position.copy(TRAY); world.add(tray); // 模型在第二批里做
  const ashM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), lump = ashLump(), bits = Array.from({ length: 13 }, (_, i) => { const b = new THREE.Mesh(lump, ashM); b.v = V(); b.big = i < 6; b.visible = false; world.add(b); return b; });

  /* 印刷。准备时不改正在显示的材质，替换时才归还旧图。 */
  const replace = (m, k, t) => { free(m[k]); m[k] = t; m.needsUpdate = true; };
  function applyLook(q) {
    if (!rack || q.panels || (q.sheet && q.cig)) {
      if (folio) { folio.drop(); folio=null; }
      free(set.U.tSlab.value);
      set.U.tSlab.value=q.slab || null;
      grain.value=th.format?.flat ? 0 : 1;
      if(q.panels) {
        own?.drop(); own=null;
        folio=buildFolio(th.format,q.panels,PU);
        folio.group.position.y=GROUND;
        root.add(folio.group);
      }
      useFormat();
    }
    glare.value = th.glare || 1; gild.value = th.gild || 0;
    if (q.sheet) {
      replace(print, "map", q.sheet[0]); free(PU.uPlate.value); PU.uPlate.value = q.sheet[1];
    }
    PU.uFilm.value = FILMS.findIndex((f) => f[0] === cfg.film); PU.uAmt.value = cfg.amt * 1.5; PU.uTrim.value = th.whole ? 1 : 0;
    if (q.cig) {
      if (cigSide.bumpMap !== cigSide.metalnessMap) free(cigSide.bumpMap);
      replace(cigSide, "map", q.cig[0]); replace(cigSide, "metalnessMap", q.cig[1]);
      cigSide.roughnessMap = cigSide.metalnessMap;
      cigSide.bumpMap = q.cig[2] ?? cigSide.metalnessMap;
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
      light(renderer, P, U, "env-m"), loadLighter(U, t, renderer, P), t.format?.flat ? null : color("inside-c"), t.format?.flat ? null : U.mask("inside-f"),
      loadTray(U, t), t.format?.flat ? null : images.load(false),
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
      setLogo(pics?.logo.img);
      try { lighter = buildLighter(metal, m.texture); bowl = buildTray(t, metal.ronson?.texture ?? m.texture, plate); }
      finally { setLogo(null); clearDyes(); }
      const fiber = towTexture(t.format?.flat ? undefined : t.hollow && hole);
      tips = [fromCanvas(fiber.color, { up: false }), fromCanvas(fiber.normal, { srgb: false, up: false })];
      for (const x of [metal.map, metal.crown, inC]) if (x) { await frame(); renderer.initTexture(x); }
      return { m, lighter, bowl, plate, inC, inF, tips, handprint, shades, drop };
    } catch (e) { drop(); throw e; }
  }
  function install({ m, lighter, bowl, plate, inC, inF, tips, handprint, shades }) {
    zip?.drop(); metalEnv?.dispose(); metalEnv = m;
    foilM.envMap = flapM.envMap = m.texture; foilM.envMapIntensity = flapM.envMapIntensity = th.bright?.[0] || 0.75;
    for (const x of [cigSide, live.rod.material]) { x.envMap = th.bright ? m.texture : null; x.needsUpdate = true; }
    onPaper.value = th.bright?.[2] ?? 1; pearl.value = th.pearl || 0;
    replace(inner, "map", inC); replace(inner, "metalnessMap", inF); inner.roughnessMap = inF;
    replace(endA, "map", tips[0]); replace(endA, "normalMap", tips[1]);
    foilM.needsUpdate = flapM.needsUpdate = true;
    zip = lighter; { const f = zip.flame || candle; if (f !== flame) { world.remove(flame); world.add((flame = f)); } }
    if (zip.press) zip.strike = () => {
      sparks.strike(local(zip.spark(V())),local(zip.wick(V())),true);
      sfx.crownStrike();
    };
    zip.hit = (open, v) => {
      if (zip.press) {
        if (open) {
          if (!cg.flameGo) sfx.crownCatch();
          cg.flameGo = 1;
        } else {
          douse(); cg.flame = 0; zip.heat(now(),0); sfx.crownReturn(v);
        }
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
      try {
        if (renderer.extensions.has("KHR_parallel_shader_compile")) done = renderer.compileAsync(scene, cam);
        else renderer.compile(scene, cam);
      }
      finally { renderer.setRenderTarget(null); }
      await done;
    } catch (e) { if (!dead) console.warn("着色器预编译未完成", e); }
  }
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
    renderer.initTexture(cigSide.map);
    kit.step?.(98); await compile(); ready = true;
    if (stage >= 2 && !lidGo && !acting) {
      pop(true); goal.pitch = homeView(true).pitch;
      if(folio)goal.yaw=homeView(true).yaw;
    }
    paint(); wake();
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
      recut(); applyLook(q); install(gear);
      const st = restoreSlots(mine());
      setStage(st); mood(0); dim = 0; still();
      Object.assign(goal, homeView(st >= 2));
      Object.assign(view, goal); lid.rotation.x = -lidAt * 2.15;
      edge.color.setScalar(0.03 + 0.93 * lidAt); guts.visible = lidGuts.visible = lidAt > 0;
      Object.assign(shot, want()); keep();
      await cancellable(compile(), signal);
    } finally {
      acting = false; paint(); wake();
    }
  }

  /* 镜头和动作 */
  const view = homeView(), goal = { ...view }, vel = { yaw: 0, pitch: 0 }, shot = { h: 0, w: 0, x: 0, y: 0 }, pad = { t: 0, b: 0 };
  let mode = "pack", stage = mine().stage || 0, lidAt = 0, lidGo = 0, lidV = 0, held = null, acting = false, dragging = false, dead = false, dim = 0, dimGo = 0, away = 0, up = 0, room = { w: 1, h: 1 }, top = Math.min(2, devicePixelRatio || 1), spun = 0, tickN = 0, back = 0, ready = false; const runs = new Set();
  const cg = { lit: false, stubbing: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, puff: 0, last: 0, inS: null, outS: null, flameS: null, flame: 0, flameGo: 0, shown: false, mouth: 0, spit: 0, off: V(), offGo: V(), tilt: 0, spin: { x: 0, y: 0 } };
  const turned = { yaw: 0, pitch: 0 };
  const quality = motionQuality();
  const clock = frameLoop(tick, () => {
    if (!dead && set.scale(1)) { draw(); return true; } // 静止后只补一帧全清晰度
  }, () => { if (!dead) P.run(set.last, null); });
  let sheenTimer;
  const now = clock.seconds, wake = () => { if (!dead) clock.wake(); };
  const run = (ms, fn, done, delay = 0) => new Promise((ok) => { runs.add({ t: -delay, ms: calm ? Math.min(ms, 120) : ms, fn, done: () => { done?.(); ok(); } }); wake(); }), wait = (ms) => run(ms, () => {});
  const want = () => { // 要把多大一块装进画面（厘米）、对准哪
    const c = Math.cos(view.pitch);
    if (folio && mode==="pack") {
      if (inspecting) {
        if(inspecting===folio.flap && !inspecting.onDesk)
          return {h:16.4,w:16.5,x:0,y:-.45};
        return {h:12.3,w:inspecting===folio.flap?16.1:14.9,x:0,y:0};
      }
      if (held) {
        const extent=Math.abs(UP.clone().applyQuaternion(held.quaternion).x);
        return { h:16.2, w:Math.max(9.4,extent*12.9+1.8), x:0, y:.2 };
      }
      if(folio.flap.onDesk || folio.flap.landing)return folio.bounds(view,cam,room,pad,parked);
      const open=clamp(lidAt,0,1);
      const sx=Math.sin(view.yaw),cx=Math.cos(view.yaw),sy=Math.sin(view.pitch);
      const width=Math.abs(cx)*format.width + Math.abs(sx)*(format.depth + 1.9*open);
      return {h:11.6+open*5.7,w:Math.max(14.1,width+1.25),
        x:-sx*1.38*open,y:(GROUND+.8+2.9*open)*c+sy*cx*1.35*open+up*.5};
    }
    if (folio && mode==="smoke" && (cg.lit || cg.shown)) {
      const t=cg.dip || 0, down=cg.lower || 0;
      const follow=(a,b)=>THREE.MathUtils.lerp(a,b,down);
      return {h:follow(18.6-7.3*t,17.8),w:follow(11.25-4.4*t,14.8),
        x:follow(-.16-1.73*t,-1.83),y:follow(1.3+1.81*t,-7.05)};
    }
    if (mode === "smoke") return !cg.shown && zip?.stand ? zip.stand.frame : cg.lit || cg.shown ? { h: 17.2, w: 9.4, x: 0, y: 2.5 } : { h: 13.4, w: 8.6, x: 0.3, y: 2.0 };
    if (mode === "lighter" && zip.frame) { const f = zip.open ? zip.frame.open : zip.frame.shut; return { h: f.h, w: f.w, x: f.x, y: (GROUND + zip.size.h / 2) * c + f.y }; }
    if (mode === "lighter") return zip.open ? { h: 11.2, w: 9, x: -0.7, y: (GROUND + LH / 2) * c + 1.1 } : { h: 8.6, w: 6.4, x: 0, y: (GROUND + LH / 2) * c };
    if (held) return { h: 11.4, w: 6.7, x: 0, y: 0.35 };
    return { h: H * (1.24 + lidAt * 0.2), w: 7.2, x: -lidAt * Math.sin(view.yaw), y: lidAt * 0.55 + up * 0.5 };
  };
  const qa = new THREE.Quaternion(), XX = V(1, 0, 0), spot = V(), tail_ = () => -CL / 2 + live.S.burnt - live.S.ash;
  const afloat = (g) => { // 整根烟都不能插进桌子和烟灰缸：离缸越近，要抬得越高，到缸沿正上方时刚好过得去
    live.gravity();
    const { reach = 0, rim = 0 } = tray.visible ? tray.userData : {}, a = tail_() - 0.2, b = CL / 2; let up = 0;
    for (let i = 0; i <= 28; i++) { live.middle(a + ((b - a) * i) / 28, spot).applyQuaternion(g.quaternion).add(g.position); const d = Math.hypot(spot.x - tray.position.x, spot.z - tray.position.z), t = clamp((reach + CR + 1.5 - d) / 1.5, 0, 1); up = Math.max(up, GROUND + 0.06 + CR + (rim ? (rim + 0.06) * t * t * (3 - 2 * t) : 0) - spot.y); }
    g.position.y += up; };
  const spin = (dx, dy) => { (inspecting || held).quaternion.premultiply(qa.setFromAxisAngle(UP, dx)).premultiply(qa.setFromAxisAngle(XX, dy)); };
  function tick(t, dt, interval) {
    if (dead) return false;
    const physical = physicsTime(dt);
    let on = false;
    if (tray.visible) tray.userData.wine?.step(dt / 1000);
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
          spin(w.x * h, w.y * h); const f = .9955 ** h; w.x *= f; w.y *= f; on = true;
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
    const k = 1 - Math.exp(-dt / (dragging ? 28 : 95)); for (const n in view) { const d = goal[n] - view[n]; if (Math.abs(d) > 0.0004) { view[n] += d * k; on = true; } else view[n] = goal[n]; }
    { const w = ((Math.abs(view.yaw - turned.yaw) + Math.abs(view.pitch - turned.pitch)) * 16.7) / Math.max(dt, 4); Object.assign(turned, { yaw: view.yaw, pitch: view.pitch }); spun = w > spun ? spun + (w - spun) * 0.7 : spun + (w - spun) * (1 - Math.exp(-dt / 150)); shine.value = 1 / (1 + (spun / 0.022) ** 2); if (shine.value < 0.995) on = true; else shine.value = 1; } // 转多快：反光跟着散开、收拢
    if (Math.abs(lidGo - lidAt) + Math.abs(lidV) > 0.006) { // 盒盖：约 0.2 秒掀开或合上，碰到的那一下才出声
      on = true; for (let n = Math.ceil(physical / 9), h = physical / 1000 / n; n--; ) { const was = lidAt; lidV += (lidGo ? (1 - lidAt) * 190 - lidV * 17 : -lidAt * 130 - lidV * 9) * h; lidAt += lidV * h; if (lidGo && was < 1 && lidAt >= 1 && lidV > 0.8) sfx.lidStop(lidV); if (lidAt < 0) { lidAt = 0; if (lidV < -0.8) sfx.lidShut(-lidV); lidV *= -0.16; } }
    } else { lidAt = lidGo; lidV = 0; } lid.rotation.x = -lidAt * 2.15; edge.color.setScalar(0.03 + 0.93 * Math.min(1, lidAt * 6)); guts.visible = lidGuts.visible = lidAt > 0.002 || lidGo > 0.5; folio?.moveLid(lidAt);
    { const b = held || (folio && mode==="smoke" && !cg.shown) ? 1 : 0; if (Math.abs(b - back) > 0.002) { back += (b - back) * (1 - Math.exp(-dt / 240)); on = true; } else back = b; }
    const g = want(), q = shot.h ? 1 - Math.exp(-dt / 260) : 1;
    // 盒盖打开后重心偏向背面，环绕时横移要跟上转角，否则边缘会出画。
    if (tour && lidGo) shot.x = g.x;
    if (folio?.flap.onDesk && mode==="pack" && !acting && !held && !inspecting && !back &&
        (tour || dragging || spun>.006)) Object.assign(shot,g);
    for (const n in shot) { const d = g[n] - shot[n]; if (Math.abs(d) > 0.002) { shot[n] += d * q; on = true; } else shot[n] = g[n]; }
    if (Math.abs(dimGo - dim) > 0.002) { dim += (dimGo - dim) * (1 - Math.exp(-dt / 320)); on = true; } else dim = dimGo;
    if (zip?.flow && zip.group.visible) zip.flow(calm ? 0 : now());
    if (smoulder(dt, dt / 1000)) on = true;
    if (holo.step(t, dt, calm)) on = true;
    const more = on || dragging;
    // 只有端详这只打火机时才低频更新清漆。火焰和手势沿用正常帧率。
    if (sheenTimer != null) { clearTimeout(sheenTimer); sheenTimer = null; }
    if (!more && mode === "lighter" && zip.flow && !calm) sheenTimer = setTimeout(wake,100);
    const subject = held ? "held" : cg.lit ? "lit" : mode === "pack" && lidGo ? (stage >= 3 ? "open" : "foil") : mode;
    set.scale(sheenTimer != null ? 1 : quality(interval, `${th.id}/${subject}/${room.w}/${room.h}`));
    tickN++; draw(!more || tickN % (mode === "smoke" && !acting ? 3 : 2) === 0); // 停下那帧一定画倒影
    kit.beat?.(t);
    return more;
  }
  const tmp = V(), tip = V(), qw = new THREE.Quaternion(), local = (v) => world.worldToLocal(v);
  function draw(mirror = true) {
    scene.environmentIntensity = 0.92 - dim * 0.52; if (zip) zip.lit(1 - dim * 0.30); holo.lit(1 - dim * 0.32); if (th.bright) cigSide.envMapIntensity = live.rod.material.envMapIntensity = th.bright[1] * (1 - dim * 0.3); const far = th.set.lamp?.[2] || 1; sun.position.copy(KEY).multiplyScalar(far); set.U.uKey.value.set(sun.position.x, sun.position.y - GROUND, sun.position.z); sun.intensity = 232 * far * far * (1 - dim * 0.72) * (th.set.lamp?.[1] || 1); sun.color.setHex(th.set.lamp?.[0] || 0xfff3e4); set.U.uDim.value = 1 - dim * 0.62; set.back.material.uniforms.uDim.value = 1 - dim * 0.5; root.visible = away < 0.995;
    // 横盒和说明卡一起退到画面左侧。点烟时延续同一段移动，避免黑纸和银字叠在卡片上。
    const slide = folio ? 16.7 * (away + back * (1-away)) : 15 * away + 1.2 * back;
    root.position.set(-slide, up, -(cg.lower && mode==="pack" ? 8 : 2) * away - 9 * back); root.rotation.y = view.yaw; if (mode === "lighter") zip.group.rotation.set(0, view.yaw, 0);
    const F = set.U.uFoot.value, T = set.U.uTurn.value, foot = (i, on, x, z, hx, hz, yaw, r, h) => { F[i].set(x, z, on ? hx : 0, hz); T[i].set(Math.cos(yaw), Math.sin(yaw), r, h); }, zg = zip?.group; foot(0, root.visible, root.position.x, root.position.z, (format.width || W)/2, (format.depth || D)/2, view.yaw, 0.09, up); if (zg) foot(1, zg.visible, zg.position.x, zg.position.z, zip.foot?.[0] ?? size().w / 2, zip.foot?.[1] ?? size().d / 2, zg.rotation.y, zip.foot ? -1 : zip.size ? 0.09 : 0.24, Math.max(0, zg.position.y - size().h / 2 - GROUND)); { const { r, half = r, turn = 0, round = r } = tray.userData; foot(2, tray.visible, tray.position.x, tray.position.z, half, half, turn, round, Math.max(0, tray.position.y - GROUND)); } set.U.uTall.value.set(format.height || H, zip?.open ? size().split : size().h, tray.userData.tall || 1.1); if (th.set.moon) { set.U.uCut.value.set(0, 0, tray.userData.cut || 0); const [a, b] = set.U.uRod.value, g = live.group; if (g.visible) for (const [v, y] of [[a, CL / 2], [b, tail_()]]) { live.middle(y, v).applyQuaternion(g.quaternion).add(g.position); v.y -= GROUND; } set.U.uRodR.value = g.visible ? CR : 0; set.U.uRodK.value = 1 - THREE.MathUtils.smoothstep(b.y, 1.5, 4); } // 烟拿在手里悬着就不落影子，按进烟灰缸才有
    if (folio) {
      folio.cover(set.U.uCover.value);
      const g=live.group;
      if (parked && !cg.lower) {
        g.visible=root.visible;
        parked.pose(g,view.yaw,root.position);
      }
      const [start,end]=set.U.uRod.value;
      set.U.uRodK.value=0;
      if (g.visible) {
        start.set(0,tail_()+.043,0).applyQuaternion(g.quaternion).add(g.position);
        end.set(0,CL/2-.028,0).applyQuaternion(g.quaternion).add(g.position);
        start.y-=GROUND;end.y-=GROUND;
        set.U.uRodR.value=CR;
        set.U.uRodK.value=1-THREE.MathUtils.smoothstep(Math.min(start.y,end.y),.38,1.82);
      }
      for(const [o,light] of [[folio.card,set.U.uCard.value],[folio.flap,set.U.uLeaf.value]]){
        const p=o.position;
        light.w=root.visible && o.parent===folio.group && o.onDesk ? 1 : 0;
        if(light.w>0){
          const a=Math.cos(view.yaw), b=Math.sin(view.yaw);
          light.x=root.position.x+a*p.x+b*p.z;
          light.y=root.position.z-b*p.x+a*p.z;
          light.z=view.yaw+o.rotation.y;
        }
      }
    }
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
        fire.position.y += .66 * flame.scale.y * Math.max(profile.x,profile.y);
      } else {
        flame.position.y -= .42;
        flame.quaternion.copy(qw.setFromRotationMatrix(world.matrixWorld).invert()).multiply(cam.quaternion);
        fire.position.set(flame.position.x,flame.position.y+1.92,flame.position.z+.12);
      }
    }
    if (haze.shades?.on) haze.shades.behind(live, cam, world, set.res.h); set.last.uniforms.uT.value = now(); haze.u.uGlow.value = cg.lit || cg.stubbing ? live.S.heat : cg.flame * 0.5;
    set.U.uFire.value.set(fire.position.x, fire.position.y - GROUND, fire.position.z, cg.flame * 5); set.U.uEmber.value.set(ember.position.x, ember.position.y - GROUND, ember.position.z, cg.lit || cg.stubbing ? live.S.heat * 0.5 : 0); set.render(cam, view.pitch, GROUND, { mirror, hide: [hand, ...(haze.shades ? [haze.shades.ink] : []), haze.line, haze.cloud, crumbs.o, sparks.o, ...live.fluff], fog: haze.cloud, ink: haze.shades });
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
      fire.intensity = (zip.press ? u.uOn.value*.66*flame.scale.y**2 : cg.flame) * (15+2.6*Math.sin(t*13)+1.9*Math.sin(t*29));
    } else { flame.visible = false; fire.intensity = 0; }
    const S = live.S;
    // 吸气、停顿、吐气共用同一帧的时间。满一口就停，长卡顿不补放多轮呼吸。
    let remaining = s;
    if (live.group.visible && !parked) {
      if (cg.lit && !cg.stubbing) {
        on = true;
        const inhale = cg.hold && !cg.out && !cg.wait ? Math.min(s, Math.max(0, 1 - cg.breath) * 3.6) : 0;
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
        if (folio) burn = Math.min(burn, Math.max(0,MAX-S.burnt));
        S.burnt += burn; S.ash += burn * 0.96;
        if (S.ash > 2.5) {
          if (!tray.userData.wine) drop(false);
          else if (!acting && S.burnt < MAX) flickWine(true);
        }
        if (S.burnt >= MAX && !acting) stub(true);
      }
      cg.d *= Math.exp(-remaining / 0.52);
      if (cg.lit && !acting) { const p = live.group; p.position.lerpVectors(RESTING.p, DRAWING.p, cg.d); p.position.y += Math.sin(t * 0.9) * 0.05; p.position.x += Math.sin(t * 0.53) * 0.04; p.quaternion.slerpQuaternions(RESTING.q, DRAWING.q, cg.d);
        const k = 1 - Math.exp(-dt / (dragging ? 70 : 380)), x0 = cg.off.x; cg.off.lerp(cg.offGo, k); p.position.add(cg.off); cg.tilt += (clamp((cg.off.x - x0) / Math.max(s, 0.004) * -0.028, -0.5, 0.5) - cg.tilt) * (1 - Math.exp(-dt / 140)); p.quaternion.premultiply(qa.setFromAxisAngle(ZZ, cg.tilt)); afloat(p); }
      live.update(t); live.group.updateMatrixWorld(true); local(live.coal(tip)); ember.position.set(tip.x, tip.y + 0.2, tip.z + 0.6); ember.intensity = cg.lit || cg.stubbing ? S.heat * 3.4 : 0; if (tray.userData.dust) { const k = tray.userData.dust, g = cg.dust || 0; k.opacity += (g - k.opacity) * Math.min(1, s * 4); }
      if (cg.shown) { local(live.end(tmp)); tmp.lerp(tip, 0.55); haze.trail(t, tmp, cg.lit ? (1 - cg.d * 0.7) * (0.86 + 0.14 * Math.sin(t * 2.3)) : cg.last); }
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
    // 抬烟到杯口时拉开的旧烟逐渐散去，俯视时不在酒面上方折成一块烟幕。
    if (tray.userData.wine && cg.stubbing) haze.disperse(s, t);
    if (haze.step(dt, t)) on = true;
    for (const b of bits) if (b.visible && !b.down) {
      on = true;
      if (stepAsh(b, tray, s)) {
        const wine = tray.userData.wine;
        if (wine && b.bed === wine.level && b.big && cg.ashRipple) {
          wine.ripple(b.position.x - tray.position.x, b.position.z - tray.position.z, .106);
          cg.ashRipple = false;
        }
        if (cg.fell) { cg.fell = false; sfx.ash(); }
      }
    }
    return on;
  }
  function scatter(v, n) { cg.fell = false; cg.dust = Math.min(1, (cg.dust || 0) + 0.3 + n * 0.2); for (const b of bits) { const a = Math.random() * 6.283, d = 0.22 + Math.random() * 0.75, T = 0.15 + Math.random() * 0.06; b.visible = true; b.down = false; b.bed = null; b.rotation.set(R() * 6, R() * 6, R() * 6); b.scale.setScalar((b.big ? clamp(0.07 + n * 0.07, 0.07, 0.19) : 0.034 + Math.min(n, 1) * 0.02) * (0.6 + Math.random() * 0.6)); b.position.set(v.x + Math.cos(a) * 0.16, v.y + 0.06, v.z + Math.sin(a) * 0.16); b.v.set((Math.cos(a) * d) / T, 13 * T, (Math.sin(a) * d) / T); } }
  // 只有自然落灰才播落地声。弹灰、掐灭已经有接触声。
  function drop(flick) {
    const S = live.S, n = S.ash;
    if (n < 0.06) return;
    cg.ashRipple = !!tray.userData.wine;
    cg.fell = !flick && !cg.ashRipple;
    cg.dust = Math.min(1, (cg.dust || 0) + 0.28 + n * 0.2);
    local(live.end(tmp));
    for (const [i, b] of bits.entries()) {
      b.visible = true; b.down = false; b.bed = null;
      b.rotation.set(R() * 6, R() * 6, R() * 6);
      const size = b.big ? clamp(0.08 + n * 0.08, 0.08, 0.24) : 0.034 + Math.min(n, 1) * 0.02;
      b.scale.setScalar(size * (0.65 + Math.random() * 0.6));
      local(live.coal(b.position)).lerp(tmp, i / bits.length);
      if (tray.userData.wine) {
        intoWine(b, tray, .96 * R(), .86 * R());
        continue;
      }
      const fall = Math.sqrt((2 * Math.max(1, b.position.y - GROUND)) / 26);
      b.v.set((TRAY.x + (Math.random() - 0.5) * 1.6 - b.position.x) / fall, flick ? 1.2 : 0,
        (TRAY.z + (Math.random() - 0.5) * 1.4 - b.position.z) / fall);
    }
    S.ash = 0.04;
  }

  /* 拆包 */
  const keep = () => { packs[th.id] = { cfg: Object.fromEntries([...Object.keys(th.LOOK), "code", "lot", "best"].map((k) => [k, cfg[k]])), ...progress(cigs, stage), ...(folio && stage===2 ? {leafOut:folio.flap.onDesk} : {}) }; kit.save({ theme: th.id, packs }); };
  // 这些网格会跨主题复用。每次读档都先放回原槽，撤下手持材质和上一支的爆珠效果。
  function restoreSlots(saved) {
    held = null; resetBead(); holo.off(); live.S.popped = false;
    for (const c of cigs) {
      if (c.parent !== deck) deck.add(c);
      c.position.copy(c.home); c.quaternion.copy(c.homeQ); c.scale.setScalar(1);
      c.geometry = cigIn; c.material = COAT;
    }
    return readSlots(cigs, saved, th.capsule);
  }
  // 锡纸完整时遮住了所有烟支。开始撕的第一帧就要露出盒内余量。
  function showSlots(open) {
    const row = folio ? cigs.find(c=>!c.gone)?.row ?? format.rows.length-1 : null;
    folio?.showLayer(open ? row : -1);
    for (const c of cigs) if (c.parent === deck)
      c.visible = open && !c.gone && (row===null || c.row===row);
  }
  function setStage(n) { stage = n;
    if (parked) { parked=null; live.group.visible=false; }
    cg.lower=0;
    if (folio) {
      folio.reset(n,mine().leafOut);
      showSlots(n>=2); lidGo=lidAt=n>=2 && ready ? 1 : 0; lidV=up=0;
      folio.moveLid(lidAt);paint();wake();return;
    }
    showSlots(n >= 3); wrapTop.visible = wrapBot.visible = tape.visible = n < 1; flap.visible = n < 3; lidGo = lidAt = n >= 2 && ready ? 1 : 0; lidV = 0; tape.geometry.setDrawRange(0, Infinity); up = 0; for (const o of [wrapTop, wrapBot, flap]) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); if (o.material.uniforms) { o.material.uniforms.uCr.value = 0; o.material.uniforms.uFade.value = 1; } else o.material.opacity = 1; } paint(); wake(); }
  async function unwrap() {
    acting = true; paint();
    if(folio) {
      const skin=folio.skin;
      sfx.tape();
      await run(970,t=>{skin.ribbon(ease(t));up=2.55*Math.sin(t*Math.PI*.8);});
      sfx.film();const a=up;
      await run(810,t=>{skin.slide(outQ(t));up=a*(1-ease(t));});
      skin.root.visible=false;up=0;stage=1;acting=false;sfx.put();paint();keep();return;
    }
    sfx.tape(); const tall = (own?.h || 0.13) / 2, mid = own?.y ?? tapeY, peel = peelTape(tape.geometry), tp = tail.geometry.attributes.position, yaw = goal.yaw; tail.visible = true;
    await run(1150, (t) => { // 捏着带子绕盒子撕一圈，盒子跟着转
      const p = peel(ease(t)); goal.yaw = yaw + Math.sin(t * Math.PI) * 0.7;
      const L = 0.4 + 2 * Math.min(1, t * 2);
      for (let c = 0; c <= 24; c++) { const q = (c / 24) * L, a = q * 0.55, x = p.x + p.nx * q * 0.9 + p.nz * Math.sin(a) * 0.45, z = p.z + p.nz * q * 0.9 - p.nx * Math.sin(a) * 0.45, y = mid + Math.sin(q * 1.6 + t * 9) * 0.09 * q; for (const r of [0, 1]) tp.setXYZ(c + r * 25, x, y + (r ? -tall : tall), z); } tp.needsUpdate = true; own?.dye(p.u, L); tail.geometry.computeVertexNormals();
    });
    tail.visible = tape.visible = false; sfx.film(); const A = wrapTop.material.uniforms, B = wrapBot.material.uniforms;
    await Promise.all([run(520, (t) => { up = ease(t) * 2.4; }), run(1000, (t) => { const e = outQ(t); wrapTop.position.set(e * 1.4, e * 3.6 - t * t * 1.2, e * 1.5); wrapTop.rotation.z = -e * 0.5; A.uCr.value = Math.min(1, t * 1.5); A.uFade.value = 1 - clamp((t - 0.55) / 0.45, 0, 1); }), run(1150, (t) => { const e = t * t * (3 - 2 * t); wrapBot.position.set(e * 0.5, -Math.min(e * 5, 2.4), e * 3.4); wrapBot.rotation.x = e * 0.5; wrapBot.scale.y = 1 - e * 0.45; B.uCr.value = Math.min(1, t * 1.25); B.uFade.value = 1 - clamp((t - 0.6) / 0.4, 0, 1); }, null, 320), run(1, () => {}, () => sfx.film(), 320)]);
    wrapTop.visible = wrapBot.visible = false; stage = 1; run(420, (t) => { up = 2.4 * (1 - ease(t)); }, () => { up = 0; sfx.put(); }); acting = false; paint(); keep();
  }
  const pop = (open) => { lidGo = open ? 1 : 0; lidV = open ? 2.2 : -2.2; if (open) sfx.lidLift(); };
  async function flip(open) { if (open && !ready) { acting = true; paint(); await rest(); acting = false; } if(folio) {
      pop(open); if(open) { stage=Math.max(2,stage); showSlots(true); }
      const home=homeView(open);
      goal.pitch=home.pitch;goal.zoom=1;
      goal.yaw=home.yaw + Math.round((view.yaw-home.yaw)/(2*Math.PI))*2*Math.PI;
      still();paint();keep();wake();return;
    }
    pop(open); if (open) { stage = Math.max(2, stage); goal.pitch = clamp(goal.pitch, 0.42, 0.7); goal.yaw = Math.round(goal.yaw / (2 * Math.PI)) * 2 * Math.PI - 0.42; vel.yaw = vel.pitch = 0; } paint(); keep(); wake(); }
  // 拿起纸和拿烟共用拖动旋转的手势。翻面、放回、放下各是独立操作。
  const pageQ=back=>new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,back?Math.PI:0,0,"YXZ"));
  async function carryPage(o,take,desk){
    const {p,turn,bend}=folio.place(o,desk);
    const start=o.position.clone(),qa=o.quaternion.clone(),up=UP.clone().transformDirection(world.matrixWorld);
    const rest=folio.group.localToWorld(p);
    const end=take ? V(0,o===folio.flap && !desk ? 2.78 : 0,9) : rest;
    const qb=take?pageQ(false):folio.group.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromAxisAngle(UP,turn));
    const leaf=o===folio.flap;
    await run(take?690:720,t=>{
      // 离开纸托或桌面时先提起，越过盒边才转平。只有握在手里时才朝向镜头。
      const u=t*t*(3-2*t), h=Math.sin(Math.PI*u);
      const tilt=THREE.MathUtils.smoothstep(u,take?.12:.05,take?.96:.82);
      o.position.lerpVectors(start,end,u).addScaledVector(up,h*(desk?2.65:2.25));
      o.quaternion.slerpQuaternions(qa,qb,tilt);
      o.quaternion.premultiply(qw.setFromAxisAngle(ZZ,h*(leaf?-.092:.075)));
      o.bend((take?1-u:u)*bend+h*(leaf?.145:.088),h*(leaf?.10:-.061));
    });
  }
  async function takePage(o){
    if(acting || inspecting || held || (!o.onDesk && (lidAt<.8 || o!==folio.topPage)))return;
    still();goal.zoom=1;acting=true;inspecting=o;paint();mood(o===folio.flap?.34:.64);
    if(o===folio.flap)sfx.leafOpen();else sfx.cardLift();
    hand.attach(o);
    await carryPage(o,true,o.onDesk);
    acting=false;paint();wake();
  }
  async function turnPage(){
    const o=inspecting;
    if(acting || !o)return;
    acting=true;still();paint();sfx.cardTurn();
    const start=o.quaternion.clone(), end=pageQ(UP.clone().applyQuaternion(start).z>=0);
    await run(516,t=>{
      const u=t*t*(3-2*t);
      o.quaternion.slerpQuaternions(start,end,u);
      o.bend(.115*Math.sin(Math.PI*u));
    });
    acting=false;paint();wake();
  }
  async function putPage(desk){
    const o=inspecting;
    if(acting || !o)return;
    o.landing=desk ? folio.place(o,true) : null;
    acting=true;inspecting=null;still();goal.zoom=1;paint();mood(0);
    await carryPage(o,false,desk);
    folio.seat(o,desk);
    if(o===folio.card && desk)stage=3;
    sfx.cardSet();acting=false;paint();keep();wake();
  }
  async function rip() { acting = true; showSlots(true); paint(); sfx.foil(); await run(640, (t) => { const e = outQ(t); flap.rotation.set(e * 1.25, 0, -e * 0.25); flap.position.set(e * 0.8, e * 0.9 + Math.sin(e * 2.2) * 1.5, e * 3.2); flap.material.opacity = 1 - Math.max(0, t - 0.45) / 0.55; }); flap.visible = false; stage = 3; acting = false; paint(); keep(); }
  const HOLD = { p: V(0.1, 0.25, 6), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI / 2, -0.56, "ZXY")) }, packQ = () => deck.getWorldQuaternion(new THREE.Quaternion()), slot = (c, up) => { const p = c.home.clone(); p.y += up; return deck.localToWorld(p); };
  const liftDistance = () => folio ? 2.3 : 8.5;
  function holdPose() {
    if(!folio)return HOLD;
    // 定稿的印字在 -Z，转向镜头。竖屏沿对角线摆，点火端在左上，银嘴在右下。
    return {p:V(0,.2,5),q:new THREE.Quaternion().setFromEuler(new THREE.Euler(.055,Math.PI,-2.55,"ZXY"))};
  }
  async function pull(c) {
    if (acting || held || c.gone) return;
    const target=holdPose(); acting = true; paint(); resetBead(); c.geometry = th.capsule ? cigFine : cigG; if (th.capsule) { c.material = [heldSide, endA, endB]; bead.uC.value = c.popped ? 1 : 0; if (holo.fits) holo.wear(c); } sfx.slide(); await run(420, (t) => { c.position.y = c.home.y + ease(t) * liftDistance(); }); hand.attach(c); const a = c.position.clone(), q = c.quaternion.clone(), m = a.clone().lerp(target.p, 0.5); m.y += 1.4; m.z += 1.5;
    await run(480, (t) => { const e = ease(t), i = 1 - e; c.position.set(0, 0, 0).addScaledVector(a, i * i).addScaledVector(m, 2 * i * e).addScaledVector(target.p, e * e); c.quaternion.slerpQuaternions(q, target.q, e); }); held = c; cg.spin.x = folio ? .00024 : 0.0016; cg.spin.y = 0; goal.zoom = 1; mood(0.4); acting = false; paint(); keep();
    const hint = beadId;
    if (th.capsule && !holo.fits && !c.popped) run(2600, (t) => { if (hint === beadId) bead.uH.value = held === c && !c.popped ? 0.55 * Math.max(0, -Math.cos(t * Math.PI * 4)) ** 2 * (1 - t * 0.3) : 0; }, null, 350); // 小手亮两下：这里能捏。Lucy 那支不提示，没捏就是一张印刷
  }
  async function putBack() { const c = held; held = null; holo.dim(); acting = true; goal.zoom = 1; mood(0); paint(); await run(200, () => {}); const a = c.position.clone(), q = c.quaternion.clone(); await run(460, (t) => { const e = ease(t); c.position.lerpVectors(a, slot(c, liftDistance()), e); c.quaternion.slerpQuaternions(q, packQ().multiply(c.homeQ), e); }); deck.attach(c); c.quaternion.copy(c.homeQ); sfx.slideIn(); await run(300, (t) => { c.position.copy(c.home); c.position.y += (1 - ease(t)) * liftDistance(); }); c.position.copy(c.home); c.geometry = cigIn; c.material = COAT; resetBead(); holo.off(); acting = false; paint(); keep(); }
  function fresh() {
    cancelInput(); still(); restoreSlots({}); Object.assign(cfg, codes());
    const home=homeView(); goal.pitch=home.pitch;goal.yaw=home.yaw+Math.round((view.yaw-home.yaw)/(2*Math.PI))*2*Math.PI; goal.zoom=1;
    mood(0); ink(); setStage(0); keep();
  }

  /* 捏爆珠：按住滤嘴那一截，先瘪下去，啪地破了，墨从小手周围洇开 */
  const onBead = (e) => { if (!th.capsule || acting) return false; const c = mode === "smoke" ? live.rod : held; if (!c || (mode === "smoke" ? live.S : held).popped) return false; const h = hit(e, [c]); if (!h) return false; const d = CL / 2 - c.worldToLocal(h.point.clone()).y; return d > th.capsule.at - 1.05 && d < th.capsule.at + 0.95; };
  let nip = 0, beadId = 0, litSlot = null;
  function resetBead() { nip++; beadId++; litSlot = null; bead.uS.value = bead.uC.value = bead.uH.value = 0; }
  const press = () => { const n = ++nip; run(150, (t) => { if (n === nip) bead.uS.value = 0.62 * outQ(t); }); }, relax = () => { const n = ++nip, a = bead.uS.value; run(220, (t) => { if (n === nip) bead.uS.value = a * (1 - ease(t)); }); };
  function crack() { const o = mode === "smoke" ? live.S : held; if (!th.capsule || acting || !o || o.popped) return; o.popped = true; if (mode === "smoke" && litSlot) litSlot.popped = true; keep(); bead.uH.value = 0; sfx.bead?.(); navigator.vibrate?.(14); const n = ++nip; run(560, (t) => { if (n === nip) bead.uS.value = holo.fits ? 0.62 * (1 - ease(t)) : t < 0.14 ? 0.62 + 0.38 * (t / 0.14) : Math.exp(-(t - 0.14) * 7) * Math.cos((t - 0.14) * 26); }, () => { if (n === nip) bead.uS.value = 0; }); run(holo.fits ? 2200 : 1500, (t) => { if (n === nip) bead.uC.value = 1 - (1 - t) ** 2.2; }, null, 70); wake(); }

  /* 打火机 */
  const mood = (v) => { dimGo = v; };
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
    if (open) {
      if (zip.press) sfx.crownPress();
      else zip.voice ? sfx.clingLift() : sfx.zipLift();
    }
    paint(); wake();
  }
  async function ignite(ms = 150, request) {
    const z = zip, active = () => !dead && z === zip && z.open && (!request || request === sparking);
    if (z.press) {
      // 压杆走到位才起火，手指试按和自动点烟共用同一套释放、擦火和撞停事件。
      for (let i=0; active() && !cg.flameGo && i<30; i++) await wait(16);
      return active() && !!cg.flameGo;
    }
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
    if (acting) return; acting = true; paint(); await rest(); if (show) { if (held) { acting = false; await putBack(); acting = true; } mode = "lighter"; zip.group.visible = true; zip.snap(0); sfx.zipGlide(); goal.yaw = view.yaw = zip.press ? .79 : -.42; goal.pitch = view.pitch = zip.press ? .58 : .12; goal.zoom = 1; vel.yaw = vel.pitch = 0; mood(0.55); }
    else {
      still(); goal.zoom = 1;
      if (zip.open) { cap(false); await wait(260); }
      sfx.packGlide(); goal.yaw = Math.round((view.yaw + 0.42) / (2 * Math.PI)) * 2 * Math.PI - 0.42;
      goal.pitch = homeView().pitch; if(folio) goal.yaw=homeView(!!lidGo).yaw; mood(0);
    }
    paint(); const a0 = away; await run(620, (t) => { const e = ease(t); away = show ? a0 + (1 - a0) * e : 1 - e; zip.group.position.set(show ? 13 * (1 - e) : 13 * e, GROUND + size().h / 2, 0); });
    if (!show) { zip.group.visible = false; mode = "pack"; if (lidGo) goal.pitch = homeView(true).pitch; } acting = false; paint();
  }

  /* 点烟、抽、掐 */
  const dish = () => (th.dish === "goblet" ? "glass" : th.dish === "bowl" ? "brass" : th.dish ? "tin" : th.emblem === "star" ? "china" : th.emblem === "shell" ? "brass" : "glass");
  async function toSmoke() {
    parked=null;
    const span = clock.sequence(calm ? 120 : Infinity);
    acting = true; mode = "smoke"; paint("light"); mood(0.7); const c = held; held = null; c.visible = false; const g = live.group; g.visible = true; if (holo.fits) holo.wear(g); c.updateWorldMatrix(true, false); world.matrixWorld.clone().invert().multiply(c.matrixWorld).decompose(g.position, g.quaternion, tmp); goal.pitch = LOOKDOWN; vel.yaw = vel.pitch = 0; for (const b of bits) b.visible = false; Object.assign(live.S, { burnt: 0, ash: 0, lit: false, heat: 0, crush: 0, bend: 0, short: 0, popped: !!(th.capsule && c.popped) }); bead.uS.value = bead.uH.value = 0; cg.dip = cg.dust = cg.last = 0; cg.ashRipple=false; tray.userData.wine?.clear(); Object.assign(cg, { lit: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, shown: false, tilt: 0 }); cg.off.set(0, 0, 0); cg.offGo.set(0, 0, 0); goal.zoom = 1; haze.clear();
    const a = g.position.clone(), q = g.quaternion.clone(), at = V(-1.02,-.2,-1.5), from = V(9,-1.5,0);
    const end = LIGHTING.p.clone();
    if (zip.stand) {
      // 按落地后的机身姿态计算等候点。烟头从火口右上方接近，避开左边翻盖。
      at.set(zip.stand.x, GROUND + zip.size.h / 2, -1.5);
      from.y = at.y + (zip.press ? 0 : 1.6);
      zip.group.position.copy(at);
      zip.group.rotation.set(0,lightingYaw,0);
      end.sub(LIGHTING_TIP).add(local(zip.aim(V()))).add(zip.stand.approach);
    }
    run(620, (t) => { away = ease(t); });
    run(760, (t) => { const e = ease(t); g.position.lerpVectors(a, end, e); g.quaternion.slerpQuaternions(q, LIGHTING.q, e); });
    zip.group.visible = true; zip.snap(0); zip.group.position.copy(from); await slideZip(from, at, span(820), zip.press ? 0 : -.35, 0);
    if (dead) return;
    if (zip.press) await wait(span(205));
    cap(true);
    if (!zip.press) await wait(span(430)); if (!dead) return lightUp(c, span); // 点烟是一件事，点一次就够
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
      if (!dead && cg.flameGo && !zip.touches(live.end(tmp),CR)) await wait(120);
      if (!cg.flameGo || !zip.touches(live.end(tmp),CR)) return missed();
    } else await wait(span(420));
    if (dead) return;
    sfx.catchFire(); S.lit = true; litSlot = c; c.gone = true;
    if (folio) showSlots(true);
    keep();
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
    if (tray.userData.wine) goal.pitch = .32;
    tray.visible = true; sfx.dish(dish());
    // 减少动态效果时，剩余的转场时间可能短于一帧。恢复操作前收起侧轮打火机。
    const from = zip.group.position.clone(), lighter = zip.group;
    const exitTime = zip.stand ? Math.min(700,settle) : 700;
    slideZip(from, zip.press ? V(12,from.y,from.z) : zip.stand ? V(10,from.y+1.6,1) : V(10,-2,1), exitTime, 0, zip.press ? 0 : -.4)
      .then(() => { lighter.visible = false; });
    run(settle, (t) => { tray.position.lerpVectors(V(TRAY.x - 11, TRAY.y, TRAY.z), TRAY, outQ(t)); }, () => sfx.dishLand(dish()));
    const a = g.position.clone(), q = g.quaternion.clone(); await run(settle, (t) => { const e = ease(t); g.position.lerpVectors(a, RESTING.p, e); g.quaternion.slerpQuaternions(q, RESTING.q, e); afloat(g); }); cg.lit = true; cg.breath = 0.55; acting = false; paint();
  }
  // 酒杯比普通烟灰缸高得多。用灰尾作锚点，先抬高再横移，保持杯口畅通。
  function pinTail(g, at) {
    live.gravity();
    live.tipOf(core).applyQuaternion(g.quaternion);
    g.position.copy(at).sub(core);
  }
  async function overWine(dip) {
    const g = live.group, startQ = g.quaternion.clone(), pitch = view.pitch;
    live.gravity();
    const start = live.tipOf(V()).applyQuaternion(startQ).add(g.position);
    const offset = dip ? V(-.43, .71, -.31) : V(-.17, 1.04, .02);
    const end = offset.add(tray.position);
    end.y += tray.userData.rim;
    const direction = dip ? V(-.269, -.953, -.136) : V(-.51, -.217, -.832);
    const q = pose(end, direction, 1.2).q, aim = V();
    await run(dip ? 870 : 508, t => {
      const travel = ease(clamp((t - .17) / .83, 0, 1));
      g.quaternion.slerpQuaternions(startQ, q, ease(t));
      aim.lerpVectors(start, end, travel);
      aim.y = start.y + (end.y - start.y) * outQ(t) + .51 * Math.sin(t * Math.PI);
      pinTail(g, aim);
      afloat(g);
      if (!calm) {
        goal.pitch = pitch + ((dip ? 1.306 : .647) - pitch) * ease(t);
        cg.dip = (dip ? 1 : .21) * ease(t);
      }
    });
  }
  async function flickWine(automatic) {
    acting = true; cg.hold = false;
    cg.offGo.set(0, 0, 0); cg.off.set(0, 0, 0);
    await overWine(false);
    const g = live.group, q = g.quaternion.clone();
    if (!automatic) sfx.tap();
    // 掉灰那一帧保留手中烟的位置，灰尾缩短的长度不回补给烟身。
    let fallen = false;
    await run(272, t => {
      g.quaternion.copy(q).premultiply(qa.setFromAxisAngle(ZZ, .041 * Math.sin(4 * Math.PI * t) * (1 - t)));
      if (!fallen && t >= .17) { fallen = true; drop(!automatic); }
    });
    const p = g.position.clone(), from = cg.dip;
    await run(480, t => {
      const u = ease(t);
      g.position.lerpVectors(p, RESTING.p, u);
      g.quaternion.slerpQuaternions(q, RESTING.q, u);
      afloat(g);
      goal.pitch = .32 + (calm ? 0 : .327 * (1 - u));
      cg.dip = from * (1 - u);
    });
    acting = false; paint();
  }
  async function dipInWine(self) {
    const { wine, rim } = tray.userData, g = live.group, S = live.S;
    const level = tray.position.y + wine.level;
    await overWine(true);
    // 以实际烟丝的最低点求行程，首个触酒帧掐断余火和发烟，不走干缸的压皱、擦痕和碎屑。
    const touch = live.contact(V()), top = g.position.y, travel = touch.y - level;
    // 酒面越低行程越长。靠近液面时稍微收手，触酒后仍有向下的速度。
    await run(244 + 52 * travel, t => {
      g.position.y = top - travel * t * t * (2.5 - 1.5*t);
      if (t < 1) return;
      cg.lit = cg.stubbing = S.lit = false;
      S.heat = cg.last = 0; cg.ashRipple = false;
      holo.dim(); sfx.stub("wine");
      wine.ripple(touch.x - tray.position.x, touch.z - tray.position.z, .485);
      touch.y = level + .023;
      whiff(touch, 3, .22, .17);
    });
    // 只浸烟头。酒里留下湿灰，烟斗原路提起，完全越过杯沿才开始横放。
    const tail=live.tipOf(V()).applyQuaternion(g.quaternion).add(g.position);
    const wet=tail.clone(), long=S.ash, point=V();
    wet.y=level-.14;
    await run(268,t=>{
      const k=outQ(t);
      S.ash=long+(Math.min(.028,long)-long)*k;
      pinTail(g,point.lerpVectors(tail,wet,k));
    });
    const clear=wet.clone();clear.y=tray.position.y+rim+.96;
    await run(584,t=>pinTail(g,point.lerpVectors(wet,clear,ease(t))));
    await lowerHolder(self,clear);
  }

  async function lowerHolder(self,clear) {
    if(dead)return;
    const g=live.group, rest=onMarble(live.S,GROUND), home=homeView(true);
    const from=g.quaternion.clone(), at=V(), pitch=goal.pitch;
    // 先求出着桌后烟头所在的位置。盒子随后回到这一侧，烟斗在桌上保持不动。
    view.yaw=goal.yaw=home.yaw; still();
    rest.pose(g,home.yaw);
    const to=g.quaternion.clone(), target=live.tipOf(V()).applyQuaternion(to).add(g.position);
    g.quaternion.copy(from);pinTail(g,clear);
    mood(.27);
    await run(1550,t=>{
      const slide=ease(clamp(t/.84,0,1)), lower=ease(clamp((t-.28)/.72,0,1));
      cg.lower=ease(clamp(t/.86,0,1));
      goal.pitch=pitch+(.88-pitch)*cg.lower;
      // 横移先于下降，银嘴绕着烧尽端转平，整个过程按本支剩余长度计算。
      at.lerpVectors(clear,target,slide);
      at.y=clear.y+(target.y-clear.y)*lower;
      g.quaternion.slerpQuaternions(from,to,ease(clamp((t-.07)/.93,0,1)));
      pinTail(g,at);
    });
    rest.pose(g,home.yaw);
    parked=rest;
    sfx.holderSet();
    await wait(self?860:680);
    if(dead)return;
    // 杯子和落灰一起退出。熄灭的烟斗留在两页之间，随桌面转动，取下一支时才移出。
    cg.shown=false; mode="pack"; goal.pitch=home.pitch; mood(0);
    sfx.packGlide(); haze.clear();
    const go=[tray,...bits.filter(b=>b.visible)].map(o=>[o,o.position.x]);
    await run(750,t=>{
      const e=ease(t);away=1-e;
      for(const [o,x] of go)o.position.x=x-14*e;
    });
    for(const [o] of go)o.visible=false;
    cg.lower=cg.dip=0; acting=false; paint(); keep();
  }
  async function flick() { if (acting) return; if (tray.userData.wine) return flickWine(false); acting = true; cg.hold = false; cg.offGo.set(0, 0, 0); cg.off.set(0, 0, 0); const g = live.group, p = g.position.clone(), q = g.quaternion.clone(), z = V(0, 0, 1), k = new THREE.Quaternion(), over = pose(V(TRAY.x + 0.15, TRAY.y + Math.max(2.15, tray.userData.floor + 1.6), TRAY.z + 0.1), V(-0.62, -0.42, -0.42), 1.2), reach = V(0, 1, 0).applyQuaternion(over.q).multiplyScalar(-(live.S.burnt - live.S.ash)); over.p.add(reach); await run(260, (t) => { const e = ease(t); g.position.lerpVectors(p, over.p, e); g.quaternion.slerpQuaternions(q, over.q, e); afloat(g); }); let fell = false; sfx.tap(); await run(330, (t) => { const j = Math.sin(t * Math.PI * 4) * (1 - t) * 0.075; g.quaternion.copy(over.q).premultiply(k.setFromAxisAngle(z, j)); afloat(g); if (t > 0.2 && !fell) { fell = true; drop(true); } }); const now_ = g.position.clone(); await run(300, (t) => { const e = ease(t); g.position.lerpVectors(now_, RESTING.p, e); g.quaternion.slerpQuaternions(over.q, RESTING.q, e); afloat(g); }); acting = false; paint(); }
  // 掐进烟灰缸：烟头压到缸底，塌下去、折弯，来回捻两三下，松手后倒在缸沿上，再冒一缕烟
  const soot = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: fromCanvas(smudge(), { up: false }), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); soot.renderOrder = 3; soot.visible = false; world.add(soot);
  const DEG = Math.PI / 180, along = V(), core = V(), lay = (el, az, roll, x, z, lift = 0) => { // 按仰角、方位、自转摆好，烟头落在 (x, z)
    const g = live.group, S = live.S, floor = tray.position.y + tray.userData.floor; g.quaternion.copy(pose(core.set(0, 0, 0), along.set(-Math.cos(el) * Math.cos(az), -Math.sin(el), -Math.cos(el) * Math.sin(az)), roll).q); live.settle(0); live.tipOf(core).applyQuaternion(g.quaternion); const steep = Math.min(Math.PI / 2, el + S.bend); g.position.set(x - core.x, floor + CR * Math.max(Math.cos(steep), 0.12) * (1 - 0.7 * S.crush) + 0.03 + lift - core.y, z - core.z); live.settle(floor); };
  const leanOn = (x, z) => { // 松手以后倒在哪：往右前方找，哪个方向的缸沿最低就靠哪，斜到刚好碰上
    const P = [], v = V(), iq = new THREE.Quaternion(), g = live.group, B = -CL / 2 + live.S.burnt + 0.9; tray.traverse((o) => { if (!o.isMesh || o.geometry.type === "CircleGeometry") return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > Math.max(0.4, tray.userData.floor) && a.getX(i) > 0.3 && a.getZ(i) > -0.4) P.push(a.getX(i) + tray.position.x, a.getY(i) + tray.position.y, a.getZ(i) + tray.position.z); });
    const hits = (el, az) => { lay(el, az, 0, x, z); iq.copy(g.quaternion).invert(); for (let i = 0; i < P.length; i += 3) { v.set(P[i] - g.position.x, P[i + 1] - g.position.y, P[i + 2] - g.position.z).applyQuaternion(iq); if (v.y > B && v.y < CL / 2 && v.x * v.x + v.z * v.z < CR * CR) return true; } return false; };
    let best = [80 * DEG, 18 * DEG]; for (let a = 10; a <= 26; a += 4) { let lo = 8 * DEG, hi = 80 * DEG; if (!hits(best[0] - 0.5 * DEG, a * DEG)) { hi = best[0]; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; if (hits(m, a * DEG)) lo = m; else hi = m; } best = [hi, a * DEG]; } } return { el: best[0] + 0.8 * DEG, az: best[1] }; };
  async function stub(self) {
    acting = true;
    // 取消未吐出的一口，正在播的呼吸也在这里收住。短动画也不能把吐气带回烟盒。
    Object.assign(cg, { stubbing: true, hold: false, breath: 0, wait: 0, out: 0, load: 0, len: 0, spit: 0 });
    quiet("inS", "outS");
    paint("stub");
    if (tray.userData.wine) return dipInWine(self);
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
    await run(self ? 1900 : 1500, (t) => { cg.last = 0.42 * (1 - t) ** 1.5; }); cg.last = 0;
    return closeSmoke(floor);
  }
  async function closeSmoke(floor) {
    if (dead) return;
    const g=live.group;
    mood(0); sfx.packGlide();
    const go = [tray, g, soot, ...bits.filter((b) => b.visible)].map((o) => [o, o.position.x]); await run(620, (t) => { const e = ease(t); away = 1 - e; for (const [o, x0] of go) o.position.x = x0 - 11 * e; crumbs.dx = 11 * e; crumbs.step(0, 1); if(floor!=null)live.settle(floor); }); g.visible = tray.visible = soot.visible = false; soot.material.opacity = 0; crumbs.clear(); for (const b of bits) b.visible = false; cg.shown = false; haze.clear(); mode = "pack"; goal.pitch = homeView(true).pitch; acting = false; paint(); keep();
  }

  /* 按键：左下是退，右下是往下走，位置不变，只换图标。烟盒那一屏底下没有键：点烟盒就能拆、开、撕、拿烟、合上（元梁定的）。烟按住就是吸 */
  const { backB, goB } = kit; let sparking = null;
  const draw_ = (v) => { if (v && (acting || !cg.lit)) return; cg.hold = v; if (!v) endDraw(); wake(); };
  function next() { // 盖子还在掀的时候点了不算
    if (acting || inspecting || (lidGo > 0.5 && lidAt < 0.8)) return;
    if(stage===0)return unwrap();
    if(stage===1 || lidGo<.5)return flip(true);
    if(stage===2)return folio ? takePage(folio.topPage) : rip();
    const c=cigs.find(x=>!x.gone); c ? pull(c) : fresh();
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
    else if (inspecting) {
      if(inspecting.onDesk){ l=["back","放下",()=>putPage(true)];r=["swap","翻面",turnPage]; }
      else { l=["back","放回",()=>putPage(false)];r=["setDown","放下",()=>putPage(true)]; }
    }
    else if (held) { l = ["back", "放回", putBack]; r = ["lighter", "点烟", toSmoke]; }
    put(backB, l); put(goB, r); goB.classList.toggle("lit", mode === "lighter" && !!cg.flameGo); const home = mode === "pack" && !held && !inspecting; kit.top.classList.toggle("off", !home); kit.top.setAttribute("aria-hidden", String(!home)); for (const b of [kit.packB, lighterB, setB]) b.disabled = !home || acting;
  }
  lighterB.onclick = () => toLighter(true);

  let tour = null, pending = null;
  const canTour = () => mode === "pack" && !held && !inspecting && !acting && !dead;
  function showcase() {
    still();
    tour = { start: null, frames: planTour(view, lidGo, calm, !!folio) };
    if (calm) confirmTour(); // 已经在默认角度也能看出双击生效了
    wake();
  }
  function advanceTour(now) {
    if (!canTour()) return stopTour();
    tour.start ??= now; // 首次编译着色器可能很慢，从实际能画的第一帧计时
    const done = sampleTour(tour.frames, now - tour.start, goal);
    Object.assign(view, goal);
    if (done) tour = null;
  }
  function stopTour() {
    if (!tour) return;
    tour = null;
    Object.assign(goal, view, { zoom: 1 });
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
  const ZZ = V(0, 0, 1), ray = new THREE.Raycaster(); let down = null; const off = (e, o, y = 0) => { const r = canvas.getBoundingClientRect(), v = o.localToWorld(V(0, y, 0)).project(cam); return [e.clientX - r.left - ((v.x + 1) / 2) * r.width, e.clientY - r.top - ((1 - v.y) / 2) * r.height]; }, hit = (e, list) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam); return ray.intersectObjects(list, false)[0]; };
  const still = () => { vel.yaw = vel.pitch = cg.spin.x = cg.spin.y = 0; };
  function drop0() {
    if (down) {
      clearTimeout(down.timer);
      if (down.kind === "lever" && zip?.press && zip.open) cap(false);
      if (down.kind === "nip") relax();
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
    if (!e.isPrimary || e.button !== 0 || acting || dead || document.hidden || document.body?.classList.contains("loading")) return;
    if (down) return cancelInput(); // 鼠标和触屏各自都有 primary
    const twice = isSecondTap(pending, e);
    if (pending && !twice) {
      const first = pending.action;
      finishTap(); // 点在别处不应吞掉首击
      if (first) return;
    }
    if (acting) return;
    const interrupted = !!tour;
    clearTap(); stopTour(); still();
    if (!held && mode !== "smoke") { goal.yaw = view.yaw; goal.pitch = view.pitch; }
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    const d = down = { ...startPress(e, mode, cg.off), held, twice, interrupted };
    if (mode==="lighter" && zip.press && !zip.open) {
      // 实物按头按住保火，松手回弹。通过侧板时仍能按到上方按键，机身留给旋转。
      const h=hit(e,zip.parts);
      if (h && zip.onKey(h)) {
        d.kind="lever"; cap(true); return;
      }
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
    if (d.kind==="lever") return;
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
    if (held || inspecting) {
      const k = 0.0115 / Math.sqrt(view.zoom);
      spin(dx * k, dy * k);
      // 纸上有字，抬指就停在当前阅读角度。
      if (held) {
        cg.spin.x = cg.spin.x * 0.6 + ((dx * k) / g) * 0.4;
        cg.spin.y = cg.spin.y * 0.6 + ((dy * k) / g) * 0.4;
      }
      return;
    }
    goal.yaw += dx * 0.0095; goal.pitch += dy * 0.0075; vel.yaw = vel.yaw * 0.6 + ((dx * 0.0095) / g) * 0.4; vel.pitch = vel.pitch * 0.6 + ((dy * 0.0075) / g) * 0.4;
  }
  canvas.addEventListener("pointermove", move);
  const lift = (e) => {
    const d = down;
    if (!d || d.id !== e.pointerId) return;
    if (e.type !== "pointerup" || !valid(d)) return drop0();
    if (d.lx !== e.clientX || d.ly !== e.clientY) move(e);
    clearTimeout(d.timer); down = null; dragging = false;
    if (d.kind === "lever") return cap(false);
    if (d.kind === "nip") crack();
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
    if(folio){
      if(inspecting){
        // 端详时两面都是平的。直接拾取薄片，轻点正中心的共享顶点也能翻回。
        const {width,height,depth}=inspecting.geometry.parameters;
        const r=canvas.getBoundingClientRect();
        ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),cam);
        const half=V(width/2,height/2,depth/2);
        const localRay=ray.ray.clone().applyMatrix4(new THREE.Matrix4().copy(inspecting.matrixWorld).invert());
        return localRay.intersectsBox(new THREE.Box3(half.clone().negate(),half)) ? turnPage : null;
      }
      const sticks=stage===3 && lidAt>.8 ? exposed(cigs) : [];
      const parts=[...folio.shellParts,...sticks];
      for(const o of [folio.flap,folio.card])if(o.onDesk || (lidAt>.8 && o===folio.topPage))parts.push(o);
      const target=hit(e,parts)?.object;
      if(!target)return;
      if(target===folio.flap || target===folio.card)return ()=>takePage(target);
      if(stage===2 && lidGo>.5 && target===folio.cap)return ()=>flip(false);
      if(stage<3 || lidGo<.5)return next;
      if(lidAt<.8)return;
      if(sticks.includes(target))return ()=>pull(target);
      return sticks.length ? ()=>flip(false) : fresh;
    }
    const available = guts.visible ? exposed(cigs) : [];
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
    const parts = folio ? [film,amt,volume] : [film, amt, row("盒色", dots(th.COLORS, at("base"), set("base"))), row("烟嘴", dots([["theme", "主题", th.COLORS[0][0]], ["cork", "软木", "#d98f45"], ["white", "白", "#fdfcf8"], ["black", "黑", "#16161a"]], at("tip"), set("tip"))), pair, ...(th.whole ? [] : [row("警示", warn)]), volume];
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
  applyLook(first); first = null; setStage(restoreSlots(mine())); lidAt = lidGo = 0; guts.visible = lidGuts.visible = false; fitRoom(); shot.h = 0; { const g = want(); Object.assign(shot, g); } draw(); canvas.classList.add("on"); setTimeout(() => !dead && document.documentElement.classList.add("live"), 1200); // 画面出来以后撤掉垫底的封面图，万一哪帧没跟上，露出来的是暗底
  kit.step?.(93);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dead = true; cancelInput(); clock.pause(); document.documentElement.classList.remove("live"); kit.lost(); });
  const resume = () => { if (!dead && !document.hidden) clock.resume(); };
  const hush = (e) => {
    cancelInput(); draw_(false);
    if (document.hidden || e.type === "pagehide") {
      clearTimeout(sheenTimer); clock.pause(); quiet("inS", "outS");
      if (mode === "lighter" && (cg.flameGo || sparking || zip?.press && (zip.gap || zip.open))) {
        sparking = null; sparks.clear(); douse(); cg.flame = 0; zip.snap(0); paint();
      }
    } else resume();
  };
  if (document.hidden) clock.pause();
  document.addEventListener("visibilitychange", hush);
  addEventListener("pagehide", hush); addEventListener("pageshow", resume);
  // 改过外观的，架子上也摆他改的样子：转到正面截一张，再原样转回来，屏幕上看不出来
  function look() {
    if (folio || plain(th, cfg) && cfg.film === th.LOOK.film && cfg.tape === th.LOOK.tape && cfg.amt === th.LOOK.amt) return null;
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
  return { change, look, get theme() { return th.id; }, get cfg() { return cfg; }, view, goal, cg, get live(){return live;}, renderer, scene, set, cam, haze, runs, rest, draw, wake, setStage, next, fresh, get zip() { return zip; }, get mode() { return mode; }, get stage() { return stage; }, get acting() { return acting; }, get ready() { return ready; }, get held() { return held; }, bead, crack };
}
