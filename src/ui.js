// 界面零件：照 waifu tcg 那套（扁平、玻璃面板、分段、药丸按钮），只留这里用得到的。
export const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
const P = {
  lighter: '<path d="M5 11.5h11V20a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 20z"/><path d="M7.5 11.5v-3h6v3"/><path d="M10.5 2c2 1.9 1.6 4-.2 4S8.7 4 10.5 2z"/><path d="m16 11.5 4-4.5"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h1.99c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
};
export function icon(n) { const t = document.createElement("template"); t.innerHTML = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`; return t.content.firstChild; }
export function btn(label, ic, cls, on) { const b = el("button", "btn" + (cls ? " " + cls : "")); b.type = "button"; if (ic) b.append(icon(ic)); if (label) b.append(el("span", null, label)); if (on) b.addEventListener("click", on); return b; }
// 按下回弹：iPhone 上 :active 不可靠，按下时加 .is-pressed，放开后留 120 毫秒
document.addEventListener("pointerdown", (e) => { const b = e.target.closest?.("button"); if (!b || b.disabled) return; b.classList.add("is-pressed"); navigator.vibrate?.(6); const t0 = performance.now(), up = () => { setTimeout(() => b.classList.remove("is-pressed"), Math.max(0, 120 - (performance.now() - t0))); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); }; addEventListener("pointerup", up); addEventListener("pointercancel", up); });
let lastToast = null;
export function toast(msg) { lastToast?.remove(); const t = (lastToast = el("div", "toast", msg)); t.setAttribute("role", "status"); document.body.append(t); requestAnimationFrame(() => t.classList.add("on")); setTimeout(() => { t.classList.remove("on"); setTimeout(() => t.remove(), 350); }, 2400); }
export const sGroup = (title, items) => { const s = el("div", "set-sec"), b = el("div", "set-group"); if (title) s.append(el("h3", "set-h", title)); b.append(...items.filter(Boolean)); s.append(b); return s; };
export const sPad = (...k) => { const d = el("div", "set-pad"); d.append(...k.filter(Boolean)); return d; };
const NATIVE = "switch" in HTMLInputElement.prototype;
export const sSwitch = (label, get, set) => { const r = el("label", "set-row"), sw = Object.assign(el("input", "set-sw" + (NATIVE ? "" : " fb")), { type: "checkbox", checked: !!get() }); sw.setAttribute("switch", ""); sw.onchange = () => set(sw.checked); r.append(el("span", "set-k", label), sw); return r; };
export const sSeg = (opts, get, set) => { const s = el("div", "seg"); s.style.setProperty("--n", opts.length); const paint = () => [...s.children].forEach((b, i) => { const on = b.dataset.v === String(get()); b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); if (on) s.style.setProperty("--i", i); }); for (const [v, n] of opts) { const b = btn(n, null, "", () => (set(v), paint())); b.dataset.v = String(v); s.append(b); } paint(); return s; };
// 半屏面板：往下拖、点外面、按返回都能收
let open = null;
export function sheet(build, onClose) {
  if (open) return; const o = el("div", "sheet-wrap"), p = el("div", "sheet"), head = el("div", "sheet-head"), grab = el("button", "grab"), body = el("div", "sheet-body"); p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); grab.type = "button"; grab.setAttribute("aria-label", "收起"); const shut = () => history.back(); grab.onclick = shut; head.append(grab, btn("完成", null, "sm done", shut)); p.append(head, body); o.append(p); build(body, p); document.body.append(o); history.pushState({ sheet: 1 }, "");
  open = () => { open = null; o.classList.remove("on"); o.style.pointerEvents = "none"; onClose?.(); setTimeout(() => o.remove(), 440); }; o.addEventListener("click", (e) => e.target === o && shut()); p.addEventListener("keydown", (e) => e.key === "Escape" && shut()); requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
  let y0 = 0, t0 = 0, dy = 0, drag = false, no = false; p.addEventListener("touchstart", (e) => { no = e.touches.length > 1 || !!e.target.closest(".no-drag") || (!head.contains(e.target) && body.scrollTop > 0); y0 = e.touches[0].clientY; t0 = performance.now(); dy = 0; drag = false; }, { passive: true });
  p.addEventListener("touchmove", (e) => { if (no) return; dy = e.touches[0].clientY - y0; if (!drag && dy > 6) { drag = true; p.style.transition = "none"; } if (drag) { if (e.cancelable) e.preventDefault(); p.style.transform = `translate3d(0, ${Math.max(0, dy)}px, 0)`; } }, { passive: false }); p.addEventListener("touchend", () => { if (!drag) return; p.style.transition = p.style.transform = ""; if (dy > 90 || dy / (performance.now() - t0) > 0.6) shut(); });
}
addEventListener("popstate", () => open?.());
