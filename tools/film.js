const seeded = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
// 塑封的褶皱。起伏先画成灰度、再在浮点里抹匀，算成斜率（8 位高度图的台阶在反光里会变成碎噪点），四格拼一张：横斜率、纵斜率、叠了几层、叠边亮线。
//   反光是几条斜着的长灯带，膜绷得不平，灯带的边就跟着弯；转动时灯带从面上滑过去。两头是折进去热封的三角翼，窄侧有一道竖的封口。
const FK = 36; // 每厘米几格
export function filmPlates(PANEL, SW, SH) {
  const w = Math.round(SW * FK), h = Math.round(SH * FK), mk = (k) => { const c = document.createElement("canvas"); c.width = SW * k; c.height = SH * k; const g = c.getContext("2d", { willReadFrequently: k === FK }); g.scale(k, k); g.lineCap = "round"; return [c, g]; }, rnd = seeded(23), out = new Float32Array(w * h);
  const layer = (amp, blur, paint) => { // 画一层、抹匀、叠上去
    const [, g] = mk(FK); g.fillStyle = "#808080"; g.fillRect(0, 0, SW, SH); paint(g); const d = g.getImageData(0, 0, w, h).data; let a = new Float32Array(w * h), b = new Float32Array(w * h); for (let i = 0; i < a.length; i++) a[i] = (d[i * 4] - 128) / 128;
    const r = Math.max(1, Math.round(blur * FK)), pass = (src, dst, n, m, sn, sm) => { for (let j = 0; j < m; j++) { let sum = 0; const at = (i) => src[Math.min(n - 1, Math.max(0, i)) * sn + j * sm]; for (let i = -r; i <= r; i++) sum += at(i); for (let i = 0; i < n; i++) { dst[i * sn + j * sm] = sum / (2 * r + 1); sum += at(i + r + 1) - at(i - r); } } };
    for (let k = 0; k < 3; k++) { pass(a, b, w, h, 1, w); pass(b, a, h, w, w, 1); } for (let i = 0; i < a.length; i++) out[i] += a[i] * amp;
  };
  const walls = ["left", "front", "right", "back"].map((n) => PANEL[n]), ends = [PANEL.top, PANEL.bottom], clip = (g, p, fn) => { g.save(); g.beginPath(); g.rect(p.x, p.y, p.w, p.h); g.clip(); fn(); g.restore(); };
  const crease = (g, x, y, a, l, wd, v) => { g.strokeStyle = `rgba(${v > 0 ? "255,255,255" : "0,0,0"},${Math.abs(v)})`; const n = 7; let px = x, py = y, b = (rnd() - 0.5) * 0.16; for (let i = 1; i <= n; i++) { a += b * 0.5; const nx = px + (Math.cos(a) * l) / n, ny = py + (Math.sin(a) * l) / n; g.lineWidth = wd * (1 - (i - 1) / n) + 0.012; g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; } };
  layer(0.05, 0.34, (g) => { for (const p of [...walls, ...ends]) clip(g, p, () => { for (let i = 0; i < p.w * p.h * 0.7; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,.55)" : "rgba(0,0,0,.55)"; g.beginPath(); g.ellipse(p.x + rnd() * p.w, p.y + rnd() * p.h, 0.3 + rnd() * 0.7, 0.2 + rnd() * 0.3, rnd() * 0.8 - 0.4, 0, 7); g.fill(); } }); }); // 绷不平的大起伏
  layer(0.034, 0.05, (g) => { for (const p of walls) clip(g, p, () => { // 从四角斜着往里拉的长皱
    for (const [cx, cy, a0] of [[p.x, p.y, 0.55], [p.x + p.w, p.y, Math.PI - 1.35], [p.x, p.y + p.h, -1.35], [p.x + p.w, p.y + p.h, Math.PI + 0.55]]) for (let i = 0; i < 4; i++) crease(g, cx, cy, a0 + (i + rnd() * 0.7) * 0.2, (0.5 + rnd() * 1.1) * Math.min(1, p.w / 3.4), 0.1 + rnd() * 0.08, i % 2 ? 0.8 : -0.8);
    for (let i = 0; i < p.w * 1.5; i++) for (const e of [0, 1]) crease(g, p.x + rnd() * p.w, e ? p.y + p.h : p.y, (e ? -1 : 1) * (Math.PI / 2 + (rnd() - 0.5) * 0.4), 0.18 + rnd() * 0.42, 0.08 + rnd() * 0.05, rnd() < 0.5 ? 0.6 : -0.6); }); });
  layer(0.03, 0.045, (g) => { for (const p of ends) clip(g, p, () => { for (let i = 0; i < 16; i++) crease(g, p.x + rnd() * p.w, p.y + rnd() * p.h, rnd() * 6.3, 0.4 + rnd() * 0.9, 0.09 + rnd() * 0.06, rnd() < 0.5 ? 0.8 : -0.8); }); });
  // 膜叠了几层（红）、叠边和封口的亮线（绿）
  const [fc, f] = mk(FK); f.fillStyle = "#000"; f.fillRect(0, 0, SW, SH); f.globalCompositeOperation = "lighter";
  for (const p of ends) clip(f, p, () => { f.translate(p.x, p.y); f.lineWidth = 0.02; f.strokeStyle = "rgb(0,170,0)"; f.fillStyle = "rgb(80,0,0)"; const tri = (pts) => { f.beginPath(); pts.forEach(([x, y], i) => f[i ? "lineTo" : "moveTo"](x, y)); f.closePath(); f.fill(); f.stroke(); };
    tri([[0, 0], [1.05, p.h * 0.44], [1.05, p.h * 0.56], [0, p.h]]); tri([[p.w, 0], [p.w - 1.05, p.h * 0.44], [p.w - 1.05, p.h * 0.56], [p.w, p.h]]); tri([[0, 0], [1.25, p.h * 0.6], [p.w - 1.25, p.h * 0.6], [p.w, 0]]); tri([[0, p.h], [1.25, p.h * 0.4], [p.w - 1.25, p.h * 0.4], [p.w, p.h]]); f.fillStyle = "rgb(70,30,0)"; f.fillRect(1.5, p.h * 0.42, p.w - 3, p.h * 0.16); });
  const R = PANEL.right; f.fillStyle = "rgb(80,0,0)"; f.fillRect(R.x + 0.85, 0, 0.55, R.h); f.fillStyle = "rgb(0,150,0)"; f.fillRect(R.x + 1.4, 0, 0.018, R.h); f.fillStyle = "rgb(0,70,0)"; f.fillRect(R.x + 0.85, 0, 0.014, R.h);
  const A = document.createElement("canvas"); A.width = w * 2; A.height = h * 2; const q = A.getContext("2d"), im = q.createImageData(w * 2, h * 2), fd = f.getImageData(0, 0, w, h).data, enc = (v) => { const k = Math.max(-1, Math.min(1, v / 1.5)); return Math.round((Math.sign(k) * Math.abs(k) ** 0.6 * 0.5 + 0.5) * 255); }, put = (x, y, v) => { const o = (y * w * 2 + x) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const gx = (out[y * w + ((x + 1) % w)] - out[y * w + ((x + w - 1) % w)]) * FK * 0.5, gy = (out[Math.min(h - 1, y + 1) * w + x] - out[Math.max(0, y - 1) * w + x]) * FK * 0.5; put(x, y, enc(gx)); put(x + w, y, enc(gy)); put(x, y + h, fd[(y * w + x) * 4]); put(x + w, y + h, fd[(y * w + x) * 4 + 1]); }
  q.putImageData(im, 0, 0); return A;
}
