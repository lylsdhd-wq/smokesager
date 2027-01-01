// 单位是厘米和秒。每次弹灰或捻碎时，粒子的 bed 都要重置为 null。
const gravity = 26;
export function stepAsh(b, tray, seconds) {
  const p = b.position, v = b.v, center = tray.position, { plate, floor, reach } = tray.userData;
  const r = b.scale.x * 0.5, base = center.y + r;
  const y = p.y - base, next = y + (v.y - gravity * seconds * 0.5) * seconds;
  // 解出下降时穿越承接面的时刻。低帧率下不能拿帧末的位置判断是否穿孔。
  const crossing = (h) => (v.y + Math.sqrt(Math.max(0, v.y * v.y + 2 * gravity * (y - h)))) / gravity;
  const top = plate?.height ?? floor;
  if (b.bed == null && next <= top && v.y < gravity * seconds) {
    const t = crossing(top), x = p.x + v.x * t - center.x, z = p.z + v.z * t - center.z;
    // 一经穿孔就只与桶壁、桶底相撞。落在缸外的灰则掉到桌面。
    if (Math.hypot(x, z) > reach || y + Math.max(v.y, 0) ** 2 / (2 * gravity) < top) b.bed = 0;
    else b.bed = plate?.open(x, z) ? plate.bottom : top;
  }
  const landed = b.bed != null && next <= b.bed && v.y < gravity * seconds;
  const t = landed ? Math.min(seconds, Math.max(0, crossing(b.bed))) : seconds;
  p.x += v.x * t; p.z += v.z * t; p.y = base + (landed ? b.bed : next);
  b.rotation.x += t * 5; b.rotation.z += t * 3;
  if (plate && b.bed === plate.bottom) {
    const x = p.x - center.x, z = p.z - center.z, distance = Math.hypot(x, z);
    const room = plate.radius(p.y - center.y) - r;
    if (distance > room) {
      const nx = x / distance, nz = z / distance, out = Math.max(0, v.x * nx + v.z * nz);
      p.x = center.x + nx * room; p.z = center.z + nz * room;
      v.x -= out * nx; v.z -= out * nz;
    }
  }
  if (landed) { b.down = true; v.set(0, 0, 0); }
  else v.y -= gravity * seconds;
  return landed;
}

// 掉进酒里：碰到酒面浮一小会儿，慢慢化开。碰到的那一下返回 true
export function soakAsh(b, tray, seconds) {
  const p = b.position, v = b.v, level = tray.position.y + tray.userData.wine.level;
  if (b.wet) { b.wet += seconds; b.scale.multiplyScalar(Math.exp(-1.7 * seconds)); if (b.wet > 1.5) b.down = true, b.visible = false; return false; }
  p.addScaledVector(v, seconds); p.y -= gravity * seconds * seconds * 0.5; v.y -= gravity * seconds;
  b.rotation.x += seconds * 5; b.rotation.z += seconds * 3;
  if (p.y > level) return false;
  p.y = level + b.scale.x * 0.15; b.wet = 1e-6; return true;
}
