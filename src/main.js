import { key } from "./ui.js"; import { mount } from "./scene.js"; import { missing, pull, settle } from "./store.js"; import { THEMES } from "./themes.js"; import { openShelf, preload } from "./shelf.js";
const $ = (s) => document.querySelector(s), top = $("#top"), bar = $("#bar"), KEY = "sager.pack", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// 上面三个不常点，只有图标；下面两个常点，左边是退，右边是往下走
const small = (n, label, cls) => { const b = key("small " + cls, n, label); b.disabled = true; top.append(b); return b; }, packB = small("shelf", "选烟盒", "a"), lighterB = small("lighter", "打火机", "b"), setB = small("look", "外观", "c"), big = (cls) => { const b = key("big off " + cls); b.disabled = true; bar.append(b); return b; }, backB = big("l"), goB = big("r");
packB.onclick = () => window.sager && openShelf(window.sager);
const kit = { calm, host: $("#stage"), bar, top, backB, goB, lighterB, setB, packB,
  load: () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, save: (v) => { document.documentElement.dataset.theme = v.theme; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} },
  lost: () => { if (document.hidden) document.addEventListener("visibilitychange", () => location.reload(), { once: true }); else location.reload(); } }; // 切到后台太久，系统会把画面收走：回来时重开，进度从存档接着
if (/[?&]fps/.test(location.search)) { const f = document.createElement("div"); f.id = "fps"; document.body.append(f); const a = []; kit.beat = (t) => { a.push(t); while (t - a[0] > 1000) a.shift(); if (a.length > 2) f.textContent = Math.round(((a.length - 1) * 1000) / (t - a[0])) + " fps"; }; }
navigator.serviceWorker?.register("sw.js").catch(() => {});
// 东西齐的直接进。缺的（第一次打开、出了新版）先走读条：读条是右下角那个键外面的一圈，走满就变成键。进去之前画面全部准备好，第一次开盖和点烟都不卡
async function start() {
  const id = kit.load()?.theme, need = await missing(THEMES[id] ? id : "queen"); if (!need.length) { window.sager = await mount(kit); setTimeout(() => preload().catch(() => {}), 1500); return settle().catch(() => {}); }
  const load = key("big r", "cig", "下载"), at = (v) => { p = Math.max(p, v); load.style.setProperty("--p", 100 - p * 100); load.setAttribute("aria-valuenow", Math.floor(p * 100)); }; let p = 0;
  load.id = "load"; load.disabled = true; load.setAttribute("role", "progressbar"); load.insertAdjacentHTML("beforeend", '<svg class="ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" pathLength="100"/></svg>'); at(0); $("#ui").append(load); document.body.classList.add("loading");
  await pull(need, (v) => at(v * 0.94)); const s = await mount(kit); at(0.97); // 先专心下，再准备画面：同时来会抢线程，读条就一跳一跳的
  await Promise.all([s.rest().then(() => { at(0.99); window.sager = s; }), Promise.race([Promise.all([settle(), navigator.serviceWorker?.ready]).catch(() => {}), new Promise((r) => setTimeout(r, 4000))])]);
  at(1); await new Promise((r) => setTimeout(r, 260)); document.body.classList.remove("loading"); load.classList.add("done"); setTimeout(() => load.remove(), 500);
}
start().catch((e) => { console.error(e); $("#load")?.remove(); document.body.classList.remove("loading"); bar.replaceChildren(key("big r", "swap", "重试", () => location.reload())); });
