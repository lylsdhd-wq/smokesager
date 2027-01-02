// 银饰有二十三万个三角形，背对镜头的、隔着两层杯壁的都看不见，倒影又小又糊用不着这么密。
// 读模型时把三角形排成一小片一小片，画的时候只送看得见的片；倒影另用一份粗的。顶点一个不动，画面不变。
import * as THREE from "three";
const PIECE = 16, TURN = 0.05, CELL = 0.1; // 一片几个三角形；镜头转过多少弧度才重挑；倒影用的格子多大（厘米）

// 相邻的三角形排在一起，显卡少算重复的顶点（Tipsify，Sander 2007）
function order(I, V, K = 16) {
  const T = I.length / 3, live = new Int32Array(V), at = new Int32Array(V + 1), out = new Uint16Array(I.length), time = new Int32Array(V), done = new Uint8Array(T), dead = new Int32Array(I.length);
  for (const v of I) live[v]++;
  for (let v = 0; v < V; v++) at[v + 1] = at[v] + live[v];
  const fill = at.slice(), near = new Int32Array(I.length);
  for (let i = 0; i < I.length; i++) near[fill[I[i]]++] = (i / 3) | 0;
  let n = 0, top = 0, next = 0, s = K + 1, f = 0;
  while (f >= 0) {
    const from = n;
    for (let j = at[f]; j < at[f + 1]; j++) { const t = near[j]; if (done[t]) continue; done[t] = 1;
      for (let c = 0; c < 3; c++) { const v = I[t * 3 + c]; out[n++] = v; dead[top++] = v; live[v]--; if (s - time[v] > K) time[v] = s++; } }
    f = -1; let best = -1;
    for (let j = from; j < n; j++) { const v = out[j]; if (live[v] < 1) continue; const age = s - time[v], p = age + 2 * live[v] <= K ? age : 0; if (p > best) { best = p; f = v; } }
    while (f < 0 && top) { const v = dead[--top]; if (live[v] > 0) f = v; }
    while (f < 0 && next < V) { if (live[next] > 0) f = next; next++; }
  }
  return out;
}

// 同一格、朝向相近的顶点并成一个，留下离这一堆中心最近的那个
function coarse(P, N, I) {
  const V = P.length / 3, seen = new Map(), cell = new Uint32Array(V), sum = [], to = [], best = [], out = [];
  for (let v = 0; v < V; v++) { const a = v * 3, c = (k) => Math.floor(P[a + k] / CELL) + 128, key = ((c(0) * 256 + c(1)) * 256 + c(2)) * 8 + (N[a] > 0 ? 4 : 0) + (N[a + 1] > 0 ? 2 : 0) + (N[a + 2] > 0 ? 1 : 0); let w = seen.get(key);
    if (w === undefined) { seen.set(key, (w = seen.size)); sum.push(0, 0, 0, 0); to.push(v); best.push(1e9); } cell[v] = w; for (let k = 0; k < 3; k++) sum[w * 4 + k] += P[a + k]; sum[w * 4 + 3]++; }
  for (let v = 0; v < V; v++) { const w = cell[v], n = sum[w * 4 + 3]; let d = 0; for (let k = 0; k < 3; k++) d += (P[v * 3 + k] - sum[w * 4 + k] / n) ** 2; if (d < best[w]) { best[w] = d; to[w] = v; } }
  for (let i = 0; i < I.length; i += 3) { const a = to[cell[I[i]]], b = to[cell[I[i + 1]]], c = to[cell[I[i + 2]]]; if (a !== b && b !== c && c !== a) out.push(a, b, c); }
  return out;
}

// wall(y)：这个高度杯子内壁的半径，没有就是 0
export function thin(geo, wall) {
  const P = geo.attributes.position.array, N = geo.attributes.normal.array, src = geo.index.array, all = order(src, P.length / 3), far = order(coarse(P, N, src), P.length / 3), pieces = Math.ceil(all.length / 3 / PIECE), B = new Float32Array(pieces * 10);
  const n = new Float32Array(PIECE * 3);
  for (let k = 0; k < pieces; k++) {
    const a = k * PIECE * 3, z = Math.min(all.length, a + PIECE * 3), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], sum = [0, 0, 0]; let m = 0;
    for (let i = a; i < z; i += 3) { const p = all[i] * 3, q = all[i + 1] * 3, r = all[i + 2] * 3;
      for (const v of [p, q, r]) for (let c = 0; c < 3; c++) { const x = P[v + c]; if (x < lo[c]) lo[c] = x; if (x > hi[c]) hi[c] = x; }
      const ux = P[q] - P[p], uy = P[q + 1] - P[p + 1], uz = P[q + 2] - P[p + 2], vx = P[r] - P[p], vy = P[r + 1] - P[p + 1], vz = P[r + 2] - P[p + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, w = ux * vy - uy * vx, l = Math.hypot(x, y, w) || 1;
      n[m++] = x / l; n[m++] = y / l; n[m++] = w / l; sum[0] += x / l; sum[1] += y / l; sum[2] += w / l; }
    const l = Math.hypot(...sum) || 1; let least = 1; for (let i = 0; i < m; i += 3) least = Math.min(least, (n[i] * sum[0] + n[i + 1] * sum[1] + n[i + 2] * sum[2]) / l);
    const y = (lo[1] + hi[1]) / 2, o = k * 10; // 中心、半径、平均朝向、散开多少（余弦、正弦）、杯壁半径
    B[o] = (lo[0] + hi[0]) / 2; B[o + 1] = y; B[o + 2] = (lo[2] + hi[2]) / 2; B[o + 3] = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
    for (let c = 0; c < 3; c++) B[o + 4 + c] = sum[c] / l; B[o + 7] = least; B[o + 8] = Math.sqrt(Math.max(0, 1 - least * least)); B[o + 9] = wall(y);
  }
  const index = new Uint16Array(far.length + all.length); index.set(far); index.set(all, far.length);
  geo.setIndex(new THREE.BufferAttribute(index, 1).setUsage(THREE.DynamicDrawUsage));
  geo.userData.thin = { all, far: far.length, B, pieces, from: new THREE.Vector3(1e9, 0, 0), count: all.length };
  return geo;
}

const eye = new THREE.Vector3(), back = new THREE.Matrix4();
export function pick(renderer, scene, camera, geo) { // 挂在 mesh.onBeforeRender 上
  const s = geo.userData.thin; eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(back.copy(this.matrixWorld).invert());
  if (this.matrixWorld.determinant() < 0 && 5.8 - eye.y < 1.5 * Math.hypot(eye.x, eye.z)) return geo.setDrawRange(0, s.far); // 倒影是翻过来画的，用粗的。从头顶往下看时倒影离得近，银花看得清，还用细的
  if (eye.distanceTo(s.from) > eye.length() * TURN * 0.8) {
    s.from.copy(eye); const { all, B } = s, to = geo.index.array; let n = s.far, run = -1;
    for (let k = 0; k <= s.pieces; k++) {
      let on = false;
      if (k < s.pieces) { const o = k * 10, x = B[o] - eye.x, y = B[o + 1] - eye.y, z = B[o + 2] - eye.z, l = Math.hypot(x, y, z), cos = (x * B[o + 4] + y * B[o + 5] + z * B[o + 6]) / l, sin = Math.sqrt(Math.max(0, 1 - cos * cos));
        on = B[o + 7] < 0.05 || cos * B[o + 7] - sin * B[o + 8] < B[o + 3] / l + TURN + 0.02 || cos * B[o + 7] < 0; // 整片都背过去了才不画
        if (on && B[o + 9] && y < 0) { const h = Math.hypot(x, z), hx = -x / h, hz = -z / h, along = B[o] * hx + B[o + 2] * hz, off = Math.abs(B[o] * hz - B[o + 2] * hx), R = B[o + 9], rise = -y / h;
          if (along < -0.4 && off + B[o + 3] + 0.35 < R && B[o + 1] + B[o + 3] + (rise + TURN) * (R - along) < 9.6) on = false; } // 在杯子后面，隔着里外两层杯壁，透过来的不到万分之四
      }
      if (on && run < 0) run = k; else if (!on && run >= 0) { const part = all.subarray(run * PIECE * 3, k * PIECE * 3); to.set(part, n); n += part.length; run = -1; }
    }
    s.count = n - s.far; geo.index.clearUpdateRanges(); geo.index.addUpdateRange(s.far, s.count); geo.index.needsUpdate = true;
  }
  geo.setDrawRange(s.far, s.count);
}
