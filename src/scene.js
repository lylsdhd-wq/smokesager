// 主画面：拆塑封、开盖、撕锡纸、抽一根拿在手里看、用打火机点上、慢慢抽完。
//   平时不画：有东西在动才画（wake → tick），停了就不占电。
//   载入分两批：先把没拆的盒子画出来（印张、塑封、环境光、桌子），其余（烟支、锡纸、打火机、烟）在后台补，补好之前盖子里的东西看不到也不画。
import * as THREE from "three";
import { W, H, D, SHEET_W, SHEET_H, PANEL, cut, wall, shell, rim, band, onBack, frameTop, tear, ring } from "./geo.js";
import { Sheet, motifTile, cigTexture, paperOf, hole } from "./print.js"; import { filterCap, leafEnd, towTexture, paperTexture, capped } from "./ends.js";
import { printMaterial, FILMS, filmMaterials, glare, gild } from "./look.js";
import { painter, noises, light, buildSet, KEY } from "./stage.js";
import { color, fromCanvas, unpacker, free } from "./tex.js";
import { Haze } from "./haze.js";
import { loadArt, loadLogo, loadFoot } from "./art.js";
import { THEMES } from "./themes.js";
import { buildTray, loadTray } from "./tray.js"; import { bead, squeezable, loaded } from "./capsule.js"; import { printedTape } from "./tape.js"; import { Shades, loadShades } from "./shades.js"; import { calm as shine } from "./metal.js";
import { sfx, loop, link, warm } from "./sound.js";
import { line, isOn, setSound, getVolume, setVolume } from "./engine.js";
import { buildLighter, loadLighter, buildFlame, LW, LH, LD } from "./lighter.js";
import { buildLive, foiled, onPaper, ashLump, Sparks, Crumbs, CL, CR, MAX } from "./cig.js";
import { el, key, face as dress, row, words, dots, slider, sheet as openSheet } from "./ui.js";
import { url, own, asset, grab, use } from "./store.js";

const pick = (s) => s[(Math.random() * s.length) | 0], AZ = "ABCDEFGHJKLMNPQRSTUVWXYZ", N9 = "0123456789";
const codes = () => { const d = new Date(); d.setMonth(d.getMonth() + 10, 1); return { code: Array.from({ length: 12 }, () => pick("23456789" + AZ)).join(""), lot: pick(AZ) + pick("123456789") + pick(N9) + pick(AZ) + pick(N9) + pick(N9) + pick(N9), best: d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") }; };
const once = (f) => { let p; return () => (p ||= f()); };
const face = async (n, u) => { try { const ff = new FontFace(n, await (await grab(u)).arrayBuffer(), { weight: "100 900" }); await ff.load(); document.fonts.add(ff); } catch {} };
const codeFonts = once(() => Promise.all([["Gothic", "gothic"], ["Title", "title"], ["Num", "num"], ["Code", "code"]].map(([n, f]) => face(n, url("fonts/" + f + ".woff2"))))), titleFonts = new Map(), titleFont = ({ id, titleFile: [n, f] }) => titleFonts.get(id) || titleFonts.set(id, face(n, own(f, id))).get(id);
const frame = () => new Promise(requestAnimationFrame);
const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2), outQ = (x) => 1 - (1 - x) ** 3, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), DOWN = V(0, -1, 0), UP = V(0, 1, 0);
// 一根烟的姿势：t 是从过滤嘴指向烟头的方向，tip 是烟头在哪，roll 绕自己转多少
const pose = (tip, t, roll = 0) => { t.normalize(); const q = new THREE.Quaternion().setFromUnitVectors(DOWN, t).multiply(new THREE.Quaternion().setFromAxisAngle(UP, roll)); return { p: tip.clone().addScaledVector(t, -CL / 2), q }; };
const GROUND = -H / 2, TRAY = V(-2.15, GROUND, -1.1); // 桌面高度、烟灰缸位置
const LIGHTING = pose(V(-1.2, 3.75, -0.2), V(-0.86, 0.34, -0.36), 1.5), RESTING = pose(V(-1.75, 2.62, -1.0), V(-0.57, 0.75, -0.28), 1.2), DRAWING = pose(V(1.55, 1.0, -2.4), V(-0.13, 0.3, -0.95), 1.2);
const LOOKDOWN = 0.24; // 抽烟时镜头往下看多少

function smudge() { const c = document.createElement("canvas"); c.width = 384; c.height = 280; const g = c.getContext("2d"); let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); g.translate(192, 140); // 捻过的地方蹭出来的一片黑，顺着来回的方向拖开
  for (let i = 0; i < 260; i++) { const k = rnd(), a = (rnd() - 0.5) * 1.1, r = 16 + rnd() * 96 * k; g.save(); g.translate((rnd() - 0.5) * 46, (rnd() - 0.5) * 96 * (0.4 + k)); g.rotate(a); g.fillStyle = `rgba(${10 + rnd() * 16},${9 + rnd() * 12},${8 + rnd() * 10},${0.03 + 0.09 * (1 - k)})`; g.beginPath(); g.ellipse(0, 0, 5 + rnd() * 15, r * 0.42, 0, 0, 7); g.fill(); g.restore(); } return c; }
export async function mount(kit) {
  const { calm, host, bar, title, count, lighterB, setB, packB } = kit, now = () => performance.now() / 1000;
  link(line); const audioReady = warm();
  // 每一款各记各的：拆到哪一步、抽了几根、外观怎么改的
  const all = kit.load() || {}, packs = all.packs || (all.cfg ? { queen: { cfg: all.cfg, stage: all.stage, gone: all.gone } } : {}); let th = THEMES[all.theme] || THEMES.queen; use(th.id); const mine = () => packs[th.id] || {}, cfg = {};
  const wear = () => { for (const k in cfg) delete cfg[k]; Object.assign(cfg, th.LOOK, codes(), mine().cfg, th.FIXED); if (!FILMS.some((f) => f[0] === cfg.film)) cfg.film = th.LOOK.film; }; wear(); // 存着的膜要是已经拿掉了，回到默认
  const plain = () => ["base", "warnF", "warnB", "nf", "nb"].every((k) => cfg[k] === th.LOOK[k]), stockCig = () => cfg.tip === th.LOOK.tip && cfg.ring === th.LOOK.ring && cfg.base === th.LOOK.base; // 默认外观直接用做好的印张，改过的才现画

  /* 场景：world 跟着镜头俯仰（桌子、背景、桌上的东西、主灯都在里面），root 是盒子自己转 */
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" }), canvas = renderer.domElement, P = painter(renderer), U = unpacker(renderer, P), noise = noises(renderer, P);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 4, 140), at = async (n) => URL.createObjectURL(await grab(asset(n))), fonts = () => Promise.all([codeFonts(), th.titleFile && titleFont(th)]); let art = null, artwork = () => (art ||= Promise.all([loadArt(th, at), fonts()]).then(([a]) => a));
  let [env, set, slopes, first, own0] = await Promise.all([light(renderer, P, U), buildSet(renderer, scene, P, noise.stone), U.slopes("film-d"), plain() ? Promise.all([color("sheet-c", { aniso: 8 }), U.planes("sheet-f")]) : artwork().then(() => null), th.strip ? printedTape(th.strip) : null, audioReady]);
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
  const fr = { fine: true, skip: onBack }; mesh(wall({ inset: 0.045, y0: () => 3, y1: frameTop, ...fr }), frameM, guts); mesh(wall({ inset: 0.075, y0: () => 3, y1: frameTop, inside: true, shade: dark(0.4), ...fr }), inner, guts); mesh(rim({ a: 0.045, b: 0.075, y: frameTop, ...fr }), edge, guts);
  // 锡纸：铝箔裱在薄纸上。折面来自贴图，细菱格压纹在着色器里直接算（不糊、不占体积）
  const emboss = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_maps>", THREE.ShaderChunk.normal_fragment_maps.replace("mapN.xy *= normalScale;", `mapN.xy *= normalScale; { vec2 q = vNormalMapUv * vec2(${SHEET_W.toFixed(2)}, ${SHEET_H.toFixed(2)}) / .085; vec2 a = vec2(q.x + q.y, q.x - q.y) * 3.14159, g = cos(a) * pow(abs(sin(a)), vec2(5.)) * sign(sin(a)); float far = clamp(1.3 - length(fwidth(a)) * .45, 0., 1.); mapN.xy += vec2(g.x + g.y, g.x - g.y) * .34 * far; }`)); };
  const foilM = new THREE.MeshStandardMaterial({ color: 0xf6f8fb, metalness: 1, roughness: 1, normalScale: new THREE.Vector2(1.25, 1.25), envMapIntensity: 2.0, side: THREE.DoubleSide, vertexColors: true }), flapM = foilM.clone(); flapM.transparent = flapM.forceSinglePass = true; foilM.onBeforeCompile = flapM.onBeforeCompile = emboss;
  mesh(wall({ inset: 0.085, y0: () => 0.05, y1: tear, fine: true, shade: dark(0.5) }), foilM, guts); const flap = mesh(wall({ inset: 0.085, y0: tear, y1: () => H - 0.3, fine: true, capTop: true }), flapM, guts);
  // 塑封：上下两截热缩膜，中间一圈拆封带
  const film = filmMaterials(slopes), tapeY = H - 2.03, half = (o, rows) => mesh(wall({ inset: -0.014, fine: true, rows, ...o }), film());
  const wrapTop = half({ y0: () => tapeY - 0.05, y1: () => H + 0.014, capTop: true }, 12), wrapBot = half({ y0: () => -0.014, y1: () => tapeY - 0.05, capBottom: true }, 26);
  const tapeM = new THREE.MeshStandardMaterial({ color: 0xe9edf2, metalness: 0.7, roughness: 0.18, transparent: true, opacity: 0.88, side: THREE.DoubleSide, forceSinglePass: true }), bandG = band(tapeY, 0.13, -0.02), tailG = new THREE.PlaneGeometry(2.4, 0.13, 24, 1), tape = mesh(bandG, tapeM), tail = mesh(tailG, tapeM); tail.visible = false; let own = null; // own：主题自己印的那条
  wrapTop.renderOrder = wrapBot.renderOrder = 3; tape.renderOrder = tail.renderOrder = 4;
  // 二十支，7 · 6 · 7
  const cigSide = foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 })), endA = new THREE.MeshStandardMaterial({ roughness: 0.92, normalScale: new THREE.Vector2(0.8, 0.8) }), endB = new THREE.MeshStandardMaterial({ roughness: 0.72, vertexColors: true }), TOP = filterCap(CR, CL / 2), LEAF = leafEnd(CR, -CL / 2), cigG = capped(new THREE.CylinderGeometry(CR, CR, CL, 40, 1, true), TOP, LEAF), cigFine = capped(new THREE.CylinderGeometry(CR, CR, CL, 48, 90, true), TOP, LEAF), heldSide = squeezable(foiled(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1, bumpScale: 1.4 }))), cigs = [], short = new THREE.CylinderGeometry(CR, CR, 5, 40, 1, true).translate(0, (CL - 5) / 2, 0); { const u = short.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - (1 - u.getY(i)) * (5 / CL)); } const cigIn = capped(short, TOP); // 插在盒里时下半截和底下那头看不见，不画
  const COAT = [cigSide, endA, endB]; [7, 6, 7].forEach((n, r) => { for (let i = 0; i < n; i++) { const c = mesh(cigIn, COAT, guts); c.home = V((i - (n - 1) / 2) * CR * 2.006, 0.06 + CL / 2, (1 - r) * 0.652); c.position.copy(c.home); c.row = r; c.col = i; cigs.push(c); } });
  const face_ = () => { for (const c of cigs) { c.rotation.set(0, th.faceOut ? (th.faceOut === true ? -Math.PI / 2 : th.faceOut) + Math.sin(c.row * 5.1 + c.col * 2.3) * 0.14 : c.row * 1.7 + c.col * 2.1, 0); c.homeQ = c.quaternion.clone(); } }; face_();
  body.renderOrder = lidOut.renderOrder = -1; // 外壳先画，盖住的就不用再上色

  const tapeUp = async () => { const want = th.strip && cfg.tape === "theme"; if (!want === !own) return; const old = own; own = want ? own0 || (await printedTape(th.strip)) : null; own0 = null; Object.assign(tape, { geometry: own?.geo || bandG, material: own?.m || tapeM }); Object.assign(tail, { geometry: own?.pull || tailG, material: own?.m || tapeM }); old?.drop(); };

  /* 点着的那支、火苗、火星、烟灰缸；打火机要等贴图 */
  let zip = null; const flame = buildFlame(), live = buildLive(cigSide, endA, TOP, LEAF), sparks = new Sparks(world), crumbs = new Crumbs(world), haze = new Haze(world, noise.cloud); world.add(flame, live.group);
  const tray = new THREE.Group(); tray.visible = false; tray.position.copy(TRAY); world.add(tray); // 模型在第二批里做
  const ashM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), lump = ashLump(), bits = Array.from({ length: 13 }, (_, i) => { const b = new THREE.Mesh(lump, ashM); b.v = V(); b.big = i < 6; b.visible = false; world.add(b); return b; });

  /* 印刷 */
  const drop_ = (m, k) => { free(m[k]); m[k] = null; };
  async function ink() { // 默认款只补盒底的编码，改过的整张重画
    glare.value = th.glare || 1; gild.value = th.gild || 0;
    if (plain()) {
      if (!PU.uPlate.value || print.custom) { const [c, p] = first ? first : await Promise.all([color("sheet-c", { aniso: 8 }), U.planes("sheet-f")]); first = null; drop_(print, "map"); free(PU.uPlate.value); print.map = c; PU.uPlate.value = p; print.custom = false; renderer.initTexture(c); }
      const id = th.id; Promise.all([fonts(), art || loadLogo(at), art || loadFoot(th, at)]).then(([, , pics]) => { if (print.custom || th.id !== id) return; const s = new Sheet(160, "bottom"); s.draw(cfg, th, pics); const t = fromCanvas(s.color); renderer.copyTextureToTexture(t, print.map, null, new THREE.Vector2(PANEL.bottom.x * 160, PANEL.bottom.y * 160)); t.dispose(); s.close(); wake(); });
    } else { const art = await artwork(), s = new Sheet(160); s.draw(cfg, th, art); const c = fromCanvas(s.color), p = U.merge(s.foil, s.relief); renderer.initTexture(c); s.close(); first = null; drop_(print, "map"); free(PU.uPlate.value); print.map = c; PU.uPlate.value = p; print.custom = true; }
    print.needsUpdate = true; PU.uFilm.value = FILMS.findIndex((f) => f[0] === cfg.film); PU.uAmt.value = cfg.amt * 1.5; wake();
  }
  const strip = (t, a, b) => { t.repeat.set(SHEET_W / (2 * (W + D)), -SHEET_H / (b - a)); t.offset.set(0, (SHEET_H - a) / (b - a)); return t; }; // 一条绕盒子一圈的图，a 到 b 是离盒顶几厘米，贴在内衬上跟外面对齐
  async function stock() { // 盒子以外的：烟支、锡纸、内衬、拆封带
    if (stockCig()) { if (!cigSide.map || cigSide.custom) { const [c, m] = await Promise.all([color("cig-c"), U.mask("cig-f")]); drop_(cigSide, "map"); drop_(cigSide, "metalnessMap"); cigSide.map = c; cigSide.metalnessMap = m; cigSide.custom = false; } }
    else { const art = await artwork(), c = cigTexture(cfg, th, art); drop_(cigSide, "map"); drop_(cigSide, "metalnessMap"); cigSide.map = fromCanvas(c.color); cigSide.metalnessMap = U.cigmask(c.foil); cigSide.custom = true; }
    cigSide.roughnessMap = cigSide.bumpMap = cigSide.metalnessMap; cigSide.needsUpdate = true; drop_(endB, "map"); endB.map = fromCanvas(paperTexture(paperOf(cfg, th)), { up: false }); endB.map.magFilter = endB.map.minFilter = THREE.NearestFilter; endB.needsUpdate = true; live.dress(endB); loaded(live.rodM, !!th.capsule); loaded(heldSide, !!th.capsule);
    if (th.capsule) { const { u, y, w, h, at } = th.capsule; for (const k of ["map", "metalnessMap", "roughnessMap", "bumpMap"]) heldSide[k] = cigSide[k]; heldSide.needsUpdate = true; if (!bead.tP.value) bead.tP.value = await color("bead", { srgb: false }); bead.uBox.value.set(u, y / 2285, w / 640, h / 2285); bead.uAt.value.set(CL / 2 - at, Math.sin(u * 2 * Math.PI), Math.cos(u * 2 * Math.PI)); if (!haze.shades) { const d = await loadShades(); haze.shades ||= new Shades(world, d); haze.shades.warm(set, cam); } }
    const gold = cfg.liner === "gold", tile = (n, a, b, k, srgb = true) => { const t = fromCanvas(motifTile(th.motif, a, b, k), { srgb, up: false }); t.repeat.set(n * 1.4, n); return t; }; drop_(foilM, "map"); drop_(frameM, "map"); drop_(frameM, "metalnessMap");
    foilM.map = flapM.map = tile(9, gold ? "#f0c878" : "#f3f6fa", gold ? "#c99a45" : th.liner || "#b4bfcd", 0.5); frameM.map = th.neck ? strip(cfg.base === th.LOOK.base ? await color("neck", { aniso: 8 }) : fromCanvas(th.collar(cfg, await artwork())), ...th.neck) : tile(11, cfg.base, th.frame, 0.9); frameM.metalnessMap = frameM.roughnessMap = tile(11, "#00c800", th.neck ? "#00c800" : "#0038ff", 1, false); foilM.needsUpdate = flapM.needsUpdate = frameM.needsUpdate = true; await tapeUp(); if (!own) tapeM.color.set({ gold: 0xf0cd78, silver: 0xe9edf2, red: 0xc8202c }[cfg.tape]); wake();
  }
  // 第二批：盒子里的、打火机、烟灰缸。先把着色器编好、贴图传好，再让人用，第一次开盖和点烟才不会卡
  let metalEnv = null;
  const rest = once(async () => {
    const [[foilN, foilO], [paperN]] = await Promise.all([U.relief("foil-d"), U.relief("board-d"), fill()]); paperN.repeat.set(SHEET_W / 3.41, SHEET_H / 3.41);
    for (const m of [foilM, flapM]) Object.assign(m, { normalMap: foilN, roughnessMap: foilO }); Object.assign(inner, { roughness: 1, metalness: 1, normalMap: paperN, normalScale: new THREE.Vector2(0.5, 0.5) }); Object.assign(frameM, { roughness: 1, metalness: 1, normalMap: paperN, normalScale: new THREE.Vector2(0.3, 0.3) });
    for (const m of [inner, frameM, foilM, flapM, endA, endB]) m.needsUpdate = true;
    renderer.setRenderTarget(set.full); const done = renderer.compileAsync(scene, cam); renderer.setRenderTarget(null); await done; ready = true; paint(); wake();
  });
  async function fill() { // 跟着主题走的：盒子里面、烟支、打火机、烟灰缸
    const [m, metal, inC, inF, plate] = await Promise.all([light(renderer, P, U, "env-m"), loadLighter(U, th), color("inside-c"), U.mask("inside-f"), loadTray(U, th), stock(), loadLogo(at)]);
    zip?.drop(); metalEnv?.dispose(); metalEnv = m; foilM.envMap = flapM.envMap = m.texture; foilM.envMapIntensity = flapM.envMapIntensity = th.bright?.[0] || 0.75; for (const x of [cigSide, live.rod.material]) { x.envMap = th.bright ? m.texture : null; x.needsUpdate = true; } onPaper.value = th.bright?.[2] ?? 1; /* bright：锡纸多亮、烟嘴的银多亮、照在烟纸上的留几成。整截都是银的烟嘴要用金属那套灯，不然发黑 */ drop_(inner, "map"); drop_(inner, "metalnessMap"); inner.map = inC; inner.metalnessMap = inner.roughnessMap = inF; { const t = towTexture(th.hollow && hole); drop_(endA, "map"); drop_(endA, "normalMap"); endA.map = fromCanvas(t.color, { up: false }); endA.normalMap = fromCanvas(t.normal, { srgb: false, up: false }); } for (const x of [inner, foilM, flapM, endA]) x.needsUpdate = true;
    zip = buildLighter(metal, m.texture); zip.hit = (open, v) => { if (open) return sfx.zipStop(v); if (cg.flameGo) { douse(); cg.flame = 0; sfx.snuff(); paint(); } sfx.zipShut(v); }; zip.group.visible = false; world.add(zip.group); tray.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); const n = buildTray(th, m.texture, plate); tray.clear(); tray.add(n); tray.userData = { ...n.userData }; haze.u.uTint.value.fromArray(th.set.smoke || [1, 1, 1]); for (const x of [metal.map, metal.crown, inC, cigSide.map]) if (x) { await frame(); renderer.initTexture(x); }
  }
  // 换一款：图都在手机里了才会调用。货架挡在前面，慢慢换不会闪
  async function change(id) {
    if (id === th.id) return stage === 3 && !acting && !held ? fresh() : undefined; if (!THEMES[id]) return; await rest(); acting = true; paint(); keep(); if (held) { guts.attach(held); held = null; } th = THEMES[id]; use(id); art = null; wear(); print.custom = cigSide.custom = true;
    const [e, sky] = await Promise.all([light(renderer, P, U), color("cave", { mips: false }), ink(), fill()]); env.dispose(); env = e; scene.environment = e.texture; set.dress(th.set, sky); face_();
    for (const c of cigs) { guts.attach(c); c.position.copy(c.home); c.quaternion.copy(c.homeQ); c.scale.set(1, 1, 1); c.geometry = cigIn; } const n = mine(), st = n.stage || 0; cigs.forEach((c, i) => { c.gone = st === 3 && i < (n.gone || 0); c.visible = !c.gone; });
    setStage(st); mood(0); dim = 0; Object.assign(vel, { yaw: 0, pitch: 0 }); Object.assign(goal, { yaw: -0.42, pitch: st >= 2 ? 0.42 : 0.13, zoom: 1 }); Object.assign(view, goal); lid.rotation.x = -lidAt * 2.15; edge.color.setScalar(0.03 + 0.93 * lidAt); guts.visible = lidGuts.visible = lidAt > 0; Object.assign(shot, want()); renderer.setRenderTarget(set.full); const done = renderer.compileAsync(scene, cam); renderer.setRenderTarget(null); await done; acting = false; keep(); paint(); wake();
  }

  /* 镜头和动作 */
  const view = { yaw: -0.42, pitch: 0.13, zoom: 1 }, goal = { ...view }, vel = { yaw: 0, pitch: 0 }, shot = { h: 0, w: 0, x: 0, y: 0 }, pad = { t: 0, b: 0 };
  let mode = "pack", stage = mine().stage || 0, lidAt = 0, lidGo = 0, lidV = 0, held = null, acting = false, dragging = false, raf = 0, last = 0, dead = false, dim = 0, dimGo = 0, away = 0, up = 0, room = { w: 1, h: 1 }, top = Math.min(2, devicePixelRatio || 1), pr = top, pace = 16.7, steady = 0, tried = 0, fixed = false, sharp = false, spun = 0, rested = 0, tickN = 0, back = 0, ready = false; const runs = new Set();
  const cg = { lit: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, puff: 0, last: 0, inS: null, outS: null, flameS: null, flame: 0, flameGo: 0, shown: false, mouth: 0, spit: 0, off: V(), offGo: V(), tilt: 0, spin: { x: 0, y: 0 } };
  const turned = { yaw: 0, pitch: 0 };
  const wake = () => { if (!raf && !dead) { clearTimeout(rested); last = 0; raf = requestAnimationFrame(tick); } };
  const run = (ms, fn, done, delay = 0) => new Promise((ok) => { runs.add({ t: -delay, ms: calm ? Math.min(ms, 120) : ms, fn, done: () => { done?.(); ok(); } }); wake(); }), wait = (ms) => run(ms, () => {});
  const want = () => { // 要把多大一块装进画面（厘米）、对准哪
    const c = Math.cos(view.pitch);
    if (mode === "smoke") return cg.lit || cg.shown ? { h: 17.2, w: 9.4, x: 0, y: 2.5 } : { h: 13.4, w: 8.6, x: 0.3, y: 2.0 };
    if (mode === "lighter") return zip.open ? { h: 11.2, w: 9, x: -0.7, y: (GROUND + LH / 2) * c + 1.1 } : { h: 8.6, w: 6.4, x: 0, y: (GROUND + LH / 2) * c };
    if (held) return { h: 11.4, w: 6.7, x: 0, y: 0.35 };
    return { h: H * (1.24 + lidAt * 0.2), w: 7.2, x: -lidAt * Math.sin(view.yaw), y: lidAt * 0.55 + up * 0.5 };
  };
  const qa = new THREE.Quaternion(), XX = V(1, 0, 0), spot = V(), tail_ = () => -CL / 2 + live.S.burnt - live.S.ash;
  const afloat = (g) => { // 整根烟都不能插进桌子和烟灰缸：离缸越近，要抬得越高，到缸沿正上方时刚好过得去
    const { reach = 0, rim = 0 } = tray.visible ? tray.userData : {}, a = tail_() - 0.2, b = CL / 2; let up = 0;
    for (let i = 0; i <= 28; i++) { spot.set(0, a + ((b - a) * i) / 28, 0).applyQuaternion(g.quaternion).add(g.position); const d = Math.hypot(spot.x - tray.position.x, spot.z - tray.position.z), t = clamp((reach + CR + 1.5 - d) / 1.5, 0, 1); up = Math.max(up, GROUND + 0.06 + CR + (rim ? (rim + 0.06) * t * t * (3 - 2 * t) : 0) - spot.y); }
    g.position.y += up; };
  const seat = (g) => { // 掐的时候：烟头最低的那一点正好挨着缸底
    let low = 9; const y = tail_(); for (let i = 0; i < 12; i++) { const w = (i * Math.PI) / 6; for (const [r, d] of [[CR, 0], [CR * 0.6, -0.16], [0, -0.2]]) low = Math.min(low, spot.set(Math.cos(w) * r, y + d, Math.sin(w) * r).applyQuaternion(g.quaternion).y); } g.position.y = tray.position.y + tray.userData.floor - low; };
  const spin = (dx, dy) => { held.quaternion.premultiply(qa.setFromAxisAngle(UP, dx)).premultiply(qa.setFromAxisAngle(XX, dy)); };
  function tick(t) {
    raf = 0; if (dead) return; const dt = Math.min(40, last ? t - last : 16), s = dt / 1000; last = t; let on = false;
    for (const r of [...runs]) { r.t += dt; if (r.t >= 0) r.fn(Math.min(1, r.t / r.ms)); if (r.t >= r.ms) { runs.delete(r); r.done(); } on = true; }
    if (tour) { advanceTour(t); on = true; }
    if (held && !acting) { const w = cg.spin; if (!dragging && Math.abs(w.x) + Math.abs(w.y) > 0.00002) { spin(w.x * dt, w.y * dt); const f = 0.9955 ** dt; w.x *= f; w.y *= f; on = true; } } else if (!dragging && mode !== "smoke") { goal.yaw += vel.yaw * dt; goal.pitch += vel.pitch * dt; const f = 0.994 ** dt; vel.yaw *= f; vel.pitch *= f; } goal.pitch = clamp(goal.pitch, -1.25, 1.42);
    const k = 1 - Math.exp(-dt / (dragging ? 28 : 95)); for (const n in view) { const d = goal[n] - view[n]; if (Math.abs(d) > 0.0004) { view[n] += d * k; on = true; } else view[n] = goal[n]; }
    { const w = ((Math.abs(view.yaw - turned.yaw) + Math.abs(view.pitch - turned.pitch)) * 16.7) / Math.max(dt, 4); Object.assign(turned, { yaw: view.yaw, pitch: view.pitch }); spun = w > spun ? spun + (w - spun) * 0.7 : spun + (w - spun) * (1 - Math.exp(-dt / 150)); shine.value = 1 / (1 + (spun / 0.022) ** 2); if (shine.value < 0.995) on = true; else shine.value = 1; } // 转多快：反光跟着散开、收拢
    if (Math.abs(lidGo - lidAt) + Math.abs(lidV) > 0.006) { // 盒盖：约 0.2 秒掀开或合上，碰到的那一下才出声
      on = true; for (let n = Math.ceil(dt / 9), h = s / n; n--; ) { const was = lidAt; lidV += (lidGo ? (1 - lidAt) * 190 - lidV * 17 : -lidAt * 130 - lidV * 9) * h; lidAt += lidV * h; if (lidGo && was < 1 && lidAt >= 1 && lidV > 0.8) sfx.lidStop(lidV); if (lidAt < 0) { lidAt = 0; if (lidV < -0.8) sfx.lidShut(-lidV); lidV *= -0.16; } }
    } else { lidAt = lidGo; lidV = 0; } lid.rotation.x = -lidAt * 2.15; edge.color.setScalar(0.03 + 0.93 * Math.min(1, lidAt * 6)); guts.visible = lidGuts.visible = lidAt > 0.002 || lidGo > 0.5;
    { const b = held ? 1 : 0; if (Math.abs(b - back) > 0.002) { back += (b - back) * (1 - Math.exp(-dt / 240)); on = true; } else back = b; }
    const g = want(), q = shot.h ? 1 - Math.exp(-dt / 260) : 1;
    // 盒盖打开后重心偏向背面，环绕时横移要跟上转角，否则边缘会出画。
    if (tour && lidGo) shot.x = g.x;
    for (const n in shot) { const d = g[n] - shot[n]; if (Math.abs(d) > 0.002) { shot[n] += d * q; on = true; } else shot[n] = g[n]; }
    if (Math.abs(dimGo - dim) > 0.002) { dim += (dimGo - dim) * (1 - Math.exp(-dt / 320)); on = true; } else dim = dimGo;
    if (zip?.group.visible && zip.step(dt)) on = true; if (smoulder(dt, s)) on = true;
    const more = on || dragging; tickN++; draw(!more || tickN % (mode === "smoke" && !acting ? 3 : 2) === 0); /* 倒影是糊的，动的时候隔一帧画一次，停下那一帧一定画 */ if (more) raf = requestAnimationFrame(tick); kit.beat?.(t);
    // 一直跟不上就在动的时候降一点清晰度，一停下来马上补回原来的
    //   看最近的平均帧时。降了还不见快，说明是省电模式锁了帧数，不是画不动，那就不降
    pace += (dt - pace) * 0.1; if (++steady > 28) { if (tried) { if (pace > tried * 0.93) { fixed = true; pr = top; set.scale(1); } tried = 0; steady = 0; } else if (!fixed && pace > 20 && pr > top * 0.75) { tried = pace; pr = Math.max(top * 0.74, pr * 0.86); steady = 0; set.scale(pr / top); } }
     if (!raf && pr < top) rested = setTimeout(() => { if (raf || dead) return; set.scale(1); draw(); sharp = true; }, 160); else if (raf && sharp) { sharp = false; set.scale(pr / top); }
  }
  const tmp = V(), tip = V(), qw = new THREE.Quaternion(), local = (v) => world.worldToLocal(v);
  function draw(mirror = true) {
    scene.environmentIntensity = 0.92 - dim * 0.52; if (zip) zip.lit(1 - dim * 0.30); if (th.bright) cigSide.envMapIntensity = live.rod.material.envMapIntensity = th.bright[1] * (1 - dim * 0.3); sun.intensity = 232 * (1 - dim * 0.72) * (th.set.lamp?.[1] || 1); sun.color.setHex(th.set.lamp?.[0] || 0xfff3e4); set.U.uDim.value = 1 - dim * 0.62; set.back.material.uniforms.uDim.value = 1 - dim * 0.5; root.visible = away < 0.995; root.position.set(-15 * away - 1.2 * back, up, -2 * away - 9 * back); root.rotation.y = view.yaw; if (mode === "lighter") zip.group.rotation.set(0, view.yaw, 0);
    const F = set.U.uFoot.value, T = set.U.uTurn.value, foot = (i, on, x, z, hx, hz, yaw, r, h) => { F[i].set(x, z, on ? hx : 0, hz); T[i].set(Math.cos(yaw), Math.sin(yaw), r, h); }, zg = zip?.group; foot(0, root.visible, root.position.x, root.position.z, W / 2, D / 2, view.yaw, 0.09, up); if (zg) foot(1, zg.visible, zg.position.x, zg.position.z, LW / 2, LD / 2, zg.rotation.y, 0.24, Math.max(0, zg.position.y - LH / 2 - GROUND)); foot(2, tray.visible, tray.position.x, tray.position.z, tray.userData.r, tray.userData.r, 0, tray.userData.r, Math.max(0, tray.position.y - GROUND)); set.U.uTall.value.set(H, zip?.open ? 3.6 : LH, tray.userData.tall || 1.1);
    const free = Math.max(80, room.h - pad.t - pad.b), full = Math.max((shot.h * room.h) / free, (shot.w * room.h) / room.w) / (mode === "smoke" ? 1 : view.zoom), dist = full / (2 * Math.tan((cam.fov * Math.PI) / 360)), sh = (((pad.t - pad.b) / 2) * full) / room.h; cg.cm = full / room.h;
    cam.position.set(shot.x, shot.y + sh, dist + 1); cam.lookAt(shot.x, shot.y + sh, 0); cam.updateMatrixWorld(); if (flame.visible) flame.quaternion.copy(qw.setFromRotationMatrix(world.matrixWorld).invert()).multiply(cam.quaternion);
    if (haze.shades?.on) haze.shades.behind(live, cam, world, set.res.h); set.last.uniforms.uT.value = now(); haze.u.uGlow.value = cg.lit ? live.S.heat : cg.flame * 0.5;
    set.U.uFire.value.set(fire.position.x, fire.position.y - GROUND, fire.position.z, cg.flame * 5); set.U.uEmber.value.set(ember.position.x, ember.position.y - GROUND, ember.position.z, cg.lit ? live.S.heat * 0.5 : 0); set.render(cam, view.pitch, GROUND, { mirror, hide: [hand, ...(haze.shades ? [haze.shades.ink] : []), haze.line, haze.cloud, crumbs.o, sparks.o, ...live.fluff], fog: haze.cloud, ink: haze.shades });
  }
  let panel = 0; const under = () => panel || Math.max(0, host.getBoundingClientRect().bottom - bar.getBoundingClientRect().top) + 6, makeRoom = (h) => { panel = h; const a = pad.b, b = under(); run(calm ? 1 : 460, (t) => { pad.b = a + (b - a) * ease(t); }); }; // 面板开着的时候，烟盒往上让
  const fitRoom = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h || dead) return; room = { w, h }; const r = host.getBoundingClientRect(); pad.t = Math.max(0, kit.top.getBoundingClientRect().bottom - r.top); pad.b = under(); const cleared = set.size(w, h, top); cam.aspect = w / h; cam.updateProjectionMatrix(); if (cleared && canvas.classList.contains("on")) draw(); wake(); };
  const eyes = new ResizeObserver(fitRoom); eyes.observe(host); eyes.observe(bar);

  /* 烧着的烟：吸一口变亮、松手吐出来，烟灰自己长、太长会掉 */
  const R = () => Math.random() - 0.5, whiff = (v, n, size = 0.5, dens = 0.22) => { for (let i = 0; i < n; i++) haze.puff(v.x + R() * 0.2, v.y + R() * 0.1, v.z + R() * 0.2, R() * 0.8, 1.1 + Math.random() * 0.9, 0, size * (0.7 + Math.random() * 0.6), size * 3.2, 1.6 + Math.random() * 1.1, dens); };
  const hum = (k, kind, v, tone) => { if (!cg[k] || cg[k].dead) { cg[k]?.stop(); cg[k] = loop(kind); } cg[k].set(v, tone); }, quiet = (...ks) => { for (const k of ks) { cg[k]?.stop(); cg[k] = null; } };
  function smoulder(dt, s) {
    let on = false; const t = now(); if (cg.flameGo) hum("flameS", "flame", cg.flame);
    cg.flame += (cg.flameGo - cg.flame) * (1 - Math.exp(-dt / (cg.flameGo ? 90 : 45))); if (cg.flameGo || cg.flame > 0.01) { on = true; flame.visible = true; local(zip.wick(tmp)); flame.position.copy(tmp); flame.position.y -= 0.42; const u = flame.material.uniforms; u.uT.value = t; u.uOn.value = cg.flame * (zip.open ? 1 : clamp((zip.gap - 0.1) / 0.3, 0, 1)); /* 盖子压下来，火苗跟着矮，不会从盖顶上穿出来 */ fire.position.set(tmp.x, tmp.y + 1.5, tmp.z + 0.12); fire.intensity = cg.flame * (15 + 2.6 * Math.sin(t * 13) + 1.9 * Math.sin(t * 29)); } else { flame.visible = false; fire.intensity = 0; }
    if (sparks.step(dt)) on = true; if (crumbs.step(dt)) on = true;
    const S = live.S;
    if (live.group.visible) {
      const pull = cg.lit && cg.hold && cg.breath < 1 && !cg.out && !cg.wait;
      if (cg.lit) {
        on = true; S.heat += ((pull ? 1.15 : 0.2 + 0.05 * Math.sin(t * 1.7)) - S.heat) * (1 - Math.exp(-dt / (pull ? 330 : 700))); const burn = (0.0075 + 0.115 * Math.max(0, S.heat - 0.25)) * s; S.burnt += burn; S.ash += burn * 0.96; if (S.ash > 2.5) drop(false);
        if (pull) { cg.breath += s / 3.6; hum("inS", "in", 0.45 + 0.55 * cg.breath, 0.25 + 0.75 * cg.breath); } else if (cg.inS) quiet("inS");
        if (!pull && cg.breath > 0.04 && !cg.out && !cg.wait) cg.wait = 0.45;
        if (S.burnt >= MAX && !acting) stub(true);
      }
      cg.d += ((pull ? 1 : 0) - cg.d) * (1 - Math.exp(-dt / (pull ? 380 : 520))); if (cg.lit && !acting) { const p = live.group; p.position.lerpVectors(RESTING.p, DRAWING.p, cg.d); p.position.y += Math.sin(t * 0.9) * 0.05; p.position.x += Math.sin(t * 0.53) * 0.04; p.quaternion.slerpQuaternions(RESTING.q, DRAWING.q, cg.d);
        const k = 1 - Math.exp(-dt / (dragging ? 70 : 380)), x0 = cg.off.x; cg.off.lerp(cg.offGo, k); p.position.add(cg.off); cg.tilt += (clamp((cg.off.x - x0) / Math.max(s, 0.004) * -0.028, -0.5, 0.5) - cg.tilt) * (1 - Math.exp(-dt / 140)); p.quaternion.premultiply(qa.setFromAxisAngle(ZZ, cg.tilt)); afloat(p); }
      live.update(t); live.group.updateMatrixWorld(true); local(live.coal(tip)); ember.position.set(tip.x, tip.y + 0.2, tip.z + 0.6); ember.intensity = cg.lit || S.crush ? S.heat * 3.4 : 0; if (tray.userData.dust) { const k = tray.userData.dust, g = cg.dust || 0; k.opacity += (g - k.opacity) * Math.min(1, s * 4); }
      if (cg.shown) { local(live.end(tmp)); tmp.lerp(tip, 0.55); haze.trail(t, tmp, cg.lit ? (1 - cg.d * 0.7) * (0.86 + 0.14 * Math.sin(t * 2.3)) : cg.last); }
    } else ember.intensity = 0;
    if (cg.wait) { on = true; cg.wait -= s; if (cg.wait <= 0) { cg.wait = 0; cg.out = cg.len = 0.7 + cg.breath * 2.1; cg.load = cg.breath; cg.mouth = Math.random() - 0.5; if (live.S.popped) haze.shades?.call(Math.min(1, cg.load), { x: 0.55 + cg.mouth * 0.5, y: -3.5, z: 5.5 }); } }
    if (cg.out) { // 从镜头这边（嘴的位置，画面下缘）往画面里吐，气流自己会卷
      on = true; cg.out = Math.max(0, cg.out - s); const k = cg.out / cg.len, push = 0.25 + 0.75 * Math.sin(Math.min(1, k * 1.15) * Math.PI) ** 0.6; hum("outS", "out", push * (0.45 + 0.55 * cg.load), push); cg.spit += s * (6 + 5 * cg.load);
      while (cg.spit > 1) { cg.spit--; haze.puff(0.55 + cg.mouth * 0.5 + R() * 0.25, -3.1 + R() * 0.2, 5.4 + R() * 0.5, (-0.5 + cg.mouth * 1.6 + R() * 3.2) * push, (5.2 + Math.random() * 3.4) * push, (-5.0 - Math.random() * 3) * push, 1.5, 5.6 + Math.random() * 3.6, 4.0 + Math.random() * 2.2, (0.24 + 0.24 * cg.load) * push * (th.light || 1)); }
      if (!cg.out) { cg.breath = 0; quiet("outS"); }
    }
    if (haze.step(dt, t)) on = true;
    for (const b of bits) if (b.visible && !b.down) { on = true; b.v.y -= 26 * s; b.position.addScaledVector(b.v, s); b.rotation.x += s * 5; b.rotation.z += s * 3; const bed = tray.userData.at?.(b.position.x - TRAY.x, b.position.z - TRAY.z) ?? tray.userData.floor; if (b.position.y < GROUND + bed + b.scale.x * 0.5 && b.v.y < 0) { b.down = true; if (cg.fell) { cg.fell = false; sfx.ash(); } b.v.set(0, 0, 0); b.position.y = GROUND + bed + b.scale.x * 0.5; b.rotation.x -= s * 5; b.rotation.z -= s * 3; } }
    return on;
  }
  function scatter(v, n) { cg.fell = false; cg.dust = Math.min(1, (cg.dust || 0) + 0.3 + n * 0.2); for (const b of bits) { const a = Math.random() * 6.283, d = 0.22 + Math.random() * 0.75, T = 0.15 + Math.random() * 0.06; b.visible = true; b.down = false; b.rotation.set(R() * 6, R() * 6, R() * 6); b.scale.setScalar((b.big ? clamp(0.07 + n * 0.07, 0.07, 0.19) : 0.034 + Math.min(n, 1) * 0.02) * (0.6 + Math.random() * 0.6)); b.position.set(v.x + Math.cos(a) * 0.16, v.y + 0.06, v.z + Math.sin(a) * 0.16); b.v.set((Math.cos(a) * d) / T, 13 * T, (Math.sin(a) * d) / T); } }
  // 只有自然落灰才播落地声。弹灰、掐灭已经有接触声。
  function drop(flick) { const S = live.S, n = S.ash; if (n < 0.06) return; cg.fell = !flick; cg.dust = Math.min(1, (cg.dust || 0) + 0.28 + n * 0.2); local(live.end(tmp)); for (const [i, b] of bits.entries()) { b.visible = true; b.down = false; b.rotation.set(R() * 6, R() * 6, R() * 6); b.scale.setScalar((b.big ? clamp(0.08 + n * 0.08, 0.08, 0.24) : 0.034 + Math.min(n, 1) * 0.02) * (0.65 + Math.random() * 0.6)); local(live.coal(b.position)).lerp(tmp, i / bits.length); const fall = Math.sqrt((2 * Math.max(1, b.position.y - GROUND)) / 26); b.v.set((TRAY.x + (Math.random() - 0.5) * 1.6 - b.position.x) / fall, flick ? 1.2 : 0, (TRAY.z + (Math.random() - 0.5) * 1.4 - b.position.z) / fall); } S.ash = 0.04; }

  /* 拆包 */
  const keep = () => { packs[th.id] = { cfg: Object.fromEntries([...Object.keys(th.LOOK), "code", "lot", "best"].map((k) => [k, cfg[k]])), stage, gone: cigs.filter((c) => c.gone).length }; kit.save({ theme: th.id, packs }); };
  function setStage(n) { stage = n; wrapTop.visible = wrapBot.visible = tape.visible = n < 1; flap.visible = n < 3; lidGo = lidAt = n >= 2 && ready ? 1 : 0; lidV = 0; tape.geometry.setDrawRange(0, Infinity); up = 0; for (const o of [wrapTop, wrapBot, flap]) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); if (o.material.uniforms) { o.material.uniforms.uCr.value = 0; o.material.uniforms.uFade.value = 1; } else o.material.opacity = 1; } paint(); wake(); }
  async function unwrap() {
    acting = true; paint();
    sfx.tape(); const tall = (own?.h || 0.13) / 2, mid = own?.y ?? tapeY, path = ring(-0.02, 0.09, true), n = tape.geometry.index.count, tp = tail.geometry.attributes.position, end = path[path.length - 1].u, first = path[0].u, yaw = goal.yaw; tail.visible = true;
    await run(1150, (t) => { // 捏着带子绕盒子撕一圈，盒子跟着转
      const e = ease(t), u = first + (end - first) * e; let i = path.findIndex((p) => p.u >= u); if (i < 1) i = 1; const p = path[i]; goal.yaw = yaw + Math.sin(t * Math.PI) * 0.7;
      tape.geometry.setDrawRange(Math.floor((n / 6) * e) * 6, Infinity); const L = 0.4 + 2 * Math.min(1, t * 2);
      for (let c = 0; c <= 24; c++) { const q = (c / 24) * L, a = q * 0.55, x = p.x + p.nx * q * 0.9 + p.nz * Math.sin(a) * 0.45, z = p.z + p.nz * q * 0.9 - p.nx * Math.sin(a) * 0.45, y = mid + Math.sin(q * 1.6 + t * 9) * 0.09 * q; for (const r of [0, 1]) tp.setXYZ(c + r * 25, x, y + (r ? -tall : tall), z); } tp.needsUpdate = true; own?.dye(u, L); tail.geometry.computeVertexNormals();
    });
    tail.visible = tape.visible = false; sfx.film(); const A = wrapTop.material.uniforms, B = wrapBot.material.uniforms;
    await Promise.all([run(520, (t) => { up = ease(t) * 2.4; }), run(1000, (t) => { const e = outQ(t); wrapTop.position.set(e * 1.4, e * 3.6 - t * t * 1.2, e * 1.5); wrapTop.rotation.z = -e * 0.5; A.uCr.value = Math.min(1, t * 1.5); A.uFade.value = 1 - clamp((t - 0.55) / 0.45, 0, 1); }), run(1150, (t) => { const e = t * t * (3 - 2 * t); wrapBot.position.set(e * 0.5, -Math.min(e * 5, 2.4), e * 3.4); wrapBot.rotation.x = e * 0.5; wrapBot.scale.y = 1 - e * 0.45; B.uCr.value = Math.min(1, t * 1.25); B.uFade.value = 1 - clamp((t - 0.6) / 0.4, 0, 1); }, null, 320), run(1, () => {}, () => sfx.film(), 320)]);
    wrapTop.visible = wrapBot.visible = false; stage = 1; run(420, (t) => { up = 2.4 * (1 - ease(t)); }, () => { up = 0; sfx.put(); }); acting = false; paint(); keep();
  }
  const pop = (open) => { lidGo = open ? 1 : 0; lidV = open ? 2.2 : -2.2; if (open) sfx.lidLift(); };
  async function flip(open) { if (open && !ready) { acting = true; paint(); await rest(); acting = false; } pop(open); if (open) { stage = Math.max(2, stage); goal.pitch = clamp(goal.pitch, 0.42, 0.7); goal.yaw = Math.round(goal.yaw / (2 * Math.PI)) * 2 * Math.PI - 0.42; vel.yaw = vel.pitch = 0; } paint(); keep(); wake(); }
  async function rip() { acting = true; paint(); sfx.foil(); await run(640, (t) => { const e = outQ(t); flap.rotation.set(e * 1.25, 0, -e * 0.25); flap.position.set(e * 0.8, e * 0.9 + Math.sin(e * 2.2) * 1.5, e * 3.2); flap.material.opacity = 1 - Math.max(0, t - 0.45) / 0.55; }); flap.visible = false; stage = 3; acting = false; paint(); keep(); }
  const HOLD = { p: V(0.1, 0.25, 6), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI / 2, -0.56, "ZXY")) }, packQ = () => pack.getWorldQuaternion(new THREE.Quaternion()), slot = (c, up) => { const p = c.home.clone(); p.y += up; return pack.localToWorld(p); };
  async function pull(c) {
    acting = true; paint(); c.geometry = th.capsule ? cigFine : cigG; if (th.capsule) { c.material = [heldSide, endA, endB]; bead.uC.value = c.popped ? 1 : 0; bead.uS.value = bead.uH.value = 0; } sfx.slide(); await run(420, (t) => { c.position.y = c.home.y + ease(t) * 8.5; }); hand.attach(c); const a = c.position.clone(), q = c.quaternion.clone(), m = a.clone().lerp(HOLD.p, 0.5); m.y += 1.4; m.z += 1.5;
    await run(480, (t) => { const e = ease(t), i = 1 - e; c.position.set(0, 0, 0).addScaledVector(a, i * i).addScaledVector(m, 2 * i * e).addScaledVector(HOLD.p, e * e); c.quaternion.slerpQuaternions(q, HOLD.q, e); }); held = c; cg.spin.x = 0.0016; cg.spin.y = 0; goal.zoom = 1; c.gone = true; mood(0.4); acting = false; paint(); keep(); if (th.capsule && !c.popped) run(2600, (t) => { bead.uH.value = held === c && !c.popped ? 0.55 * Math.max(0, -Math.cos(t * Math.PI * 4)) ** 2 * (1 - t * 0.3) : 0; }, () => { bead.uH.value = 0; }, 350); // 小手亮两下：这里能捏
  }
  async function putBack() { const c = held; held = null; acting = true; goal.zoom = 1; mood(0); paint(); await run(200, () => {}); const a = c.position.clone(), q = c.quaternion.clone(); await run(460, (t) => { const e = ease(t); c.position.lerpVectors(a, slot(c, 8.5), e); c.quaternion.slerpQuaternions(q, packQ().multiply(c.homeQ), e); }); guts.attach(c); c.quaternion.copy(c.homeQ); sfx.slideIn(); await run(300, (t) => { c.position.copy(c.home); c.position.y += (1 - ease(t)) * 8.5; }); c.position.copy(c.home); c.geometry = cigIn; c.material = COAT; c.gone = false; acting = false; paint(); keep(); }
  function fresh() { held = null; for (const c of cigs) { guts.attach(c); c.position.copy(c.home); c.quaternion.copy(c.homeQ); c.geometry = cigIn; c.material = COAT; c.popped = false; c.visible = true; c.gone = false; } Object.assign(cfg, codes()); goal.pitch = 0.13; goal.yaw = -0.42; goal.zoom = 1; mood(0); ink(); setStage(0); keep(); }

  /* 捏爆珠：按住滤嘴那一截，先瘪下去，啪地破了，墨从小手周围洇开 */
  const onBead = (e) => { if (!th.capsule || acting) return false; const c = mode === "smoke" ? live.rod : held; if (!c || (mode === "smoke" ? live.S : held).popped) return false; const h = hit(e, [c]); if (!h) return false; const d = CL / 2 - c.worldToLocal(h.point.clone()).y; return d > th.capsule.at - 1.05 && d < th.capsule.at + 0.95; };
  let nip = 0; const press = () => { const n = ++nip; run(150, (t) => { if (n === nip) bead.uS.value = 0.62 * outQ(t); }); }, relax = () => { const n = ++nip, a = bead.uS.value; run(220, (t) => { if (n === nip) bead.uS.value = a * (1 - ease(t)); }); };
  function crack() { const o = mode === "smoke" ? live.S : held; if (!o || o.popped) return; o.popped = true; bead.uH.value = 0; sfx.bead?.(); navigator.vibrate?.(14); const n = ++nip; run(560, (t) => { if (n === nip) bead.uS.value = t < 0.14 ? 0.62 + 0.38 * (t / 0.14) : Math.exp(-(t - 0.14) * 7) * Math.cos((t - 0.14) * 26); }, () => { if (n === nip) bead.uS.value = 0; }); run(1500, (t) => { bead.uC.value = 1 - (1 - t) ** 2.2; }, () => { bead.uC.value = 1; }, 70); wake(); }

  /* 打火机 */
  const mood = (v) => { dimGo = v; };
  function strike(n = 1) { sfx.flint(); const w = zip.wheel.rotation.z; run(130, (t) => { zip.wheel.rotation.z = w + t * 1.9; }); zip.group.updateMatrixWorld(true); sparks.burst(local(zip.spark(tmp)), 24, n); whiff(tmp, 1, 0.3, 0.16); }
  const ignite = async () => { strike(); await wait(150); if (dead || !zip.open) return; sfx.whoomp(); cg.flameGo = 1; wake(); }, douse = () => { cg.flameGo = 0; quiet("flameS"); }, cap = (open) => { zip.set(open ? 1 : 0); if (open) sfx.zipLift(); paint(); wake(); };
  const slideZip = (from, to, ms, r0 = 0, r1 = 0) => run(ms, (t) => { const e = outQ(t); zip.group.position.lerpVectors(from, to, e); zip.group.rotation.set(0.05, -0.12, r0 + (r1 - r0) * e); });
  async function toLighter(show) {
    if (acting) return; acting = true; paint(); await rest(); if (show) { if (held) { acting = false; await putBack(); acting = true; } mode = "lighter"; zip.group.visible = true; zip.snap(0); sfx.zipGlide(); goal.yaw = view.yaw = -0.42; goal.pitch = view.pitch = 0.12; goal.zoom = 1; vel.yaw = vel.pitch = 0; mood(0.55); }
    else { if (zip.open) { cap(false); await wait(260); } sfx.packGlide(); goal.yaw = -0.42; goal.pitch = 0.13; mood(0); }
    paint(); const a0 = away; await run(620, (t) => { const e = ease(t); away = show ? a0 + (1 - a0) * e : 1 - e; zip.group.position.set(show ? 13 * (1 - e) : 13 * e, GROUND + LH / 2, 0); });
    if (!show) { zip.group.visible = false; mode = "pack"; if (lidGo) goal.pitch = 0.42; } acting = false; paint();
  }

  /* 点烟、抽、掐 */
  const dish = () => (th.dish === "pail" ? "tin" : th.emblem === "star" ? "china" : th.emblem === "shell" ? "brass" : "glass");
  async function toSmoke() {
    acting = true; mode = "smoke"; paint("light"); mood(0.7); const c = held; held = null; c.visible = false; const g = live.group; g.visible = true; c.updateWorldMatrix(true, false); world.matrixWorld.clone().invert().multiply(c.matrixWorld).decompose(g.position, g.quaternion, tmp); goal.pitch = LOOKDOWN; vel.yaw = vel.pitch = 0; for (const b of bits) b.visible = false; Object.assign(live.S, { burnt: 0, ash: 0, lit: false, heat: 0, crush: 0, bend: 0, short: 0, popped: !!c.popped }); bead.uS.value = bead.uH.value = 0; cg.dust = cg.last = 0; Object.assign(cg, { lit: false, hold: false, breath: 0, out: 0, wait: 0, d: 0, shown: false, tilt: 0 }); cg.off.set(0, 0, 0); cg.offGo.set(0, 0, 0); goal.zoom = 1; haze.clear();
    const a = g.position.clone(), q = g.quaternion.clone(), at = V(-1.02, -0.2, -1.5); run(620, (t) => { away = ease(t); }); run(760, (t) => { const e = ease(t); g.position.lerpVectors(a, LIGHTING.p, e); g.quaternion.slerpQuaternions(q, LIGHTING.q, e); });
    zip.group.visible = true; zip.snap(0); zip.group.position.set(9, -1.5, 0); await slideZip(V(9, -1.5, 0), at, 820, -0.35, 0); if (dead) return; cap(true); await wait(430); if (!dead) return lightUp(); // 点烟是一件事，点一次就够
  }
  async function lightUp() {
    acting = true; paint("light"); await ignite(); await wait(420); if (dead) return; const S = live.S, u = flame.material.uniforms; sfx.catchFire(); S.lit = true; const br = loop("in");
    await run(1700, (t) => { br.set(0.25 + 0.65 * Math.sin(t * Math.PI) ** 0.7, 0.2 + 0.5 * Math.sin(t * Math.PI)); S.heat = 0.35 + 0.95 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5) * (0.85 + 0.15 * Math.sin(t * 19)); S.burnt = 0.26 * outQ(t); S.ash = S.burnt * 0.7; u.uLean.value = -0.1 + 0.32 * Math.sin(t * Math.PI); if (Math.random() < 0.16) { local(live.end(tmp)); whiff(tmp, 1, 0.34, 0.2); }  });
    br.stop(); u.uLean.value = 0; cg.shown = true; mood(1); const g = live.group; cap(false); await wait(200); if (dead) return;
    tray.visible = true; sfx.dish(dish()); const from = zip.group.position.clone(); slideZip(from, V(10, -2, 1), 700, 0, -0.4).then(() => (zip.group.visible = false)); run(900, (t) => { tray.position.lerpVectors(V(TRAY.x - 11, TRAY.y, TRAY.z), TRAY, outQ(t)); });
    const a = g.position.clone(), q = g.quaternion.clone(); await run(900, (t) => { const e = ease(t); g.position.lerpVectors(a, RESTING.p, e); g.quaternion.slerpQuaternions(q, RESTING.q, e); afloat(g); }); cg.lit = true; cg.breath = 0.55; acting = false; paint();
  }
  async function flick() { if (acting) return; acting = true; cg.hold = false; cg.offGo.set(0, 0, 0); cg.off.set(0, 0, 0); const g = live.group, p = g.position.clone(), q = g.quaternion.clone(), z = V(0, 0, 1), k = new THREE.Quaternion(), over = pose(V(TRAY.x + 0.15, TRAY.y + Math.max(2.15, tray.userData.floor + 1.6), TRAY.z + 0.1), V(-0.62, -0.42, -0.42), 1.2), reach = V(0, 1, 0).applyQuaternion(over.q).multiplyScalar(-(live.S.burnt - live.S.ash)); over.p.add(reach); await run(260, (t) => { const e = ease(t); g.position.lerpVectors(p, over.p, e); g.quaternion.slerpQuaternions(q, over.q, e); afloat(g); }); let fell = false; sfx.tap(); await run(330, (t) => { const j = Math.sin(t * Math.PI * 4) * (1 - t) * 0.075; g.quaternion.copy(over.q).premultiply(k.setFromAxisAngle(z, j)); afloat(g); if (t > 0.2 && !fell) { fell = true; drop(true); } }); const now_ = g.position.clone(); await run(300, (t) => { const e = ease(t); g.position.lerpVectors(now_, RESTING.p, e); g.quaternion.slerpQuaternions(over.q, RESTING.q, e); afloat(g); }); acting = false; paint(); }
  // 掐进烟灰缸：烟头压到缸底，塌下去、折弯，来回捻两三下，松手后倒在缸沿上，再冒一缕烟
  const soot = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: fromCanvas(smudge(), { up: false }), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); soot.renderOrder = 3; soot.visible = false; world.add(soot);
  const DEG = Math.PI / 180, along = V(), core = V(), lay = (el, az, roll, x, z, lift = 0) => { // 按仰角、方位、自转摆好，烟头落在 (x, z)
    const g = live.group, S = live.S, floor = tray.position.y + tray.userData.floor; g.quaternion.copy(pose(core.set(0, 0, 0), along.set(-Math.cos(el) * Math.cos(az), -Math.sin(el), -Math.cos(el) * Math.sin(az)), roll).q); live.settle(0); live.tipOf(core).applyQuaternion(g.quaternion); const steep = Math.min(Math.PI / 2, el + S.bend); g.position.set(x - core.x, floor + CR * Math.max(Math.cos(steep), 0.12) * (1 - 0.7 * S.crush) + 0.03 + lift - core.y, z - core.z); live.settle(floor); };
  const leanOn = (x, z) => { // 松手以后倒在哪：往右前方找，哪个方向的缸沿最低就靠哪，斜到刚好碰上
    const P = [], v = V(), iq = new THREE.Quaternion(), g = live.group, B = -CL / 2 + live.S.burnt + 0.9; tray.traverse((o) => { if (!o.isMesh || o.geometry.type === "CircleGeometry") return; const a = o.geometry.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > Math.max(0.4, tray.userData.floor) && a.getX(i) > 0.3 && a.getZ(i) > -0.4) P.push(a.getX(i) + tray.position.x, a.getY(i) + tray.position.y, a.getZ(i) + tray.position.z); });
    const hits = (el, az) => { lay(el, az, 0, x, z); iq.copy(g.quaternion).invert(); for (let i = 0; i < P.length; i += 3) { v.set(P[i] - g.position.x, P[i + 1] - g.position.y, P[i + 2] - g.position.z).applyQuaternion(iq); if (v.y > B && v.y < CL / 2 && v.x * v.x + v.z * v.z < CR * CR) return true; } return false; };
    let best = [80 * DEG, 18 * DEG]; for (let a = 10; a <= 26; a += 4) { let lo = 8 * DEG, hi = 80 * DEG; if (!hits(best[0] - 0.5 * DEG, a * DEG)) { hi = best[0]; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; if (hits(m, a * DEG)) lo = m; else hi = m; } best = [hi, a * DEG]; } } return { el: best[0] + 0.8 * DEG, az: best[1] }; };
  async function stub(self) {
    acting = true; cg.hold = false; cg.breath = 0; paint("stub"); const g = live.group, S = live.S, a = g.position.clone(), q = g.quaternion.clone(), [px, pz] = tray.userData.spot || [-0.42, -0.22], x = TRAY.x + px, z = TRAY.z + pz, floor = tray.position.y + tray.userData.floor, b0 = S.burnt, long = S.ash, h0 = Math.max(S.heat, 0.3), az = 37 * DEG, roll = 1.2;
    // 先算好最后倒在哪
    const was = { burnt: b0, ash: long, crush: 0, bend: 0, short: 0 }; Object.assign(S, { burnt: b0 + 0.12, ash: 0.03, crush: 1, bend: 0.62, short: 0.26 }); const end = leanOn(x, z), low = Math.max(43 * DEG, end.el + 11 * DEG); Object.assign(S, was);
    lay(60 * DEG, az, roll, x, z, 1.5); const up = g.position.clone(), uq = g.quaternion.clone(); g.position.copy(a); g.quaternion.copy(q);
    await run(540, (t) => { const e = ease(t); g.position.lerpVectors(a, up, e); g.quaternion.slerpQuaternions(q, uq, e); afloat(g); }); const from = g.position.y - up.y;
    // 压下去：碰到缸底，灰崩开，火头被压得亮一下
    let hit = false; const touch = () => { hit = true; sfx.stub(dish()); tmp.set(x, floor + 0.1, z); if (long > 0.06) scatter(tmp, long); crumbs.spill(tmp, 7, floor); whiff(tmp, 3, 0.34, 0.26); soot.position.set(x + 0.04, floor + 0.012, z + 0.02); soot.rotation.y = -az; soot.visible = true; cg.lit = false; quiet("inS"); };
    await run(190, (t) => { const e = t * t, k = clamp((t - 0.62) / 0.38, 0, 1); S.ash = long + (0.03 - long) * k; S.crush = 0.35 * k; S.bend = 0.16 * k; S.short = 0.07 * k; S.heat = h0 + (0.95 - h0) * k; lay((60 - 4 * k) * DEG, az, roll, x, z, (1.5 + from) * (1 - e)); if (t > 0.7 && !hit) touch(); }); if (!hit) touch();
    // 捻：手腕来回拧，一下比一下重，烟身越压越低，烟头跟着塌
    let n = 0; await run(1050, (t) => { const w = Math.sin(t * Math.PI * 5) * (1 - 0.45 * t), press = Math.abs(Math.cos(t * Math.PI * 5)), k = 1 - (1 - t) ** 1.8, lift = 0.035 * (1 - press) * (1 - t); S.crush = 0.35 + 0.65 * k; S.bend = 0.16 + 0.54 * k + 0.07 * w; S.short = 0.07 + 0.19 * k + 0.03 * press * (1 - t); S.burnt = b0 + 0.12 * k; S.heat = 0.95 * (1 - t) ** 2.4 * (0.75 + 0.25 * press); cg.last = 0.62 * (1 - t) + 0.16;
      lay(56 * DEG + (low - 56 * DEG) * k + 3.2 * DEG * (1 - press) * (1 - t), az + (end.az - az) * k * 0.6 + 8.5 * DEG * w, roll + 0.62 * w, x + 0.10 * w * Math.sin(az) + 0.07 * k, z - 0.10 * w * Math.cos(az) + 0.05 * k, lift); soot.material.opacity = 0.75 * k; const beat = Math.floor(t * 5 + 0.5); if (beat > n) { n = beat; tmp.set(x + R() * 0.2, floor + 0.08, z + R() * 0.2); crumbs.spill(tmp, 3, floor); whiff(tmp, 1, 0.26, 0.20 * (1 - t) + 0.05); } });
    // 松手：先弹起来一点，再倒下去，在缸沿上磕两下停住
    S.heat = 0; const az1 = az + (end.az - az) * 0.6, X = x + 0.07, Z = z + 0.05; let el = low, ve = 0.9, lean = az1, r1 = roll; const drop0 = now(); await run(760, (t) => { const s = Math.min(0.03, Math.max(0.001, (t * 760) / 1000 - (stub.t || 0))); stub.t = (t * 760) / 1000; for (let i = 0; i < 3; i++) { ve -= (Math.cos(el) * 15 * s) / 3; el += (ve * s) / 3; if (el < end.el) { el = end.el; ve = Math.abs(ve) > 0.35 ? -ve * 0.26 : 0; } } const f = clamp((low - el) / Math.max(0.01, low - end.el), 0, 1); lean = az1 + (end.az - az1) * f; r1 = roll + 0.22 * f; S.bend = 0.70 - 0.08 * Math.min(1, t * 3); S.short = 0.26; cg.last = 0.16 + 0.26 * Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5); lay(t < 1 ? el : end.el, t < 1 ? lean : end.az, r1, X, Z); }); stub.t = 0;
    // 最后一缕烟，越来越细，断掉
    await run(self ? 1900 : 1500, (t) => { cg.last = 0.42 * (1 - t) ** 1.5; }); cg.last = 0; if (dead) return; mood(0); sfx.packGlide();
    const go = [tray, g, soot, ...bits.filter((b) => b.visible)].map((o) => [o, o.position.x]); await run(620, (t) => { const e = ease(t); away = 1 - e; for (const [o, x0] of go) o.position.x = x0 - 11 * e; crumbs.dx = 11 * e; crumbs.step(0, 1); live.settle(floor); }); g.visible = tray.visible = soot.visible = false; soot.material.opacity = 0; crumbs.clear(); for (const b of bits) b.visible = false; cg.shown = false; haze.clear(); mode = "pack"; goal.pitch = 0.42; acting = false; paint(); keep();
  }

  /* 按键：左下是退，右下是往下走，位置不变，只换图标。烟盒那一屏底下没有键：点烟盒就能拆、开、撕、拿烟、合上（元梁定的）。烟按住就是吸 */
  const { backB, goB } = kit; let sparking = false;
  const draw_ = (v) => { if (v && (acting || !cg.lit)) return; cg.hold = v; wake(); };
  function next() { // 盖子还在掀的时候点了不算
    if (acting || (lidGo > 0.5 && lidAt < 0.8)) return; if (stage === 0) return unwrap(); if (stage === 1 || lidGo < 0.5) return flip(true); if (stage === 2) return rip(); const c = cigs.find((x) => !x.gone); c ? pull(c) : fresh();
  }
  async function spark() { if (cg.flameGo) return cap(false); if (sparking) return; sparking = true; if (!zip.open) { cap(true); await wait(260); } if (zip.open && !dead) await ignite(); sparking = false; paint(); }
  for (const b of [backB, goB]) b.addEventListener("click", () => !acting && b.go?.()); // 动画没演完，点了没反应
  const put = (b, v) => { b.go = v?.[2]; b.disabled = !v; b.classList.toggle("off", !v); if (v) dress(b, v[0], v[1]); };
  function paint(step) {
    let l, r;
    if (mode === "lighter") { l = ["back", "返回", () => toLighter(false)]; r = ["lighter", cg.flameGo ? "熄火" : "打火", spark]; }
    else if (mode === "smoke") { if (cg.lit && step !== "stub") { l = ["off", "灭烟", () => stub()]; r = ["ash", "弹灰", flick]; } }
    else if (held) { l = ["back", "放回", putBack]; r = ["lighter", "点烟", toSmoke]; }
    put(backB, l); put(goB, r); const home = mode === "pack" && !held; kit.top.classList.toggle("off", !home); for (const b of [kit.packB, lighterB, setB]) b.disabled = !home || acting;
  }
  lighterB.onclick = () => toLighter(true);

  // 展示只驱动已有视角，沿同一方向绕一圈，最后停在方便操作的角度。
  let tour = null, pending = null;
  const canTour = () => mode === "pack" && !held && !acting && !dead;
  function showcase() {
    still();
    const turn = Math.PI * 2, front = Math.round(view.yaw / turn) * turn;
    const pitch = lidGo ? 0.42 : 0.13;
    // 时间、相对正面的偏航、俯角、倍率。开盖时给盖子留出空间。
    const frames = [
      [0, view.yaw - front, view.pitch, view.zoom],
      [1100, -0.16, 0.08, lidGo ? 1 : 1.07],
      [2050, 0.24, 0.16, lidGo ? 0.93 : 1.12],
      [3850, Math.PI - 0.16, 0.05, lidGo ? 0.89 : 1.01],
      [4600, Math.PI + 0.19, 0.15, lidGo ? 0.9 : 1.04],
      [6350, turn - 0.72, lidGo ? 0.73 : 0.48, lidGo ? 0.86 : 1],
      [7400, turn - 0.42, pitch, 1],
    ];
    if (calm) frames.splice(1, frames.length - 1, [600, -0.42, pitch, 1]);
    tour = { start: null, front, frames };
    wake();
  }
  function advanceTour(now) {
    if (!canTour()) return stopTour();
    tour.start ??= now; // 首次编译着色器可能很慢，从实际能画的第一帧计时
    const { front, frames } = tour, elapsed = now - tour.start;
    while (frames.length > 2 && elapsed >= frames[1][0]) frames.shift();
    const [a, b] = frames, t = Math.min(1, (elapsed - a[0]) / (b[0] - a[0]));
    const mix = (i) => a[i] + (b[i] - a[i]) * t * t * (3 - 2 * t);
    goal.yaw = front + mix(1); goal.pitch = mix(2); goal.zoom = mix(3);
    Object.assign(view, goal);
    if (t === 1) tour = null;
  }
  function stopTour() {
    if (!tour) return;
    tour = null;
    Object.assign(goal, view, { zoom: 1 });
  }
  function clearTap() { clearTimeout(pending?.timer); pending = null; }
  function packTap(e, interrupted) {
    if (!canTour()) { tap(e); return wake(); }
    const point = { clientX: e.clientX, clientY: e.clientY };
    pending = { ...point, type: e.pointerType, timer: setTimeout(() => {
      pending = null;
      if (!interrupted && canTour()) { tap(point); wake(); }
    }, 280) };
  }

  /* 单指转动；第二根手指落下就取消本次操作。 */
  const ZZ = V(0, 0, 1), ray = new THREE.Raycaster(); let down = null; const off = (e, o, y = 0) => { const r = canvas.getBoundingClientRect(), v = o.localToWorld(V(0, y, 0)).project(cam); return [e.clientX - r.left - ((v.x + 1) / 2) * r.width, e.clientY - r.top - ((1 - v.y) / 2) * r.height]; }, hit = (e, list) => { const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam); return ray.intersectObjects(list, false)[0]; };
  const still = () => { vel.yaw = vel.pitch = cg.spin.x = cg.spin.y = 0; };
  function drop0() {
    if (down) { clearTimeout(down.timer); if (down.nip) relax(); if (mode === "smoke") { cg.offGo.set(0, 0, 0); draw_(false); } }
    down = null; dragging = false;
  }
  document.addEventListener("pointerdown", (e) => {
    if (e.target !== canvas || !e.isPrimary || e.button !== 0) {
      clearTap(); stopTour(); drop0();
    }
  }, true);
  document.addEventListener("click", (e) => {
    if (e.target !== canvas) { clearTap(); stopTour(); }
  }, true);
  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drop0();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    const x = e.clientX, y = e.clientY;
    const twice = !!pending && pending.type === e.pointerType && Math.hypot(x - pending.clientX, y - pending.clientY) <= 32;
    const interrupted = !!tour;
    clearTap(); stopTour(); still();
    down = { id: e.pointerId, lx: x, ly: y, x, y, t: performance.now(), moved: 0, twice, interrupted };
    dragging = true;
    if (onBead(e)) { const d = down; d.nip = true; press(); d.timer = setTimeout(() => { if (down === d && d.nip) { d.nip = false; d.done = true; crack(); } }, 190); } else if (mode === "smoke") { const d = down; d.o = cg.off.clone(); d.timer = setTimeout(() => { if (down === d && d.moved < 10) draw_(true); }, 170); }
    if (!canTour() || interrupted) wake();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!down || down.id !== e.pointerId) return;
    wake();
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly, t = performance.now(), g = Math.max(8, t - (down.pt || down.t)); down.moved += Math.abs(dx) + Math.abs(dy); down.lx = e.clientX; down.ly = e.clientY; down.pt = t; if (down.nip && down.moved > 14) { down.nip = false; clearTimeout(down.timer); relax(); }
    if (mode === "smoke") { if (cg.hold || down.moved < 10 || acting) return; cg.offGo.set(clamp(down.o.x + (e.clientX - down.x) * cg.cm, -3.2, 4.2), clamp(down.o.y - (e.clientY - down.y) * cg.cm, -2.2, 6.5), 0); return; }
    if (held) { if (acting) return; const k = 0.0115 / Math.sqrt(view.zoom); spin(dx * k, dy * k); cg.spin.x = cg.spin.x * 0.6 + ((dx * k) / g) * 0.4; cg.spin.y = cg.spin.y * 0.6 + ((dy * k) / g) * 0.4; return; }
    goal.yaw += dx * 0.0095; goal.pitch += dy * 0.0075; vel.yaw = vel.yaw * 0.6 + ((dx * 0.0095) / g) * 0.4; vel.pitch = vel.pitch * 0.6 + ((dy * 0.0075) / g) * 0.4;
  });
  const lift = (e) => {
    if (!down || down.id !== e.pointerId) return;
    if (e.type !== "pointerup") return drop0();
    const d = down; down = null; dragging = false;
    if (d.nip) { clearTimeout(d.timer); d.done = true; crack(); }
    if (d.done) { cg.offGo.set(0, 0, 0); return wake(); }
    if (mode === "smoke") { clearTimeout(d.timer); cg.offGo.set(0, 0, 0); return draw_(false); }
    if (performance.now() - (d.pt || 0) > 80) still();
    if (d.moved < 8 && performance.now() - d.t < 500) {
      if (d.twice && canTour()) showcase();
      else return packTap(e, d.interrupted);
    }
    wake();
  };
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(name, lift);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault(); if (e.ctrlKey) return;
    clearTap(); stopTour();
    goal.zoom = clamp(goal.zoom * Math.exp(-e.deltaY * 0.0012), 0.7, held ? 5 : 4); wake();
  }, { passive: false });
  function tap(e) {
    if (acting || held) return;
    if (mode === "lighter") { if (zip.open && !cg.flameGo && Math.hypot(...off(e, zip.wheel)) < 30) return spark(); return hit(e, zip.parts) && cap(!zip.open); } // 火石轮很小，点到旁边一点也算
    const h = hit(e, [body, lidOut, ...(guts.visible ? cigs.filter((c) => !c.gone) : [])]); if (stage < 3 || lidGo < 0.5) return h && next(); if (cigs.includes(h?.object)) return pull(h.object);
    const left = cigs.filter((c) => !c.gone).map((c) => [c, Math.hypot(...off(e, c, CL / 2))]).sort((a, b) => a[1] - b[1])[0]; if (left?.[1] < 24) return pull(left[0]); if (h) left ? flip(false) : fresh(); // 点到两支中间的缝也算拿烟；抽空了点一下就是新的一包
  }

  /* 外观面板：一屏放完，不用滚。颜色用色点，膜用名字 */
  function settings() {
    const set = (k, after) => (v) => { cfg[k] = v; after?.(); stock(); keep(); }, turn = (yaw) => { goal.yaw = yaw - 0.2; goal.pitch = 0; vel.yaw = vel.pitch = 0; wake(); }, at = (k) => () => cfg[k];
    const amt = slider("覆膜强度", 1, cfg.amt, (v) => { cfg.amt = v; PU.uAmt.value = v * 1.5; wake(); keep(); }), bare = () => { const no = cfg.film === "matte" || cfg.film === "gloss"; if (amt.classList.contains("none") === no) return; amt.classList.toggle("none", no); setTimeout(() => sheetH?.(), 260); }; let sheetH = null; bare();
    const film = words(FILMS, at("film"), (v) => { cfg.film = v; bare(); PU.uFilm.value = FILMS.findIndex((f) => f[0] === v); const y = goal.yaw; if (!calm) run(900, (t) => { goal.yaw = y + Math.sin(t * Math.PI * 2) * 0.3 * (1 - t); }, () => { goal.yaw = y; }); wake(); keep(); }); film.classList.add("grid");
    const silver = ["silver", "银", "#cdd3db"], gold = ["gold", "金", "#d9ad50"];
    // 警示文：正面、背面各自开关，换一句换的是正对着你的那面
    const side = [["warnF", "正面", "nf", 0], ["warnB", "背面", "nb", Math.PI]], warn = el("div", "words"), more = key("mini", "swap", "换一句", () => { const back = Math.cos(goal.yaw + 0.2) < 0, s = side.find((x, i) => cfg[x[0]] && i === +back) || side.find((x) => cfg[x[0]]); if (!s) return; cfg[s[2]] = (cfg[s[2]] + 1) % 5; ink(); turn(s[3]); keep(); }), seen = () => { side.forEach(([k], i) => { warn.children[i].classList.toggle("on", cfg[k]); warn.children[i].setAttribute("aria-pressed", String(cfg[k])); }); more.disabled = !cfg.warnF && !cfg.warnB; };
    for (const [k, n, , yaw] of side) { const b = el("button", null, n); b.type = "button"; b.onclick = () => { cfg[k] = !cfg[k]; seen(); ink(); turn(yaw); keep(); }; warn.append(b); } seen(); warn.append(more);
    // 音量拉到底就是静音，点喇叭也是
    const vol = slider("音量", 100, isOn() ? getVolume() : 0, (v) => { if (v) setVolume(v); if (isOn() !== v > 0) setSound(v > 0); mark(); }), mute = key("mini", "sound", "静音", () => { setSound(!isOn()); if (isOn() && !getVolume()) setVolume(60); vol.put(isOn() ? getVolume() : 0); mark(); }), mark = () => dress(mute, isOn() ? "sound" : "mute", isOn() ? "静音" : "开声音"); mark(); vol.onchange = () => { if (isOn()) sfx.zipStop(6); };
    const pair = el("div", "pair"); pair.append(row("锡纸", dots([silver, gold], at("liner"), set("liner"))), row("封条", dots([...(th.strip ? [["theme", "主题", th.strip.dot]] : []), silver, gold, ["red", "红", "#c23a40"]], at("tape"), set("tape")))); const volume = el("div", "row"); volume.append(mute, vol);
    const parts = [film, amt, row("盒色", dots(th.COLORS, at("base"), set("base", ink))), row("烟嘴", dots([["theme", "主题", th.COLORS[0][0]], ["cork", "软木", "#d98f45"], ["white", "白", "#fdfcf8"], ["black", "黑", "#16161a"]], at("tip"), set("tip"))), pair, row("警示", warn), volume];
    openSheet((s, p) => { s.append(...parts); sheetH = () => makeRoom(p.offsetHeight + 22); requestAnimationFrame(sheetH); }, () => { sheetH = null; makeRoom(0); });
  }
  setB.onclick = () => { if (!acting) settings(); };

  /* 开始：先画没拆开的样子（或合着盖的样子），内容补好了再开盖 */
  await ink(); await tapeUp(); const gone = Math.min(20, mine().gone || 0); if (stage === 3) for (const c of cigs.slice(0, gone)) { c.gone = true; c.visible = false; } setStage(stage); lidAt = lidGo = 0; guts.visible = lidGuts.visible = false; fitRoom(); shot.h = 0; { const g = want(); Object.assign(shot, g); } draw(); canvas.classList.add("on"); setTimeout(() => !dead && document.documentElement.classList.add("live"), 1200); // 画面出来以后撤掉垫底的封面图，万一哪帧没跟上，露出来的是暗底
  requestAnimationFrame(() => requestAnimationFrame(() => rest().then(() => { if (stage >= 2 && !lidGo && !acting) { pop(true); goal.pitch = 0.42; paint(); wake(); } })));
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dead = true; document.documentElement.classList.remove("live"); kit.lost(); });
  const hush = () => { clearTap(); stopTour(); drop0(); draw_(false); if (document.hidden) { quiet("inS", "outS"); if (cg.flameGo && mode === "lighter") { douse(); paint(); } } else wake(); }; document.addEventListener("visibilitychange", hush); addEventListener("pageshow", wake);
  // 改过外观的，架子上也摆他改的样子：转到正面截一张，再原样转回来，屏幕上看不出来
  function look() {
    if (plain() && cfg.film === th.LOOK.film) return null; const was = [{ ...view }, { ...shot }, lid.rotation.x, guts.visible, lidGuts.visible, root.position.y]; Object.assign(view, { yaw: 0, pitch: 0.02, zoom: 1 }); lid.rotation.x = 0; guts.visible = lidGuts.visible = false; Object.assign(shot, { h: H * 1.24, w: 7.2, x: 0, y: 0 }); draw(false);
    const p = [[-W / 2, H / 2], [W / 2, -H / 2]].map(([x, y]) => { const v = V(x, y, D / 2).applyMatrix4(root.matrixWorld).project(cam); return [((v.x + 1) / 2) * canvas.width, ((1 - v.y) / 2) * canvas.height]; }), c = document.createElement("canvas"); c.width = Math.round(p[1][0] - p[0][0]); c.height = Math.round(p[1][1] - p[0][1]); c.getContext("2d").drawImage(canvas, p[0][0], p[0][1], c.width, c.height, 0, 0, c.width, c.height);
    Object.assign(view, was[0]); Object.assign(shot, was[1]); lid.rotation.x = was[2]; guts.visible = was[3]; lidGuts.visible = was[4]; draw(); return c.toDataURL("image/webp", 0.92);
  }
  return { change, look, get theme() { return th.id; }, cfg, view, goal, cg, live, renderer, scene, set, cam, haze, runs, rest, draw, wake, setStage, next, fresh, get zip() { return zip; }, get mode() { return mode; }, get stage() { return stage; }, get acting() { return acting; }, get ready() { return ready; }, get held() { return held; }, bead, crack };
}
