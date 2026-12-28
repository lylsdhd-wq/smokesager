import { btn } from "./ui.js"; import { mount } from "./scene.js";
const $ = (s) => document.querySelector(s), top = $("#top"), KEY = "sager.pack", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lighterB = btn(null, "lighter", "icon"), setB = btn(null, "palette", "icon"); lighterB.setAttribute("aria-label", "打火机"); setB.setAttribute("aria-label", "外观"); lighterB.disabled = setB.disabled = true; top.append(lighterB, setB);
const kit = { calm, host: $("#stage"), bar: $("#bar"), top, count: $("#count"), lighterB, setB,
  load: () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, save: (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} },
  lost: () => { if (document.hidden) document.addEventListener("visibilitychange", () => location.reload(), { once: true }); else location.reload(); } }; // 切到后台太久，系统会把画面收走：回来时重开，进度从存档接着
if (/[?&]fps/.test(location.search)) { const f = document.createElement("div"); f.id = "fps"; document.body.append(f); const a = []; kit.beat = (t) => { a.push(t); while (t - a[0] > 1000) a.shift(); if (a.length > 2) f.textContent = Math.round(((a.length - 1) * 1000) / (t - a[0])) + " fps"; }; }
mount(kit).then((s) => (window.sager = s)).catch((e) => { console.error(e); const b = btn("没载入成功，点这里重试", null, "primary main", () => location.reload()); $("#bar").replaceChildren(b); });
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) addEventListener("load", () => {
  // 第一次打开时，最先载入的几个文件赶在 sw.js 上岗之前，它没经手。等它上岗后补存一遍，开过一次就能断网用
  const fill = async () => { const c = await caches.open("smokesager"), have = new Set((await c.keys()).map((r) => r.url)); for (const { name: u } of performance.getEntriesByType("resource")) if (u.startsWith(location.origin) && u.includes("?v=") && !have.has(u)) await c.add(u).catch(() => {}); };
  navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => setTimeout(() => fill().catch(() => {}), 2500)).catch(() => {});
});
