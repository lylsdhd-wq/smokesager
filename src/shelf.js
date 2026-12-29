// 选烟盒的货架：一款一盒，一层两盒，淡入淡出，没有别的动作（元梁定的）。手机里没有的当场下载，颜色从下往上填，中间是百分比。图是 tools/shop.py 渲染的
import { el, key } from "./ui.js"; import { THEMES } from "./themes.js"; import { asset, grab, missing, pull } from "./store.js"; import { sfx } from "./sound.js";
const pic = new Map(), src = (n) => { if (!pic.has(n)) pic.set(n, grab(asset(n)).then((b) => URL.createObjectURL(b))); return pic.get(n); }, wait = (ms) => new Promise((r) => setTimeout(r, ms));
const CELL = 12.6 / 17, BOX = { w: 0.3207, h: 0.6911, y: 0.2172 }, PAD = [5.8 / 5.5, 9.1 / 8.8]; // 一层的高宽比；一盒占一层多宽、多高、离上边多远；单独那张图四边留的空
export const preload = () => Promise.all(["shelf", "shade", ...Object.keys(THEMES).map((i) => "pack-" + i)].map(src)); // 开场后先备好，点开就能淡入
let shut = null; addEventListener("popstate", () => shut?.());
export async function openShelf(scene) {
  if (shut) return; let busy = true; shut = () => {}; await preload(); const ids = Object.keys(THEMES), o = el("div", "shelf"), wall = el("div", "wall"), wood = el("div", "wood"), x = key("small a", "back", "返回");
  const W = Math.min(innerWidth, 560), cell = Math.round(W * CELL), rows = Math.ceil(ids.length / 2), pad = Math.max(Math.round(cell * 0.32), Math.round((innerHeight - rows * cell) * 0.46)), slots = {}; // 盒子少的时候放在屏幕中间那一层
  o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "选烟盒"); wall.style.width = W + "px"; Object.assign(wood.style, { height: Math.max(innerHeight, pad * 2 + rows * cell) + "px", backgroundImage: `url(${await src("shelf")})`, backgroundSize: `${W}px ${cell}px`, backgroundPositionY: pad + "px" }); wall.append(wood);
  for (const [i, id] of ids.entries()) {
    const s = el("button", "slot"), sh = new Image(), p = el("div", "pack"), a = new Image(), b = new Image(), n = el("b"), own = id === scene.theme && scene.look(); s.type = "button"; s.setAttribute("aria-label", THEMES[id].label); sh.className = "shade"; sh.src = await src("shade"); a.src = b.src = own || (await src("pack-" + id)); for (const m of [sh, a, b]) { m.alt = ""; m.draggable = false; }
    const w = W * BOX.w, h = cell * BOX.h, k = own ? [1, 1] : PAD, cx = (i % 2 ? 0.2478 : 0.2522) * W, cy = (BOX.y + BOX.h / 2) * cell; Object.assign(s.style, { left: (i % 2) * 50 + "%", top: pad + (i >> 1) * cell + "px", height: cell + "px" }); Object.assign(p.style, { width: w * k[0] + "px", height: h * k[1] + "px", left: cx - (w * k[0]) / 2 + "px", top: cy - (h * k[1]) / 2 + "px" }); n.style.fontSize = w * 0.3 + "px";
    p.append(a, b, n); s.append(sh, p); s.onclick = () => take(id); wall.append(s); slots[id] = { s, p, n };
  }
  const fade = (to) => o.animate([{ opacity: 1 - to }, { opacity: to }], { duration: 320, easing: "ease-in-out", fill: "forwards" }).finished, esc = (e) => e.key === "Escape" && !busy && history.back(); addEventListener("keydown", esc); x.onclick = () => !busy && history.back();
  shut = async () => { if (busy) return void history.pushState({ shelf: 1 }, ""); busy = true; removeEventListener("keydown", esc); o.style.pointerEvents = "none"; await fade(0); o.remove(); shut = null; };
  o.append(wall, x); document.body.append(o); wall.scrollTop = pad + ((ids.indexOf(scene.theme) >> 1) + 0.5) * cell - innerHeight / 2; /* 打开就停在现在这盒的那一层 */ history.pushState({ shelf: 1 }, ""); await Promise.all([...o.querySelectorAll("img")].map((m) => m.decode().catch(() => {}))); await fade(1); busy = false; // 图都解码好了才开始淡入，不会一格一格蹦出来
  async function take(id) {
    if (busy) return; busy = true; const q = slots[id], need = await missing(id).catch(() => []); sfx.pick();
    try {
      if (need.length) {
        let v = 0, shown = 0, alive = true; const tick = () => { shown = v - shown < 0.004 ? v : shown + (v - shown) * 0.16; q.p.style.setProperty("--p", shown * 100 + "%"); q.n.textContent = Math.round(shown * 100) + "%"; if (alive) requestAnimationFrame(tick); }; tick(); q.s.classList.add("wait"); o.classList.add("pull");
        try { await pull(need, (t) => (v = t)); while (shown < 1) await wait(16); await wait(160); } finally { alive = false; } q.s.classList.remove("wait");
      }
      await scene.change(id); busy = false; sfx.put(); history.back();
    } catch (err) { console.error(err); q.s.classList.remove("wait"); q.p.animate([0, -7, 6, -4, 3, 0].map((d) => ({ translate: d + "px 0" })), 360); busy = false; } finally { o.classList.remove("pull"); }
  }
}
