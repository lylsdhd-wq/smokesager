// Barcodes that really scan: JAN-8 (EAN-8) and Data Matrix ECC200.
export function jan8(seven) {
  const d = String(seven).padStart(7, "0").slice(0, 7).split("").map(Number);
  const sum = d.reduce((s, v, i) => s + v * (i % 2 ? 1 : 3), 0);
  d.push((10 - (sum % 10)) % 10);
  const L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const R = L.map((s) => s.replace(/./g, (c) => (c === "0" ? "1" : "0")));
  return { digits: d.join(""), bits: "101" + d.slice(0, 4).map((n) => L[n]).join("") + "01010" + d.slice(4).map((n) => R[n]).join("") + "101" };
}

// Data Matrix, square, single region: 16x16 (12 data) and 18x18 (18 data)
const SIZES = [{ n: 16, data: 12, ecc: 12 }, { n: 18, data: 18, ecc: 14 }, { n: 20, data: 22, ecc: 18 }];
export function dataMatrix(text) {
  const cw = [];
  for (let i = 0; i < text.length; i++) {
    if (/\d/.test(text[i]) && /\d/.test(text[i + 1] || "")) { cw.push(130 + +text.substr(i, 2)); i++; }
    else cw.push(text.charCodeAt(i) + 1);
  }
  const size = SIZES.find((s) => s.data >= cw.length);
  if (!size) return null;
  if (cw.length < size.data) cw.push(129);
  while (cw.length < size.data) {
    const pos = cw.length + 1, r = ((149 * pos) % 253) + 1, v = 129 + r;
    cw.push(v <= 254 ? v : v - 254);
  }
  // Reed-Solomon over GF(256), polynomial 0x12d
  const exp = [], log = [];
  for (let i = 0, x = 1; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 256) x ^= 0x12d; }
  const mul = (a, b) => (a && b ? exp[(log[a] + log[b]) % 255] : 0);
  let gen = [1];
  for (let i = 1; i <= size.ecc; i++) {
    const next = Array(gen.length + 1).fill(0);
    gen.forEach((c, k) => { next[k] ^= c; next[k + 1] ^= mul(c, exp[i]); });
    gen = next;
  }
  const rem = Array(size.ecc).fill(0);
  for (const c of cw) {
    const f = c ^ rem.shift(); rem.push(0);
    for (let k = 0; k < size.ecc; k++) rem[k] ^= mul(gen[k + 1], f);
  }
  const all = cw.concat(rem), m = size.n - 2, grid = Array.from({ length: m }, () => Array(m).fill(null));
  const put = (r, c, k, bit) => {
    if (r < 0) { r += m; c += 4 - ((m + 4) % 8); }
    if (c < 0) { c += m; r += 4 - ((m + 4) % 8); }
    grid[r][c] = (all[k] >> (7 - bit)) & 1;
  };
  const utah = (r, c, k) => [[-2, -2], [-2, -1], [-1, -2], [-1, -1], [-1, 0], [0, -2], [0, -1], [0, 0]].forEach(([dr, dc], b) => put(r + dr, c + dc, k, b));
  const corner = (cells, k) => cells.forEach(([r, c], b) => put(r, c, k, b));
  let r = 4, c = 0, k = 0;
  do {
    if (r === m && c === 0) corner([[m - 1, 0], [m - 1, 1], [m - 1, 2], [0, m - 2], [0, m - 1], [1, m - 1], [2, m - 1], [3, m - 1]], k++);
    if (r === m - 2 && c === 0 && m % 4) corner([[m - 3, 0], [m - 2, 0], [m - 1, 0], [0, m - 4], [0, m - 3], [0, m - 2], [0, m - 1], [1, m - 1]], k++);
    if (r === m - 2 && c === 0 && m % 8 === 4) corner([[m - 3, 0], [m - 2, 0], [m - 1, 0], [0, m - 2], [0, m - 1], [1, m - 1], [2, m - 1], [3, m - 1]], k++);
    if (r === m + 4 && c === 2 && !(m % 8)) corner([[m - 1, 0], [m - 1, m - 1], [0, m - 3], [0, m - 2], [0, m - 1], [1, m - 3], [1, m - 2], [1, m - 1]], k++);
    do { if (r < m && c >= 0 && grid[r][c] === null) utah(r, c, k++); r -= 2; c += 2; } while (r >= 0 && c < m);
    r += 1; c += 3;
    do { if (r >= 0 && c < m && grid[r][c] === null) utah(r, c, k++); r += 2; c -= 2; } while (r < m && c >= 0);
    r += 3; c += 1;
  } while (r < m || c < m);
  if (grid[m - 1][m - 1] === null) { grid[m - 1][m - 1] = grid[m - 2][m - 2] = 1; grid[m - 1][m - 2] = grid[m - 2][m - 1] = 0; }
  const n = size.n;
  return Array.from({ length: n }, (_, y) => Array.from({ length: n }, (_, x) =>
    x === 0 || y === n - 1 ? 1 : y === 0 ? (x % 2 ? 0 : 1) : x === n - 1 ? (y % 2 ? 1 : 0) : grid[y - 1][x - 1]));
}
