// Pack geometry. Units are centimetres; y = 0 is the bottom of the pack, +z is the front.
import * as THREE from "three";

export const W = 5.5, H = 8.8, D = 2.3; // standard king-size hinge-lid box
export const CUT_F = H - 2.35, CUT_B = H - 1.05; // lid line: low at the front, up to the hinge at the back
export const P = 2 * (W + D);
export const SHEET_W = P, SHEET_H = H + D;
// Print sheet, left to right: left side, front, right side, back. Top and bottom sit under front and back.
export const PANEL = {
  left: { x: 0, y: 0, w: D, h: H }, front: { x: D, y: 0, w: W, h: H },
  right: { x: D + W, y: 0, w: D, h: H }, back: { x: 2 * D + W, y: 0, w: W, h: H },
  top: { x: D, y: H, w: W, h: D }, bottom: { x: 2 * D + W, y: H, w: W, h: D },
};
export const cut = (z) => CUT_F + (CUT_B - CUT_F) * Math.min(1, Math.max(0, (D / 2 - z) / D));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Points around the pack, starting after the back-left corner: left, front, right, back.
export const ring = (inset = 0, r = 0.09, fine = false) => ringOf(W, D, inset, r, fine);
export function ringOf(W, D, inset, r, fine) {
  const P = 2 * (W + D);
  const hw = W / 2 - inset, hd = D / 2 - inset, rr = Math.max(0.02, r - inset), out = [], seg = 5;
  const line = (x0, z0, x1, z1, nx, nz, u0, u1, n) => {
    for (let i = 0; i <= n; i++) { const t = i / n; out.push({ x: x0 + (x1 - x0) * t, z: z0 + (z1 - z0) * t, nx, nz, u: u0 + (u1 - u0) * t }); }
  };
  const arc = (cx, cz, a0, u0) => {
    for (let i = 1; i < seg; i++) { const a = a0 + (Math.PI / 2) * (i / seg), nx = Math.cos(a), nz = Math.sin(a); out.push({ x: cx + nx * rr, z: cz + nz * rr, nx, nz, u: u0 - r + 2 * r * (i / seg) }); }
  };
  const n = fine ? 60 : 1, m = fine ? 24 : 1;
  line(-hw, -hd + rr, -hw, hd - rr, -1, 0, r, D - r, m);
  // corners turn from -x to +z to +x to -z
  const corner = (cx, cz, n0, n1, u0) => {
    const a0 = Math.atan2(n0[1], n0[0]); let a1 = Math.atan2(n1[1], n1[0]);
    while (a1 - a0 > Math.PI) a1 -= 2 * Math.PI; while (a1 - a0 < -Math.PI) a1 += 2 * Math.PI;
    for (let i = 1; i < seg; i++) { const t = i / seg, a = a0 + (a1 - a0) * t, nx = Math.cos(a), nz = Math.sin(a); out.push({ x: cx + nx * rr, z: cz + nz * rr, nx, nz, u: u0 - r + 2 * r * t }); }
  };
  corner(-hw + rr, hd - rr, [-1, 0], [0, 1], D);
  line(-hw + rr, hd, hw - rr, hd, 0, 1, D + r, D + W - r, n);
  corner(hw - rr, hd - rr, [0, 1], [1, 0], D + W);
  line(hw, hd - rr, hw, -hd + rr, 1, 0, D + W + r, 2 * D + W - r, m);
  corner(hw - rr, -hd + rr, [1, 0], [0, -1], 2 * D + W);
  line(hw - rr, -hd, -hw + rr, -hd, 0, -1, 2 * D + W + r, P - r, n);
  corner(-hw + rr, -hd + rr, [0, -1], [-1, 0], P);
  out.push({ x: -hw, z: -hd + rr, nx: -1, nz: 0, u: P + r });
  return out;
}

export class Mesher {
  constructor() { this.p = []; this.n = []; this.uv = []; this.t = []; this.c = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, v, tx, ty, tz, c = 1) {
    this.p.push(x, y, z); this.n.push(nx, ny, nz); this.uv.push(u, v); this.t.push(tx, ty, tz); this.c.push(c, c, c);
    return this.p.length / 3 - 1;
  }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  tri(a, b, c) { this.i.push(a, b, c); }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(this.t, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.i);
    return g;
  }
}
const UV = (cx, cy) => [cx / SHEET_W, 1 - cy / SHEET_H];

// A printed wall between y0(p) and y1(p), with optional rounded cap at the top or bottom.
export function wall({ inset = 0, y0, y1, capTop = false, capBottom = false, inside = false, fine = false, shade = null, skip = null, bevel = 0.07, rows: nRows = 0 }) {
  const M = new Mesher(), pts = ring(inset, 0.09, fine), s = inside ? -1 : 1;
  const rows = [];
  const lo = (p) => (capBottom ? y0(p) + bevel : y0(p)), hi = (p) => (capTop ? y1(p) - bevel : y1(p));
  const row = (yf) => pts.map((p) => {
    const y = yf(p), [u, v] = UV(p.u, H - y), c = shade ? shade(p, y) : 1;
    return M.v(p.x, y, p.z, p.nx * s, 0, p.nz * s, u, v, p.nz, 0, -p.nx, c);
  });
  const steps = nRows || (shade ? 6 : 1);
  for (let k = 0; k <= steps; k++) rows.push(row((p) => lo(p) + (hi(p) - lo(p)) * (k / steps)));
  const strip = (a, b) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      if (skip && skip(pts[i], pts[i + 1])) continue;
      if (inside) M.quad(a[i], b[i], b[i + 1], a[i + 1]); else M.quad(a[i], a[i + 1], b[i + 1], b[i]);
    }
  };
  for (let k = 0; k < rows.length - 1; k++) strip(rows[k], rows[k + 1]);
  const cap = (top) => {
    const dir = top ? 1 : -1, yb = top ? H - 0 : 0, base = top ? y1(pts[0]) : y0(pts[0]);
    let prev = null; const seg = 4;
    for (let k = 0; k <= seg; k++) {
      const a = (Math.PI / 2) * (k / seg), off = bevel * (1 - Math.cos(a)), y = base - dir * bevel * (1 - Math.sin(a));
      const cur = pts.map((p) => {
        const [u, v] = UV(p.u, H - y), n = [p.nx * Math.cos(a), dir * Math.sin(a), p.nz * Math.cos(a)];
        return M.v(p.x - p.nx * off, y, p.z - p.nz * off, n[0] * s, n[1] * s, n[2] * s, u, v, p.nz, 0, -p.nx);
      });
      if (prev) { if (top) strip(prev, cur); else strip(cur, prev); }
      prev = cur;
    }
    const pan = top ? PANEL.top : PANEL.bottom;
    const face = pts.map((p) => {
      const x = p.x - p.nx * bevel, z = p.z - p.nz * bevel;
      const [u, v] = UV(pan.x + x + W / 2, pan.y + (top ? z + D / 2 : D / 2 - z));
      return M.v(x, base, z, 0, dir * s, 0, u, v, 1, 0, 0);
    });
    const [cu, cv] = UV(pan.x + W / 2, pan.y + D / 2), mid = M.v(0, base, 0, 0, dir * s, 0, cu, cv, 1, 0, 0);
    for (let i = 0; i + 1 < face.length; i++) if (top !== inside) M.tri(mid, face[i], face[i + 1]); else M.tri(mid, face[i + 1], face[i]);
  };
  if (capTop) cap(true);
  if (capBottom) cap(false);
  return M.build();
}

// The raw board edge you see at a cut.
export function rim({ a, b, y, up = true, fine = false, skip = null }) {
  const M = new Mesher(), A = ring(a, 0.09, fine), B = ring(b, 0.09, fine), n = up ? 1 : -1;
  const ia = A.map((p) => M.v(p.x, y(p), p.z, 0, n, 0, 0, 0, 1, 0, 0)), ib = B.map((p, i) => M.v(p.x, y(A[i]), p.z, 0, n, 0, 0, 0, 1, 0, 0));
  for (let i = 0; i + 1 < A.length; i++) { if (skip && skip(A[i], A[i + 1])) continue; if (up) M.quad(ia[i], ia[i + 1], ib[i + 1], ib[i]); else M.quad(ia[i], ib[i], ib[i + 1], ia[i + 1]); }
  return M.build();
}

export const onBack = (p, q) => p.nz < -0.5 && q.nz < -0.5;
// inner frame: full height at the sides, scooped out at the front
export const frameTop = (p) => {
  if (p.nz > 0.5) return H - 0.78 - 1.02 * (1 - smooth(1.72, 2.3, Math.abs(p.x)));
  if (Math.abs(p.nx) > 0.5) return H - 0.78 - 0.5 * smooth(0.2, -1.1, p.z);
  return H - 0.78;
};
const jag = (u) => 0.035 * Math.sin(u * 23.1) + 0.025 * Math.sin(u * 61.7 + 1.3) + 0.018 * Math.sin(u * 139.3);
// where the silver paper tears: low at the front, rising along the sides to the back
export const tear = (p) => {
  const y = p.nz > 0.5 ? H - 2.0 : p.nz < -0.5 ? H - 0.42 : H - 2.0 + 1.5 * smooth(0.95, -0.1, p.z);
  return Math.min(H - 0.32, y + (p.nz < -0.5 ? 0 : jag(p.u)));
};
export function band(y, h, inset) {
  return wall({ inset, y0: () => y - h / 2, y1: () => y + h / 2, fine: true });
}
