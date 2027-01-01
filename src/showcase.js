// 展示从最近的一面开始。背面起步就先读背面，再越过侧面看正面。
const PI = Math.PI;
export function planTour({ yaw, pitch, zoom }, open, calm) {
  const start = [0, yaw, pitch, zoom], rest = open ? 0.42 : 0.13;
  if (calm) {
    const home = Math.round((yaw + 0.42) / (2 * PI)) * 2 * PI - 0.42;
    return [start, [600, home, rest, 1]];
  }

  // 各列是毫秒、偏航、俯仰、倍率。开盖时把盖子和盒身一起装进画面。
  const halfTurns = Math.round(yaw / PI), face = halfTurns * PI, dir = yaw > face ? -1 : 1;
  const first = face + dir * Math.max(-0.16, 0.06 - Math.abs(yaw - face) * 0.55);
  const high = open ? 0.73 : 0.48;
  if (halfTurns % 2) {
    const front = face + dir * PI;
    return [
      start,
      [1100, first, 0.08, open ? 0.94 : 1.03],
      [2150, face + dir * 0.24, 0.16, open ? 0.90 : 1.05],
      [4200, front - dir * 0.23, 0.07, open ? 0.95 : 1.08],
      [5150, front + dir * 0.18, 0.16, open ? 0.94 : 1.12],
      [6300, front + (dir > 0 ? 0.48 : -0.72), high, open ? 0.86 : 1],
      [7400, front - 0.42, rest, 1],
    ];
  }
  const rear = face + dir * PI, end = face + dir * 2 * PI - 0.42;
  return [
    start,
    [1100, first, 0.08, open ? 1 : 1.07],
    [2050, face + dir * 0.24, 0.16, open ? 0.93 : 1.12],
    [3850, rear - dir * 0.16, 0.05, open ? 0.89 : 1.01],
    [4600, rear + dir * 0.19, 0.15, open ? 0.90 : 1.04],
    [dir > 0 ? 6350 : 6620, end - dir * 0.30, high, open ? 0.86 : 1],
    [7400, end, rest, 1],
  ];
}

// 双击扁盒：镜头不动，盒子自己慢慢转一整圈，到背面放慢让人把那句话看完，再接着转回原来朝的那面。
export function steadyTour({ yaw, pitch, zoom }, rest, tilt, calm) {
  const TAU = 2 * PI, home = rest + Math.round((yaw - rest) / TAU) * TAU, dir = yaw > home ? -1 : 1, start = [0, yaw, pitch, zoom]; // home：离现在最近的那个正面，不管以前转过几圈，都只再转一圈
  if (calm) return [start, [600, home, tilt, 1]];
  const end = home + dir * TAU;
  const rear = (dir > 0 ? Math.floor((end - PI) / TAU) : Math.ceil((end - PI) / TAU)) * TAU + PI, near = rear - dir * 0.24, far = rear + dir * 0.24; // 停下来以前最后一次正对背面
  const there = 800 + 600 * Math.abs(near - yaw), by = there + 1700;
  return [start, [there, near, tilt, 1], [by, far, tilt, 1], [by + 800 + 600 * Math.abs(end - far), end, tilt, 1]];
}

// 同向的相邻段共用速度（两侧斜率的调和平均），反向处才停，避免过冲。
function slope(frames, k, axis) {
  if (k === 0 || k === frames.length - 1) return 0;
  const a = frames[k - 1], b = frames[k], c = frames[k + 1];
  const left = (b[axis] - a[axis]) / (b[0] - a[0]), right = (c[axis] - b[axis]) / (c[0] - b[0]);
  return left * right > 0 ? 2 * left * right / (left + right) : 0;
}

export function sampleTour(frames, elapsed, out) {
  let k = 0;
  while (k < frames.length - 2 && elapsed >= frames[k + 1][0]) k++;
  const a = frames[k], b = frames[k + 1], ms = b[0] - a[0];
  const t = Math.max(0, Math.min(1, (elapsed - a[0]) / ms)), u = 1 - t;
  const mix = i => a[i] + (b[i] - a[i]) * t * t * (3 - 2 * t)
    + ms * t * u * (u * slope(frames, k, i) - t * slope(frames, k + 1, i));
  out.yaw = mix(1); out.pitch = mix(2); out.zoom = mix(3);
  return t === 1;
}
