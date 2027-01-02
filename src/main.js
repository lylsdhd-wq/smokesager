import { fpsCounter } from "./timing.js";
import { el, key } from "./ui.js"; import { mount } from "./scene.js"; import { missing, pull, settle } from "./store.js"; import { opening } from "./themes.js"; import { openShelf, preload } from "./shelf.js";
// Safari 可能忽略 viewport 的缩放限制。单指仍能滚动面板、拖滑块。
const prevent = (e) => { if (e.cancelable) e.preventDefault(); };
for (const name of ["gesturestart", "gesturechange", "gestureend", "selectstart", "contextmenu"])
  document.addEventListener(name, prevent, { passive: false });
for (const name of ["touchstart", "touchmove"])
  document.addEventListener(name, (e) => {
    if (e.touches.length > 1 || e.target.closest?.("#stage")) prevent(e);
  }, { passive: false, capture: true });
document.addEventListener("wheel", (e) => { if (e.ctrlKey) prevent(e); }, { passive: false });

const $ = (s) => document.querySelector(s), top = $("#top"), bar = $("#bar"), KEY = "sager.pack", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// 上面三个不常点，只有图标；下面两个常点，左边是退，右边是往下走
const small = (n, label, cls) => { const b = key("small " + cls, n, label); b.disabled = true; top.append(b); return b; }, packB = small("shelf", "选烟盒", "a"), lighterB = small("lighter", "打火机", "b"), setB = small("look", "外观", "c"), big = (cls) => { const b = key("big off " + cls); b.setAttribute("aria-hidden", "true"); b.disabled = true; bar.append(b); return b; }, backB = big("l"), goB = big("r");
packB.onclick = () => window.sager && openShelf(window.sager, packB);
const kit = { calm, host: $("#stage"), bar, top, backB, goB, lighterB, setB, packB,
  load: () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, save: (v) => { document.documentElement.dataset.theme = v.theme; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} },
  lost: () => { if (document.hidden) document.addEventListener("visibilitychange", () => location.reload(), { once: true }); else location.reload(); } }; // 切到后台太久，系统会把画面收走：回来时重开，进度从存档接着
if (/[?&]fps/.test(location.search)) {
  const f = document.createElement("div"), count = fpsCounter(); let was;
  f.id = "fps"; document.body.append(f);
  kit.beat = (t) => { const fps = count(t); if (fps && fps !== was) f.textContent = (was = fps) + " fps"; }; // 数字变了才改字，不然每帧都重排一次
}
navigator.serviceWorker?.register("sw.js").catch(() => {});
// 先下本款。读条尾段按真实准备步骤推进，预存网页和其余离线资源不占用操作时间。
function progress() {
  let pct = -1;
  const load = el("div");
  load.id = "load"; load.setAttribute("role", "progressbar"); load.setAttribute("aria-label", "下载");
  $("#ui").append(load); document.body.classList.add("loading");
  const at = (n) => {
    if (n <= pct) return;
    pct = n;
    const label = n >= 86 && n < 100 ? "准备画面" : "下载";
    load.style.setProperty("--p", n + "%"); load.textContent = (n >= 86 && n < 100 ? label + " " : "") + n + "%";
    load.setAttribute("aria-label", label); load.setAttribute("aria-valuenow", n);
  };
  at(0); kit.step = at;
  return async () => {
    at(100); await new Promise((r) => setTimeout(r, 220));
    document.body.classList.remove("loading"); load.classList.add("done"); setTimeout(() => load.remove(), 500);
  };
}
function lock(value) { top.inert = bar.inert = kit.host.inert = value; }
async function start() {
  lock(true);
  const id = opening(kit.load()), need = await missing(id), finish = need.length && progress();
  if (finish) await pull(need, (v) => kit.step(Math.floor(v * 86)));
  settle().catch(() => {});
  const s = await mount(kit);
  preload().catch(() => {});
  await s.rest();
  if (finish) await finish();
  window.sager = s; lock(false);
  // 原来的通用下载还覆盖了女王。现在等第一屏可以操作，再在后台补齐。
  if (id !== "queen" && navigator.onLine !== false) missing("queen").then((names) => pull(names)).catch(() => {});
}
start().catch((e) => {
  console.error(e); $("#load")?.remove(); document.body.classList.remove("loading");
  top.hidden = true; bar.inert = false;
  bar.replaceChildren(key("big r", "swap", "重试", () => location.reload()));
});
