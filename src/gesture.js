export const DOUBLE_MS = 280;
export const stamp = e => e.timeStamp ?? performance.now();

export function isSecondTap(pending, e) {
  if (!pending || pending.type !== e.pointerType) return false;
  const dt = stamp(e) - pending.t;
  return dt >= 0 && dt <= DOUBLE_MS && Math.hypot(e.clientX - pending.x, e.clientY - pending.y) <= 32;
}

export function startPress(e, mode, offset) {
  const { pointerId: id, clientX: x, clientY: y } = e;
  // 还没决定是拖、吸还是捏，先记住烟的位置，手印上也能起拖。
  return { id, x, y, lx: x, ly: y, t: stamp(e), mode, kind: "tap", o: mode === "smoke" ? offset.clone() : null };
}

export function dragStep(d, e) {
  const from = d.kind;
  if (from === "draw" || from === "popped") return;
  const x = e.clientX - d.x, y = e.clientY - d.y;
  // 只看离起点最远走了多远。未过阈值不带动画面，过了之后不再退回轻点。
  if (from !== "drag" && Math.hypot(x, y) < (d.mode === "smoke" ? 10 : 8)) return;
  const dx = e.clientX - d.lx, dy = e.clientY - d.ly, t = stamp(e), g = Math.max(8, t - (d.pt ?? d.t));
  d.kind = "drag"; d.lx = e.clientX; d.ly = e.clientY; d.pt = t;
  return { x, y, dx, dy, g, from };
}
