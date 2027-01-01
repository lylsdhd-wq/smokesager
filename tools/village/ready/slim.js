// 八尺夫人的细烟和纸托，形状已经做好，直接拿去用。
// 轴向跟 src/cig.js 一样：沿 Y 躺，-Y 是点火那头，+Y 是银嘴；u 绕一圈，v 从点火那头的 0 到银嘴的 1，正好贴 slim-c.webp、slim-f.webp。
// 印字在贴图正中间那一列，朝 -Z。单位厘米。用法：import * as THREE from "three"; const g = slimSide(THREE);
// 粗 6 毫米，照真盒里一排十支挨着量的。黑烟纸 5.3、黑滤嘴 5.3，一样长，剩下 1.4 是银嘴。SEAM 是烟纸到哪为止。银环箍在滤嘴纸上，离交界 SHY 这么远，不压在变色的那条线上；正面断开一段，缺口里是一块 GEM 长的菱形银徽。
export const SLIM = { CL: 12, CR: 0.30, SEAM: 5.3, SHY: 0.24, GEM: 0.42, TIP: 10.6, MAX: 5.0, ROWS: 2, PER_ROW: 10, PITCH: 0.624, LAYER: 0.60 }; // MAX：烧到滤嘴前面就停

const R = SLIM.CR, L = SLIM.CL, K = (R / 0.21) ** 0.65, END = 0.62, FLAT = 0.72; // END：银嘴末尾收到几成粗；FLAT：末尾再压扁到几成厚；K：银环和银嘴的小箍跟着烟的粗细放大多少，cig.py 里用同一个数
const RING = SLIM.SEAM + SLIM.SHY + 0.131 * K, cuff = (x, a) => { const t = Math.min(1, Math.max(0, (Math.abs(a - Math.PI) * R - SLIM.GEM * 0.465 * Math.max(0, 1 - Math.abs(x - RING) / (SLIM.GEM / 2)) - 0.03) / 0.045)); return t * t * (3 - 2 * t); }; // 银环鼓起来多少：缺口里是平的，两头顺着菱形的边收口

// 从点火那头量起的 [离头多远, 半径]
export function slimProfile() {
  const p = [[0, R - 0.012], [0.012, R]], ring = RING, t0 = SLIM.TIP, arc = (c, w, h, n = 8) => { for (let i = 0; i <= n; i++) p.push([ring + K * (c + w * Math.cos(Math.PI * (1 - i / n))), R + K * (0.004 + h * Math.sin((Math.PI * i) / n))]); };
  for (let x = 0.1; x < SLIM.SEAM; x += 0.075) p.push([x, R]); // 会烧的这一截分得密，烧的时候着色器要挪这些点
  p.push([SLIM.SEAM - 0.001, R]); // 交界两边各一圈点，烟纸和滤嘴的贴图才能各转各的
  p.push([SLIM.SEAM, R], [ring - 0.15 * K, R], [ring - 0.131 * K, R]); arc(-0.094, 0.036, 0.02); arc(0, 0.056, 0.014); arc(0.094, 0.036, 0.02); p.push([ring + 0.131 * K, R], [ring + 0.15 * K, R]); // 小银环：三道圆棱
  for (let x = ring + 0.6; x < t0 - 0.2; x += 0.5) p.push([x, R]);
  for (const [x, h] of [[-0.02, 0], [-0.004, 0], [0.012, 0.01], [0.035, 0.017], [0.065, 0.018], [0.095, 0.013], [0.118, 0.004], [0.135, 0.001]]) p.push([t0 + K * x, R + K * h]); // 银嘴头上鼓起的一圈小箍
  const t1 = t0 + 0.135 * K;
  for (let i = 1; i <= 30; i++) p.push([t1 + ((L - 0.03 - t1) * i) / 30, R * (1 - (1 - END) * (i / 30) ** 1.06)]); // 一路收细
  const e = R * END; p.push([L - 0.01, e - 0.004], [L, e - 0.016], [L, e - 0.045], [L - 0.05, e - 0.045]); // 银嘴的口，往里翻一点
  return p;
}
const squash = (x) => { const t = Math.min(1, Math.max(0, (x - SLIM.TIP - 0.2) / (L - SLIM.TIP - 0.5))); return 1 - t * t * (3 - 2 * t) * (1 - FLAT); }; // 越到尖越扁，扁的那面就是印字那面

function grid(THREE, rows, cols, at, uvAt, flip) { // rows × cols 的一张网，法线由形状算
  const pos = [], uv = [], idx = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { pos.push(...at(j, i)); uv.push(...uvAt(j, i)); }
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) { const a = j * cols + i, b = a + 1, c = a + cols, d = c + 1; flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// 烟身整圈（烟纸、滤嘴、银环、银嘴）。顶点接缝的法线已经对齐
export function slimSide(THREE, around = 48) {
  const p = slimProfile(), n = around + 1, g = grid(THREE, p.length, n, (j, i) => { const a = (i / around) * Math.PI * 2, [x, h] = p[j], r = Math.abs(x - RING) < 0.14 * K ? R + (h - R) * cuff(x, a) : h; return [r * Math.sin(a), x - L / 2, r * squash(x) * Math.cos(a)]; }, (j, i) => [i / around, p[j][0] / L]);
  const N = g.attributes.normal; for (let j = 0; j < p.length; j++) { const a = j * n, b = a + around, v = [0, 1, 2].map((k) => N.array[a * 3 + k] + N.array[b * 3 + k]), l = Math.hypot(...v) || 1; for (const q of [a, b]) N.setXYZ(q, v[0] / l, v[1] / l, v[2] / l); }
  return g;
}
// 银嘴里面的棉芯，比口低 0.5 毫米
export function slimPlug(THREE) { const e = R * END - 0.045, q = squash(L); return new THREE.CircleGeometry(e, 32).scale(1, q, 1).rotateX(-Math.PI / 2).translate(0, L / 2 - 0.05, 0); }

// 黑纸托：一层十道槽，烟陷进去一半，槽跟槽之间是圆的脊。躺在 XZ 平面上，槽沿 X，烟心在 y = 0
export function slimTray(THREE, long = 12.09) {
  const { PER_ROW: n, PITCH: pit } = SLIM, r = R + 0.024, top = 0.035, f = 0.035, k = 18, P = [];
  for (let i = 0; i < n; i++) { const c = (i - (n - 1) / 2) * pit; P.push([c - pit / 2, top], [c - r - f, top], [c - r - 0.01, top - 0.01]); for (let t = 0; t <= k; t++) P.push([c - r * Math.cos((Math.PI * t) / k), -r * Math.sin((Math.PI * t) / k)]); P.push([c + r + 0.01, top - 0.01], [c + r + f, top]); }
  P.push([(n * pit) / 2, top]); const w = n * pit;
  return grid(THREE, P.length, 2, (j, i) => [(i - 0.5) * long, P[j][1], P[j][0]], (j, i) => [i, P[j][0] / w + 0.5], true);
}
// 二十支各躺在哪：把 slimSide 转成沿 X、印字朝上，再放到这里。第 0 层在上面
export const slimHomes = () => Array.from({ length: SLIM.ROWS * SLIM.PER_ROW }, (_, i) => ({ layer: Math.floor(i / SLIM.PER_ROW), y: -Math.floor(i / SLIM.PER_ROW) * SLIM.LAYER, z: ((i % SLIM.PER_ROW) - (SLIM.PER_ROW - 1) / 2) * SLIM.PITCH }));
