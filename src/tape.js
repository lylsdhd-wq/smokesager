// 主题自己印的拆封带。死亡搁浅的是一条细的橙胶带，跟盒子一个橙，黑字，横着绕盒子一圈，颜色和字都来自元梁给的胶带色卡。
//   撕起来的那段越来越红，跟游戏里受了损的传感胶带一样；翻过来是背面，字淡一点。竖着压在盖缝上、再贴一张单子的做过，挡住标志和脸，元梁不要
import * as THREE from "three"; import { H, SHEET_W, band } from "./geo.js"; import { color } from "./tex.js";
const TINT = [[1, 1, 1], [1, 0.42, 0.2], [0.88, 0.09, 0.05]];
export async function printedTape({ top, h, per, from }) { // top 离盒顶几厘米、h 多宽、per 图案几厘米一段、from 第一段从哪开始（绕着盒子量，正面左边是 2.3）
  const y = H - top, map = await color("tape", { aniso: 8 }), at = (u) => (u - from) / per, geo = band(y, h, -0.02), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, at(uv.getX(i) * SHEET_W), (p.getY(i) - y) / h + 0.5);
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.40, metalness: 0, vertexColors: true, transparent: true, side: THREE.DoubleSide, forceSinglePass: true }); m.customProgramCacheKey = () => "tape"; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n if (!gl_FrontFacing) diffuseColor.rgb = mix(vec3(.74, .15, .004), diffuseColor.rgb, .30);"); };
  const pull = new THREE.PlaneGeometry(1, 1, 24, 1); pull.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(150).fill(1), 3));
  return { y, h, m, geo, pull, // geo：贴在盒子上的一圈；pull：撕起来捏在手里的那段，形状由 scene.js 摆
    dye(u, L) { const t = pull.attributes.uv, c = pull.attributes.color; for (let i = 0; i <= 24; i++) { const q = (i / 24) * L, k = Math.min(1.999, 0.35 + q * 1.05), a = TINT[Math.floor(k)], b = TINT[Math.floor(k) + 1], f = k % 1; for (const r of [0, 1]) { t.setXY(i + r * 25, at(u - q), 1 - r); c.setXYZ(i + r * 25, ...a.map((v, j) => v + (b[j] - v) * f)); } } t.needsUpdate = c.needsUpdate = true; }, // u：撕到哪了；L：撕起来多长
    drop() { for (const o of [geo, pull, m, map]) o.dispose(); } };
}
