// 胡桃木货架，一层两盒，横盒自己占一层。解码好的图复用到页面关闭，失败的下次再取。
import { el, key, modal } from "./ui.js";
import { THEMES } from "./themes.js";
import { asset, decoded, missing, pull } from "./store.js";
import { webpURL } from "./webp.js";
import { sfx } from "./sound.js";

// 只要应用能打开，原版木纹、阴影和每个烟盒就在本地。切换款式用的 3D 资源另算。
const pictures = __SHELF__, pic = new Map(), ids = Object.keys(THEMES);
async function show(im, u) {
  im.src = u;
  try { await im.decode(); }
  catch (e) { if (!im.complete || !im.naturalWidth) throw e; }
  return u;
}
function src(n) {
  if (!pic.has(n)) {
    const load = show(new Image(), pictures[n]).catch(() =>
      decoded(asset(n), (data) => show(new Image(), webpURL(data))));
    pic.set(n, load.catch((e) => { pic.delete(n); throw e; }));
  }
  return pic.get(n);
}
export const preload = () => Promise.all(["shelf", "shade", ...ids.map((i) => "pack-" + i)].map(src));

// 每款在第几层、左边还是右边。横盒另起一层，放在正中间。
const spot = {}; let rows = 0;
{ let side = 0;
  for (const id of ids) {
    const flat = !!THEMES[id].format?.flat;
    if (flat && side) { rows++; side = 0; }
    spot[id] = { row: rows, side, flat };
    if (flat || side) { rows++; side = 0; } else side = 1;
  }
  if (side) rows++; }
const CELL = 12.6 / 17, BOX = { w: 0.3207, h: 0.6911, y: 0.2172 }, PAD = [5.8 / 5.5, 9.1 / 8.8];
let shut = null;
addEventListener("popstate", () => shut?.());
export async function openShelf(scene, trigger) {
  if (shut) return;
  let busy = true, closing = false, shown = false, request, row = spot[scene.theme].row;
  const o = el("div", "shelf"), wall = el("div", "wall"), wood = el("div", "wood"), x = key("small a", "back", "返回");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slots = {};
  o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "选烟盒");
  wall.append(wood);
  let current;
  try { current = scene.look(); } catch { /* 截图失败时仍能用货架图 */ }
  for (const [i, id] of ids.entries()) {
    const s = el("button", "slot"), sh = new Image(), p = el("div", "pack"), a = new Image(), b = new Image(), n = el("b");
    const own = id === scene.theme && current;
    s.type = "button"; s.setAttribute("aria-label", THEMES[id].label);
    if (id === scene.theme) s.setAttribute("aria-current", "true");
    sh.className = "shade";
    for (const m of [sh, a, b]) { m.alt = ""; m.draggable = false; }
    s.classList.toggle("flat", spot[id].flat); s.style.left = spot[id].side * 50 + "%"; p.append(a, b, n); s.append(sh, p);
    s.onclick = () => take(id); wall.append(s); slots[id] = { s, sh, p, a, b, n, own };
  }
  let cell = 0, pad = 0, height = 0;
  const layout = () => {
    const W = Math.min(o.clientWidth, 560), H = o.clientHeight;
    if (!W || !H) return;
    if (cell && shown) row = Math.max(0, Math.min(rows - 1, Math.floor((wall.scrollTop + height / 2 - pad) / cell)));
    height = H; cell = Math.round(W * CELL);
    pad = Math.max(Math.round(cell * 0.32), Math.round((H - rows * cell) * 0.46));
    wall.style.width = W + "px";
    Object.assign(wood.style, { height: Math.max(H, pad * 2 + rows * cell) + "px", backgroundSize: W + "px " + cell + "px", backgroundPositionY: pad + "px" });
    for (const id of ids) {
      const { s, sh, p, n, own } = slots[id], { row: line, side, flat } = spot[id], f = THEMES[id].format, k = own ? [1, 1] : PAD;
      let w = W * BOX.w * k[0], h = cell * BOX.h * k[1], cx = (side ? 0.2478 : 0.2522) * W, cy = (BOX.y + BOX.h / 2) * cell;
      if (flat) { // 跟旁边的盒子按同一把尺子摆，底边对齐，影子跟着放宽、压低
        const cm = W * BOX.w / 5.5, base = (BOX.y + BOX.h) * cell, low = f.depth * cm / (cell * BOX.h);
        w = f.width * cm; h = f.depth * cm; cx = W / 2; cy = base - h / 2;
        const wide = w / (W * BOX.w) * W / 2;
        Object.assign(sh.style, { width: wide + "px", left: (W - wide) / 2 + "px", height: cell * low + "px", top: base * (1 - low) + "px" });
      }
      Object.assign(s.style, { top: pad + line * cell + "px", height: cell + "px" });
      Object.assign(p.style, { width: w + "px", height: h + "px", left: cx - w / 2 + "px", top: cy - h / 2 + "px" });
      n.style.fontSize = W * BOX.w * 0.3 + "px";
    }
    wall.scrollTop = pad + (row + 0.5) * cell - H / 2;
  };
  const observer = new ResizeObserver(layout);
  const availability = async () => {
    const offline = navigator.onLine === false;
    for (const id of ids) {
      const absent = offline && id !== scene.theme && (await missing(id)).length > 0;
      if (offline !== (navigator.onLine === false)) return;
      const { s } = slots[id];
      s.disabled = absent; s.classList.toggle("absent", absent);
      s.setAttribute("aria-label", THEMES[id].label + (absent ? "，离线不可用" : ""));
    }
  };
  const fade = (to) => o.animate([{ opacity: 1 - to }, { opacity: to }], { duration: calm ? 0 : 320, easing: "ease-in-out", fill: "forwards" }).finished.catch(() => {});
  const close = () => { if (!closing) { closing = true; history.back(); } };
  x.onclick = close;
  o.append(wall, x); document.body.append(o); layout(); observer.observe(o);
  history.pushState({ shelf: 1 }, "");
  const release = modal(o, x, trigger, close);
  shut = async () => {
    shut = () => {}; closing = busy = true; request?.abort();
    observer.disconnect(); removeEventListener("online", availability); removeEventListener("offline", availability);
    o.style.pointerEvents = "none"; o.inert = true;
    if (shown) await fade(0);
    o.remove(); shut = null; release();
  };
  addEventListener("online", availability); addEventListener("offline", availability); availability();
  // 整面摆好再淡入。自定义截图不可用时换回同款原图，绝不显示空槽或文字占位。
  try {
    const [shelf, shade, ...covers] = await preload();
    if (closing) return;
    wood.style.backgroundImage = "url(" + shelf + ")";
    await Promise.all(ids.map(async (id, i) => {
      const slot = slots[id], { sh, a, b, own } = slot;
      const fill = (u) => Promise.all([show(a, u), show(b, u)]);
      const layers = own ? fill(own).catch(() => { slot.own = false; return fill(covers[i]); }) : fill(covers[i]);
      await Promise.all([show(sh, shade), layers]);
    }));
  } catch (err) {
    if (!closing) { console.warn("货架原图未能准备好", err); close(); }
    return;
  }
  if (closing) return;
  layout(); shown = true; await fade(1); busy = false;
  async function take(id) {
    if (busy || closing) return;
    busy = true; request = new AbortController();
    const { signal } = request, { s, p, n } = slots[id];
    const progress = (v) => { p.style.setProperty("--p", (v * 100) + "%"); n.textContent = Math.floor(v * 100) + "%"; };
    try {
      sfx.pick();
      const need = id === scene.theme ? [] : await missing(id);
      if (signal.aborted) return;
      if (need.length) {
        progress(0); s.classList.add("wait"); o.classList.add("pull");
        await pull(need, progress, signal);
      }
      if (signal.aborted) return;
      await scene.change(id, signal);
      if (!closing) { sfx.put(); close(); }
    } catch (err) {
      if (signal.aborted) return;
      console.warn("换款未完成", err);
      if (!calm) p.animate([0, -7, 6, -4, 3, 0].map((d) => ({ translate: d + "px 0" })), 360);
      else p.animate([{ opacity: 0.45 }, { opacity: 1 }], 230);
      availability();
    } finally {
      request = null; busy = false;
      s.classList.remove("wait"); o.classList.remove("pull");
    }
  }
}
