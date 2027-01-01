// 单位是厘米和秒。每次弹灰或捻碎时，粒子的 bed 都要重置为 null。
const gravity = 26;
// 给碎灰一条穿过实际杯口的抛物线。采用下行过口时的时间，灰长时也不会擦过外壁。
export function intoWine(b, tray, dx, dz) {
  const center = tray.position, { rim } = tray.userData;
  const h = b.position.y - b.scale.x * .5 - center.y - rim, vy = 1.1;
  const t = (vy + Math.sqrt(vy * vy + 2 * gravity * Math.max(0, h))) / gravity;
  b.v.set((center.x + dx - b.position.x) / t, vy, (center.z + dz - b.position.z) / t);
}
export function stepAsh(b, tray, seconds) {
  const p = b.position, v = b.v, center = tray.position, { plate, floor, reach, wine, rim } = tray.userData;
  const r = b.scale.x * 0.5, base = center.y + r;
  const y = p.y - base, next = y + (v.y - gravity * seconds * 0.5) * seconds;
  // 解出下降时穿越承接面的时刻。低帧率下不能拿帧末的位置判断是否穿孔。
  const crossing = (h) => (v.y + Math.sqrt(Math.max(0, v.y * v.y + 2 * gravity * (y - h)))) / gravity;
  const top = wine ? rim : plate?.height ?? floor;
  if (b.bed == null && next <= top && v.y < gravity * seconds) {
    const t = crossing(top), x = p.x + v.x * t - center.x, z = p.z + v.z * t - center.z;
    // 一经穿孔就只与桶壁、桶底相撞。落在缸外的灰则掉到桌面。
    if (Math.hypot(x, z) > reach || y + Math.max(v.y, 0) ** 2 / (2 * gravity) < top) b.bed = 0;
    else if (wine) b.bed = Math.hypot(x, z) + r <= wine.mouth ? wine.level : 0;
    else b.bed = plate?.open(x, z) ? plate.bottom : top;
  }
  const landed = b.bed != null && next <= b.bed && v.y < gravity * seconds;
  const t = landed ? Math.min(seconds, Math.max(0, crossing(b.bed))) : seconds;
  p.x += v.x * t; p.z += v.z * t; p.y = base + (landed ? b.bed : next);
  b.rotation.x += t * 5; b.rotation.z += t * 3;
  if ((plate && b.bed === plate.bottom) || (wine && b.bed === wine.level)) {
    const x = p.x - center.x, z = p.z - center.z, distance = Math.hypot(x, z);
    // 酒面已经落在杯肚收拢处。落稳时以酒面的可用半径为界，避免灰的边缘贴进弯月面。
    const room = (wine ? Math.min(wine.width, wine.radius(p.y - center.y)) : plate.radius(p.y - center.y)) - r;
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
