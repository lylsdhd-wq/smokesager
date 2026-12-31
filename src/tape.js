// 主题自己印的拆封带。死亡搁浅的是一条细的橙胶带，跟盒子一个橙，黑字，横着绕盒子一圈，颜色和字都来自元梁给的胶带色卡。
//   撕起来的那段越来越红，跟游戏里受了损的传感胶带一样；翻过来是背面，字淡一点。竖着压在盖缝上、再贴一张单子的做过，挡住标志和脸，元梁不要
import * as THREE from "three"; import { H, SHEET_W, band } from "./geo.js"; import { color } from "./tex.js";
// band 的底边、顶边各有一排点。转角分段更密，不能按面数估计撕到哪里了。
// 直接量出每段的长度，同时移动第一块可见面的前沿和手里那段的根部。
export function peelTape(geometry) {
  const { position, normal, uv } = geometry.attributes, count = position.count / 2;
  const path = []; let length = 0, index = 0;
  for (let i = 0; i < count; i++) {
    const x = position.getX(i), z = position.getZ(i);
    if (i) length += Math.hypot(x - path[i - 1].x, z - path[i - 1].z);
    path.push({ x, z, nx: normal.getX(i), nz: normal.getZ(i), u: uv.getX(i), length });
  }
  const edge = (at, p) => {
    for (const i of [at, at + count]) {
      position.setX(i, p.x); position.setZ(i, p.z);
      normal.setX(i, p.nx); normal.setZ(i, p.nz); uv.setX(i, p.u);
    }
    position.needsUpdate = normal.needsUpdate = uv.needsUpdate = true;
  };
  return (progress) => {
    const previous = index, distance = progress * length;
    while (index < count - 1 && path[index + 1].length <= distance) index++;
    if (index !== previous) edge(previous, path[previous]); // 不把这一次的形变留到下一盒
    geometry.setDrawRange(6 * index, Infinity);
    if (index === count - 1) return path[index];
    const a = path[index], b = path[index + 1], f = (distance - a.length) / (b.length - a.length);
    const mix = (k) => a[k] + (b[k] - a[k]) * f;
    const p = { x: mix("x"), z: mix("z"), nx: mix("nx"), nz: mix("nz"), u: mix("u") };
    edge(index, p);
    return p;
  };
}

const TINT = [[1, 1, 1], [1, 0.42, 0.2], [0.88, 0.09, 0.05]];
// 主题自己的带子有好几种颜色时写在 strip.more：[名字, 叫什么, 圆点的颜色, 跟默认那条不一样的地方]，图是 tape-名字
export const sealOf = (th, k) => { if (!th.strip || k === "theme") return th.strip || null; const m = th.strip.more?.find((x) => x[0] === k); return m ? { ...th.strip, ...m[3], art: "tape-" + k } : null; };
export async function printedTape({ top, h, per, from, tint = TINT, back = [0.74, 0.15, 0.004], art = "tape" }) { // top 离盒顶几厘米、h 多宽、per 图案几厘米一段、from 第一段从哪开始（绕着盒子量，正面左边是 2.3）、tint 撕起来的那段从头到尾染成什么、back 背面的胶是什么颜色
  const y = H - top, map = await color(art, { aniso: 8 }), at = (u) => (u - from) / per, geo = band(y, h, -0.02), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, at(uv.getX(i) * SHEET_W), (p.getY(i) - y) / h + 0.5);
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.40, metalness: 0, vertexColors: true, transparent: true, side: THREE.DoubleSide, forceSinglePass: true }); m.customProgramCacheKey = () => "tape" + back; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>\n if (!gl_FrontFacing) diffuseColor.rgb = mix(vec3(${back.map((v) => v.toFixed(4))}), diffuseColor.rgb, .30);`); };
  const pull = new THREE.PlaneGeometry(1, 1, 24, 1); pull.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(150).fill(1), 3));
  return { y, h, m, geo, pull, // geo：贴在盒子上的一圈；pull：撕起来捏在手里的那段，形状由 scene.js 摆
    dye(u, L) { const t = pull.attributes.uv, c = pull.attributes.color; for (let i = 0; i <= 24; i++) { const q = (i / 24) * L, k = Math.min(1.999, 0.35 + q * 1.05), a = tint[Math.floor(k)], b = tint[Math.floor(k) + 1], f = k % 1; for (const r of [0, 1]) { t.setXY(i + r * 25, u - q / per, 1 - r); c.setXYZ(i + r * 25, ...a.map((v, j) => v + (b[j] - v) * f)); } } t.needsUpdate = c.needsUpdate = true; }, // u：撕开处的纹理坐标；L：撕起来多长
    drop() { for (const o of [geo, pull, m, map]) o.dispose(); } };
}
