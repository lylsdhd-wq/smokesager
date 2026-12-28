// 音效的「录音棚」：全部在手机里现算成一段段波形，不用下载。只有纯计算，不碰播放（播放在 sound.js），所以在电脑上也能跑出来看频谱（tools/foley.mjs）。
//   金属、纸板、瓷、玻璃：敲一下，激起几十个各自衰减的共振（reson）；塑封、锡纸、烟丝：一大把大小悬殊的小脆响（snaps），大的少、小的多；摩擦和气流：会起伏的噪声。
//   同一个声音备几份，每份都不一样，连着听也不重复。
const TAU = Math.PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const room_ = (sr, sec) => new Float32Array(Math.ceil(sr * sec));
// 共振：把力 x 喂进一个会自己衰减的音，f 频率，t 衰减 60 分贝要几秒
function reson(out, x, sr, f, t, g, from = 0) { if (f > sr * 0.45) return; const r = Math.exp(-6.91 / (t * sr)), w = (TAU * f) / sr, a = 2 * r * Math.cos(w), b = -r * r, k = g * Math.sin(w), n = x.length, end = Math.min(out.length, from + n + Math.ceil(t * sr * 1.15)); let y1 = 0, y2 = 0; for (let i = from; i < end; i++) { const j = i - from, y = a * y1 + b * y2 + (j < n ? k * x[j] : 0); out[i] += y; y2 = y1; y1 = y; } }
// 碰一下的力：越硬越短，越短高音越多；rough 是表面的毛糙
function knock(sr, ms, R, rough = 0.3) { const n = Math.max(3, Math.round((sr * ms) / 1000)), x = new Float32Array(n); let s = 0; for (let i = 0; i < n; i++) { x[i] = Math.sin((Math.PI * (i + 0.5)) / n) ** 2 * (1 + rough * (R() * 2 - 1) * 2); s += x[i]; } for (let i = 0; i < n; i++) x[i] /= s; return x; }
const strike = (out, sr, at, modes, x, g) => { const from = Math.round(at * sr); for (const [f, a, t] of modes) reson(out, x, sr, f, t, a * g, from); };
const soft = (n, R, sr, f) => filt(noise(n, R), sr, f, 0.7, "low"); // 压掉尖的部分的噪声
const noise = (n, R) => { const x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = R() * 2 - 1; return x; };
// 会动的滤波器：f(秒) 给出中心频率
function filt(x, sr, f, q, type = "band") { const y = new Float32Array(x.length), fn = typeof f === "function" ? f : () => f; let lo = 0, bd = 0, g = 0, k = 1 / q, a1 = 0, a2 = 0, a3 = 0; for (let i = 0; i < x.length; i++) { if (i % 32 === 0) { g = Math.tan((Math.PI * clamp(fn(i / sr), 20, sr * 0.45)) / sr); a1 = 1 / (1 + g * (g + k)); a2 = g * a1; a3 = g * a2; } const v3 = x[i] - lo, v1 = a1 * bd + a2 * v3, v2 = lo + a2 * bd + a3 * v3; bd = 2 * v1 - bd; lo = 2 * v2 - lo; y[i] = type === "band" ? v1 * k : type === "low" ? v2 : x[i] - k * v1 - v2; } return y; }
const mixIn = (out, x, env, sr, from = 0) => { const o = Math.round(from * sr), n = Math.min(x.length, out.length - o); for (let i = 0; i < n; i++) out[o + i] += x[i] * (typeof env === "function" ? env(i / sr) : env); };
// 慢慢起伏的随机数，hz 是大概多快
function drift(R, hz, sec) { const n = Math.ceil(sec * hz) + 3, p = Array.from({ length: n }, R); return (t) => { const u = clamp(t * hz, 0, n - 2.001), i = u | 0, f = u - i; return lerp(p[i], p[i + 1], f * f * (3 - 2 * f)); }; }
// 一颗脆响
function snap(out, sr, at, f, t, a, R) { const x = noise(2 + ((R() * sr) / 5000) | 0, R); reson(out, x, sr, f, t, a, Math.round(at * sr)); reson(out, x, sr, f * (1.5 + R() * 0.9), t * 0.55, a * 0.6, Math.round(at * sr)); }
// 一把脆响：rate(秒) 是每秒几颗。大小按雪崩的规律：大多数很小，偶尔来一颗大的
function snaps(out, sr, R, { from = 0, to, rate, amp = () => 1, lo, hi, t0 = 0.0015, t1 = 0.007, heavy = 0.75 }) { let t = from; while (t < to) { const r = Math.max(0.5, rate(t)); t += -Math.log(1 - R() * 0.9999) / r; if (t >= to) break; const a = Math.min(1, 0.035 * (1 - R()) ** -heavy); snap(out, sr, t, lo * (hi / lo) ** R(), lerp(t0, t1, R() ** 2) * (0.7 + a), a * amp(t), R); } }
// 一组共振音：越高衰减越快，每个音再拆成靠得很近的两个，金属才会微微颤
function shell(R, { f0, n, step, t, slope = 0.6, tilt = 0.5, split = 0.004, jitter = 0.06 }) { const m = []; for (let i = 0; i < n; i++) { const f = f0 * (1 + step * i ** 1.08) * (1 + (R() - 0.5) * jitter), a = (0.45 + 0.55 * R()) * (f0 / f) ** tilt, d = t * (f0 / f) ** slope * (0.75 + 0.5 * R()); m.push([f, a, d], [f * (1 + split * (0.5 + R())), a * (0.4 + 0.4 * R()), d * 0.9]); } return m; }
// 收尾：去掉听不见的低频；crest 是最响能比平均高几倍，太突兀的单颗脆响压下来；最响的地方定到 peak、结尾淡掉。开头不能淡，敲击声就靠头一毫秒
function finish(x, sr, peak, { hp = 150, crest = 0, tail = 0.01 } = {}) {
  for (let k = 0; k < 2; k++) { const c = Math.exp((-TAU * hp) / sr); let p = 0, y = 0; for (let i = 0; i < x.length; i++) { const v = x[i]; y = c * (y + v - p); p = v; x[i] = y; } }
  if (crest) { let s = 0; for (const v of x) s += v * v; const L = Math.sqrt(s / x.length) * crest; for (let i = 0; i < x.length; i++) x[i] = L * Math.tanh(x[i] / L); }
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); const n = Math.min(x.length, Math.round(tail * sr)), k = peak / (m || 1); for (let i = 0; i < x.length; i++) x[i] *= k * Math.min(1, (x.length - i) / n); return x;
}
// 首尾相接，循环起来听不出接缝；rms 定平均响度
function seamless(x, sr, rms, over = 0.4) { const n = Math.round(over * sr), y = x.slice(n); for (let i = 0; i < n; i++) { const t = i / n; y[y.length - n + i] = y[y.length - n + i] * Math.cos((t * Math.PI) / 2) + x[i] * Math.sin((t * Math.PI) / 2); } let s = 0; for (const v of y) s += v * v; const k = rms / Math.sqrt(s / y.length); for (let i = 0; i < y.length; i++) y[i] *= k; return y; }

/* —— 材料 —— */
const BRASS_LID = (R) => shell(R, { f0: 2380, n: 15, step: 0.235, t: 0.34, slope: 0.75, tilt: 0.28 }), BRASS_BODY = (R) => shell(R, { f0: 1120, n: 9, step: 0.38, t: 0.07, slope: 0.6, tilt: 0.45 }), CASE_AIR = [[720, 0.9, 0.032], [1060, 0.55, 0.024], [330, 0.7, 0.05], [205, 0.5, 0.06]];
const BOARD = (R, t = 0.045) => [[196, 0.22, t * 1.4], [335, 0.42, t * 1.2], [520, 0.8, t], [790, 1, t * 0.85], [1180, 0.95, t * 0.66], [1760, 0.75, t * 0.5], [2650, 0.55, t * 0.36], [3900, 0.32, t * 0.26]].map(([f, a, d]) => [f * (0.94 + R() * 0.12), a * (0.7 + R() * 0.6), d]); // 空纸盒。300 以下手机喇叭放不出来，重心放在 500–2000
const STONE = [[410, 0.6, 0.03], [930, 0.4, 0.02], [1900, 0.22, 0.012]];
const DISH = { glass: (R) => shell(R, { f0: 1860, n: 8, step: 0.62, t: 0.42, slope: 0.7, tilt: 0.7, split: 0.003 }), china: (R) => shell(R, { f0: 1240, n: 8, step: 0.55, t: 0.17, slope: 0.8, tilt: 0.75, split: 0.005 }) };

export const FOLEY = {
  // 拆封带：绕盒子一圈，手越快越密，过四个角各「啪」一下，最后扯断
  tape: { n: 2, crest: 7, peak: 0.42, make(sr, R) {
    const T = 1.15, o = room_(sr, T + 0.12), v = (t) => { const x = clamp(t / T, 0, 1); return x < 0.5 ? (12 * x * x) / 3 : (3 * (-2 * x + 2) ** 2) / 3; }, g = drift(R, 24, T);
    snaps(o, sr, R, { to: T, rate: (t) => 60 + 1500 * v(t), amp: (t) => 0.35 + 0.5 * v(t), lo: 2200, hi: 7600, t0: 0.0008, t1: 0.004, heavy: 0.42 }); mixIn(o, filt(noise(Math.round(sr * T), R), sr, (t) => 2400 + 2200 * v(t), 1.4), (t) => 0.17 * Math.min(1, v(t)) * (0.3 + g(t)), sr);
    for (const u of [0.27, 0.43, 0.57, 0.71]) { const t = T * (u + (R() - 0.5) * 0.02); for (let i = 0; i < 9; i++) snap(o, sr, t + R() * 0.012, 1900 + R() * 5200, 0.004 + R() * 0.006, 0.12 + R() * 0.2, R); strike(o, sr, t, BOARD(R, 0.02), knock(sr, 1.2, R), 0.22); }
    for (let i = 0; i < 14; i++) snap(o, sr, T - 0.03 + R() * 0.03, 2400 + R() * 6000, 0.005, 0.16 + R() * 0.26, R); return o; } },
  // 玻璃纸揉皱、滑落
  film: { n: 3, crest: 8, peak: 0.36, make(sr, R) {
    const T = 0.95, o = room_(sr, T + 0.1), b = drift(R, 13, T), e = (t) => smooth(0, 0.05, t) * (1 - smooth(0.35, 0.95, t) * 0.93);
    snaps(o, sr, R, { to: T, rate: (t) => 50 + 1300 * e(t) * b(t) ** 1.4, amp: (t) => 0.25 + e(t), lo: 1500, hi: 8200, t0: 0.001, t1: 0.010, heavy: 0.58 }); mixIn(o, filt(noise(Math.round(sr * T), R), sr, (t) => 3900 - 1400 * t, 0.9), (t) => 0.085 * e(t) * b(t), sr); return o; } },
  // 烟盒盖：舌口松开，纸轻轻擦一下
  lidLift: { n: 3, peak: 0.42, make(sr, R) { const o = room_(sr, 0.26), g = drift(R, 90, 0.26); mixIn(o, filt(noise(Math.round(sr * 0.2), R), sr, (t) => 1200 + 1200 * smooth(0, 0.12, t), 0.9), (t) => 0.55 * smooth(0, 0.012, t) * (1 - smooth(0.03, 0.17, t)) * (0.25 + g(t)), sr); strike(o, sr, 0.006, BOARD(R, 0.032), knock(sr, 0.9, R, 0.6), 0.8); snaps(o, sr, R, { from: 0.03, to: 0.2, rate: () => 90, lo: 700, hi: 2600, t0: 0.003, t1: 0.008, amp: () => 0.2 }); return o; } },
  lidStop: { n: 2, peak: 0.34, make(sr, R) { const o = room_(sr, 0.16); strike(o, sr, 0, BOARD(R, 0.03), knock(sr, 1.1, R, 0.3), 1); snaps(o, sr, R, { to: 0.09, rate: () => 120, lo: 600, hi: 2400, t0: 0.002, t1: 0.007, amp: () => 0.22 }); return o; } },
  lidShut: { n: 3, peak: 0.62, make(sr, R) { const o = room_(sr, 0.3); strike(o, sr, 0, BOARD(R, 0.05), knock(sr, 0.8, R, 0.5), 1); strike(o, sr, 0.011 + R() * 0.006, BOARD(R, 0.03), knock(sr, 0.6, R, 0.6), 0.45); mixIn(o, filt(noise(Math.round(sr * 0.09), R), sr, (t) => 1300 - 7000 * t, 0.7), (t) => 0.42 * Math.exp(-t * 62), sr); for (let i = 0; i < 3; i++) snap(o, sr, R() * 0.006, 2600 + R() * 2600, 0.004, 0.3, R); return o; } },
  // 撕锡纸：纸纤维一路断开，锡面跟着发脆
  foil: { n: 2, crest: 7, peak: 0.4, make(sr, R) {
    const T = 0.62, o = room_(sr, T + 0.22), b = drift(R, 30, T + 0.2), v = (t) => smooth(0, 0.03, t) * (1 - smooth(0.36, 0.62, t));
    snaps(o, sr, R, { to: T, rate: (t) => 30 + 2600 * v(t) * (0.35 + b(t)), amp: (t) => 0.3 + 0.7 * v(t), lo: 1300, hi: 6200, t0: 0.0007, t1: 0.003, heavy: 0.42 }); mixIn(o, filt(noise(Math.round(sr * T), R), sr, (t) => 1700 + 2600 * t, 1), (t) => 0.24 * v(t) * (0.3 + b(t)), sr);
    snaps(o, sr, R, { to: T + 0.18, rate: (t) => 70 * (0.4 + v(t)), amp: (t) => (t < T ? 0.8 : 0.35), lo: 2800, hi: 8800, t0: 0.006, t1: 0.024, heavy: 0.55 }); return o; } },
  // 抽出一根：纸擦着纸，快到头时轻轻「噗」一下
  slide: { n: 3, peak: 0.3, make(sr, R) { const T = 0.42, o = room_(sr, T + 0.1), v = (t) => { const x = t / T; return x < 0.5 ? 4 * x * x : (2 - 2 * x) ** 2; }, g = drift(R, 70, T), h = drift(R, 11, T); mixIn(o, filt(soft(Math.round(sr * T), R, sr, 4200), sr, (t) => 1300 + 1500 * v(t), 0.8), (t) => 0.5 * v(t) * (0.45 + 0.6 * g(t)) * (0.5 + h(t)), sr); mixIn(o, filt(noise(Math.round(sr * T), R), sr, 520, 1.1), (t) => 0.36 * v(t) * (0.4 + g(t)), sr); strike(o, sr, T * 0.93, [[430, 1, 0.022], [980, 0.6, 0.014], [2100, 0.3, 0.008]], knock(sr, 1.6, R), 0.5); return o; } },
  slideIn: { n: 2, peak: 0.36, make(sr, R) { const T = 0.3, o = room_(sr, T + 0.14), v = (t) => { const x = t / T; return x < 0.5 ? 4 * x * x : (2 - 2 * x) ** 2; }, g = drift(R, 70, T); mixIn(o, filt(soft(Math.round(sr * T), R, sr, 4200), sr, (t) => 1200 + 1300 * v(t), 0.8), (t) => 0.5 * v(t) * (0.4 + g(t)), sr); strike(o, sr, T * 0.97, BOARD(R, 0.026), knock(sr, 0.9, R), 0.7); return o; } },
  // 烟盒放到桌上：两个角先后落下，里面的烟跟着动一下
  put: { n: 3, peak: 0.42, make(sr, R) { const o = room_(sr, 0.32), d = 0.02 + R() * 0.012; for (const [t, g] of [[0, 1], [d, 0.55]]) { strike(o, sr, t, BOARD(R, 0.042), knock(sr, 0.75, R, 0.4), g); strike(o, sr, t, STONE, knock(sr, 0.7, R, 0.5), g * 0.7); } snaps(o, sr, R, { from: 0.01, to: 0.12, rate: () => 160, lo: 500, hi: 1700, t0: 0.004, t1: 0.012, amp: (t) => 0.22 * (1 - t / 0.12) }); return o; } },
  // 从架子上拿一盒
  pick: { n: 2, peak: 0.3, make(sr, R) { const o = room_(sr, 0.3), g = drift(R, 60, 0.3); strike(o, sr, 0, BOARD(R, 0.035), knock(sr, 1.0, R), 0.8); mixIn(o, filt(noise(Math.round(sr * 0.2), R), sr, (t) => 1100 + 2600 * t, 0.9), (t) => 0.42 * smooth(0, 0.03, t) * (1 - smooth(0.06, 0.2, t)) * (0.35 + g(t)), sr, 0.03); return o; } },
  // 打火机开盖：弹簧松开「咔」，盖子甩到底「叮」，薄铜壳自己响一会儿
  zipLift: { n: 3, peak: 0.34, make(sr, R) { const o = room_(sr, 0.16); strike(o, sr, 0, BRASS_BODY(R), knock(sr, 0.18, R, 0.6), 1); strike(o, sr, 0, CASE_AIR, knock(sr, 0.5, R), 0.5); strike(o, sr, 0.007 + R() * 0.003, [[1480, 0.6, 0.05], [3260, 0.5, 0.035], [5150, 0.4, 0.02]], knock(sr, 0.15, R), 0.7); return o; } },
  zipStop: { n: 4, peak: 0.6, make(sr, R) { const o = room_(sr, 0.62), L = BRASS_LID(R); strike(o, sr, 0, L, knock(sr, 0.13, R, 0.5), 1); strike(o, sr, 0.0032 + R() * 0.0016, L, knock(sr, 0.1, R, 0.5), 0.35); strike(o, sr, 0, BRASS_BODY(R), knock(sr, 0.22, R, 0.4), 0.7); strike(o, sr, 0, CASE_AIR, knock(sr, 0.6, R), 0.35); for (let i = 0; i < 4; i++) snap(o, sr, R() * 0.001, 6000 + R() * 6000, 0.003, 0.35, R); return o; } },
  // 合盖：铜碰铜，盖子被壳按住所以响得短，里面的空气闷一下
  zipShut: { n: 4, peak: 0.68, make(sr, R) { const o = room_(sr, 0.4), L = BRASS_LID(R).map(([f, a, t]) => [f * 0.93, a, t * 0.2 + 0.008]); strike(o, sr, 0, L, knock(sr, 0.16, R, 0.6), 0.85); strike(o, sr, 0, BRASS_BODY(R).map(([f, a, t]) => [f * 0.86, a, t * 1.1]), knock(sr, 0.3, R, 0.5), 1.1); strike(o, sr, 0, CASE_AIR, knock(sr, 0.9, R), 1.3); strike(o, sr, 0.009 + R() * 0.005, BRASS_BODY(R), knock(sr, 0.16, R, 0.6), 0.42); strike(o, sr, 0.026 + R() * 0.01, L, knock(sr, 0.12, R), 0.12); return o; } },
  // 砂轮：一颗颗齿刮过火石，先快后慢，最后空转几下
  flint: { n: 4, peak: 0.44, make(sr, R) {
    const o = room_(sr, 0.3), W = [[2980, 0.9, 0.008], [4350, 1, 0.007], [6100, 0.7, 0.005], [8600, 0.35, 0.004]], C = [[1580, 0.8, 0.014], [2260, 0.6, 0.012]]; let t = 0.002, i = 0;
    while (t < 0.12) { const u = t / 0.12, v = Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.12)) ** 0.7, g = v * (0.55 + 0.45 * R()), x = noise(Math.round(sr * 0.0007), R); for (let k = 0; k < x.length; k++) x[k] /= 6; strike(o, sr, t, W, x, g); if (i++ % 2 === 0) strike(o, sr, t, C, x, g * 0.8); t += 0.0044 / Math.max(0.3, v) * (0.85 + R() * 0.3); }
    const g = drift(R, 260, 0.13); mixIn(o, filt(filt(noise(Math.round(sr * 0.125), R), sr, (t) => 3000 + 16000 * t, 0.8), sr, 1500, 0.7, "high"), (t) => 0.26 * Math.sin(Math.PI * clamp(t / 0.122, 0, 1)) ** 0.8 * (0.25 + 0.9 * g(t)), sr);
    for (let k = 0, s = 0.132; k < 4; k++) { strike(o, sr, s, [...W.slice(0, 2), C[0]], knock(sr, 0.15, R), 0.16 * 0.68 ** k); s += 0.013 * 1.4 ** k; } return o; } },
  // 点着的那一下：油气「呼」地鼓起来
  whoomp: { n: 3, hp: 45, peak: 0.42, make(sr, R) { const T = 0.5, n = Math.round(sr * T), o = room_(sr, T), g = drift(R, 26, T), e = (t) => smooth(0, 0.022, t) * Math.exp(-Math.max(0, t - 0.03) * 9.5); mixIn(o, filt(noise(n, R), sr, (t) => 170 + 900 * Math.exp(-Math.abs(t - 0.035) * 14), 0.8, "low"), (t) => 1.5 * e(t) * (0.6 + 0.6 * g(t)), sr); mixIn(o, filt(noise(n, R), sr, (t) => 1250 - 1200 * t, 0.8), (t) => 0.62 * e(t) * (0.4 + g(t)), sr); let p = 0; for (let i = 0; i < n; i++) { const t = i / sr; p += (TAU * (62 + 58 * Math.exp(-t * 16))) / sr; o[i] += 0.16 * Math.sin(p) * e(t); } return o; } },
  // 灭火：火苗被盖子闷掉，短短一口气
  snuff: { n: 2, peak: 0.16, make(sr, R) { const o = room_(sr, 0.16); mixIn(o, filt(noise(Math.round(sr * 0.15), R), sr, (t) => 700 - 3000 * t, 0.7), (t) => smooth(0, 0.006, t) * Math.exp(-t * 34), sr); return o; } },
  // 烟头凑上火：纸和烟丝一起烧起来
  catchFire: { n: 2, crest: 9, peak: 0.34, make(sr, R) { const T = 1.1, o = room_(sr, T), b = drift(R, 9, T), e = (t) => smooth(0, 0.16, t) * (1 - smooth(0.5, T, t) * 0.9); snaps(o, sr, R, { to: T - 0.02, rate: (t) => 20 + 300 * e(t) * (0.3 + b(t)), lo: 1100, hi: 6200, t0: 0.0008, t1: 0.006, heavy: 0.6 }); mixIn(o, filt(noise(Math.round(sr * T), R), sr, (t) => 1700 + 700 * b(t), 0.8), (t) => 0.05 * e(t) * (0.4 + b(t)), sr); return o; } },
  // 食指弹两下烟身
  tap: { n: 3, peak: 0.46, make(sr, R) { const o = room_(sr, 0.3); for (const [t, g] of [[0, 1], [0.158, 0.82]]) { strike(o, sr, t + R() * 0.004, [[390, 0.55, 0.02], [720, 1, 0.017], [1340, 0.9, 0.012], [2350, 0.5, 0.008]].map(([f, a, d]) => [f * (0.95 + R() * 0.1), a, d]), knock(sr, 0.9, R, 0.25), g); mixIn(o, filt(noise(Math.round(sr * 0.012), R), sr, 2300, 0.8), (u) => 0.10 * g * Math.exp(-u * 420), sr, t); } return o; } },
  // 灰落进烟灰缸：很轻的一小把
  ash: { n: 3, crest: 8, peak: 0.12, make(sr, R) { const o = room_(sr, 0.34); snaps(o, sr, R, { to: 0.2, rate: (t) => 330 * Math.exp(-t * 11), lo: 700, hi: 3300, t0: 0.002, t1: 0.006, heavy: 0.5 }); return o; } },
  // 掐灭：抵住缸底来回碾，纸压扁，火星一颗颗闷掉
  ...Object.fromEntries(Object.entries(DISH).map(([k, dish]) => ["stub_" + k, { n: 2, crest: 8, peak: 0.4, make(sr, R) {
    const T = 1.0, o = room_(sr, T + 0.25), M = dish(R), rub = (t) => Math.abs(Math.cos(t * 27.4)) * (1 - smooth(0.52, 0.72, t)), g = drift(R, 55, T), e = (t) => Math.exp(-t * 3.4); strike(o, sr, 0, M, knock(sr, 2.2, R, 0.2), 0.16); strike(o, sr, 0, BOARD(R, 0.018), knock(sr, 1.8, R), 0.42);
    const x = filt(noise(Math.round(sr * 0.74), R), sr, (t) => 1500 + 1100 * rub(t), 0.8); for (let i = 0; i < x.length; i++) x[i] *= rub(i / sr) * (0.3 + 0.8 * g(i / sr)); mixIn(o, x, 0.36, sr); const y = x.map((v) => v * 0.004); for (const [f, a, d] of M.slice(0, 8)) reson(o, y, sr, f, d * 0.4, a * 0.5);
    snaps(o, sr, R, { to: 0.7, rate: (t) => 230 * rub(t), lo: 900, hi: 4200, t0: 0.002, t1: 0.006, amp: () => 0.55 }); snaps(o, sr, R, { to: T, rate: (t) => 190 * e(t), lo: 2300, hi: 9000, t0: 0.0008, t1: 0.005, heavy: 0.95, amp: (t) => 0.9 * e(t) }); mixIn(o, filt(noise(Math.round(sr * T), R), sr, (t) => 5200 - 2600 * t, 0.7), (t) => 0.075 * smooth(0, 0.03, t) * e(t) * (0.5 + g(t)), sr); return o; } }])),
  // 东西贴着石头桌面滑进来，越来越慢，停稳时轻轻一顿
  ...Object.fromEntries([["zipGlide", (R) => BRASS_BODY(R), 0.62, 0.24, 2300], ["packGlide", (R) => BOARD(R, 0.02), 0.62, 0.22, 1250], ["dish_glass", DISH.glass, 0.9, 0.15, 1700], ["dish_china", DISH.china, 0.9, 0.15, 1450]].map(([k, mat, T, peak, f0]) => [k, { n: 2, peak, make(sr, R) { const o = room_(sr, T + 0.34), M = mat(R), v = (t) => (1 - t / T) ** 1.6 * smooth(0, 0.05, t), g = drift(R, 48, T), h = drift(R, 9, T), x = filt(soft(Math.round(sr * T), R, sr, 3600), sr, (t) => f0 * (0.45 + 0.6 * v(t)), 0.7); for (let i = 0; i < x.length; i++) { const t = i / sr; x[i] *= v(t) * (0.3 + 0.8 * g(t)) * (0.5 + h(t)); } mixIn(o, x, 0.4, sr); const y = x.map((q) => q * 0.006); for (const [f, a, d] of M.slice(0, 10)) reson(o, y, sr, f, d * 0.6, a * 0.7); strike(o, sr, T * 0.94, M, knock(sr, 1.0, R), 0.05); strike(o, sr, T * 0.94, STONE, knock(sr, 1.2, R), 0.16); return o; } }])),
  // 烟丝的一颗小火星，吸的时候成把地撒
  ember: { n: 22, peak: 0.5, make(sr, R) { const o = room_(sr, 0.03); for (let i = 0, t = 0; i < 1 + ((R() * 3) | 0); i++) { snap(o, sr, t, 1300 * 6 ** R(), 0.0012 + R() ** 2 * 0.009, 0.4 + R() * 0.6, R); t += R() * 0.006; } return o; } },
};
/* 一直响着的：首尾相接的循环 */
export const LOOPS = {
  flame: (sr, R) => { const T = 5.4, n = Math.round(sr * T), o = room_(sr, T), a = drift(R, 11, T), b = drift(R, 4.2, T), c = drift(R, 23, T), w = (t) => 0.25 + 0.75 * a(t) * (0.4 + 0.8 * b(t)) + 0.2 * c(t); mixIn(o, filt(noise(n, R), sr, (t) => 260 + 420 * a(t), 0.75, "low"), (t) => w(t) ** 1.4, sr); mixIn(o, filt(noise(n, R), sr, (t) => 760 + 620 * c(t), 0.8), (t) => 0.42 * w(t) ** 2, sr); return seamless(o, sr, 0.16); },
  // 吸：空气穿过烟丝和滤嘴，发闷，带一点细细的「嘶」
  inhale: (sr, R) => { const T = 4.4, n = Math.round(sr * T), o = room_(sr, T), a = drift(R, 7, T), b = drift(R, 38, T), x = soft(n, R, sr, 3000); mixIn(o, filt(x, sr, (t) => 980 + 150 * a(t), 1.5), (t) => 0.8 + 0.3 * b(t), sr); mixIn(o, filt(x, sr, (t) => 2150 + 240 * a(t), 2), (t) => 0.55 + 0.25 * b(t), sr); mixIn(o, filt(noise(n, R), sr, 420, 0.8), (t) => 0.22 * (0.6 + 0.5 * a(t)), sr); return seamless(o, sr, 0.16); },
  // 吐：嘴张开，气流更宽更软
  exhale: (sr, R) => { const T = 4.4, n = Math.round(sr * T), o = room_(sr, T), a = drift(R, 5, T), b = drift(R, 30, T), x = soft(n, R, sr, 1900); mixIn(o, filt(x, sr, (t) => 580 + 130 * a(t), 1.1), (t) => 0.9 + 0.35 * b(t), sr); mixIn(o, filt(x, sr, (t) => 1350 + 200 * a(t), 1.5), (t) => 0.62 + 0.3 * b(t), sr); return seamless(o, sr, 0.16); },
};
// 小房间的回声：几次早反射，加上半秒里越来越暗的尾巴。左右各一份
export function room(sr, R) { const T = 0.5, n = Math.round(sr * T); return [0, 1].map((c) => { const x = noise(n, R); let y = 0; for (let i = 0; i < n; i++) { const t = i / sr, k = 0.18 + 0.72 * Math.min(1, t / 0.28); y += (x[i] - y) * (1 - k); x[i] = i < sr * 0.011 ? 0 : y * Math.exp(-t * 13.8) * 0.5; } for (const [ms, g] of [[7.3, 0.5], [11.9, 0.38], [17.2, 0.3], [23.8, 0.22], [31.1, 0.16]]) x[Math.round(((ms + c * 1.7) / 1000) * sr)] += g * (c ? 0.9 : 1); let s = 0; for (const v of x) s += v * v; s = 1 / Math.sqrt(s); return x.map((v) => v * s); }); } // 总能量定成 1，回声多大只看 sound.js 里的 air
export const bake = (name, i, sr) => { const s = FOLEY[name], R = rng(name.length * 7919 + name.charCodeAt(0) * 131 + i * 977 + 5); return finish(s.make(sr, R), sr, s.peak, s); };
// 按名字要：「tape0」是撕拆封带的第一份，「~flame」是火苗的循环，「~room」是房间。返回一到两个声道
export const cook = (k, sr) => (k === "~room" ? room(sr, rng(9)) : [k[0] === "~" ? LOOPS[k.slice(1)](sr, rng(41)) : bake(k.replace(/\d+$/, ""), +k.match(/\d+$/)[0], sr)]);
export const ALL = ["~room", ...Object.keys(LOOPS).map((n) => "~" + n), ...Object.keys(FOLEY).flatMap((n) => Array.from({ length: FOLEY[n].n }, (_, i) => n + i))];
