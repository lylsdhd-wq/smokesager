// 界面零件：按键只有图标，整套原样用 Tabler Icons 的线条图标（MIT），只统一粗细，不自己画、不混别家的
export const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
// 图标库是按方格画的，图案在格子里不居中、大小也不齐。前三个数是图案自己的中心和取景框边长，照这个裁，放进圆里才正、才一样大
const P = {
  shelf: [11.98, 11.98, 24.0, '<path d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1zM4 15a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10 0a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/>'], // layout-grid
  lighter: [11.95, 12.0, 24.49, '<path d="M12 10.941c2.333-3.308.167-7.823-1-8.941c0 3.395-2.235 5.299-3.667 6.706C5.903 10.114 5 12 5 14.294C5 17.998 8.134 21 12 21s7-3.002 7-6.706c0-1.712-1.232-4.403-2.333-5.588c-2.084 3.353-3.257 3.353-4.667 2.235"/>'], // flame
  look: [11.85, 12.1, 25.81, '<path d="M3 21v-4a4 4 0 1 1 4 4z"/><path d="M21 3A16 16 0 0 0 8.2 13.2M21 3a16 16 0 0 1-10.2 12.8"/><path d="M10.6 9a9 9 0 0 1 4.4 4.4"/>'], // brush
  back: [11.5, 12, 20.51, '<path d="M5 12h14M5 12l6 6m-6-6l6-6"/>'], // arrow-left
  ash: [12.2, 12.55, 24.49, '<path d="M8 13V4.5a1.5 1.5 0 0 1 3 0V12m0-.5v-2a1.5 1.5 0 1 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-2h.208a6 6 0 0 1-5.012-2.7L7 19q-.468-.718-3.286-5.728a1.5 1.5 0 0 1 .536-2.022a1.87 1.87 0 0 1 2.28.28L8 13"/>'], // hand-finger
  off: [12, 12, 21.82, '<path d="M18 6L6 18M6 6l12 12"/>'], // x
  swap: [12.2, 11.8, 24.0, '<path d="M19.933 13.041a8 8 0 1 1-9.925-8.788c3.899-1 7.935 1.007 9.425 4.747"/><path d="M20 4v5h-5"/>'], // reload
  lean: [12, 12, 24, '<path d="M10 12h10M10 12l4 4m-4-4l4-4M4 4v16"/>'], // arrow-bar-to-left
  sound: [10.4, 12, 22.86, '<path d="M15 8a5 5 0 0 1 0 8m-9-1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5z"/>'], // volume-2
  mute: [10.4, 12, 22.86, '<path d="M6 15H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2l3.5-4.5A.8.8 0 0 1 11 5v14a.8.8 0 0 1-1.5.5zm10-5l4 4m0-4l-4 4"/>'], // volume-3
};
const svg = (n) => { const [x, y, s, d] = P[n], t = document.createElement("template"); t.innerHTML = `<svg class="ic ic-${n}" viewBox="${x - s / 2} ${y - s / 2} ${s} ${s}" overflow="visible" fill="none" stroke="currentColor" stroke-width="${s * 0.068}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`; return t.content.firstChild; };
// 换图标：旧的缩掉，新的冒出来，键本身不动
export function face(b, n, label) { b.setAttribute("aria-label", label); if (b.face === n) return; const old = b.querySelector(".ic:not(.out)"), s = svg(n); if (old) { old.classList.add("out"); setTimeout(() => old.remove(), 220); if (b.face) s.classList.add("in"); } b.face = n; b.append(s); }
export function key(cls, n, label, on) { const b = el("button", "key " + cls); b.type = "button"; if (n) face(b, n, label); if (on) b.addEventListener("click", on); return b; }
// 按下回弹：iPhone 上 :active 不可靠，按下时加 .is-pressed，放开后留 120 毫秒
document.addEventListener("pointerdown", (e) => { const b = e.target.closest?.("button"); if (!b || b.disabled) return; b.classList.add("is-pressed"); navigator.vibrate?.(6); const t0 = performance.now(), up = () => { setTimeout(() => b.classList.remove("is-pressed"), Math.max(0, 120 - (performance.now() - t0))); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); }; addEventListener("pointerup", up); addEventListener("pointercancel", up); });
// 外观面板里的一行：左边名字，右边选项。选项是字（亮的是选中的）或者色点
export const row = (label, ...k) => { const r = el("div", "row"); r.setAttribute("role", "group"); r.setAttribute("aria-label", label); r.append(el("span", "name", label), ...k); return r; };
const choose = (cls, make) => (list, get, set) => { const s = el("div", cls), paint = () => list.forEach(([v], i) => { const on = v === get(); s.children[i].classList.toggle("on", on); s.children[i].setAttribute("aria-pressed", String(on)); }); for (const [v, n, c] of list) { const b = make(n, c || v); b.type = "button"; b.onclick = () => (set(v), paint()); s.append(b); } s.paint = paint; paint(); return s; };
export const words = choose("words", (n) => el("button", null, n));
export const dots = choose("dots", (n, c) => { const b = el("button"); b.setAttribute("aria-label", n); b.style.setProperty("--c", c); return b; });
export const slider = (label, max, value, set) => { const r = Object.assign(el("input", "range no-drag"), { type: "range", min: 0, max, step: max / 100, value }), fill = () => r.style.setProperty("--v", (r.value / max) * 100 + "%"); r.setAttribute("aria-label", label); r.put = (v) => { r.value = v; fill(); }; r.oninput = () => { fill(); set(+r.value); }; fill(); return r; };
// 弹层共用。Safari 触摸按键时不会自动聚焦，关闭后显式还给打开它的键。
export function modal(node, first, trigger, close) {
  const app = document.getElementById("app");
  app.inert = true;
  first.focus({ preventScroll: true });
  app.setAttribute("aria-hidden", "true");
  const keys = (e) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const items = [...node.querySelectorAll("button:enabled,input:enabled")];
    const a = items[0], b = items.at(-1);
    if (!a) return;
    if (document.activeElement === (e.shiftKey ? a : b) || !node.contains(document.activeElement)) {
      e.preventDefault(); (e.shiftKey ? b : a).focus();
    }
  };
  addEventListener("keydown", keys);
  return () => {
    removeEventListener("keydown", keys);
    app.removeAttribute("aria-hidden"); app.inert = false;
    trigger?.focus({ preventScroll: true });
    node.inert = true; node.setAttribute("aria-hidden", "true");
  };
}

// 半屏面板：往下拖、点外面、按返回都能收。
let open = null;
export function sheet(build, onClose, trigger) {
  if (open) return;
  const o = el("div", "sheet-wrap"), p = el("div", "sheet"), head = el("div", "sheet-head"), grab = el("button", "grab"), body = el("div", "sheet-body");
  p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-label", "外观");
  let closing = false;
  const shut = () => { if (!closing) { closing = true; history.back(); } };
  grab.type = "button"; grab.setAttribute("aria-label", "收起"); grab.onclick = shut;
  head.append(grab); p.append(head, body); o.append(p); build(body, p); document.body.append(o);
  history.pushState({ sheet: 1 }, "");
  const release = modal(p, grab, trigger, shut);
  const edge = () => body.classList.toggle("more", body.scrollHeight > body.clientHeight + body.scrollTop + 1);
  const observer = new ResizeObserver(edge);
  observer.observe(body); body.addEventListener("scroll", edge, { passive: true });
  document.body.classList.add("sheeted");
  open = () => {
    open = null; closing = true; observer.disconnect(); release();
    document.body.classList.remove("sheeted"); o.classList.remove("on"); o.style.pointerEvents = "none";
    onClose?.(); setTimeout(() => o.remove(), 440);
  };
  o.addEventListener("click", (e) => { if (e.target === o) shut(); });
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!closing) o.classList.add("on"); }));
  let y0 = 0, t0 = 0, dy = 0, drag = false, no = false;
  const reset = () => { drag = false; p.style.transition = p.style.transform = ""; };
  p.addEventListener("touchstart", (e) => {
    reset(); no = e.touches.length > 1 || !!e.target.closest(".no-drag") || (!head.contains(e.target) && body.scrollTop > 0);
    y0 = e.touches[0].clientY; t0 = performance.now(); dy = 0;
  }, { passive: true });
  p.addEventListener("touchmove", (e) => {
    if (no || e.touches.length !== 1) return;
    dy = e.touches[0].clientY - y0;
    if (!drag && dy > 6) { drag = true; p.style.transition = "none"; }
    if (drag) { if (e.cancelable) e.preventDefault(); p.style.transform = 'translate3d(0,' + Math.max(0, dy) + 'px,0)'; }
  }, { passive: false });
  p.addEventListener("touchcancel", reset);
  p.addEventListener("touchend", () => {
    if (!drag) return;
    reset();
    if (dy > 90 || dy / (performance.now() - t0) > 0.6) shut();
  });
}
addEventListener("popstate", () => open?.());
