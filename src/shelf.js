// 选烟盒的货架：一层一款，点哪盒就从架子上抽出来哪盒。手机里没有的当场下载，颜色从下往上填满就是下好了。图是 tools/shop.py 渲染的
import { el, btn } from "./ui.js"; import { THEMES } from "./themes.js"; import { asset, grab, missing, pull } from "./store.js"; import { sfx } from "./sound.js";
const pic = new Map(), src = (n) => { if (!pic.has(n)) pic.set(n, grab(asset(n)).then((b) => URL.createObjectURL(b))); return pic.get(n); }, wait = (ms) => new Promise((r) => setTimeout(r, ms)), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const CELL = 12.4 / 31, STEP = 0.2, BOX = { w: 0.1758, y: 0.205, h: 0.702 }, PAD = [5.8 / 5.5, 9.1 / 8.8]; // 一层的高宽比；一排五盒的间距；每盒在图里占的位置；单独那张图四边留的空
let shut = null; addEventListener("popstate", () => shut?.());
export async function openShelf(scene) {
  if (shut) return; const ids = Object.keys(THEMES), o = el("div", "shelf"), wall = el("div", "wall"), x = btn(null, "close", "icon"); x.setAttribute("aria-label", "关上"); o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "选烟盒");
  let busy = false; const [blank] = await Promise.all(["row-empty", ...ids.flatMap((i) => ["row-" + i, "pick-" + i])].map(src)); wall.style.backgroundImage = `url(${blank})`;
  for (const id of ids) { const r = el("button", "row"), im = new Image(); r.type = "button"; r.setAttribute("aria-label", THEMES[id].label); im.src = await src("row-" + id); im.alt = ""; im.draggable = false; r.append(im); r.onclick = (e) => take(id, r, e); wall.append(r); }
  const close = () => { shut = null; o.classList.remove("on"); o.style.pointerEvents = "none"; removeEventListener("keydown", esc); setTimeout(() => o.remove(), 420); }, esc = (e) => e.key === "Escape" && !busy && history.back(); x.onclick = () => !busy && history.back(); addEventListener("keydown", esc);
  shut = () => { if (busy) { history.pushState({ shelf: 1 }, ""); return; } close(); }; o.append(wall, x); document.body.append(o); history.pushState({ shelf: 1 }, ""); requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
  async function take(id, row, e) {
    if (busy) return; busy = true; const r = row.getBoundingClientRect(), i = e.detail ? Math.max(0, Math.min(4, Math.floor((e.clientX - r.left) / r.width / STEP))) : 2, w = r.width * BOX.w * PAD[0], h = r.height * BOX.h * PAD[1], cx = r.left + r.width * (0.1 + i * STEP), cy = r.top + r.height * (BOX.y + BOX.h / 2);
    const p = el("div", "taken"), a = new Image(), b = new Image(); a.src = b.src = await src("pick-" + id); a.alt = b.alt = ""; p.append(a, b); Object.assign(p.style, { width: w + "px", height: h + "px", left: cx - w / 2 + "px", top: cy - h / 2 + "px" }); o.append(p); const need = await missing(id).catch(() => []); if (need.length) p.classList.add("wait");
    const big = Math.min((innerHeight * 0.5) / h, (innerWidth * 0.62) / w), fly = (x, y, k, ms, ease = "cubic-bezier(.3,.7,.1,1)") => p.animate([{ transform: getComputedStyle(p).transform }, { transform: `translate(${x - cx}px, ${y - cy}px) scale(${k})` }], { duration: still ? 1 : ms, easing: ease, fill: "forwards" }).finished; // 先往外抽一点，再拿到眼前
    sfx.slide(); o.classList.add("busy"); await fly(cx, cy - h * 0.06, 1.12, 160, "ease-out"); const up = fly(innerWidth / 2, innerHeight / 2, big, 520);
    try { if (need.length) await pull(need, (v) => p.style.setProperty("--p", v * 100 + "%")); await up; p.classList.remove("wait"); await scene.change(id); } catch (err) { console.error(err); await up; p.animate([0, -9, 8, -6, 4, 0].map((d) => ({ translate: d + "px 0" })), 380); await wait(420); o.classList.remove("busy"); await fly(cx, cy, 1, 420); p.remove(); busy = false; return; }
    const s = scene.spot(); await fly(s.x + s.w / 2, s.y + s.h / 2, s.w / (w / PAD[0]), 420, "cubic-bezier(.5,0,.2,1)"); sfx.put(); busy = false; history.back(); await wait(still ? 0 : 200); scene.settle();
  }
}
